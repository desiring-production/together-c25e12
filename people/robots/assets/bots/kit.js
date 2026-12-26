import*as l from"three";import{mergeGeometries as h}from"three/addons/utils/BufferGeometryUtils.js";export{l as T};export const V=(e,o,i)=>new l.Vector3(e,o,i),clamp=(e,o=0,i=1)=>Math.max(o,Math.min(i,e)),mix=(e,o,i)=>e+(o-e)*i,ease=e=>e*e*(3-2*e),hash=e=>{const o=Math.sin(e*127.1)*43758.5453;return o-Math.floor(o)};export function createKit({phone:e=!1}={}){const o={glow:{value:0},day:{value:1},moon:{value:0}},i=[];function m({tint:r=null,tintRough:u,soft:a=null,softness:n=2.2,glows:t=!1,baked:s=!0,...g}){const f=new l.MeshPhysicalMaterial({roughness:.32,metalness:0,...g});return f.onBeforeCompile=c=>{o.wire?.(c),s&&(Object.assign(c.uniforms,{uGlow:o.glow,uMoon:o.moon,uTint:{value:new l.Color(r??0)},uTintRough:{value:u??f.roughness},uSoft:{value:new l.Color(a??0)},uSoftness:{value:n}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 bake; varying vec4 vBake;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBake = bake;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vBake; uniform float uGlow, uMoon, uTintRough, uSoftness; uniform vec3 uTint, uSoft;`).replace("#include <color_fragment>",`#include <color_fragment>
${r==null?"":"diffuseColor.rgb = mix(diffuseColor.rgb, uTint, vBake.b);"}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${r==null?"":"roughnessFactor = mix(roughnessFactor, uTintRough, vBake.b);"}`).replace("#include <aomap_fragment>",`
          float bAO = vBake.r; reflectedLight.indirectDiffuse *= mix(vec3(bAO), vec3(1.0), diffuseColor.rgb * bAO * 0.6); float bNV = saturate(dot(normal, normalize(vViewPosition)));
          reflectedLight.indirectSpecular *= saturate(pow(bNV + bAO, exp2(-16.0 * material.roughness - 1.0)) - 1.0 + bAO); reflectedLight.directDiffuse *= mix(1.0, bAO, 0.35);
          ${a==null?"":`float thin = exp(-vBake.g * uSoftness); vec3 through = vec3(0.0);
          #if NUM_DIR_LIGHTS > 0
            through += directionalLights[0].color * pow(saturate(0.35 - 0.65 * dot(normal, directionalLights[0].direction)), 1.5) * 0.5;
          #endif
          #ifdef USE_ENVMAP
            through += getIBLIrradiance(-normal) * RECIPROCAL_PI;
          #endif
          reflectedLight.indirectDiffuse += uSoft * through * thin;`}
          if (uMoon > 0.0) { float sky = saturate(dot(normal, (viewMatrix * vec4(0.33, 0.9, -0.28, 0.0)).xyz)), edge = 1.0 - bNV; totalEmissiveRadiance += uMoon * vec3(0.26, 0.4, 0.78) * (edge * edge * (0.25 + 0.75 * sky) + 0.2 * sky * sky) * bAO * (0.35 + 1.6 * diffuseColor.rgb); }
          ${t?"totalEmissiveRadiance += uGlow * vBake.a * mix(vec3(0.17, 0.74, 0.004), vec3(0.36, 0.86, 0.012), vBake.g) * (0.22 + 0.78 * bNV * bNV) * (0.3 + 0.7 * bAO);":""}`))},f.customProgramCacheKey=()=>[s,r==null,a==null,t].join(),i.push(f),f}function d(r){const u=r.map(([a,n])=>{const t=a.clone();n&&t.applyMatrix4(n);for(const s of Object.keys(t.attributes))["position","normal","uv","bake"].includes(s)||t.deleteAttribute(s);return t.index||t.setIndex([...Array(t.attributes.position.count).keys()]),t});return h(u)}return{T:l,V,clamp,mix,ease,hash,phone:e,look:o,mats:i,plastic:m,merge:d,bare:(r,u=[255,255,0,255])=>{const a=r.attributes.position.count,n=new Uint8Array(a*4);for(let t=0;t<a;t++)n.set(u,t*4);return r.setAttribute("bake",new l.BufferAttribute(n,4,!0)),r},mesh:(r,u,a)=>{const n=new l.Mesh(r,u);return n.castShadow=n.receiveShadow=!u.transparent,a?.add(n),n}}}
