import*as i from"three";const _=[0,129,-1.9],D=1.05,N=`attribute vec3 col;attribute vec2 uv2_;varying vec3 vP,vN,vV,vW,vC;varying vec2 vU;uniform float uHull;
void main(){vec3 p=position;vC=col;vU=uv2_;vP=p;vN=normalize(normalMatrix*normal);vW=mat3(modelMatrix)*normal;vec4 w=modelViewMatrix*vec4(p,1.);
#ifdef HULL
 w.xyz+=vN*uHull*clamp(length(w.xyz)/380.,.3,1.3);
#endif
 vV=-w.xyz;gl_Position=projectionMatrix*w;}`,V=`varying vec3 vP,vN,vV,vW,vC;varying vec2 vU;uniform float uDim;uniform vec3 uTone,uDir;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float step_(float e,float x){float w=max(fwidth(x),.015);return smoothstep(e-w,e+w,x);}
void main(){
#ifdef HULL
 gl_FragColor=vec4(vec3(.07,.035,.05)*uDim,1.);
#else
 vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 v=normalize(vV);float l=dot(n,normalize(vec3(-.38,.5,.78)));float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
#ifdef CHEST
 // lit the way her head lights its neck, so the two meet unseen
 vec3 N=normalize(vW);if(!gl_FrontFacing)N=-N;float lit=dot(N,uDir);vec3 t=pow(uTone,vec3(2.2));
 vec3 c=mix(t*vec3(.88,.70,.66),t,smoothstep(.02,.34,lit));c=mix(c,t*1.07,smoothstep(.80,.96,lit)*.7);
 gl_FragColor=vec4(pow(c,vec3(1./2.2))*uDim,1.);
#else
 vec3 c=vC,shadow=vec3(.66,.56,.62);float lo=.22,hi=.82,gain=.10;
#if defined(PLAID)
 vec2 q=vec2(vU.x/13.+.25,vU.y/13.)+(noise(vP*2.6)-.5)*.035;vec2 a=vec2(step_(.5,abs(fract(q.x)-.5)*2.),step_(.5,abs(fract(q.y)-.5)*2.));
 vec3 pink=vec3(.69,.51,.57),blue=vec3(.33,.38,.51),dark=vec3(.115,.115,.155);
 c=mix(mix(pink,blue,a.x),mix(blue,dark,a.x),a.y)*vC;c*=.92+.16*noise(vP*2.2);c+=.06*rim;shadow=vec3(.68,.63,.73);gain=.06;
#elif defined(SHERPA)
 vec3 q=vP*1.45,i0=floor(q),f0=fract(q);float d=9.;vec3 away=vec3(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){vec3 g=vec3(i,j,k),o=vec3(h(i0+g),h(i0+g+7.3),h(i0+g+13.1))*.8+.1;vec3 r=g+o-f0;float e=dot(r,r);if(e<d){d=e;away=-r;}}
 float far=clamp(length(fwidth(q))*.9-.25,0.,1.);float curl=1.-smoothstep(.25,.75,sqrt(d));float side=dot(normalize(away+.001),normalize(vec3(-.4,.8,.5)));
 c*=mix(.86+.17*curl+.07*side*smoothstep(.15,.45,sqrt(d)),.98,far);shadow=vec3(.78,.73,.73);lo=.1;gain=.02;
#elif defined(PANTS)
 float s=step(.72,fract(vU.x/4.))+step(.72,fract(vU.y/4.));c*=1.+.3*s;
#elif defined(SKIN)
 shadow=vec3(.90,.79,.78);lo=.04;gain=.04;hi=.9;
#endif
 vec3 o=c*mix(shadow,vec3(1.),step_(lo,l))+c*gain*step_(hi,l);
 o+=(n.x>0.?vec3(.95,.45,.55):vec3(1.,.86,.62))*step_(.55,rim)*.20*smoothstep(.1,.4,abs(n.x));
 gl_FragColor=vec4(o*uDim,1.);
#endif
#endif
}`;function F(k){try{const z=k.skin.geometry,w=z.attributes.position,p=z.attributes.uv,g=k.skin.material.uniforms.uMap.value,u=g.image,x=document.createElement("canvas");x.width=u.width,x.height=u.height;const v=x.getContext("2d",{willReadFrequently:!0});v.drawImage(u,0,0);const r=[...Array(w.count).keys()].sort((o,n)=>w.getY(o)-w.getY(n)).slice(0,60).map(o=>v.getImageData(Math.min(u.width-1,p.getX(o)*u.width),Math.min(u.height-1,(g.flipY?1-p.getY(o):p.getY(o))*u.height),1,1).data),l=o=>r.map(n=>n[o]).sort((n,c)=>n-c)[r.length>>1]/255;return new i.Vector3(l(0),l(1),l(2))}catch{return null}}function T(k,z){const w=new Map,p=(v,a)=>Math.round(v/2)+","+Math.round(a/2),g=new i.Vector3;for(const v of z){const a=v.attributes.position;for(let r=0;r<a.count;r++){if(g.fromBufferAttribute(a,r),g.z<2||g.y<80||Math.abs(g.x)>16)continue;const l=p(g.x,g.y);w.set(l,Math.max(w.get(l)??0,g.z))}}const u=(v,a)=>{let r=0;for(let l=-2;l<=2;l+=2)for(let o=-2;o<=2;o+=2)r=Math.max(r,w.get(p(v+l,a+o))??0);return r},x=new Set;k.group.traverse(v=>{const a=v.geometry?.attributes.position;if(!a||!v.geometry.attributes.tint||x.has(a))return;x.add(a);const r=new Map;for(let o=0;o<a.count;o++){const n=a.getY(o),c=a.getZ(o);if(n>3||c<.5)continue;const m=p(a.getX(o),n);r.set(m,Math.min(r.get(m)??99,c))}const l=(o,n)=>{let c=99;for(let m=-2;m<=2;m+=2)for(let b=-2;b<=2;b+=2)c=Math.min(c,r.get(p(o+m,n+b))??99);return c};for(let o=0;o<a.count;o++){const n=a.getX(o),c=a.getY(o),m=a.getZ(o);if(c>3)continue;const b=i.MathUtils.smoothstep(m,-.5,3.5)*i.MathUtils.smoothstep(-c,-3,2),M=u(n*D+_[0],c*D+_[1]),h=l(n,c);M&&h<99&&a.setZ(o,m+Math.max(0,(M-_[2]+1)/D-h)*b)}a.needsUpdate=!0})}export async function build({THREE:k=i,renderer:z,phone:w=!1,rest:p=async()=>{},env:g}={}){const u=e=>new URL(e,import.meta.url).href,[x,v]=await Promise.all([fetch(u("samy.json")).then(e=>e.json()),fetch(u("samy.bin")).then(e=>e.arrayBuffer())]),a={value:1},r={value:new i.Vector3(.91,.71,.59)},l={value:new i.Vector3(-.3,.4,.87).normalize()},o=new i.Group,n=new i.Group;o.add(n);const c=(e,t)=>new i.ShaderMaterial({vertexShader:N,fragmentShader:V,side:t?i.BackSide:i.DoubleSide,defines:{...e?{[e]:1}:{},...t?{HULL:1}:{}},uniforms:{uDim:a,uTone:r,uDir:l,uHull:{value:t||0}}}),m={plaid:.28,skin:.15,pants:.25,cloth:.18,sherpa:.2},b=[];for(const[e,t]of Object.entries(x.parts)){const f=new i.BufferGeometry,s=(A,S,j)=>new A(v,S,j);f.setAttribute("position",new i.BufferAttribute(Float32Array.from(s(Int16Array,t.pos,t.n*3),A=>A/150),3)),f.setAttribute("normal",new i.BufferAttribute(s(Int8Array,t.nor,t.n*3),3,!0)),f.setIndex(new i.BufferAttribute(s(Uint16Array,t.idx,t.t*3),1)),f.setAttribute("col",new i.BufferAttribute(s(Uint8Array,t.col,t.n*3),3,!0)),f.setAttribute("uv2_",new i.BufferAttribute(s(Float32Array,t.uv,t.n*2),2)),e!=="skin"&&e!=="pants"&&b.push(f);const d=e.toUpperCase(),C=new i.Mesh(f,c(d));if(C.name=e,C.frustumCulled=!1,C.castShadow=e==="plaid"||e==="pants",n.add(C),m[e]){const A=new i.Mesh(f,c(d,m[e]));A.frustumCulled=!1,n.add(A)}await p()}const M=new i.Group;M.position.set(..._),M.scale.setScalar(D),n.add(M);let h=null;for(const e of["./head/head.js","./head/index.js"])try{const t=await import(e);if(!t.buildHead)continue;h=await t.buildHead({THREE:k,rest:p});break}catch(t){console.warn(e,t)}if(h){M.add(h.group),h.light?.({dir:l.value.clone()});const e=F(h);e&&r.value.copy(e),T(h,b)}let y=null,B=Object.values(x.parts).reduce((e,t)=>e+t.t,0);try{const{buildBag:e}=await import("./tote.js");y=await e({base:u("assets/"),phone:w}),y.set({hang:1,wings:1});for(let s=0;s<150;s++)y.step(1/30);y.group.traverse(s=>{const d=s.material;if(!d?.isMeshStandardMaterial||d.metalness>.5||d.userData.lifted)return;d.userData.lifted=!0;const C=d.onBeforeCompile,A=d.customProgramCacheKey();d.onBeforeCompile=(S,j)=>{C.call(d,S,j),S.fragmentShader=S.fragmentShader.replace("#include <opaque_fragment>",`float lf=max(dot(normal,normalize(vec3(-.45,.45,.77))),0.);outgoingLight+=vec3(.105,.045,.020)*lf*lf*lf+vec3(.20,.10,.05)*pow(1.-clamp(dot(normal,geometryViewDir),0.,1.),2.5)+vec3(.012,.005,.002);
#include <opaque_fragment>`)},d.customProgramCacheKey=()=>A+"-lift",d.needsUpdate=!0});const t=new i.Group;t.rotation.y=Math.PI/2,t.add(y.group),n.add(t),t.updateMatrixWorld(!0);const f=new i.Vector3;y.grip.getWorldPosition(f),n.worldToLocal(f),t.position.set(22,124,-1.5).sub(f)}catch(e){console.warn("tote",e),y=null}let H=0,L=-9,U=!1;const q=e=>e*e*(3-2*e),P=e=>Math.min(1,Math.max(0,e));return{group:o,tris:B,bag:y,update(e,t){H=t;const f=P((t-L)/4),s=U?0:q(P(f*4))*q(P((1-f)*4));n.rotation.y=-.42*s+(U?0:Math.sin(t*.37)*.012),n.scale.y=1+(U?0:Math.sin(t*1.5)*.0018),M.rotation.set(U?0:.01*Math.sin(t*.53),U?0:.035*Math.sin(t*.29)+.16*s,-.012-.04*s),s>.05&&h?.glance?.(.15*s,0),h?.update(e,t),y?.step(e)},act(){return L=H,4},photo(e){U=e,h?.photo?.(e)},look:[0,134,0],from:[32,141,185]}}
