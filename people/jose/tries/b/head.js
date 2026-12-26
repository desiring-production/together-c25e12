export async function buildHead({THREE:t,rest:M=async()=>{}}){const L=e=>new URL(e,import.meta.url).href,[B,y]=await Promise.all([fetch(L("head.bin")).then(e=>e.arrayBuffer()),new t.TextureLoader().loadAsync(L("face.webp"))]);await M(),y.colorSpace=t.SRGBColorSpace,y.flipY=!1,y.anisotropy=4;const R=new DataView(B).getUint32(0,!0),u=JSON.parse(new TextDecoder().decode(new Uint8Array(B,4,R))),S=4+R,o=(e,r)=>new e(B,S+u[r][0],u[r][1]),f={uMap:{value:y},uDir:{value:new t.Vector3(-.45,.55,.7).normalize()},uKey:{value:new t.Color(1,1,1)},uBlink:{value:0},uPink:{value:new t.Color("#ff8fb0")},uCream:{value:new t.Color("#ffd9a0")}},H=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform float uBlink;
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
#define RIM .07
vec3 c=pow(vC,vec3(2.2))*(.72+.30*smoothstep(.40-w,.40+w,lit)+.42*smoothstep(.74-w,.74+w,lit));
#else
#define RIM .34
vec3 c=texture2D(uMap,vU).rgb*(.84+.10*smoothstep(.12-w,.12+w,lit)+.08*smoothstep(.40-w,.40+w,lit));
#ifdef LID
c*=1.-.10*smoothstep(.66,.80,1.-abs(dot(N,V)));
#endif
#endif
float rim=pow(1.-clamp(abs(dot(N,V)),0.,1.),2.6);c+=rim*mix(uPink,uCream,step(0.,dot(N,normalize(cross(V,vec3(0.,1.,0.))))))*RIM*smoothstep(-.6,.2,N.y);
gl_FragColor=vec4(c*uKey,1.);
#endif
#include <colorspace_fragment>
}`,U=(e,r=t.FrontSide)=>new t.ShaderMaterial({uniforms:f,vertexShader:H,fragmentShader:V,defines:e,side:r,toneMapped:!1}),z=(e,r,n=!0)=>new t.BufferAttribute(o(e,r),4,n),I=(e,r)=>{const n=o(Int16Array,e),p=n.length/4,s=new Float32Array(p*3);for(let i=0;i<p;i++)for(let x=0;x<3;x++)s[i*3+x]=n[i*4+x]/r;return new t.BufferAttribute(s,3)},C=e=>{const r=o(Int8Array,e),n=r.length/4,p=new Float32Array(n*3);for(let s=0;s<n;s++)for(let i=0;i<3;i++)p[s*3+i]=r[s*4+i]/127;return new t.BufferAttribute(p,3)},c=new t.Group,l=new t.BufferGeometry;l.setAttribute("position",I("p",400)),l.setAttribute("normal",C("n")),l.setAttribute("uv",new t.BufferAttribute(o(Uint16Array,"u"),2,!0)),l.setAttribute("lid",z(Int16Array,"l")),l.setIndex(new t.BufferAttribute(o(Uint16Array,"i"),1));const N=new t.Mesh(l,U({LID:1}));N.name="skin",c.add(N),await M();const v=new t.BufferGeometry;v.setAttribute("position",I("bp",4e3)),v.setAttribute("normal",C("bn")),v.setAttribute("uv",new t.BufferAttribute(o(Uint16Array,"bu"),2,!0)),v.setIndex(new t.BufferAttribute(o(Uint16Array,"bi"),1));const F=[-1,1].map(e=>{const r=new t.Mesh(v,U({}));return r.position.set(u.eye[0]*e,u.eye[1],u.eye[2]),r.name="eye",c.add(r),r}),m=new t.BufferGeometry;m.setAttribute("position",I("hp",400)),m.setAttribute("normal",C("hn")),m.setAttribute("tint",z(Uint8Array,"hc")),m.setIndex(new t.BufferAttribute(o(u.ns[1]<65536?Uint16Array:Uint32Array,"hi"),1));const h=new t.Mesh(m,U({HAIR:1},t.DoubleSide));h.name="hair",h.castShadow=!0,c.add(h),c.traverse(e=>{e.frustumCulled=!1}),await M();let A=2.4,a=-1,k=!1,b=0,D=0,d=0,w=0,g=4;return{group:c,neck:u.neck,hair:h,skin:N,light({dir:e,key:r}={}){e&&f.uDir.value.copy(e).normalize(),r&&f.uKey.value.copy(r)},photo(e){k=e,d=w=0},glance(e,r,n=2){d=e,w=r,g=n},update(e){if(A-=e,A<0&&!k&&(a=0,A=2.6+(Math.sin(A*991+b*77)*.5+.5)*3),a>=0){a+=e;const n=a<.07?a/.07:1-(a-.07)/.14;f.uBlink.value=Math.max(0,Math.min(1,n)),a>.21&&(a=-1,f.uBlink.value=0)}g-=e,g<0&&!k&&(g=3,d=d?0:.12,w=w?0:.03);const r=1-Math.exp(-e*12);b+=(d-b)*r,D+=(w-D)*r;for(const n of F)n.rotation.set(-D,b,0)}}}
