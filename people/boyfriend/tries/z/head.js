export async function buildHead({THREE:n,rest:B=async()=>{}}){const y=e=>new URL(e,import.meta.url).href,[S,u,s]=await Promise.all([fetch(y("head.json")).then(e=>e.json()),fetch(y("head.bin")).then(e=>e.arrayBuffer()),new n.TextureLoader().loadAsync(y("face.webp"))]);s.colorSpace=n.SRGBColorSpace,s.flipY=!1,s.anisotropy=4,await B();const o={uDir:{value:new n.Vector3(-.4,.55,.72).normalize()},uKey:{value:new n.Color("#fff0dc")},uHull:{value:.36},uFace:{value:s},uBlink:{value:0},uSmile:{value:.5},uJoy:{value:0}},U=`attribute vec4 aux;varying vec3 vN,vW;varying vec4 vA;uniform float uHull;
#ifdef HEADM
attribute vec3 dB,dS;attribute vec2 uv0;uniform float uBlink,uSmile;varying vec2 vUv;
#endif
#ifdef JOY
attribute vec3 dJ;uniform float uJoy;
#endif
void main(){vA=aux;vec3 transformed=position;
#ifdef HEADM
 vUv=uv0;transformed+=dB*uBlink+dS*uSmile;
#endif
#ifdef JOY
 transformed+=dJ*uJoy;
#endif
 vec3 n=normalize(mat3(modelMatrix)*normal);vN=n;vec4 w=modelMatrix*vec4(transformed,1.);
#ifdef HULL
 float d=length(w.xyz-cameraPosition);w.xyz+=n*uHull*length(modelMatrix[1].xyz)*clamp(d/420.,.35,1.6)
#ifdef HEADM
 *aux.x
#endif
 ;
#endif
 vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,H="varying vec3 vN,vW;varying vec4 vA;uniform vec3 uDir,uKey;",D=`${H}
void main(){
#ifdef HEADM
if(vA.x<.06)discard;
#endif
gl_FragColor=vec4(vec3(.010,.004,.006)*uKey,1.);
#include <colorspace_fragment>
}`,k=`${H}
#ifdef HEADM
varying vec2 vUv;uniform sampler2D uFace;
#endif
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);if(!gl_FrontFacing)N=-N;float hl=.5+.5*dot(N,uDir),lit=hl*hl*.9+.16*max(N.y,0.)+.1,w=max(fwidth(lit)*1.2,.012);
#ifdef HEADM
 vec3 c=texture2D(uFace,vUv).rgb*(.68+.2*smoothstep(.22-w,.22+w,lit)+.18*smoothstep(.50-w,.50+w,lit));float e=1.-abs(dot(N,V));c*=1.-.25*smoothstep(.72,.80,e)*SKIN;
#else
 vec3 c=pow(vA.rgb,vec3(2.2))*(.70+.45*smoothstep(.40-w,.40+w,lit)+.55*smoothstep(.74-w,.74+w,lit));c+=vec3(.05,.025,.012)*smoothstep(.6,.85,1.-abs(dot(N,V)));
#endif
 gl_FragColor=vec4(c*uKey,1.);
#include <colorspace_fragment>
}`,E=new n.Group,F=[];for(const[e,t]of Object.entries(S.parts)){const i=new n.BufferGeometry,J=new Int16Array(u,t.pos,t.n*4),N=new Float32Array(t.n*3);for(let a=0;a<t.n;a++)for(let r=0;r<3;r++)N[a*3+r]=J[a*4+r]/200;i.setAttribute("position",new n.BufferAttribute(N,3)),i.setAttribute("normal",new n.InterleavedBufferAttribute(new n.InterleavedBuffer(new Int8Array(u,t.nor,t.n*4),4),3,0,!0)),i.setAttribute("aux",new n.BufferAttribute(new Uint8Array(u,t.aux,t.n*4),4,!0)),i.setIndex(new n.BufferAttribute(new Uint16Array(u,t.idx,t.t*3),1)),t.uv!==void 0&&i.setAttribute("uv0",new n.BufferAttribute(new Uint16Array(u,t.uv,t.n*2),2,!0));for(const a of["dB","dS","dJ"])if(t[a]!==void 0){const r=new Int16Array(u,t[a],t.n*4),h=new Float32Array(t.n*3);for(let d=0;d<t.n;d++)for(let f=0;f<3;f++)h[d*3+f]=r[d*4+f]/2e3;i.setAttribute(a,new n.BufferAttribute(h,3))}const b=e==="skin"||e==="ball"?{HEADM:1,SKIN:e==="skin"?"1.":"0."}:{};t.dJ!==void 0&&(b.JOY=1);const w=(a,r,h,d)=>{const f=new n.Mesh(i,new n.ShaderMaterial({uniforms:o,defines:r,vertexShader:U,fragmentShader:h,side:d,toneMapped:!1}));return f.name=a,f.frustumCulled=!1,E.add(f),f};if(e==="ball"){for(const a of["L","R"]){const r=w("eye",b,k,n.FrontSide);r.position.fromArray(S.eyes[a]),F.push(r)}continue}if(e==="edge"){w("skin-line",{HEADM:1,JOY:1,HULL:1},D,n.BackSide);continue}const M=e==="hair"||e==="cap",L=w(M?"hair":e,b,k,M?n.DoubleSide:n.FrontSide);M&&(L.castShadow=!0),e==="cap"&&w("hair-edge",{HULL:1},D,n.BackSide),await B()}let p=2.2,l=-1,A=!1,x=0,g=0,c=0,v=0,m=3;return{group:E,light({dir:e,key:t}={}){e&&o.uDir.value.copy(e).normalize(),t&&o.uKey.value.copy(t)},photo(e){A=e,e&&(c=v=0,o.uBlink.value=0)},glance(e,t,i=2){c=e,v=t,m=i},face({brows:e,smile:t,blink:i}={}){e!==void 0&&(o.uJoy.value=e),t!==void 0&&(o.uSmile.value=t),i!==void 0&&(o.uBlink.value=i)},update(e){p-=e,p<0&&!A&&(l=0,p=1.8+Math.random()*3),l>=0&&(l+=e,o.uBlink.value=Math.max(0,Math.sin(Math.PI*l/.17)),l>.17&&(l=-1,o.uBlink.value=0)),m-=e,m<0&&!A&&(m=1.5+Math.random()*3,c=c?0:(Math.random()-.5)*.35,v=0);const t=1-Math.exp(-e*14);x+=(c-x)*t,g+=(v-g)*t;for(const i of F)i.rotation.set(Math.max(-.35,Math.min(.35,-g)),Math.max(-.35,Math.min(.35,x)),0)}}}
