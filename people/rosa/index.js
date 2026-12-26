const B="varying vec3 vO,vN,vW,vON;void main(){vO=position;vON=normal;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",E=`uniform vec3 uCol,uDir,uKey;uniform float uBlink,uEdge,uRim;uniform sampler2D uFace;varying vec3 vO,vN,vW,vON;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);if(!gl_FrontFacing)N=-N;
 float hl=.5+.5*dot(N,uDir),lit=hl*hl+.14*max(N.y,0.),w=max(fwidth(lit),.015);vec3 c=uCol,kd=vec3(.60,.47,.50),km=vec3(.84,.77,.76);
#if KIND==0
 vec3 o=(vO-vec3(0.,EYE,0.))/HS;o.x/=WIDE;if(o.y<-1.)o.y=-1.+(o.y+1.)/SQ;
 vec2 uv=vec2((o.x+9.)/18.,(o.y+12.)/24.);vec3 t=texture2D(uFace,vec2(uv.x*.5+.5*uBlink,uv.y)).rgb,plain=texture2D(uFace,vec2(.04,.3)).rgb;
 c=mix(plain,t,smoothstep(.05,.4,vON.z)*step(-12.,o.y)*step(0.,o.z-1.));c*=1.-.2*smoothstep(-9.8,-11.8,o.y)*smoothstep(7.5,4.,o.z);
 kd=vec3(.76,.64,.63);km=vec3(.91,.86,.85);
#endif
#if KIND==2
 vec3 h=vO-vec3(0.,EYE+12.5,-2.2);float a=atan(h.x,h.z),r=length(h.xz);
 float ph=abs(a)*24.-h.y*1.5+2.5*sin(abs(a)*5.+h.y*.3),s=sin(ph),s2=sin(abs(a)*11.-h.y*.7);
#ifdef BUN
 s=sin(h.y*4.+a*5.+2.*sin(a*3.+h.x*.7));s2=sin(h.x*2.+h.y*1.4-h.z*2.5);
#endif
 float gl=smoothstep(.55,.95,lit+.12*s2);
#ifndef BUN
 float part=(1.-smoothstep(.07,.2,abs(h.x-.05*sin(h.y*3.))))*smoothstep(3.,5.,h.z)*(1.-smoothstep(-4.2,-3.,h.y));
#endif
c=mix(c,vec3(.032,.016,.015),gl*smoothstep(.35,.95,s));c=mix(c,vec3(.0035,.002,.003),smoothstep(.65,.98,-s)*.5);
#ifndef BUN
 c=mix(c,vec3(.17,.075,.048),part*.85);
#endif
#endif
#if KIND==3
 if(vON.z>.15){vec2 p=vO.xy-vec2(7.0,116.5);float d=9.;
  for(int i=0;i<5;i++){float a=float(i)*1.2566,b=a+.6283,e=a-.6283;vec2 T=vec2(sin(a),cos(a))*3.1,L=vec2(sin(e),cos(e))*1.3,R=vec2(sin(b),cos(b))*1.3;
   float s1=(T.x-L.x)*(p.y-L.y)-(T.y-L.y)*(p.x-L.x),s2=(R.x-T.x)*(p.y-T.y)-(R.y-T.y)*(p.x-T.x),s3=(-R.x)*(p.y-R.y)-(-R.y)*(p.x-R.x),s4=L.x*p.y-L.y*p.x;
   if(s1<0.&&s2<0.&&s3<0.&&s4<0.)d=0.;if(length(p)<1.32)d=0.;}
  if(d<1.)c=vec3(.44,.012,.022);}
 if(vO.y<95.6&&abs(vO.x)<18.)c*=1.-.12*smoothstep(0.,.8,sin(atan(vO.x,vO.z)*80.));
#endif
#if KIND==4
 c*=1.-.14*smoothstep(0.,.8,sin(atan(vO.x,vO.z+1.3)*70.));
#endif
#if KIND==5
 if(vO.y<1.7)c=vec3(.23,.17,.12);else c*=1.-.3*(1.-smoothstep(.12,.3,abs(vO.y-1.9)));
#endif
 vec3 o2=mix(c*kd,c*km,smoothstep(.20-w,.20+w,lit));o2=mix(o2,c*1.04,smoothstep(.46-w,.46+w,lit));
 float e=1.-abs(dot(N,V)),f=fwidth(e)+.01,side=dot(N,normalize(cross(vec3(0.,1.,0.),V)));
 o2+=uRim*mix(vec3(.55,.16,.25),vec3(.75,.46,.22),step(0.,side))*smoothstep(.62-f,.62+f,e)*smoothstep(.3,.6,abs(side));
 o2=mix(o2,c*vec3(.12,.07,.08),uEdge*smoothstep(.80-f,.80+f,e));
 gl_FragColor=vec4(o2*uKey,1.);
#include <colorspace_fragment>
}`;function M(t,m,c,n,l,v){return Object.entries(m.parts).reduce((f,[r,s])=>f.then(async()=>{const o=new t.BufferGeometry;o.setAttribute("position",new t.BufferAttribute(new Float32Array(c,s.pos,s.n*3),3)),o.setAttribute("normal",new t.InterleavedBufferAttribute(new t.InterleavedBuffer(new Int8Array(c,s.nor,s.n*4),4),3,0,!0)),o.setIndex(new t.BufferAttribute(new Uint16Array(c,s.idx,s.t*3),1)),o.computeBoundingSphere();const h=new t.Mesh(o,l[r]);h.name=r,h.castShadow=["skin","hair","bun","shirt","legs","shoes"].includes(r),v(r,h),await n()}),Promise.resolve())}function I(t,m,c){return(n,l,v=1,f=.5,r={})=>new t.ShaderMaterial({uniforms:{...m,uCol:{value:new t.Color(l)},uEdge:{value:v},uRim:{value:f}},defines:{KIND:n,...c,...r},vertexShader:B,fragmentShader:E,side:t.DoubleSide,toneMapped:!1})}const A=t=>({uFace:{value:null},uBlink:{value:0},uDir:{value:new t.Vector3(-.4,.5,.76).normalize()},uKey:{value:new t.Color(1,1,1)}});export async function build({THREE:t,renderer:m,phone:c=!0,rest:n=async()=>{}}){const l=e=>new URL(e,import.meta.url).href,[v,f,r]=await Promise.all([fetch(l("rosa.json")).then(e=>e.json()),fetch(l("rosa.bin")).then(e=>e.arrayBuffer()),import("./head/head.js").catch(()=>import("./tries/z/head.js")).then(e=>e.buildHead)]);await n();const s=A(t),o=I(t,s,{}),h={shirt:o(3,"#eee5d2",.75,.4),collar:o(4,"#e6dcc8",.5,.2),legs:o(1,"#2c2a37",.8,.55),shoes:o(5,"#e9e2d6",.8,.3),ankles:o(1,"#dba380",.7,.2),neckbase:o(1,"#d29b79",0,0),necklace:o(1,"#e8bd62",0,0),handL:o(1,"#dba380",.7,.25),handR:o(1,"#dba380",.7,.25)},g=new t.Group,u=new t.Group,x=new t.Group,d=new t.Group;g.add(u),u.add(x,d),d.position.set(0,138,-1.6),await M(t,v,f,n,h,(e,a)=>(e==="shirt"||e==="collar"?x:u).add(a));const p=await r({THREE:t,rest:n});d.add(p.group),p.light({dir:s.uDir.value});let i=null;try{const{buildBag:e}=await import("./purse.js");i=await e({phone:c}),i.set({hang:1,open:0},!0),i.step(1/60);const a=new t.Group;a.position.set(17,130.9,1.4),a.rotation.set(0,1,0),a.add(i.group),i.group.position.set(0,-i.grip.position.y,0),u.add(a),i.hold=a}catch(e){console.warn("rosa: no purse",e),i=null}await n();let y=-1,N=0,O=!1;const R=e=>e*e*(3-2*e),D=e=>R(Math.min(1,Math.max(0,Math.min(e*3,(1-e)*3)))),k=(e,a)=>{N=a;const b=y>=0?(a-y)/4:2,w=b<1?D(b):0;b>=1&&(y=-1);const z=Math.sin(a*1.7);x.scale.set(1,1,1+.006*z),d.position.y=138+.08*z,p.update(e,a),O?(d.rotation.set(0,0,0),u.rotation.set(0,0,0)):(d.rotation.set(0,.22*w,-.1*w),u.rotation.set(0,-.55*w,.008*Math.sin(a*.6))),i&&i.step(e)};return k(0,0),{group:g,update:k,act(){return y=N,4},photo(e){O=e,p.photo(e)},look:[0,143,0],from:[28,148,120],bag:i,head:p}}
