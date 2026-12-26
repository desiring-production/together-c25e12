export async function buildHead({THREE:t,rest:w=async()=>{}}){const p=e=>new URL(e,import.meta.url).href,g=new t.TextureLoader,[x,A,S]=await Promise.all([fetch(p("head.bin")).then(e=>e.arrayBuffer()),g.loadAsync(p("face.webp")),g.loadAsync(p("hair.webp"))]);await w();for(const e of[A,S])e.colorSpace=t.SRGBColorSpace,e.flipY=!1,e.anisotropy=4;const B=new DataView(x).getUint32(0,!0),M=JSON.parse(new TextDecoder().decode(new Uint8Array(x,4,B))),P=4+B,r={uMap:{value:A},uHair:{value:S},uDir:{value:new t.Vector3(-.3,.45,.84).normalize()},uKey:{value:new t.Color(1,1,1)},uBlink:{value:0},uGaze:{value:new t.Vector2}},z=`attribute vec3 color;varying vec3 vN,vW,vC,vP;varying vec2 vU;
void main(){vC=color;vU=uv;vP=position;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);
#ifdef HULL
w.xyz+=vN*.07;
#endif
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,N=`varying vec3 vN,vW,vC,vP;varying vec2 vU;uniform sampler2D uMap,uHair;uniform vec3 uDir,uKey;uniform float uBlink;uniform vec2 uGaze;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
float fill(float d){float w=max(fwidth(d),.004);return smoothstep(-w,w,d);}
vec3 eye(vec3 c,vec2 p){
  float s=p.x<0.?-1.:1.;vec2 q=vec2((p.x-s*2.9)*s,p.y-13.3);      // q.x grows outward
  float a=1.36,u=clamp(q.x/a,-1.,1.),k=max(1.-u*u,0.);
  float bot=-.29*pow(k,.95)+.09*u,top=.57*pow(k,.62)+.15*u-.01;top=mix(top,bot+.03,uBlink);
  if(abs(q.x)<a+.45&&abs(q.y)<1.2){
    float in_=fill(top-q.y)*fill(q.y-bot)*fill(a-abs(q.x));
    vec3 w=lin(vec3(.95,.91,.89));w*=1.-.30*smoothstep(top-.42,top,q.y);w*=1.-.18*smoothstep(.55,1.,abs(u));
    vec2 ic=vec2(-.03+uGaze.x*s*1.6,.11+uGaze.y*1.2),d=q-ic;float r=length(d);
    vec3 ir=mix(lin(vec3(.63,.37,.18)),lin(vec3(.36,.18,.08)),smoothstep(.0,.55,-d.y*-1.+.2));ir=mix(ir,lin(vec3(.17,.08,.04)),fill(r-.54));ir=mix(ir,lin(vec3(.05,.025,.02)),fill(.28-r));
    w=mix(w,ir,fill(.64-r));
    vec2 g=p-vec2(s*2.9+ic.x*s,13.3+ic.y);w=mix(w,vec3(1.),fill(.15-length(g-vec2(-.2,.2))));w=mix(w,vec3(.8),fill(.065-length(g-vec2(.22,-.2))));
    c=mix(c,w,in_);
    float lw=.11+.09*smoothstep(-.4,1.,u);
    float lash=fill(lw-abs(q.y-top-lw*.45))*fill(a+.02-abs(q.x));
    c=mix(c,lin(vec3(.17,.08,.05)),lash);
    float fx=(q.x-a*.9)/.42;if(fx>0.&&fx<1.)c=mix(c,lin(vec3(.17,.08,.05)),fill(.09*(1.-fx)-abs(q.y-(.13+mix(top-.13,.0,uBlink)*0.+ (uBlink>.5?-.05:.06)+.3*fx))));
    c=mix(c,lin(vec3(.66,.40,.34)),.6*fill(.045-abs(q.y-bot+.02))*fill(a*.9-abs(q.x)));
  }
  return c;
}
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
#ifdef HULL
gl_FragColor=vec4(lin(vec3(.40,.18,.14))*mix(vec3(1.),uKey,.4),1.);
#else
if(!gl_FrontFacing)N=-N;
float hl=.5+.5*dot(N,uDir),lit=hl*hl,w=max(fwidth(lit)*1.5,.04),nv=abs(dot(N,V)),rim=smoothstep(.55,.82,1.-nv);
vec3 c;float a=1.;
#ifdef HAIR
vec4 t=texture2D(uHair,vU);if(t.a<.45)discard;
float lum=pow(t.r,1./2.2)*1.0;lum=pow(t.r,.4545)*1.28;
c=lin(vC*lum)*(.80+.28*smoothstep(.40-w,.40+w,lit)+.30*smoothstep(.72-w,.72+w,lit));
float band=exp(-pow((vP.y-20.3+.35*sin(vP.x*2.3))/.75,2.))+.6*exp(-pow((vP.y-4.5+.8*sin(vP.x*1.7))/1.6,2.));
c+=lin(vec3(.55,.36,.2))*band*.30*smoothstep(.8,1.15,lum);
c+=lin(vec3(1.,.72,.42))*rim*.16;
#elif defined(GLASS)
c=lin(vC)*(.9+.25*smoothstep(.4,.6,lit));
#elif defined(LENS)
float g=vU.x*.8+vU.y;float s=fill(.05-abs(g-1.22))+.6*fill(.022-abs(g-1.07));c=vec3(1.);a=s*.16+.015;
#else
c=texture2D(uMap,vU).rgb*lin(vC);
if(vP.z>7.&&vP.y>11.&&vP.y<15.)c=eye(c,vP.xy);
c*=mix(vec3(.90,.80,.79),vec3(1.),smoothstep(.20-w,.20+w,lit))*(1.+.05*smoothstep(.66-w,.66+w,lit));
c+=lin(vec3(1.,.66,.48))*rim*.17;
#endif
gl_FragColor=vec4(c*uKey,a);
#endif
#include <colorspace_fragment>
}`,v=(e,i=t.FrontSide,a={})=>new t.ShaderMaterial({uniforms:r,vertexShader:z,fragmentShader:N,defines:e,side:i,toneMapped:!1,...a}),u=e=>{const i=M[e],a=(s,q)=>new s(x,P+i[q][0],i[q][1]),l=new t.BufferGeometry,G=a(Int16Array,"p");return l.setAttribute("position",new t.BufferAttribute(Float32Array.from(G,s=>s/400),3)),l.setAttribute("normal",new t.BufferAttribute(Float32Array.from(a(Int8Array,"n"),s=>s/127),3)),l.setAttribute("uv",new t.BufferAttribute(a(Uint16Array,"u"),2,!0)),l.setAttribute("color",new t.BufferAttribute(a(Uint8Array,"c"),3,!0)),l.setIndex(new t.BufferAttribute(a(Uint16Array,"i"),1)),l},U=new t.Group,f=(e,i,a)=>{const l=new t.Mesh(e,i);return l.name=a,l.frustumCulled=!1,U.add(l),l},D=u("skin"),C=f(D,v({},t.DoubleSide),"skin");await w();const k=f(u("hair"),v({HAIR:1},t.DoubleSide),"hair");k.castShadow=!0,await w(),f(u("glasses"),v({GLASS:1},t.DoubleSide),"glasses"),f(u("lens"),v({LENS:1},t.FrontSide,{transparent:!0,depthWrite:!1}),"lens");let d=2.2,o=-1,y=!1,h=0,b=0,n=0,c=0,m=4;return{group:U,hair:k,skin:C,light({dir:e,key:i}={}){e&&r.uDir.value.copy(e).normalize(),i&&r.uKey.value.copy(i)},photo(e){y=e,n=c=0,e&&(o=-1,r.uBlink.value=0)},glance(e,i,a=2){n=e,c=i,m=a},update(e){if(d-=e,d<0&&!y&&(o=0,d=2.4+Math.random()*3),o>=0){o+=e;const a=o<.07?o/.07:1-(o-.07)/.14;r.uBlink.value=Math.max(0,Math.min(1,a)),o>.21&&(o=-1,r.uBlink.value=0)}m-=e,m<0&&!y&&(m=3,n=n?0:.1,c=c?0:.02);const i=1-Math.exp(-e*12);h+=(n-h)*i,b+=(c-b)*i,r.uGaze.value.set(h,b)}}}
