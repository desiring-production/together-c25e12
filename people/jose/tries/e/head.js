export async function buildHead({THREE:t,rest:M=async()=>{}}){const z=e=>new URL(e,import.meta.url).href,[I,A]=await Promise.all([fetch(z("head.bin")).then(e=>e.arrayBuffer()),new t.TextureLoader().loadAsync(z("face.webp"))]);await M(),A.colorSpace=t.SRGBColorSpace,A.flipY=!1,A.anisotropy=4;const H=new DataView(I).getUint32(0,!0),f=JSON.parse(new TextDecoder().decode(new Uint8Array(I,4,H))),V=4+H,o=(e,i)=>new e(I,V+f[i][0],f[i][1]),v={uMap:{value:A},uDir:{value:new t.Vector3(-.45,.55,.7).normalize()},uKey:{value:new t.Color(1,1,1)},uBlink:{value:0},uPink:{value:new t.Color("#ff8fb0")},uCream:{value:new t.Color("#ffd9a0")}},F=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;varying float vY;uniform float uBlink;
#ifdef LID
attribute vec4 lid;
#endif
#ifdef HAIR
attribute vec4 tint;
#endif
void main(){vec3 p=position;vY=position.y;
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
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,G=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;varying float vY;uniform sampler2D uMap;uniform vec3 uDir,uKey,uPink,uCream;
void main(){
#ifdef LID
if(vY<-.9)discard;
#endif
vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
#ifdef HULL
vec3 r=normalize(cross(vec3(0.,1.,0.),V));float s=dot(N,r);gl_FragColor=vec4(mix(vec3(.05,.015,.015),s<0.?uCream:uPink,smoothstep(.75,.95,abs(s))*.55)*mix(vec3(1.),uKey,.4),1.);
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
float rim=smoothstep(.62,.86,1.-abs(dot(N,V)));vec3 side=normalize(cross(vec3(0.,1.,0.),V));
c+=rim*(dot(N,side)<0.?vec3(.34,.22,.11):vec3(.30,.10,.14))*(.35+.65*smoothstep(-.6,.2,N.y));
gl_FragColor=vec4(c*uKey,1.);
#endif
#include <colorspace_fragment>
}`,b=(e,i=t.FrontSide)=>new t.ShaderMaterial({uniforms:v,vertexShader:F,fragmentShader:G,defines:e,side:i,toneMapped:!1}),S=(e,i,r=!0)=>new t.BufferAttribute(o(e,i),4,r),L=(e,i)=>{const r=o(Int16Array,e),y=r.length/4,u=new Float32Array(y*3);for(let a=0;a<y;a++)for(let U=0;U<3;U++)u[a*3+U]=r[a*4+U]/i;return new t.BufferAttribute(u,3)},D=e=>{const i=o(Int8Array,e),r=i.length/4,y=new Float32Array(r*3);for(let u=0;u<r;u++)for(let a=0;a<3;a++)y[u*3+a]=i[u*4+a]/127;return new t.BufferAttribute(y,3)},l=new t.Group,n=new t.BufferGeometry;n.setAttribute("position",L("p",400)),n.setAttribute("normal",D("n")),n.setAttribute("uv",new t.BufferAttribute(o(Uint16Array,"u"),2,!0)),n.setAttribute("lid",S(Int16Array,"l")),n.setIndex(new t.BufferAttribute(o(Uint16Array,"i"),1));const N=new t.Mesh(n,b({LID:1}));N.name="skin",l.add(N),await M();const d=new t.BufferGeometry;d.setAttribute("position",L("bp",4e3)),d.setAttribute("normal",D("bn")),d.setAttribute("uv",new t.BufferAttribute(o(Uint16Array,"bu"),2,!0)),d.setIndex(new t.BufferAttribute(o(Uint16Array,"bi"),1));const P=[-1,1].map(e=>{const i=new t.Mesh(d,b({}));return i.position.set(f.eye[0]*e,f.eye[1],f.eye[2]),i.name="eye",l.add(i),i}),m=new t.BufferGeometry;m.setAttribute("position",L("hp",400)),m.setAttribute("normal",D("hn")),m.setAttribute("tint",S(Uint8Array,"hc")),m.setIndex(new t.BufferAttribute(o(Uint16Array,"hi"),1));const h=new t.Mesh(m,b({HAIR:1},t.DoubleSide));h.name="hair",h.castShadow=!0,l.add(h);const c=new t.BufferGeometry;c.setAttribute("position",n.getAttribute("position")),c.setAttribute("normal",n.getAttribute("normal")),c.setAttribute("uv",n.getAttribute("uv")),c.setAttribute("lid",n.getAttribute("lid")),c.setIndex(new t.BufferAttribute(o(Uint16Array,"oi"),1));const R=new t.Mesh(c,b({LID:1,HULL:".10"}));R.name="edge",l.add(R),l.traverse(e=>{e.frustumCulled=!1}),await M();let g=2.4,s=-1,C=!1,x=0,k=0,w=0,p=0,B=4;return{group:l,neck:f.neck,hair:h,skin:N,light({dir:e,key:i}={}){e&&v.uDir.value.copy(e).normalize(),i&&v.uKey.value.copy(i)},photo(e){C=e,w=p=0},glance(e,i,r=2){w=e,p=i,B=r},update(e){if(g-=e,g<0&&!C&&(s=0,g=2.6+(Math.sin(g*991+x*77)*.5+.5)*3),s>=0){s+=e;const r=s<.07?s/.07:1-(s-.07)/.14;v.uBlink.value=Math.max(0,Math.min(1,r)),s>.21&&(s=-1,v.uBlink.value=0)}B-=e,B<0&&!C&&(B=3,w=w?0:.12,p=p?0:.03);const i=1-Math.exp(-e*12);x+=(w-x)*i,k+=(p-k)*i;for(const r of P)r.rotation.set(-k,x,0)}}}
