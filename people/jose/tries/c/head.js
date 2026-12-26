export async function buildHead({THREE:i,rest:M=async()=>{}}){const A=e=>new URL(e,import.meta.url).href,[p,c]=await Promise.all([fetch(A("head.bin")).then(e=>e.arrayBuffer()),new i.TextureLoader().loadAsync(A("face.webp"))]);await M(),c.colorSpace=i.NoColorSpace,c.flipY=!1,c.anisotropy=4,c.wrapS=i.RepeatWrapping;const B=new DataView(p).getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(p,4,B))),b=4+B,r=(e,t)=>new e(p.slice(b+l[t][0],b+l[t][0]+l[t][1]*e.BYTES_PER_ELEMENT)),a={uMap:{value:c},uDir:{value:new i.Vector3(-.35,.45,.82).normalize()},uKey:{value:new i.Color(1,1,1)},uBlink:{value:0}},E=`varying vec3 vN,vW,vC,vL;varying vec2 vU;varying float vLid,vDrop;uniform float uBlink;
#ifdef SKIN
attribute vec3 lid;
#endif
#ifdef HAIR
attribute vec3 tint;
#endif
void main(){vec3 p=position;vL=position;
#ifdef SKIN
p+=lid*8.19175*uBlink;vU=vec2(uv.x*2.,uv.y);vLid=smoothstep(.01,.04,length(lid));vDrop=max(-lid.y*8.19175,0.);
#endif
#ifdef HAIR
vC=tint;
#endif
vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,k=`varying vec3 vN,vW,vC,vL;varying vec2 vU;varying float vLid,vDrop;uniform sampler2D uMap;uniform vec3 uDir,uKey;uniform float uBlink;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
#ifdef DOUBLE
if(!gl_FrontFacing&&dot(N,V)<0.)N=-N;
#endif
float nl=dot(N,uDir),d=smoothstep(-.45,.85,nl),f=1.-clamp(dot(N,V),0.,1.);
vec3 side=normalize(cross(vec3(0.,1.,0.),V));float s=dot(N,side);
#ifdef SKIN
if(vL.y<-1.3)discard;
vec3 c=texture2D(uMap,vU).rgb;
c=mix(c,vec3(.78,.55,.44),vLid*uBlink);
c=mix(c,vec3(.24,.14,.12),smoothstep(.78,.92,vDrop)*smoothstep(.7,1.,uBlink)*.75);
vec3 col=c*mix(vec3(.68,.49,.46),vec3(1.04,1.015,.99),d);
col+=vec3(.12,.04,.02)*smoothstep(.0,.45,d)*(1.-smoothstep(.45,.85,d));
float sp=pow(max(dot(N,normalize(uDir+V)),0.),18.);float lipz=(1.-smoothstep(2.3,3.,abs(vL.x)))*(1.-smoothstep(.7,1.2,abs(vL.y-4.7)))*step(10.,vL.z);
col+=vec3(.09,.07,.05)*(1.-lipz)*sp*smoothstep(.25,.6,c.r);
float dark=smoothstep(.2,.55,c.r);
col+=(s>0.?vec3(1.,.66,.42):vec3(1.,.56,.56))*pow(f,3.)*(s>0.?.62:.34)*(.3+.7*dark)*(1.-lipz);
#endif
#ifdef HAIR
vec3 col=vC*mix(.72,1.18,d);
vec3 H=normalize(uDir+V);float sp=pow(max(dot(N,H),0.),14.);col+=vec3(.24,.15,.09)*sp*(.25+vC.r*2.5);
col+=(s>0.?vec3(.8,.46,.26):vec3(.55,.3,.34))*pow(f,3.)*.55;
#endif
#ifdef EYE
vec3 q=normalize(vL);float r=length(q.xy)/.415;
vec3 col=mix(vec3(.95,.9,.87),vec3(.74,.62,.6),smoothstep(.55,.95,length(q.xy)));
if(q.z>0.&&r<1.){vec3 iris=mix(vec3(.5,.25,.11),vec3(.22,.1,.055),smoothstep(-.6,.5,q.y/.415));iris=mix(iris,vec3(.09,.04,.03),smoothstep(.7,.98,r));iris=mix(vec3(.04,.02,.02),iris,smoothstep(.4,.52,r));col=mix(iris,col,smoothstep(.93,1.,r));}
col*=mix(1.,.62,smoothstep(.02,.32,q.y));
col+=vec3(1.)*(1.-smoothstep(.055,.08,distance(q.xy,vec2(-.13,.14))))+vec3(.55,.45,.4)*(1.-smoothstep(.025,.045,distance(q.xy,vec2(.12,-.11))));
#endif
gl_FragColor=vec4(col*mix(vec3(1.),uKey,.4),1.);}`,h=(e,t=i.FrontSide)=>new i.ShaderMaterial({uniforms:a,vertexShader:E,fragmentShader:k,defines:e,side:t}),N=(e,t)=>{const o=new i.BufferGeometry;for(const n in e)o.setAttribute(n,e[n]);return t&&o.setIndex(new i.BufferAttribute(t,1)),o.computeBoundingSphere(),o},y=(e,t,o=3)=>new i.BufferAttribute(t===1?e:Float32Array.from(e,n=>n/t),o),x=new i.Group,D=new i.Mesh(N({position:y(r(Int16Array,"p"),400),normal:new i.BufferAttribute(r(Int8Array,"n"),3,!0),uv:new i.BufferAttribute(r(Uint16Array,"u"),2,!0),lid:y(r(Int16Array,"l"),4e3*8.19175)},r(Uint16Array,"i")),h({SKIN:1},i.DoubleSide));await M();const S=new i.Mesh(N({position:y(r(Int16Array,"hp"),400),normal:new i.BufferAttribute(r(Int8Array,"hn"),3,!0),tint:new i.BufferAttribute(r(Uint8Array,"hc"),3,!0)},r(Uint16Array,"hi")),h({HAIR:1},i.DoubleSide));x.add(D,S);const U=h({EYE:1}),R=l.eyes.map(([e,t,o,n])=>{const d=new i.SphereGeometry(n,24,18),g=new i.Mesh(d,U);return g.position.set(e,t,o),x.add(g),g});D.frustumCulled=S.frustumCulled=!1;let L=!1,z=1.5,s=-1,v=0,f=0,u=0,m=0,I=3;const w=()=>R.forEach((e,t)=>e.rotation.set(-f,v+(t?-.015:.015),0));return w(),{group:x,update(e,t){if(L)return;s<0&&t>z&&(s=t);let o=0;if(s>=0){const d=(t-s)/.18;d>=1?(s=-1,z=t+2+Math.random()*3.5):o=Math.sin(Math.PI*Math.max(d,0))}a.uBlink.value=o,t>I&&(I=t+1.5+Math.random()*2.5,u=(Math.random()-.5)*.16,m=(Math.random()-.5)*.07);const n=Math.min(1,e*12);v+=(u-v)*n,f+=(m-f)*n,w()},photo(e){L=e,e&&(a.uBlink.value=0,v=f=u=m=0,w())},glance(e,t){u=Math.max(-.25,Math.min(.25,e)),m=Math.max(-.12,Math.min(.12,t))},light({dir:e,key:t}={}){e&&a.uDir.value.copy(e).normalize(),t&&a.uKey.value.copy(t)},blink(e){a.uBlink.value=e}}}
