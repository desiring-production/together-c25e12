export async function buildHead({THREE:i,rest:D=async()=>{}}){const z=e=>new URL(e,import.meta.url).href,[I,d]=await Promise.all([fetch(z("head.bin")).then(e=>e.arrayBuffer()),new i.TextureLoader().loadAsync(z("face.webp"))]);await D(),d.colorSpace=i.NoColorSpace,d.flipY=!1,d.anisotropy=4;const S=new DataView(I).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(I,4,S))),C=4+S,s=(e,t)=>new e(I,C+a[t][0],a[t][1]),l={uMap:{value:d},uDir:{value:new i.Vector3(-.22,.45,.86).normalize()},uKey:{value:new i.Color(1,1,1)},uBlink:{value:0}},K=`varying vec3 vN,vW,vC,vP;varying vec2 vU;uniform float uBlink;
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
#endif
vU=uv;vP=position;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,L=`varying vec3 vN,vW,vC,vP;varying vec2 vU;uniform sampler2D uMap;uniform vec3 uDir,uKey;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);if(dot(N,V)<-.15)N=-N;
float hl=.5+.5*dot(N,uDir),lit=hl*hl,fr=1.-abs(dot(N,V)),rimK=0.;vec3 c;
#if defined(LASH)
c=vec3(.09,.05,.05);
#elif defined(HAIR)
c=vC*(.80+.28*smoothstep(.36,.46,lit)+.30*smoothstep(.70,.82,lit));
float q=(vP.x+1.6)*(1.-.012*abs(vP.x))+sin(vP.y*.45+vP.z*.3)*.5,st=sin(q*7.)*.6+sin(q*17.+vP.z*.6)*.4;c*=1.+.2*st*(1.-smoothstep(1.,3.,fwidth(q)*8.));c+=vec3(.07,.055,.06)*smoothstep(.45,1.,st)*exp(-pow((vP.y-21.5+.35*sin(vP.x*1.7))/1.5,2.));rimK=.55;
#else
c=texture2D(uMap,vU).rgb;
#ifdef EYE
c*=1.-.34*smoothstep(.15,.75,vP.y);
#else
float sh=smoothstep(.22,.34,lit)*.55+smoothstep(.02,.6,lit)*.45;
c*=mix(vec3(.74,.62,.60),vec3(1.04,1.03,1.02),sh);c+=smoothstep(.80,.96,lit)*vec3(.05,.035,.02);rimK=.7;
#endif
#endif
float side=dot(N,normalize(cross(vec3(0.,1.,0.),V)));
float rim=smoothstep(.62,.82,fr)*smoothstep(.2,.6,abs(side))*rimK;vec3 rc=side<0.?vec3(1.,.82,.58):vec3(1.,.62,.68);
#ifdef HAIR
rc*=.62;
#endif
c=mix(c,rc,rim*.6);
gl_FragColor=vec4(clamp(c,0.,1.)*pow(uKey,vec3(1./2.2)),1.);}`,p=(e,t=i.FrontSide)=>new i.ShaderMaterial({uniforms:l,vertexShader:K,fragmentShader:L,defines:e,side:t,toneMapped:!1}),h=(e,t,o=3)=>{const r=s(Int16Array,e),c=r.length/4,f=new Float32Array(c*o);for(let M=0;M<c;M++)for(let B=0;B<o;B++)f[M*o+B]=r[M*4+B]/t;return new i.BufferAttribute(f,o)},P=e=>{const t=s(Int8Array,e),o=t.length/4,r=new Float32Array(o*3);for(let c=0;c<o;c++)for(let f=0;f<3;f++)r[c*3+f]=t[c*4+f]/127;return new i.BufferAttribute(r,3)},w=(e,t)=>{const o=new i.BufferGeometry;for(const r in e)o.setAttribute(r,e[r]);return o.setIndex(new i.BufferAttribute(s(Uint16Array,t),1)),o},U=e=>new i.BufferAttribute(s(Uint16Array,e),2,!0),u=new i.Group,y=new i.Mesh(w({position:h("p",400),normal:P("n"),uv:U("u")},"i"),p({LID:1}));y.name="skin",y.geometry.setAttribute("lid",new i.BufferAttribute(s(Int16Array,"l"),4,!0)),u.add(y),await D();const E=w({position:h("bp",4e3),normal:P("bn"),uv:U("bu")},"bi"),H=[-1,1].map(e=>{const t=new i.Mesh(E,p({EYE:1}));return t.position.set(a.eye[0]*e,a.eye[1],a.eye[2]),t.name="eye",u.add(t),t}),A=new i.Mesh(w({position:h("hp",400),normal:P("hn"),tint:new i.BufferAttribute(s(Uint8Array,"hc"),4,!0)},"hi"),p({HAIR:1},i.DoubleSide));A.name="hair",A.castShadow=!0,u.add(A);const R=new i.Mesh(w({position:h("ap",400),lid:new i.BufferAttribute(s(Int16Array,"al"),4,!0)},"ai"),p({LID:1,LASH:1},i.DoubleSide));R.name="lash",u.add(R),u.traverse(e=>{e.frustumCulled=!1}),await D();let b=2.4,n=-1,N=!1,x=0,k=0,v=0,m=0,g=4;return{group:u,neck:a.neck,hair:A,skin:y,light({dir:e,key:t}={}){e&&l.uDir.value.copy(e).normalize(),t&&l.uKey.value.copy(t)},photo(e){N=e,v=m=0},glance(e,t,o=2){v=e,m=t,g=o},update(e){if(b-=e,b<0&&!N&&(n=0,b=2.6+(Math.sin(b*991+x*77)*.5+.5)*3),n>=0){n+=e;const o=n<.07?n/.07:1-(n-.07)/.14;l.uBlink.value=Math.max(0,Math.min(1,o)),n>.21&&(n=-1,l.uBlink.value=0)}for(const o of H)o.scale.z=1-.3*l.uBlink.value,o.position.z=a.eye[2]-.3*l.uBlink.value;g-=e,g<0&&!N&&(g=3,v=v?0:.12,m=m?0:.03);const t=1-Math.exp(-e*12);x+=(v-x)*t,k+=(m-k)*t;for(const o of H)o.rotation.set(-k,x,0)}}}
