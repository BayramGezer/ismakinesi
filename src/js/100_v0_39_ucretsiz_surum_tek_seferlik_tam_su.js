/* ==================== v0.39: ücretsiz sürüm + tek seferlik "Tam sürüm" kilidi ====================
   Uygulamada (iOS) ücretsiz: dozer ve greyder, serbest modda. Tam sürüm (non-consumable, StoreKit 2): tüm makineler, kariyer, kayıtlar.
   Web sürümünde kilit yok; denemek için adrese ?lite=1 eklenir (satın alma o zaman yalnızca taklit edilir). */
const FV={lite:false,pro:false,price:'',native:false,P:null,busy:false};
const FV_FREE={dz:1,gd:1};
const FV_ICL='<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>';
const FV_ICS='<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>';
function fvIc(p){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','ic fvic');s.setAttribute('aria-hidden','true');s.innerHTML=p;return s}
function fvLocked(){return FV.lite&&!FV.pro}
function mLocked(k){return fvLocked()&&!FV_FREE[k]}
{const C=window.Capacitor;FV.native=!!(C&&C.isNativePlatform&&C.isNativePlatform());
  let q=false;try{q=/[?&]lite=1/.test(location.search)}catch(e){}
  FV.lite=FV.native||q;try{FV.pro=localStorage.getItem('ism_pro')==='1'}catch(e){}
  if(FV.native){try{FV.P=(C.Plugins&&C.Plugins.FullVersion)||(C.registerPlugin&&C.registerPlugin('FullVersion'))}catch(e){}}}
function fvSetPro(v,quiet){const was=FV.pro;FV.pro=!!v;try{localStorage.setItem('ism_pro',FV.pro?'1':'0')}catch(e){}
  if(FV.pro&&!was&&!quiet){toast('Tam sürüm açıldı, teşekkürler!');if(started)setTimeout(()=>toast('Yeni makineler için ana menüden yeni oyun başlat ya da kaydı yükle.'),2600)}
  fvMenu();fvBtn()}
/* Ana menü: kilitli makineler soluk + kilit, kariyer düğmesine kilit, ücretsiz sürüm notu */
function fvMenu(){const lk=fvLocked();
  for(const k of MORD){const el=$(mcbId(k));if(!el)continue;const lab=el.closest('label');const L=mLocked(k);
    if(L){if(!el.disabled)el.dataset.fvWas=el.checked?'1':'0';el.checked=false;el.disabled=true}else if(el.disabled&&el.dataset.fvWas!==undefined){el.disabled=false;el.checked=el.dataset.fvWas==='1';delete el.dataset.fvWas}
    if(lab){lab.classList.toggle('fvlk',L);let s=lab.querySelector('.fvic');if(L&&!s)lab.append(fvIc(FV_ICL));else if(!L&&s)s.remove()}}
  if(lk&&!FV.mInit){FV.mInit=true;for(const k in FV_FREE){const el=$(mcbId(k));if(el)el.checked=true}}
  for(const id of['bCar','bCont']){const b=$(id);if(!b)continue;let s=b.querySelector('.fvlk2');if(lk&&!s){s=fvIc(FV_ICL);s.classList.add('fvlk2');b.append(s)}else if(!lk&&s)s.remove()}
  let n=$('fvNote');const ms=$('msel');
  if(lk&&ms&&!n){n=document.createElement('div');n.id='fvNote';n.className='fvnote';
    const t=document.createElement('span');t.textContent='Ücretsiz sürüm: serbest modda dozer ve greyder.';
    const b=document.createElement('button');b.className='pri';b.textContent='Tam sürüm';b.prepend(fvIc(FV_ICS));b.onclick=e=>{e.stopPropagation();fvShow()};n.append(t,b);ms.prepend(n)}
  else if(!lk&&n)n.remove()}
/* Ayarlar menüsü düğmesi (geri yükleme Apple için her zaman erişilebilir olmalı) */
function fvBtn(){const b=$('bFull');if(!b)return;b.style.display=FV.lite?'':'none';b.textContent=FV.pro?'Tam sürüm: açık':'Tam sürüm';b.prepend(fvIc(FV_ICS))}
{const b=document.createElement('button');b.id='bFull';b.onclick=()=>fvShow();const r=$('bGfx')||$('bLang');if(r)r.after(b);fvBtn()}
/* Satın alma penceresi */
function fvShow(){if(!FV.lite)return;menuClose&&menuClose();
  const lockedN=MORD.filter(k=>!FV_FREE[k]&&k!=='ex'&&k!=='ex2'&&k!=='ex3').map(k=>MNAME[k]).join(', ');
  let h='<h2 class="fvh">'+'Tam sürüm'+'</h2>';
  if(FV.pro)h+='<p>'+'Tam sürüm bu cihazda açık. Tüm makineler ve kariyer kullanılabilir.'+'</p>';
  else h+='<p>'+'Ücretsiz sürümde dozer ve greyder açık. Tam sürüm tek seferlik satın almadır, abonelik yoktur.'+'</p><p><b>'+'Tam sürümle açılanlar:'+'</b></p><ul class="fvul"><li>'+'Kariyer: altın madeni'+'</li><li>'+'Ekskavatörler (20 t, 70 t, 120 t)'+'</li><li></li></ul>';
  h+='<div class="fvbt">'+(FV.pro?'':'<button class="pri" data-fv="buy">'+'Satın al'+(FV.price?' · '+FV.price:'')+'</button>')+'<button data-fv="restore">'+'Satın alımları geri yükle'+'</button><button data-fv="close">'+'Kapat'+'</button></div>';
  pnlOpen('full',h);{const hh=$('pnlB').querySelector('.fvh');if(hh)hh.prepend(fvIc(FV_ICS))}const li=$('pnlB').querySelectorAll('.fvul li')[2];if(li)li.textContent=lockedN;
  $('pnlB').querySelectorAll('[data-fv]').forEach(b=>b.onclick=e=>{e.stopPropagation();const a=b.dataset.fv;if(a==='close')pnlClose();else if(a==='buy')fvBuy();else fvRestore()});
  if(!FV.price&&FV.P)FV.P.product().then(r=>{FV.price=r.price||'';const b=$('pnlB').querySelector('[data-fv=buy]');if(b&&FV.price)b.textContent='Satın al'+' · '+FV.price}).catch(()=>{})}
async function fvBuy(){if(FV.busy)return;FV.busy=true;
  try{if(!FV.P){if(!FV.native&&confirm('Deneme modu: satın alma taklit edilsin mi?')){fvSetPro(true);pnlClose()}return}
    const r=await FV.P.buy();if(r&&r.pro){fvSetPro(true);pnlClose()}else if(r&&r.pending)toast('Satın alma onay bekliyor.')}
  catch(e){toast('Mağazaya bağlanılamadı.')}finally{FV.busy=false}}
async function fvRestore(){if(FV.busy)return;FV.busy=true;
  try{let pro=false;if(FV.P){const r=await FV.P.restore();pro=!!(r&&r.pro)}else pro=FV.pro;
    if(pro){fvSetPro(true,true);toast('Tam sürüm geri yüklendi.');pnlClose()}else toast('Bu Apple hesabında satın alma bulunamadı.')}
  catch(e){toast('Mağazaya bağlanılamadı.')}finally{FV.busy=false}}
/* Kilit noktaları: makine geçişi, kariyer, kayıt yükleme */
{const _sm=setMach;setMach=function(m){if(mLocked(m==='ex2'||m==='ex3'?'ex':m)){fvShow();return}return _sm.apply(this,arguments)}}
{const _st=startMode;startMode=function(mode,cont){if(mode==='career'&&fvLocked()){fvShow();return}return _st.apply(this,arguments)}
  $('bCar').onclick=()=>startMode('career',false);$('bCont').onclick=()=>startMode('career',true)}
{const _sv=svStart;svStart=function(o,slot){if(fvLocked()&&(o.mode==='career'||Object.keys((o.base&&o.base.mach)||{}).some(k=>(o.base.mach[k])&&mLocked(k)))){fvShow();return}return _sv.apply(this,arguments)}}
/* Açılışta doğrula (iade/iptal ya da başka cihazda alım) */
if(FV.P){FV.P.status().then(r=>{if(!!(r&&r.pro)!==FV.pro)fvSetPro(!!(r&&r.pro),true)}).catch(()=>{});
  try{FV.P.addListener('change',r=>fvSetPro(!!(r&&r.pro)))}catch(e){}}
{const st=document.createElement('style');st.textContent='.msel label.fvlk{opacity:.5}.msel label .fvic{width:14px;height:14px;margin-left:5px}.fvlk2{width:14px;height:14px;margin-left:6px;vertical-align:-2px}.fvnote{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;padding:8px 10px;margin:0 0 10px;border-radius:8px;background:rgba(255,196,0,.14);border:1px solid rgba(255,196,0,.45)}.fvul{margin:4px 0 10px 18px;padding:0;list-style:disc;display:block}.fvul li{margin:3px 0}.fvh .fvic{width:22px;height:22px;vertical-align:-3px;margin-right:6px;color:#ffc400}#bFull .fvic,.fvnote .fvic{width:15px;height:15px;margin-right:5px;vertical-align:-2px}.fvbt{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}';document.head.append(st)}
setTimeout(()=>{fvMenu();if(fvLocked()&&!started&&ACT.dz&&MACH!=='dz'){try{setMach('dz')}catch(e){console.error(e)}}},0);

