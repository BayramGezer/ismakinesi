
{
const $=id=>document.getElementById(id);
if(!window.THREE){$('err').style.display='grid';$('err').textContent='3B kütüphane yüklenemedi.'}
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:true})}catch(e){$('err').style.display='grid';throw e}
const MOBILE=(window.matchMedia&&matchMedia('(pointer:coarse)').matches)||('ontouchstart' in window);
renderer.setPixelRatio(Math.min(devicePixelRatio,MOBILE?1.25:2));if(MOBILE){document.body.classList.add('mobile');for(const el of document.querySelectorAll('.mob'))el.style.display='block'}
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.NoToneMapping;
const V3=THREE.Vector3;
const lin=h=>new THREE.Color(h).convertSRGBToLinear();
const C3=h=>{const c=lin(h);return[c.r,c.g,c.b]};

