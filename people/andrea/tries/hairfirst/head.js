export async function buildHead({THREE:r,rest:y=async()=>{}}){const A=e=>new URL(e,import.meta.url).href,R=new r.TextureLoader,[b,g,k]=await Promise.all([fetch(A("head.bin")).then(e=>e.arrayBuffer()),R.loadAsync(A("face.webp")),R.loadAsync(A("eye.webp"))]);await y();for(const e of[g,k])e.colorSpace=r.SRGBColorSpace,e.flipY=!1,e.anisotropy=4;g.wrapS=r.RepeatWrapping;const z=new DataView(b).getUint32(0,!0),m=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,z))),E=4+z,c=(e,t)=>new e(b,E+m[t][0],m[t][1]),l={uDir:{value:new r.Vector3(-.3,.42,.86).normalize()},uKey:{value:new r.Color(1,1,1)},uBlink:{value:0}},F=`varying vec3 vN,vW,vC,vO;varying vec2 vU;uniform float uBlink;
#ifdef SKIN
attribute vec4 lid;
#endif
#ifdef HAIR
attribute vec4 tint;
#endif
void main(){vec3 p=position;
#ifdef SKIN
p+=lid.xyz*8.19175*uBlink;
#endif
#ifdef HAIR
vC=tint.rgb;
#else
vU=uv;
#endif
#ifdef SKIN
vU.x*=2.;
#endif
vO=p;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,H=`varying vec3 vN,vW,vC,vO;varying vec2 vU;uniform sampler2D uMap;uniform vec3 uDir,uKey;
vec3 lin(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);if(!gl_FrontFacing)N=-N;
float hl=.5+.5*dot(N,uDir),lit=hl*hl,w=max(fwidth(lit),.008),nv=clamp(dot(N,V),0.,1.),fr=1.-nv;
vec3 right=normalize(cross(vec3(0.,1.,0.),V));vec3 rim=lin(dot(N,right)<0.?vec3(1.,.85,.63):vec3(1.,.60,.70));vec3 c;
#ifdef SKIN
c=texture2D(uMap,vU).rgb*(.74+.14*smoothstep(.02,.44,lit)+.10*smoothstep(.28,.72,lit)+.06*smoothstep(.62,.98,lit))*1.04;
c*=mix(vec3(1.,.88,.86),vec3(1.),smoothstep(.1,.6,lit));
c+=rim*smoothstep(.58,.86,fr)*smoothstep(.45,.8,abs(dot(N,right)))*smoothstep(3.4,4.8,abs(vO.x))*.28+smoothstep(.93,.995,lit)*.035;
#endif
#ifdef EYE
c=texture2D(uMap,vU).rgb*(.86+.16*smoothstep(.3,.8,lit));
#endif
#ifdef HAIR
vec3 h=normalize(uDir+vec3(0.,0.,1.));
c=lin(vC)*(.75+.5*smoothstep(.35,.55,lit)+.5*smoothstep(.72,.86,lit))+smoothstep(.80,.97,dot(N,h))*lin(vec3(.36,.27,.25))*.55+lin(vec3(.9,.66,.56))*smoothstep(.78,.98,fr)*.035;
#endif
gl_FragColor=vec4(c*uKey,1.);
#include <colorspace_fragment>
}`,x=(e,t,n=r.FrontSide)=>new r.ShaderMaterial({uniforms:{...l,uMap:{value:t}},vertexShader:F,fragmentShader:H,defines:e,side:n,toneMapped:!1}),M=(e,t)=>{const n=c(Int16Array,e),i=n.length/4,s=new Float32Array(i*3);for(let o=0;o<i;o++)for(let w=0;w<3;w++)s[o*3+w]=n[o*4+w]/t;return new r.BufferAttribute(s,3)},V=e=>{const t=c(Int8Array,e),n=t.length/4,i=new Float32Array(n*3);for(let s=0;s<n;s++)for(let o=0;o<3;o++)i[s*3+o]=t[s*4+o]/127;return new r.BufferAttribute(i,3)},N=(e,t,n)=>{const i=new r.BufferGeometry;return i.setAttribute("position",e),i.setAttribute("normal",V(t)),i.setIndex(new r.BufferAttribute(c(Uint16Array,n),1)),i},u=new r.Group,S=N(M("p",400),"n","i");S.setAttribute("uv",new r.BufferAttribute(c(Uint16Array,"u"),2,!0)),S.setAttribute("lid",new r.BufferAttribute(c(Int16Array,"l"),4,!0));const p=new r.Mesh(S,x({SKIN:1},g));p.name="skin",p.castShadow=!0,u.add(p),await y();const K=N(M("bp",4e3),"bn","bi");K.setAttribute("uv",new r.BufferAttribute(c(Uint16Array,"bu"),2,!0));const O=m.eyes.map(e=>{const t=new r.Mesh(K,x({EYE:1},k));return t.position.fromArray(e),t.name="eye",u.add(t),t}),C=N(M("hp",400),"hn","hi");C.setAttribute("tint",new r.BufferAttribute(c(Uint8Array,"hc"),4,!0));const d=new r.Mesh(C,x({HAIR:1},null,r.DoubleSide));d.name="hair",d.castShadow=!0,u.add(d),u.traverse(e=>{e.frustumCulled=!1}),await y();let B=2.4,a=-1,U=!1,I=0,D=0,f=0,v=0,h=4;return{group:u,neck:m.neck,hair:d,skin:p,light({dir:e,key:t}={}){e&&l.uDir.value.copy(e).normalize(),t&&l.uKey.value.copy(t)},photo(e){U=e,f=v=0},glance(e,t,n=2){f=e,v=t,h=n},update(e){if(B-=e,B<0&&!U&&(a=0,B=2.6+Math.random()*3),a>=0){a+=e;const n=a<.07?a/.07:1-(a-.07)/.14;l.uBlink.value=Math.max(0,Math.min(1,n)),a>.21&&(a=-1,l.uBlink.value=0)}h-=e,h<0&&!U&&(h=3,f=f?0:.1,v=v?0:.02);const t=1-Math.exp(-e*12);I+=(f-I)*t,D+=(v-D)*t;for(const n of O)n.rotation.set(-D,I,0)}}}
