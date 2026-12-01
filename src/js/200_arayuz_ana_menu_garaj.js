/* ==================== v0.41: yeni arayüz — ana menü ekranları (Oyna / Garaj / Ayarlar / Kontroller), garajda izometrik makine görünümleri, oyun içi sade düzen ==================== */
const UI={scr:'home',iso:{},isoQ:[],busy:false,maps:[]};
function mName(k){if(MNAME[k])return MNAME[k];const e=$(mcbId(k)),l=e&&e.closest('label');return l?l.textContent.trim():k}
function uiEl(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function uiBtn(txt,fn,cls){const b=uiEl('button',cls||'',txt);b.onclick=e=>{e.stopPropagation();fn(e)};return b}
const UI_ICON={play:'<polygon points="6 3 20 12 6 21 6 3"/>',garage:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8"/><path d="M7 17h10"/>',save:'<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
  gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  pad:'<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',
  map:'<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  back:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',cap:'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>'};
function uiIc(k){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','ic uic');s.setAttribute('aria-hidden','true');s.innerHTML=UI_ICON[k]||FV_ICS;return s}
function uiIB(k,txt,fn,cls){const b=uiBtn(txt,fn,cls);b.prepend(uiIc(k));return b}

/* ---- izometrik makine görüntüsü: makineyi tek başına ortografik kamerayla hedefe çizer ---- */
function isoObjs(k){try{return machObjs(k).filter(Boolean)}catch(e){return[]}}
function isoShot(k,W,H){const g=MGRP()[k];if(!g||g===EMPTYG)return null;W=W||360;H=H||250;
  const objs=isoObjs(k);if(!objs.length)objs.push(g);
  const saved=[];scene.traverse(o=>{if(o===scene)return;if(o.parent===scene||objs.includes(o))saved.push([o,o.visible])});
  for(const o of scene.children)if(!o.isLight)o.visible=false;for(const o of objs){let p=o;while(p&&p!==scene){p.visible=true;p=p.parent}}
  const bg=scene.background,fg=scene.fog;scene.background=null;scene.fog=null;
  let url=null;try{scene.updateMatrixWorld(true);
    // kutu: yalnız makinenin yakınındaki görünür ağlar (uzaktaki boş gruplar ve dış çizgi kabukları sayılmaz)
    const B=new THREE.Box3(),gp=new THREE.Vector3().setFromMatrixPosition(g.matrixWorld),bb=new THREE.Box3(),wp=new THREE.Vector3();
    for(const o of objs)o.traverse(m=>{if(!m.isMesh||m.isOutline||!m.geometry)return;let v=m;while(v){if(!v.visible)return;v=v.parent===scene?null:v.parent}
      if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();bb.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);bb.getCenter(wp);if(wp.distanceTo(gp)>45||bb.isEmpty())return;B.union(bb)});
    if(B.isEmpty())B.setFromObject(g);
    const c=B.getCenter(new THREE.Vector3()),r=B.getSize(new THREE.Vector3()).length()/2||5;
    const yaw=(MOBJ()[k]&&MOBJ()[k].yaw!=null)?MOBJ()[k].yaw:g.rotation.y,az=yaw+0.75,dir=new THREE.Vector3(Math.cos(az),0.72,-Math.sin(az)).normalize();
    const cam=new THREE.OrthographicCamera(-1,1,1,-1,0.1,r*12);cam.position.copy(c).addScaledVector(dir,r*5);cam.lookAt(c);cam.updateMatrixWorld(true);
    const inv=cam.matrixWorldInverse,P=new THREE.Vector3();let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
    for(let i=0;i<8;i++){P.set(i&1?B.max.x:B.min.x,i&2?B.max.y:B.min.y,i&4?B.max.z:B.min.z).applyMatrix4(inv);x0=Math.min(x0,P.x);x1=Math.max(x1,P.x);y0=Math.min(y0,P.y);y1=Math.max(y1,P.y)}
    let cx=(x0+x1)/2,cy=(y0+y1)/2,hw=(x1-x0)/2*0.92,hh=(y1-y0)/2*0.92;const a=W/H;if(hw/hh>a)hh=hw/a;else hw=hh*a;
    cam.left=cx-hw;cam.right=cx+hw;cam.top=cy+hh;cam.bottom=cy-hh;cam.updateProjectionMatrix();
    const S=2,rt=new THREE.WebGLRenderTarget(W*S,H*S);rt.texture.encoding=THREE.sRGBEncoding;
    const cc=new THREE.Color();renderer.getClearColor(cc);const ca=renderer.getClearAlpha();
    renderer.setRenderTarget(rt);renderer.setClearColor(0x000000,0);renderer.clear();renderer.render(scene,cam);
    const px=new Uint8Array(W*S*H*S*4);renderer.readRenderTargetPixels(rt,0,0,W*S,H*S,px);renderer.setRenderTarget(null);renderer.setClearColor(cc,ca);rt.dispose();
    const c1=document.createElement('canvas');c1.width=W*S;c1.height=H*S;const x1c=c1.getContext('2d'),id=x1c.createImageData(W*S,H*S);
    for(let y=0;y<H*S;y++)id.data.set(px.subarray((H*S-1-y)*W*S*4,(H*S-y)*W*S*4),y*W*S*4);x1c.putImageData(id,0,0);
    const c2=document.createElement('canvas');c2.width=W;c2.height=H;const x2=c2.getContext('2d');x2.imageSmoothingQuality='high';x2.drawImage(c1,0,0,W,H);url=c2.toDataURL('image/png')}
  catch(e){console.error('isoShot',k,e)}
  finally{for(const[o,v]of saved)o.visible=v;scene.background=bg;scene.fog=fg}
  return url}
function isoGet(k){const kk=(k==='ex2'||k==='ex3')&&!(MGRP()[k]&&MGRP()[k]!==EMPTYG)?'ex':k;if(UI.iso[kk]===undefined)UI.iso[kk]=isoShot(kk);return UI.iso[kk]}
function isoFill(root){const imgs=[...root.querySelectorAll('img[data-iso]')].filter(i=>!i.src);let i=0;
  const step=()=>{if(i>=imgs.length)return;const im=imgs[i++];const u=isoGet(im.dataset.iso);if(u){im.src=u;im.classList.add('on')}requestAnimationFrame(step)};requestAnimationFrame(step)}

/* ---- ön yüz (ana menü) ---- */
const FE=uiEl('div','fe');FE.id='fe';document.body.append(FE);
const FE_SIDE=uiEl('div','fe-side'),FE_MAIN=uiEl('div','fe-main');FE.append(FE_SIDE,FE_MAIN);
{const lg=document.querySelector('#help .hglogo');if(lg){const c=lg.cloneNode(true);c.classList.add('fe-logo');FE_SIDE.append(c)}}
const FE_NAV=uiEl('nav','fe-nav');FE_SIDE.append(FE_NAV);
const FE_VER=uiEl('div','fe-ver');FE_VER.textContent='v0.46';FE_SIDE.append(FE_VER);
function feNav(){FE_NAV.innerHTML='';const it=[['play','Oyna','maps'],['garage','Garaj','garage'],['save','Kayıtlar','saves'],['gear','Ayarlar','settings'],['pad','Kontroller','controls']];
  if(typeof TUT!=='undefined')it.splice(1,0,['cap','Eğitim','tutorial']);
  for(const[ic,t,s]of it){const b=uiIB(ic,t,()=>feGo(s),'fe-nb'+(UI.scr===s?' on':''));FE_NAV.append(b)}
  if(FV.lite){const b=uiBtn(FV.pro?'Tam sürüm: açık':'Tam sürüm',()=>fvShow(),'fe-nb fe-pro');b.prepend(fvIc(FV_ICS));FE_NAV.append(b)}}
function feHead(t,sub){const h=uiEl('div','fe-head');const back=uiIB('back','',()=>feGo('home'),'fe-back');back.setAttribute('aria-label','Geri');h.append(back,uiEl('h2','',t));if(sub)h.append(uiEl('p','fe-sub',sub));return h}
function feShow(on){FE.classList.toggle('on',on);document.body.classList.toggle('fe-open',on);if(on){feNav();feGo(UI.scr||'home')}}
function feGo(s){if(s==='saves'){pnlSave();return}if(s==='controls'){feCtl();return}if(s==='tutorial'&&typeof tutMenu==='function'){UI.scr=s;feNav();FE_MAIN.innerHTML='';tutMenu(FE_MAIN);return}
  UI.scr=s;feNav();FE_MAIN.innerHTML='';FE_MAIN.scrollTop=0;({home:feHome,maps:feMaps,garage:feGarage,settings:feSettings})[s](FE_MAIN)}
function feHome(M){const box=uiEl('div','fe-hero');const k=fvLocked()?'dz':'ex';
  const im=uiEl('img','fe-heroimg');im.alt='';im.dataset.iso=k;box.append(im);
  const tx=uiEl('div','fe-herotx');tx.append(uiEl('div','fe-kick','İş makinesi simülatörü'),uiEl('h2','','Toprağı gerçekten kaz, it, tesviye et.'),uiEl('p','','Her kova, her bıçak darbesi zemini değiştirir. Makineni seç, işe çık.'));
  const row=uiEl('div','fe-row');const la=$('bLoadA');
  if(la&&!la.classList.contains('hidden'))row.append(uiIB('play',la.textContent.replace(/^\s*▶\s*/,''),()=>la.click(),'fe-cta'));
  row.append(uiIB('map','Oyna',()=>feGo('maps'),la&&!la.classList.contains('hidden')?'fe-cta2':'fe-cta'));
  if(typeof TUT!=='undefined'&&!TUT.done)row.append(uiIB('cap','Eğitime başla',()=>feGo('tutorial'),'fe-cta2'));
  tx.append(row);box.append(tx);M.append(box);isoFill(M)}
function feMapCard(o){const c=uiEl('div','fe-card fe-map'+(o.locked?' lk':''));const top=uiEl('div','fe-mapimg');top.style.background=o.bg;if(o.iso){const im=uiEl('img','');im.alt='';im.dataset.iso=o.iso;top.append(im)}
  if(o.badge)top.append(uiEl('span','fe-badge',o.badge));if(o.locked){const l=uiEl('span','fe-lock');l.append(fvIc(FV_ICL));top.append(l)}
  c.append(top);const b=uiEl('div','fe-cbody');b.append(uiEl('h3','',o.t),uiEl('p','',o.d));const r=uiEl('div','fe-row');for(const[t,fn,cls]of o.acts)r.append(uiBtn(t,fn,cls||''));b.append(r);c.append(b);return c}
function feMaps(M){M.append(feHead('Harita seç','Her harita ayrı bir şantiye: kendi zemini, işleri ve makineleri.'));const g=uiEl('div','fe-grid');
  const nSel=MORD.filter(k=>{const e=$(mcbId(k));return e&&e.checked}).length;
  const cards=[];
  for(const m of UI.maps)cards.push(m());
  cards.push({t:'Serbest saha',d:'Seçtiğin makinelerle serbestçe çalış: tepe, nehir, orman, kaya platosu, yol.',iso:fvLocked()?'gd':'ex',bg:'linear-gradient(160deg,#3b6b2a,#203d18)',badge:nSel+' makine',acts:[['Başla',()=>feStart('free'),'pri'],['Garajdan seç',()=>feGo('garage')]]});
  const car={t:'Altın madeni · kariyer',d:'Nehirde tava ile altın ara, sat, makine ve tesis al; platoda sondaj, patlatma, kırma, liç.',iso:'pk',bg:'linear-gradient(160deg,#7a5a24,#3b2a10)',locked:fvLocked(),acts:[['Yeni kariyer',()=>feStart('career',false),'pri']]};
  if(hasSave())car.acts.push(['Eski kariyer kaydı',()=>feStart('career',true)]);cards.push(car);
  for(const o of cards)g.append(feMapCard(o));M.append(g);isoFill(M)}
function feStart(mode,cont){if(mode==='career'&&fvLocked()){fvShow();return}startMode(mode,cont)}
function feGarage(M){M.append(feHead('Garaj','Serbest sahaya çıkacak makineleri seç. Kilitli makineler Tam sürümle açılır.'));const g=uiEl('div','fe-grid fe-gar');
  for(const k of MORD){const el=$(mcbId(k));if(!el)continue;const L=mLocked(k);const c=uiEl('div','fe-card fe-mc'+(L?' lk':'')+(el.checked?' sel':''));
    const ph=uiEl('div','fe-mimg');const im=uiEl('img','');im.alt='';im.dataset.iso=k;ph.append(im);if(L){const l=uiEl('span','fe-lock');l.append(fvIc(FV_ICL));ph.append(l)}else{const t=uiEl('span','fe-tick');t.append(uiIc('check'));ph.append(t)}
    const b=uiEl('div','fe-cbody');b.append(uiEl('h3','',mName(k)));if(MDESC[k])b.append(uiEl('p','',MDESC[k]));c.append(ph,b);
    c.onclick=()=>{if(L){fvShow();return}el.checked=!el.checked;c.classList.toggle('sel',el.checked);feCnt()};g.append(c)}
  M.append(g);const bar=uiEl('div','fe-gbar');const n=uiEl('span','fe-cnt');bar.append(n,uiBtn('Seçilenlerle serbest başla',()=>feStart('free'),'pri'));M.append(bar);
  function feCnt(){n.textContent=MORD.filter(k=>{const e=$(mcbId(k));return e&&e.checked}).length+' '+'makine seçili'}feCnt();isoFill(M)}
function feSettings(M){M.append(feHead('Ayarlar'));const box=uiEl('div','fe-set');
  const sec=(t,items)=>{const s=uiEl('div','fe-sec');s.append(uiEl('h3','',t));const r=uiEl('div','fe-row');for(const b of items)r.append(b);s.append(r);box.append(s)};
  sec('Dil',Object.keys(LANGN).map(l=>uiBtn(LANGN[l],()=>langSet(l),l===LANG?'pri':'')));
  sec('Grafik',Object.keys(GFXP).map(k=>uiBtn(__L18s(GFXN[k]),()=>{gfxSet(k);feGo('settings')},k===GFX.k?'pri':'')));
  box.append(uiEl('p','fe-note','Pil tasarrufu: 30 fps, gölgesiz. Dengeli: telefonlar için önerilen. Akıcı: 60 fps, tüm ayrıntılar.'));
  {const sb=$('bSnd');sec('Ses',[uiBtn(sb?sb.textContent:'Ses',()=>{sb&&sb.click();feGo('settings')})])}
  if(FV.lite)sec('Tam sürüm',[uiBtn(FV.pro?'Tam sürüm: açık':'Tam sürüm',()=>fvShow(),'pri')]);
  M.append(box)}
function feCtl(){const h=$('help');h.classList.remove('hidden');h.classList.add('ctlonly');}
{const h=$('help');const x=uiBtn('✕',()=>{h.classList.add('hidden');h.classList.remove('ctlonly')},'ctlx');x.setAttribute('aria-label','Kapat');h.prepend(x)}

/* ---- başlangıç ve oyun içi ---- */
{const _st=start;start=function(){const r=_st.apply(this,arguments);feShow(false);document.body.classList.add('ingame');return r}}
$('help').classList.add('hidden');
// oyun içi: duraklat düğmesi (ana menüdeki işlevler), göstergeler katlanabilir
{const p=uiIB('pause','',()=>uiPause(),'uipause');p.id='bPause';p.setAttribute('aria-label','Menü');document.body.append(p)}
function uiPause(){if(!started)return;const ov=uiEl('div','uipov');const card=uiEl('div','uipcard');card.append(uiEl('h2','','Duraklatıldı'));
  const close=()=>ov.remove();const add=(ic,t,fn)=>card.append(uiIB(ic,t,()=>{close();fn()},'fe-nb'));
  add('play','Devam et',()=>{});if(typeof jobBoard==='function')add('map','İş ilanları',()=>jobBoard());add('save','Kaydet / Yükle',()=>pnlSave());add('gear','Ayarlar',()=>uiSetIn());add('pad','Kontroller',()=>feCtl());add('home','Ana menü',()=>goMenu());
  ov.append(card);ov.onclick=e=>{if(e.target===ov)close()};document.body.append(ov)}
function uiSetIn(){const ov=uiEl('div','uipov');const card=uiEl('div','uipcard wide');ov.append(card);const M=uiEl('div','');card.append(M);feSettings(M);
  const hd=M.querySelector('.fe-back');if(hd)hd.onclick=e=>{e.stopPropagation();ov.remove()};
  ov.onclick=e=>{if(e.target===ov)ov.remove()};document.body.append(ov)}
{const gp=document.querySelector('.panel.gauges');if(gp){gp.addEventListener('click',()=>{if(document.body.classList.contains('mobile'))gp.classList.toggle('min')});if(MOBILE)gp.classList.add('min')}}
setTimeout(()=>{if(!started)feShow(true)},0);

// telefonda düğmelerdeki klavye kısayolu ipuçlarını gizle: "Motor: çalıştır (M)" → "Motor: çalıştır"
if(MOBILE){const KRE=/\s*\((?:[A-Z]|F\d{1,2}|Enter|Space|Shift[^)]*|[0-9\-\]\\]|[1-9]-[0-9])\)\s*$/;
  const strip=el=>{for(const n of el.childNodes)if(n.nodeType===3&&KRE.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(KRE,'')};
  const scan=r=>{if(r.nodeType!==1)return;if(r.matches&&r.matches('button'))strip(r);r.querySelectorAll&&r.querySelectorAll('button').forEach(strip)};
  scan(document.body);new MutationObserver(L=>{for(const m of L){if(m.type==='characterData'){const p=m.target.parentElement;if(p&&p.matches('button')&&KRE.test(m.target.nodeValue))m.target.nodeValue=m.target.nodeValue.replace(KRE,'')}else{m.addedNodes.forEach(scan);if(m.target.matches&&m.target.matches('button'))strip(m.target)}}}).observe(document.body,{childList:true,subtree:true,characterData:true})}
// v0.45 telefon: motor ve (dozerde) otomatik bıçak düğmesi her zaman ekranda; yükleyici/finişer çubuk etiketleri doğru
{const _tu=touchUI;touchUI=function(){_tu.apply(this,arguments);if(!TCH.on||WALK.on)return;const t=$('tbtn');if(!t)return;
  const m=curM&&curM();if(m){const on=m.eng===2,b=document.createElement('button');b.id='tEng';b.className='teng'+(on?' on':'');b.textContent=on?'■ '+__L18s('Motor'):'▶ '+__L18s('Motor');b.onclick=e=>{e.stopPropagation();toggleEngine()};t.prepend(b)}
  if(MACH==='dz'){const a=document.createElement('button');a.id='tAuto';a.className=DZ.auto?'on':'';a.textContent=__L18s('Oto bıçak');a.onclick=e=>{e.stopPropagation();dzAuto()};t.append(a)}
  const Rl=$('labR');if(MACH==='wl'&&Rl)Rl.textContent=__L18s('Kol ↕ · kova ↔');if(MACH==='pv'&&Rl)Rl.textContent=__L18s('Tabla ↕');
  if(typeof tutHL==='function')tutHL()}}
{const _eb=engBtn;engBtn=function(){_eb.apply(this,arguments);const b=$('tEng');if(b){const on=curM().eng===2;b.classList.toggle('on',on);b.textContent=(on?'■ ':'▶ ')+__L18s('Motor')}}}
// v0.46: yalnız büyük (70 t) ya da maden (120 t) ekskavatörü seçilip 20 t seçilmezse: sürülen ekskavatör yuvası büyük makineyle açılır
// (önceden MACH 'ex2' kalıyordu → kamera boşa bakıyor, siyah ekran; büyük ekskavatöre de geçilemiyordu)
{const _am=applyMachines;applyMachines=function(){const cE=$('mEx'),c2=$('mEx2'),c3=$('mEx3');const big=cE&&!cE.checked&&!mLocked('ex')&&((c2&&c2.checked)||(c3&&c3.checked));
  if(!big)return _am.apply(this,arguments);cE.checked=true;let r;try{r=_am.apply(this,arguments)}finally{cE.checked=false}
  const want=c2&&c2.checked?'ex2':'ex3';try{if(ACT[want]&&inSlot(want,exSwap)){ACT[want]=false;if(want==='ex2'){if(EXP){EXP.x=EXP.z=9000;parkUpd()}}else{if(EXP3){EXP3.x=EXP3.z=9000;inSlot('ex3',parkUpd)}}}}catch(e){console.error(e)}
  MACH='ex';cam.tx=undefined;hudM='';exNames&&exNames();return r}}
