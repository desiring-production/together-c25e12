export async function buildHead({THREE:t,rest:U=async()=>{}}){const N=e=>new URL(e,import.meta.url).href,[M,y]=await Promise.all([fetch(N("head.bin")).then(e=>e.arrayBuffer()),new t.TextureLoader().loadAsync(N("face.webp"))]);await U(),y.colorSpace=t.SRGBColorSpace,y.flipY=!1,y.anisotropy=4;const H=new DataView(M).getUint32(0,!0),u=JSON.parse(new TextDecoder().decode(new Uint8Array(M,4,H))),R=4+H,a=(e,n)=>new e(M,R+u[n][0],u[n][1]),c={uMap:{value:y},uDir:{value:new t.Vector3(-.45,.55,.7).normalize()},uKey:{value:new t.Color(1,1,1)},uBlink:{value:0},uPink:{value:new t.Color("#ff8fb0")},uCream:{value:new t.Color("#ffd9a0")}},F=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform float uBlink;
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
vec3 r=normalize(cross(vec3(0.,1.,0.),V));float s=dot(N,r);gl_FragColor=vec4(mix(vec3(.012,.004,.005),s<0.?uCream:uPink,smoothstep(.93,.995,abs(s))*.35)*mix(vec3(1.),uKey,.4),1.);
#else
if(!gl_FrontFacing)N=-N;float hl=.5+.5*dot(N,uDir),lit=hl*hl,w=max(fwidth(lit)*1.2,.015);
#ifdef HAIR
w=max(w,.13);vec3 c=pow(vC,vec3(2.2))*(.72+.30*smoothstep(.40-w,.40+w,lit)+.42*smoothstep(.74-w,.74+w,lit));
#else
vec3 c=texture2D(uMap,vU).rgb*(.84+.10*smoothstep(.12-w,.12+w,lit)+.08*smoothstep(.40-w,.40+w,lit));
#ifdef LID
c*=1.-.22*smoothstep(.66,.80,1.-abs(dot(N,V)));
#endif
#endif
gl_FragColor=vec4(c*uKey,1.);
#endif
#include <colorspace_fragment>
}`,A=(e,n=t.FrontSide)=>new t.ShaderMaterial({uniforms:c,vertexShader:F,fragmentShader:P,defines:e,side:n,toneMapped:!1}),S=(e,n,r=!0)=>new t.BufferAttribute(a(e,n),4,r),I=(e,n)=>{const r=a(Int16Array,e),p=r.length/4,s=new Float32Array(p*3);for(let i=0;i<p;i++)for(let B=0;B<3;B++)s[i*3+B]=r[i*4+B]/n;return new t.BufferAttribute(s,3)},C=e=>{const n=a(Int8Array,e),r=n.length/4,p=new Float32Array(r*3);for(let s=0;s<r;s++)for(let i=0;i<3;i++)p[s*3+i]=n[s*4+i]/127;return new t.BufferAttribute(p,3)},v=new t.Group,l=new t.BufferGeometry;l.setAttribute("position",I("p",400)),l.setAttribute("normal",C("n")),l.setAttribute("uv",new t.BufferAttribute(a(Uint16Array,"u"),2,!0)),l.setAttribute("lid",S(Int16Array,"l")),l.setIndex(new t.BufferAttribute(a(Uint16Array,"i"),1));const L=new t.Mesh(l,A({LID:1}));L.name="skin",v.add(L),await U();const w=new t.BufferGeometry;w.setAttribute("position",I("bp",4e3)),w.setAttribute("normal",C("bn")),w.setAttribute("uv",new t.BufferAttribute(a(Uint16Array,"bu"),2,!0)),w.setIndex(new t.BufferAttribute(a(Uint16Array,"bi"),1));const V=[-1,1].map(e=>{const n=new t.Mesh(w,A({}));return n.position.set(u.eye[0]*e,u.eye[1],u.eye[2]),n.name="eye",v.add(n),n}),f=new t.BufferGeometry;f.setAttribute("position",I("hp",400)),f.setAttribute("normal",C("hn")),f.setAttribute("tint",S(Uint8Array,"hc")),f.setIndex(new t.BufferAttribute(a(u.ns[1]<65536?Uint16Array:Uint32Array,"hi"),1));const h=new t.Mesh(f,A({HAIR:1},t.DoubleSide));h.name="hair",h.castShadow=!0;const z=new t.Mesh(f,A({HAIR:1,HULL:".20"},t.BackSide));z.name="edge",v.add(h,z),v.traverse(e=>{e.frustumCulled=!1}),await U();let b=2.4,o=-1,k=!1,g=0,D=0,d=0,m=0,x=4;return{group:v,neck:u.neck,hair:h,skin:L,light({dir:e,key:n}={}){e&&c.uDir.value.copy(e).normalize(),n&&c.uKey.value.copy(n)},photo(e){k=e,d=m=0},glance(e,n,r=2){d=e,m=n,x=r},update(e){if(b-=e,b<0&&!k&&(o=0,b=2.6+(Math.sin(b*991+g*77)*.5+.5)*3),o>=0){o+=e;const r=o<.07?o/.07:1-(o-.07)/.14;c.uBlink.value=Math.max(0,Math.min(1,r)),o>.21&&(o=-1,c.uBlink.value=0)}x-=e,x<0&&!k&&(x=3,d=d?0:.12,m=m?0:.03);const n=1-Math.exp(-e*12);g+=(d-g)*n,D+=(m-D)*n;for(const r of V)r.rotation.set(-D,g,0)}}}
