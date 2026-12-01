/* ==================== v0.32: kayıt sistemi — 3 kayıt yeri + otomatik, serbest mod da, dosyaya aktar/dosyadan yükle ==================== */
// Kayıtlar IndexedDB'de (localStorage 5 MB'a sığmaz); gzip ile sıkıştırılmış dosya olarak dışa aktarılır.
// Yükleme sayfayı temiz yeniden açıp oyun başlarken uygulanır (oyun ortasında kısmi durum kalmaz).
// Eski kayıt (v17, yalnız kariyer) capOld/applyOld ile aynen; üstüne tam hassasiyetli arazi katmanları ve makine durumları eklenir.
const SV={db:null,t:60,busy:false,slots:['auto','1','2','3'],last:0,ready:null};
const SVNAME={auto:'Otomatik kayıt',1:'Kayıt 1',2:'Kayıt 2',3:'Kayıt 3'};
function svDB(){if(SV.ready)return SV.ready;SV.ready=new Promise((res,rej)=>{try{const r=indexedDB.open('ismakinesi_kayit',1);
  r.onupgradeneeded=()=>{r.result.createObjectStore('slots')};r.onsuccess=()=>{SV.db=r.result;res(SV.db)};r.onerror=()=>rej(r.error)}catch(e){rej(e)}});return SV.ready}
async function svPut(k,v){const db=await svDB();return new Promise((res,rej)=>{const tx=db.transaction('slots','readwrite');tx.objectStore('slots').put(v,k);tx.oncomplete=()=>res(true);tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)})}
async function svGet(k){const db=await svDB();return new Promise((res,rej)=>{const r=db.transaction('slots').objectStore('slots').get(k);r.onsuccess=()=>res(r.result||null);r.onerror=()=>rej(r.error)})}
async function svDel(k){const db=await svDB();return new Promise((res,rej)=>{const tx=db.transaction('slots','readwrite');tx.objectStore('slots').delete(k);tx.oncomplete=()=>res(true);tx.onerror=()=>rej(tx.error)})}
// kayıt yeri bilgisi (liste için hafif): ayrı anahtar 'meta:<slot>'
async function svMeta(k){try{return await svGet('meta:'+k)}catch(e){return null}}

// ---- durum yakalama ----
const SVF=['h','h0','b','m','c','w','cp','cc','bo'];
function svPrim(o){const r={};if(!o)return r;for(const k in o){const v=o[k];const t=typeof v;if(v===null||(t==='number'?isFinite(v):t==='boolean'||t==='string'))r[k]=v}return r}
function svPrimSet(o,p){if(!o||!p)return;for(const k in p){const v=p[k],w=o[k];if(!(k in o))continue;if(v===null){if(w===null||typeof w!=='object')o[k]=null}else if(w===null||typeof w===typeof v)o[k]=v}}
function svTerrain(){const n=N*N,idx=[];
  for(let k=0;k<n;k++){if(T.h[k]!==T.h0[k]||T.c[k]<0.5||T.b[k]!==B0[k]||AS[k]||LI[k]>-1e8||VB[k]>-1e8||LD[k]!==1)idx.push(k)}
  const m=idx.length,o={n:m,idx:new Int32Array(idx),AS:new Uint8Array(m),RK:new Uint8Array(m),LI:new Float32Array(m),LD:new Float32Array(m),VB:new Float32Array(m),VT:new Float32Array(m),VTM:new Float32Array(m)};
  for(const f of SVF)o[f]=new Float32Array(m);
  for(let i=0;i<m;i++){const k=idx[i];for(const f of SVF)o[f][i]=T[f][k];o.AS[i]=AS[k];o.RK[i]=ROADK[k];o.LI[i]=LI[k];o.LD[i]=LD[k];o.VB[i]=VB[k];o.VT[i]=VT[k];o.VTM[i]=VTM[k]}
  return o}
function svMachines(){const M={MACH,EXSC};
  const e=exState();delete e.u;e.tool=ex.tool;M.ex=e;M.cut=[ex.load||0,ex.mf||2.6];
  if(EXP)M.ex2=JSON.parse(JSON.stringify(EXP));if(EXP3)M.ex3=JSON.parse(JSON.stringify(EXP3));
  M.dz=svPrim(DZ);M.gd=svPrim(GD);M.sh=svPrim(SH);M.veh={};for(const id of VORD)M.veh[id]=svPrim(VEH[id]);
  M.tr={};for(const c of TRUCKS){const B=c.Bed;M.tr[c.id]={TRK:svPrim(c.TRK),h:Float32Array.from(B.h),b:Float32Array.from(B.b),m:Float32Array.from(B.m),c:Float32Array.from(B.c)}}
  M.LBD=svPrim(LBD);if(typeof LGD!=='undefined')M.LGD=svPrim(LGD);if(typeof TRL!=='undefined')M.TRL=svPrim(TRL);
  if(typeof GRB!=='undefined')M.held=GRB.held.map(h=>TRE.logs.indexOf(h.l)).filter(i=>i>=0);
  M.world={night:!!NG.on,rain:!!RAIN.on};return M}
function svCapture(){SV.noTerr=true;let base;try{base=capOld()}finally{SV.noTerr=false}const E0=b64(new Uint8Array(0));base.ti=base.th=base.tb=base.tm=base.tc=E0;
  return{v:18,mode:MODE,date:Date.now(),base,terr:svTerrain(),mach:svMachines()}}
function svInfo(o){const ks=Object.keys(o.base.mach||{});return{v:18,mode:o.mode,date:o.date,money:o.base.eco?o.base.eco.money:0,mach:ks.length,cur:(o.mach&&MNAME[o.mach.MACH])||'',cells:o.terr.n}}

// ---- uygulama (yüklemede, start() sonrası) ----
function svApply(o){
  applyOld(o.base);
  const t=o.terr;for(let i=0;i<t.n;i++){const k=t.idx[i];for(const f of SVF)if(t[f])T[f][k]=t[f][i];AS[k]=t.AS[i];ROADK[k]=t.RK[i];LI[k]=t.LI[i];LD[k]=t.LD[i];VB[k]=t.VB[i];VT[k]=t.VT[i];VTM[k]=t.VTM[i];if(VB[k]>-1e8)VLIST.add(k)}
  OVD=true;T.dirty=true;T.dj0=0;T.dj1=N-1;h0Sync();
  const M=o.mach;if(M){
    if(M.ex){exLoad(M.ex);ex.u=null;if(M.ex.tool&&M.ex.tool!==ex.tool)setTool(M.ex.tool);CUTACC=Math.max(0,M.cut?M.cut[0]:0);ex.mf=M.cut?M.cut[1]:ex.mf;CUTMF=CUTACC*ex.mf}
    if(M.ex2&&EXP){Object.assign(EXP,M.ex2);if(ACT.ex2)parkBuild()}if(M.ex3&&EXP3){Object.assign(EXP3,M.ex3);if(ACT.ex3)inSlot('ex3',parkBuild)}
    if(typeof M.EXSC==='number'&&Math.abs(M.EXSC-EXSC)>1e-6){const c=exState();exApplyScale(M.EXSC);exLoad(c)}exNames();pose();drawCyls();
    if(ACT.dz){svPrimSet(DZ,M.dz);dzPose()}if(ACT.gd){svPrimSet(GD,M.gd);gdPose()}if(ACT.sh){svPrimSet(SH,M.sh);shPose()}
    for(const id of VORD)if(ACT[id]&&M.veh[id]){svPrimSet(VEH[id],M.veh[id]);vPose(VEH[id])}
    for(const c of TRUCKS){const s=M.tr[c.id];if(!s||!ACT[c.id])continue;svPrimSet(c.TRK,s.TRK);const B=c.Bed;B.h.set(s.h);B.b.set(s.b);B.m.set(s.m);B.c.set(s.c);B.dirty=true;useTruck(c);trkPose()}
    svPrimSet(LBD,M.LBD);if(M.LGD&&typeof LGD!=='undefined')svPrimSet(LGD,M.LGD);if(M.TRL&&typeof TRL!=='undefined')svPrimSet(TRL,M.TRL);
    if(typeof lbPose==='function'&&ACT.lb)try{lbPose()}catch(e){}if(typeof lgPose==='function')try{lgPose()}catch(e){}
    if(M.held&&typeof logRest==='function'){for(const i of M.held){const l=TRE.logs[i];if(l&&!l.tr)try{logRest(l)}catch(e){}}if(typeof logDraw==='function')logDraw()}
    if(M.world){if(M.world.night!==!!NG.on)toggleNight();if(M.world.rain!==!!RAIN.on)toggleRain()}
    if(M.MACH&&ACT[M.MACH]&&M.MACH!==MACH)setMach(M.MACH)}
  syncRows(T,tMesh,tColor,0,0,N-1);T.dj0=1e9;T.dj1=-1;GRD=true;GK0=0;GK1=N*N;wsInit()}

// ---- kaydet ----
async function svSave(slot,quiet){if(!started||SV.busy)return false;SV.busy=true;
  try{const o=svCapture();await svPut(slot,o);await svPut('meta:'+slot,svInfo(o));SV.t=60;SV.last=Date.now();if(!quiet)toast('💾 '+SVNAME[slot]+' kaydedildi','sv');return true}
  catch(e){if(!quiet)toast('Kayıt yapılamadı: tarayıcı depolaması kapalı ya da dolu','sv');SV.t=120;return false}finally{SV.busy=false}}
function svAuto(){if(started&&!SV.noAuto)return svSave('auto',true);return Promise.resolve(false)}
function saveGame(){SAVT=1e9;svAuto()}
function svTick(dt){if(!started)return;SV.t-=dt;if(SV.t<=0){SV.t=60;svAuto()}}

// ---- yükle: sayfayı yeniden aç, açılışta uygula ----
async function svLoadSlot(slot){if(!started){let o=null;try{o=await svGet(slot)}catch(e){}if(!o||o.v!==18){toast('Kayıt bulunamadı','sv');return}pnlClose();svStart(o,slot);return}
  try{sessionStorage.setItem('ism_load',slot)}catch(e){toast('Yükleme için oturum depolaması gerekli','sv');return}SV.noAuto=true;location.reload()}
async function svBoot(){let slot=null;try{slot=sessionStorage.getItem('ism_load');sessionStorage.removeItem('ism_load')}catch(e){}if(!slot)return;
  let o=null;try{o=slot==='file'?await svGet('file'):await svGet(slot)}catch(e){}
  if(!o||o.v!==18){toast('Kayıt bulunamadı','sv');return}
  svStart(o,slot)}
function svStart(o,slot){MODE=o.mode;document.body.classList.toggle('career',o.mode==='career');
  for(const k of MORD){const el=$(mcbId(k));if(el)el.checked=!!(o.base.mach&&o.base.mach[k])}
  start();
  try{svApply(o);toast('📂 '+(SVNAME[slot]||'Dosyadan')+' yüklendi'+(o.mode==='career'?' · '+fmt$(ECO.money):''),'sv')}catch(e){console.error(e);toast('Kayıt yüklenirken hata: '+e.message,'sv')}
  SV.t=60;SAVT=1e9;ecoHud();if(window.__svHook)try{window.__svHook()}catch(e){}}
function mcbId(k){return'm'+k[0].toUpperCase()+k.slice(1)}

// ---- dosyaya aktar / dosyadan yükle (gzip'li JSON; telefondan bilgisayara taşınır) ----
function svEnc(o){return JSON.stringify(o,(k,v)=>ArrayBuffer.isView(v)?{__ta:v.constructor.name,d:b64(new Uint8Array(v.buffer,v.byteOffset,v.byteLength))}:v)}
function svDec(s){return JSON.parse(s,(k,v)=>{if(v&&v.__ta){const u=ub64(v.d),C=self[v.__ta];return new C(u.buffer.slice(u.byteOffset,u.byteOffset+u.byteLength))}return v})}
async function svGz(str){if(typeof CompressionStream==='undefined')return new Blob([str],{type:'application/json'});
  return await new Response(new Blob([str]).stream().pipeThrough(new CompressionStream('gzip'))).blob()}
async function svGunz(blob){const b=new Uint8Array(await blob.slice(0,2).arrayBuffer());if(b[0]===0x1f&&b[1]===0x8b){if(typeof DecompressionStream==='undefined')throw new Error('Bu tarayıcı sıkıştırılmış kaydı açamıyor');
  return await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).text()}return await blob.text()}
async function svExport(slot){let o;try{o=slot?await svGet(slot):svCapture()}catch(e){o=null}if(!o){toast('Aktarılacak kayıt yok','sv');return}
  const d=new Date(o.date),p=n=>String(n).padStart(2,'0');
  const name='IsMakinesi_'+(o.mode==='career'?'kariyer':'serbest')+'_'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'_'+p(d.getHours())+p(d.getMinutes())+'.ismkayit';
  // claude.ai artifact görünümünde doğrudan indirme yok: platformun downloads yeteneği (izin listesinde .json var, sıkıştırmasız)
  const dl=(window.claude&&typeof window.claude.use==='function')?await window.claude.use('downloads').catch(()=>null):null;
  if(dl){try{await dl.save({filename:name.replace('.ismkayit','.json'),data:svEnc(o)});toast('📤 '+name.replace('.ismkayit','.json'),'sv')}catch(e){toast(e&&e.code==='declined'?'Dosyaya aktarma iptal edildi':'Bu görünümde dosya indirilemiyor; oyunu tarayıcıda (site) aç','sv')}return}
  const blob=await svGz(svEnc(o));
  if(window.__nativeSave){try{await window.__nativeSave(name,blob);toast('📤 '+name,'sv')}catch(e){if(!(e&&/cancel/i.test(e.message||'')))toast('Dosyaya aktarılamadı','sv')}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast('📤 '+name+' ('+(blob.size/1048576).toFixed(1)+' MB)','sv')}
function svImport(){const inp=document.createElement('input');inp.type='file';inp.accept='.ismkayit,.json,.gz,application/gzip,application/json';
  inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;try{const o=svDec(await svGunz(f));if(!o||o.v!==18||!o.base||!o.terr)throw new Error('geçersiz dosya');
    await svPut('file',o);svLoadSlot('file')}catch(e){toast('Dosya okunamadı: '+e.message,'sv')}};inp.click()}

// ---- panel ----
function svWhen(t){if(!t)return'';const d=new Date(t),p=n=>String(n).padStart(2,'0');return p(d.getDate())+'.'+p(d.getMonth()+1)+'.'+d.getFullYear()+' '+p(d.getHours())+':'+p(d.getMinutes())}
async function pnlSave(){const rows=[];for(const s of SV.slots)rows.push([s,await svMeta(s)]);let old=false;try{old=!!localStorage.getItem(SKEY)}catch(e){}
  let h='<h2>Kaydet / Yükle</h2><p class="mut">Kayıtlar bu tarayıcıda tutulur. Otomatik kayıt her dakika ve uygulamadan çıkınca yapılır. Telefon ile bilgisayar arasında taşımak ya da yedeklemek için dosyaya aktar.</p><div class="svl">';
  for(const[s,m]of rows){const inf=m?(m.mode==='career'?'⛏ Kariyer · '+fmt$(m.money):'🏗 Serbest mod')+' · '+svWhen(m.date)+(m.cur?' · '+m.cur:''):'<i>boş</i>';
    h+='<div class="svr"><b>'+SVNAME[s]+'</b><span class="mut">'+inf+'</span><span class="svb">'+(started&&s!=='auto'?'<button data-sv="save" data-s="'+s+'">💾 Kaydet</button>':'')+(m?'<button data-sv="load" data-s="'+s+'">📂 Yükle</button><button data-sv="exp" data-s="'+s+'">📤 Dosyaya</button><button data-sv="del" data-s="'+s+'">🗑</button>':'')+'</span></div>'}
  h+='</div><p>'+(started?'<button data-sv="expnow">📤 Şu anki oyunu dosyaya aktar</button> ':'')+'<button data-sv="imp">📥 Dosyadan yükle</button>'+(old?' <button data-sv="old">▶ Eski kariyer kaydı (v0.31 öncesi)</button>':'')+'</p>';
  h+='<p class="mut">Kaydedilenler: arazi (kazı, yığınlar, gevşek/sağlam katman, oyuklar), tüm makinelerin yeri, eklemleri, kova ve kamyon yükü, ataşman, dorse ve tomruklar, ağaçlar, binalar, tesis, sondajlar, para, gece/yağmur. Uçuşan topaklar kaydedilmez (kova içindeki yük hacim olarak korunur).</p>';
  pnlOpen('save',h)}
$('pnlB').addEventListener('click',async e=>{const b=e.target.closest('button[data-sv]');if(!b)return;const a=b.dataset.sv,s=b.dataset.s;
  if(a==='save'){const m=await svMeta(s);if(m&&!confirm(SVNAME[s]+' üzerine yazılsın mı?'))return;await svSave(s);pnlSave()}
  else if(a==='load'){if(started&&!confirm(SVNAME[s]+' yüklensin mi? Kaydedilmemiş ilerleme kaybolur.'))return;svLoadSlot(s)}
  else if(a==='del'){if(!confirm(SVNAME[s]+' silinsin mi? Geri alınamaz.'))return;try{await svDel(s);await svDel('meta:'+s)}catch(e){}pnlSave()}
  else if(a==='exp')svExport(s);else if(a==='expnow')svExport(null);else if(a==='imp')svImport();
  else if(a==='old'){pnlClose();if(started){try{sessionStorage.setItem('ism_oldcar','1')}catch(e){}location.reload()}else startMode('career',true)}});
addEventListener('load',()=>setTimeout(()=>{svBoot();try{if(sessionStorage.getItem('ism_oldcar')){sessionStorage.removeItem('ism_oldcar');startMode('career',true)}}catch(e){}
  svMeta('auto').then(m=>{if(m&&$('bLoadA')){$('bLoadA').textContent='▶ Devam et: '+(m.mode==='career'?'kariyer':'serbest mod')+' · '+svWhen(m.date);$('bLoadA').classList.remove('hidden')}}).catch(()=>{})},60));

$('bSave').onclick=()=>{PNL.cur==='save'?pnlClose():pnlSave()};$('bSaves').onclick=()=>pnlSave();$('bLoadA').onclick=()=>svLoadSlot('auto');
{const st=document.createElement('style');st.textContent='.svl{margin:6px 0}.svr{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.12)}.svr b{min-width:112px}.svr .mut{flex:1 1 210px;font-size:13px}.svb{display:flex;gap:4px;flex-wrap:wrap}.svb button,#pnlB button[data-sv]{padding:5px 9px}#pnl{z-index:60;background:rgba(20,20,23,.99)}';document.head.appendChild(st)}

