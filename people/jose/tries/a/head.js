export async function buildHead({THREE:t,rest:M=async()=>{}}){const z=e=>new URL(e,import.meta.url).href,[I,y]=await Promise.all([fetch(z("head.bin")).then(e=>e.arrayBuffer()),new t.TextureLoader().loadAsync(z("face.webp"))]);await M(),y.colorSpace=t.SRGBColorSpace,y.flipY=!1,y.anisotropy=4;const H=new DataView(I).getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(I,4,H))),V=4+H,o=(e,r)=>new e(I,V+l[r][0],l[r][1]),v={uMap:{value:y},uDir:{value:new t.Vector3(-.45,.55,.7).normalize()},uKey:{value:new t.Color(1,1,1)},uBlink:{value:0},uPink:{value:new t.Color("#ff8fb0")},uCream:{value:new t.Color("#ffd9a0")}},F=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform float uBlink;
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
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,G=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform sampler2D uMap;uniform vec3 uDir,uKey,uPink,uCream;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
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
}`,b=(e,r=t.FrontSide)=>new t.ShaderMaterial({uniforms:v,vertexShader:F,fragmentShader:G,defines:e,side:r,toneMapped:!1}),S=(e,r,i=!0)=>new t.BufferAttribute(o(e,r),4,i),L=(e,r)=>{const i=o(Int16Array,e),A=i.length/4,u=new Float32Array(A*3);for(let a=0;a<A;a++)for(let U=0;U<3;U++)u[a*3+U]=i[a*4+U]/r;return new t.BufferAttribute(u,3)},N=e=>{const r=o(Int8Array,e),i=r.length/4,A=new Float32Array(i*3);for(let u=0;u<i;u++)for(let a=0;a<3;a++)A[u*3+a]=r[u*4+a]/127;return new t.BufferAttribute(A,3)},f=new t.Group,n=new t.BufferGeometry;n.setAttribute("position",L("p",400)),n.setAttribute("normal",N("n")),n.setAttribute("uv",new t.BufferAttribute(o(Uint16Array,"u"),2,!0)),n.setAttribute("lid",S(Int16Array,"l")),n.setIndex(new t.BufferAttribute(o(Uint16Array,"i"),1));const C=new t.Mesh(n,b({LID:1}));C.name="skin",f.add(C),await M();const d=new t.BufferGeometry;d.setAttribute("position",L("bp",4e3)),d.setAttribute("normal",N("bn")),d.setAttribute("uv",new t.BufferAttribute(o(Uint16Array,"bu"),2,!0)),d.setIndex(new t.BufferAttribute(o(Uint16Array,"bi"),1));const P=[-1,1].map(e=>{const r=new t.Mesh(d,b({}));return r.position.set(l.eye[0]*e,l.eye[1],l.eye[2]),r.name="eye",f.add(r),r}),m=new t.BufferGeometry;m.setAttribute("position",L("hp",400)),m.setAttribute("normal",N("hn")),m.setAttribute("tint",S(Uint8Array,"hc")),m.setIndex(new t.BufferAttribute(o(Uint16Array,"hi"),1));const h=new t.Mesh(m,b({HAIR:1},t.DoubleSide));h.name="hair",h.castShadow=!0,f.add(h);const c=new t.BufferGeometry;c.setAttribute("position",n.getAttribute("position")),c.setAttribute("normal",n.getAttribute("normal")),c.setAttribute("uv",n.getAttribute("uv")),c.setAttribute("lid",n.getAttribute("lid")),c.setIndex(new t.BufferAttribute(o(Uint16Array,"oi"),1));const R=new t.Mesh(c,b({LID:1,HULL:".10"}));R.name="edge",f.add(R),f.traverse(e=>{e.frustumCulled=!1}),await M();let g=2.4,s=-1,D=!1,x=0,k=0,w=0,p=0,B=4;return{group:f,neck:l.neck,hair:h,skin:C,light({dir:e,key:r}={}){e&&v.uDir.value.copy(e).normalize(),r&&v.uKey.value.copy(r)},photo(e){D=e,w=p=0},glance(e,r,i=2){w=e,p=r,B=i},update(e){if(g-=e,g<0&&!D&&(s=0,g=2.6+(Math.sin(g*991+x*77)*.5+.5)*3),s>=0){s+=e;const i=s<.07?s/.07:1-(s-.07)/.14;v.uBlink.value=Math.max(0,Math.min(1,i)),s>.21&&(s=-1,v.uBlink.value=0)}B-=e,B<0&&!D&&(B=3,w=w?0:.12,p=p?0:.03);const r=1-Math.exp(-e*12);x+=(w-x)*r,k+=(p-k)*r;for(const i of P)i.rotation.set(-k,x,0)}}}
