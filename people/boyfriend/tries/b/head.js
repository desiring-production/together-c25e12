export async function buildHead({THREE:i,rest:x=async()=>{}}){const S=e=>new URL(e,import.meta.url).href,[A,m]=await Promise.all([fetch(S("head.bin")).then(e=>e.arrayBuffer()),new i.TextureLoader().loadAsync(S("face.webp"))]);await x(),m.colorSpace=i.SRGBColorSpace,m.flipY=!1,m.anisotropy=4;const z=new DataView(A).getUint32(0,!0),d=JSON.parse(new TextDecoder().decode(new Uint8Array(A,4,z))),V=4+z,h=(e,t)=>new e(A,V+d[t][0],d[t][1]),s={uMap:{value:m},uDir:{value:new i.Vector3(-.35,.5,.8).normalize()},uKey:{value:new i.Color(1,1,1)},uBlink:{value:0}},F=`varying vec3 vN,vW,vC;varying vec2 vU;uniform float uBlink;attribute vec4 tint;varying float vL;
#ifdef LID
attribute vec4 lid;
#endif
void main(){vec3 p=position;
#ifdef LID
p+=lid.xyz*8.19175*uBlink;vL=length(lid.xyz*8.19175);
#endif
vC=tint.rgb;vU=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,H=`varying vec3 vN,vW,vC;varying vec2 vU;uniform sampler2D uMap;uniform vec3 uDir,uKey;uniform float uBlink;varying float vL;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
#ifdef HAIR
if(!gl_FrontFacing&&dot(N,V)<0.)N=reflect(N,V);
#endif
float hl=.5+.5*dot(N,uDir),lit=hl*hl,w=max(fwidth(lit)*1.5,.04),f=1.-clamp(dot(N,V),0.,1.);
vec3 side=normalize(cross(vec3(0.,1.,0.),V));float s=dot(N,side);
vec3 rimc=mix(vec3(1.,.72,.52),vec3(1.,.55,.66),smoothstep(-.2,.4,s));
#ifdef HAIR
vec3 c=pow(vC,vec3(2.2))*(.70+.35*smoothstep(.34-w,.34+w,lit)+.55*smoothstep(.70-w,.70+w,lit));
c+=rimc*smoothstep(.58,.92,f)*.16;
#else
vec3 c=texture2D(uMap,vU).rgb*pow(vC,vec3(2.2));
w=.11;
vec3 shade=mix(vec3(.74,.56,.54),vec3(.91,.82,.80),smoothstep(.16-w,.16+w,lit));shade=mix(shade,vec3(1.02),smoothstep(.40-w,.40+w,lit));shade=mix(shade,vec3(1.10,1.08,1.05),smoothstep(.84-w,.84+w,lit));
#ifdef LID
float shut=smoothstep(.6,1.,uBlink)*smoothstep(.04,.12,vL);c=mix(c,mix(vec3(.84,.50,.36),vec3(.10,.035,.02),smoothstep(.85,1.35,vL)*.75),shut);
c*=mix(shade,vec3(.97),shut);c+=rimc*smoothstep(.68,.93,f)*.30*smoothstep(-.3,.4,abs(s));
#else
c*=.94+.08*lit;
#endif
#endif
gl_FragColor=vec4(c*uKey,1.);
#include <colorspace_fragment>
}`,b=(e,t=i.FrontSide)=>new i.ShaderMaterial({uniforms:s,vertexShader:F,fragmentShader:H,defines:e,side:t,toneMapped:!1}),M=(e,t,o,r)=>{const f=h(t,e),a=f.length/4,v=new Float32Array(a*r);for(let y=0;y<a;y++)for(let g=0;g<r;g++)v[y*r+g]=f[y*4+g]/o;return new i.BufferAttribute(v,r)},B=(e,t,o,r,f={})=>{const a=new i.BufferGeometry;a.setAttribute("position",M(e,Int16Array,t,3)),a.setAttribute("normal",M(o,Int8Array,127,3));for(const v in f)a.setAttribute(v,f[v]);return a.setIndex(new i.BufferAttribute(h(Uint16Array,r),1)),a},C=e=>new i.BufferAttribute(h(Uint16Array,e),2,!0),R=e=>new i.BufferAttribute(h(Uint8Array,e),4,!0),c=new i.Group,D=new i.Mesh(B("p",400,"n","i",{uv:C("u"),lid:M("l",Int16Array,32767,4),tint:R("c")}),b({LID:1}));D.name="skin",c.add(D),await x();const k=B("bp",4e3,"bn","bi",{uv:C("bu")});k.setAttribute("tint",new i.BufferAttribute(new Float32Array(k.attributes.position.count*3).fill(1),3));const G=d.eyes.map(e=>{const t=new i.Mesh(k,b({}));return t.position.fromArray(e),t.name="eye",c.add(t),t}),p=new i.Mesh(B("hp",400,"hn","hi",{tint:R("hc")}),b({HAIR:1},i.DoubleSide));p.name="hair",p.castShadow=!0,c.add(p),c.traverse(e=>{e.frustumCulled=!1}),await x();let N=2.4,n=-1,I=!1,L=0,U=0,l=0,u=0,w=4,K=0;return{group:c,neck:d.neck,hair:p,skin:D,light({dir:e,key:t}={}){e&&s.uDir.value.copy(e).normalize(),t&&s.uKey.value.copy(t)},photo(e){I=e,l=u=0},glance(e,t,o=2){l=e,u=t,w=o},update(e){if(N-=e,N<0&&!I&&(n=0,N=2.6+(Math.sin(++K*91.7)*.5+.5)*3),n>=0){n+=e;const o=n<.07?n/.07:1-(n-.07)/.14;s.uBlink.value=Math.max(0,Math.min(1,o)),n>.21&&(n=-1,s.uBlink.value=0)}w-=e,w<0&&!I&&(w=3,l=l?0:.12,u=u?0:.03);const t=1-Math.exp(-e*12);L+=(l-L)*t,U+=(u-U)*t;for(const o of G)o.rotation.set(-U,L,0)}}}
