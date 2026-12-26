export async function buildHead({THREE:t,rest:U=async()=>{}}){const N=e=>new URL(e,import.meta.url).href,[M,l]=await Promise.all([fetch(N("head.bin")).then(e=>e.arrayBuffer()),new t.TextureLoader().loadAsync(N("face.webp"))]);await U(),l.colorSpace=t.SRGBColorSpace,l.flipY=!1,l.anisotropy=4,l.wrapS=l.wrapT=t.ClampToEdgeWrapping;const S=new DataView(M).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(M,4,S))),R=4+S,a=(e,n)=>new e(M,R+s[n][0],s[n][1]),v={uMap:{value:l},uDir:{value:new t.Vector3(-.45,.55,.7).normalize()},uKey:{value:new t.Color(1,1,1)},uBlink:{value:0},uPink:{value:new t.Color("#ff8fb0")},uCream:{value:new t.Color("#ffd9a0")}},F=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform float uBlink;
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
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,V=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform sampler2D uMap;uniform vec3 uDir,uKey,uPink,uCream;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
#ifdef HULL
vec3 r=normalize(cross(vec3(0.,1.,0.),V));float s=dot(N,r);gl_FragColor=vec4(mix(vec3(.03,.008,.01),s<0.?uCream:uPink,smoothstep(.55,.8,abs(s))*.8)*mix(vec3(1.),uKey,.4),1.);
#else
if(!gl_FrontFacing)N=-N;float hl=.5+.5*dot(N,uDir),lit=hl*hl,w=max(fwidth(lit)*1.2,.015);
#ifdef HAIR
vec3 c=pow(vC,vec3(2.2))*(.72+.45*smoothstep(.36,.48,lit)+.75*smoothstep(.72,.82,lit));
c+=vec3(.035,.014,.006)*smoothstep(.62,.82,1.-abs(dot(N,V)));
#else
vec3 c=texture2D(uMap,vU).rgb*(.80+.12*smoothstep(.10,.30,lit)+.10*smoothstep(.34,.62,lit));
#ifdef LID
c*=1.+vec3(.34,.26,.2)*smoothstep(.62,.82,1.-abs(dot(N,V)));
#endif
#endif
gl_FragColor=vec4(c*uKey,1.);
#endif
#include <colorspace_fragment>
}`,h=(e,n=t.FrontSide)=>new t.ShaderMaterial({uniforms:v,vertexShader:F,fragmentShader:V,defines:e,side:n,toneMapped:!1}),H=(e,n,r=!0)=>new t.BufferAttribute(a(e,n),4,r),C=(e,n)=>{const r=a(Int16Array,e),y=r.length/4,u=new Float32Array(y*3);for(let i=0;i<y;i++)for(let B=0;B<3;B++)u[i*3+B]=r[i*4+B]/n;return new t.BufferAttribute(u,3)},I=e=>{const n=a(Int8Array,e),r=n.length/4,y=new Float32Array(r*3);for(let u=0;u<r;u++)for(let i=0;i<3;i++)y[u*3+i]=n[u*4+i]/127;return new t.BufferAttribute(y,3)},d=new t.Group,f=new t.BufferGeometry;f.setAttribute("position",C("p",400)),f.setAttribute("normal",I("n")),f.setAttribute("uv",new t.BufferAttribute(a(Uint16Array,"u"),2,!0)),f.setAttribute("lid",H(Int16Array,"l")),f.setIndex(new t.BufferAttribute(a(Uint16Array,"i"),1));const L=new t.Mesh(f,h({LID:1}));L.name="skin",d.add(L),await U();const m=new t.BufferGeometry;m.setAttribute("position",C("bp",4e3)),m.setAttribute("normal",I("bn")),m.setAttribute("uv",new t.BufferAttribute(a(Uint16Array,"bu"),2,!0)),m.setIndex(new t.BufferAttribute(a(Uint16Array,"bi"),1));const P=[-1,1].map(e=>{const n=new t.Mesh(m,h({}));return n.position.set(s.eye[0]*e,s.eye[1],s.eye[2]),n.name="eye",d.add(n),n}),c=new t.BufferGeometry;c.setAttribute("position",C("hp",400)),c.setAttribute("normal",I("hn")),c.setAttribute("tint",H(Uint8Array,"hc")),c.setIndex(new t.BufferAttribute(a(s.ns[1]<65536?Uint16Array:Uint32Array,"hi"),1));const A=new t.Mesh(c,h({HAIR:1},t.DoubleSide));A.name="hair",A.castShadow=!0;const z=new t.Mesh(c,h({HAIR:1,HULL:".09"},t.BackSide));z.name="edge",d.add(A,z),d.traverse(e=>{e.frustumCulled=!1}),await U();let b=2.4,o=-1,k=!1,g=0,D=0,p=0,w=0,x=4;return{group:d,neck:s.neck,hair:A,skin:L,light({dir:e,key:n}={}){e&&v.uDir.value.copy(e).normalize(),n&&v.uKey.value.copy(n)},photo(e){k=e,p=w=0},glance(e,n,r=2){p=e,w=n,x=r},update(e){if(b-=e,b<0&&!k&&(o=0,b=2.6+(Math.sin(b*991+g*77)*.5+.5)*3),o>=0){o+=e;const r=o<.07?o/.07:1-(o-.07)/.14;v.uBlink.value=Math.max(0,Math.min(1,r)),o>.21&&(o=-1,v.uBlink.value=0)}x-=e,x<0&&!k&&(x=3,p=p?0:.12,w=w?0:.03);const n=1-Math.exp(-e*12);g+=(p-g)*n,D+=(w-D)*n;for(const r of P)r.rotation.set(-D,g,0)}}}
