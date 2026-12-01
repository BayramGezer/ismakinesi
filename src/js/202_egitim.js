/* ==================== v0.42: eğitim — makine başına kısa dersler (görev motoruyla aynı adımlar) ==================== */
const TUT={done:false,L:[]};
// adım yardımcıları: makinenin önünde (yerel +x) bölge ve hedef
function tutAhead(d,ha,hb,depth){const o=MOBJ()[MACH];let Z=null;for(let t=0;t<30&&!Z;t++){const dd=d+t*1.5,x=o.x+Math.cos(o.yaw)*dd,z=o.z-Math.sin(o.yaw)*dd;if(siteOk(x,z,ha,hb,depth||0.3)||t===29)Z=zoneMake(x,z,o.yaw,ha,hb)}return Z}
function tutGoto(d,txt,hint){return{k:'goto',prep(st){const o=MOBJ()[MACH];let x=o.x+Math.cos(o.yaw)*d,z=o.z-Math.sin(o.yaw)*d;st.x=x;st.z=z},r:3,txt,hint}}
const TUTL=[
 {id:'dz',m:'dz',t:'Dozer temelleri',d:'Motor, sürüş, bıçak, kesme ve kazıklara göre tesviye.',steps:()=>[
   {k:'cond',fn:()=>DZ.eng===2,txt:__L18s('Motoru çalıştır'),hint:__L18s('Motor düğmesi ya da M tuşu. Marş birkaç saniye sürer.')},
   tutGoto(14,__L18s('İleri sür: sarı ışığa git'),__L18s('Sol çubuk: ileri/geri ve dönüş · W/S, A/D')),
   {k:'cond',fn:()=>dzPen()<0.08,txt:__L18s('Bıçağı yere indir'),hint:__L18s('Sağ çubuk aşağı · ↓ tuşu')},
   {k:'cut',prep(st){st.Z=tutAhead(9,3,2.4,0.5)},V:1.2,txt:__L18s('Toprağı kes: 1.2 m³'),hint:__L18s('Bıçak hafifçe gömülü, yavaş ileri sür. Fazla gömersen makine durur: bıçağı biraz kaldır.')},
   {k:'cond',fn:()=>dzPen()>0.4,txt:__L18s('Bıçağı kaldır'),hint:__L18s('Sağ çubuk yukarı · ↑ tuşu')},
   {k:'grade',prep(st){const Z=tutAhead(12,3.5,3.5,0.3);st.Z=Z;st.tgt=()=>Z.mean},tol:0.14,frac:0.72,txt:__L18s('Kazıklara göre düzle'),hint:__L18s('Kazıklar proje kotunu gösterir. Kırmızı: kes, mavi: doldur, yeşil: tamam. G: otomatik bıçak kazıklara göre çalışır.')}]},
 {id:'gd',m:'gd',t:'Greyder temelleri',d:'Bıçak açısı, kaydırma ve yol tesviyesi.',steps:()=>[
   {k:'cond',fn:()=>GD.eng===2,txt:__L18s('Motoru çalıştır'),hint:__L18s('Motor düğmesi ya da M tuşu.')},
   tutGoto(14,__L18s('İleri sür: sarı ışığa git'),__L18s('Sol çubuk: gaz ve direksiyon · W/S, A/D')),
   {k:'cond',fn:()=>gdPen()<0.06,txt:__L18s('Bıçağı yere indir'),hint:__L18s('Sağ çubuk aşağı · ↓ tuşu')},
   {k:'cond',fn:()=>Math.abs(GD.ang)>0.35,txt:__L18s('Bıçağı açıla'),hint:__L18s('Sağ çubuk sağa/sola · ←/→ tuşları. Açılı bıçak toprağı yana sıra (windrow) yapar.')},
   {k:'grade',prep(st){const Z=tutAhead(10,9,1.9,0.3);st.Z=Z;st.tgt=()=>Z.mean},tol:0.1,frac:0.72,txt:__L18s('Yol şeridini tesviye et'),hint:__L18s('Düşük hızda, birkaç geçiş. Kırmızı: kes, mavi: doldur, yeşil: tamam.')}]},
 {id:'ex',m:'ex',t:'Ekskavatör temelleri',d:'ISO kumanda: kazı ve döküm.',steps:()=>[
   {k:'cond',fn:()=>ex.eng===2,txt:__L18s('Motoru çalıştır'),hint:__L18s('Motor düğmesi ya da M tuşu.')},
   {k:'cut',prep(st){const o=ex;const x=o.x+Math.cos(o.yaw)*6.5,z=o.z-Math.sin(o.yaw)*6.5;st.Z=zoneMake(x,z,o.yaw,1.6,1.6)},V:0.8,txt:__L18s('Çerçevenin içini kaz: 0.8 m³'),hint:__L18s('Sağ çubuk: bom ve kova · Sol çubuk: arm ve dönüş · ↑↓ bom, ←→ kova, W/S arm, A/D dönüş')},
   {k:'fill',prep(st){const o=ex;const a=o.yaw+Math.PI/2,x=o.x+Math.cos(a)*6,z=o.z-Math.sin(a)*6;st.Z=zoneMake(x,z,o.yaw,1.8,1.8)},V:0.6,txt:__L18s('Toprağı yandaki çerçeveye dök'),hint:__L18s('Kovayı kaldır, dön, kovayı aç (→).')}]},
 {id:'wl',m:'wl',t:'Yükleyici temelleri',d:'Yığına dalma, kovayı toplama ve döküm.',steps:()=>[
   {k:'cond',fn:()=>MOBJ().wl.eng===2,txt:__L18s('Motoru çalıştır'),hint:__L18s('Motor düğmesi ya da M tuşu.')},
   tutGoto(12,__L18s('İleri sür: sarı ışığa git'),__L18s('Sol çubuk: gaz ve direksiyon · W/S, A/D')),
   {k:'cut',prep(st){st.Z=tutAhead(8,2.2,2.2,0.4)},V:0.8,txt:__L18s('Kovayı doldur: 0.8 m³'),hint:__L18s('Kovayı yere indir, ileri dal, kovayı topla (←).')},
   {k:'fill',prep(st){st.Z=tutAhead(9,2.2,2.2,0)},V:0.6,txt:__L18s('Çerçeveye dök'),hint:__L18s('Kolu kaldır, çerçevenin üstüne gel, kovayı boşalt (→).')}]}];
function tutStart(L,i){const ms=MORD;for(const k of ms){const e=$(mcbId(k));if(e)e.checked=k===L.m}
  const go=()=>{const J={title:__L18s(L.t),tut:L.id,steps:L.steps(),xp:30,cash:0,par:0,mach:L.m};const n=TUTL.filter(l=>!mLocked(l.m));const nx=n[n.indexOf(L)+1];if(nx)J.next=()=>{if(confirm(__L18s('Sonraki ders için oyun yeniden başlar. Devam?'))){try{sessionStorage.setItem('ism_tut',nx.id)}catch(e){}SV.noAuto=true;location.reload()}};jobBegin(J)};
  if(started){if(MACH!==L.m&&ACT[L.m])setMach(L.m);if(MACH===L.m){go();return}try{sessionStorage.setItem('ism_tut',L.id)}catch(e){}SV.noAuto=true;location.reload();return}
  startMode('free');setTimeout(()=>{setMach(L.m);go()},400)}
function tutMenu(M){M.append(feHead(__L18s('Eğitim'),__L18s('Her makine için kısa bir ders. Adımlar ekranın üstünde, ipuçları altında görünür.')));const g=uiEl('div','fe-grid');
  for(const L of TUTL){const lk=mLocked(L.m);const c=uiEl('div','fe-card fe-mc'+(lk?' lk':'')+(PROF.tut[L.id]?' sel':''));const ph=uiEl('div','fe-mimg');const im=uiEl('img','');im.alt='';im.dataset.iso=L.m;ph.append(im);
    if(lk){const l=uiEl('span','fe-lock');l.append(fvIc(FV_ICL));ph.append(l)}else if(PROF.tut[L.id]){const t=uiEl('span','fe-tick');t.append(uiIc('check'));ph.append(t)}
    const b=uiEl('div','fe-cbody');b.append(uiEl('h3','',__L18s(L.t)),uiEl('p','',__L18s(L.d)));const r=uiEl('div','fe-row');r.append(uiBtn(PROF.tut[L.id]?__L18s('Tekrar'):__L18s('Başla'),()=>{if(lk){fvShow();return}tutStart(L)},'pri'));b.append(r);c.append(ph,b);g.append(c)}
  M.append(g);isoFill(M)}
TUT.done=TUTL.filter(l=>!mLocked(l.m)).every(l=>PROF.tut[l.id]);
{let id=null;try{id=sessionStorage.getItem('ism_tut');sessionStorage.removeItem('ism_tut')}catch(e){}if(id){const L=TUTL.find(l=>l.id===id);if(L&&!mLocked(L.m))setTimeout(()=>tutStart(L),300)}}
