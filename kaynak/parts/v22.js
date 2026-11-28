/* ==================== v0.22: kırılan asfalt plakaları, dik kazı duvarı + katmanlı kesit, topaklı kazı, gerçekçi patlatma ==================== */
let CLODB=4;const SODC=new THREE.Color(...C3('#4f6a24')),ASC=new THREE.Color(...C3('#2e3034')),CCC=new THREE.Color(...C3('#9a9790'));
DM.slab=new Uint8Array(DM.max);
/* ---------- Asfalt / beton kırma: diş bastırınca plaka koparır, altında çakıl temel çıkar ---------- */
function asBreak(k0,wx,wz,vx,vz){let n=0,conc=false,ys=0;const R=0.62;
  const i0=Math.round((wx-R+HALF)/DX),i1=Math.round((wx+R+HALF)/DX),j0=Math.round((wz-R+HALF)/DX),j1=Math.round((wz+R+HALF)/DX);
  for(let j=Math.max(1,j0);j<=Math.min(N-2,j1);j++)for(let i=Math.max(1,i0);i<=Math.min(N-2,i1);i++){const k=j*N+i,x=-HALF+i*DX,z=-HALF+j*DX;if(Math.hypot(x-wx,z-wz)>R)continue;
    if(!(AS[k]||T.cc[k]>0)||T.h[k]-T.b[k]>0.08)continue;if(T.cc[k]>0)conc=true;ys+=T.h[k];n++;
    const top=T.h[k]-0.1;T.h[k]=top;T.b[k]=Math.min(T.b[k],top-2.5);T.c[k]=0;T.m[k]=GRAVEL;LI[k]=top-0.3;AS[k]=0;T.cc[k]=0;ROADK[k]=0;T.cp[k]=0.6;T.w[k]=1;T.touch(k)}
  if(!n)return false;ys/=n;
  const i=addChunk(wx,ys+0.25,wz,2,vx*0.55+(Math.random()-.5)*0.6,1.0+Math.random()*0.8,vz*0.55+(Math.random()-.5)*0.6,0.2,1);
  if(i>=0){DM.slab[i]=1;const a=2.4+Math.random()*0.8;DM.sh[i*3]=a;DM.sh[i*3+1]=0.5;DM.sh[i*3+2]=a*(0.75+Math.random()*0.3);DM.rx[i]=(Math.random()-.5)*0.4;DM.rz[i]=(Math.random()-.5)*0.4;rMesh.setColorAt(i,conc?CCC:ASC);rMesh.instanceColor.needsUpdate=true}
  dust(wx,ys+0.3,wz,0.8);spray(wx,ys+0.05,wz,3,GRAVEL,0.9,1.1,vx*0.3,vz*0.3);sfx.rockHit&&sfx.rockHit(0.6);return true}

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

/* ---------- Patlatma kabarması: zemin anlık kabarır, sonra parçalanmış kaya yerine çöker ---------- */
const HEAVE=[];
function heaveAdd(cells){HEAVE.push({t:0,cells,off:0})}
function heaveStep(dt){for(let q=HEAVE.length-1;q>=0;q--){const H=HEAVE[q];H.t+=dt;const t=H.t,env=t<0.12?t/0.12:Math.max(0,1-(t-0.12)/0.7)**2;
  for(const c of H.cells){const nv=c[1]*env,d=nv-c[2];if(d){T.h[c[0]]+=d;c[2]=nv;T.touch(c[0])}}if(t>0.85){for(const c of H.cells){T.h[c[0]]-=c[2];c[2]=0;T.touch(c[0])}HEAVE.splice(q,1)}}}
function v22Step(dt){CLODB=Math.min(6,CLODB+dt*8);if(HEAVE.length)heaveStep(dt)}
