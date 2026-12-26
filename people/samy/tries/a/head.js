export async function buildHead({THREE:t,rest:B=async()=>{}}){const L=e=>new URL(e,import.meta.url).href,[M,y]=await Promise.all([fetch(L("head.bin")).then(e=>e.arrayBuffer()),new t.TextureLoader().loadAsync(L("face.webp"))]);await B(),y.colorSpace=t.SRGBColorSpace,y.flipY=!1,y.anisotropy=4;const z=new DataView(M).getUint32(0,!0),f=JSON.parse(new TextDecoder().decode(new Uint8Array(M,4,z))),H=4+z,o=(e,n)=>new e(M,H+f[n][0],f[n][1]),l={uMap:{value:y},uDir:{value:new t.Vector3(-.45,.55,.7).normalize()},uKey:{value:new t.Color(1,1,1)},uBlink:{value:0},uPink:{value:new t.Color("#ff8fb0")},uCream:{value:new t.Color("#ffd9a0")}},R=`varying vec3 vN,vW;varying vec2 vU;varying vec4 vC;uniform float uBlink;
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
vC=tint;
#else
vU=uv;
#endif
vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);
#ifdef HULL
float d=length(w.xyz-cameraPosition);w.xyz+=vN*HULL*clamp(d/300.,.3,1.6);
#endif
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,S=`varying vec3 vN,vW;varying vec2 vU;varying vec4 vC;uniform sampler2D uMap;uniform vec3 uDir,uKey,uPink,uCream;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
#ifdef HULL
vec3 r=normalize(cross(vec3(0.,1.,0.),V));float s=dot(N,r);gl_FragColor=vec4(mix(vec3(.03,.008,.01),s<0.?uCream:uPink,smoothstep(.55,.8,abs(s))*.8)*mix(vec3(1.),uKey,.4),1.);
#else
if(!gl_FrontFacing)N=-N;float hl=.5+.5*dot(N,uDir),lit=hl*hl,w=max(fwidth(lit)*1.2,.015);
#ifdef HAIR
float fr=pow(1.-clamp(abs(dot(N,V)),0.,1.),2.);
vec3 c=pow(vC.rgb,vec3(2.2))*(.74+.30*smoothstep(.34-w,.34+w,lit)+.34*smoothstep(.72-w,.72+w,lit));
if(vC.a>.75){float band=smoothstep(.88,.93,dot(N,normalize(uDir+V)));c*=1.+.55*band;c+=vec3(.16,.075,.045)*smoothstep(.45,.75,fr)*(.3+hl);}
else c+=vec3(.08)*smoothstep(.95,.98,dot(N,normalize(uDir+V)));
#else
vec3 c=texture2D(uMap,vU).rgb*(.84+.10*smoothstep(.12-w,.12+w,lit)+.08*smoothstep(.40-w,.40+w,lit));
#ifdef LID
c*=1.-.22*smoothstep(.66,.80,1.-abs(dot(N,V)));
#endif
#endif
#ifndef HAIR
#ifdef LID
c+=mix(uPink,uCream,step(0.,N.x))*.16*smoothstep(.62,.86,1.-abs(dot(N,V)));
#endif
#endif
gl_FragColor=vec4(c*uKey,1.);
#endif
#include <colorspace_fragment>
}`,N=(e,n=t.FrontSide)=>new t.ShaderMaterial({uniforms:l,vertexShader:R,fragmentShader:S,defines:e,side:n,toneMapped:!1}),V=(e,n,r=!0)=>new t.BufferAttribute(o(e,n),4,r),U=(e,n)=>{const r=o(Int16Array,e),p=r.length/4,s=new Float32Array(p*3);for(let i=0;i<p;i++)for(let x=0;x<3;x++)s[i*3+x]=r[i*4+x]/n;return new t.BufferAttribute(s,3)},C=e=>{const n=o(Int8Array,e),r=n.length/4,p=new Float32Array(r*3);for(let s=0;s<r;s++)for(let i=0;i<3;i++)p[s*3+i]=n[s*4+i]/127;return new t.BufferAttribute(p,3)},c=new t.Group,u=new t.BufferGeometry;u.setAttribute("position",U("p",400)),u.setAttribute("normal",C("n")),u.setAttribute("uv",new t.BufferAttribute(o(Uint16Array,"u"),2,!0)),u.setAttribute("lid",V(Int16Array,"l")),u.setIndex(new t.BufferAttribute(o(Uint16Array,"i"),1));const D=new t.Mesh(u,N({LID:1}));D.name="skin",c.add(D),await B();const v=new t.BufferGeometry;v.setAttribute("position",U("bp",4e3)),v.setAttribute("normal",C("bn")),v.setAttribute("uv",new t.BufferAttribute(o(Uint16Array,"bu"),2,!0)),v.setIndex(new t.BufferAttribute(o(Uint16Array,"bi"),1));const F=[-1,1].map(e=>{const n=new t.Mesh(v,N({}));return n.position.set(f.eye[0]*e,f.eye[1],f.eye[2]),n.name="eye",c.add(n),n}),d=new t.BufferGeometry;d.setAttribute("position",U("hp",400)),d.setAttribute("normal",C("hn")),d.setAttribute("tint",V(Uint8Array,"hc")),d.setIndex(new t.BufferAttribute(o(Uint16Array,"hi"),1));const h=new t.Mesh(d,N({HAIR:1},t.DoubleSide));h.name="hair",h.castShadow=!0,c.add(h),c.traverse(e=>{e.frustumCulled=!1}),await B();let b=2.4,a=-1,I=!1,A=0,k=0,m=0,w=0,g=4;return{group:c,neck:f.neck,hair:h,skin:D,light({dir:e,key:n}={}){e&&l.uDir.value.copy(e).normalize(),n&&l.uKey.value.copy(n)},photo(e){I=e,m=w=0},glance(e,n,r=2){m=e,w=n,g=r},update(e){if(b-=e,b<0&&!I&&(a=0,b=2.6+(Math.sin(b*991+A*77)*.5+.5)*3),a>=0){a+=e;const r=a<.07?a/.07:1-(a-.07)/.14;l.uBlink.value=Math.max(0,Math.min(1,r)),a>.21&&(a=-1,l.uBlink.value=0)}g-=e,g<0&&!I&&(g=3,m=m?0:.12,w=w?0:.03);const n=1-Math.exp(-e*12);A+=(m-A)*n,k+=(w-k)*n;for(const r of F)r.rotation.set(-k,A,0)}}}
