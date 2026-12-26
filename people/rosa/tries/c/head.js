export async function buildHead({THREE:n,rest:_=async()=>{}}){const $=(t,e,o)=>Math.max(e,Math.min(o,t)),x=(t,e,o)=>{const c=$((o-t)/(e-t),0,1);return c*c*(3-2*c)},G=(t,e,o)=>t+(e-t)*o,k=(t,e)=>Math.exp(-t*t-e*e),w=t=>{const e=t.length,o=t.map(s=>s[0]),c=t.map(s=>s[1]),a=o.slice(1).map((s,r)=>(c[r+1]-c[r])/(s-o[r])),l=c.map((s,r)=>r===0?a[0]:r===e-1?a[e-2]:a[r-1]*a[r]<=0?0:2/(1/a[r-1]+1/a[r]));return s=>{if(s<=o[0])return c[0];if(s>=o[e-1])return c[e-1];let r=0;for(;s>o[r+1];)r++;const u=o[r+1]-o[r],f=(s-o[r])/u,p=f*f,i=p*f;return c[r]*(2*i-3*p+1)+u*l[r]*(i-2*p+f)+c[r+1]*(-2*i+3*p)+u*l[r+1]*(i-p)}},ft=w([[-10.75,.7],[-10.5,1.55],[-10,2.45],[-9,3.55],[-8,4.45],[-6.5,5.45],[-5,6.1],[-3,6.72],[-1,6.84],[1,6.86],[4,6.85],[7,6.55],[9,5.6],[10.5,4.1],[11.5,2.3],[12,0]]),ht=w([[-10.75,-.9],[-10.4,-.05],[-9.8,.3],[-8.8,.25],[-7,.55],[-5,.55],[-3,.15],[0,-.05],[2.5,.55],[5,.35],[7,-.45],[9,-2],[10.5,-3.8],[11.5,-5.8],[12,-8]]),mt=w([[-10.75,-2.2],[-10,-3.6],[-8,-6],[-6,-9.5],[-3,-14],[0,-16.3],[3,-17],[6,-16.4],[9,-14.6],[11,-11.6],[12,-8]]),ut=w([[-10.75,-1.6],[-8,-4],[-4,-6.6],[0,-7.5],[8,-8],[12,-8]]),Pt=w([[-12,-12],[-10.5,-10.5],[-7,-6.72],[-4.45,-4.25],[-1,-1],[12,12]]),pt=w([[-12,-12],[-10.5,-10.5],[-6.72,-7],[-4.25,-4.45],[-1,-1],[12,12]]),vt=(t,e)=>{const o=pt(e),c=Math.abs(t);let a=0;a-=.62*k((c-3.05)/1.75,(o-.1)/1.25),a+=.22*k((c-3.1)/2.2,(o-2.5)/1)+.38*k((c-4.5)/1.5,(o+2.7)/1.4),a-=.07*k((c-4)/1.8,(o+6.2)/2);const l=w([[-5,0],[-4.35,1.05],[-3.8,1.55],[-2.6,1],[-1,.5],[.6,.22],[2,0]])(o);a+=l*Math.exp(-Math.pow(t/(.55+.22*x(-1.5,-4,o)),2)),a+=.55*k((c-1.05)/.55,(o+4.15)/.55);const s=Math.exp(-Math.pow(c/2.3,4));return a+=s*(.52*Math.exp(-Math.pow((o+6.45)/.45,2))+.55*Math.exp(-Math.pow((o+7.55)/.55,2))-.12*Math.exp(-Math.pow((o+6.98)/.2,2)))-.22*Math.exp(-Math.pow((o+8.45)/.4,2))*s,a+=.3*k(c/1.3,(o+9.6)/.7),a},bt=t=>t<-6?-6+(t+6)*.91:t,v=(t,e,o=0)=>{const c=ft(e),a=ut(e),l=Math.sin(t),s=Math.cos(t),r=s>=0,u=r?2/2.35:2/2.1,f=c*Math.sign(l)*Math.pow(Math.abs(l),u),p=r?ht(e)-a:a-mt(e);let i=a+Math.sign(s)*p*Math.pow(Math.abs(s),u);r&&(i+=vt(f,e)*x(.1,.5,s));const m=new n.Vector3(f,bt(e),i);if(o){const b=new n.Vector3(f,(e-1)*(e>1?1:.25),i-a);m.addScaledVector(b.normalize(),o)}return m},I=(t,e,o,c=!1)=>{const a=[],l=[],s=[];let r=!1;for(let f=0;f<=t;f++)for(let p=0;p<=e;p++){const i=o(f/t,p/e);a.push(i.p.x,i.p.y,i.p.z),i.c!==void 0&&(r=!0,s.push(...i.c))}for(let f=0;f<t;f++)for(let p=0;p<e;p++){const i=f*(e+1)+p,m=i+e+1;l.push(i,m,m+1,i,m+1,i+1)}const u=new n.BufferGeometry;if(u.setAttribute("position",new n.Float32BufferAttribute(a,3)),r&&u.setAttribute("tint",new n.Float32BufferAttribute(s,3)),u.setIndex(l),u.computeVertexNormals(),c){const f=u.attributes.normal;for(let p=0;p<=e;p++){const i=p,m=t*(e+1)+p,b=new n.Vector3(f.getX(i)+f.getX(m),f.getY(i)+f.getY(m),f.getZ(i)+f.getZ(m)).normalize();f.setXYZ(i,b.x,b.y,b.z),f.setXYZ(m,b.x,b.y,b.z)}}return u},j=t=>{let e=0;const o=[],c=[],a=[],l=[];for(const r of t){o.push(...r.attributes.position.array),c.push(...r.attributes.normal.array),r.attributes.tint&&a.push(...r.attributes.tint.array);for(const u of r.index.array)l.push(u+e);e+=r.attributes.position.count}const s=new n.BufferGeometry;return s.setAttribute("position",new n.Float32BufferAttribute(o,3)),s.setAttribute("normal",new n.Float32BufferAttribute(c,3)),a.length&&s.setAttribute("tint",new n.Float32BufferAttribute(a,3)),s.setIndex(l),s},B={uDir:{value:new n.Vector3(-.3,.5,.8).normalize()},uKey:{value:new n.Color(1,1,1)},uBlink:{value:0},uGaze:{value:new n.Vector2}},dt=`varying vec3 vN,vW,vP,vC;
#ifdef HAIR
attribute vec3 tint;
#endif
void main(){vec3 p=position;vP=p;
#ifdef FACE
if(p.y<-6.) vP.y=-6.+(p.y+6.)/.91;
#endif
#ifdef HAIR
vC=tint;
#endif
vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);
#ifdef HULL
float d=length(w.xyz-cameraPosition);w.xyz+=vN*HULL*clamp(d/90.,.5,2.);
#endif
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,xt=`varying vec3 vN,vW,vP,vC;uniform vec3 uDir,uKey;uniform float uBlink;uniform vec2 uGaze;
vec3 rgb(float r,float g,float b){return vec3(r,g,b)/255.;}
float fw;
float cov(float d){return 1.-smoothstep(-fw,fw,d);}
float ell(vec2 p,vec2 r){return (length(p/r)-1.)*min(r.x,r.y);}
float soft(vec2 p,vec2 r){vec2 q=p/r;return exp(-dot(q,q)*1.6);}
float seg(vec2 p,vec2 a,vec2 b,float ra,float rb){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(ra,rb,h);}
float warp(float y){
 if(y>-1.||y<-10.5) return y;
 if(y>-4.25) return mix(-4.45,-1.,(y+4.25)/3.25);
 if(y>-6.72) return mix(-7.0,-4.45,(y+6.72)/2.47);
 return mix(-10.5,-7.0,(y+10.5)/3.78);}
vec3 face(vec3 c,vec2 q){
 q.y=warp(q.y);
 float side=sign(q.x);vec2 p=vec2(abs(q.x),q.y);
 // cheeks, cheekbone light, contour under it
 c=mix(c,rgb(226.,112.,98.),.33*soft(p-vec2(4.3,-3.1),vec2(1.9,1.25)));
 c=mix(c,rgb(255.,220.,180.),.55*soft(p-vec2(4.35,-1.9),vec2(1.6,.55)));
 c=mix(c,rgb(186.,110.,80.),.2*soft(p-vec2(5.3,-4.9),vec2(1.5,1.3)));
 c=mix(c,rgb(255.,218.,180.),.4*soft(q-vec2(0.,4.6),vec2(2.6,1.6)));
 c=mix(c,rgb(255.,218.,180.),.35*soft(q-vec2(0.,-9.5),vec2(.9,.5)));
 // nose: a slim light down the bridge, a soft shade under the rounded tip
 c=mix(c,rgb(255.,222.,188.),.55*soft(q-vec2(-.05,-2.0),vec2(.26,1.9)));
 c=mix(c,rgb(255.,226.,196.),.6*soft(q-vec2(-.1,-3.75),vec2(.42,.36)));
 c=mix(c,rgb(172.,95.,70.),.30*soft(p-vec2(.95,-1.5),vec2(.35,1.8)));
 float under=seg(p,vec2(0.,-4.82),vec2(.62,-4.62),.09,.11);c=mix(c,rgb(158.,80.,62.),.6*(1.-smoothstep(-.02,.22,under)));
 c=mix(c,rgb(122.,55.,45.),.75*cov(ell(p-vec2(.66,-4.58),vec2(.28,.12))));
 float wing=abs(ell(p-vec2(1.13,-4.15),vec2(.54,.56)))-.055;c=mix(c,rgb(160.,82.,62.),.55*cov(wing)*smoothstep(1.03,1.45,p.x));
 // brows: squared at the inner end, a clean arch, a fine tail
 float bx=p.x;float t=clamp((bx-1.15)/4.3,0.,1.);
 float yc=bx<3.8?mix(2.34,3.02,sin(clamp((bx-1.15)/2.65,0.,1.)*1.5708)):3.02-.8*pow((bx-3.8)/1.65,1.7);
 float th=mix(.39,.05,pow(t,1.5));float bd=max(abs(q.y-yc)-th,max(1.15-bx,bx-5.45))-.04;bd=max(bd,1.12-bx+.12*(q.y-yc));
 float hairs_=.5+.5*sin((bx-(q.y-yc)*1.3)*17.);c=mix(c,rgb(40.,24.,23.),(.76+.14*smoothstep(1.1,2.4,bx)+.035*hairs_)*(1.-smoothstep(-fw-.05,fw+.04,bd)));
 // eyes
 vec2 e=p-vec2(3.05,0.);float hw=1.86;float u=e.x/hw;
 float tilt=.13*u;float top=1.08*pow(max(0.,1.-u*u),.62)*(1.+.08*u)+tilt;float bot=-.70*pow(max(0.,1.-u*u),.85)+tilt;
 float bl=mix(top,bot+.02,uBlink);
 // socket shade and lid crease
 c=mix(c,rgb(176.,100.,80.),.34*soft(e-vec2(-.1,.85),vec2(1.7,.75)));
 float crease=abs(e.y-(top+.46-.1*u*u))-.05;if(abs(u)<.93)c=mix(c,rgb(128.,66.,54.),.7*cov(crease)*(1.-u*u*.6));
 if(abs(u)<1.){
  float in_=max(e.y-bl,bot-e.y);
  vec3 w=mix(rgb(252.,240.,232.),rgb(196.,170.,172.),smoothstep(-.35,.05,e.y-top+.35));
  vec2 ic=vec2((q.x>0.?3.0:-3.0)+uGaze.x*3.,.17+uGaze.y*3.);vec2 r=q-ic;float rr=length(r);
  vec3 iris=mix(rgb(92.,48.,28.),rgb(44.,22.,18.),smoothstep(-.5,.5,r.y));
  iris=mix(iris,rgb(34.,16.,14.),smoothstep(.80,.94,rr));
  iris=mix(iris,rgb(14.,7.,8.),cov(rr-.48));
  iris=mix(iris,rgb(170.,98.,54.),.6*soft(r-vec2(0.,-.48),vec2(.45,.2)));
  w=mix(w,iris,cov(rr-.99));
  w=mix(w,rgb(255.,255.,255.),cov(length(r-vec2(-.34,.36))-.25));
  w=mix(w,rgb(255.,244.,236.),.85*cov(length(r-vec2(.33,-.28))-.09));
  w*=1.-.22*smoothstep(-.45,0.,e.y-top+.0);
  c=mix(c,w,cov(in_));
  if(uBlink>.02) c=mix(c,rgb(198.,130.,102.),cov(max(e.y-top,bl-e.y)));
  float low=abs(e.y-bot)-.035;c=mix(c,rgb(104.,50.,42.),.6*cov(low)*smoothstep(-.5,.6,u));
  float lash=abs(e.y-bl-.07)-mix(.09,.19,smoothstep(-.9,.7,u));c=mix(c,rgb(30.,15.,16.),cov(lash));
 }
 float fl=seg(e,vec2(hw*.82,.58),vec2(hw*1.27,.74),.15,.015);c=mix(c,rgb(30.,15.,16.),cov(fl)*(1.-uBlink));
 c=mix(c,rgb(255.,214.,184.),.5*soft(e-vec2(0.,-1.02),vec2(1.2,.2)));
 // lips: a clear bow, fuller below, a small warm closed smile
 float mx=abs(q.x)/2.34;float m2=mx*mx;
 float line=-7.0+.36*m2*m2+.04*m2-.07*exp(-q.x*q.x/.12);
 if(mx<1.){
  float bow=.72*(1.-pow(mx,2.2))+.22*exp(-pow((abs(q.x)-.62)/.42,2.))-.17*exp(-q.x*q.x/.09);
  float up=line+max(0.,bow)*(1.-.15*m2);float lo=line-1.24*pow(1.-m2,.75);
  vec3 lu=rgb(172.,82.,80.),ll=rgb(200.,106.,100.);
  c=mix(c,lu,1.-smoothstep(-fw,fw+.06,max(q.y-up,line-q.y)));
  c=mix(c,ll,1.-smoothstep(-fw,fw+.09,max(q.y-line,lo-q.y)));
  c=mix(c,rgb(246.,160.,150.),.85*soft(q-vec2(-.35,line-.5),vec2(.7,.2))*cov(max(q.y-line,lo-q.y)));
  float ln=abs(q.y-line)-mix(.085,.03,m2);c=mix(c,rgb(112.,36.,44.),cov(ln));
  c=mix(c,rgb(160.,84.,66.),.35*soft(q-vec2(0.,lo-.3),vec2(1.2,.2)));
 }
 c=mix(c,rgb(146.,66.,56.),.6*cov(seg(p,vec2(2.26,-6.62),vec2(2.5,-6.37),.08,.02)));
 c=mix(c,rgb(255.,224.,194.),.5*soft(q-vec2(0.,-5.95),vec2(.5,.2)));
 return c;}
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
#ifdef HULL
gl_FragColor=vec4(rgb(52.,22.,22.)*mix(vec3(1.),uKey,.4),1.);
#else
if(!gl_FrontFacing)N=-N;fw=max(fwidth(vP.x),fwidth(vP.y))*.8+.008;
float hl=dot(N,uDir);float nv=max(0.,dot(N,V));vec3 R=normalize(cross(vec3(0.,1.,0.),V));float rs=dot(N,R);
#ifdef HAIR
vec3 c=vC*(.82+.22*smoothstep(.2,.32,hl)+.2*smoothstep(.72,.8,hl));
float sheen=smoothstep(.80,.93,dot(N,normalize(uDir+V+vec3(0.,.25,0.))));c+=rgb(48.,32.,36.)*sheen*.7;
float rim=smoothstep(.62,.80,1.-nv);c=mix(c,rs>0.?rgb(214.,104.,120.):rgb(196.,130.,92.),rim*.6);
#else
vec3 c=rgb(226.,160.,120.);
#ifdef FACE
if(vP.z>-6.)c=face(c,vP.xy);
#endif
vec3 shade=c*vec3(.82,.68,.66);c=mix(shade,c,smoothstep(-.02,.22,hl));c=mix(c,min(c*vec3(1.07,1.07,1.05),vec3(1.)),smoothstep(.78,.92,hl));
#ifdef NECK
c=mix(c,c*vec3(.74,.60,.60),smoothstep(-4.2,-2.6,vP.y+.0-10.6+10.6+.0)*0.);
c=mix(c,c*vec3(.76,.63,.62),smoothstep(-13.4,-11.4,vP.y+(vP.z+6.)*.0));
#endif
float rim=smoothstep(.66,.82,1.-nv);c=mix(c,rs>0.?rgb(255.,150.,156.):rgb(255.,206.,160.),rim*.55*smoothstep(.2,.7,abs(rs)));
#endif
gl_FragColor=vec4(pow(c*uKey,vec3(2.2)),1.);
#endif
#include <colorspace_fragment>
}`,g=(t,e=n.FrontSide)=>new n.ShaderMaterial({uniforms:B,vertexShader:dt,fragmentShader:xt,defines:t,side:e,toneMapped:!1}),T=new n.Group,X=new n.Group;X.position.set(0,13.2,10.6),T.add(X);const y=(t,e,o)=>{const c=new n.Mesh(t,e);return c.name=o,c.frustumCulled=!1,X.add(c),c},O=t=>{const e=t*2-1;return Math.PI*(e*.55+.45*e*e*e)},tt=w([[0,-10.75],[.06,-10.2],[.16,-9],[.42,-5.5],[.66,0],[.8,4.5],[.92,9.3],[1,12]]),wt=I(56,48,(t,e)=>({p:v(O(t),tt(e))}),!0);y(wt,g({FACE:1}),"skin"),y(I(32,26,(t,e)=>({p:v(O(t),tt(e),-.02)}),!0),g({HULL:".075"},n.BackSide),"edge"),await _(),y(I(32,2,(t,e)=>{const o=(t*2-1)*Math.PI,c=v(o,-10.75),a=new n.Vector3(0,-8.9,-5.2);return{p:c.lerp(a,e)}}),g({},n.DoubleSide),"under");const gt=w([[-19.5,5.6],[-17,3.75],[-14,3.02],[-10,3],[-6,3.35],[-4,3.6]]),et=I(28,10,(t,e)=>{const o=(t*2-1)*Math.PI,c=G(-19.5,-4,e),a=gt(c),l=G(-8.2,-6.6,x(-19,-8,c));return{p:new n.Vector3(a*1.02*Math.sin(o),c,l+a*.96*Math.cos(o))}},!0);y(et,g({NECK:1}),"neck"),y(et,g({HULL:".06"},n.BackSide),"neckEdge");const St=new n.Color,ot=(t,e)=>{const o=t.attributes.position.count,c=new Float32Array(o*3);for(let a=0;a<o;a++)c.set(e,a*3);return t.setAttribute("tint",new n.BufferAttribute(c,3)),t},ct=[];for(const t of[-1,1]){const e=new n.SphereGeometry(1,10,8);e.scale(.62,2.05,1.35),e.rotateY(t*-.3),e.rotateZ(t*-.1),e.translate(t*6.55,-1.6,-8),y(e,g({}),"ear"),y(e,g({HULL:".05"},n.BackSide),"earEdge");const o=new n.SphereGeometry(.34,8,6);o.translate(t*6.9,-3.35,-7),ct.push(ot(o,[.98,.8,.42]))}y(j(ct),g({HAIR:1}),"studs"),await _();const z=Math.PI/180,yt=w([[0,7.25],[10,7.35],[22,6.9],[34,5.9],[46,4.6],[58,3.6],[68,2.3],[76,1],[82,.5],[90,1.5],[101,.9],[114,-3],[135,-5.8],[180,-6.8]]),C=t=>yt(Math.abs(t)/z);let at=7;const h=()=>(at=at*16807%2147483647)/2147483647,rt=[17,11,15],M=[24,16,19],q=[34,22,23],nt=[52,33,30],P=(t,e=1)=>t.map(o=>o/255*e),d=new n.Vector3(.45,14.2,-9.2),st=I(48,10,(t,e)=>{const o=O(t),c=C(o),a=G(c,12,e);return{p:v(o,a,.04+.55*x(0,.22,e)+.6*Math.sin(Math.PI*Math.min(1,e*1.2))*x(.7,1.6,Math.abs(o))*(1-x(2.3,3,Math.abs(o)))),c:P(M)}},!0),S=[st],H=(t,e,o,c,a=.35)=>{const l=t.length-1;return I(3,l,(s,r)=>{const u=Math.round(r*l),f=t[Math.max(0,u-1)],p=t[Math.min(l,u+1)],i=p.clone().sub(f).normalize(),m=e(t[u]),b=i.clone().cross(m).normalize(),Z=o(r),F=s*2-1;return{p:t[u].clone().addScaledVector(b,F*Z).addScaledVector(m,a*(1-F*F)*Math.min(1,Z)),c:c(r,F)}})},N=t=>new n.Vector3(t.x,(t.y-1)*(t.y>1?1:.25),t.z+8).normalize(),it=46;for(let t=0;t<2;t++)for(let e=0;e<(t?26:it);e++){const o=t?26:it,c=((e+.5+(h()-.5)*.6)/o*2-1)*Math.PI,a=Math.abs(c),l=C(c)+(t?.7+h()*1.8:-.02),s=10.4+(a<1.6?1.2:.4),r=c*(a<1.4?.75:1),u=[];for(let i=0;i<=9;i++){const m=i/9,b=G(l,s,Math.pow(m,.9));let Z=G(c,r+Math.sign(c)*(a<1.3?.75:0),Math.sin(m*Math.PI/2));const F=(t?.62:.32)+.75*Math.sin(Math.PI*Math.min(1,m*1.15))*x(.2,1.4,a)*(t?1:.7)+(t?.45:.5)*Math.sin(Math.PI*m)+.2*x(0,.2,m)-.28*(1-x(0,.15,m))+.65*Math.sin(Math.PI*m)*x(.7,1.6,a)*(1-x(2.3,3,a));u.push(v(Z,b,F))}const f=t?h()<.45?nt:q:h()<.5?M:h()<.5?q:rt,p=(t?.42:.75)*(.8+h()*.5);S.push(H(u,N,i=>p*(.08+.92*Math.sin(Math.PI*(.06+.88*i))),(i,m)=>P(f,1-.12*Math.abs(m)),t?.28:.24))}await _();const E=new n.SphereGeometry(1,18,14);{const t=E.attributes.position;for(let e=0;e<t.count;e++){const o=t.getX(e),c=t.getY(e),a=t.getZ(e),l=1+.09*Math.sin(5*o+3*c)*Math.sin(4*a-2*o);t.setXYZ(e,d.x+o*4.3*l,d.y+c*3.3*l,d.z+a*3.9*l)}E.computeVertexNormals()}S.push(ot(E,P(M)));const L=t=>e=>e.clone().sub(t).normalize();for(let t=0;t<20;t++){const e=new n.Vector3(h()-.5,.5+h()*.9,h()-.35).normalize();t%3===0&&e.set(h()-.5,h()-.3,1).normalize();const o=e.clone().cross(new n.Vector3(1,.2,.1)).normalize(),c=e.clone().cross(o),a=(h()-.5)*2.6,l=Math.sqrt(Math.max(4,18.5-a*a))*(.9+h()*.28),s=h()*7,r=3.2+h()*2.4,u=[];for(let i=0;i<=13;i++){const m=s+r*i/13,b=o.clone().multiplyScalar(Math.cos(m)*l).addScaledVector(c,Math.sin(m)*l).addScaledVector(e,a+.35*Math.sin(m*2));b.y*=.86,u.push(b.add(d))}const f=[M,q,nt,rt,q][t%5],p=.55+h()*.5;S.push(H(u,L(d),i=>p*(.08+.92*Math.pow(Math.sin(Math.PI*i),.6)),(i,m)=>P(f,1-.15*Math.abs(m)),.55))}for(let t=0;t<9;t++){const e=h()*7,o=h()*1.3-.2,c=new n.Vector3(Math.cos(e)*Math.cos(o),Math.sin(o),Math.sin(e)*Math.cos(o)*.6),a=new n.Vector3(h()-.5,h()-.5,h()-.5).multiplyScalar(2.2),l=d.clone().addScaledVector(c,3.1),s=d.clone().addScaledVector(c,4.6+h()).add(a.clone().multiplyScalar(.5)),r=d.clone().addScaledVector(c,4.2+h()*.8).add(a).add(new n.Vector3(0,-1.6,0)),u=new n.QuadraticBezierCurve3(l,s,r);S.push(H(u.getPoints(8),L(d),f=>(t<4?.22:.09)*(1-.9*f),()=>P(t%2?q:M),.1))}const Mt=t=>new n.Vector3(...t),A=(t,e,o,c=N,a=20)=>{const l=new n.CatmullRomCurve3(t.map(Mt));S.push(H(l.getPoints(a),c,s=>e*(1-.85*s*s),()=>P(o),e*.5))};A([[-2.6,14.6,-8],[-4.6,15.4,-7.6],[-5.6,14,-7.4],[-5.2,12.8,-7.2]],.2,M,L(d)),A([[1.6,16,-9],[3.4,16.8,-8.4],[4.9,15.8,-8]],.16,q,L(d)),A([[-2.8,13.6,-7],[-5.6,13.6,-7],[-6.2,11.6,-7.4],[-4.4,10.8,-7.6],[-2.8,11.8,-8]],.5,M,L(d));const W=()=>new n.Vector3(0,0,1);A([[-5.6,4.8,-2.4],[-6.95,2.6,-3.6],[-7.1,-.8,-4.6],[-6.6,-4.2,-4.4],[-5.7,-7.2,-3.9],[-5.9,-9.8,-4.2],[-5,-12.6,-4]],.15,M,W,30),A([[-6.5,2.2,-5.4],[-7.4,-1,-6.4],[-7,-5,-5.8],[-6.2,-8.5,-5.2],[-6.6,-11,-5.4]],.08,q,W,24),A([[5.8,4.6,-2.6],[7,2.2,-3.8],[6.95,-1.5,-4.6],[6.3,-4.8,-4.4],[6.4,-8,-4.6],[5.5,-10.8,-4.4]],.12,M,W,28);for(const t of[-1,1]){for(let e=0;e<6;e++){const o=t*(38+e*8+h()*4)*z,c=C(o)+.25,a=v(o,c,.22),l=v(o+t*.07,c-.7-h()*.5,.18),s=v(o+t*(.02+h()*.1),c-1.3-h()*.7,.2);A([a.toArray(),l.toArray(),s.toArray()],.075,q,N,8)}for(let e=0;e<4;e++){const o=t*(4+e*8+h()*4)*z,c=C(o);A([v(o,c+.5,.25).toArray(),v(o+t*.06,c,.16).toArray(),v(o+t*.12,c-.15-h()*.25,.12).toArray()],.05,q,N,6)}}for(const t of[-1,1])A([v(t*52*z,C(52*z)+.3,.3).toArray(),v(t*63*z,2.6,.55).toArray(),v(t*66*z,.2,.35).toArray(),v(t*73*z,-1.9,.5).toArray()],.09,M,N,12);for(let t=0;t<30;t++){const e=((t+h())/30*2-1)*70*z,o=C(e),c=Math.sign(e||1),a=[v(e,o-.15-h()*.2,.07),v(e+c*.09,o+.2,.2),v(e+c*.24,o+.8+h()*.8,.42)];S.push(H(a,N,l=>.06*(.15+l),()=>P(q,1.15),.03))}const qt=j(S),lt=y(qt,g({HAIR:1},n.DoubleSide),"hair");lt.castShadow=!0;const zt=j([st,E]);y(zt,g({HULL:".09"},n.BackSide),"hairEdge"),await _();let Y=2.4,V=-1,Q=!1,K=0,J=0,R=0,D=0,U=4;return{group:T,hair:lt,light({dir:t,key:e}={}){t&&B.uDir.value.copy(t).normalize(),e&&B.uKey.value.copy(e)},photo(t){Q=t,R=D=0},glance(t,e,o=2){R=t,D=e,U=o},update(t){if(Y-=t,Y<0&&!Q&&(V=0,Y=2.6+(Math.sin(Y*991+K*77)*.5+.5)*3),V>=0){V+=t;const o=V<.07?V/.07:1-(V-.07)/.14;B.uBlink.value=$(o,0,1),V>.21&&(V=-1,B.uBlink.value=0)}U-=t,U<0&&!Q&&(U=3,R=R?0:.12,D=D?0:.03);const e=1-Math.exp(-t*12);K+=(R-K)*e,J+=(D-J)*e,B.uGaze.value.set(K,J)}}}
