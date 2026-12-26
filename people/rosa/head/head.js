const N="varying vec3 vO,vN,vW,vON;void main(){vO=position;vON=normal;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",b=`uniform vec3 uCol,uDir,uKey;uniform float uBlink,uEdge,uRim;uniform sampler2D uFace;varying vec3 vO,vN,vW,vON;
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
}`;function O(e,u,a,s,f,l){return Object.entries(u.parts).reduce((n,[i,c])=>n.then(async()=>{const r=new e.BufferGeometry;r.setAttribute("position",new e.BufferAttribute(new Float32Array(a,c.pos,c.n*3),3)),r.setAttribute("normal",new e.InterleavedBufferAttribute(new e.InterleavedBuffer(new Int8Array(a,c.nor,c.n*4),4),3,0,!0)),r.setIndex(new e.BufferAttribute(new Uint16Array(a,c.idx,c.t*3),1)),r.computeBoundingSphere();const v=new e.Mesh(r,f[i]);v.name=i,v.castShadow=["skin","hair","bun","shirt","legs","shoes"].includes(i),l(i,v),await s()}),Promise.resolve())}function z(e,u,a){return(s,f,l=1,n=.5,i={})=>new e.ShaderMaterial({uniforms:{...u,uCol:{value:new e.Color(f)},uEdge:{value:l},uRim:{value:n}},defines:{KIND:s,...a,...i},vertexShader:N,fragmentShader:b,side:e.DoubleSide,toneMapped:!1})}const B=e=>({uFace:{value:null},uBlink:{value:0},uDir:{value:new e.Vector3(-.4,.5,.76).normalize()},uKey:{value:new e.Color(1,1,1)}});export async function buildHead({THREE:e,rest:u=async()=>{}}){const a=t=>new URL(t,import.meta.url).href,[s,f,l]=await Promise.all([fetch(a("head.json")).then(t=>t.json()),fetch(a("head.bin")).then(t=>t.arrayBuffer()),new e.TextureLoader().loadAsync(a("face.webp"))]);l.colorSpace=e.SRGBColorSpace,l.anisotropy=4,await u();const n=B(e);n.uFace.value=l;const i=z(e,n,{EYE:s.eye.toFixed(2),HS:s.hs.toFixed(3),SQ:s.sq.toFixed(3),WIDE:s.wide.toFixed(3)}),c={skin:i(0,"#dba380",.8,.22),hair:i(2,"#1a1013",.6,.2),bun:i(2,"#1a1013",.6,.3,{BUN:1}),wisps:i(2,"#1a1013",0,0),studs:i(1,"#f0d38a",0,0)},r=new e.Group,v=new e.Group;r.add(v),await O(e,s,f,u,c,(t,o)=>v.add(o));let h=!1,d=0,m=0,p=0,x=0,w=0,g=0;return{group:r,update(t,o){g=o,o>w&&(p=x=0);const y=Math.min(1,t*5);d+=(p-d)*y,m+=(x-m)*y,v.rotation.set(h?0:-m*.25+.015*Math.sin(o*.53),h?0:d*.4+.07*Math.sin(o*.31)*Math.sin(o*.13),h?0:.035+.02*Math.sin(o*.4)),n.uBlink.value=!h&&o%4.3<.13?1:0},photo(t){h=t,p=x=d=m=0},glance(t,o,y=2){p=t,x=o,w=g+y},light({dir:t,key:o}={}){t&&n.uDir.value.copy(t).normalize(),o&&n.uKey.value.copy(o)}}}
