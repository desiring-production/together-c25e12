export async function buildHead({THREE:t,rest:p=async()=>{}}){const x=e=>new URL(e,import.meta.url).href,[w,s]=await Promise.all([fetch(x("head.bin")).then(e=>{if(!e.ok)throw new Error("head "+e.status);return e.arrayBuffer()}),new t.TextureLoader().loadAsync(x("face.webp"))]);await p(),s.colorSpace=t.NoColorSpace,s.flipY=!1,s.anisotropy=4;const M=new DataView(w).getUint32(0,!0),I=JSON.parse(new TextDecoder().decode(new Uint8Array(w,4,M))),U=4+M,u=(e,i)=>new e(w,U+i[0],i[1]),o={uMap:{value:s},uDir:{value:new t.Vector3(-.35,.45,.82).normalize()},uKey:{value:new t.Color(.9,.905,.95)},uBlink:{value:0}},C=`varying vec3 vN,vW,vC;varying vec2 vU;uniform float uBlink;
#ifdef LID
attribute vec3 lid;
#endif
#ifdef TINT
attribute vec3 tint;
#endif
void main(){vec3 p=position;
#ifdef LID
p+=lid*uBlink;
#endif
#ifdef TINT
vC=tint;
#else
vU=uv;
#endif
vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,z=`varying vec3 vN,vW,vC;varying vec2 vU;uniform sampler2D uMap;uniform vec3 uDir,uKey;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);if(!gl_FrontFacing)N=-N;
float hl=clamp(dot(N,uDir)*.5+.5,0.,1.),lit=smoothstep(.30,.92,hl),rim=pow(1.-clamp(dot(N,V),0.,1.),2.6)*clamp(N.y*.4+.75,0.,1.);
#ifdef TINT
vec3 c=vC;
#else
vec3 c=texture2D(uMap,vU).rgb;
#endif
#if KIND == 0
c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.86);c*=mix(vec3(.68,.575,.57),vec3(1.05,1.035,1.01),lit);c+=rim*vec3(.14,.11,.095);
#elif KIND == 1
float s=pow(clamp(dot(N,normalize(uDir+V)),0.,1.),14.);c=c*(.75+.55*lit)+s*vec3(.12,.085,.055)+rim*vec3(.105,.07,.045);
#else
c*=.93+.1*lit;
#endif
gl_FragColor=vec4(c*uKey,1.);}`,v=(e,i={},r=t.FrontSide)=>new t.ShaderMaterial({uniforms:o,vertexShader:C,fragmentShader:z,defines:{KIND:e,...i},side:r,toneMapped:!1}),m=(e,i)=>{const r=I.parts[e],a=new t.BufferGeometry,l=(L,V)=>new t.BufferAttribute(Float32Array.from(u(Int16Array,r[L]),E=>E/V),3);a.setAttribute("position",l("p",500)),a.setAttribute("normal",new t.BufferAttribute(u(Int8Array,r.n),3,!0)),r.u&&a.setAttribute("uv",new t.BufferAttribute(u(Uint16Array,r.u),2,!0)),r.c&&a.setAttribute("tint",new t.BufferAttribute(u(Uint8Array,r.c),3,!0)),r.l&&a.setAttribute("lid",l("l",500)),a.setIndex(new t.BufferAttribute(u(Uint16Array,r.i),1));const D=new t.Mesh(a,i);return D.name=e,D.frustumCulled=!1,D},B=new t.Group,y=m("skin",v(0,{LID:1},t.DoubleSide));B.add(y),await p();const h=m("hair",v(1,{TINT:1},t.DoubleSide));h.castShadow=!0;const F=m("lash",v(2,{TINT:1,LID:1},t.DoubleSide)),S=v(2,{TINT:1},t.DoubleSide),K=m("eye",S).geometry,k=I.eyes.map(e=>{const i=new t.Mesh(K,S);return i.name="eye",i.position.fromArray(e),i.frustumCulled=!1,i});y.add(h,F,...k),await p();let b=2.4,n=-1,A=!1,N=0,g=0,c=0,f=0,d=4;return{group:B,skin:y,hair:h,uniforms:o,light({dir:e,key:i}={}){e&&o.uDir.value.copy(e).normalize(),i&&o.uKey.value.copy(i)},photo(e){A=e,e&&(c=f=0,n=-1,o.uBlink.value=0)},glance(e,i,r=2){c=e,f=i,d=r},update(e,i,r=k){if(e=Math.min(e||0,.1),b-=e,b<0&&!A&&(n=0,b=2.4+Math.random()*3.2),n>=0){n+=e;const l=n<.07?n/.07:1-(n-.07)/.14;o.uBlink.value=Math.max(0,Math.min(1,l)),n>.21&&(n=-1,o.uBlink.value=0)}d-=e,d<0&&!A&&(d=3,c=c?0:.1,f=f?0:.02);const a=1-Math.exp(-e*12);N+=(c-N)*a,g+=(f-g)*a;for(const l of r)l.rotation.set(-g,N,0)}}}
