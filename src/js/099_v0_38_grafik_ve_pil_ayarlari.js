/* ==================== v0.38: grafik ve pil ayarları ====================
   Ölçüm (masaüstü, kariyer başı): kare başına ~3.6 M üçgen, ~1360 çizim çağrısı; gölge geçişi ~1.8 M üçgeni yeniden çiziyordu.
   - Boş havuzlar: topak/kaya/devrilmiş ağaç havuzları (22000, 3200, 2000, 1600, 1500, 1200, 2×1019 örnek) hiç kullanılmasa da tamamı çiziliyordu
     → InstancedMesh sayısı kullanılan son örneğe göre otomatik (setMatrixAt anında büyütür, 30 karede bir küçültülür)
   - Zemin: 361 karo × 4608 üçgen → uzak karolar seyrek ızgara (2 ve 4 adım; 1/4 ve 1/16 üçgen)
   - Kare sınırı (30/60), çözünürlük, gölge güncelleme sıklığı, çim yoğunluğu: üç hazır ayar */
const GFXP={
  eco:{fps:30,pr:1.0,shEvery:0,grass:0.35,lod:[45,100]},
  bal:{fps:30,pr:1.25,shEvery:3,grass:0.7,lod:[70,150]},
  hi:{fps:60,pr:2.0,shEvery:1,grass:1.0,lod:[110,230]}};
const GFX={k:MOBILE?'bal':'hi',last:0,frame:0,tiles:[],auto:[]};
try{const v=localStorage.getItem('ism_gfx');if(GFXP[v])GFX.k=v}catch(e){}
function gfxP(){return GFXP[GFX.k]}
// kare sınırı: 60 Hz ekranda 30 fps için her ikinci kareyi atla (dt fizik birikecinde doğru kalır)
function gfxSkip(now){const f=gfxP().fps;if(f>=60)return false;if(now-GFX.last<1000/f-4)return true;GFX.last=now;return false}
// ---- örnek sayısı otomatik ----
{const sm=THREE.InstancedMesh.prototype.setMatrixAt;THREE.InstancedMesh.prototype.setMatrixAt=function(i,m){sm.call(this,i,m);const c=this.userData._cap;if(c&&this.userData._auto&&i>=this.count&&i<c)this.count=i+1}}
function gfxAutoInit(){scene.traverse(o=>{if(!o.isInstancedMesh||o.userData._cap)return;o.userData._cap=o.count;if(o.count>=150&&o!==GR.im){o.userData._auto=true;o.userData._set=o.count;GFX.auto.push(o)}})}
function gfxAutoScan(){for(const o of GFX.auto){const a=o.instanceMatrix.array,c=o.userData._cap;let last=-1;
    for(let i=c-1;i>=0;i--){const b=i*16;if(a[b]||a[b+1]||a[b+5]||a[b+10]){last=i;break}}
    const n=last+1;if(n!==o.count){o.count=n;o.instanceMatrix.needsUpdate=true}o.userData._set=n}}
function gfxAutoGrow(){for(const o of GFX.auto){const a=o.instanceMatrix.array,c=o.userData._cap;if(o.count>=c)continue;
    for(let i=c-1;i>=o.count;i--){const b=i*16;if(a[b]||a[b+1]||a[b+5]||a[b+10]){o.count=i+1;o.userData._set=i+1;o.instanceMatrix.needsUpdate=true;break}}}}
// ---- zemin karoları: uzaklığa göre seyrek indeks ----
function gfxTilesInit(){scene.traverse(o=>{if(!o.isMesh||o.material!==soilMat||o===tMesh||!o.geometry.index)return;const g=o.geometry,ix=g.index.array;let mn=1e12,mx=-1;for(let q=0;q<ix.length;q++){const v=ix[q];if(v<mn)mn=v;if(v>mx)mx=v}
  const i0=mn%N,j0=(mn/N)|0,i1=mx%N,j1=(mx/N)|0,L=[g.index];
  for(const st of[2,4]){const a=[];for(let j=j0;j<j1;j+=st)for(let i=i0;i<i1;i+=st){const sj=Math.min(st,j1-j),si=Math.min(st,i1-i),p=j*N+i;a.push(p,p+sj*N,p+si,p+sj*N,p+sj*N+si,p+si)}L.push(new THREE.BufferAttribute(new Uint32Array(a),1))}
  GFX.tiles.push({m:o,L,lv:0,c:g.boundingSphere.center.clone()})})}
const _gv=new THREE.Vector3();
function gfxTilesUpd(){const P=gfxP().lod;camera.getWorldPosition(_gv);for(const t of GFX.tiles){const d=Math.hypot(t.c.x-_gv.x,t.c.z-_gv.z),lv=d<P[0]?0:d<P[1]?1:2;if(lv!==t.lv){t.lv=lv;t.m.geometry.setIndex(t.L[lv])}}}
// ---- uygula ----
function gfxApply(){const p=gfxP();renderer.setPixelRatio(Math.min(devicePixelRatio,p.pr));renderer.setSize(innerWidth,innerHeight,false);try{bpSize()}catch(e){}
  const want=p.shEvery>0;if(sunL.castShadow!==want){sunL.castShadow=want;scene.traverse(o=>{if(o.material){const m=Array.isArray(o.material)?o.material:[o.material];m.forEach(x=>x.needsUpdate=true)}})}
  renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  if(GR.im){GR.sy=null;updGrass()}for(const t of GFX.tiles)t.lv=-1;
  const b=$('bGfx');if(b)b.textContent='🔋 '+__L18s(GFXN[GFX.k])}
const GFXN={eco:'Grafik: pil tasarrufu',bal:'Grafik: dengeli',hi:'Grafik: akıcı'};
function gfxSet(k){GFX.k=k;try{localStorage.setItem('ism_gfx',k)}catch(e){}gfxApply();toast(__L18s(GFXN[k]))}
// her kare (render öncesi): gölge sıklığı, karo ve havuz bakımı
function gfxFrame(){GFX.frame++;const p=gfxP();if(p.shEvery>0&&GFX.frame%p.shEvery===0)renderer.shadowMap.needsUpdate=true;
  if(GFX.frame%10===0)gfxTilesUpd();if(GFX.frame%10===0)gfxAutoScan();else gfxAutoGrow()}
// çim yoğunluğu: hücre karmasına göre seyreltme (sıralı dizi bozulmaz)
function grassKeep(k){const f=gfxP().grass;return f>=1||((k*2654435761)>>>0)%1000<f*1000}
addEventListener('load',()=>setTimeout(()=>{gfxAutoInit();gfxTilesInit();gfxApply()},0));
{const b=document.createElement('button');b.id='bGfx';b.onclick=()=>{const k=Object.keys(GFXP);gfxSet(k[(k.indexOf(GFX.k)+1)%k.length])};const r=$('bLang');if(r)r.after(b)}

