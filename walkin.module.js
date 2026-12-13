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
import{Vector3 as Vt,Euler as to,Quaternion as Jn,Box3 as eo,Ray as ti,DoubleSide as no}from"three";import{Matrix4 as Zi,Vector3 as Rt,Box3 as Qi,Line3 as ji,BufferGeometry as $i,Float32BufferAttribute as Ji}from"three";import{BufferAttribute as Ki,Box3 as Qn,FrontSide as Yn}from"three";var nn=Math.pow(2,-24),ie=Symbol("SKIP_GENERATION");import{BufferAttribute as ri}from"three";function si(i){return i.index?i.index.count:i.attributes.position.count}function Z(i){return si(i)/3}function ci(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function on(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=ci(e,n);i.setIndex(new ri(r,1));for(let c=0;c<e;c++)r[c]=c}}function Ee(i,t){let e=Z(i),n=t||i.drawRange,r=n.start/3,c=(n.start+n.count)/3,o=Math.max(0,r),a=Math.min(e,c)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Ie(i,t){if(!i.groups||!i.groups.length)return Ee(i,t);let e=[],n=new Set,r=t||i.drawRange,c=r.start/3,o=(r.start+r.count)/3;for(let s of i.groups){let p=s.start/3,f=(s.start+s.count)/3;n.add(Math.max(c,p)),n.add(Math.min(o,f))}let a=Array.from(n.values()).sort((s,p)=>s-p);for(let s=0;s<a.length-1;s++){let p=a[s],f=a[s+1];e.push({offset:Math.floor(p),count:Math.floor(f-p)})}return e}function rn(i,t){let e=Z(i),n=Ie(i,t).sort((o,a)=>o.offset-a.offset),r=n[n.length-1];r.count=Math.min(e-r.offset,r.count);let c=0;return n.forEach(({count:o})=>c+=o),e!==c}function oe(i,t,e,n,r){let c=1/0,o=1/0,a=1/0,s=-1/0,p=-1/0,f=-1/0,u=1/0,l=1/0,m=1/0,b=-1/0,B=-1/0,A=-1/0;for(let w=t*6,h=(t+e)*6;w<h;w+=6){let y=i[w+0],x=i[w+1],d=y-x,g=y+x;d<c&&(c=d),g>s&&(s=g),y<u&&(u=y),y>b&&(b=y);let T=i[w+2],_=i[w+3],v=T-_,P=T+_;v<o&&(o=v),P>p&&(p=P),T<l&&(l=T),T>B&&(B=T);let I=i[w+4],S=i[w+5],E=I-S,M=I+S;E<a&&(a=E),M>f&&(f=M),I<m&&(m=I),I>A&&(A=I)}n[0]=c,n[1]=o,n[2]=a,n[3]=s,n[4]=p,n[5]=f,r[0]=u,r[1]=l,r[2]=m,r[3]=b,r[4]=B,r[5]=A}function sn(i,t=null,e=null,n=null){let r=i.attributes.position,c=i.index?i.index.array:null,o=Z(i),a=r.normalized,s;t===null?s=new Float32Array(o*6):s=t,e=e||0,n=n||o;let p=r.array,f=r.offset||0,u=3;r.isInterleavedBufferAttribute&&(u=r.data.stride);let l=["getX","getY","getZ"];for(let m=e;m<e+n;m++){let b=m*3,B=m*6,A=b+0,w=b+1,h=b+2;c&&(A=c[A],w=c[w],h=c[h]),a||(A=A*u+f,w=w*u+f,h=h*u+f);for(let y=0;y<3;y++){let x,d,g;a?(x=r[l[y]](A),d=r[l[y]](w),g=r[l[y]](h)):(x=p[A+y],d=p[w+y],g=p[h+y]);let T=x;d<T&&(T=d),g<T&&(T=g);let _=x;d>_&&(_=d),g>_&&(_=g);let v=(_-T)/2,P=y*2;s[B+P+0]=T+v,s[B+P+1]=v+(Math.abs(T)+v)*nn}}return s}function C(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function De(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let r=i[n+3]-i[n];r>e&&(e=r,t=n)}return t}function Me(i,t){t.set(i)}function Ne(i,t,e){let n,r;for(let c=0;c<3;c++){let o=c+3;n=i[c],r=t[c],e[c]=n<r?n:r,n=i[o],r=t[o],e[o]=n>r?n:r}}function kt(i,t,e){for(let n=0;n<3;n++){let r=t[i+2*n],c=t[i+2*n+1],o=r-c,a=r+c;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Bt(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}var ct=32,li=(i,t)=>i.candidate-t.candidate,ut=new Array(ct).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),re=new Float32Array(6);function ln(i,t,e,n,r,c){let o=-1,a=0;if(c===0)o=De(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(c===1)o=De(i),o!==-1&&(a=fi(e,n,r,o));else if(c===2){let s=Bt(i),p=1.25*r,f=n*6,u=(n+r)*6;for(let l=0;l<3;l++){let m=t[l],A=(t[l+3]-m)/ct;if(r<ct/4){let w=[...ut];w.length=r;let h=0;for(let x=f;x<u;x+=6,h++){let d=w[h];d.candidate=e[x+2*l],d.count=0;let{bounds:g,leftCacheBounds:T,rightCacheBounds:_}=d;for(let v=0;v<3;v++)_[v]=1/0,_[v+3]=-1/0,T[v]=1/0,T[v+3]=-1/0,g[v]=1/0,g[v+3]=-1/0;kt(x,e,g)}w.sort(li);let y=r;for(let x=0;x<y;x++){let d=w[x];for(;x+1<y&&w[x+1].candidate===d.candidate;)w.splice(x+1,1),y--}for(let x=f;x<u;x+=6){let d=e[x+2*l];for(let g=0;g<y;g++){let T=w[g];d>=T.candidate?kt(x,e,T.rightCacheBounds):(kt(x,e,T.leftCacheBounds),T.count++)}}for(let x=0;x<y;x++){let d=w[x],g=d.count,T=r-d.count,_=d.leftCacheBounds,v=d.rightCacheBounds,P=0;g!==0&&(P=Bt(_)/s);let I=0;T!==0&&(I=Bt(v)/s);let S=1+1.25*(P*g+I*T);S<p&&(o=l,p=S,a=d.candidate)}}else{for(let y=0;y<ct;y++){let x=ut[y];x.count=0,x.candidate=m+A+y*A;let d=x.bounds;for(let g=0;g<3;g++)d[g]=1/0,d[g+3]=-1/0}for(let y=f;y<u;y+=6){let g=~~((e[y+2*l]-m)/A);g>=ct&&(g=ct-1);let T=ut[g];T.count++,kt(y,e,T.bounds)}let w=ut[ct-1];Me(w.bounds,w.rightCacheBounds);for(let y=ct-2;y>=0;y--){let x=ut[y],d=ut[y+1];Ne(x.bounds,d.rightCacheBounds,x.rightCacheBounds)}let h=0;for(let y=0;y<ct-1;y++){let x=ut[y],d=x.count,g=x.bounds,_=ut[y+1].rightCacheBounds;d!==0&&(h===0?Me(g,re):Ne(g,re,re)),h+=d;let v=0,P=0;h!==0&&(v=Bt(re)/s);let I=r-h;I!==0&&(P=Bt(_)/s);let S=1+1.25*(v*h+P*I);S<p&&(o=l,p=S,a=x.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${c} used.`);return{axis:o,pos:a}}function fi(i,t,e,n){let r=0;for(let c=t,o=t+e;c<o;c++)r+=i[c*6+n*2];return r/e}var vt=class{constructor(){this.boundingData=new Float32Array(6)}};function fn(i,t,e,n,r,c){let o=n,a=n+r-1,s=c.pos,p=c.axis*2;for(;;){for(;o<=a&&e[o*6+p]<s;)o++;for(;o<=a&&e[a*6+p]>=s;)a--;if(o<a){for(let f=0;f<3;f++){let u=t[o*3+f];t[o*3+f]=t[a*3+f],t[a*3+f]=u}for(let f=0;f<6;f++){let u=e[o*6+f];e[o*6+f]=e[a*6+f],e[a*6+f]=u}o++,a--}else return o}}function un(i,t,e,n,r,c){let o=n,a=n+r-1,s=c.pos,p=c.axis*2;for(;;){for(;o<=a&&e[o*6+p]<s;)o++;for(;o<=a&&e[a*6+p]>=s;)a--;if(o<a){let f=i[o];i[o]=i[a],i[a]=f;for(let u=0;u<6;u++){let l=e[o*6+u];e[o*6+u]=e[a*6+u],e[a*6+u]=l}o++,a--}else return o}}function U(i,t){return t[i+15]===65535}function k(i,t){return t[i+6]}function H(i,t){return t[i+14]}function q(i){return i+8}function X(i,t){return t[i+6]}function se(i,t){return t[i+7]}var pn,Ht,ce,mn,ui=Math.pow(2,32);function ae(i){return"count"in i?1:1+ae(i.left)+ae(i.right)}function dn(i,t,e){return pn=new Float32Array(e),Ht=new Uint32Array(e),ce=new Uint16Array(e),mn=new Uint8Array(e),Fe(i,t)}function Fe(i,t){let e=i/4,n=i/2,r="count"in t,c=t.boundingData;for(let o=0;o<6;o++)pn[e+o]=c[o];if(r)if(t.buffer){let o=t.buffer;mn.set(new Uint8Array(o),i);for(let a=i,s=i+o.byteLength;a<s;a+=32){let p=a/2;U(p,ce)||(Ht[a/4+6]+=e)}return i+o.byteLength}else{let o=t.offset,a=t.count;return Ht[e+6]=o,ce[n+14]=a,ce[n+15]=65535,i+32}else{let o=t.left,a=t.right,s=t.splitAxis,p;if(p=Fe(i+32,o),p/4>ui)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Ht[e+6]=p/4,p=Fe(p,a),Ht[e+7]=s,p}}function pi(i,t){let e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,r=n?4:2,c=t?new SharedArrayBuffer(e*r):new ArrayBuffer(e*r),o=n?new Uint32Array(c):new Uint16Array(c);for(let a=0,s=o.length;a<s;a++)o[a]=a;return o}function mi(i,t,e,n,r){let{maxDepth:c,verbose:o,maxLeafTris:a,strategy:s,onProgress:p,indirect:f}=r,u=i._indirectBuffer,l=i.geometry,m=l.index?l.index.array:null,b=f?un:fn,B=Z(l),A=new Float32Array(6),w=!1,h=new vt;return oe(t,e,n,h.boundingData,A),x(h,e,n,A),h;function y(d){p&&p(d/B)}function x(d,g,T,_=null,v=0){if(!w&&v>=c&&(w=!0,o&&(console.warn(`MeshBVH: Max depth of ${c} reached when generating BVH. Consider increasing maxDepth.`),console.warn(l))),T<=a||v>=c)return y(g+T),d.offset=g,d.count=T,d;let P=ln(d.boundingData,_,t,g,T,s);if(P.axis===-1)return y(g+T),d.offset=g,d.count=T,d;let I=b(u,m,t,g,T,P);if(I===g||I===g+T)y(g+T),d.offset=g,d.count=T;else{d.splitAxis=P.axis;let S=new vt,E=g,M=I-g;d.left=S,oe(t,E,M,S.boundingData,A),x(S,E,M,A,v+1);let N=new vt,F=I,z=T-M;d.right=N,oe(t,F,z,N.boundingData,A),x(N,F,z,A,v+1)}return d}}function yn(i,t){let e=i.geometry;t.indirect&&(i._indirectBuffer=pi(e,t.useSharedArrayBuffer),rn(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||on(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=Ee(e,t.range),c=sn(e,null,r[0].offset,r[0].count),o=t.indirect?r:Ie(e,t.range);i._roots=o.map(a=>{let s=mi(i,c,a.offset,a.count,t),p=ae(s),f=new n(32*p);return dn(0,s,f),f})}import{Vector3 as pt,Matrix4 as gn,Line3 as wn}from"three";import{Vector3 as di}from"three";var Q=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,r=-1/0;for(let c=0,o=t.length;c<o;c++){let s=t[c][e];n=s<n?s:n,r=s>r?s:r}this.min=n,this.max=r}setFromPoints(t,e){let n=1/0,r=-1/0;for(let c=0,o=e.length;c<o;c++){let a=e[c],s=t.dot(a);n=s<n?s:n,r=s>r?s:r}this.min=n,this.max=r}isSeparated(t){return this.min>t.max||t.min>this.max}};Q.prototype.setFromBox=(function(){let i=new di;return function(e,n){let r=n.min,c=n.max,o=1/0,a=-1/0;for(let s=0;s<=1;s++)for(let p=0;p<=1;p++)for(let f=0;f<=1;f++){i.x=r.x*s+c.x*(1-s),i.y=r.y*p+c.y*(1-p),i.z=r.z*f+c.z*(1-f);let u=e.dot(i);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();var Mo=(function(){let i=new Q;return function(e,n){let r=e.points,c=e.satAxes,o=e.satBounds,a=n.points,s=n.satAxes,p=n.satBounds;for(let f=0;f<3;f++){let u=o[f],l=c[f];if(i.setFromPoints(l,a),u.isSeparated(i))return!1}for(let f=0;f<3;f++){let u=p[f],l=s[f];if(i.setFromPoints(l,r),u.isSeparated(i))return!1}}})();import{Triangle as gi,Vector3 as et,Vector2 as hn,Line3 as Pt,Plane as wi}from"three";import{Vector3 as Tt,Vector2 as yi,Plane as xi,Line3 as hi}from"three";var Ti=(function(){let i=new Tt,t=new Tt,e=new Tt;return function(r,c,o){let a=r.start,s=i,p=c.start,f=t;e.subVectors(a,p),i.subVectors(r.end,r.start),t.subVectors(c.end,c.start);let u=e.dot(f),l=f.dot(s),m=f.dot(f),b=e.dot(s),A=s.dot(s)*m-l*l,w,h;A!==0?w=(u*l-b*m)/A:w=0,h=(u+w*l)/m,o.x=w,o.y=h}})(),Xt=(function(){let i=new yi,t=new Tt,e=new Tt;return function(r,c,o,a){Ti(r,c,i);let s=i.x,p=i.y;if(s>=0&&s<=1&&p>=0&&p<=1){r.at(s,o),c.at(p,a);return}else if(s>=0&&s<=1){p<0?c.at(0,a):c.at(1,a),r.closestPointToPoint(a,!0,o);return}else if(p>=0&&p<=1){s<0?r.at(0,o):r.at(1,o),c.closestPointToPoint(o,!0,a);return}else{let f;s<0?f=r.start:f=r.end;let u;p<0?u=c.start:u=c.end;let l=t,m=e;if(r.closestPointToPoint(u,!0,t),c.closestPointToPoint(f,!0,e),l.distanceToSquared(u)<=m.distanceToSquared(f)){o.copy(l),a.copy(u);return}else{o.copy(f),a.copy(m);return}}}})(),xn=(function(){let i=new Tt,t=new Tt,e=new xi,n=new hi;return function(c,o){let{radius:a,center:s}=c,{a:p,b:f,c:u}=o;if(n.start=p,n.end=f,n.closestPointToPoint(s,!0,i).distanceTo(s)<=a||(n.start=p,n.end=u,n.closestPointToPoint(s,!0,i).distanceTo(s)<=a)||(n.start=f,n.end=u,n.closestPointToPoint(s,!0,i).distanceTo(s)<=a))return!0;let B=o.getPlane(e);if(Math.abs(B.distanceToPoint(s))<=a){let w=B.projectPoint(s,t);if(o.containsPoint(w))return!0}return!1}})();var Ai=["x","y","z"],at=1e-15,Tn=at*at;function J(i){return Math.abs(i)<at}var K=class extends gi{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new et),this.satBounds=new Array(4).fill().map(()=>new Q),this.points=[this.a,this.b,this.c],this.plane=new wi,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Pt,this.needsUpdate=!0}intersectsSphere(t){return xn(t,this)}update(){let t=this.a,e=this.b,n=this.c,r=this.points,c=this.satAxes,o=this.satBounds,a=c[0],s=o[0];this.getNormal(a),s.setFromPoints(a,r);let p=c[1],f=o[1];p.subVectors(t,e),f.setFromPoints(p,r);let u=c[2],l=o[2];u.subVectors(e,n),l.setFromPoints(u,r);let m=c[3],b=o[3];m.subVectors(n,t),b.setFromPoints(m,r);let B=p.length(),A=u.length(),w=m.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,B<at?A<at||w<at?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):A<at?w<at?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):w<at&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};K.prototype.closestPointToSegment=(function(){let i=new et,t=new et,e=new Pt;return function(r,c=null,o=null){let{start:a,end:s}=r,p=this.points,f,u=1/0;for(let l=0;l<3;l++){let m=(l+1)%3;e.start.copy(p[l]),e.end.copy(p[m]),Xt(e,r,i,t),f=i.distanceToSquared(t),f<u&&(u=f,c&&c.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),f=a.distanceToSquared(i),f<u&&(u=f,c&&c.copy(i),o&&o.copy(a)),this.closestPointToPoint(s,i),f=s.distanceToSquared(i),f<u&&(u=f,c&&c.copy(i),o&&o.copy(s)),Math.sqrt(u)}})();K.prototype.intersectsTriangle=(function(){let i=new K,t=new Q,e=new Q,n=new et,r=new et,c=new et,o=new et,a=new Pt,s=new Pt,p=new et,f=new hn,u=new hn;function l(y,x,d,g){let T=n;!y.isDegenerateIntoPoint&&!y.isDegenerateIntoSegment?T.copy(y.plane.normal):T.copy(x.plane.normal);let _=y.satBounds,v=y.satAxes;for(let S=1;S<4;S++){let E=_[S],M=v[S];if(t.setFromPoints(M,x.points),E.isSeparated(t)||(o.copy(T).cross(M),t.setFromPoints(o,y.points),e.setFromPoints(o,x.points),t.isSeparated(e)))return!1}let P=x.satBounds,I=x.satAxes;for(let S=1;S<4;S++){let E=P[S],M=I[S];if(t.setFromPoints(M,y.points),E.isSeparated(t)||(o.crossVectors(T,M),t.setFromPoints(o,y.points),e.setFromPoints(o,x.points),t.isSeparated(e)))return!1}return d&&(g||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),d.start.set(0,0,0),d.end.set(0,0,0)),!0}function m(y,x,d,g,T,_,v,P,I,S,E){let M=v/(v-P);S.x=g+(T-g)*M,E.start.subVectors(x,y).multiplyScalar(M).add(y),M=v/(v-I),S.y=g+(_-g)*M,E.end.subVectors(d,y).multiplyScalar(M).add(y)}function b(y,x,d,g,T,_,v,P,I,S,E){if(T>0)m(y.c,y.a,y.b,g,x,d,I,v,P,S,E);else if(_>0)m(y.b,y.a,y.c,d,x,g,P,v,I,S,E);else if(P*I>0||v!=0)m(y.a,y.b,y.c,x,d,g,v,P,I,S,E);else if(P!=0)m(y.b,y.a,y.c,d,x,g,P,v,I,S,E);else if(I!=0)m(y.c,y.a,y.b,g,x,d,I,v,P,S,E);else return!0;return!1}function B(y,x,d,g){let T=x.degenerateSegment,_=y.plane.distanceToPoint(T.start),v=y.plane.distanceToPoint(T.end);return J(_)?J(v)?l(y,x,d,g):(d&&(d.start.copy(T.start),d.end.copy(T.start)),y.containsPoint(T.start)):J(v)?(d&&(d.start.copy(T.end),d.end.copy(T.end)),y.containsPoint(T.end)):y.plane.intersectLine(T,n)!=null?(d&&(d.start.copy(n),d.end.copy(n)),y.containsPoint(n)):!1}function A(y,x,d){let g=x.a;return J(y.plane.distanceToPoint(g))&&y.containsPoint(g)?(d&&(d.start.copy(g),d.end.copy(g)),!0):!1}function w(y,x,d){let g=y.degenerateSegment,T=x.a;return g.closestPointToPoint(T,!0,n),T.distanceToSquared(n)<Tn?(d&&(d.start.copy(T),d.end.copy(T)),!0):!1}function h(y,x,d,g){if(y.isDegenerateIntoSegment)if(x.isDegenerateIntoSegment){let T=y.degenerateSegment,_=x.degenerateSegment,v=r,P=c;T.delta(v),_.delta(P);let I=n.subVectors(_.start,T.start),S=v.x*P.y-v.y*P.x;if(J(S))return!1;let E=(I.x*P.y-I.y*P.x)/S,M=-(v.x*I.y-v.y*I.x)/S;if(E<0||E>1||M<0||M>1)return!1;let N=T.start.z+v.z*E,F=_.start.z+P.z*M;return J(N-F)?(d&&(d.start.copy(T.start).addScaledVector(v,E),d.end.copy(T.start).addScaledVector(v,E)),!0):!1}else return x.isDegenerateIntoPoint?w(y,x,d):B(x,y,d,g);else{if(y.isDegenerateIntoPoint)return x.isDegenerateIntoPoint?x.a.distanceToSquared(y.a)<Tn?(d&&(d.start.copy(y.a),d.end.copy(y.a)),!0):!1:x.isDegenerateIntoSegment?w(x,y,d):A(x,y,d);if(x.isDegenerateIntoPoint)return A(y,x,d);if(x.isDegenerateIntoSegment)return B(y,x,d,g)}}return function(x,d=null,g=!1){this.needsUpdate&&this.update(),x.isExtendedTriangle?x.needsUpdate&&x.update():(i.copy(x),i.update(),x=i);let T=h(this,x,d,g);if(T!==void 0)return T;let _=this.plane,v=x.plane,P=v.distanceToPoint(this.a),I=v.distanceToPoint(this.b),S=v.distanceToPoint(this.c);J(P)&&(P=0),J(I)&&(I=0),J(S)&&(S=0);let E=P*I,M=P*S;if(E>0&&M>0)return!1;let N=_.distanceToPoint(x.a),F=_.distanceToPoint(x.b),z=_.distanceToPoint(x.c);J(N)&&(N=0),J(F)&&(F=0),J(z)&&(z=0);let Y=N*F,j=N*z;if(Y>0&&j>0)return!1;r.copy(_.normal),c.copy(v.normal);let lt=r.cross(c),ot=0,ft=Math.abs(lt.x),xt=Math.abs(lt.y);xt>ft&&(ft=xt,ot=1),Math.abs(lt.z)>ft&&(ot=2);let rt=Ai[ot],st=this.a[rt],bt=this.b[rt],ne=this.c[rt],St=x.a[rt],Pe=x.b[rt],_e=x.c[rt];if(b(this,st,bt,ne,E,M,P,I,S,f,a))return l(this,x,d,g);if(b(x,St,Pe,_e,Y,j,N,F,z,u,s))return l(this,x,d,g);if(f.y<f.x){let Ut=f.y;f.y=f.x,f.x=Ut,p.copy(a.start),a.start.copy(a.end),a.end.copy(p)}if(u.y<u.x){let Ut=u.y;u.y=u.x,u.x=Ut,p.copy(s.start),s.start.copy(s.end),s.end.copy(p)}return f.y<u.x||u.y<f.x?!1:(d&&(u.x>f.x?d.start.copy(s.start):d.start.copy(a.start),u.y<f.y?d.end.copy(s.end):d.end.copy(a.end)),!0)}})();K.prototype.distanceToPoint=(function(){let i=new et;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();K.prototype.distanceToTriangle=(function(){let i=new et,t=new et,e=["a","b","c"],n=new Pt,r=new Pt;return function(o,a=null,s=null){let p=a||s?n:null;if(this.intersectsTriangle(o,p))return(a||s)&&(a&&p.getCenter(a),s&&p.getCenter(s)),0;let f=1/0;for(let u=0;u<3;u++){let l,m=e[u],b=o[m];this.closestPointToPoint(b,i),l=b.distanceToSquared(i),l<f&&(f=l,a&&a.copy(i),s&&s.copy(b));let B=this[m];o.closestPointToPoint(B,i),l=B.distanceToSquared(i),l<f&&(f=l,a&&a.copy(B),s&&s.copy(i))}for(let u=0;u<3;u++){let l=e[u],m=e[(u+1)%3];n.set(this[l],this[m]);for(let b=0;b<3;b++){let B=e[b],A=e[(b+1)%3];r.set(o[B],o[A]),Xt(n,r,i,t);let w=i.distanceToSquared(t);w<f&&(f=w,a&&a.copy(i),s&&s.copy(t))}}return Math.sqrt(f)}})();var O=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new pt,this.max=new pt,this.matrix=new gn,this.invMatrix=new gn,this.points=new Array(8).fill().map(()=>new pt),this.satAxes=new Array(3).fill().map(()=>new pt),this.satBounds=new Array(3).fill().map(()=>new Q),this.alignedSatBounds=new Array(3).fill().map(()=>new Q),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};O.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,r=this.points;for(let p=0;p<=1;p++)for(let f=0;f<=1;f++)for(let u=0;u<=1;u++){let l=1*p|2*f|4*u,m=r[l];m.x=p?n.x:e.x,m.y=f?n.y:e.y,m.z=u?n.z:e.z,m.applyMatrix4(t)}let c=this.satBounds,o=this.satAxes,a=r[0];for(let p=0;p<3;p++){let f=o[p],u=c[p],l=1<<p,m=r[l];f.subVectors(a,m),u.setFromPoints(f,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,"x"),s[1].setFromPointsField(r,"y"),s[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();O.prototype.intersectsBox=(function(){let i=new Q;return function(e){this.needsUpdate&&this.update();let n=e.min,r=e.max,c=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=r.x,a[0].isSeparated(i)||(i.min=n.y,i.max=r.y,a[1].isSeparated(i))||(i.min=n.z,i.max=r.z,a[2].isSeparated(i)))return!1;for(let s=0;s<3;s++){let p=o[s],f=c[s];if(i.setFromBox(p,e),f.isSeparated(i))return!1}return!0}})();O.prototype.intersectsTriangle=(function(){let i=new K,t=new Array(3),e=new Q,n=new Q,r=new pt;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,s=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let l=0;l<3;l++){let m=a[l],b=s[l];if(e.setFromPoints(b,t),m.isSeparated(e))return!1}let p=o.satBounds,f=o.satAxes,u=this.points;for(let l=0;l<3;l++){let m=p[l],b=f[l];if(e.setFromPoints(b,u),m.isSeparated(e))return!1}for(let l=0;l<3;l++){let m=s[l];for(let b=0;b<4;b++){let B=f[b];if(r.crossVectors(m,B),e.setFromPoints(r,t),n.setFromPoints(r,u),e.isSeparated(n))return!1}}return!0}})();O.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();O.prototype.distanceToPoint=(function(){let i=new pt;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();O.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new wn),e=new Array(12).fill().map(()=>new wn),n=new pt,r=new pt;return function(o,a=0,s=null,p=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(s||p)&&(o.getCenter(r),this.closestPointToPoint(r,n),o.closestPointToPoint(n,r),s&&s.copy(n),p&&p.copy(r)),0;let f=a*a,u=o.min,l=o.max,m=this.points,b=1/0;for(let A=0;A<8;A++){let w=m[A];r.copy(w).clamp(u,l);let h=w.distanceToSquared(r);if(h<b&&(b=h,s&&s.copy(w),p&&p.copy(r),h<f))return Math.sqrt(h)}let B=0;for(let A=0;A<3;A++)for(let w=0;w<=1;w++)for(let h=0;h<=1;h++){let y=(A+1)%3,x=(A+2)%3,d=w<<y|h<<x,g=1<<A|w<<y|h<<x,T=m[d],_=m[g];t[B].set(T,_);let P=i[A],I=i[y],S=i[x],E=e[B],M=E.start,N=E.end;M[P]=u[P],M[I]=w?u[I]:l[I],M[S]=h?u[S]:l[I],N[P]=l[P],N[I]=w?u[I]:l[I],N[S]=h?u[S]:l[I],B++}for(let A=0;A<=1;A++)for(let w=0;w<=1;w++)for(let h=0;h<=1;h++){r.x=A?l.x:u.x,r.y=w?l.y:u.y,r.z=h?l.z:u.z,this.closestPointToPoint(r,n);let y=r.distanceToSquared(n);if(y<b&&(b=y,s&&s.copy(n),p&&p.copy(r),y<f))return Math.sqrt(y)}for(let A=0;A<12;A++){let w=t[A];for(let h=0;h<12;h++){let y=e[h];Xt(w,y,n,r);let x=n.distanceToSquared(r);if(x<b&&(b=x,s&&s.copy(n),p&&p.copy(r),x<f))return Math.sqrt(x)}}return Math.sqrt(b)}})();var mt=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Le=class extends mt{constructor(){super(()=>new K)}},W=new Le;import{Box3 as Si}from"three";var Ce=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},L=new Ce;var dt,Et,_t=[],fe=new mt(()=>new Si);function An(i,t,e,n,r,c){dt=fe.getPrimitive(),Et=fe.getPrimitive(),_t.push(dt,Et),L.setBuffer(i._roots[t]);let o=Re(0,i.geometry,e,n,r,c);L.clearBuffer(),fe.releasePrimitive(dt),fe.releasePrimitive(Et),_t.pop(),_t.pop();let a=_t.length;return a>0&&(Et=_t[a-1],dt=_t[a-2]),o}function Re(i,t,e,n,r=null,c=0,o=0){let{float32Array:a,uint16Array:s,uint32Array:p}=L,f=i*2;if(U(f,s)){let l=k(i,p),m=H(f,s);return C(i,a,dt),n(l,m,!1,o,c+i,dt)}else{let P=function(S){let{uint16Array:E,uint32Array:M}=L,N=S*2;for(;!U(N,E);)S=q(S),N=S*2;return k(S,M)},I=function(S){let{uint16Array:E,uint32Array:M}=L,N=S*2;for(;!U(N,E);)S=X(S,M),N=S*2;return k(S,M)+H(N,E)},l=q(i),m=X(i,p),b=l,B=m,A,w,h,y;if(r&&(h=dt,y=Et,C(b,a,h),C(B,a,y),A=r(h),w=r(y),w<A)){b=m,B=l;let S=A;A=w,w=S,h=y}h||(h=dt,C(b,a,h));let x=U(b*2,s),d=e(h,x,A,o+1,c+b),g;if(d===2){let S=P(b),M=I(b)-S;g=n(S,M,!0,o+1,c+b,h)}else g=d&&Re(b,t,e,n,r,c,o+1);if(g)return!0;y=Et,C(B,a,y);let T=U(B*2,s),_=e(y,T,w,o+1,c+B),v;if(_===2){let S=P(B),M=I(B)-S;v=n(S,M,!0,o+1,c+B,y)}else v=_&&Re(B,t,e,n,r,c,o+1);return!!v}}import{Vector3 as bn}from"three";var Gt=new bn,ze=new bn;function Sn(i,t,e={},n=0,r=1/0){let c=n*n,o=r*r,a=1/0,s=null;if(i.shapecast({boundsTraverseOrder:f=>(Gt.copy(t).clamp(f.min,f.max),Gt.distanceToSquared(t)),intersectsBounds:(f,u,l)=>l<a&&l<o,intersectsTriangle:(f,u)=>{f.closestPointToPoint(t,Gt);let l=t.distanceToSquared(Gt);return l<a&&(ze.copy(Gt),a=l,s=u),l<c}}),a===1/0)return null;let p=Math.sqrt(a);return e.point?e.point.copy(ze):e.point=ze.clone(),e.distance=p,e.faceIndex=s,e}import{Vector3 as it,Vector2 as Yt,Triangle as Kt,DoubleSide as Bi,BackSide as vi,REVISION as _n}from"three";var ue=parseInt(_n)>=169,Pi=parseInt(_n)<=161,gt=new it,wt=new it,At=new it,pe=new Yt,me=new Yt,de=new Yt,Bn=new it,vn=new it,Pn=new it,Wt=new it;function _i(i,t,e,n,r,c,o,a){let s;if(c===vi?s=i.intersectTriangle(n,e,t,!0,r):s=i.intersectTriangle(t,e,n,c!==Bi,r),s===null)return null;let p=i.origin.distanceTo(r);return p<o||p>a?null:{distance:p,point:r.clone()}}function Ei(i,t,e,n,r,c,o,a,s,p,f){gt.fromBufferAttribute(t,c),wt.fromBufferAttribute(t,o),At.fromBufferAttribute(t,a);let u=_i(i,gt,wt,At,Wt,s,p,f);if(u){if(n){pe.fromBufferAttribute(n,c),me.fromBufferAttribute(n,o),de.fromBufferAttribute(n,a),u.uv=new Yt;let m=Kt.getInterpolation(Wt,gt,wt,At,pe,me,de,u.uv);ue||(u.uv=m)}if(r){pe.fromBufferAttribute(r,c),me.fromBufferAttribute(r,o),de.fromBufferAttribute(r,a),u.uv1=new Yt;let m=Kt.getInterpolation(Wt,gt,wt,At,pe,me,de,u.uv1);ue||(u.uv1=m),Pi&&(u.uv2=u.uv1)}if(e){Bn.fromBufferAttribute(e,c),vn.fromBufferAttribute(e,o),Pn.fromBufferAttribute(e,a),u.normal=new it;let m=Kt.getInterpolation(Wt,gt,wt,At,Bn,vn,Pn,u.normal);u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1),ue||(u.normal=m)}let l={a:c,b:o,c:a,normal:new it,materialIndex:0};if(Kt.getNormal(gt,wt,At,l.normal),u.face=l,u.faceIndex=c,ue){let m=new it;Kt.getBarycoord(Wt,gt,wt,At,m),u.barycoord=m}}return u}function It(i,t,e,n,r,c,o){let a=n*3,s=a+0,p=a+1,f=a+2,u=i.index;i.index&&(s=u.getX(s),p=u.getX(p),f=u.getX(f));let{position:l,normal:m,uv:b,uv1:B}=i.attributes,A=Ei(e,l,m,b,B,s,p,f,t,c,o);return A?(A.faceIndex=n,r&&r.push(A),A):null}import{Vector2 as sr,Vector3 as cr,Triangle as ar}from"three";function R(i,t,e,n){let r=i.a,c=i.b,o=i.c,a=t,s=t+1,p=t+2;e&&(a=e.getX(a),s=e.getX(s),p=e.getX(p)),r.x=n.getX(a),r.y=n.getY(a),r.z=n.getZ(a),c.x=n.getX(s),c.y=n.getY(s),c.z=n.getZ(s),o.x=n.getX(p),o.y=n.getY(p),o.z=n.getZ(p)}function En(i,t,e,n,r,c,o,a){let{geometry:s,_indirectBuffer:p}=i;for(let f=n,u=n+r;f<u;f++)It(s,t,e,f,c,o,a)}function In(i,t,e,n,r,c,o){let{geometry:a,_indirectBuffer:s}=i,p=1/0,f=null;for(let u=n,l=n+r;u<l;u++){let m;m=It(a,t,e,u,null,c,o),m&&m.distance<p&&(f=m,p=m.distance)}return f}function Dn(i,t,e,n,r,c,o){let{geometry:a}=e,{index:s}=a,p=a.attributes.position;for(let f=i,u=t+i;f<u;f++){let l;if(l=f,R(o,l*3,s,p),o.needsUpdate=!0,n(o,l,r,c))return!0}return!1}function Mn(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,c,o,a,s,p=0,f=i._roots;for(let l=0,m=f.length;l<m;l++)c=f[l],o=new Uint32Array(c),a=new Uint16Array(c),s=new Float32Array(c),u(0,p),p+=c.byteLength;function u(l,m,b=!1){let B=l*2;if(a[B+15]===65535){let w=o[l+6],h=a[B+14],y=1/0,x=1/0,d=1/0,g=-1/0,T=-1/0,_=-1/0;for(let v=3*w,P=3*(w+h);v<P;v++){let I=n[v],S=r.getX(I),E=r.getY(I),M=r.getZ(I);S<y&&(y=S),S>g&&(g=S),E<x&&(x=E),E>T&&(T=E),M<d&&(d=M),M>_&&(_=M)}return s[l+0]!==y||s[l+1]!==x||s[l+2]!==d||s[l+3]!==g||s[l+4]!==T||s[l+5]!==_?(s[l+0]=y,s[l+1]=x,s[l+2]=d,s[l+3]=g,s[l+4]=T,s[l+5]=_,!0):!1}else{let w=l+8,h=o[l+6],y=w+m,x=h+m,d=b,g=!1,T=!1;t?d||(g=t.has(y),T=t.has(x),d=!g&&!T):(g=!0,T=!0);let _=d||g,v=d||T,P=!1;_&&(P=u(w,m,d));let I=!1;v&&(I=u(h,m,d));let S=P||I;if(S)for(let E=0;E<3;E++){let M=w+E,N=h+E,F=s[M],z=s[M+3],Y=s[N],j=s[N+3];s[l+E]=F<Y?F:Y,s[l+E+3]=z>j?z:j}return S}}}function tt(i,t,e,n,r){let c,o,a,s,p,f,u=1/e.direction.x,l=1/e.direction.y,m=1/e.direction.z,b=e.origin.x,B=e.origin.y,A=e.origin.z,w=t[i],h=t[i+3],y=t[i+1],x=t[i+3+1],d=t[i+2],g=t[i+3+2];return u>=0?(c=(w-b)*u,o=(h-b)*u):(c=(h-b)*u,o=(w-b)*u),l>=0?(a=(y-B)*l,s=(x-B)*l):(a=(x-B)*l,s=(y-B)*l),c>s||a>o||((a>c||isNaN(c))&&(c=a),(s<o||isNaN(o))&&(o=s),m>=0?(p=(d-A)*m,f=(g-A)*m):(p=(g-A)*m,f=(d-A)*m),c>f||p>o)?!1:((p>c||c!==c)&&(c=p),(f<o||o!==o)&&(o=f),c<=r&&o>=n)}function Nn(i,t,e,n,r,c,o,a){let{geometry:s,_indirectBuffer:p}=i;for(let f=n,u=n+r;f<u;f++){let l=p?p[f]:f;It(s,t,e,l,c,o,a)}}function Fn(i,t,e,n,r,c,o){let{geometry:a,_indirectBuffer:s}=i,p=1/0,f=null;for(let u=n,l=n+r;u<l;u++){let m;m=It(a,t,e,s?s[u]:u,null,c,o),m&&m.distance<p&&(f=m,p=m.distance)}return f}function Ln(i,t,e,n,r,c,o){let{geometry:a}=e,{index:s}=a,p=a.attributes.position;for(let f=i,u=t+i;f<u;f++){let l;if(l=e.resolveTriangleIndex(f),R(o,l*3,s,p),o.needsUpdate=!0,n(o,l,r,c))return!0}return!1}function Cn(i,t,e,n,r,c,o){L.setBuffer(i._roots[t]),Ue(0,i,e,n,r,c,o),L.clearBuffer()}function Ue(i,t,e,n,r,c,o){let{float32Array:a,uint16Array:s,uint32Array:p}=L,f=i*2;if(U(f,s)){let l=k(i,p),m=H(f,s);En(t,e,n,l,m,r,c,o)}else{let l=q(i);tt(l,a,n,c,o)&&Ue(l,t,e,n,r,c,o);let m=X(i,p);tt(m,a,n,c,o)&&Ue(m,t,e,n,r,c,o)}}var Ii=["x","y","z"];function Rn(i,t,e,n,r,c){L.setBuffer(i._roots[t]);let o=Oe(0,i,e,n,r,c);return L.clearBuffer(),o}function Oe(i,t,e,n,r,c){let{float32Array:o,uint16Array:a,uint32Array:s}=L,p=i*2;if(U(p,a)){let u=k(i,s),l=H(p,a);return In(t,e,n,u,l,r,c)}else{let u=se(i,s),l=Ii[u],b=n.direction[l]>=0,B,A;b?(B=q(i),A=X(i,s)):(B=X(i,s),A=q(i));let h=tt(B,o,n,r,c)?Oe(B,t,e,n,r,c):null;if(h){let d=h.point[l];if(b?d<=o[A+u]:d>=o[A+u+3])return h}let x=tt(A,o,n,r,c)?Oe(A,t,e,n,r,c):null;return h&&x?h.distance<=x.distance?h:x:h||x||null}}import{Box3 as Di,Matrix4 as Mi}from"three";var ye=new Di,Dt=new K,Mt=new K,Zt=new Mi,Vn=new O,xe=new O;function zn(i,t,e,n){L.setBuffer(i._roots[t]);let r=ke(0,i,e,n);return L.clearBuffer(),r}function ke(i,t,e,n,r=null){let{float32Array:c,uint16Array:o,uint32Array:a}=L,s=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),Vn.set(e.boundingBox.min,e.boundingBox.max,n),r=Vn),U(s,o)){let f=t.geometry,u=f.index,l=f.attributes.position,m=e.index,b=e.attributes.position,B=k(i,a),A=H(s,o);if(Zt.copy(n).invert(),e.boundsTree)return C(i,c,xe),xe.matrix.copy(Zt),xe.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:h=>xe.intersectsBox(h),intersectsTriangle:h=>{h.a.applyMatrix4(n),h.b.applyMatrix4(n),h.c.applyMatrix4(n),h.needsUpdate=!0;for(let y=B*3,x=(A+B)*3;y<x;y+=3)if(R(Mt,y,u,l),Mt.needsUpdate=!0,h.intersectsTriangle(Mt))return!0;return!1}});{let w=Z(e);for(let h=B*3,y=(A+B)*3;h<y;h+=3){R(Dt,h,u,l),Dt.a.applyMatrix4(Zt),Dt.b.applyMatrix4(Zt),Dt.c.applyMatrix4(Zt),Dt.needsUpdate=!0;for(let x=0,d=w*3;x<d;x+=3)if(R(Mt,x,m,b),Mt.needsUpdate=!0,Dt.intersectsTriangle(Mt))return!0}}}else{let f=i+8,u=a[i+6];return C(f,c,ye),!!(r.intersectsBox(ye)&&ke(f,t,e,n,r)||(C(u,c,ye),r.intersectsBox(ye)&&ke(u,t,e,n,r)))}}import{Matrix4 as Ni,Vector3 as Te}from"three";var he=new Ni,He=new O,Qt=new O,Fi=new Te,Li=new Te,Ci=new Te,Ri=new Te;function Un(i,t,e,n={},r={},c=0,o=1/0){t.boundingBox||t.computeBoundingBox(),He.set(t.boundingBox.min,t.boundingBox.max,e),He.needsUpdate=!0;let a=i.geometry,s=a.attributes.position,p=a.index,f=t.attributes.position,u=t.index,l=W.getPrimitive(),m=W.getPrimitive(),b=Fi,B=Li,A=null,w=null;r&&(A=Ci,w=Ri);let h=1/0,y=null,x=null;return he.copy(e).invert(),Qt.matrix.copy(he),i.shapecast({boundsTraverseOrder:d=>He.distanceToBox(d),intersectsBounds:(d,g,T)=>T<h&&T<o?(g&&(Qt.min.copy(d.min),Qt.max.copy(d.max),Qt.needsUpdate=!0),!0):!1,intersectsRange:(d,g)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:_=>Qt.distanceToBox(_),intersectsBounds:(_,v,P)=>P<h&&P<o,intersectsRange:(_,v)=>{for(let P=_,I=_+v;P<I;P++){R(m,3*P,u,f),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let S=d,E=d+g;S<E;S++){R(l,3*S,p,s),l.needsUpdate=!0;let M=l.distanceToTriangle(m,b,A);if(M<h&&(B.copy(b),w&&w.copy(A),h=M,y=S,x=P),M<c)return!0}}}});{let T=Z(t);for(let _=0,v=T;_<v;_++){R(m,3*_,u,f),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let P=d,I=d+g;P<I;P++){R(l,3*P,p,s),l.needsUpdate=!0;let S=l.distanceToTriangle(m,b,A);if(S<h&&(B.copy(b),w&&w.copy(A),h=S,y=P,x=_),S<c)return!0}}}}}),W.releasePrimitive(l),W.releasePrimitive(m),h===1/0?null:(n.point?n.point.copy(B):n.point=B.clone(),n.distance=h,n.faceIndex=y,r&&(r.point?r.point.copy(w):r.point=w.clone(),r.point.applyMatrix4(he),B.applyMatrix4(he),r.distance=B.sub(r.point).length(),r.faceIndex=x),n)}function On(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,c,o,a,s,p=0,f=i._roots;for(let l=0,m=f.length;l<m;l++)c=f[l],o=new Uint32Array(c),a=new Uint16Array(c),s=new Float32Array(c),u(0,p),p+=c.byteLength;function u(l,m,b=!1){let B=l*2;if(a[B+15]===65535){let w=o[l+6],h=a[B+14],y=1/0,x=1/0,d=1/0,g=-1/0,T=-1/0,_=-1/0;for(let v=w,P=w+h;v<P;v++){let I=3*i.resolveTriangleIndex(v);for(let S=0;S<3;S++){let E=I+S;E=n?n[E]:E;let M=r.getX(E),N=r.getY(E),F=r.getZ(E);M<y&&(y=M),M>g&&(g=M),N<x&&(x=N),N>T&&(T=N),F<d&&(d=F),F>_&&(_=F)}}return s[l+0]!==y||s[l+1]!==x||s[l+2]!==d||s[l+3]!==g||s[l+4]!==T||s[l+5]!==_?(s[l+0]=y,s[l+1]=x,s[l+2]=d,s[l+3]=g,s[l+4]=T,s[l+5]=_,!0):!1}else{let w=l+8,h=o[l+6],y=w+m,x=h+m,d=b,g=!1,T=!1;t?d||(g=t.has(y),T=t.has(x),d=!g&&!T):(g=!0,T=!0);let _=d||g,v=d||T,P=!1;_&&(P=u(w,m,d));let I=!1;v&&(I=u(h,m,d));let S=P||I;if(S)for(let E=0;E<3;E++){let M=w+E,N=h+E,F=s[M],z=s[M+3],Y=s[N],j=s[N+3];s[l+E]=F<Y?F:Y,s[l+E+3]=z>j?z:j}return S}}}function kn(i,t,e,n,r,c,o){L.setBuffer(i._roots[t]),qe(0,i,e,n,r,c,o),L.clearBuffer()}function qe(i,t,e,n,r,c,o){let{float32Array:a,uint16Array:s,uint32Array:p}=L,f=i*2;if(U(f,s)){let l=k(i,p),m=H(f,s);Nn(t,e,n,l,m,r,c,o)}else{let l=q(i);tt(l,a,n,c,o)&&qe(l,t,e,n,r,c,o);let m=X(i,p);tt(m,a,n,c,o)&&qe(m,t,e,n,r,c,o)}}var Vi=["x","y","z"];function Hn(i,t,e,n,r,c){L.setBuffer(i._roots[t]);let o=Xe(0,i,e,n,r,c);return L.clearBuffer(),o}function Xe(i,t,e,n,r,c){let{float32Array:o,uint16Array:a,uint32Array:s}=L,p=i*2;if(U(p,a)){let u=k(i,s),l=H(p,a);return Fn(t,e,n,u,l,r,c)}else{let u=se(i,s),l=Vi[u],b=n.direction[l]>=0,B,A;b?(B=q(i),A=X(i,s)):(B=X(i,s),A=q(i));let h=tt(B,o,n,r,c)?Xe(B,t,e,n,r,c):null;if(h){let d=h.point[l];if(b?d<=o[A+u]:d>=o[A+u+3])return h}let x=tt(A,o,n,r,c)?Xe(A,t,e,n,r,c):null;return h&&x?h.distance<=x.distance?h:x:h||x||null}}import{Box3 as zi,Matrix4 as Ui}from"three";var ge=new zi,Nt=new K,Ft=new K,jt=new Ui,qn=new O,we=new O;function Xn(i,t,e,n){L.setBuffer(i._roots[t]);let r=Ge(0,i,e,n);return L.clearBuffer(),r}function Ge(i,t,e,n,r=null){let{float32Array:c,uint16Array:o,uint32Array:a}=L,s=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),qn.set(e.boundingBox.min,e.boundingBox.max,n),r=qn),U(s,o)){let f=t.geometry,u=f.index,l=f.attributes.position,m=e.index,b=e.attributes.position,B=k(i,a),A=H(s,o);if(jt.copy(n).invert(),e.boundsTree)return C(i,c,we),we.matrix.copy(jt),we.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:h=>we.intersectsBox(h),intersectsTriangle:h=>{h.a.applyMatrix4(n),h.b.applyMatrix4(n),h.c.applyMatrix4(n),h.needsUpdate=!0;for(let y=B,x=A+B;y<x;y++)if(R(Ft,3*t.resolveTriangleIndex(y),u,l),Ft.needsUpdate=!0,h.intersectsTriangle(Ft))return!0;return!1}});{let w=Z(e);for(let h=B,y=A+B;h<y;h++){let x=t.resolveTriangleIndex(h);R(Nt,3*x,u,l),Nt.a.applyMatrix4(jt),Nt.b.applyMatrix4(jt),Nt.c.applyMatrix4(jt),Nt.needsUpdate=!0;for(let d=0,g=w*3;d<g;d+=3)if(R(Ft,d,m,b),Ft.needsUpdate=!0,Nt.intersectsTriangle(Ft))return!0}}}else{let f=i+8,u=a[i+6];return C(f,c,ge),!!(r.intersectsBox(ge)&&Ge(f,t,e,n,r)||(C(u,c,ge),r.intersectsBox(ge)&&Ge(u,t,e,n,r)))}}import{Matrix4 as Oi,Vector3 as be}from"three";var Ae=new Oi,Ke=new O,$t=new O,ki=new be,Hi=new be,qi=new be,Xi=new be;function Gn(i,t,e,n={},r={},c=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Ke.set(t.boundingBox.min,t.boundingBox.max,e),Ke.needsUpdate=!0;let a=i.geometry,s=a.attributes.position,p=a.index,f=t.attributes.position,u=t.index,l=W.getPrimitive(),m=W.getPrimitive(),b=ki,B=Hi,A=null,w=null;r&&(A=qi,w=Xi);let h=1/0,y=null,x=null;return Ae.copy(e).invert(),$t.matrix.copy(Ae),i.shapecast({boundsTraverseOrder:d=>Ke.distanceToBox(d),intersectsBounds:(d,g,T)=>T<h&&T<o?(g&&($t.min.copy(d.min),$t.max.copy(d.max),$t.needsUpdate=!0),!0):!1,intersectsRange:(d,g)=>{if(t.boundsTree){let T=t.boundsTree;return T.shapecast({boundsTraverseOrder:_=>$t.distanceToBox(_),intersectsBounds:(_,v,P)=>P<h&&P<o,intersectsRange:(_,v)=>{for(let P=_,I=_+v;P<I;P++){let S=T.resolveTriangleIndex(P);R(m,3*S,u,f),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let E=d,M=d+g;E<M;E++){let N=i.resolveTriangleIndex(E);R(l,3*N,p,s),l.needsUpdate=!0;let F=l.distanceToTriangle(m,b,A);if(F<h&&(B.copy(b),w&&w.copy(A),h=F,y=E,x=P),F<c)return!0}}}})}else{let T=Z(t);for(let _=0,v=T;_<v;_++){R(m,3*_,u,f),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let P=d,I=d+g;P<I;P++){let S=i.resolveTriangleIndex(P);R(l,3*S,p,s),l.needsUpdate=!0;let E=l.distanceToTriangle(m,b,A);if(E<h&&(B.copy(b),w&&w.copy(A),h=E,y=P,x=_),E<c)return!0}}}}}),W.releasePrimitive(l),W.releasePrimitive(m),h===1/0?null:(n.point?n.point.copy(B):n.point=B.clone(),n.distance=h,n.faceIndex=y,r&&(r.point?r.point.copy(w):r.point=w.clone(),r.point.applyMatrix4(Ae),B.applyMatrix4(Ae),r.distance=B.sub(r.point).length(),r.faceIndex=x),n)}function Kn(){return typeof SharedArrayBuffer<"u"}import{Box3 as te,Matrix4 as Gi}from"three";var Jt=new L.constructor,Se=new L.constructor,yt=new mt(()=>new te),Lt=new te,Ct=new te,We=new te,Ye=new te,Ze=!1;function Wn(i,t,e,n){if(Ze)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Ze=!0;let r=i._roots,c=t._roots,o,a=0,s=0,p=new Gi().copy(e).invert();for(let f=0,u=r.length;f<u;f++){Jt.setBuffer(r[f]),s=0;let l=yt.getPrimitive();C(0,Jt.float32Array,l),l.applyMatrix4(p);for(let m=0,b=c.length;m<b&&(Se.setBuffer(c[m]),o=nt(0,0,e,p,n,a,s,0,0,l),Se.clearBuffer(),s+=c[m].length,!o);m++);if(yt.releasePrimitive(l),Jt.clearBuffer(),a+=r[f].length,o)break}return Ze=!1,o}function nt(i,t,e,n,r,c=0,o=0,a=0,s=0,p=null,f=!1){let u,l;f?(u=Se,l=Jt):(u=Jt,l=Se);let m=u.float32Array,b=u.uint32Array,B=u.uint16Array,A=l.float32Array,w=l.uint32Array,h=l.uint16Array,y=i*2,x=t*2,d=U(y,B),g=U(x,h),T=!1;if(g&&d)f?T=r(k(t,w),H(t*2,h),k(i,b),H(i*2,B),s,o+t,a,c+i):T=r(k(i,b),H(i*2,B),k(t,w),H(t*2,h),a,c+i,s,o+t);else if(g){let _=yt.getPrimitive();C(t,A,_),_.applyMatrix4(e);let v=q(i),P=X(i,b);C(v,m,Lt),C(P,m,Ct);let I=_.intersectsBox(Lt),S=_.intersectsBox(Ct);T=I&&nt(t,v,n,e,r,o,c,s,a+1,_,!f)||S&&nt(t,P,n,e,r,o,c,s,a+1,_,!f),yt.releasePrimitive(_)}else{let _=q(t),v=X(t,w);C(_,A,We),C(v,A,Ye);let P=p.intersectsBox(We),I=p.intersectsBox(Ye);if(P&&I)T=nt(i,_,e,n,r,c,o,a,s+1,p,f)||nt(i,v,e,n,r,c,o,a,s+1,p,f);else if(P)if(d)T=nt(i,_,e,n,r,c,o,a,s+1,p,f);else{let S=yt.getPrimitive();S.copy(We).applyMatrix4(e);let E=q(i),M=X(i,b);C(E,m,Lt),C(M,m,Ct);let N=S.intersectsBox(Lt),F=S.intersectsBox(Ct);T=N&&nt(_,E,n,e,r,o,c,s,a+1,S,!f)||F&&nt(_,M,n,e,r,o,c,s,a+1,S,!f),yt.releasePrimitive(S)}else if(I)if(d)T=nt(i,v,e,n,r,c,o,a,s+1,p,f);else{let S=yt.getPrimitive();S.copy(Ye).applyMatrix4(e);let E=q(i),M=X(i,b);C(E,m,Lt),C(M,m,Ct);let N=S.intersectsBox(Lt),F=S.intersectsBox(Ct);T=N&&nt(v,E,n,e,r,o,c,s,a+1,S,!f)||F&&nt(v,M,n,e,r,o,c,s,a+1,S,!f),yt.releasePrimitive(S)}}return T}var Be=new O,Zn=new Qn,Wi={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},ee=class i{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,r=t._roots,c=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:r.map(s=>s.slice()),index:o?o.array.slice():null,indirectBuffer:c?c.slice():null}:a={roots:r,index:o?o.array:null,indirectBuffer:c},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:r,roots:c,indirectBuffer:o}=t,a=new i(e,{...n,[ie]:!0});if(a._roots=c,a._indirectBuffer=o||null,n.setIndex){let s=e.getIndex();if(s===null){let p=new Ki(t.index,1,!1);e.setIndex(p)}else s.array!==r&&(s.array.set(r),s.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...Wi,[ie]:!1},e),e.useSharedArrayBuffer&&!Kn())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[ie]||(yn(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Qn))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?On:Mn)(this,t)}traverse(t,e=0){let n=this._roots[e],r=new Uint32Array(n),c=new Uint16Array(n);o(0);function o(a,s=0){let p=a*2,f=c[p+15]===65535;if(f){let u=r[a+6],l=c[p+14];t(s,f,new Float32Array(n,a*4,6),u,l)}else{let u=a+32/4,l=r[a+6],m=r[a+7];t(s,f,new Float32Array(n,a*4,6),m)||(o(u,s+1),o(l,s+1))}}}raycast(t,e=Yn,n=0,r=1/0){let c=this._roots,o=this.geometry,a=[],s=e.isMaterial,p=Array.isArray(e),f=o.groups,u=s?e.side:e,l=this.indirect?kn:Cn;for(let m=0,b=c.length;m<b;m++){let B=p?e[f[m].materialIndex].side:u,A=a.length;if(l(this,m,B,t,a,n,r),p){let w=f[m].materialIndex;for(let h=A,y=a.length;h<y;h++)a[h].face.materialIndex=w}}return a}raycastFirst(t,e=Yn,n=0,r=1/0){let c=this._roots,o=this.geometry,a=e.isMaterial,s=Array.isArray(e),p=null,f=o.groups,u=a?e.side:e,l=this.indirect?Hn:Rn;for(let m=0,b=c.length;m<b;m++){let B=s?e[f[m].materialIndex].side:u,A=l(this,m,B,t,n,r);A!=null&&(p==null||A.distance<p.distance)&&(p=A,s&&(A.face.materialIndex=f[m].materialIndex))}return p}intersectsGeometry(t,e){let n=!1,r=this._roots,c=this.indirect?Xn:zn;for(let o=0,a=r.length;o<a&&(n=c(this,o,t,e),!n);o++);return n}shapecast(t){let e=W.getPrimitive(),n=this.indirect?Ln:Dn,{boundsTraverseOrder:r,intersectsBounds:c,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let u=o;o=(l,m,b,B,A)=>u(l,m,b,B,A)?!0:n(l,m,this,a,b,B,e)}else o||(a?o=(u,l,m,b)=>n(u,l,this,a,m,b,e):o=(u,l,m)=>m);let s=!1,p=0,f=this._roots;for(let u=0,l=f.length;u<l;u++){let m=f[u];if(s=An(this,u,c,o,r,p),s)break;p+=m.byteLength}return W.releasePrimitive(e),s}bvhcast(t,e,n){let{intersectsRanges:r,intersectsTriangles:c}=n,o=W.getPrimitive(),a=this.geometry.index,s=this.geometry.attributes.position,p=this.indirect?b=>{let B=this.resolveTriangleIndex(b);R(o,B*3,a,s)}:b=>{R(o,b*3,a,s)},f=W.getPrimitive(),u=t.geometry.index,l=t.geometry.attributes.position,m=t.indirect?b=>{let B=t.resolveTriangleIndex(b);R(f,B*3,u,l)}:b=>{R(f,b*3,u,l)};if(c){let b=(B,A,w,h,y,x,d,g)=>{for(let T=w,_=w+h;T<_;T++){m(T),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let v=B,P=B+A;v<P;v++)if(p(v),o.needsUpdate=!0,c(o,f,v,T,y,x,d,g))return!0}return!1};if(r){let B=r;r=function(A,w,h,y,x,d,g,T){return B(A,w,h,y,x,d,g,T)?!0:b(A,w,h,y,x,d,g,T)}}else r=b}return Wn(this,t,e,r)}intersectsBox(t,e){return Be.set(t.min,t.max,e),Be.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Be.intersectsBox(n),intersectsTriangle:n=>Be.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},r={},c=0,o=1/0){return(this.indirect?Gn:Un)(this,t,e,n,r,c,o)}closestPointToPoint(t,e={},n=0,r=1/0){return Sn(this,t,e,n,r)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{C(0,new Float32Array(n),Zn),t.union(Zn)}),t}};var jn=`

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
`;var $n=`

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
`;var Qs=`
	${jn}
	${$n}
`;function Qe(i,{filter:t=()=>!0,unitsPerMeter:e=1}={}){i.updateWorldMatrix(!0,!0);let n=[],r=new Rt;if(i.traverseVisible(o=>{if(!o.isMesh||o.isSkinnedMesh||o.isBatchedMesh||o.userData.decor||o.userData.walkin===!1||!t(o))return;let a=o.isInstancedMesh?o.count:1,s=o.geometry,p=s.attributes.position,f=s.index?s.index.count:p.count;if(f*a+n.length/3>9e5)throw Error("\u8BF7\u5148\u5C06\u6A21\u578B\u7B80\u5316\u5230 30 \u4E07\u4E2A\u4E09\u89D2\u5F62\u4EE5\u5185");let u=new Zi;for(let l=0;l<a;l++){o.isInstancedMesh?(o.getMatrixAt(l,u),u.premultiply(o.matrixWorld)):u.copy(o.matrixWorld);for(let m=0;m<f;m++){if(r.fromBufferAttribute(p,s.index?s.index.getX(m):m).applyMatrix4(u).divideScalar(e),!Number.isFinite(r.x+r.y+r.z))throw Error("\u6A21\u578B\u5750\u6807\u65E0\u6548");n.push(r.x,r.y,r.z)}}}),!n.length)throw Error("\u627E\u4E0D\u5230\u53EF\u884C\u8D70\u7684\u7F51\u683C");let c=new $i;return c.setAttribute("position",new Ji(n,3)),new ee(c)}var ve=class{constructor(t){this.tree=t,this.feet=new Rt,this.segment=new ji,this.box=new Qi,this.surface=new Rt,this.axis=new Rt,this.move=new Rt,this.radius=.28,this.eyeHeight=1.6,this.reset(new Rt)}reset(t){this.feet.copy(t),this.vy=0,this.grounded=!1}resolve(){let{feet:t,box:e,segment:n,surface:r,axis:c,radius:o}=this;n.start.copy(t).y+=o,n.end.copy(t).y+=1.78-o,e.min.copy(n.start).addScalar(-o),e.max.copy(n.end).addScalar(o),this.tree.shapecast({intersectsBounds:a=>e.intersectsBox(a),intersectsTriangle:a=>{let s=a.closestPointToSegment(n,r,c);return s>=o||s<1e-9||(c.sub(r).divideScalar(s),c.y>.62&&this.vy<=0&&(this.grounded=!0,this.vy=0),c.y<-.62&&this.vy>0&&(this.vy=0),c.multiplyScalar(o-s),n.start.add(c),n.end.add(c)),!1}}),t.copy(n.start).y-=o}step(t,{forward:e=0,right:n=0,yaw:r=0,run:c=!1,jump:o=!1}={}){if(t=Math.min(.08,Math.max(0,t)),!t)return;let a=Math.ceil(t*120),s=t/a,p=Math.sin(r),f=Math.cos(r);this.move.set(n*f-e*p,0,-e*f-n*p).clampLength(0,1).multiplyScalar((c?6.6:3.6)*s),o&&this.grounded&&(this.vy=6.4);for(let u=0;u<a;u++)this.grounded=!1,this.vy=Math.max(-20,this.vy-18*s),this.feet.add(this.move).y+=this.vy*s,this.resolve(),this.resolve();return this.feet}};var je=new WeakSet,ei=new Vt(0,-1,0),io=i=>Array.isArray(i)?new Vt(...i):new Vt().copy(i);function fc({scene:i,camera:t,renderer:e,canvas:n=e?.domElement,controls:r,world:c=i,spawn:o,yaw:a,pitch:s,unitsPerMeter:p=1,filter:f,auto:u=!0,restoreCamera:l=!0,sensitivity:m=.0045,touch:b=!0,onChange:B}={}){if(!t?.isPerspectiveCamera||!c?.isObject3D||!n?.addEventListener)throw Error("\u9700\u8981\u573A\u666F\u3001\u900F\u89C6\u76F8\u673A\u548C\u6E32\u67D3\u753B\u5E03");if(je.has(n))throw Error("\u6B64\u753B\u5E03\u5DF2\u7ECF\u542F\u7528 WalkIn");if(!(p>0&&Number.isFinite(p)))throw Error("unitsPerMeter \u5FC5\u987B\u4E3A\u6B63\u6570");let A=n.ownerDocument.defaultView,w={position:t.position.clone(),quaternion:t.quaternion.clone(),enabled:r?.enabled,touchAction:n.style.touchAction},h=new ve(Qe(c,{filter:f,unitsPerMeter:p})),y=()=>h.tree.getBoundingBox(new eo).min.y-5,x=y(),d=new Vt,g=new Jn,T=new Jn,_=new to().setFromQuaternion(t.getWorldQuaternion(g),"YXZ"),v=a??_.y,P=s??0,I=v,S=P;function E(){if(o!=null){let G=io(o).divideScalar(p);if(!Number.isFinite(G.x+G.y+G.z))throw Error("\u51FA\u751F\u70B9\u5750\u6807\u65E0\u6548");return G}let D=t.getWorldPosition(new Vt).divideScalar(p),V=new ti(D,t.getWorldDirection(new Vt));for(let G of[new ti(D,ei),V]){let $=h.tree.raycastFirst(G,no);if($&&Math.abs($.face.normal.y)>.65)return $.point.clone().addScaledVector(ei,-.01)}throw Error("\u76F8\u673A\u4E0B\u65B9\u548C\u89C6\u7EBF\u4E2D\u6CA1\u6709\u5730\u9762\u3002\u8BF7\u901A\u8FC7 spawn \u6307\u5B9A\u811A\u5E95\u5750\u6807")}let M=E(),N=new Set,F=new Map,z=!0,Y=!1,j=0,lt=0,ot=!1,ft=0,xt=0,zt=-1/0,rt=[];function st(D,V,G){D.addEventListener(V,G),rt.push(()=>D.removeEventListener(V,G))}function bt(){N.clear(),ot=!1,ft=xt=0,zt=-1/0;for(let D of F.keys())n.hasPointerCapture(D)&&n.releasePointerCapture(D);F.clear()}function ne(){d.copy(h.feet).y+=h.eyeHeight,d.multiplyScalar(p),g.setFromEuler(_.set(S,I,0,"YXZ"));let D=t.parent;D&&(D.worldToLocal(d),g.premultiply(D.getWorldQuaternion(T).invert())),t.position.copy(d),t.quaternion.copy(g),t.updateMatrixWorld()}function St(){Y||(bt(),I=v,S=P,h.reset(M),ne())}let Pe=D=>D.target?.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(D.target?.tagName),_e=new Set(["KeyW","KeyS","KeyA","KeyD","KeyR","Space","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);st(A,"keydown",D=>{if(!(!z||D.defaultPrevented||D.metaKey||D.ctrlKey||D.altKey||Pe(D)||!_e.has(D.code))&&!(D.code==="Space"&&D.target?.tagName==="BUTTON")){if(D.code==="KeyR"){D.repeat||St();return}(D.code==="Space"||D.code.startsWith("Arrow"))&&D.preventDefault(),N.add(D.code),D.code==="Space"&&!D.repeat&&(ot=!0)}}),st(A,"keyup",D=>N.delete(D.code)),st(A,"blur",bt),st(n.ownerDocument,"visibilitychange",bt),st(n,"pointerdown",D=>{if(!z||D.button!==0||!b&&D.pointerType==="touch")return;let V=n.getBoundingClientRect(),G=D.pointerType==="touch"&&D.clientX-V.left<V.width*.45;if([...F.values()].some(ht=>ht.stick===G))return;let $=n.ownerDocument.activeElement;$!==n&&$?.blur&&$.blur(),n.setPointerCapture(D.pointerId),F.set(D.pointerId,{x:D.clientX,y:D.clientY,stick:G,distance:0,time:D.timeStamp})}),st(n,"pointermove",D=>{let V=F.get(D.pointerId);if(!V||!z)return;let G=D.clientX-V.x,$=D.clientY-V.y;if(V.stick){let ht=Math.max(42,Math.hypot(G,$));ft=G/ht,xt=-$/ht}else{V.x=D.clientX,V.y=D.clientY,V.distance+=Math.hypot(G,$);let ht=m*(D.pointerType==="touch"?1.35:1);I-=G*ht,S=Math.max(-1.54,Math.min(1.54,S-$*ht))}});function Ut(D){let V=F.get(D.pointerId);V&&(V.stick?ft=xt=0:D.type==="pointerup"&&D.pointerType==="touch"&&V.distance<10&&D.timeStamp-V.time<250&&(D.timeStamp-zt<320?(ot=!0,zt=-1/0):zt=D.timeStamp),F.delete(D.pointerId))}for(let D of["pointerup","pointercancel","lostpointercapture"])st(n,D,Ut);let Ot=(...D)=>Number(D.some(V=>N.has(V)));function $e(D){!z||!Number.isFinite(D)||D<=0||(h.step(D,{yaw:I,jump:ot,forward:Ot("KeyW","ArrowUp")-Ot("KeyS","ArrowDown")+xt,right:Ot("KeyD","ArrowRight")-Ot("KeyA","ArrowLeft")+ft,run:Ot("ShiftLeft","ShiftRight")}),ot=!1,h.feet.y<x&&St(),ne(),B?.())}function Je(D){if(!z)return;let V=lt?(D-lt)/1e3:1/60;lt=D,j=A.requestAnimationFrame(Je),$e(V)}function tn(){r&&(r.enabled=!1),b&&(n.style.touchAction="none"),lt=0,u&&(j=A.requestAnimationFrame(Je))}function en(){z&&(z=!1,bt(),A.cancelAnimationFrame(j),n.style.touchAction=w.touchAction)}function ni(){Y||z||(z=!0,tn())}function ii(){Y||(en(),Y=!0,rt.forEach(D=>D()),je.delete(n),r&&(r.enabled=w.enabled),l&&(t.position.copy(w.position),t.quaternion.copy(w.quaternion),t.updateMatrixWorld()))}function oi(D=c){Y||(h.tree=Qe(D,{filter:f,unitsPerMeter:p}),c=D,x=y())}return je.add(n),St(),tn(),{update:$e,reset:St,rebuild:oi,pause:en,resume:ni,dispose:ii,get grounded(){return h.grounded},get position(){return h.feet.clone().multiplyScalar(p)}}}export{fc as attach};
