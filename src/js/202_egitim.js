/* ==================== v0.42: eğitim — makine başına kısa dersler (görev motoruyla aynı adımlar) ==================== */
const TUT={done:false,L:[]};
// adım yardımcıları: makinenin önünde (yerel +x) bölge ve hedef
function tutAhead(d,ha,hb,depth){const o=MOBJ()[MACH];let Z=null;for(let t=0;t<30&&!Z;t++){const dd=d+t*1.5,x=o.x+Math.cos(o.yaw)*dd,z=o.z-Math.sin(o.yaw)*dd;if(siteOk(x,z,ha,hb,depth||0.3)||t===29)Z=zoneMake(x,z,o.yaw,ha,hb)}return Z}
function tutGoto(d,txt,hint){return{k:'goto',prep(st){const o=MOBJ()[MACH];let x=o.x+Math.cos(o.yaw)*d,z=o.z-Math.sin(o.yaw)*d;st.x=x;st.z=z},r:3,txt,hint}}
// her adımda: hint (klavye), hm (telefon), hl (telefonda parlayan kontrol), dir (çubukta hareket yönü oku)
const H_ENG={hint:__L18s('Motor düğmesi ya da M tuşu. Marş birkaç saniye sürer.'),hm:__L18s('Ekrandaki ▶ Motor düğmesine dokun. Marş birkaç saniye sürer.'),hl:'tEng'};
const TUTL=[
 {id:'dz',m:'dz',t:'Dozer temelleri',d:'Motor, sürüş, bıçak, kesme ve kazıklara göre tesviye.',steps:()=>[
   Object.assign({k:'cond',fn:()=>DZ.eng===2,txt:__L18s('Motoru çalıştır')},H_ENG),
   Object.assign(tutGoto(14,__L18s('İleri sür: sarı ışığa git')),{hint:__L18s('W ileri, S geri, A/D dön.'),hm:__L18s('Sol çubuğu yukarı it: ileri. Sağa/sola: dönüş.'),hl:'stL',dir:[0,-1]}),
   {k:'cond',fn:()=>dzPen()<0.08,txt:__L18s('Bıçağı yere indir'),hint:__L18s('↑ tuşu bıçağı indirir.'),hm:__L18s('Sağ çubuğu yukarı it: bıçak iner.'),hl:'stR',dir:[0,-1]},
   {k:'cut',prep(st){st.Z=tutAhead(9,3,2.4,0.5)},V:1.2,txt:__L18s('Toprağı kes: 1.2 m³'),hint:__L18s('Bıçak hafifçe gömülü, W ile yavaş ileri. Makine zorlanırsa ↓ ile bıçağı biraz kaldır.'),hm:__L18s('Sol çubukla yavaşça ileri sür. Makine zorlanırsa sağ çubuğu hafif aşağı çek: bıçak kalkar.'),hl:'stL',dir:[0,-1]},
   {k:'cond',fn:()=>dzPen()>0.4,txt:__L18s('Bıçağı kaldır'),hint:__L18s('↓ tuşu bıçağı kaldırır.'),hm:__L18s('Sağ çubuğu aşağı çek: bıçak kalkar.'),hl:'stR',dir:[0,1]},
   {k:'grade',prep(st){const Z=tutAhead(12,3.5,3.5,0.3);st.Z=Z;st.tgt=()=>Z.mean},tol:0.14,frac:0.72,txt:__L18s('Kazıklara göre düzle'),hint:__L18s('Kırmızı: kes, mavi: doldur, yeşil: tamam. G: otomatik bıçak kazıklara göre çalışır.'),hm:__L18s('Kırmızı: kes, mavi: doldur, yeşil: tamam. "Oto bıçak" düğmesi bıçağı kazıklara göre tutar; sen sadece sür.'),hl:'tAuto'}]},
 {id:'gd',m:'gd',t:'Greyder temelleri',d:'Bıçak açısı, kaydırma ve yol tesviyesi.',steps:()=>[
   Object.assign({k:'cond',fn:()=>GD.eng===2,txt:__L18s('Motoru çalıştır')},H_ENG),
   Object.assign(tutGoto(14,__L18s('İleri sür: sarı ışığa git')),{hint:__L18s('W ileri, S geri, A/D direksiyon.'),hm:__L18s('Sol çubuğu yukarı it: ileri. Sağa/sola: direksiyon.'),hl:'stL',dir:[0,-1]}),
   {k:'cond',fn:()=>gdPen()<0.06,txt:__L18s('Bıçağı yere indir'),hint:__L18s('↑ tuşu bıçağı indirir.'),hm:__L18s('Sağ çubuğu yukarı it: bıçak iner.'),hl:'stR',dir:[0,-1]},
   {k:'cond',fn:()=>Math.abs(GD.ang)>0.35,txt:__L18s('Bıçağı açıla'),hint:__L18s('←/→ tuşları bıçağı döndürür. Açılı bıçak toprağı yana sıra (windrow) yapar.'),hm:__L18s('Sağ çubuğu sağa ya da sola it: bıçak döner. Açılı bıçak toprağı yana sıra yapar.'),hl:'stR',dir:[1,0]},
   {k:'grade',prep(st){const Z=tutAhead(10,9,1.9,0.3);st.Z=Z;st.tgt=()=>Z.mean},tol:0.1,frac:0.72,txt:__L18s('Yol şeridini tesviye et'),hint:__L18s('Düşük hızda, birkaç geçiş. Kırmızı: kes, mavi: doldur, yeşil: tamam.'),hm:__L18s('Sol çubukla yavaş sür, sağ çubukla bıçak yüksekliğini ayarla. Kırmızı: kes, mavi: doldur, yeşil: tamam.'),hl:'stL'}]},
 {id:'ex',m:'ex',t:'Ekskavatör temelleri',d:'ISO kumanda: kazı ve döküm.',steps:()=>[
   Object.assign({k:'cond',fn:()=>ex.eng===2,txt:__L18s('Motoru çalıştır')},H_ENG),
   {k:'cut',prep(st){const o=ex;const x=o.x+Math.cos(o.yaw)*6.5,z=o.z-Math.sin(o.yaw)*6.5;st.Z=zoneMake(x,z,o.yaw,1.6,1.6)},V:0.8,txt:__L18s('Çerçevenin içini kaz: 0.8 m³'),hint:__L18s('↑ bom indir, ↓ bom kaldır · W arm dışarı, S arm içeri · ← kova kapat (kaz) · A/D dönüş'),hm:__L18s('Sağ çubuk: yukarı bom iner, aşağı bom kalkar, sola kova kazar. Sol çubuk: yukarı arm açılır, aşağı arm toplanır, sağ/sol dönüş.'),hl:'stR',dir:[0,-1]},
   {k:'fill',prep(st){const o=ex;const a=o.yaw+Math.PI/2,x=o.x+Math.cos(a)*6,z=o.z-Math.sin(a)*6;st.Z=zoneMake(x,z,o.yaw,1.8,1.8)},V:0.6,txt:__L18s('Toprağı yandaki çerçeveye dök'),hint:__L18s('↓ bomu kaldır, A/D ile dön, → kovayı aç.'),hm:__L18s('Sağ çubuğu aşağı çek (bom kalkar), sol çubukla dön, sağ çubuğu sağa it (kova açılır).'),hl:'stR',dir:[1,0]}]},
 {id:'wl',m:'wl',t:'Yükleyici temelleri',d:'Yığına dalma, kovayı toplama ve döküm.',steps:()=>[
   Object.assign({k:'cond',fn:()=>MOBJ().wl.eng===2,txt:__L18s('Motoru çalıştır')},H_ENG),
   Object.assign(tutGoto(12,__L18s('İleri sür: sarı ışığa git')),{hint:__L18s('W ileri, S geri, A/D direksiyon.'),hm:__L18s('Sol çubuğu yukarı it: ileri. Sağa/sola: direksiyon.'),hl:'stL',dir:[0,-1]}),
   {k:'cut',prep(st){st.Z=tutAhead(8,2.2,2.2,0.4)},V:0.8,txt:__L18s('Kovayı doldur: 0.8 m³'),hint:__L18s('F ile kolu indir, kova yere düz değsin, W ile dal, ← ile kovayı topla.'),hm:__L18s('Sağ çubuğu aşağı çek: kol iner. Kova yere düz değsin, sol çubukla ileri dal, sağ çubuğu sola it: kova toplanır.'),hl:'stR',dir:[-1,0]},
   {k:'fill',prep(st){st.Z=tutAhead(9,2.2,2.2,0)},V:0.6,txt:__L18s('Çerçeveye dök'),hint:__L18s('R ile kolu kaldır, çerçevenin üstüne gel, → ile kovayı boşalt.'),hm:__L18s('Sağ çubuğu yukarı it: kol kalkar. Çerçevenin üstüne gel, sağ çubuğu sağa it: kova boşalır.'),hl:'stR',dir:[1,0]}]}];
// telefonda adımın kontrolünü parlat ve çubukta yön göster
function tutHL(){document.querySelectorAll('.tut-hl').forEach(e=>e.classList.remove('tut-hl'));document.querySelectorAll('.tut-dir').forEach(e=>e.remove());
  const st=JOB.cur&&JOB.cur.step;if(!st||!TCH.on||!st.hl)return;const el=$(st.hl);if(!el)return;el.classList.add('tut-hl');
  if(st.dir&&el.classList.contains('stick')){const d=document.createElement('div');d.className='tut-dir';const i=document.createElement('i');i.style.setProperty('--dx',st.dir[0]*52+'px');i.style.setProperty('--dy',st.dir[1]*52+'px');d.append(i);el.append(d)}}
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
