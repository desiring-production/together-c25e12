const w=new Map;export const loadDadHead=(f,n=!1)=>{const i=String(f||new URL(n?"./dadhead-phone.bin":"./dadhead.bin",import.meta.url));return w.has(i)||w.set(i,fetch(i).then(t=>t.ok?t.arrayBuffer():n&&!f?loadDadHead():Promise.reject(new Error("no dad head file")))),w.get(i)};export async function buildDadHead(f,{phone:n=!1,url:i}={}){const t=f,u=await loadDadHead(i,n),y=new DataView(u).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(u,4,y))),S=4+y,c=(e,[a,r])=>new e(u,S+a,r/e.BYTES_PER_ELEMENT),p=async(e,a)=>{const r=new t.Texture(await createImageBitmap(new Blob([c(Uint8Array,s.tex[e])],{type:"image/jpeg"}),{colorSpaceConversion:"none"}));return r.flipY=!1,a&&(r.colorSpace=t.SRGBColorSpace),r.generateMipmaps=!0,r.minFilter=t.LinearMipmapLinearFilter,r.anisotropy=n?2:4,r.needsUpdate=!0,r},[B,_,D]=await Promise.all([p("color",!0),p("bump"),p("aux")]),v=new t.MeshStandardMaterial({map:B,bumpMap:_,bumpScale:n?.05:.07,roughness:1,metalness:0});v.onBeforeCompile=e=>{e.uniforms.stubble={value:D},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAt = position / 2.7;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt; uniform sampler2D stubble;
float h3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
 return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`).replace("#include <map_fragment>",`#include <map_fragment>
{ vec3 d = sqrt(max(diffuseColor.rgb, 0.)); float l = dot(d, vec3(.30, .55, .15)); vec3 c = d - l;   /* his skin in this kitchen: a cooler tan, the pink kept */
  float orange = clamp((d.r - d.b) * 2.4 - .35, 0., 1.); c *= mix(vec3(1.), vec3(.74, .80, .66), orange); d = (l + c) * vec3(1., 1.012, .955); diffuseColor.rgb = d * d; }
float st = texture2D(stubble, vMapUv).r; vec3 q = vAt + 40.; float near = 1. - smoothstep(.45, 1.5, length(fwidth(vAt * 50.)));
float g1 = n3(q * vec3(24., 15., 24.)), g2 = .6 * n3(q * vec3(74., 46., 74.) + 3.1) + .4 * n3(q * vec3(113., 66., 113.) + 5.), g3 = .6 * n3(q * vec3(82., 50., 82.) + 7.3) + .4 * n3(q * vec3(121., 70., 121.) + 1.7);     /* salt and pepper: soft clumps, dark hairs, silver ones */
diffuseColor.rgb *= 1. + st * (.20 * (g1 - .5) - mix(.06, .36 * smoothstep(.40, .90, g2), near));
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.50, .475, .44), st * mix(.12, .36 * smoothstep(.40, .90, g3), near));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(texture2D(stubble, vMapUv).g, .88, st);`)};const k={value:new t.Matrix3},h=new t.MeshStandardMaterial({color:16777215,roughness:.16,metalness:0,envMapIntensity:.35});h.onBeforeCompile=e=>{e.uniforms.turn=k,e.uniforms.irisR={value:.295/s.marks.ball},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vE;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vE; uniform mat3 turn; uniform float irisR;
float eh(float n){ return fract(sin(n * 91.7) * 4373.1); }
float en(float x, float w){ float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(eh(mod(i, w)), eh(mod(i + 1., w)), f); }
float eyeWet;`).replace("#include <map_fragment>",`
vec3 ed = normalize(vE), eo = turn * ed; float er = ed.z > 0. ? length(ed.xy) / irisR : 9., ea = (atan(ed.y, ed.x) / 6.28318 + .5), aa = fwidth(er) + .012;
float sp = .6 * en(ea * 46., 46.) + .4 * en(ea * 113., 113.), side = abs(eo.x);
vec3 white = mix(vec3(.25, .185, .15), vec3(.20, .085, .062), smoothstep(.27, .62, side));
vec3 iris = mix(vec3(.070, .034, .016), vec3(.036, .018, .010), smoothstep(.45, .95, er)) * (.72 + .55 * sp);
iris = mix(iris, vec3(.095, .046, .019), (1. - smoothstep(.40, .66, er)) * .45 * sp);
iris *= 1. - .82 * smoothstep(.80, 1., er);
vec3 ec = mix(vec3(.0035, .0028, .0026), iris, smoothstep(.40 - aa, .44 + aa, er));
ec = mix(ec, white, smoothstep(.965 - aa, 1.02 + aa * 1.6, er));
float lid = smoothstep(-.10, .26, eo.y + .12 * side); ec *= mix(1., .22, lid);           /* the lid's shadow */
ec *= mix(1., .82, smoothstep(-.05, -.28, eo.y));
diffuseColor.rgb = ec; eyeWet = 1. - smoothstep(.95, 1.05, er);`).replace("#include <opaque_fragment>",`
{ vec2 g = (eo.xy - vec2(-.050, .112)) / vec2(.075, .036); float w = 1. - smoothstep(.55, 1.15, length(g + .16 * vec2(g.y * g.y, 0.))); 
  outgoingLight += vec3(.62, .64, .66) * w * .85 * step(0., eo.z) + vec3(.30, .20, .13) * eyeWet * .10 * smoothstep(.05, -.22, eo.y) * smoothstep(.45, .8, er); }
#include <opaque_fragment>`)};const A=new t.MeshBasicMaterial({color:1838346});v.name="dad-skin",h.name="dad-eye",A.name="dad-dark";const o=new t.Group,g=[],m=s.meshes.desk;o.name="dadHead";const x=e=>{const a=new t.BufferGeometry;a.setAttribute("position",new t.BufferAttribute(c(Float32Array,e.p),3));const r=c(Int8Array,e.n),b=new Float32Array(r.length);for(let d=0;d<b.length;d++)b[d]=r[d]/127;return a.setAttribute("normal",new t.BufferAttribute(b,3)),e.uv&&a.setAttribute("uv",new t.BufferAttribute(c(Float32Array,e.uv),2)),e.close&&(a.morphAttributes.position=[new t.BufferAttribute(c(Float32Array,e.close),3)],a.morphTargetsRelative=!0),a.setIndex(new t.BufferAttribute(c(Uint16Array,e.i),1)),a},l=new t.Mesh(x(m.skin),v);l.name="dad-skin",l.castShadow=l.receiveShadow=!0,l.updateMorphTargets(),o.add(l);const E=x(m.eye);for(const[e,a]of[["left",s.marks.eyeL],["right",s.marks.eyeR]]){const r=new t.Mesh(E,h);r.name="dad-eye-"+e,r.position.fromArray(a),g.push(r),o.add(r)}if(m.mouth){const e=new t.Mesh(x(m.mouth),A);e.name="dad-mouth",o.add(e)}o.userData.marks=s.marks;const M=0,C=.085;return o.userData.look=(e=0,a=0)=>{g.forEach(r=>{r.rotation.set(-a-C,e,0),r.updateMatrix()}),k.value.setFromMatrix4(g[0].matrix)},o.userData.blink=(e=0)=>{l.morphTargetInfluences[0]=M+e*(1-M)},o.userData.blink(0),o.userData.look(0,0),o}
