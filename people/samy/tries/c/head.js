export async function buildHead({THREE:n,rest:p=async()=>{}}){const D=e=>new URL(e,import.meta.url).href,[B,y]=await Promise.all([fetch(D("head.bin")).then(e=>e.arrayBuffer()),new n.TextureLoader().loadAsync(D("face.webp"))]);await p(),y.colorSpace=n.SRGBColorSpace,y.flipY=!1,y.anisotropy=4;const N=new DataView(B).getUint32(0,!0),f=JSON.parse(new TextDecoder().decode(new Uint8Array(B,4,N))),k=4+N,s=(e,t)=>new e(B,k+f[t][0],f[t][1]),v={uMap:{value:y},uDir:{value:new n.Vector3(-.45,.55,.7).normalize()},uKey:{value:new n.Color(1,1,1)},uBlink:{value:0},uPink:{value:new n.Color("#ff8fb0")},uCream:{value:new n.Color("#ffd9a0")}},z=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform float uBlink;
#ifdef LID
attribute vec4 lid;
#endif
#ifdef HAIR
attribute vec4 tint;
#endif
void main(){vec3 p=position;
#ifdef LID
p+=lid.xyz*8.19175*uBlink;
#endif
#ifdef HAIR
vC=tint.rgb;
#else
vU=uv;
#endif
vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);
#ifdef HULL
float d=length(w.xyz-cameraPosition);w.xyz+=vN*HULL*clamp(d/300.,.3,1.6);
#endif
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,R=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform sampler2D uMap;uniform vec3 uDir,uKey,uPink,uCream;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
#ifdef HULL
vec3 r=normalize(cross(vec3(0.,1.,0.),V));float s=dot(N,r);gl_FragColor=vec4(mix(vec3(.03,.008,.01),s<0.?uCream:uPink,smoothstep(.55,.8,abs(s))*.8)*mix(vec3(1.),uKey,.4),1.);
#else
if(!gl_FrontFacing)N=-N;float hl=.5+.5*dot(N,uDir),lit=hl*hl,w=max(fwidth(lit)*1.2,.015);
#ifdef HAIR
vec3 c=pow(vC,vec3(2.2))*(.72+.30*smoothstep(.40-w,.40+w,lit)+.42*smoothstep(.74-w,.74+w,lit));
#else
vec3 c=texture2D(uMap,vU).rgb*(.84+.10*smoothstep(.12-w,.12+w,lit)+.08*smoothstep(.40-w,.40+w,lit));
#ifdef LID
c*=1.-.22*smoothstep(.66,.80,1.-abs(dot(N,V)));
#endif
#endif
gl_FragColor=vec4(c*uKey,1.);
#endif
#include <colorspace_fragment>
}`,A=(e,t=n.FrontSide)=>new n.ShaderMaterial({uniforms:v,vertexShader:z,fragmentShader:R,defines:e,side:t,toneMapped:!1}),H=(e,t,r=!0)=>new n.BufferAttribute(s(e,t),4,r),M=(e,t)=>{const r=s(Int16Array,e),i=r.length/4,a=new Float32Array(i*3);for(let o=0;o<i;o++)for(let x=0;x<3;x++)a[o*3+x]=r[o*4+x]/t;return new n.BufferAttribute(a,3)},U=e=>{const t=s(Int8Array,e),r=t.length/4,i=new Float32Array(r*3);for(let a=0;a<r;a++)for(let o=0;o<3;o++)i[a*3+o]=t[a*4+o]/127;return new n.BufferAttribute(i,3)},l=new n.Group,c=new n.BufferGeometry;c.setAttribute("position",M("p",400)),c.setAttribute("normal",U("n")),c.setAttribute("uv",new n.BufferAttribute(s(Uint16Array,"u"),2,!0)),c.setAttribute("lid",H(Int16Array,"l")),c.setIndex(new n.BufferAttribute(s(Uint16Array,"i"),1));const I=new n.Mesh(c,A({LID:1}));I.name="skin",l.add(I),await p();const d=new n.BufferGeometry;d.setAttribute("position",M("bp",4e3)),d.setAttribute("normal",U("bn")),d.setAttribute("uv",new n.BufferAttribute(s(Uint16Array,"bu"),2,!0)),d.setIndex(new n.BufferAttribute(s(Uint16Array,"bi"),1));const F=[-1,1].map(e=>{const t=new n.Mesh(d,A({}));return t.position.set(f.eye[0]*e,f.eye[1],f.eye[2]),t.name="eye",l.add(t),t}),S=(e,t,r)=>{const i=new n.BufferGeometry;i.setAttribute("position",M(e+"p",400)),i.setAttribute("normal",U(e+"n")),i.setAttribute("tint",H(Uint8Array,e+"c")),i.setIndex(new n.BufferAttribute(s(Uint16Array,e+"i"),1));const a=new n.Mesh(i,A({HAIR:1},n.DoubleSide));if(a.name=t,a.castShadow=!0,l.add(a),r){const o=new n.Mesh(i,A({HAIR:1,HULL:r},n.BackSide));o.name=t+"edge",l.add(o)}return a},P=S("h","hair",".09");await p(),S("g","glasses"),l.traverse(e=>{e.frustumCulled=!1}),await p();let b=2.4,u=-1,C=!1,h=0,L=0,w=0,m=0,g=4;return{group:l,neck:f.neck,hair:P,skin:I,light({dir:e,key:t}={}){e&&v.uDir.value.copy(e).normalize(),t&&v.uKey.value.copy(t)},photo(e){C=e,w=m=0},glance(e,t,r=2){w=e,m=t,g=r},update(e){if(b-=e,b<0&&!C&&(u=0,b=2.6+(Math.sin(b*991+h*77)*.5+.5)*3),u>=0){u+=e;const r=u<.07?u/.07:1-(u-.07)/.14;v.uBlink.value=Math.max(0,Math.min(1,r)),u>.21&&(u=-1,v.uBlink.value=0)}g-=e,g<0&&!C&&(g=3,w=w?0:.12,m=m?0:.03);const t=1-Math.exp(-e*12);h+=(w-h)*t,L+=(m-L)*t;for(const r of F)r.rotation.set(-L,h,0)}}}
