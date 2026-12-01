/* ---------- Kazı duvarları için katmanlı kesit (sod, üst toprak, kil, kum, kaya bantları) ---------- */
{const g=tMesh.geometry,a=new Float32Array(N*N);g.setAttribute('h0a',new THREE.BufferAttribute(a,1));scene.traverse(o=>{if(o.isMesh&&o.material===soilMat&&o.geometry!==g)o.geometry.setAttribute('h0a',g.attributes.h0a)});}
function h0Sync(){const a=tMesh.geometry.attributes.h0a;a.array.set(T.h0);a.needsUpdate=true}
h0Sync();
soilMat.onBeforeCompile=sh=>{
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float h0a;varying float vDep;varying float vNy;varying vec2 vWxz;')
    .replace('#include <fog_vertex>','#include <fog_vertex>\n{vec4 wp_=modelMatrix*vec4(transformed,1.0);vDep=h0a-wp_.y;vNy=normalize(mat3(modelMatrix)*objectNormal).y;vWxz=wp_.xz;}');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vDep;varying float vNy;varying vec2 vWxz;')
    .replace('#include <color_fragment>',`#include <color_fragment>
  {float sl=1.0-clamp(vNy,0.0,1.0);float wb=smoothstep(0.28,0.55,sl)*smoothstep(0.12,0.3,vDep);
   if(wb>0.0){float d=vDep;float st=fract(sin(dot(floor(vec2(vWxz.x+vWxz.y,d)*vec2(2.3,7.0)),vec2(12.9898,78.233)))*43758.5453);vec3 bc;
    if(d<0.16)bc=mix(vec3(0.07,0.10,0.03),vec3(0.10,0.07,0.04),st);
    else if(d<0.45)bc=mix(vec3(0.13,0.075,0.035),vec3(0.10,0.06,0.03),st);
    else if(d<3.0)bc=mix(vec3(0.40,0.14,0.05),vec3(0.31,0.11,0.045),st)*(0.85+0.15*sin(d*9.0));
    else if(d<7.0)bc=mix(vec3(0.60,0.46,0.24),vec3(0.52,0.40,0.21),st);
    else bc=mix(vec3(0.33,0.32,0.30),vec3(0.26,0.25,0.24),st);
    diffuseColor.rgb=mix(diffuseColor.rgb,bc,wb);}}`)};
soilMat.needsUpdate=true;

