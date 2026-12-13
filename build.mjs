import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
const read = (p) => readFileSync(p, 'utf8');
const notice = ['three', 'three-mesh-bvh']
  .map((pkg) => pkg + '\n' + read('node_modules/' + pkg + '/LICENSE'))
  .join('\n');
writeFileSync('THIRD_PARTY.txt', notice);
const opt = { target: 'es2020', bundle: true, minify: true, write: false };
const entry = { ...opt, entryPoints: ['index.js'], external: ['three'] };
const esm = (await build({ ...entry, format: 'esm' })).outputFiles[0].text;
const classic = (await build({ ...entry, format: 'cjs' })).outputFiles[0].text;
const license = '/*! WalkIn for Three.js v0.2.0\n' + read('LICENSE') + '\n' + notice + '\n*/\n';
writeFileSync('walkin.module.js', license + esm);
// Resolve the peer dependency from the host, including module-scoped THREE.
writeFileSync(
  'walkin.js',
  license +
    `(function(global){
  const cache = new WeakMap();
  function create(THREE){
    const module={exports:{}};
    const require=name=>{if(name==='three')return THREE;throw Error(name)};
    (function(module,require){${classic}})(module,require);
    return module.exports;
  }
  global.WalkIn={attach(options){
    const three=options.THREE||global.THREE;
    if(!three)throw Error('Pass the Three.js namespace as THREE');
    if(!cache.has(three)) cache.set(three,create(three));
    return cache.get(three).attach(options);
  }};
})(globalThis);`,
);
const host = (await build({ ...opt, entryPoints: ['host.js'], format: 'iife' }))
  .outputFiles[0].text;
const html = read('template.html').replace(
  '/*HOST*/',
  () => license + host.replace(/<\/script/gi, '<\\/script'),
);
writeFileSync('index.html', html);
writeFileSync('WalkIn-demo.html', html.replace('<script src="./walkin.js"></script>', () =>
  '<script>' + read('walkin.js').replace(/<\/script/gi,'<\\/script') + '</script>'));
