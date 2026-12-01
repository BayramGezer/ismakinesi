/* ---------- Menüler: alt çubuk sade, ayarlar açılır menülerde ---------- */
const MENU={};
function mkMenu(key,label,ids){const dd=document.createElement('div');dd.className='dd';dd.id='dd_'+key;const t=document.createElement('button');t.className='ddt';t.textContent=label;const m=document.createElement('div');m.className='menu';
  const dyn=document.createElement('div');dyn.className='dyn';m.append(dyn);for(const id of ids){const b=$(id);if(b)m.append(b)}dd.append(t,m);
  t.onclick=e=>{e.stopPropagation();const o=dd.classList.contains('open');menuClose();if(!o){dd.classList.add('open');menuRefresh()}};MENU[key]={dd,m,dyn,t};return dd}
function menuClose(){for(const k in MENU)MENU[k].dd.classList.remove('open')}
function mbtn(label,fn,on,keep){const b=document.createElement('button');b.textContent=label;if(on)b.className='on';b.onclick=e=>{e.stopPropagation();fn();if(!keep)menuClose();else menuRefresh();cv.focus()};return b}
function menuRefresh(){if(!MENU.arac)return;
  {const d=MENU.mach.dyn;d.innerHTML='';for(const k of MORD)if(ACT[k]){const b=mbtn((k===MACH?'● ':'')+MNAME[k],()=>setMach(k),k===MACH);d.append(b)}if(fvLocked()){const b=mbtn('Tam sürüm',()=>fvShow());b.classList.add('fvm');b.prepend(fvIc(FV_ICL));d.append(b)}}
  {const d=MENU.arac.dyn;d.innerHTML='';const id=MACH,h=document.createElement('div');h.className='mh';h.textContent=MNAME[id];d.append(h);
    d.append(mbtn('💡 Farlar: '+(LT.hd[id]?'açık':'kapalı')+' (U)',()=>toggleHead(),LT.hd[id],true));
    d.append(mbtn('🚨 Tepe lambası: '+(LT.bc[id]?'açık':'kapalı')+' (I)',()=>toggleBeacon(),LT.bc[id],true));
    d.append(mbtn((curM().eng===2?'■ Motoru durdur':'▶ Motoru çalıştır')+' (M)',()=>toggleEngine(),curM().eng===2,true));
    if(id==='dz'){d.append(mbtn('Otomatik bıçak: '+(DZ.auto?'açık':'kapalı')+' (G)',dzAuto,DZ.auto,true))}
    if(id==='dr'){d.append(mbtn('Delik tipi: '+(VEH.dr.htype==='ex'?'arama':'patlatma')+' (T)',toggleHT,false,true))}
    if(id==='pk'){d.append(mbtn('🥘 Tava çalkala (P)',panStart))}
    d.append(mbtn('🚶 Makineden in (Enter)',walkToggle))}
  {const d=MENU.ayar.dyn;d.innerHTML='';d.append(digSlider(),mbtn('🏠 Ana menü (mod seç)',goMenu),mbtn((NG.on?'☀️ Gündüz':'🌙 Gece')+' (N)',toggleNight,NG.on,true),mbtn((RAIN.on?'☀️ Yağmuru durdur':'🌧 Yağmur')+' (Y)',toggleRain,RAIN.on,true))}}
(function(){const bar=document.querySelector('.btns');const hid=document.createElement('div');hid.style.display='none';document.body.append(hid);for(const id of['bNight','bRain'])$(id)&&hid.append($(id));
  const keep=['bEng','bWalk','bBlast'];
  const mm=mkMenu('mach','🚜 Makine ▾',[]),ar=mkMenu('arac','⚙ Araç ▾',['bCam','bTool','bDump']),is=mkMenu('is','💼 İş ▾',['bShop','bTasks','bSell','bPlant','bHoles','bPan']),ay=mkMenu('ayar','☰ Ayarlar ▾',['bSave','bBP','bSnd','bHelp','bQR','bReset','bFiz','bRight']);
  const bm=$('bMach');bm.remove();MENU.mach.t.id='bMach';MENU.mach.t.classList.add('pri');
  const be=$('bEng'),bw=$('bWalk'),bb=$('bBlast');bar.innerHTML='';bar.append(mm,be,bw,ar,is,ay,bb);
  addEventListener('pointerdown',e=>{if(!e.target.closest||!e.target.closest('.dd'))menuClose()});
  const st=document.createElement('style');st.textContent=`.btns{z-index:80}.dd{position:relative}.dd .menu{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);display:none;flex-direction:column;gap:6px;background:rgba(20,20,23,.94);padding:8px;border-radius:12px;min-width:230px;max-height:70vh;overflow:auto;z-index:90;box-shadow:0 6px 24px rgba(0,0,0,.4)}
.dd.open .menu{display:flex}.dd .menu button{width:100%;text-align:left}.dd .dyn{display:flex;flex-direction:column;gap:6px}.dd .dyn:empty{display:none}.dd .mh{font:700 15px "Barlow Condensed",sans-serif;color:var(--y);padding:2px 4px}
button.on{background:#2f5d2a}.dsl{display:flex;flex-direction:column;gap:4px;padding:6px 8px;background:rgba(255,255,255,.06);border-radius:8px}.dsl label{font:600 14px Barlow,sans-serif}.dsl input{width:100%;accent-color:#f2b21b;touch-action:none}.dd.open>.ddt{outline:2px solid var(--y)}
body.mobile .dd .menu #bCam,body.mobile .dd .menu #bSnd,body.mobile .dd .menu #bReset{display:block}body.mobile .dd .menu{top:calc(100% + 6px);bottom:auto;left:auto;right:0;transform:none;min-width:200px}`;document.head.append(st)})();
addEventListener('keydown',e=>{if(!started||e.repeat)return;if(e.code==='KeyU'&&!WALK.on)toggleHead();if(e.code==='KeyI'&&!WALK.on)toggleBeacon()});

