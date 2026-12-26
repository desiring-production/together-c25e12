export async function buildHead({THREE:t,phone:V,rest:S=async()=>{}}){const N=e=>new URL(e,import.meta.url).href,[B,h]=await Promise.all([fetch(N("head.bin")).then(e=>e.arrayBuffer()),new t.TextureLoader().loadAsync(N("face.webp"))]);await S(),h.colorSpace=t.SRGBColorSpace,h.flipY=!1,h.anisotropy=4;const H=new DataView(B).getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(B,4,H))),F=4+H,a=(e,n)=>new e(B,F+l[n][0],l[n][1]),v={uMap:{value:h},uDir:{value:new t.Vector3(-.45,.55,.7).normalize()},uKey:{value:new t.Color(1,1,1)},uBlink:{value:0},uPink:{value:new t.Color("#ff8fb0")},uCream:{value:new t.Color("#ffd9a0")}},L=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform float uBlink;
#ifdef LID
attribute vec4 lid;
#endif
#ifdef HAIR
attribute vec4 tint,strand,run;varying vec4 vS;varying vec3 vT;varying float vK;
#endif
void main(){vec3 p=position;
#ifdef LID
p+=lid.xyz*8.19175*uBlink;
#endif
#ifdef HAIR
vC=tint.rgb;vK=tint.a;vS=strand*vec4(327.67,163.835,163.835,81.9175);vT=mat3(modelMatrix)*run.xyz;
#else
vU=uv;
#endif
vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);
#ifdef HULL
float d=length(w.xyz-cameraPosition);w.xyz+=vN*HULL*clamp(d/300.,.3,1.6);
#endif
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,R=`varying vec3 vN,vW;varying vec2 vU;varying vec3 vC;uniform sampler2D uMap;uniform vec3 uDir,uKey,uPink,uCream;
#ifdef HAIR
varying vec4 vS;varying vec3 vT;varying float vK;
float hs(float n){return fract(sin(n*127.1+3.7)*43758.5453);}
float ln(float x){float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(hs(i),hs(i+1.),f);}
#endif
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
#ifdef HULL
vec3 r=normalize(cross(vec3(0.,1.,0.),V));float s=dot(N,r);gl_FragColor=vec4(mix(vec3(.012,.004,.005),s<0.?uCream:uPink,smoothstep(.93,.995,abs(s))*.35)*mix(vec3(1.),uKey,.4),1.);
#else
if(!gl_FrontFacing)N=-N;float hl=.5+.5*dot(N,uDir),lit=hl*hl,w=max(fwidth(lit)*1.2,.015);
#ifdef HAIR
vec3 c=pow(vC,vec3(2.2));
if(vK>.5){float u=vS.x,fw=fwidth(u),v=vS.y,wv=.10*sin(v*.55+u*1.3)+.05*sin(v*1.7+u*3.1);
float k1=1.-smoothstep(.25,1.,fw*3.),k2=1.-smoothstep(.25,1.,fw*9.),k3=1.-smoothstep(.25,1.,fw*22.);
float n1=mix(.5,ln((u+wv)*3.),k1),n2=mix(.5,ln((u+wv*.6)*9.+7.),k2),n3=mix(.5,ln((u+wv*.3)*22.+31.),k3),n=n1*.42+n2*.34+n3*.24;
float e1=mix(.5,hs(floor((u+wv*.3)*16.)),k3),e2=mix(.5,ln((u+wv*.3)*6.+3.),k2);
float fc=smoothstep(.12,.45,abs(dot(N,V))),e3=mix(.5,hs(floor((u+wv*.3)*30.)),k3),e4=ln((u+wv)*2.4+9.);float a=min(min((v-.03-.60*e1*e2*fc)/.20,(vS.z-.1-(2.4*e3+1.6*e1+4.6*e4))/1.2),(vS.w+.04-(.30*e2+.10*e1)*fc)/.10);a=clamp(a,0.,1.);float al=clamp((a-.5)/max(fwidth(a),.05)+.5,0.,1.);if(al<.02)discard;
vec3 Tn=normalize(vT),Hv=normalize(uDir+V);Tn=normalize(Tn+N*(n-.5)*.35);float th=dot(Tn,Hv),sp=sqrt(max(0.,1.-th*th)),nl=.16+.84*smoothstep(-.25,.75,dot(N,uDir));vec3 H2=normalize(vec3(.70,.55,.30)+V);float t2=dot(Tn,H2),s3=pow(sqrt(max(0.,1.-t2*t2)),14.)*smoothstep(-.1,.7,dot(N,vec3(.74,.58,.32)));
float s1=pow(sp,42.)*nl,s2=pow(sqrt(max(0.,1.-pow(dot(normalize(Tn+N*.22),Hv),2.))),11.)*nl;
c*=(.55+.95*n)*(.55+.75*nl);c+=vec3(.085,.030,.037)*s2*(.35+1.1*n)*(.35+.65*smoothstep(.2,2.5,v));c+=vec3(.26,.155,.16)*s1*smoothstep(.35,.85,n)*.55*smoothstep(.3,3.,v);
c+=vec3(.060,.024,.032)*s3*(.35+1.1*n)*(.35+.65*smoothstep(.2,2.5,v));c*=.72+.28*smoothstep(.0,.5,vS.w);gl_FragColor=vec4(c*uKey,al);
#include <colorspace_fragment>
return;}
c*=.72+.30*smoothstep(.27,.53,lit)+.42*smoothstep(.61,.87,lit);
#else
vec3 c=texture2D(uMap,vU).rgb*(.84+.10*smoothstep(.12-w,.12+w,lit)+.08*smoothstep(.40-w,.40+w,lit));
#ifdef LID
c*=1.-.22*smoothstep(.66,.80,1.-abs(dot(N,V)));
#endif
#endif
gl_FragColor=vec4(c*uKey,1.);
#endif
#include <colorspace_fragment>
}`,I=(e,n=t.FrontSide)=>new t.ShaderMaterial({uniforms:v,vertexShader:L,fragmentShader:R,defines:e,side:n,toneMapped:!1,...e.HAIR?{alphaToCoverage:!0,blending:t.CustomBlending,blendSrc:t.OneFactor,blendDst:t.ZeroFactor,blendSrcAlpha:t.ZeroFactor,blendDstAlpha:t.OneFactor}:{}}),y=(e,n,r=!0)=>new t.BufferAttribute(a(e,n),4,r),M=(e,n)=>{const r=a(Int16Array,e),p=r.length/4,f=new Float32Array(p*3);for(let o=0;o<p;o++)for(let k=0;k<3;k++)f[o*3+k]=r[o*4+k]/n;return new t.BufferAttribute(f,3)},U=e=>{const n=a(Int8Array,e),r=n.length/4,p=new Float32Array(r*3);for(let f=0;f<r;f++)for(let o=0;o<3;o++)p[f*3+o]=n[f*4+o]/127;return new t.BufferAttribute(p,3)},c=new t.Group,u=new t.BufferGeometry;u.setAttribute("position",M("p",400)),u.setAttribute("normal",U("n")),u.setAttribute("uv",new t.BufferAttribute(a(Uint16Array,"u"),2,!0)),u.setAttribute("lid",y(Int16Array,"l")),u.setIndex(new t.BufferAttribute(a(Uint16Array,"i"),1));const z=new t.Mesh(u,I({LID:1}));z.name="skin",c.add(z),await S();const m=new t.BufferGeometry;m.setAttribute("position",M("bp",4e3)),m.setAttribute("normal",U("bn")),m.setAttribute("uv",new t.BufferAttribute(a(Uint16Array,"bu"),2,!0)),m.setIndex(new t.BufferAttribute(a(Uint16Array,"bi"),1));const K=[-1,1].map(e=>{const n=new t.Mesh(m,I({}));return n.position.set(l.eye[0]*e,l.eye[1],l.eye[2]),n.name="eye",c.add(n),n}),s=new t.BufferGeometry;s.setAttribute("position",M("hp",400)),s.setAttribute("normal",U("hn")),s.setAttribute("tint",y(Uint8Array,"hc")),s.setAttribute("strand",y(Int16Array,"hs")),s.setAttribute("run",y(Int8Array,"ht")),s.setIndex(new t.BufferAttribute(a(l.ns[1]<65536?Uint16Array:Uint32Array,"hi"),1));const A=new t.Mesh(s,I({HAIR:1},t.DoubleSide));A.name="hair",A.castShadow=!0,c.add(A),c.traverse(e=>{e.frustumCulled=!1}),await S();let b=2.4,i=-1,C=!1,x=0,D=0,d=0,w=0,g=4;return{group:c,neck:l.neck,hair:A,skin:z,light({dir:e,key:n}={}){e&&v.uDir.value.copy(e).normalize(),n&&v.uKey.value.copy(n)},photo(e){C=e,d=w=0},glance(e,n,r=2){d=e,w=n,g=r},update(e){if(b-=e,b<0&&!C&&(i=0,b=2.6+(Math.sin(b*991+x*77)*.5+.5)*3),i>=0){i+=e;const r=i<.07?i/.07:1-(i-.07)/.14;v.uBlink.value=Math.max(0,Math.min(1,r)),i>.21&&(i=-1,v.uBlink.value=0)}g-=e,g<0&&!C&&(g=3,d=d?0:.12,w=w?0:.03);const n=1-Math.exp(-e*12);x+=(d-x)*n,D+=(w-D)*n;for(const r of K)r.rotation.set(-D,x,0)}}}
