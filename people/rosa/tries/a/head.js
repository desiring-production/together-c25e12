export async function buildHead({THREE:t,rest:I=async()=>{}}){const R=e=>new URL(e,import.meta.url).href,[U,y]=await Promise.all([fetch(R("head.bin")).then(e=>e.arrayBuffer()),new t.TextureLoader().loadAsync(R("face.webp"))]);await I(),y.colorSpace=t.SRGBColorSpace,y.flipY=!1,y.anisotropy=4;const H=new DataView(U).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(U,4,H))),V=4+H,a=(e,r)=>new e(U,V+o[r][0],o[r][1]),c={uMap:{value:y},uDir:{value:new t.Vector3(-.45,.55,.7).normalize()},uKey:{value:new t.Color(1,1,1)},uBlink:{value:0},uPink:{value:new t.Color("#ff8fb0")},uCream:{value:new t.Color("#ffd9a0")}},F=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform float uBlink;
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
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,P=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform sampler2D uMap;uniform vec3 uDir,uKey,uPink,uCream;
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
float rim=smoothstep(.62,.92,1.-max(dot(N,V),0.));c+=rim*mix(uCream,uPink,step(dot(N,cross(vec3(0.,1.,0.),V)),0.)*.0+step(0.,dot(N,cross(vec3(0.,1.,0.),V))))*RIM;
gl_FragColor=vec4(c*uKey,1.);
#endif
#include <colorspace_fragment>
}`,A=(e,r=t.FrontSide)=>new t.ShaderMaterial({uniforms:c,vertexShader:F,fragmentShader:P,defines:{RIM:e.HAIR?".05":".13",...e},side:r,toneMapped:!1}),S=(e,r,n=!0)=>new t.BufferAttribute(a(e,r),4,n),k=(e,r)=>{const n=a(Int16Array,e),p=n.length/4,f=new Float32Array(p*3);for(let i=0;i<p;i++)for(let M=0;M<3;M++)f[i*3+M]=n[i*4+M]/r;return new t.BufferAttribute(f,3)},C=e=>{const r=a(Int8Array,e),n=r.length/4,p=new Float32Array(n*3);for(let f=0;f<n;f++)for(let i=0;i<3;i++)p[f*3+i]=r[f*4+i]/127;return new t.BufferAttribute(p,3)},v=new t.Group,l=new t.BufferGeometry;l.setAttribute("position",k("p",400)),l.setAttribute("normal",C("n")),l.setAttribute("uv",new t.BufferAttribute(a(Uint16Array,"u"),2,!0)),l.setAttribute("lid",S(Int16Array,"l")),l.setIndex(new t.BufferAttribute(a(Uint16Array,"i"),1));const N=new t.Mesh(l,A({LID:1}));N.name="skin",v.add(N),await I();const d=new t.BufferGeometry;d.setAttribute("position",k("bp",4e3)),d.setAttribute("normal",C("bn")),d.setAttribute("uv",new t.BufferAttribute(a(Uint16Array,"bu"),2,!0)),d.setIndex(new t.BufferAttribute(a(Uint16Array,"bi"),1));const G=[-1,1].map(e=>{const r=new t.Mesh(d,A({}));return r.position.set(o.eye[0]*e,o.eye[1],o.eye[2]),r.name="eye",v.add(r),r}),s=new t.BufferGeometry;s.setAttribute("position",k("hp",400)),s.setAttribute("normal",C("hn")),s.setAttribute("tint",S(Uint8Array,"hc")),s.setIndex(new t.BufferAttribute(a(o.ns[1]<65536?Uint16Array:Uint32Array,"hi"),1));const h=new t.Mesh(s,A({HAIR:1},t.DoubleSide));h.name="hair",h.castShadow=!0;const b=new t.BufferGeometry;for(const e in s.attributes)b.setAttribute(e,s.attributes[e]);b.setIndex(s.index),b.setDrawRange(0,o.cap*3);const z=new t.Mesh(b,A({HAIR:1,HULL:".11"},t.BackSide));z.name="edge",v.add(h,z),v.traverse(e=>{e.frustumCulled=!1}),await I();let g=2.4,u=-1,D=!1,x=0,L=0,m=0,w=0,B=4;return{group:v,neck:o.neck,hair:h,skin:N,light({dir:e,key:r}={}){e&&c.uDir.value.copy(e).normalize(),r&&c.uKey.value.copy(r)},photo(e){D=e,m=w=0},glance(e,r,n=2){m=e,w=r,B=n},update(e){if(g-=e,g<0&&!D&&(u=0,g=2.6+(Math.sin(g*991+x*77)*.5+.5)*3),u>=0){u+=e;const n=u<.07?u/.07:1-(u-.07)/.14;c.uBlink.value=Math.max(0,Math.min(1,n)),u>.21&&(u=-1,c.uBlink.value=0)}B-=e,B<0&&!D&&(B=3,m=m?0:.12,w=w?0:.03);const r=1-Math.exp(-e*12);x+=(m-x)*r,L+=(w-L)*r;for(const n of G)n.rotation.set(-L,x,0)}}}
