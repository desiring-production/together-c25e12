export async function buildHead({THREE:r,rest:U=async()=>{}}){const B=e=>new URL(e,import.meta.url).href,S=new r.TextureLoader,[M,y,H]=await Promise.all([fetch(B("head.bin")).then(e=>e.arrayBuffer()),S.loadAsync(B("face.webp")),S.loadAsync(B("hair.webp"))]);await U(),H.flipY=!1,H.anisotropy=8,y.colorSpace=r.SRGBColorSpace,y.flipY=!1,y.anisotropy=4;const V=new DataView(M).getUint32(0,!0),c=JSON.parse(new TextDecoder().decode(new Uint8Array(M,4,V))),R=4+V,n=(e,t)=>new e(M,R+c[t][0],c[t][1]),v={uMap:{value:y},uHair:{value:H},uDir:{value:new r.Vector3(-.45,.55,.7).normalize()},uKey:{value:new r.Color(1,1,1)},uBlink:{value:0}},E=`varying vec3 vN,vW,vT;varying vec2 vU;varying vec4 vC;uniform float uBlink;
#ifdef LID
attribute vec4 lid;
#endif
#ifdef HAIR
attribute vec4 tint;attribute vec3 tang;attribute vec2 hu;
#endif
void main(){vec3 p=position;
#ifdef LID
p+=lid.xyz*8.19175*uBlink;
#endif
#ifdef HAIR
vC=tint;vU=hu*(65535./16000.)-1.;vT=normalize(mat3(modelMatrix)*tang);
#else
vU=uv;
#endif
vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,_=`varying vec3 vN,vW,vT;varying vec2 vU;varying vec4 vC;uniform sampler2D uMap,uHair;uniform vec3 uDir,uKey;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW),L=normalize(uDir),H=normalize(L+V);
vec3 side=normalize(cross(vec3(0.,1.,0.),V));float out_;
#ifdef HAIR
if(dot(N,V)<0.)N=-N;
if(vU.x>1.2){float d=dot(N,L);vec3 g=vC.rgb*vC.rgb*(.45+.8*max(d,0.))+vec3(1.,.85,.55)*pow(max(dot(N,H),0.),40.)*1.3;gl_FragColor=vec4(g*uKey,1.);}
else{vec4 s=vU.x<0.?vec4(.45,.45,.45,1.):texture2D(uHair,vec2(vU.x,vU.y));
float al=vC.a*(vU.x<0.?1.:smoothstep(.04,.75,s.a));if(al<.03)discard;
vec3 base=pow(vC.rgb,vec3(2.2))*(.45+1.15*s.r);vec3 T=normalize(vT+N*(s.r-.5)*.55);
float th=dot(T,H),sn=sqrt(max(0.,1.-th*th));float th2=dot(normalize(T+N*.22),H),sn2=sqrt(max(0.,1.-th2*th2));
float d=clamp(dot(N,L)*.6+.4,0.,1.);vec3 c=base*(.55+.95*d);
c+=vec3(.50,.20,.17)*pow(sn,110.)*s.r*.55*d+vec3(.30,.045,.05)*pow(sn2,24.)*.30*d*(.4+s.r);
float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);c+=vec3(.30,.07,.06)*rim*smoothstep(-.2,.7,abs(dot(N,side)))*.45;
gl_FragColor=vec4(c*uKey,al);}
#else
if(!gl_FrontFacing)N=-N;
vec3 tex=texture2D(uMap,vU).rgb;float nl=dot(N,L);float w=smoothstep(-.45,.95,nl);
vec3 c=tex*mix(vec3(.50,.33,.30),vec3(1.04,1.01,.99),w);
c+=tex*vec3(.20,.025,.0)*exp(-pow((nl-.12)/.34,2.));
#ifdef EYE
c=tex*(.80+.24*smoothstep(-.2,.8,nl));c+=vec3(1.)*pow(max(dot(N,H),0.),90.)*.5;
#else
c+=vec3(1.,.86,.76)*pow(max(dot(N,H),0.),22.)*.055;
float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);c+=vec3(1.,.62,.45)*rim*.22*smoothstep(.2,.9,abs(dot(N,side)));
#endif
gl_FragColor=vec4(c*uKey,1.);
#endif
#include <colorspace_fragment>
}`,C=(e,t=r.FrontSide)=>new r.ShaderMaterial({uniforms:v,vertexShader:E,fragmentShader:_,defines:e,side:t,toneMapped:!1}),k=(e,t,a=!0)=>new r.BufferAttribute(n(e,t),4,a),z=(e,t)=>{const a=n(Int16Array,e),w=a.length/4,l=new Float32Array(w*3);for(let o=0;o<w;o++)for(let N=0;N<3;N++)l[o*3+N]=a[o*4+N]/t;return new r.BufferAttribute(l,3)},h=e=>{const t=n(Int8Array,e),a=t.length/4,w=new Float32Array(a*3);for(let l=0;l<a;l++)for(let o=0;o<3;o++)w[l*3+o]=t[l*4+o]/127;return new r.BufferAttribute(w,3)},f=new r.Group,u=new r.BufferGeometry;u.setAttribute("position",z("p",400)),u.setAttribute("normal",h("n")),u.setAttribute("uv",new r.BufferAttribute(n(Uint16Array,"u"),2,!0)),u.setAttribute("lid",k(Int16Array,"l")),u.setIndex(new r.BufferAttribute(n(Uint16Array,"i"),1));const D=new r.Mesh(u,C({LID:1}));D.name="skin",f.add(D),await U();const d=new r.BufferGeometry;d.setAttribute("position",z("bp",4e3)),d.setAttribute("normal",h("bn")),d.setAttribute("uv",new r.BufferAttribute(n(Uint16Array,"bu"),2,!0)),d.setIndex(new r.BufferAttribute(n(Uint16Array,"bi"),1));const G=[-1,1].map(e=>{const t=new r.Mesh(d,C({EYE:1}));return t.position.set(c.eye[0]*e,c.eye[1],c.eye[2]),t.name="eye",f.add(t),t}),s=new r.BufferGeometry;s.setAttribute("position",z("hp",400)),s.setAttribute("normal",h("hn")),s.setAttribute("tang",h("ht")),s.setAttribute("tint",k(Uint8Array,"hc")),s.setAttribute("hu",new r.BufferAttribute(n(Uint16Array,"hu"),2,!0)),s.setIndex(new r.BufferAttribute(n(Uint16Array,"hi"),1));const F=C({HAIR:1},r.DoubleSide);F.alphaToCoverage=!0;const b=new r.Mesh(s,F);b.name="hair",b.castShadow=!0,f.add(b),f.traverse(e=>{e.frustumCulled=!1}),await U();let A=2.4,i=-1,I=!1,x=0,L=0,m=0,p=0,g=4;return{group:f,neck:c.neck,hair:b,skin:D,light({dir:e,key:t}={}){e&&v.uDir.value.copy(e).normalize(),t&&v.uKey.value.copy(t)},photo(e){I=e,m=p=0},glance(e,t,a=2){m=e,p=t,g=a},update(e){if(A-=e,A<0&&!I&&(i=0,A=2.6+(Math.sin(A*991+x*77)*.5+.5)*3),i>=0){i+=e;const a=i<.07?i/.07:1-(i-.07)/.14;v.uBlink.value=Math.max(0,Math.min(1,a)),i>.21&&(i=-1,v.uBlink.value=0)}g-=e,g<0&&!I&&(g=3,m=m?0:.12,p=p?0:.03);const t=1-Math.exp(-e*12);x+=(m-x)*t,L+=(p-L)*t;for(const a of G)a.rotation.set(-L,x,0)}}}
