export async function buildHead({THREE:t,rest:B=async()=>{}}){const N=e=>new URL(e,import.meta.url).href,[U,y]=await Promise.all([fetch(N("head.bin")).then(e=>e.arrayBuffer()),new t.TextureLoader().loadAsync(N("face.webp"))]);await B(),y.colorSpace=t.SRGBColorSpace,y.flipY=!1,y.anisotropy=4;const z=new DataView(U).getUint32(0,!0),u=JSON.parse(new TextDecoder().decode(new Uint8Array(U,4,z))),H=4+z,a=(e,n)=>new e(U,H+u[n][0],u[n][1]),f={uMap:{value:y},uDir:{value:new t.Vector3(-.45,.55,.7).normalize()},uKey:{value:new t.Color(1,1,1)},uBlink:{value:0},uPink:{value:new t.Color("#ff8fb0")},uCream:{value:new t.Color("#ffd9a0")}},R=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform float uBlink;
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
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,F=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform sampler2D uMap;uniform vec3 uDir,uKey,uPink,uCream;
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
}`,M=(e,n=t.FrontSide)=>new t.ShaderMaterial({uniforms:f,vertexShader:R,fragmentShader:F,defines:e,side:n,toneMapped:!1}),S=(e,n,r=!0)=>new t.BufferAttribute(a(e,n),4,r),C=(e,n)=>{const r=a(Int16Array,e),p=r.length/4,l=new Float32Array(p*3);for(let i=0;i<p;i++)for(let x=0;x<3;x++)l[i*3+x]=r[i*4+x]/n;return new t.BufferAttribute(l,3)},I=e=>{const n=a(Int8Array,e),r=n.length/4,p=new Float32Array(r*3);for(let l=0;l<r;l++)for(let i=0;i<3;i++)p[l*3+i]=n[l*4+i]/127;return new t.BufferAttribute(p,3)},c=new t.Group,s=new t.BufferGeometry;s.setAttribute("position",C("p",400)),s.setAttribute("normal",I("n")),s.setAttribute("uv",new t.BufferAttribute(a(Uint16Array,"u"),2,!0)),s.setAttribute("lid",S(Int16Array,"l")),s.setIndex(new t.BufferAttribute(a(Uint16Array,"i"),1));const D=new t.Mesh(s,M({LID:1}));D.name="skin",c.add(D),await B();const v=new t.BufferGeometry;v.setAttribute("position",C("bp",4e3)),v.setAttribute("normal",I("bn")),v.setAttribute("uv",new t.BufferAttribute(a(Uint16Array,"bu"),2,!0)),v.setIndex(new t.BufferAttribute(a(Uint16Array,"bi"),1));const P=[-1,1].map(e=>{const n=new t.Mesh(v,M({}));return n.position.set(u.eye[0]*e,u.eye[1],u.eye[2]),n.name="eye",c.add(n),n}),w=new t.BufferGeometry;w.setAttribute("position",C("hp",400)),w.setAttribute("normal",I("hn")),w.setAttribute("tint",S(Uint8Array,"hc")),w.setIndex(new t.BufferAttribute(a(u.ns[1]<65536?Uint16Array:Uint32Array,"hi"),1));const A=new t.Mesh(w,M({HAIR:1},t.DoubleSide));A.name="hair",A.castShadow=!0,c.add(A),c.traverse(e=>{e.frustumCulled=!1}),await B();let h=2.4,o=-1,k=!1,b=0,L=0,d=0,m=0,g=4;return{group:c,neck:u.neck,hair:A,skin:D,light({dir:e,key:n}={}){e&&f.uDir.value.copy(e).normalize(),n&&f.uKey.value.copy(n)},photo(e){k=e,d=m=0},glance(e,n,r=2){d=e,m=n,g=r},update(e){if(h-=e,h<0&&!k&&(o=0,h=2.6+(Math.sin(h*991+b*77)*.5+.5)*3),o>=0){o+=e;const r=o<.07?o/.07:1-(o-.07)/.14;f.uBlink.value=Math.max(0,Math.min(1,r)),o>.21&&(o=-1,f.uBlink.value=0)}g-=e,g<0&&!k&&(g=3,d=d?0:.12,m=m?0:.03);const n=1-Math.exp(-e*12);b+=(d-b)*n,L+=(m-L)*n;for(const r of P)r.rotation.set(-L,b,0)}}}
