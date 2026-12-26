export async function buildHead({THREE:t,rest:g=async()=>{}}){const k=e=>new URL(e,import.meta.url).href,[b,d]=await Promise.all([fetch(k("head.bin")).then(e=>e.arrayBuffer()),new t.TextureLoader().loadAsync(k("face.webp"))]);await g(),d.colorSpace=t.SRGBColorSpace,d.flipY=!1,d.anisotropy=4;const z=new DataView(b).getUint32(0,!0),A=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,z))),F=4+z,r=(e,i)=>new e(b,F+A[i][0],A[i][1]),n={uMap:{value:d},uDir:{value:new t.Vector3(-.3,.4,.87).normalize()},uKey:{value:new t.Color(1,1,1)},uBlink:{value:0},uGaze:{value:new t.Vector2}},I=`varying vec3 vN,vW,vE;varying vec2 vU;varying vec3 vC;
#ifdef EYE
attribute vec3 eye;
#endif
#ifdef PAINT
attribute vec3 tint;
#endif
void main(){vec3 p=position;
#ifdef PAINT
vC=tint;
#endif
#ifdef EYE
vE=eye;
#endif
vU=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);
#ifdef HULL
float d=length(w.xyz-cameraPosition);w.xyz+=vN*HULL*clamp(d/170.,.4,1.6);
#endif
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,S=`varying vec3 vN,vW,vE;varying vec2 vU;varying vec3 vC;uniform sampler2D uMap;uniform vec3 uDir,uKey;uniform float uBlink;uniform vec2 uGaze;uniform float uOriginY;
vec3 lin(vec3 c){return pow(c/255.,vec3(2.2));}`,O=S+`
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);if(!gl_FrontFacing)N=-N;
float lit=dot(N,uDir),f=1.-abs(dot(N,V));
#ifdef HULL
gl_FragColor=vec4(lin(vec3(HULLC))*uKey,1.);
#else
#ifdef PAINT
vec3 c=pow(vC,vec3(2.2))*(.80+.22*smoothstep(.15,.30,lit)+.20*smoothstep(.70,.82,lit));
c+=c*smoothstep(.62,.78,f)*.9+vec3(.035,.018,.008)*smoothstep(.72,.86,f);
#ifdef GLOSS
c+=vec3(.55,.45,.35)*smoothstep(.975,.995,dot(N,normalize(uDir+V)));
#else
float band=smoothstep(.80,.97,dot(N,normalize(vec3(-.15,.75,.65))))*smoothstep(8.,17.,vW.y-uOriginY);
c*=1.+.55*band;
#endif
#else
vec3 t=texture2D(uMap,vU).rgb;
vec3 sh=t*vec3(.88,.70,.66);
vec3 c=mix(sh,t,smoothstep(.02,.34,lit));
c=mix(c,t*1.07,smoothstep(.80,.96,lit)*.7);
c+=vec3(.32,.14,.09)*smoothstep(.66,.84,f)*smoothstep(-.1,.5,N.y+.3);
#endif
gl_FragColor=vec4(c*uKey,1.);
#endif
#include <colorspace_fragment>
}`,Y=S+`
float sm(float d){float w=fwidth(d)*.8+1e-4;return 1.-smoothstep(-w,w,d);}
void main(){
float s=vE.z,x=vE.x*s/1.1,y=vE.y/1.1;            /* x grows toward the temple */
float W=1.36,a=clamp(x/W,-1.,1.),k=max(0.,1.-a*a);
float up0=.74*pow(k,.62)+.13*a+.02, lo=-.46*pow(k,.95)+.10*a+.0;
float up=mix(up0,lo+.015,uBlink);
float inX=sm(abs(x)-W);
float inside=inX*sm(y-up)*sm(lo-y);
vec3 col=vec3(0.);float al=0.;
/* lid skin while closing */
float lid=inX*sm(y-up0-.03)*sm(up-y);
col=mix(col,lin(vec3(232.,176.,150.)),lid);al=max(al,lid);
/* white */
vec3 w=mix(lin(vec3(250.,240.,232.)),lin(vec3(205.,172.,165.)),smoothstep(-.34,.02,y-up));
vec2 ic=vec2(-.03*s+uGaze.x*.55,.14+uGaze.y*.45),p=vec2(vE.x/1.1,y)-ic;float r=length(p);
vec3 iris=mix(lin(vec3(146.,88.,48.)),lin(vec3(80.,45.,28.)),smoothstep(.02,-.5,p.y*-1.+.0));
iris=mix(iris,lin(vec3(58.,30.,20.)),smoothstep(.55,.74,r));
iris+=lin(vec3(186.,124.,68.))*.4*smoothstep(.0,-.55,p.y)*(1.-smoothstep(.5,.72,r));
iris=mix(iris,lin(vec3(24.,12.,10.)),sm(r-.36));
iris*=mix(.55,1.,smoothstep(-.02,.42,up-y));
w=mix(w,iris,sm(r-.76));
w=mix(w,vec3(1.),sm(length(p-vec2(-.25,.27))-.19));
w=mix(w,vec3(.85),sm(length(p-vec2(.27,-.24))-.085));
col=mix(col,w,inside);al=max(al,inside);
/* upper lash line with a small wing */
float th=mix(.07,.19,smoothstep(-1.,.8,a));
float lash=sm(abs(x-.02)-W-.02)*sm(abs(y-up-th*.35)-th*.6);
vec2 q=vec2(x-W,y-(mix(.13,-.02,uBlink)+mix(.02,-.45,uBlink)));
float wing=sm(abs(q.y-q.x*.75)-.07*(1.-q.x/.34))*sm(abs(q.x-.14)-.18);
lash=max(lash,wing*(1.-uBlink));
col=mix(col,lin(vec3(48.,24.,20.)),lash);al=max(al,lash);
/* lower lid and crease */
float low=inX*sm(abs(y-lo+.03)-.035)*smoothstep(-.5,.6,a)*.75;
col=mix(col,lin(vec3(150.,88.,74.)),low);al=max(al,low);
float cr=sm(abs(x)-W*.9)*sm(abs(y-up0-.34-.02*k)-.035)*.55;
col=mix(col,lin(vec3(178.,110.,92.)),cr*(1.-al));al=max(al,cr);
if(al<.02)discard;
gl_FragColor=vec4(col*uKey,al);
#include <colorspace_fragment>
}`,c=(e,i={},a=O)=>new t.ShaderMaterial({uniforms:n,vertexShader:I,fragmentShader:a,defines:{...e},toneMapped:!1,...i}),M=(e,i,a=3,N=Int16Array)=>{const v=r(N,e),l=new Float32Array(v.length);for(let x=0;x<v.length;x++)l[x]=v[x]/i;return new t.BufferAttribute(l,a)},B=(e,i)=>{const a=new t.BufferGeometry;return a.setAttribute("position",M(e,400)),a.setIndex(new t.BufferAttribute(r(Uint16Array,i),1)),a},o=new t.Group;n.uOriginY={value:0};const p=B("p","i");p.setAttribute("normal",M("n",127,3,Int8Array)),p.setAttribute("uv",new t.BufferAttribute(r(Uint16Array,"u"),2,!0));const L=new t.Mesh(p,c({}));L.name="skin",o.add(L),o.add(new t.Mesh(p,c({HULL:".09",HULLC:"130.,62.,52."},{side:t.BackSide})));const W=B("ep","ei");W.setAttribute("eye",new t.BufferAttribute(r(Float32Array,"eu"),3));const C=new t.Mesh(W,c({EYE:1},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2},Y));C.name="eyes",o.add(C),await g();const G=(e,i)=>{const a=B(e+"p",e+"i");return a.setAttribute("normal",M(e+"n",127,3,Int8Array)),a.setAttribute("tint",new t.BufferAttribute(r(Uint8Array,e+"c"),3,!0)),[a,new t.Mesh(a,c({PAINT:1,...i},{side:t.DoubleSide}))]},[D,f]=G("h",{});f.name="hair",f.castShadow=!0,o.add(f);const H=D.clone();H.setIndex(new t.BufferAttribute(D.index.array.slice(0,A.mass[1]),1)),o.add(new t.Mesh(H,c({HULL:".10",HULLC:"34.,17.,14."},{side:t.BackSide})));const[,P]=G("g",{GLOSS:1});P.name="glasses",o.add(P);const V=new t.MeshBasicMaterial({color:"#ffffff",transparent:!0,opacity:.16,depthWrite:!1,toneMapped:!1});for(const e of[-1,1])for(const[i,a,N,v]of[[-.9,.75,.32,2.3],[-.35,.9,.13,1.6]]){const l=new t.Mesh(new t.PlaneGeometry(N,v),V);l.position.set(e*3.42+i-.5,12.9+a-.5,12.45),l.rotation.z=-.75,o.add(l)}o.traverse(e=>{e.frustumCulled=!1}),await g();const _=new t.Vector3;f.onBeforeRender=()=>{n.uOriginY.value=o.getWorldPosition(_).y};let h=2.4,s=-1,E=!1,w=0,U=0,m=0,u=0,y=4;return{group:o,hair:f,skin:L,light({dir:e,key:i}={}){e&&n.uDir.value.copy(e).normalize(),i&&n.uKey.value.copy(i)},photo(e){E=e,m=u=0},glance(e,i,a=2){m=e,u=i,y=a},blink(e){n.uBlink.value=e},update(e){if(h-=e,h<0&&!E&&(s=0,h=2.6+(Math.sin(h*991+w*77)*.5+.5)*3),s>=0){s+=e;const a=s<.07?s/.07:1-(s-.07)/.14;n.uBlink.value=Math.max(0,Math.min(1,a)),s>.21&&(s=-1,n.uBlink.value=0)}y-=e,y<0&&!E&&(y=3,m=m?0:.12,u=u?0:.03);const i=1-Math.exp(-e*12);w+=(m-w)*i,U+=(u-U)*i,n.uGaze.value.set(Math.max(-1,Math.min(1,w*2)),Math.max(-1,Math.min(1,U*2)))}}}
