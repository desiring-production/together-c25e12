export async function buildHead({THREE:r,rest:g=async()=>{}}){const x=e=>new URL(e,import.meta.url).href,V=new r.TextureLoader,[A,u,N]=await Promise.all([fetch(x("head.bin")).then(e=>e.arrayBuffer()),V.loadAsync(x("face.webp")),V.loadAsync(x("hair.webp"))]);await g(),u.colorSpace=r.SRGBColorSpace,u.flipY=!1,u.anisotropy=4,u.wrapS=r.RepeatWrapping,N.flipY=!1,N.anisotropy=4;const F=new DataView(A).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(A,4,F))),E=4+F,c=(e,t)=>new e(A,E+s[t][0],s[t][1]),f={uMap:{value:u},uHair:{value:N},uDir:{value:new r.Vector3(-.3,.45,.85).normalize()},uKey:{value:new r.Color(1,1,1)},uBlink:{value:0}},H=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform float uBlink;
#ifdef LID
attribute vec4 lid;
#endif
#ifdef TINT
attribute vec4 tint;
#endif
void main(){vec3 p=position;
#ifdef LID
p+=lid.xyz*8.19175*uBlink;
#endif
#ifdef TINT
vC=tint.rgb;
#endif
vU=uv;
vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,L=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform sampler2D uMap,uHair;uniform vec3 uDir,uKey;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
vec3 side=normalize(cross(vec3(0.,1.,0.),V));
#ifdef HAIR
vec4 s=texture2D(uHair,vU);if(s.a<.5)discard;
float hl=.5+.5*dot(N,uDir);float rim=pow(1.-abs(dot(N,V)),2.);
float shine=pow(max(0.,dot(N,normalize(uDir+V+vec3(0.,.5,0.)))),10.);
vec3 c=lin(vC)*(.55+.85*smoothstep(.25,.95,hl))*(.35+.85*s.r);
c+=lin(vC)*shine*.45*s.r+vec3(.20,.10,.045)*rim*smoothstep(-.2,.6,dot(N,uDir)+abs(dot(N,side))*.6)*s.r;
#elif defined(EYE)
vec3 c=lin(vC);
#else
if(!gl_FrontFacing)N=-N;float d=dot(N,uDir),hl=.5+.5*d;
vec3 c=texture2D(uMap,vU).rgb*mix(vec3(.66,.52,.50),vec3(1.04,1.02,1.),smoothstep(.30,.92,hl));
float rim=smoothstep(.62,.86,1.-abs(dot(N,V)));float s=dot(N,side);
c+=rim*mix(vec3(.30,.19,.10),vec3(.28,.10,.12),step(0.,s))*.7;
c+=vec3(.05,.035,.025)*pow(max(0.,dot(N,normalize(uDir+V))),24.);
#endif
gl_FragColor=vec4(c*uKey,1.);
#include <colorspace_fragment>
}`,D=(e,t=r.FrontSide)=>new r.ShaderMaterial({uniforms:f,vertexShader:H,fragmentShader:L,defines:e,side:t,toneMapped:!1}),M=(e,t)=>{const n=c(Int16Array,e),i=n.length/4,l=new Float32Array(i*3);for(let o=0;o<i;o++)for(let b=0;b<3;b++)l[o*3+b]=n[o*4+b]/t;return new r.BufferAttribute(l,3)},B=e=>{const t=c(Int8Array,e),n=t.length/4,i=new Float32Array(n*3);for(let l=0;l<n;l++)for(let o=0;o<3;o++)i[l*3+o]=t[l*4+o]/127;return new r.BufferAttribute(i,3)},R=e=>new r.BufferAttribute(c(Uint8Array,e),4,!0),S=e=>new r.BufferAttribute(c(Uint16Array,e),1),z=e=>{const t=new r.BufferGeometry;for(const[n,i]of Object.entries(e))n==="index"?t.setIndex(i):t.setAttribute(n,i);return t},v=new r.Group,W=(()=>{const e=c(Int16Array,"u"),t=new Float32Array(e.length);for(let n=0;n<e.length;n+=2)t[n]=e[n]/3e4,t[n+1]=e[n+1]/32767;return new r.BufferAttribute(t,2)})(),p=new r.Mesh(z({position:M("p",600),normal:B("n"),uv:W,lid:new r.BufferAttribute(c(Int16Array,"l"),4,!0),index:S("i")}),D({LID:1},r.DoubleSide));p.name="skin",p.castShadow=!0,v.add(p),await g();const G=M("bp",4e3),K=B("bn"),Y=R("bc"),_=S("bi"),k=s.bv,P=[0,1].map(e=>{const t=i=>new r.BufferAttribute(i.array.slice(e*k*i.itemSize,(e+1)*k*i.itemSize),i.itemSize,i.normalized),n=new r.Mesh(z({position:t(G),normal:t(K),tint:t(Y),index:_}),D({EYE:1,TINT:1}));return n.position.fromArray(s.eye[e]),n.name="eye",v.add(n),n}),I=new r.Mesh(z({position:M("hp",600),normal:B("hn"),tint:R("hc"),uv:new r.BufferAttribute(c(Uint16Array,"hu"),2,!0),index:S("hi")}),D({HAIR:1,TINT:1},r.DoubleSide));I.name="hair",v.add(I),v.traverse(e=>{e.frustumCulled=!1}),await g();let w=2.1,a=-1,U=!1,h=0,C=0,d=0,m=0,y=4;return{group:v,neck:s.neck,hair:I,skin:p,meta:s,light({dir:e,key:t}={}){e&&f.uDir.value.copy(e).normalize(),t&&f.uKey.value.copy(t)},photo(e){U=e,d=m=0},glance(e,t,n=2){d=e,m=t,y=n},update(e){if(w-=e,w<0&&!U&&(a=0,w=2.6+(Math.sin(w*991+h*77)*.5+.5)*3),a>=0){a+=e;const n=a<.07?a/.07:1-(a-.07)/.14;f.uBlink.value=Math.max(0,Math.min(1,n)),a>.21&&(a=-1,f.uBlink.value=0)}y-=e,y<0&&!U&&(y=3,d=d?0:.12,m=m?0:.03);const t=1-Math.exp(-e*12);h+=(d-h)*t,C+=(m-C)*t;for(const n of P)n.rotation.set(-C,h,0)}}}
