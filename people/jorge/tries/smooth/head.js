export async function buildHead({THREE:n,rest:g=async()=>{}}){const z=e=>new URL(e,import.meta.url).href,[A,l]=await Promise.all([fetch(z("head.bin")).then(e=>e.arrayBuffer()),new n.TextureLoader().loadAsync(z("face.webp"))]);await g(),l.colorSpace=n.SRGBColorSpace,l.anisotropy=8,l.flipY=!1,l.wrapS=n.RepeatWrapping;const I=new DataView(A).getUint32(0,!0),c=JSON.parse(new TextDecoder().decode(new Uint8Array(A,4,I))),H=4+I,s=(e,t)=>new e(A,H+c[t][0],c[t][1]),u={uMap:{value:l},uDir:{value:new n.Vector3(-.3,.42,.86).normalize()},uKey:{value:new n.Color(1,1,1)},uBlink:{value:0}},V=`varying vec3 vN, vW, vO; varying vec2 vU; varying vec4 vC; uniform float uBlink;
#ifdef LID
attribute vec3 lid;
#endif
#ifdef HAIR
attribute vec4 tint;
#endif
void main(){ vec3 p = position;
#ifdef LID
  p += lid * 8.19175 * uBlink;
#endif
#ifdef HAIR
  vC = tint;
#endif
  vU = uv; vO = normalize(normal);
  vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,L=`varying vec3 vN, vW, vO; varying vec2 vU; varying vec4 vC; uniform sampler2D uMap; uniform vec3 uDir, uKey; uniform float uSide;
void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vW);
  if (!gl_FrontFacing) N = -N;
  float nl = dot(N, uDir), wrap = clamp((nl + .55) / 1.55, 0., 1.), ndv = clamp(dot(N, V), 0., 1.), kind = 0.; vec3 warm = vec3(.56, .43, .39), alb;
#if defined(EYE)
  vec3 q = normalize(vO); float ang = acos(clamp(dot(q, normalize(vec3(-uSide * .035, -.02, 1.))), -1., 1.));
  vec3 iris = vec3(.030, .013, .007) + vec3(.095, .038, .014) * smoothstep(.45, 0., q.y + .25) * smoothstep(.18, .34, ang);
  alb = mix(vec3(.66, .62, .60), iris, smoothstep(.57, .53, ang)); alb *= 1. - .6 * exp(-pow((ang - .55) / .035, 2.)); if (ang < .24) alb = vec3(.006);
  alb *= 1. - .45 * smoothstep(.05, .42, q.y); warm = vec3(.55, .52, .55);
#elif defined(HAIR)
  alb = pow(vC.rgb, vec3(2.2)); kind = 1.; warm = vec3(.55, .52, .55);
#else
  alb = texture2D(uMap, vec2(vU.x * 1.5, vU.y)).rgb;
#endif
  vec3 col = alb * (warm + wrap * (vec3(1.08, 1.02, .95) - warm));
  float h = clamp(dot(N, normalize(uDir + V)), 0., 1.);
#ifndef EYE
  col += kind > .5 ? .030 * pow(h, 14.) : .050 * pow(h, 22.);
  vec3 sn = normalize((viewMatrix * vec4(N, 0.)).xyz);
  col += pow(1. - ndv, 3.) * smoothstep(-.35, .55, sn.x * .9 + sn.y * .45) * (alb * .6 + .05) * vec3(1., .82, .62) * 1.1;
#endif
  col *= uKey;
#ifdef EYE
  col += smoothstep(.985, .993, dot(q, normalize(vec3(-.20, .17, 1.)))) * .95 + smoothstep(.992, .996, dot(q, normalize(vec3(.16, -.13, 1.)))) * .25;
#endif
  gl_FragColor = vec4(col, 1.);
#include <colorspace_fragment>
}`,x=(e,t=n.FrontSide,a={})=>new n.ShaderMaterial({uniforms:{...u,uSide:{value:0},...a},vertexShader:V,fragmentShader:L,defines:e,side:t,toneMapped:!1}),v=(e,t,a)=>{const F=s(e,t),q=F.length/4,G=new Float32Array(q*3);for(let h=0;h<q;h++)for(let b=0;b<3;b++)G[h*3+b]=F[h*4+b]/a;return new n.BufferAttribute(G,3)},o=new n.BufferGeometry;o.setAttribute("position",v(Int16Array,"p",400)),o.setAttribute("normal",v(Int8Array,"n",127)),o.setAttribute("uv",new n.BufferAttribute(s(Uint16Array,"u"),2,!0)),o.setAttribute("lid",v(Int16Array,"l",32767)),o.setIndex(new n.BufferAttribute(s(Uint16Array,"i"),1));const k=o.attributes.lid;for(let e=0;e<k.array.length;e++)k.array[e]*=32767/4e3/8.19175;const D=x({LID:1}),r=new n.Mesh(o,D);r.name="head",await g();const f=new n.BufferGeometry;f.setAttribute("position",v(Int16Array,"hp",400)),f.setAttribute("normal",v(Int8Array,"hn",127)),f.setAttribute("tint",new n.BufferAttribute(s(Uint8Array,"hc"),4,!0)),f.setIndex(new n.BufferAttribute(s(Uint16Array,"hi"),1));const M=new n.Mesh(f,x({HAIR:1},n.DoubleSide));M.name="hair",r.add(M);const O=new n.SphereGeometry(c.er,24,16);c.eyes.forEach((e,t)=>{const a=new n.Mesh(O,x({EYE:1},n.FrontSide,{uSide:{value:t?1:-1}}));a.position.fromArray(e),a.name="eye",r.add(a)});let p=2.4,i=-1,S=!1,w=0,B=0,d=0,m=0,y=4,U=0;const E=e=>{if(p-=e,p<0&&!S&&(i=0,p=2.6+(Math.sin(p*991+w*77)*.5+.5)*3),i>=0){i+=e;const a=i<.07?i/.07:1-(i-.07)/.14;u.uBlink.value=Math.max(0,Math.min(1,a)),i>.21&&(i=-1,u.uBlink.value=0)}y-=e,y<0&&!S&&(y=3,d=d?0:.1,m=m?0:.03);const t=1-Math.exp(-e*12);w+=(d-w)*t,B+=(m-B)*t},N=e=>{for(const t of e.children)t.name==="eye"&&t.rotation.set(-B,w,0)},R=e=>{e.onBeforeRender=()=>N(e);const t=e.clone;return e.clone=function(a){return R(t.call(this,a))},e};R(r);const C=new n.Group;return C.add(r),r.traverse(e=>{e.frustumCulled=!1}),await g(),{group:C,neck:c.neck,hair:M,skin:r,material:D,light({dir:e,key:t}={}){e&&u.uDir.value.copy(e).normalize(),t&&u.uKey.value.copy(t)},photo(e){S=e,d=m=0},glance(e,t,a=2){d=e,m=t,y=a},update(e,t){E(e||0),N(r)},tick(e){const t=Math.min(.1,e-U);t<.004||(U=e,E(t))}}}
