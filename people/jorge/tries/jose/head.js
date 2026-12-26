export async function buildHead({THREE:t,rest:B=async()=>{}}){const z=e=>new URL(e,import.meta.url).href,[M,y]=await Promise.all([fetch(z("head.bin")).then(e=>e.arrayBuffer()),new t.TextureLoader().loadAsync(z("face.webp"))]);await B(),y.colorSpace=t.NoColorSpace,y.flipY=!1,y.anisotropy=4;const L=new DataView(M).getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(M,4,L))),H=4+L,a=(e,n)=>new e(M,H+l[n][0],l[n][1]),c={uMap:{value:y},uDir:{value:new t.Vector3(-.45,.55,.7).normalize()},uKey:{value:new t.Color(1,1,1)},uBlink:{value:0},uPink:{value:new t.Color("#ff8fb0")},uCream:{value:new t.Color("#ffd9a0")}},R=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform float uBlink;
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
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);if(!gl_FrontFacing)N=-N;
float hl=clamp(dot(N,uDir)*.5+.5,0.,1.),lit=smoothstep(.28,.92,hl),rim=pow(1.-clamp(dot(N,V),0.,1.),2.6)*clamp(N.y*.4+.75,0.,1.);
#ifdef HAIR
vec3 c=vC;float s=pow(clamp(dot(N,normalize(uDir+V)),0.,1.),14.);c=c*(.75+.55*lit)+s*vec3(.12,.085,.055)+rim*vec3(.09,.06,.04);
#else
vec3 c=texture2D(uMap,vU).rgb;
#ifdef LID
c*=mix(vec3(.74,.61,.58),vec3(1.05,1.03,1.01),lit);c+=rim*vec3(.22,.14,.09);
#else
c*=.93+.1*lit;
#endif
#endif
gl_FragColor=vec4(c*uKey,1.);}`,U=(e,n=t.FrontSide)=>new t.ShaderMaterial({uniforms:c,vertexShader:R,fragmentShader:F,defines:e,side:n,toneMapped:!1}),S=(e,n,r=!0)=>new t.BufferAttribute(a(e,n),4,r),D=(e,n)=>{const r=a(Int16Array,e),p=r.length/4,u=new Float32Array(p*3);for(let i=0;i<p;i++)for(let x=0;x<3;x++)u[i*3+x]=r[i*4+x]/n;return new t.BufferAttribute(u,3)},I=e=>{const n=a(Int8Array,e),r=n.length/4,p=new Float32Array(r*3);for(let u=0;u<r;u++)for(let i=0;i<3;i++)p[u*3+i]=n[u*4+i]/127;return new t.BufferAttribute(p,3)},s=new t.Group,f=new t.BufferGeometry;f.setAttribute("position",D("p",400)),f.setAttribute("normal",I("n")),f.setAttribute("uv",new t.BufferAttribute(a(Uint16Array,"u"),2,!0)),f.setAttribute("lid",S(Int16Array,"l")),f.setIndex(new t.BufferAttribute(a(Uint16Array,"i"),1));const N=new t.Mesh(f,U({LID:1}));N.name="skin",s.add(N),await B();const v=new t.BufferGeometry;v.setAttribute("position",D("bp",4e3)),v.setAttribute("normal",I("bn")),v.setAttribute("uv",new t.BufferAttribute(a(Uint16Array,"bu"),2,!0)),v.setIndex(new t.BufferAttribute(a(Uint16Array,"bi"),1));const V=[-1,1].map(e=>{const n=new t.Mesh(v,U({}));return n.position.set(l.eye[0]*e,l.eye[1],l.eye[2]),n.name="eye",s.add(n),n}),m=new t.BufferGeometry;m.setAttribute("position",D("hp",400)),m.setAttribute("normal",I("hn")),m.setAttribute("tint",S(Uint8Array,"hc")),m.setIndex(new t.BufferAttribute(a(Uint16Array,"hi"),1));const A=new t.Mesh(m,U({HAIR:1},t.DoubleSide));A.name="hair",A.castShadow=!0,s.add(A),s.traverse(e=>{e.frustumCulled=!1}),await B();let b=2.4,o=-1,C=!1,h=0,k=0,d=0,w=0,g=4;return{group:s,neck:l.neck,hair:A,skin:N,light({dir:e,key:n}={}){e&&c.uDir.value.copy(e).normalize(),n&&c.uKey.value.copy(n)},photo(e){C=e,d=w=0},glance(e,n,r=2){d=e,w=n,g=r},update(e){if(b-=e,b<0&&!C&&(o=0,b=2.6+(Math.sin(b*991+h*77)*.5+.5)*3),o>=0){o+=e;const r=o<.07?o/.07:1-(o-.07)/.14;c.uBlink.value=Math.max(0,Math.min(1,r)),o>.21&&(o=-1,c.uBlink.value=0)}g-=e,g<0&&!C&&(g=3,d=d?0:.12,w=w?0:.03);const n=1-Math.exp(-e*12);h+=(d-h)*n,k+=(w-k)*n;for(const r of V)r.rotation.set(-k,h,0)}}}
