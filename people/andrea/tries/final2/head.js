export async function buildHead({THREE:i,rest:y=async()=>{}}){const N=e=>new URL(e,import.meta.url).href,[g,l]=await Promise.all([fetch(N("head.bin")).then(e=>e.arrayBuffer()),new i.TextureLoader().loadAsync(N("paint.webp"))]);await y(),l.colorSpace=i.SRGBColorSpace,l.flipY=!1,l.anisotropy=4,l.wrapS=i.RepeatWrapping;const S=new DataView(g).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(g,4,S))),F=4+S,d=(e,t)=>new e(g,F+r[t][0],r[t][1]),s={uMap:{value:l},uDir:{value:new i.Vector3(-.3,.45,.85).normalize()},uKey:{value:new i.Color(1,1,1)},uBlink:{value:0}},H=`varying vec3 vN,vW;varying vec2 vU;uniform float uBlink;
#ifdef LID
attribute vec4 lid;
#endif
void main(){vec3 p=position;
#ifdef LID
p+=lid.xyz*8.19175*uBlink;
#endif
vU=uv*vec2(2.,1.);vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,z=`varying vec3 vN,vW;varying vec2 vU;uniform sampler2D uMap;uniform vec3 uDir,uKey;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
#ifdef HAIR
if(!gl_FrontFacing)N=-N;
#endif
float hl=.5+.5*dot(N,uDir),lit=hl*hl;vec3 c=texture2D(uMap,vU).rgb;
#ifdef EYE
float light=1.;
#else
#ifdef HAIR
float light=.85+.22*smoothstep(.45,.65,lit)+.22*smoothstep(.8,.95,lit);
#else
float light=.87+.08*smoothstep(.10,.50,lit)+.08*smoothstep(.40,.75,lit);
#endif
#endif
c=pow(pow(c,vec3(1./2.2))*light,vec3(2.2));
#ifndef EYE
vec3 right=normalize(cross(vec3(0.,1.,0.),V));float s=dot(N,right),up=N.y;
float rim=smoothstep(.62,.93,abs(s))*smoothstep(-.3,.3,up+.1);
#ifdef HAIR
rim*=.05;
#else
rim*=.17;
#endif
c=mix(c,s<0.?vec3(1.,.69,.39):vec3(1.,.35,.39),rim);
#endif
gl_FragColor=vec4(c*uKey,1.);
#include <colorspace_fragment>
}`,A=(e,t=i.FrontSide)=>new i.ShaderMaterial({uniforms:s,vertexShader:H,fragmentShader:z,defines:e,side:t,toneMapped:!1}),k=(e,t,n,a)=>{const v=d(e,t),U=v.length/4,E=new Float32Array(U*a);for(let h=0;h<U;h++)for(let w=0;w<a;w++)E[h*a+w]=v[h*4+w]/n;return new i.BufferAttribute(E,a)},b=(e,t=0,n)=>{const a=new i.BufferGeometry;a.setAttribute("position",k(Int16Array,e+"p",400,3)),a.setAttribute("normal",k(Int8Array,e+"n",127,3)),a.setAttribute("uv",new i.BufferAttribute(d(Uint16Array,e+"u"),2,!0));const v=d(Uint16Array,e+"i");return a.setIndex(new i.BufferAttribute(v.subarray(t,n===void 0?v.length:t+n),1)),a},c=new i.Group,R=b("",0,r.skin);R.setAttribute("lid",new i.BufferAttribute(d(Int16Array,"l"),4,!0));const x=new i.Mesh(R,A({LID:1}));x.name="skin",c.add(x),await y();const L=b("b"),V=[-1,1].map(e=>{const t=new i.Mesh(L,A({EYE:1}));return t.position.set(r.eye[0]*e,r.eye[1],r.eye[2]),t.name="eye",c.add(t),t}),m=new i.Mesh(b("",r.skin),A({HAIR:1},i.DoubleSide));m.name="hair",m.castShadow=!0,c.add(m),c.traverse(e=>{e.frustumCulled=!1}),await y();let M=2.4,o=-1,B=!1,D=0,I=0,u=0,f=0,p=4;return{group:c,neck:[0,140.1,-.1],hair:m,skin:x,light({dir:e,key:t}={}){e&&s.uDir.value.copy(e).normalize(),t&&s.uKey.value.copy(t)},photo(e){B=e,u=f=0},glance(e,t,n=2){u=e,f=t,p=n},update(e){if(M-=e,M<0&&!B&&(o=0,M=2.6+Math.random()*3),o>=0){o+=e;const n=o<.07?o/.07:1-(o-.07)/.14;s.uBlink.value=Math.max(0,Math.min(1,n)),o>.21&&(o=-1,s.uBlink.value=0)}p-=e,p<0&&!B&&(p=3,u=u?0:.12,f=f?0:.03);const t=1-Math.exp(-e*12);D+=(u-D)*t,I+=(f-I)*t;for(const n of V)n.rotation.set(-I,D,0)}}}
