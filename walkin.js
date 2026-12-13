/*! WalkIn for Three.js v0.2.0
The MIT License

Copyright (c) 2026 WalkIn contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

three
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

three-mesh-bvh
MIT License

Copyright (c) 2018 Garrett Johnson

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
(function(global){
  const cache = new WeakMap();
  function create(THREE){
    const module={exports:{}};
    const require=name=>{if(name==='three')return THREE;throw Error(name)};
    (function(module,require){var Ee=Object.defineProperty;var ni=Object.getOwnPropertyDescriptor;var ii=Object.getOwnPropertyNames;var oi=Object.prototype.hasOwnProperty;var ri=(i,t)=>{for(var e in t)Ee(i,e,{get:t[e],enumerable:!0})},si=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of ii(t))!oi.call(i,r)&&r!==e&&Ee(i,r,{get:()=>t[r],enumerable:!(n=ni(t,r))||n.enumerable});return i};var ci=i=>si(Ee({},"__esModule",{value:!0}),i);var Ri={};ri(Ri,{attach:()=>Ci});module.exports=ci(Ri);var G=require("three");var Q=require("three");var wt=require("three");var sn=Math.pow(2,-24),ie=Symbol("SKIP_GENERATION");var cn=require("three");function ai(i){return i.index?i.index.count:i.attributes.position.count}function tt(i){return ai(i)/3}function li(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function an(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=li(e,n);i.setIndex(new cn.BufferAttribute(r,1));for(let c=0;c<e;c++)r[c]=c}}function Ie(i,t){let e=tt(i),n=t||i.drawRange,r=n.start/3,c=(n.start+n.count)/3,o=Math.max(0,r),a=Math.min(e,c)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function De(i,t){if(!i.groups||!i.groups.length)return Ie(i,t);let e=[],n=new Set,r=t||i.drawRange,c=r.start/3,o=(r.start+r.count)/3;for(let s of i.groups){let p=s.start/3,f=(s.start+s.count)/3;n.add(Math.max(c,p)),n.add(Math.min(o,f))}let a=Array.from(n.values()).sort((s,p)=>s-p);for(let s=0;s<a.length-1;s++){let p=a[s],f=a[s+1];e.push({offset:Math.floor(p),count:Math.floor(f-p)})}return e}function ln(i,t){let e=tt(i),n=De(i,t).sort((o,a)=>o.offset-a.offset),r=n[n.length-1];r.count=Math.min(e-r.offset,r.count);let c=0;return n.forEach(({count:o})=>c+=o),e!==c}function oe(i,t,e,n,r){let c=1/0,o=1/0,a=1/0,s=-1/0,p=-1/0,f=-1/0,u=1/0,l=1/0,m=1/0,b=-1/0,B=-1/0,A=-1/0;for(let w=t*6,h=(t+e)*6;w<h;w+=6){let y=i[w+0],x=i[w+1],d=y-x,g=y+x;d<c&&(c=d),g>s&&(s=g),y<u&&(u=y),y>b&&(b=y);let T=i[w+2],_=i[w+3],v=T-_,P=T+_;v<o&&(o=v),P>p&&(p=P),T<l&&(l=T),T>B&&(B=T);let I=i[w+4],S=i[w+5],E=I-S,M=I+S;E<a&&(a=E),M>f&&(f=M),I<m&&(m=I),I>A&&(A=I)}n[0]=c,n[1]=o,n[2]=a,n[3]=s,n[4]=p,n[5]=f,r[0]=u,r[1]=l,r[2]=m,r[3]=b,r[4]=B,r[5]=A}function fn(i,t=null,e=null,n=null){let r=i.attributes.position,c=i.index?i.index.array:null,o=tt(i),a=r.normalized,s;t===null?s=new Float32Array(o*6):s=t,e=e||0,n=n||o;let p=r.array,f=r.offset||0,u=3;r.isInterleavedBufferAttribute&&(u=r.data.stride);let l=["getX","getY","getZ"];for(let m=e;m<e+n;m++){let b=m*3,B=m*6,A=b+0,w=b+1,h=b+2;c&&(A=c[A],w=c[w],h=c[h]),a||(A=A*u+f,w=w*u+f,h=h*u+f);for(let y=0;y<3;y++){let x,d,g;a?(x=r[l[y]](A),d=r[l[y]](w),g=r[l[y]](h)):(x=p[A+y],d=p[w+y],g=p[h+y]);let T=x;d<T&&(T=d),g<T&&(T=g);let _=x;d>_&&(_=d),g>_&&(_=g);let v=(_-T)/2,P=y*2;s[B+P+0]=T+v,s[B+P+1]=v+(Math.abs(T)+v)*sn}}return s}function R(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function Me(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let r=i[n+3]-i[n];r>e&&(e=r,t=n)}return t}function Ne(i,t){t.set(i)}function Fe(i,t,e){let n,r;for(let c=0;c<3;c++){let o=c+3;n=i[c],r=t[c],e[c]=n<r?n:r,n=i[o],r=t[o],e[o]=n>r?n:r}}function Xt(i,t,e){for(let n=0;n<3;n++){let r=t[i+2*n],c=t[i+2*n+1],o=r-c,a=r+c;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Dt(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}var ut=32,ui=(i,t)=>i.candidate-t.candidate,yt=new Array(ut).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),re=new Float32Array(6);function mn(i,t,e,n,r,c){let o=-1,a=0;if(c===0)o=Me(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(c===1)o=Me(i),o!==-1&&(a=pi(e,n,r,o));else if(c===2){let s=Dt(i),p=1.25*r,f=n*6,u=(n+r)*6;for(let l=0;l<3;l++){let m=t[l],A=(t[l+3]-m)/ut;if(r<ut/4){let w=[...yt];w.length=r;let h=0;for(let x=f;x<u;x+=6,h++){let d=w[h];d.candidate=e[x+2*l],d.count=0;let{bounds:g,leftCacheBounds:T,rightCacheBounds:_}=d;for(let v=0;v<3;v++)_[v]=1/0,_[v+3]=-1/0,T[v]=1/0,T[v+3]=-1/0,g[v]=1/0,g[v+3]=-1/0;Xt(x,e,g)}w.sort(ui);let y=r;for(let x=0;x<y;x++){let d=w[x];for(;x+1<y&&w[x+1].candidate===d.candidate;)w.splice(x+1,1),y--}for(let x=f;x<u;x+=6){let d=e[x+2*l];for(let g=0;g<y;g++){let T=w[g];d>=T.candidate?Xt(x,e,T.rightCacheBounds):(Xt(x,e,T.leftCacheBounds),T.count++)}}for(let x=0;x<y;x++){let d=w[x],g=d.count,T=r-d.count,_=d.leftCacheBounds,v=d.rightCacheBounds,P=0;g!==0&&(P=Dt(_)/s);let I=0;T!==0&&(I=Dt(v)/s);let S=1+1.25*(P*g+I*T);S<p&&(o=l,p=S,a=d.candidate)}}else{for(let y=0;y<ut;y++){let x=yt[y];x.count=0,x.candidate=m+A+y*A;let d=x.bounds;for(let g=0;g<3;g++)d[g]=1/0,d[g+3]=-1/0}for(let y=f;y<u;y+=6){let g=~~((e[y+2*l]-m)/A);g>=ut&&(g=ut-1);let T=yt[g];T.count++,Xt(y,e,T.bounds)}let w=yt[ut-1];Ne(w.bounds,w.rightCacheBounds);for(let y=ut-2;y>=0;y--){let x=yt[y],d=yt[y+1];Fe(x.bounds,d.rightCacheBounds,x.rightCacheBounds)}let h=0;for(let y=0;y<ut-1;y++){let x=yt[y],d=x.count,g=x.bounds,_=yt[y+1].rightCacheBounds;d!==0&&(h===0?Ne(g,re):Fe(g,re,re)),h+=d;let v=0,P=0;h!==0&&(v=Dt(re)/s);let I=r-h;I!==0&&(P=Dt(_)/s);let S=1+1.25*(v*h+P*I);S<p&&(o=l,p=S,a=x.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${c} used.`);return{axis:o,pos:a}}function pi(i,t,e,n){let r=0;for(let c=t,o=t+e;c<o;c++)r+=i[c*6+n*2];return r/e}var Mt=class{constructor(){this.boundingData=new Float32Array(6)}};function dn(i,t,e,n,r,c){let o=n,a=n+r-1,s=c.pos,p=c.axis*2;for(;;){for(;o<=a&&e[o*6+p]<s;)o++;for(;o<=a&&e[a*6+p]>=s;)a--;if(o<a){for(let f=0;f<3;f++){let u=t[o*3+f];t[o*3+f]=t[a*3+f],t[a*3+f]=u}for(let f=0;f<6;f++){let u=e[o*6+f];e[o*6+f]=e[a*6+f],e[a*6+f]=u}o++,a--}else return o}}function yn(i,t,e,n,r,c){let o=n,a=n+r-1,s=c.pos,p=c.axis*2;for(;;){for(;o<=a&&e[o*6+p]<s;)o++;for(;o<=a&&e[a*6+p]>=s;)a--;if(o<a){let f=i[o];i[o]=i[a],i[a]=f;for(let u=0;u<6;u++){let l=e[o*6+u];e[o*6+u]=e[a*6+u],e[a*6+u]=l}o++,a--}else return o}}function k(i,t){return t[i+15]===65535}function q(i,t){return t[i+6]}function X(i,t){return t[i+14]}function K(i){return i+8}function W(i,t){return t[i+6]}function se(i,t){return t[i+7]}var xn,Gt,ce,hn,mi=Math.pow(2,32);function ae(i){return"count"in i?1:1+ae(i.left)+ae(i.right)}function Tn(i,t,e){return xn=new Float32Array(e),Gt=new Uint32Array(e),ce=new Uint16Array(e),hn=new Uint8Array(e),Le(i,t)}function Le(i,t){let e=i/4,n=i/2,r="count"in t,c=t.boundingData;for(let o=0;o<6;o++)xn[e+o]=c[o];if(r)if(t.buffer){let o=t.buffer;hn.set(new Uint8Array(o),i);for(let a=i,s=i+o.byteLength;a<s;a+=32){let p=a/2;k(p,ce)||(Gt[a/4+6]+=e)}return i+o.byteLength}else{let o=t.offset,a=t.count;return Gt[e+6]=o,ce[n+14]=a,ce[n+15]=65535,i+32}else{let o=t.left,a=t.right,s=t.splitAxis,p;if(p=Le(i+32,o),p/4>mi)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Gt[e+6]=p/4,p=Le(p,a),Gt[e+7]=s,p}}function di(i,t){let e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,r=n?4:2,c=t?new SharedArrayBuffer(e*r):new ArrayBuffer(e*r),o=n?new Uint32Array(c):new Uint16Array(c);for(let a=0,s=o.length;a<s;a++)o[a]=a;return o}function yi(i,t,e,n,r){let{maxDepth:c,verbose:o,maxLeafTris:a,strategy:s,onProgress:p,indirect:f}=r,u=i._indirectBuffer,l=i.geometry,m=l.index?l.index.array:null,b=f?yn:dn,B=tt(l),A=new Float32Array(6),w=!1,h=new Mt;return oe(t,e,n,h.boundingData,A),x(h,e,n,A),h;function y(d){p&&p(d/B)}function x(d,g,T,_=null,v=0){if(!w&&v>=c&&(w=!0,o&&(console.warn(`MeshBVH: Max depth of ${c} reached when generating BVH. Consider increasing maxDepth.`),console.warn(l))),T<=a||v>=c)return y(g+T),d.offset=g,d.count=T,d;let P=mn(d.boundingData,_,t,g,T,s);if(P.axis===-1)return y(g+T),d.offset=g,d.count=T,d;let I=b(u,m,t,g,T,P);if(I===g||I===g+T)y(g+T),d.offset=g,d.count=T;else{d.splitAxis=P.axis;let S=new Mt,E=g,M=I-g;d.left=S,oe(t,E,M,S.boundingData,A),x(S,E,M,A,v+1);let N=new Mt,F=I,O=T-M;d.right=N,oe(t,F,O,N.boundingData,A),x(N,F,O,A,v+1)}return d}}function gn(i,t){let e=i.geometry;t.indirect&&(i._indirectBuffer=di(e,t.useSharedArrayBuffer),ln(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||an(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=Ie(e,t.range),c=fn(e,null,r[0].offset,r[0].count),o=t.indirect?r:De(e,t.range);i._roots=o.map(a=>{let s=yi(i,c,a.offset,a.count,t),p=ae(s),f=new n(32*p);return Tn(0,s,f),f})}var j=require("three");var wn=require("three"),et=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,r=-1/0;for(let c=0,o=t.length;c<o;c++){let s=t[c][e];n=s<n?s:n,r=s>r?s:r}this.min=n,this.max=r}setFromPoints(t,e){let n=1/0,r=-1/0;for(let c=0,o=e.length;c<o;c++){let a=e[c],s=t.dot(a);n=s<n?s:n,r=s>r?s:r}this.min=n,this.max=r}isSeparated(t){return this.min>t.max||t.min>this.max}};et.prototype.setFromBox=(function(){let i=new wn.Vector3;return function(e,n){let r=n.min,c=n.max,o=1/0,a=-1/0;for(let s=0;s<=1;s++)for(let p=0;p<=1;p++)for(let f=0;f<=1;f++){i.x=r.x*s+c.x*(1-s),i.y=r.y*p+c.y*(1-p),i.z=r.z*f+c.z*(1-f);let u=e.dot(i);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();var ao=(function(){let i=new et;return function(e,n){let r=e.points,c=e.satAxes,o=e.satBounds,a=n.points,s=n.satAxes,p=n.satBounds;for(let f=0;f<3;f++){let u=o[f],l=c[f];if(i.setFromPoints(l,a),u.isSeparated(i))return!1}for(let f=0;f<3;f++){let u=p[f],l=s[f];if(i.setFromPoints(l,r),u.isSeparated(i))return!1}}})();var z=require("three");var nt=require("three"),xi=(function(){let i=new nt.Vector3,t=new nt.Vector3,e=new nt.Vector3;return function(r,c,o){let a=r.start,s=i,p=c.start,f=t;e.subVectors(a,p),i.subVectors(r.end,r.start),t.subVectors(c.end,c.start);let u=e.dot(f),l=f.dot(s),m=f.dot(f),b=e.dot(s),A=s.dot(s)*m-l*l,w,h;A!==0?w=(u*l-b*m)/A:w=0,h=(u+w*l)/m,o.x=w,o.y=h}})(),Wt=(function(){let i=new nt.Vector2,t=new nt.Vector3,e=new nt.Vector3;return function(r,c,o,a){xi(r,c,i);let s=i.x,p=i.y;if(s>=0&&s<=1&&p>=0&&p<=1){r.at(s,o),c.at(p,a);return}else if(s>=0&&s<=1){p<0?c.at(0,a):c.at(1,a),r.closestPointToPoint(a,!0,o);return}else if(p>=0&&p<=1){s<0?r.at(0,o):r.at(1,o),c.closestPointToPoint(o,!0,a);return}else{let f;s<0?f=r.start:f=r.end;let u;p<0?u=c.start:u=c.end;let l=t,m=e;if(r.closestPointToPoint(u,!0,t),c.closestPointToPoint(f,!0,e),l.distanceToSquared(u)<=m.distanceToSquared(f)){o.copy(l),a.copy(u);return}else{o.copy(f),a.copy(m);return}}}})(),An=(function(){let i=new nt.Vector3,t=new nt.Vector3,e=new nt.Plane,n=new nt.Line3;return function(c,o){let{radius:a,center:s}=c,{a:p,b:f,c:u}=o;if(n.start=p,n.end=f,n.closestPointToPoint(s,!0,i).distanceTo(s)<=a||(n.start=p,n.end=u,n.closestPointToPoint(s,!0,i).distanceTo(s)<=a)||(n.start=f,n.end=u,n.closestPointToPoint(s,!0,i).distanceTo(s)<=a))return!0;let B=o.getPlane(e);if(Math.abs(B.distanceToPoint(s))<=a){let w=B.projectPoint(s,t);if(o.containsPoint(w))return!0}return!1}})();var hi=["x","y","z"],pt=1e-15,bn=pt*pt;function rt(i){return Math.abs(i)<pt}var Z=class extends z.Triangle{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new z.Vector3),this.satBounds=new Array(4).fill().map(()=>new et),this.points=[this.a,this.b,this.c],this.plane=new z.Plane,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new z.Line3,this.needsUpdate=!0}intersectsSphere(t){return An(t,this)}update(){let t=this.a,e=this.b,n=this.c,r=this.points,c=this.satAxes,o=this.satBounds,a=c[0],s=o[0];this.getNormal(a),s.setFromPoints(a,r);let p=c[1],f=o[1];p.subVectors(t,e),f.setFromPoints(p,r);let u=c[2],l=o[2];u.subVectors(e,n),l.setFromPoints(u,r);let m=c[3],b=o[3];m.subVectors(n,t),b.setFromPoints(m,r);let B=p.length(),A=u.length(),w=m.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,B<pt?A<pt||w<pt?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):A<pt?w<pt?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):w<pt&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};Z.prototype.closestPointToSegment=(function(){let i=new z.Vector3,t=new z.Vector3,e=new z.Line3;return function(r,c=null,o=null){let{start:a,end:s}=r,p=this.points,f,u=1/0;for(let l=0;l<3;l++){let m=(l+1)%3;e.start.copy(p[l]),e.end.copy(p[m]),Wt(e,r,i,t),f=i.distanceToSquared(t),f<u&&(u=f,c&&c.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),f=a.distanceToSquared(i),f<u&&(u=f,c&&c.copy(i),o&&o.copy(a)),this.closestPointToPoint(s,i),f=s.distanceToSquared(i),f<u&&(u=f,c&&c.copy(i),o&&o.copy(s)),Math.sqrt(u)}})();Z.prototype.intersectsTriangle=(function(){let i=new Z,t=new et,e=new et,n=new z.Vector3,r=new z.Vector3,c=new z.Vector3,o=new z.Vector3,a=new z.Line3,s=new z.Line3,p=new z.Vector3,f=new z.Vector2,u=new z.Vector2;function l(y,x,d,g){let T=n;!y.isDegenerateIntoPoint&&!y.isDegenerateIntoSegment?T.copy(y.plane.normal):T.copy(x.plane.normal);let _=y.satBounds,v=y.satAxes;for(let S=1;S<4;S++){let E=_[S],M=v[S];if(t.setFromPoints(M,x.points),E.isSeparated(t)||(o.copy(T).cross(M),t.setFromPoints(o,y.points),e.setFromPoints(o,x.points),t.isSeparated(e)))return!1}let P=x.satBounds,I=x.satAxes;for(let S=1;S<4;S++){let E=P[S],M=I[S];if(t.setFromPoints(M,y.points),E.isSeparated(t)||(o.crossVectors(T,M),t.setFromPoints(o,y.points),e.setFromPoints(o,x.points),t.isSeparated(e)))return!1}return d&&(g||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),d.start.set(0,0,0),d.end.set(0,0,0)),!0}function m(y,x,d,g,T,_,v,P,I,S,E){let M=v/(v-P);S.x=g+(T-g)*M,E.start.subVectors(x,y).multiplyScalar(M).add(y),M=v/(v-I),S.y=g+(_-g)*M,E.end.subVectors(d,y).multiplyScalar(M).add(y)}function b(y,x,d,g,T,_,v,P,I,S,E){if(T>0)m(y.c,y.a,y.b,g,x,d,I,v,P,S,E);else if(_>0)m(y.b,y.a,y.c,d,x,g,P,v,I,S,E);else if(P*I>0||v!=0)m(y.a,y.b,y.c,x,d,g,v,P,I,S,E);else if(P!=0)m(y.b,y.a,y.c,d,x,g,P,v,I,S,E);else if(I!=0)m(y.c,y.a,y.b,g,x,d,I,v,P,S,E);else return!0;return!1}function B(y,x,d,g){let T=x.degenerateSegment,_=y.plane.distanceToPoint(T.start),v=y.plane.distanceToPoint(T.end);return rt(_)?rt(v)?l(y,x,d,g):(d&&(d.start.copy(T.start),d.end.copy(T.start)),y.containsPoint(T.start)):rt(v)?(d&&(d.start.copy(T.end),d.end.copy(T.end)),y.containsPoint(T.end)):y.plane.intersectLine(T,n)!=null?(d&&(d.start.copy(n),d.end.copy(n)),y.containsPoint(n)):!1}function A(y,x,d){let g=x.a;return rt(y.plane.distanceToPoint(g))&&y.containsPoint(g)?(d&&(d.start.copy(g),d.end.copy(g)),!0):!1}function w(y,x,d){let g=y.degenerateSegment,T=x.a;return g.closestPointToPoint(T,!0,n),T.distanceToSquared(n)<bn?(d&&(d.start.copy(T),d.end.copy(T)),!0):!1}function h(y,x,d,g){if(y.isDegenerateIntoSegment)if(x.isDegenerateIntoSegment){let T=y.degenerateSegment,_=x.degenerateSegment,v=r,P=c;T.delta(v),_.delta(P);let I=n.subVectors(_.start,T.start),S=v.x*P.y-v.y*P.x;if(rt(S))return!1;let E=(I.x*P.y-I.y*P.x)/S,M=-(v.x*I.y-v.y*I.x)/S;if(E<0||E>1||M<0||M>1)return!1;let N=T.start.z+v.z*E,F=_.start.z+P.z*M;return rt(N-F)?(d&&(d.start.copy(T.start).addScaledVector(v,E),d.end.copy(T.start).addScaledVector(v,E)),!0):!1}else return x.isDegenerateIntoPoint?w(y,x,d):B(x,y,d,g);else{if(y.isDegenerateIntoPoint)return x.isDegenerateIntoPoint?x.a.distanceToSquared(y.a)<bn?(d&&(d.start.copy(y.a),d.end.copy(y.a)),!0):!1:x.isDegenerateIntoSegment?w(x,y,d):A(x,y,d);if(x.isDegenerateIntoPoint)return A(y,x,d);if(x.isDegenerateIntoSegment)return B(y,x,d,g)}}return function(x,d=null,g=!1){this.needsUpdate&&this.update(),x.isExtendedTriangle?x.needsUpdate&&x.update():(i.copy(x),i.update(),x=i);let T=h(this,x,d,g);if(T!==void 0)return T;let _=this.plane,v=x.plane,P=v.distanceToPoint(this.a),I=v.distanceToPoint(this.b),S=v.distanceToPoint(this.c);rt(P)&&(P=0),rt(I)&&(I=0),rt(S)&&(S=0);let E=P*I,M=P*S;if(E>0&&M>0)return!1;let N=_.distanceToPoint(x.a),F=_.distanceToPoint(x.b),O=_.distanceToPoint(x.c);rt(N)&&(N=0),rt(F)&&(F=0),rt(O)&&(O=0);let J=N*F,it=N*O;if(J>0&&it>0)return!1;r.copy(_.normal),c.copy(v.normal);let mt=r.cross(c),at=0,dt=Math.abs(mt.x),At=Math.abs(mt.y);At>dt&&(dt=At,at=1),Math.abs(mt.z)>dt&&(at=2);let lt=hi[at],ft=this.a[lt],Et=this.b[lt],ne=this.c[lt],It=x.a[lt],Pe=x.b[lt],_e=x.c[lt];if(b(this,ft,Et,ne,E,M,P,I,S,f,a))return l(this,x,d,g);if(b(x,It,Pe,_e,J,it,N,F,O,u,s))return l(this,x,d,g);if(f.y<f.x){let Ht=f.y;f.y=f.x,f.x=Ht,p.copy(a.start),a.start.copy(a.end),a.end.copy(p)}if(u.y<u.x){let Ht=u.y;u.y=u.x,u.x=Ht,p.copy(s.start),s.start.copy(s.end),s.end.copy(p)}return f.y<u.x||u.y<f.x?!1:(d&&(u.x>f.x?d.start.copy(s.start):d.start.copy(a.start),u.y<f.y?d.end.copy(s.end):d.end.copy(a.end)),!0)}})();Z.prototype.distanceToPoint=(function(){let i=new z.Vector3;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Z.prototype.distanceToTriangle=(function(){let i=new z.Vector3,t=new z.Vector3,e=["a","b","c"],n=new z.Line3,r=new z.Line3;return function(o,a=null,s=null){let p=a||s?n:null;if(this.intersectsTriangle(o,p))return(a||s)&&(a&&p.getCenter(a),s&&p.getCenter(s)),0;let f=1/0;for(let u=0;u<3;u++){let l,m=e[u],b=o[m];this.closestPointToPoint(b,i),l=b.distanceToSquared(i),l<f&&(f=l,a&&a.copy(i),s&&s.copy(b));let B=this[m];o.closestPointToPoint(B,i),l=B.distanceToSquared(i),l<f&&(f=l,a&&a.copy(B),s&&s.copy(i))}for(let u=0;u<3;u++){let l=e[u],m=e[(u+1)%3];n.set(this[l],this[m]);for(let b=0;b<3;b++){let B=e[b],A=e[(b+1)%3];r.set(o[B],o[A]),Wt(n,r,i,t);let w=i.distanceToSquared(t);w<f&&(f=w,a&&a.copy(i),s&&s.copy(t))}}return Math.sqrt(f)}})();var H=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new j.Vector3,this.max=new j.Vector3,this.matrix=new j.Matrix4,this.invMatrix=new j.Matrix4,this.points=new Array(8).fill().map(()=>new j.Vector3),this.satAxes=new Array(3).fill().map(()=>new j.Vector3),this.satBounds=new Array(3).fill().map(()=>new et),this.alignedSatBounds=new Array(3).fill().map(()=>new et),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};H.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,r=this.points;for(let p=0;p<=1;p++)for(let f=0;f<=1;f++)for(let u=0;u<=1;u++){let l=1*p|2*f|4*u,m=r[l];m.x=p?n.x:e.x,m.y=f?n.y:e.y,m.z=u?n.z:e.z,m.applyMatrix4(t)}let c=this.satBounds,o=this.satAxes,a=r[0];for(let p=0;p<3;p++){let f=o[p],u=c[p],l=1<<p,m=r[l];f.subVectors(a,m),u.setFromPoints(f,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,"x"),s[1].setFromPointsField(r,"y"),s[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();H.prototype.intersectsBox=(function(){let i=new et;return function(e){this.needsUpdate&&this.update();let n=e.min,r=e.max,c=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=r.x,a[0].isSeparated(i)||(i.min=n.y,i.max=r.y,a[1].isSeparated(i))||(i.min=n.z,i.max=r.z,a[2].isSeparated(i)))return!1;for(let s=0;s<3;s++){let p=o[s],f=c[s];if(i.setFromBox(p,e),f.isSeparated(i))return!1}return!0}})();H.prototype.intersectsTriangle=(function(){let i=new Z,t=new Array(3),e=new et,n=new et,r=new j.Vector3;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,s=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let l=0;l<3;l++){let m=a[l],b=s[l];if(e.setFromPoints(b,t),m.isSeparated(e))return!1}let p=o.satBounds,f=o.satAxes,u=this.points;for(let l=0;l<3;l++){let m=p[l],b=f[l];if(e.setFromPoints(b,u),m.isSeparated(e))return!1}for(let l=0;l<3;l++){let m=s[l];for(let b=0;b<4;b++){let B=f[b];if(r.crossVectors(m,B),e.setFromPoints(r,t),n.setFromPoints(r,u),e.isSeparated(n))return!1}}return!0}})();H.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();H.prototype.distanceToPoint=(function(){let i=new j.Vector3;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();H.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new j.Line3),e=new Array(12).fill().map(()=>new j.Line3),n=new j.Vector3,r=new j.Vector3;return function(o,a=0,s=null,p=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(s||p)&&(o.getCenter(r),this.closestPointToPoint(r,n),o.closestPointToPoint(n,r),s&&s.copy(n),p&&p.copy(r)),0;let f=a*a,u=o.min,l=o.max,m=this.points,b=1/0;for(let A=0;A<8;A++){let w=m[A];r.copy(w).clamp(u,l);let h=w.distanceToSquared(r);if(h<b&&(b=h,s&&s.copy(w),p&&p.copy(r),h<f))return Math.sqrt(h)}let B=0;for(let A=0;A<3;A++)for(let w=0;w<=1;w++)for(let h=0;h<=1;h++){let y=(A+1)%3,x=(A+2)%3,d=w<<y|h<<x,g=1<<A|w<<y|h<<x,T=m[d],_=m[g];t[B].set(T,_);let P=i[A],I=i[y],S=i[x],E=e[B],M=E.start,N=E.end;M[P]=u[P],M[I]=w?u[I]:l[I],M[S]=h?u[S]:l[I],N[P]=l[P],N[I]=w?u[I]:l[I],N[S]=h?u[S]:l[I],B++}for(let A=0;A<=1;A++)for(let w=0;w<=1;w++)for(let h=0;h<=1;h++){r.x=A?l.x:u.x,r.y=w?l.y:u.y,r.z=h?l.z:u.z,this.closestPointToPoint(r,n);let y=r.distanceToSquared(n);if(y<b&&(b=y,s&&s.copy(n),p&&p.copy(r),y<f))return Math.sqrt(y)}for(let A=0;A<12;A++){let w=t[A];for(let h=0;h<12;h++){let y=e[h];Wt(w,y,n,r);let x=n.distanceToSquared(r);if(x<b&&(b=x,s&&s.copy(n),p&&p.copy(r),x<f))return Math.sqrt(x)}}return Math.sqrt(b)}})();var xt=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Ce=class extends xt{constructor(){super(()=>new Z)}},$=new Ce;var Sn=require("three");var Re=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},L=new Re;var ht,Ft,Nt=[],fe=new xt(()=>new Sn.Box3);function Bn(i,t,e,n,r,c){ht=fe.getPrimitive(),Ft=fe.getPrimitive(),Nt.push(ht,Ft),L.setBuffer(i._roots[t]);let o=Ve(0,i.geometry,e,n,r,c);L.clearBuffer(),fe.releasePrimitive(ht),fe.releasePrimitive(Ft),Nt.pop(),Nt.pop();let a=Nt.length;return a>0&&(Ft=Nt[a-1],ht=Nt[a-2]),o}function Ve(i,t,e,n,r=null,c=0,o=0){let{float32Array:a,uint16Array:s,uint32Array:p}=L,f=i*2;if(k(f,s)){let l=q(i,p),m=X(f,s);return R(i,a,ht),n(l,m,!1,o,c+i,ht)}else{let P=function(S){let{uint16Array:E,uint32Array:M}=L,N=S*2;for(;!k(N,E);)S=K(S),N=S*2;return q(S,M)},I=function(S){let{uint16Array:E,uint32Array:M}=L,N=S*2;for(;!k(N,E);)S=W(S,M),N=S*2;return q(S,M)+X(N,E)},l=K(i),m=W(i,p),b=l,B=m,A,w,h,y;if(r&&(h=ht,y=Ft,R(b,a,h),R(B,a,y),A=r(h),w=r(y),w<A)){b=m,B=l;let S=A;A=w,w=S,h=y}h||(h=ht,R(b,a,h));let x=k(b*2,s),d=e(h,x,A,o+1,c+b),g;if(d===2){let S=P(b),M=I(b)-S;g=n(S,M,!0,o+1,c+b,h)}else g=d&&Ve(b,t,e,n,r,c,o+1);if(g)return!0;y=Ft,R(B,a,y);let T=k(B*2,s),_=e(y,T,w,o+1,c+B),v;if(_===2){let S=P(B),M=I(B)-S;v=n(S,M,!0,o+1,c+B,y)}else v=_&&Ve(B,t,e,n,r,c,o+1);return!!v}}var Oe=require("three"),Yt=new Oe.Vector3,Ue=new Oe.Vector3;function vn(i,t,e={},n=0,r=1/0){let c=n*n,o=r*r,a=1/0,s=null;if(i.shapecast({boundsTraverseOrder:f=>(Yt.copy(t).clamp(f.min,f.max),Yt.distanceToSquared(t)),intersectsBounds:(f,u,l)=>l<a&&l<o,intersectsTriangle:(f,u)=>{f.closestPointToPoint(t,Yt);let l=t.distanceToSquared(Yt);return l<a&&(Ue.copy(Yt),a=l,s=u),l<c}}),a===1/0)return null;let p=Math.sqrt(a);return e.point?e.point.copy(Ue):e.point=Ue.clone(),e.distance=p,e.faceIndex=s,e}var C=require("three"),ue=parseInt(C.REVISION)>=169,gi=parseInt(C.REVISION)<=161,St=new C.Vector3,Bt=new C.Vector3,vt=new C.Vector3,pe=new C.Vector2,me=new C.Vector2,de=new C.Vector2,Pn=new C.Vector3,_n=new C.Vector3,En=new C.Vector3,Zt=new C.Vector3;function wi(i,t,e,n,r,c,o,a){let s;if(c===C.BackSide?s=i.intersectTriangle(n,e,t,!0,r):s=i.intersectTriangle(t,e,n,c!==C.DoubleSide,r),s===null)return null;let p=i.origin.distanceTo(r);return p<o||p>a?null:{distance:p,point:r.clone()}}function Ai(i,t,e,n,r,c,o,a,s,p,f){St.fromBufferAttribute(t,c),Bt.fromBufferAttribute(t,o),vt.fromBufferAttribute(t,a);let u=wi(i,St,Bt,vt,Zt,s,p,f);if(u){if(n){pe.fromBufferAttribute(n,c),me.fromBufferAttribute(n,o),de.fromBufferAttribute(n,a),u.uv=new C.Vector2;let m=C.Triangle.getInterpolation(Zt,St,Bt,vt,pe,me,de,u.uv);ue||(u.uv=m)}if(r){pe.fromBufferAttribute(r,c),me.fromBufferAttribute(r,o),de.fromBufferAttribute(r,a),u.uv1=new C.Vector2;let m=C.Triangle.getInterpolation(Zt,St,Bt,vt,pe,me,de,u.uv1);ue||(u.uv1=m),gi&&(u.uv2=u.uv1)}if(e){Pn.fromBufferAttribute(e,c),_n.fromBufferAttribute(e,o),En.fromBufferAttribute(e,a),u.normal=new C.Vector3;let m=C.Triangle.getInterpolation(Zt,St,Bt,vt,Pn,_n,En,u.normal);u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1),ue||(u.normal=m)}let l={a:c,b:o,c:a,normal:new C.Vector3,materialIndex:0};if(C.Triangle.getNormal(St,Bt,vt,l.normal),u.face=l,u.faceIndex=c,ue){let m=new C.Vector3;C.Triangle.getBarycoord(Zt,St,Bt,vt,m),u.barycoord=m}}return u}function Lt(i,t,e,n,r,c,o){let a=n*3,s=a+0,p=a+1,f=a+2,u=i.index;i.index&&(s=u.getX(s),p=u.getX(p),f=u.getX(f));let{position:l,normal:m,uv:b,uv1:B}=i.attributes,A=Ai(e,l,m,b,B,s,p,f,t,c,o);return A?(A.faceIndex=n,r&&r.push(A),A):null}var ke=require("three");function V(i,t,e,n){let r=i.a,c=i.b,o=i.c,a=t,s=t+1,p=t+2;e&&(a=e.getX(a),s=e.getX(s),p=e.getX(p)),r.x=n.getX(a),r.y=n.getY(a),r.z=n.getZ(a),c.x=n.getX(s),c.y=n.getY(s),c.z=n.getZ(s),o.x=n.getX(p),o.y=n.getY(p),o.z=n.getZ(p)}function In(i,t,e,n,r,c,o,a){let{geometry:s,_indirectBuffer:p}=i;for(let f=n,u=n+r;f<u;f++)Lt(s,t,e,f,c,o,a)}function Dn(i,t,e,n,r,c,o){let{geometry:a,_indirectBuffer:s}=i,p=1/0,f=null;for(let u=n,l=n+r;u<l;u++){let m;m=Lt(a,t,e,u,null,c,o),m&&m.distance<p&&(f=m,p=m.distance)}return f}function Mn(i,t,e,n,r,c,o){let{geometry:a}=e,{index:s}=a,p=a.attributes.position;for(let f=i,u=t+i;f<u;f++){let l;if(l=f,V(o,l*3,s,p),o.needsUpdate=!0,n(o,l,r,c))return!0}return!1}function Nn(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,c,o,a,s,p=0,f=i._roots;for(let l=0,m=f.length;l<m;l++)c=f[l],o=new Uint32Array(c),a=new Uint16Array(c),s=new Float32Array(c),u(0,p),p+=c.byteLength;function u(l,m,b=!1){let B=l*2;if(a[B+15]===65535){let w=o[l+6],h=a[B+14],y=1/0,x=1/0,d=1/0,g=-1/0,T=-1/0,_=-1/0;for(let v=3*w,P=3*(w+h);v<P;v++){let I=n[v],S=r.getX(I),E=r.getY(I),M=r.getZ(I);S<y&&(y=S),S>g&&(g=S),E<x&&(x=E),E>T&&(T=E),M<d&&(d=M),M>_&&(_=M)}return s[l+0]!==y||s[l+1]!==x||s[l+2]!==d||s[l+3]!==g||s[l+4]!==T||s[l+5]!==_?(s[l+0]=y,s[l+1]=x,s[l+2]=d,s[l+3]=g,s[l+4]=T,s[l+5]=_,!0):!1}else{let w=l+8,h=o[l+6],y=w+m,x=h+m,d=b,g=!1,T=!1;t?d||(g=t.has(y),T=t.has(x),d=!g&&!T):(g=!0,T=!0);let _=d||g,v=d||T,P=!1;_&&(P=u(w,m,d));let I=!1;v&&(I=u(h,m,d));let S=P||I;if(S)for(let E=0;E<3;E++){let M=w+E,N=h+E,F=s[M],O=s[M+3],J=s[N],it=s[N+3];s[l+E]=F<J?F:J,s[l+E+3]=O>it?O:it}return S}}}function st(i,t,e,n,r){let c,o,a,s,p,f,u=1/e.direction.x,l=1/e.direction.y,m=1/e.direction.z,b=e.origin.x,B=e.origin.y,A=e.origin.z,w=t[i],h=t[i+3],y=t[i+1],x=t[i+3+1],d=t[i+2],g=t[i+3+2];return u>=0?(c=(w-b)*u,o=(h-b)*u):(c=(h-b)*u,o=(w-b)*u),l>=0?(a=(y-B)*l,s=(x-B)*l):(a=(x-B)*l,s=(y-B)*l),c>s||a>o||((a>c||isNaN(c))&&(c=a),(s<o||isNaN(o))&&(o=s),m>=0?(p=(d-A)*m,f=(g-A)*m):(p=(g-A)*m,f=(d-A)*m),c>f||p>o)?!1:((p>c||c!==c)&&(c=p),(f<o||o!==o)&&(o=f),c<=r&&o>=n)}function Fn(i,t,e,n,r,c,o,a){let{geometry:s,_indirectBuffer:p}=i;for(let f=n,u=n+r;f<u;f++){let l=p?p[f]:f;Lt(s,t,e,l,c,o,a)}}function Ln(i,t,e,n,r,c,o){let{geometry:a,_indirectBuffer:s}=i,p=1/0,f=null;for(let u=n,l=n+r;u<l;u++){let m;m=Lt(a,t,e,s?s[u]:u,null,c,o),m&&m.distance<p&&(f=m,p=m.distance)}return f}function Cn(i,t,e,n,r,c,o){let{geometry:a}=e,{index:s}=a,p=a.attributes.position;for(let f=i,u=t+i;f<u;f++){let l;if(l=e.resolveTriangleIndex(f),V(o,l*3,s,p),o.needsUpdate=!0,n(o,l,r,c))return!0}return!1}function Rn(i,t,e,n,r,c,o){L.setBuffer(i._roots[t]),He(0,i,e,n,r,c,o),L.clearBuffer()}function He(i,t,e,n,r,c,o){let{float32Array:a,uint16Array:s,uint32Array:p}=L,f=i*2;if(k(f,s)){let l=q(i,p),m=X(f,s);In(t,e,n,l,m,r,c,o)}else{let l=K(i);st(l,a,n,c,o)&&He(l,t,e,n,r,c,o);let m=W(i,p);st(m,a,n,c,o)&&He(m,t,e,n,r,c,o)}}var bi=["x","y","z"];function Vn(i,t,e,n,r,c){L.setBuffer(i._roots[t]);let o=qe(0,i,e,n,r,c);return L.clearBuffer(),o}function qe(i,t,e,n,r,c){let{float32Array:o,uint16Array:a,uint32Array:s}=L,p=i*2;if(k(p,a)){let u=q(i,s),l=X(p,a);return Dn(t,e,n,u,l,r,c)}else{let u=se(i,s),l=bi[u],b=n.direction[l]>=0,B,A;b?(B=K(i),A=W(i,s)):(B=W(i,s),A=K(i));let h=st(B,o,n,r,c)?qe(B,t,e,n,r,c):null;if(h){let d=h.point[l];if(b?d<=o[A+u]:d>=o[A+u+3])return h}let x=st(A,o,n,r,c)?qe(A,t,e,n,r,c):null;return h&&x?h.distance<=x.distance?h:x:h||x||null}}var he=require("three");var ye=new he.Box3,Ct=new Z,Rt=new Z,Qt=new he.Matrix4,zn=new H,xe=new H;function Un(i,t,e,n){L.setBuffer(i._roots[t]);let r=Xe(0,i,e,n);return L.clearBuffer(),r}function Xe(i,t,e,n,r=null){let{float32Array:c,uint16Array:o,uint32Array:a}=L,s=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),zn.set(e.boundingBox.min,e.boundingBox.max,n),r=zn),k(s,o)){let f=t.geometry,u=f.index,l=f.attributes.position,m=e.index,b=e.attributes.position,B=q(i,a),A=X(s,o);if(Qt.copy(n).invert(),e.boundsTree)return R(i,c,xe),xe.matrix.copy(Qt),xe.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:h=>xe.intersectsBox(h),intersectsTriangle:h=>{h.a.applyMatrix4(n),h.b.applyMatrix4(n),h.c.applyMatrix4(n),h.needsUpdate=!0;for(let y=B*3,x=(A+B)*3;y<x;y+=3)if(V(Rt,y,u,l),Rt.needsUpdate=!0,h.intersectsTriangle(Rt))return!0;return!1}});{let w=tt(e);for(let h=B*3,y=(A+B)*3;h<y;h+=3){V(Ct,h,u,l),Ct.a.applyMatrix4(Qt),Ct.b.applyMatrix4(Qt),Ct.c.applyMatrix4(Qt),Ct.needsUpdate=!0;for(let x=0,d=w*3;x<d;x+=3)if(V(Rt,x,m,b),Rt.needsUpdate=!0,Ct.intersectsTriangle(Rt))return!0}}}else{let f=i+8,u=a[i+6];return R(f,c,ye),!!(r.intersectsBox(ye)&&Xe(f,t,e,n,r)||(R(u,c,ye),r.intersectsBox(ye)&&Xe(u,t,e,n,r)))}}var Pt=require("three");var Te=new Pt.Matrix4,Ge=new H,jt=new H,Si=new Pt.Vector3,Bi=new Pt.Vector3,vi=new Pt.Vector3,Pi=new Pt.Vector3;function On(i,t,e,n={},r={},c=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Ge.set(t.boundingBox.min,t.boundingBox.max,e),Ge.needsUpdate=!0;let a=i.geometry,s=a.attributes.position,p=a.index,f=t.attributes.position,u=t.index,l=$.getPrimitive(),m=$.getPrimitive(),b=Si,B=Bi,A=null,w=null;r&&(A=vi,w=Pi);let h=1/0,y=null,x=null;return Te.copy(e).invert(),jt.matrix.copy(Te),i.shapecast({boundsTraverseOrder:d=>Ge.distanceToBox(d),intersectsBounds:(d,g,T)=>T<h&&T<o?(g&&(jt.min.copy(d.min),jt.max.copy(d.max),jt.needsUpdate=!0),!0):!1,intersectsRange:(d,g)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:_=>jt.distanceToBox(_),intersectsBounds:(_,v,P)=>P<h&&P<o,intersectsRange:(_,v)=>{for(let P=_,I=_+v;P<I;P++){V(m,3*P,u,f),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let S=d,E=d+g;S<E;S++){V(l,3*S,p,s),l.needsUpdate=!0;let M=l.distanceToTriangle(m,b,A);if(M<h&&(B.copy(b),w&&w.copy(A),h=M,y=S,x=P),M<c)return!0}}}});{let T=tt(t);for(let _=0,v=T;_<v;_++){V(m,3*_,u,f),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let P=d,I=d+g;P<I;P++){V(l,3*P,p,s),l.needsUpdate=!0;let S=l.distanceToTriangle(m,b,A);if(S<h&&(B.copy(b),w&&w.copy(A),h=S,y=P,x=_),S<c)return!0}}}}}),$.releasePrimitive(l),$.releasePrimitive(m),h===1/0?null:(n.point?n.point.copy(B):n.point=B.clone(),n.distance=h,n.faceIndex=y,r&&(r.point?r.point.copy(w):r.point=w.clone(),r.point.applyMatrix4(Te),B.applyMatrix4(Te),r.distance=B.sub(r.point).length(),r.faceIndex=x),n)}function kn(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,c,o,a,s,p=0,f=i._roots;for(let l=0,m=f.length;l<m;l++)c=f[l],o=new Uint32Array(c),a=new Uint16Array(c),s=new Float32Array(c),u(0,p),p+=c.byteLength;function u(l,m,b=!1){let B=l*2;if(a[B+15]===65535){let w=o[l+6],h=a[B+14],y=1/0,x=1/0,d=1/0,g=-1/0,T=-1/0,_=-1/0;for(let v=w,P=w+h;v<P;v++){let I=3*i.resolveTriangleIndex(v);for(let S=0;S<3;S++){let E=I+S;E=n?n[E]:E;let M=r.getX(E),N=r.getY(E),F=r.getZ(E);M<y&&(y=M),M>g&&(g=M),N<x&&(x=N),N>T&&(T=N),F<d&&(d=F),F>_&&(_=F)}}return s[l+0]!==y||s[l+1]!==x||s[l+2]!==d||s[l+3]!==g||s[l+4]!==T||s[l+5]!==_?(s[l+0]=y,s[l+1]=x,s[l+2]=d,s[l+3]=g,s[l+4]=T,s[l+5]=_,!0):!1}else{let w=l+8,h=o[l+6],y=w+m,x=h+m,d=b,g=!1,T=!1;t?d||(g=t.has(y),T=t.has(x),d=!g&&!T):(g=!0,T=!0);let _=d||g,v=d||T,P=!1;_&&(P=u(w,m,d));let I=!1;v&&(I=u(h,m,d));let S=P||I;if(S)for(let E=0;E<3;E++){let M=w+E,N=h+E,F=s[M],O=s[M+3],J=s[N],it=s[N+3];s[l+E]=F<J?F:J,s[l+E+3]=O>it?O:it}return S}}}function Hn(i,t,e,n,r,c,o){L.setBuffer(i._roots[t]),Ke(0,i,e,n,r,c,o),L.clearBuffer()}function Ke(i,t,e,n,r,c,o){let{float32Array:a,uint16Array:s,uint32Array:p}=L,f=i*2;if(k(f,s)){let l=q(i,p),m=X(f,s);Fn(t,e,n,l,m,r,c,o)}else{let l=K(i);st(l,a,n,c,o)&&Ke(l,t,e,n,r,c,o);let m=W(i,p);st(m,a,n,c,o)&&Ke(m,t,e,n,r,c,o)}}var _i=["x","y","z"];function qn(i,t,e,n,r,c){L.setBuffer(i._roots[t]);let o=We(0,i,e,n,r,c);return L.clearBuffer(),o}function We(i,t,e,n,r,c){let{float32Array:o,uint16Array:a,uint32Array:s}=L,p=i*2;if(k(p,a)){let u=q(i,s),l=X(p,a);return Ln(t,e,n,u,l,r,c)}else{let u=se(i,s),l=_i[u],b=n.direction[l]>=0,B,A;b?(B=K(i),A=W(i,s)):(B=W(i,s),A=K(i));let h=st(B,o,n,r,c)?We(B,t,e,n,r,c):null;if(h){let d=h.point[l];if(b?d<=o[A+u]:d>=o[A+u+3])return h}let x=st(A,o,n,r,c)?We(A,t,e,n,r,c):null;return h&&x?h.distance<=x.distance?h:x:h||x||null}}var Ae=require("three");var ge=new Ae.Box3,Vt=new Z,zt=new Z,$t=new Ae.Matrix4,Xn=new H,we=new H;function Gn(i,t,e,n){L.setBuffer(i._roots[t]);let r=Ye(0,i,e,n);return L.clearBuffer(),r}function Ye(i,t,e,n,r=null){let{float32Array:c,uint16Array:o,uint32Array:a}=L,s=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),Xn.set(e.boundingBox.min,e.boundingBox.max,n),r=Xn),k(s,o)){let f=t.geometry,u=f.index,l=f.attributes.position,m=e.index,b=e.attributes.position,B=q(i,a),A=X(s,o);if($t.copy(n).invert(),e.boundsTree)return R(i,c,we),we.matrix.copy($t),we.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:h=>we.intersectsBox(h),intersectsTriangle:h=>{h.a.applyMatrix4(n),h.b.applyMatrix4(n),h.c.applyMatrix4(n),h.needsUpdate=!0;for(let y=B,x=A+B;y<x;y++)if(V(zt,3*t.resolveTriangleIndex(y),u,l),zt.needsUpdate=!0,h.intersectsTriangle(zt))return!0;return!1}});{let w=tt(e);for(let h=B,y=A+B;h<y;h++){let x=t.resolveTriangleIndex(h);V(Vt,3*x,u,l),Vt.a.applyMatrix4($t),Vt.b.applyMatrix4($t),Vt.c.applyMatrix4($t),Vt.needsUpdate=!0;for(let d=0,g=w*3;d<g;d+=3)if(V(zt,d,m,b),zt.needsUpdate=!0,Vt.intersectsTriangle(zt))return!0}}}else{let f=i+8,u=a[i+6];return R(f,c,ge),!!(r.intersectsBox(ge)&&Ye(f,t,e,n,r)||(R(u,c,ge),r.intersectsBox(ge)&&Ye(u,t,e,n,r)))}}var _t=require("three");var be=new _t.Matrix4,Ze=new H,Jt=new H,Ei=new _t.Vector3,Ii=new _t.Vector3,Di=new _t.Vector3,Mi=new _t.Vector3;function Kn(i,t,e,n={},r={},c=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Ze.set(t.boundingBox.min,t.boundingBox.max,e),Ze.needsUpdate=!0;let a=i.geometry,s=a.attributes.position,p=a.index,f=t.attributes.position,u=t.index,l=$.getPrimitive(),m=$.getPrimitive(),b=Ei,B=Ii,A=null,w=null;r&&(A=Di,w=Mi);let h=1/0,y=null,x=null;return be.copy(e).invert(),Jt.matrix.copy(be),i.shapecast({boundsTraverseOrder:d=>Ze.distanceToBox(d),intersectsBounds:(d,g,T)=>T<h&&T<o?(g&&(Jt.min.copy(d.min),Jt.max.copy(d.max),Jt.needsUpdate=!0),!0):!1,intersectsRange:(d,g)=>{if(t.boundsTree){let T=t.boundsTree;return T.shapecast({boundsTraverseOrder:_=>Jt.distanceToBox(_),intersectsBounds:(_,v,P)=>P<h&&P<o,intersectsRange:(_,v)=>{for(let P=_,I=_+v;P<I;P++){let S=T.resolveTriangleIndex(P);V(m,3*S,u,f),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let E=d,M=d+g;E<M;E++){let N=i.resolveTriangleIndex(E);V(l,3*N,p,s),l.needsUpdate=!0;let F=l.distanceToTriangle(m,b,A);if(F<h&&(B.copy(b),w&&w.copy(A),h=F,y=E,x=P),F<c)return!0}}}})}else{let T=tt(t);for(let _=0,v=T;_<v;_++){V(m,3*_,u,f),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let P=d,I=d+g;P<I;P++){let S=i.resolveTriangleIndex(P);V(l,3*S,p,s),l.needsUpdate=!0;let E=l.distanceToTriangle(m,b,A);if(E<h&&(B.copy(b),w&&w.copy(A),h=E,y=P,x=_),E<c)return!0}}}}}),$.releasePrimitive(l),$.releasePrimitive(m),h===1/0?null:(n.point?n.point.copy(B):n.point=B.clone(),n.distance=h,n.faceIndex=y,r&&(r.point?r.point.copy(w):r.point=w.clone(),r.point.applyMatrix4(be),B.applyMatrix4(be),r.distance=B.sub(r.point).length(),r.faceIndex=x),n)}function Wn(){return typeof SharedArrayBuffer<"u"}var gt=require("three");var te=new L.constructor,Se=new L.constructor,Tt=new xt(()=>new gt.Box3),Ut=new gt.Box3,Ot=new gt.Box3,Qe=new gt.Box3,je=new gt.Box3,$e=!1;function Yn(i,t,e,n){if($e)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");$e=!0;let r=i._roots,c=t._roots,o,a=0,s=0,p=new gt.Matrix4().copy(e).invert();for(let f=0,u=r.length;f<u;f++){te.setBuffer(r[f]),s=0;let l=Tt.getPrimitive();R(0,te.float32Array,l),l.applyMatrix4(p);for(let m=0,b=c.length;m<b&&(Se.setBuffer(c[m]),o=ct(0,0,e,p,n,a,s,0,0,l),Se.clearBuffer(),s+=c[m].length,!o);m++);if(Tt.releasePrimitive(l),te.clearBuffer(),a+=r[f].length,o)break}return $e=!1,o}function ct(i,t,e,n,r,c=0,o=0,a=0,s=0,p=null,f=!1){let u,l;f?(u=Se,l=te):(u=te,l=Se);let m=u.float32Array,b=u.uint32Array,B=u.uint16Array,A=l.float32Array,w=l.uint32Array,h=l.uint16Array,y=i*2,x=t*2,d=k(y,B),g=k(x,h),T=!1;if(g&&d)f?T=r(q(t,w),X(t*2,h),q(i,b),X(i*2,B),s,o+t,a,c+i):T=r(q(i,b),X(i*2,B),q(t,w),X(t*2,h),a,c+i,s,o+t);else if(g){let _=Tt.getPrimitive();R(t,A,_),_.applyMatrix4(e);let v=K(i),P=W(i,b);R(v,m,Ut),R(P,m,Ot);let I=_.intersectsBox(Ut),S=_.intersectsBox(Ot);T=I&&ct(t,v,n,e,r,o,c,s,a+1,_,!f)||S&&ct(t,P,n,e,r,o,c,s,a+1,_,!f),Tt.releasePrimitive(_)}else{let _=K(t),v=W(t,w);R(_,A,Qe),R(v,A,je);let P=p.intersectsBox(Qe),I=p.intersectsBox(je);if(P&&I)T=ct(i,_,e,n,r,c,o,a,s+1,p,f)||ct(i,v,e,n,r,c,o,a,s+1,p,f);else if(P)if(d)T=ct(i,_,e,n,r,c,o,a,s+1,p,f);else{let S=Tt.getPrimitive();S.copy(Qe).applyMatrix4(e);let E=K(i),M=W(i,b);R(E,m,Ut),R(M,m,Ot);let N=S.intersectsBox(Ut),F=S.intersectsBox(Ot);T=N&&ct(_,E,n,e,r,o,c,s,a+1,S,!f)||F&&ct(_,M,n,e,r,o,c,s,a+1,S,!f),Tt.releasePrimitive(S)}else if(I)if(d)T=ct(i,v,e,n,r,c,o,a,s+1,p,f);else{let S=Tt.getPrimitive();S.copy(je).applyMatrix4(e);let E=K(i),M=W(i,b);R(E,m,Ut),R(M,m,Ot);let N=S.intersectsBox(Ut),F=S.intersectsBox(Ot);T=N&&ct(v,E,n,e,r,o,c,s,a+1,S,!f)||F&&ct(v,M,n,e,r,o,c,s,a+1,S,!f),Tt.releasePrimitive(S)}}return T}var Be=new H,Zn=new wt.Box3,Ni={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},ee=class i{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,r=t._roots,c=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:r.map(s=>s.slice()),index:o?o.array.slice():null,indirectBuffer:c?c.slice():null}:a={roots:r,index:o?o.array:null,indirectBuffer:c},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:r,roots:c,indirectBuffer:o}=t,a=new i(e,{...n,[ie]:!0});if(a._roots=c,a._indirectBuffer=o||null,n.setIndex){let s=e.getIndex();if(s===null){let p=new wt.BufferAttribute(t.index,1,!1);e.setIndex(p)}else s.array!==r&&(s.array.set(r),s.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...Ni,[ie]:!1},e),e.useSharedArrayBuffer&&!Wn())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[ie]||(gn(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new wt.Box3))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?kn:Nn)(this,t)}traverse(t,e=0){let n=this._roots[e],r=new Uint32Array(n),c=new Uint16Array(n);o(0);function o(a,s=0){let p=a*2,f=c[p+15]===65535;if(f){let u=r[a+6],l=c[p+14];t(s,f,new Float32Array(n,a*4,6),u,l)}else{let u=a+32/4,l=r[a+6],m=r[a+7];t(s,f,new Float32Array(n,a*4,6),m)||(o(u,s+1),o(l,s+1))}}}raycast(t,e=wt.FrontSide,n=0,r=1/0){let c=this._roots,o=this.geometry,a=[],s=e.isMaterial,p=Array.isArray(e),f=o.groups,u=s?e.side:e,l=this.indirect?Hn:Rn;for(let m=0,b=c.length;m<b;m++){let B=p?e[f[m].materialIndex].side:u,A=a.length;if(l(this,m,B,t,a,n,r),p){let w=f[m].materialIndex;for(let h=A,y=a.length;h<y;h++)a[h].face.materialIndex=w}}return a}raycastFirst(t,e=wt.FrontSide,n=0,r=1/0){let c=this._roots,o=this.geometry,a=e.isMaterial,s=Array.isArray(e),p=null,f=o.groups,u=a?e.side:e,l=this.indirect?qn:Vn;for(let m=0,b=c.length;m<b;m++){let B=s?e[f[m].materialIndex].side:u,A=l(this,m,B,t,n,r);A!=null&&(p==null||A.distance<p.distance)&&(p=A,s&&(A.face.materialIndex=f[m].materialIndex))}return p}intersectsGeometry(t,e){let n=!1,r=this._roots,c=this.indirect?Gn:Un;for(let o=0,a=r.length;o<a&&(n=c(this,o,t,e),!n);o++);return n}shapecast(t){let e=$.getPrimitive(),n=this.indirect?Cn:Mn,{boundsTraverseOrder:r,intersectsBounds:c,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let u=o;o=(l,m,b,B,A)=>u(l,m,b,B,A)?!0:n(l,m,this,a,b,B,e)}else o||(a?o=(u,l,m,b)=>n(u,l,this,a,m,b,e):o=(u,l,m)=>m);let s=!1,p=0,f=this._roots;for(let u=0,l=f.length;u<l;u++){let m=f[u];if(s=Bn(this,u,c,o,r,p),s)break;p+=m.byteLength}return $.releasePrimitive(e),s}bvhcast(t,e,n){let{intersectsRanges:r,intersectsTriangles:c}=n,o=$.getPrimitive(),a=this.geometry.index,s=this.geometry.attributes.position,p=this.indirect?b=>{let B=this.resolveTriangleIndex(b);V(o,B*3,a,s)}:b=>{V(o,b*3,a,s)},f=$.getPrimitive(),u=t.geometry.index,l=t.geometry.attributes.position,m=t.indirect?b=>{let B=t.resolveTriangleIndex(b);V(f,B*3,u,l)}:b=>{V(f,b*3,u,l)};if(c){let b=(B,A,w,h,y,x,d,g)=>{for(let T=w,_=w+h;T<_;T++){m(T),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let v=B,P=B+A;v<P;v++)if(p(v),o.needsUpdate=!0,c(o,f,v,T,y,x,d,g))return!0}return!1};if(r){let B=r;r=function(A,w,h,y,x,d,g,T){return B(A,w,h,y,x,d,g,T)?!0:b(A,w,h,y,x,d,g,T)}}else r=b}return Yn(this,t,e,r)}intersectsBox(t,e){return Be.set(t.min,t.max,e),Be.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Be.intersectsBox(n),intersectsTriangle:n=>Be.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},r={},c=0,o=1/0){return(this.indirect?Kn:On)(this,t,e,n,r,c,o)}closestPointToPoint(t,e={},n=0,r=1/0){return vn(this,t,e,n,r)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{R(0,new Float32Array(n),Zn),t.union(Zn)}),t}};var Qn=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var jn=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var ps=`
	${Qn}
	${jn}
`;function Je(i,{filter:t=()=>!0,unitsPerMeter:e=1}={}){i.updateWorldMatrix(!0,!0);let n=[],r=new Q.Vector3;if(i.traverseVisible(o=>{if(!o.isMesh||o.isSkinnedMesh||o.isBatchedMesh||o.userData.decor||o.userData.walkin===!1||!t(o))return;let a=o.isInstancedMesh?o.count:1,s=o.geometry,p=s.attributes.position,f=s.index?s.index.count:p.count;if(f*a+n.length/3>9e5)throw Error("\u8BF7\u5148\u5C06\u6A21\u578B\u7B80\u5316\u5230 30 \u4E07\u4E2A\u4E09\u89D2\u5F62\u4EE5\u5185");let u=new Q.Matrix4;for(let l=0;l<a;l++){o.isInstancedMesh?(o.getMatrixAt(l,u),u.premultiply(o.matrixWorld)):u.copy(o.matrixWorld);for(let m=0;m<f;m++){if(r.fromBufferAttribute(p,s.index?s.index.getX(m):m).applyMatrix4(u).divideScalar(e),!Number.isFinite(r.x+r.y+r.z))throw Error("\u6A21\u578B\u5750\u6807\u65E0\u6548");n.push(r.x,r.y,r.z)}}}),!n.length)throw Error("\u627E\u4E0D\u5230\u53EF\u884C\u8D70\u7684\u7F51\u683C");let c=new Q.BufferGeometry;return c.setAttribute("position",new Q.Float32BufferAttribute(n,3)),new ee(c)}var ve=class{constructor(t){this.tree=t,this.feet=new Q.Vector3,this.segment=new Q.Line3,this.box=new Q.Box3,this.surface=new Q.Vector3,this.axis=new Q.Vector3,this.move=new Q.Vector3,this.radius=.28,this.eyeHeight=1.6,this.reset(new Q.Vector3)}reset(t){this.feet.copy(t),this.vy=0,this.grounded=!1}resolve(){let{feet:t,box:e,segment:n,surface:r,axis:c,radius:o}=this;n.start.copy(t).y+=o,n.end.copy(t).y+=1.78-o,e.min.copy(n.start).addScalar(-o),e.max.copy(n.end).addScalar(o),this.tree.shapecast({intersectsBounds:a=>e.intersectsBox(a),intersectsTriangle:a=>{let s=a.closestPointToSegment(n,r,c);return s>=o||s<1e-9||(c.sub(r).divideScalar(s),c.y>.62&&this.vy<=0&&(this.grounded=!0,this.vy=0),c.y<-.62&&this.vy>0&&(this.vy=0),c.multiplyScalar(o-s),n.start.add(c),n.end.add(c)),!1}}),t.copy(n.start).y-=o}step(t,{forward:e=0,right:n=0,yaw:r=0,run:c=!1,jump:o=!1}={}){if(t=Math.min(.08,Math.max(0,t)),!t)return;let a=Math.ceil(t*120),s=t/a,p=Math.sin(r),f=Math.cos(r);this.move.set(n*f-e*p,0,-e*f-n*p).clampLength(0,1).multiplyScalar((c?6.6:3.6)*s),o&&this.grounded&&(this.vy=6.4);for(let u=0;u<a;u++)this.grounded=!1,this.vy=Math.max(-20,this.vy-18*s),this.feet.add(this.move).y+=this.vy*s,this.resolve(),this.resolve();return this.feet}};var tn=new WeakSet,$n=new G.Vector3(0,-1,0),Li=i=>Array.isArray(i)?new G.Vector3(...i):new G.Vector3().copy(i);function Ci({scene:i,camera:t,renderer:e,canvas:n=e?.domElement,controls:r,world:c=i,spawn:o,yaw:a,pitch:s,unitsPerMeter:p=1,filter:f,auto:u=!0,restoreCamera:l=!0,sensitivity:m=.0045,touch:b=!0,onChange:B}={}){if(!t?.isPerspectiveCamera||!c?.isObject3D||!n?.addEventListener)throw Error("\u9700\u8981\u573A\u666F\u3001\u900F\u89C6\u76F8\u673A\u548C\u6E32\u67D3\u753B\u5E03");if(tn.has(n))throw Error("\u6B64\u753B\u5E03\u5DF2\u7ECF\u542F\u7528 WalkIn");if(!(p>0&&Number.isFinite(p)))throw Error("unitsPerMeter \u5FC5\u987B\u4E3A\u6B63\u6570");let A=n.ownerDocument.defaultView,w={position:t.position.clone(),quaternion:t.quaternion.clone(),enabled:r?.enabled,touchAction:n.style.touchAction},h=new ve(Je(c,{filter:f,unitsPerMeter:p})),y=()=>h.tree.getBoundingBox(new G.Box3).min.y-5,x=y(),d=new G.Vector3,g=new G.Quaternion,T=new G.Quaternion,_=new G.Euler().setFromQuaternion(t.getWorldQuaternion(g),"YXZ"),v=a??_.y,P=s??0,I=v,S=P;function E(){if(o!=null){let Y=Li(o).divideScalar(p);if(!Number.isFinite(Y.x+Y.y+Y.z))throw Error("\u51FA\u751F\u70B9\u5750\u6807\u65E0\u6548");return Y}let D=t.getWorldPosition(new G.Vector3).divideScalar(p),U=new G.Ray(D,t.getWorldDirection(new G.Vector3));for(let Y of[new G.Ray(D,$n),U]){let ot=h.tree.raycastFirst(Y,G.DoubleSide);if(ot&&Math.abs(ot.face.normal.y)>.65)return ot.point.clone().addScaledVector($n,-.01)}throw Error("\u76F8\u673A\u4E0B\u65B9\u548C\u89C6\u7EBF\u4E2D\u6CA1\u6709\u5730\u9762\u3002\u8BF7\u901A\u8FC7 spawn \u6307\u5B9A\u811A\u5E95\u5750\u6807")}let M=E(),N=new Set,F=new Map,O=!0,J=!1,it=0,mt=0,at=!1,dt=0,At=0,kt=-1/0,lt=[];function ft(D,U,Y){D.addEventListener(U,Y),lt.push(()=>D.removeEventListener(U,Y))}function Et(){N.clear(),at=!1,dt=At=0,kt=-1/0;for(let D of F.keys())n.hasPointerCapture(D)&&n.releasePointerCapture(D);F.clear()}function ne(){d.copy(h.feet).y+=h.eyeHeight,d.multiplyScalar(p),g.setFromEuler(_.set(S,I,0,"YXZ"));let D=t.parent;D&&(D.worldToLocal(d),g.premultiply(D.getWorldQuaternion(T).invert())),t.position.copy(d),t.quaternion.copy(g),t.updateMatrixWorld()}function It(){J||(Et(),I=v,S=P,h.reset(M),ne())}let Pe=D=>D.target?.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(D.target?.tagName),_e=new Set(["KeyW","KeyS","KeyA","KeyD","KeyR","Space","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);ft(A,"keydown",D=>{if(!(!O||D.defaultPrevented||D.metaKey||D.ctrlKey||D.altKey||Pe(D)||!_e.has(D.code))&&!(D.code==="Space"&&D.target?.tagName==="BUTTON")){if(D.code==="KeyR"){D.repeat||It();return}(D.code==="Space"||D.code.startsWith("Arrow"))&&D.preventDefault(),N.add(D.code),D.code==="Space"&&!D.repeat&&(at=!0)}}),ft(A,"keyup",D=>N.delete(D.code)),ft(A,"blur",Et),ft(n.ownerDocument,"visibilitychange",Et),ft(n,"pointerdown",D=>{if(!O||D.button!==0||!b&&D.pointerType==="touch")return;let U=n.getBoundingClientRect(),Y=D.pointerType==="touch"&&D.clientX-U.left<U.width*.45;if([...F.values()].some(bt=>bt.stick===Y))return;let ot=n.ownerDocument.activeElement;ot!==n&&ot?.blur&&ot.blur(),n.setPointerCapture(D.pointerId),F.set(D.pointerId,{x:D.clientX,y:D.clientY,stick:Y,distance:0,time:D.timeStamp})}),ft(n,"pointermove",D=>{let U=F.get(D.pointerId);if(!U||!O)return;let Y=D.clientX-U.x,ot=D.clientY-U.y;if(U.stick){let bt=Math.max(42,Math.hypot(Y,ot));dt=Y/bt,At=-ot/bt}else{U.x=D.clientX,U.y=D.clientY,U.distance+=Math.hypot(Y,ot);let bt=m*(D.pointerType==="touch"?1.35:1);I-=Y*bt,S=Math.max(-1.54,Math.min(1.54,S-ot*bt))}});function Ht(D){let U=F.get(D.pointerId);U&&(U.stick?dt=At=0:D.type==="pointerup"&&D.pointerType==="touch"&&U.distance<10&&D.timeStamp-U.time<250&&(D.timeStamp-kt<320?(at=!0,kt=-1/0):kt=D.timeStamp),F.delete(D.pointerId))}for(let D of["pointerup","pointercancel","lostpointercapture"])ft(n,D,Ht);let qt=(...D)=>Number(D.some(U=>N.has(U)));function en(D){!O||!Number.isFinite(D)||D<=0||(h.step(D,{yaw:I,jump:at,forward:qt("KeyW","ArrowUp")-qt("KeyS","ArrowDown")+At,right:qt("KeyD","ArrowRight")-qt("KeyA","ArrowLeft")+dt,run:qt("ShiftLeft","ShiftRight")}),at=!1,h.feet.y<x&&It(),ne(),B?.())}function nn(D){if(!O)return;let U=mt?(D-mt)/1e3:1/60;mt=D,it=A.requestAnimationFrame(nn),en(U)}function on(){r&&(r.enabled=!1),b&&(n.style.touchAction="none"),mt=0,u&&(it=A.requestAnimationFrame(nn))}function rn(){O&&(O=!1,Et(),A.cancelAnimationFrame(it),n.style.touchAction=w.touchAction)}function Jn(){J||O||(O=!0,on())}function ti(){J||(rn(),J=!0,lt.forEach(D=>D()),tn.delete(n),r&&(r.enabled=w.enabled),l&&(t.position.copy(w.position),t.quaternion.copy(w.quaternion),t.updateMatrixWorld()))}function ei(D=c){J||(h.tree=Je(D,{filter:f,unitsPerMeter:p}),c=D,x=y())}return tn.add(n),It(),on(),{update:en,reset:It,rebuild:ei,pause:rn,resume:Jn,dispose:ti,get grounded(){return h.grounded},get position(){return h.feet.clone().multiplyScalar(p)}}}
})(module,require);
    return module.exports;
  }
  global.WalkIn={attach(options){
    const three=options.THREE||global.THREE;
    if(!three)throw Error('Pass the Three.js namespace as THREE');
    if(!cache.has(three)) cache.set(three,create(three));
    return cache.get(three).attach(options);
  }};
})(globalThis);