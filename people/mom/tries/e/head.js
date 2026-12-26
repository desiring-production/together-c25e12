export async function buildHead({THREE:e,rest:m=async()=>{}}){const z=t=>new URL(t,import.meta.url).href,[b,f]=await Promise.all([fetch(z("head.bin")).then(t=>t.arrayBuffer()),new e.TextureLoader().loadAsync(z("head.webp"))]);await m(),f.colorSpace=e.NoColorSpace,f.flipY=!1,f.anisotropy=4;const N=new DataView(b).getUint32(0,!0),M=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,N))),F=4+N,s=(t,o)=>new t(b,F+M[o][0],M[o][1]),i={uMap:{value:f},uDir:{value:new e.Vector3(-.3,.45,.85).normalize()},uKey:{value:new e.Color(1,1,1)},uBlink:{value:0},uGaze:{value:new e.Vector2}},S=`varying vec3 vN,vW,vA;varying vec2 vU;varying float vH;
#ifdef HAIR
attribute vec3 q;
#endif
#ifdef EYE
attribute vec3 q;
#endif
void main(){
#if defined(HAIR)||defined(EYE)
vA=q;
#endif
vH=position.y;vU=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,U=`varying vec3 vN,vW,vA;varying vec2 vU;varying float vH;uniform sampler2D uMap;uniform vec3 uDir,uKey;uniform float uBlink;uniform vec2 uGaze;
vec3 rgb(float r,float g,float b){return vec3(r,g,b)/255.;}
float h1(float n){return fract(sin(n*91.7)*4375.5);}
float nz(float x){float i=floor(x),f=fract(x);return mix(h1(i),h1(i+1.),f*f*(3.-2.*f));}
`,V=`void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float l=dot(N,uDir);
vec3 c=texture2D(uMap,vU).rgb;
c*=mix(vec3(.80,.66,.66),vec3(1.),smoothstep(.02,.62,l));
c*=1.+.05*smoothstep(.86,.95,l);
float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);c=mix(c,rgb(255.,206.,176.),smoothstep(.35,.75,rim)*.55);
gl_FragColor=vec4(c*uKey,1.);}`,I=`void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);if(!gl_FrontFacing)N=-N;
float s=vA.x,t=vA.y;float st=nz(s*2.3)*.6+nz(s*7.1+3.)*.4;if(vA.z<.05&&nz(s*9.)*.7+nz(s*23.)*.3>vA.z/.05*.6+.3)discard;float grow=clamp(t*2.4-.15+(st-.5)*.5,0.,1.)*(1.-.62*smoothstep(15.,22.5,vH+(st-.5)*3.));
vec3 c=mix(rgb(26.,14.,16.),rgb(66.,21.,28.),grow);
c=mix(c,rgb(100.,30.,36.),smoothstep(.5,.85,st)*grow);c*=.82+.36*nz(s*3.7+9.);
float l=dot(N,uDir);c*=.70+.42*smoothstep(-.1,.75,l);
vec3 H=normalize(uDir+V);float sh=pow(clamp(dot(N,H),0.,1.),14.);c+=rgb(96.,38.,34.)*smoothstep(.25,.9,sh+(st-.5)*.55)*(.35+.65*grow);
float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);c=mix(c,rgb(190.,88.,78.),smoothstep(.45,.9,rim)*.55);
c+=rgb(70.,44.,42.)*smoothstep(.45,.9,N.y)*smoothstep(.35,.9,N.z+.35)*smoothstep(.5,.8,nz(s*4.3+2.))*smoothstep(17.,21.,vH);
gl_FragColor=vec4(c*uKey,1.);}`,R=`void main(){float u=vA.x,y=vA.y,s=vA.z;float au=clamp(1.-u*u,0.,1.);
float hi=.12*u+.68*pow(au,.72)*(1.-.06*u),lo=.12*u-.46*pow(au,.85);
float top=mix(hi,lo+.03,uBlink);
vec2 p=vec2(u*1.5*s,y);float aa=fwidth(y)*1.1+.004;
float open=smoothstep(lo-aa,lo+aa,y)*(1.-smoothstep(top-aa,top+aa,y))*step(abs(u),1.);
vec3 white=mix(rgb(247.,236.,230.),rgb(196.,162.,158.),smoothstep(top-.42,top,y)+.5*smoothstep(.55,1.,abs(u)));
vec2 ic=vec2(uGaze.x*.9,.1+uGaze.y*.7);vec2 d=p-ic;float r=length(d);
vec3 iris=mix(rgb(88.,44.,26.),rgb(40.,19.,13.),smoothstep(.25,.66,r));iris=mix(iris,rgb(140.,76.,40.),exp(-pow((r-.4)/.14,2.))*smoothstep(0.,-.4,d.y)*.8);
iris=mix(iris,rgb(18.,8.,8.),1.-smoothstep(.27,.31,r));iris*=1.-.45*smoothstep(top-.45,top,y);
vec3 c=mix(white,iris,1.-smoothstep(.62-aa,.62+aa,r));
c=mix(c,vec3(1.),1.-smoothstep(.13,.16,length(d-vec2(-.24,.24))));c=mix(c,vec3(1.),(1.-smoothstep(.05,.075,length(d-vec2(.26,-.2))))*.85);
float a=open;
float lash=.085+.085*smoothstep(-.6,.9,u);
float lu=(1.-smoothstep(lash-aa,lash+aa,abs(y-(top+lash*.45))))*(1.-smoothstep(.98,1.08,abs(u)));
float flick=(1.-smoothstep(.05,.09,abs(y-(.1+(u-.9)*1.1))))*step(.9,u)*(1.-step(1.06,u))*(1.-uBlink);
float ll=(1.-smoothstep(.022,.022+aa,abs(y-lo)))*smoothstep(-.2,.8,u)*step(abs(u),1.)*(1.-uBlink*.7);
vec3 lidc=rgb(208.,140.,110.);float lidA=step(abs(u),1.)*smoothstep(top-aa,top+aa,y)*(1.-smoothstep(hi-.02,hi+.1,y))*step(.02,uBlink);
vec3 col=mix(lidc,c,a);float al=max(a,lidA);
col=mix(col,rgb(140.,78.,62.),ll*.8);al=max(al,ll*.8);
col=mix(col,rgb(44.,20.,18.),max(lu,flick));al=max(al,max(lu,flick));
if(al<.01)discard;gl_FragColor=vec4(col*uKey,al);}`,G=`void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);vec3 R=reflect(-V,N);float k=.5+.5*R.y;
vec3 c=mix(rgb(120.,72.,22.),rgb(235.,178.,72.),smoothstep(.25,.7,k));c=mix(c,rgb(255.,240.,190.),smoothstep(.72,.95,dot(R,uDir)));gl_FragColor=vec4(c*uKey,1.);}`,v=(t,o={},r={})=>new e.ShaderMaterial({uniforms:i,vertexShader:S,fragmentShader:U+t,defines:o,toneMapped:!1,...r}),p=t=>{const o=new e.BufferGeometry,r=s(Int16Array,t+"p"),q=s(Int8Array,t+"n");return o.setAttribute("position",new e.BufferAttribute(Float32Array.from(r,A=>A/500),3)),o.setAttribute("normal",new e.BufferAttribute(Float32Array.from(q,A=>A/127),3)),o.setIndex(new e.BufferAttribute(s(Uint16Array,t+"i"),1)),o},l=new e.Group,B=p("s");B.setAttribute("uv",new e.BufferAttribute(s(Uint16Array,"su"),2,!0));const w=new e.Mesh(B,v(V));w.name="skin",l.add(w),await m();const D=p("h"),K=s(Int16Array,"hq");D.setAttribute("q",new e.BufferAttribute(Float32Array.from(K,(t,o)=>t/(o%3?3e4:200)),3));const h=new e.Mesh(D,v(I,{HAIR:1},{side:e.DoubleSide}));h.name="hair",h.castShadow=!0,l.add(h),await m();const k=p("e");k.setAttribute("q",new e.BufferAttribute(Float32Array.from(s(Int16Array,"eu"),t=>t/1e3),3));const H=new e.Mesh(k,v(R,{EYE:1},{side:e.DoubleSide,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));H.name="eyes",l.add(H);const E=new e.Mesh(p("g"),v(G,{},{side:e.DoubleSide}));E.name="hoops",l.add(E),l.traverse(t=>{t.frustumCulled=!1}),await m();let d=2.4,a=-1,x=!1,n=0,g=0,c=0,u=0,y=4;return{group:l,neck:[0,50.444,-.1341],hair:h,skin:w,light({dir:t,key:o}={}){t&&i.uDir.value.copy(t).normalize(),o&&i.uKey.value.copy(o)},photo(t){x=t,c=u=0,t&&(n=g=0,i.uGaze.value.set(0,0),i.uBlink.value=0,a=-1)},glance(t,o,r=2){c=t,u=o,y=r},update(t){if(d-=t,d<0&&!x&&(a=0,d=2.6+(Math.sin(d*991+n*77)*.5+.5)*3),a>=0){a+=t;const r=a<.07?a/.07:1-(a-.07)/.14;i.uBlink.value=Math.max(0,Math.min(1,r)),a>.21&&(a=-1,i.uBlink.value=0)}y-=t,y<0&&!x&&(y=3,c=c?0:.12,u=u?0:.03);const o=1-Math.exp(-t*12);n+=(c-n)*o,g+=(u-g)*o,i.uGaze.value.set(n*1.4,g*1.4)}}}
