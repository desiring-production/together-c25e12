export async function buildHead({THREE:t,rest:B=async()=>{}}){const L=e=>new URL(e,import.meta.url).href,[U,y]=await Promise.all([fetch(L("head.bin")).then(e=>e.arrayBuffer()),new t.TextureLoader().loadAsync(L("face.webp"))]);await B(),y.colorSpace=t.SRGBColorSpace,y.flipY=!1,y.anisotropy=4;const z=new DataView(U).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(U,4,z))),R=4+z,o=(e,r)=>new e(U,R+s[r][0],s[r][1]),f={uMap:{value:y},uDir:{value:new t.Vector3(-.45,.55,.7).normalize()},uKey:{value:new t.Color(1,1,1)},uBlink:{value:0},uPink:{value:new t.Color("#ff8fb0")},uCream:{value:new t.Color("#ffd9a0")}},S=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform float uBlink;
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
vec3 side=normalize(cross(vec3(0.,1.,0.),V));float sd=dot(N,side),rim=smoothstep(.62,.86,1.-abs(dot(N,V)))*smoothstep(.3,.6,abs(sd));
#ifdef HAIR
c+=(sd<0.?uCream:uPink)*rim*.10;
#else
c+=(sd<0.?uCream:uPink)*rim*.16;
#endif
gl_FragColor=vec4(c*uKey,1.);
#endif
#include <colorspace_fragment>
}`,M=(e,r=t.FrontSide)=>new t.ShaderMaterial({uniforms:f,vertexShader:S,fragmentShader:P,defines:e,side:r,toneMapped:!1}),H=(e,r,i=!0)=>new t.BufferAttribute(o(e,r),4,i),C=(e,r)=>{const i=o(Int16Array,e),p=i.length/4,u=new Float32Array(p*3);for(let n=0;n<p;n++)for(let x=0;x<3;x++)u[n*3+x]=i[n*4+x]/r;return new t.BufferAttribute(u,3)},I=e=>{const r=o(Int8Array,e),i=r.length/4,p=new Float32Array(i*3);for(let u=0;u<i;u++)for(let n=0;n<3;n++)p[u*3+n]=r[u*4+n]/127;return new t.BufferAttribute(p,3)},c=new t.Group,l=new t.BufferGeometry;l.setAttribute("position",C("p",400)),l.setAttribute("normal",I("n")),l.setAttribute("uv",new t.BufferAttribute(o(Uint16Array,"u"),2,!0)),l.setAttribute("lid",H(Int16Array,"l")),l.setIndex(new t.BufferAttribute(o(Uint16Array,"i"),1));const k=new t.Mesh(l,M({LID:1}));k.name="skin",c.add(k),await B();const v=new t.BufferGeometry;v.setAttribute("position",C("bp",4e3)),v.setAttribute("normal",I("bn")),v.setAttribute("uv",new t.BufferAttribute(o(Uint16Array,"bu"),2,!0)),v.setIndex(new t.BufferAttribute(o(Uint16Array,"bi"),1));const V=[-1,1].map(e=>{const r=new t.Mesh(v,M({}));return r.position.set(s.eye[0]*e,s.eye[1],s.eye[2]),r.name="eye",c.add(r),r}),d=new t.BufferGeometry;d.setAttribute("position",C("hp",400)),d.setAttribute("normal",I("hn")),d.setAttribute("tint",H(Uint8Array,"hc")),d.setIndex(new t.BufferAttribute(o(s.ns[1]<65536?Uint16Array:Uint32Array,"hi"),1));const h=new t.Mesh(d,M({HAIR:1},t.DoubleSide));h.name="hair",h.castShadow=!0,c.add(h),c.traverse(e=>{e.frustumCulled=!1}),await B();let A=2.4,a=-1,N=!1,b=0,D=0,m=0,w=0,g=4;return{group:c,neck:s.neck,hair:h,skin:k,light({dir:e,key:r}={}){e&&f.uDir.value.copy(e).normalize(),r&&f.uKey.value.copy(r)},photo(e){N=e,m=w=0},glance(e,r,i=2){m=e,w=r,g=i},update(e){if(A-=e,A<0&&!N&&(a=0,A=2.6+(Math.sin(A*991+b*77)*.5+.5)*3),a>=0){a+=e;const i=a<.07?a/.07:1-(a-.07)/.14;f.uBlink.value=Math.max(0,Math.min(1,i)),a>.21&&(a=-1,f.uBlink.value=0)}g-=e,g<0&&!N&&(g=3,m=m?0:.12,w=w?0:.03);const r=1-Math.exp(-e*12);b+=(m-b)*r,D+=(w-D)*r;for(const i of V)i.rotation.set(-D,b,0)}}}
