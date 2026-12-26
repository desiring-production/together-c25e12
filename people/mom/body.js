export async function buildBody({THREE:e,rest:b=async()=>{}}){const v=await fetch(new URL("body.bin",import.meta.url).href).then(t=>t.arrayBuffer());await b();const f=new DataView(v).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(v,4,f))),x=4+f,i=(t,o)=>new t(v,x+n[o][0],n[o][1]),w=(t,o)=>{const y=t.length/4,g=new Float32Array(y*3);for(let l=0;l<y;l++)for(let u=0;u<3;u++)g[l*3+u]=t[l*4+u]/o;return new e.BufferAttribute(g,3)},a={uDir:{value:new e.Vector3(-.45,.55,.7).normalize()},uKey:{value:new e.Color(1,1,1)},uBreath:{value:0}},A=`varying vec3 vN,vW;varying vec4 vC;attribute vec4 tint;uniform float uBreath;
void main(){vec3 p=position;float b=smoothstep(88.,112.,p.y)*(1.-smoothstep(118.,134.,p.y));p+=normal*b*uBreath;vC=tint;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);
#ifdef HULL
w.xyz+=vN*HULL*clamp(length(w.xyz-cameraPosition)/300.,.3,1.6);
#endif
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,N=`varying vec3 vN,vW;varying vec4 vC;uniform vec3 uDir,uKey;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
#ifdef HULL
float s=dot(N,normalize(cross(vec3(0.,1.,0.),V)));gl_FragColor=vec4(mix(vec3(.03,.008,.01),s<0.?vec3(1.,.70,.35):vec3(1.,.27,.43),smoothstep(.6,.85,abs(s))*.55)*mix(vec3(1.),uKey,.4),1.);
#else
if(!gl_FrontFacing)N=-N;float h=.5+.5*dot(N,uDir),lit=h*h,w=max(fwidth(lit)*1.2,.015),f=1.-abs(dot(N,V));vec3 c=pow(vC.rgb,vec3(2.2));
vec3 cloth=c*(.62+.26*smoothstep(.26-w,.26+w,lit)+.26*smoothstep(.58-w,.58+w,lit))+c*.55*smoothstep(.55,.95,f)*smoothstep(.2,.7,lit),skin=c*(.80+.12*smoothstep(.14-w,.14+w,lit)+.10*smoothstep(.42-w,.42+w,lit));
gl_FragColor=vec4(mix(cloth,skin,vC.a)*uKey,1.);
#endif
#include <colorspace_fragment>
}`,d=(t,o)=>new e.ShaderMaterial({uniforms:a,vertexShader:A,fragmentShader:N,defines:t,side:o,toneMapped:!1}),r=new e.BufferGeometry;r.setAttribute("position",w(i(Int16Array,"p"),200)),r.setAttribute("normal",w(i(Int8Array,"n"),127)),r.setAttribute("tint",new e.BufferAttribute(i(Uint8Array,"c"),4,!0)),r.setIndex(new e.BufferAttribute(i(Uint16Array,"i"),1));const p=new e.Group,s=new e.Mesh(r,d({},e.DoubleSide)),m=new e.Mesh(r,d({HULL:".22"},e.BackSide));s.name="dress",s.castShadow=!0,m.name="edge",s.frustumCulled=m.frustumCulled=!1;const c=new e.Group,[M,B,C]=n.turn;c.position.fromArray(n.neck),c.quaternion.setFromRotationMatrix(new e.Matrix4().set(...M,0,...B,0,...C,0,0,0,0,1)),p.add(s,m,c);let h=0;return{group:p,headAt:c,skinNeck:!0,grip:n.grip,light({dir:t,key:o}={}){t&&a.uDir.value.copy(t).normalize(),o&&a.uKey.value.copy(o)},update(t){h+=t,a.uBreath.value=.16*Math.sin(h*1.5)}}}
