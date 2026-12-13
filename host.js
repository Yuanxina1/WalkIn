// The host owns the canvas, geometry, camera and render loop.
// It can run without the plug-in. The only integration code is at the bottom.
import * as THREE from 'three';
const canvas = document.querySelector('canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(1.7, devicePixelRatio));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bd5ed);
scene.fog = new THREE.Fog(0xd0eef6, 34, 84);
const camera = new THREE.PerspectiveCamera(63, 1, 0.05, 110);
function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight, false);
}
resize();
window.addEventListener('resize', resize);
camera.position.set(9, 7, 23);
camera.lookAt(0, 1, -1);
scene.add(new THREE.HemisphereLight(0xfffaff, 0xffdbbb, 1.55));
const sun = new THREE.DirectionalLight(0xffefc9, 1.8);
sun.position.set(10, 16, 6);
sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 0.1, far: 60 });
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.normalBias = 0.018;
scene.add(sun);
const stone = 0xffecd4,
  red = 0xd36142,
  teal = 0x136774,
  yellow = 0xffb716,
  night = 0x253d56;
const unit = new THREE.BoxGeometry(),
  mats = new Map();
function make(geo, col, x, y, z, w = 1, h = 1, d = 1) {
  if (!mats.has(col)) mats.set(col, new THREE.MeshStandardMaterial({ color: col, roughness: 0.72 }));
  const m = new THREE.Mesh(geo, mats.get(col));
  m.scale.set(w, h, d);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  scene.add(m);
  return m;
}
const block = (...args) => make(unit, ...args);
block(stone, 0, -0.32, 0, 16, 0.64, 24);
const water = block(0x419caf, 0, -1.7, 0, 115, 0.1, 115);
water.userData.walkin = false;
for (const s of [-1, 1]) {
  block(stone, 7.85 * s, 0.39, 0, 0.3, 0.78, 24);
  block(stone, 5 * s, 4.96, 0, 6, 0.35, 24);
  for (let z = -11; z <= 11; z += 3.66) {
    block(stone, s * 7.42, 2.4, z, 0.66, 4.8, 0.66);
    block(stone, s * 2.7, 2.4, z, 0.48, 4.8, 0.48);
  }
  for (const [i, z] of [-8, -2, 4, 9].entries()) {
    const x = s * 5;
    block(0xf6d9ac, x, 0.52, z, 1.75, 1.04, 1.75);
    const geo =
      i % 2 ? new THREE.TorusKnotGeometry(0.66, 0.21, 84, 10) : new THREE.IcosahedronGeometry(1, 0);
    make(geo, [teal, red, night, yellow][s === 1 ? i : 3 - i], x, 2.13, z).rotation.y = -s * 0.85;
  }
}
for (let z = -11.6; z < 12; z += 1.36) block(stone, 0, 4.92, z, 4.55, 0.26, 0.23);
for (const [i, z] of [5, 0, -5, -10].entries()) {
  const col = [red, teal, red, teal][i];
  for (const s of [-1, 1]) block(col, s * 1.94, 1.2, z, 0.56, 2.4, 0.62);
  const a = new THREE.Shape();
  a.absarc(0, 0, 2.22, 0, Math.PI, false);
  a.absarc(0, 0, 1.66, Math.PI, 0, true);
  a.closePath();
  make(
    new THREE.ExtrudeGeometry(a, { depth: 0.62, bevelEnabled: false, curveSegments: 26 }),
    col,
    0,
    2.4,
    z - 0.31,
  );
}
for (let j = -10; j <= 10; j++) {
  const t = block(0xe9b58e, 0, 0.001, j, 3.2, 0.005, 0.028);
  t.userData.walkin = false;
}
const art = make(new THREE.TorusKnotGeometry(1.4, 0.42, 150, 18), yellow, 0, 3, -17);
art.userData.walkin = false;
function render() {
  art.rotation.y = performance.now() * 0.00036;
  renderer.render(scene, camera);
  requestAnimationFrame(render);
}
render();

// Integration. The gallery and canvas remain in place when toggling.
const btn = document.getElementById('toggle'),
  status = document.getElementById('status'),
  help = document.getElementById('help');
let walk;
btn.onclick = () => {
  btn.blur();
  if (walk) {
    walk.dispose();
    walk = null;
  } else {
    walk = window.WalkIn.attach({
      THREE,
      scene,
      camera,
      renderer,
      spawn: [0, 0.01, 9.5],
      yaw: 0,
      pitch: 0.1,
    });
  }
  btn.textContent = walk ? '退出漫游' : '进入漫游　→';
  status.classList.toggle('on', !!walk);
  status.textContent = walk ? '已接入 · 第一人称' : '原场景 · 俯瞰';
  help.textContent = walk
    ? matchMedia('(pointer:coarse)').matches
      ? '左侧滑动行走　右侧滑动转头　双击右侧跳跃'
      : 'WASD 移动　拖动转头　空格跳跃　R 复位'
    : '在同一个场景中，试试第一人称漫游';
};
