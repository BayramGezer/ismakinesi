/* ==================== v0.20: sağlam zemin katmanı (gömülen kova delik açmaz), ışık kontrolleri, araç menüsü ==================== */
// LI: gevşek yığının altındaki sağlam zeminin üst kotu (-1e9 = bilinmiyor, tamamı gevşek)
LI=new Float32Array(N*N).fill(-1e9);
function itop(k){return T.c[k]>0.5?T.h[k]:LI[k]}

/* ---------- Işıklar: farlar ve döner tepe lambası, makine başına aç/kapa ---------- */
const LT={hd:{},bc:{}};NG.own=null;NG.bmesh={};NG.bspr={};
function ngOwn(){if(NG.own)return;NG.own=true;const owner=new Map(),G=MGRP();
  for(const id of MORD){const g=G[id];if(!g)continue;g.traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material)||!o.material.emissive)return;const m=o.material,e=m.emissive,L=e.r+e.g+e.b;if(!(m.emissiveIntensity>0.2&&L>0.25))return;
    if(owner.has(m)&&owner.get(m)!==id){o.material=m.clone();owner.set(o.material,id)}else owner.set(m,id);const mm=o.material;const beacon=e.r>0.5&&e.g<0.35&&e.b<0.1;if(beacon&&!NG.bmesh[id])NG.bmesh[id]=o})}
  NG.mats=[];const seen=new Set();scene.traverse(o=>{const m=o.material;if(!m||Array.isArray(m)||seen.has(m)||!m.emissive)return;seen.add(m);const e=m.emissive,L=e.r+e.g+e.b;
    if(m.emissiveIntensity>0.2&&L>0.25)NG.mats.push({m,b:m.emissiveIntensity,beacon:e.r>0.5&&e.g<0.35&&e.b<0.1,own:owner.get(m)||null})});
  // tepe lambası olmayan makinelere ekle (kabin üstü)
  const BCP={tr:[3.4,3.15,0.5],mt:[4.6,6.35,-2.6],gd:[-1.3,3.45,0],sh:[1.6,6.6,2.2],dz:[-0.9,4.05,0.6]};
  for(const id of MORD){if(NG.bmesh[id]||!BCP[id]||!G[id])continue;const par=id==='sh'?(typeof shUp!=='undefined'?shUp:G[id]):G[id],m=M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),b=box(0.16,0.16,0.16,m,par,...BCP[id]);b.noOutline=true;NG.bmesh[id]=b;NG.mats.push({m,b:0.6,beacon:true,own:id})}}
const bcTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,170,60,1)');g.addColorStop(0.35,'rgba(255,120,20,.45)');g.addColorStop(1,'rgba(255,90,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
NG.bspot=new THREE.SpotLight(lin('#ff8a1a'),0,38,0.42,0.55,1.1);NG.bspot.castShadow=false;scene.add(NG.bspot,NG.bspot.target);
const _bw=new THREE.Vector3();
function toggleHead(id=MACH){ngInit();ngOwn();LT.hd[id]=!LT.hd[id];toast(MNAME[id]+': farlar '+(LT.hd[id]?'açık':'kapalı'));menuRefresh()}
function toggleBeacon(id=MACH){ngInit();ngOwn();if(!NG.bmesh[id]){toast('Bu makinede tepe lambası yok');return}LT.bc[id]=!LT.bc[id];toast(MNAME[id]+': tepe lambası '+(LT.bc[id]?'açık':'kapalı'));menuRefresh()}
function ngFrame2(dt){const tg=NG.on?1:0;NG.k+=cl_(tg-NG.k,-dt*0.8,dt*0.8);const k=NG.k,s=k*k*(3-2*k);NG.t+=dt;envApply(s);
  if(!NG.own){if(s<0.01&&!Object.values(LT.hd).some(v=>v)&&!Object.values(LT.bc).some(v=>v)){wMesh.material.emissiveIntensity=0.4;return}ngInit();ngOwn()}
  const fl=Math.pow(Math.max(0,Math.sin(NG.t*9)),3),fl2=Math.pow(Math.max(0,Math.sin(NG.t*9+3.14)),3);
  for(const e of NG.mats){if(e.own){const on=e.beacon?LT.bc[e.own]:LT.hd[e.own];e.m.emissiveIntensity=e.beacon?(on?e.b*(1.2+(3+3*s)*Math.max(fl,fl2)):e.b*0.3):(on?e.b*(1.6+2.6*s):e.b*0.2)}
    else e.m.emissiveIntensity=e.b*(1+s*2.6)}
  NG.gmat.opacity=s*0.9;for(const p of NG.glow)if(p.isMesh)p.visible=s>0.05;if(NG.win)NG.win.visible=s>0.3;
  // aktif makine: gerçek far ışıkları
  const id=WALK.on?null:MACH,G=id&&ngGroup(id),L=id&&NGLIGHT[id],hd=id&&LT.hd[id];
  for(let i=0;i<2;i++){const sp=NG.spots[i];sp.intensity=hd?0.7+2.8*s:0;if(hd&&G&&L){_p1.set(L[1][0],L[1][1],L[1][2]+(i?0.6:-0.6));G.localToWorld(_p1);sp.position.copy(_p1);_p2.set(L[1][0]+L[2][0]*10,L[1][1]+L[2][1]*10,L[1][2]+(i?2.4:-2.4));G.localToWorld(_p2);sp.target.position.copy(_p2)}}
  if(hd&&G&&L){_p1.set(L[1][0]-1.2,L[1][1]+1.6,L[1][2]);G.localToWorld(_p1);NG.work.position.copy(_p1)}NG.work.intensity=hd?0.3+1.4*s:0;
  // döner tepe lambası: aktif makinede gerçek turuncu spot, diğerlerinde parlama
  const bid=MACH,bm=NG.bmesh[bid];NG.bspot.intensity=0;
  if(LT.bc[bid]&&bm){bm.getWorldPosition(_bw);const a=NG.t*6.5;NG.bspot.position.set(_bw.x,_bw.y+0.12,_bw.z);NG.bspot.target.position.set(_bw.x+Math.cos(a)*8,_bw.y-2.8,_bw.z+Math.sin(a)*8);NG.bspot.intensity=2.2+5*s}
  for(const k_ of MORD){const on=LT.bc[k_]&&ACT[k_]&&NG.bmesh[k_];let sp=NG.bspr[k_];if(!on){if(sp)sp.visible=false;continue}
    if(!sp){sp=new THREE.Sprite(new THREE.SpriteMaterial({map:bcTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(sp);NG.bspr[k_]=sp}
    NG.bmesh[k_].getWorldPosition(_bw);sp.position.copy(_bw);sp.visible=true;const p=Math.max(fl,fl2);sp.scale.setScalar(0.6+p*(1.2+2.4*s));sp.material.opacity=0.25+0.75*p}
  for(const k_ of MORD){const g=ngGroup(k_);let b=NG.beams[k_];if(!g)continue;if(!b){b=new THREE.Mesh(NG.bgeo,NG.bmat);const e=NGLIGHT[k_];b.position.set(e[1][0],e[1][1],e[1][2]);b.rotation.z=Math.atan2(e[2][1],e[2][0]);b.renderOrder=5;g.add(b);NG.beams[k_]=b}
    b.visible=s>0.05&&LT.hd[k_]&&ACT[k_]&&((MOBJ()[k_].eng??2)===2)}
  NG.bmat.opacity=0.07*s;wMesh.material.emissiveIntensity=0.4*(1-0.8*s);if(s>0.3&&frameN%120===0)ngWindows()}

function digName(v){return v<0.95?'Çok yumuşak':v<1.15?'Kolay':v<1.45?'Normal':v<1.85?'Sert':'Çok sert'}
function digSlider(){const w=document.createElement('div');w.className='dsl';w.onclick=e=>e.stopPropagation();w.onpointerdown=e=>e.stopPropagation();
  const l=document.createElement('label');const r=document.createElement('input');r.type='range';r.min='0.8';r.max='2.2';r.step='0.05';r.value=String(DIGK);
  const upd=()=>{l.textContent='⛏ Kazı zorluğu: '+digName(DIGK)+' ('+DIGK.toFixed(2)+')'};upd();
  r.oninput=()=>{DIGK=parseFloat(r.value);upd();try{localStorage.setItem('ism_digk',String(DIGK))}catch(e){}};w.append(l,r);return w}
function goMenu(){const car=CAREER();if(!confirm(car?'Ana menüye dönülsün mü? Kariyer kaydedilecek.':'Ana menüye dönülsün mü? Serbest moddaki değişiklikler kaybolur.'))return;if(car){try{saveGame()}catch(e){}}try{sessionStorage.setItem('ism_menu','1')}catch(e){}location.reload()}
/* ---------- Menüler: alt çubuk sade, ayarlar açılır menülerde ---------- */
const MENU={};
function mkMenu(key,label,ids){const dd=document.createElement('div');dd.className='dd';dd.id='dd_'+key;const t=document.createElement('button');t.className='ddt';t.textContent=label;const m=document.createElement('div');m.className='menu';
  const dyn=document.createElement('div');dyn.className='dyn';m.append(dyn);for(const id of ids){const b=$(id);if(b)m.append(b)}dd.append(t,m);
  t.onclick=e=>{e.stopPropagation();const o=dd.classList.contains('open');menuClose();if(!o){dd.classList.add('open');menuRefresh()}};MENU[key]={dd,m,dyn,t};return dd}
function menuClose(){for(const k in MENU)MENU[k].dd.classList.remove('open')}
function mbtn(label,fn,on,keep){const b=document.createElement('button');b.textContent=label;if(on)b.className='on';b.onclick=e=>{e.stopPropagation();fn();if(!keep)menuClose();else menuRefresh();cv.focus()};return b}
function menuRefresh(){if(!MENU.arac)return;
  {const d=MENU.mach.dyn;d.innerHTML='';for(const k of MORD)if(ACT[k]){const b=mbtn((k===MACH?'● ':'')+MNAME[k],()=>setMach(k),k===MACH);d.append(b)}}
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
  const mm=mkMenu('mach','🚜 Makine ▾',[]),ar=mkMenu('arac','⚙ Araç ▾',['bCam','bTool','bDump']),is=mkMenu('is','💼 İş ▾',['bShop','bTasks','bSell','bPlant','bHoles','bPan']),ay=mkMenu('ayar','☰ Ayarlar ▾',['bSnd','bHelp','bQR','bReset']);
  const bm=$('bMach');bm.remove();MENU.mach.t.id='bMach';MENU.mach.t.classList.add('pri');
  const be=$('bEng'),bw=$('bWalk'),bb=$('bBlast');bar.innerHTML='';bar.append(mm,be,bw,ar,is,ay,bb);
  addEventListener('pointerdown',e=>{if(!e.target.closest||!e.target.closest('.dd'))menuClose()});
  const st=document.createElement('style');st.textContent=`.btns{z-index:80}.dd{position:relative}.dd .menu{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);display:none;flex-direction:column;gap:6px;background:rgba(20,20,23,.94);padding:8px;border-radius:12px;min-width:230px;max-height:70vh;overflow:auto;z-index:90;box-shadow:0 6px 24px rgba(0,0,0,.4)}
.dd.open .menu{display:flex}.dd .menu button{width:100%;text-align:left}.dd .dyn{display:flex;flex-direction:column;gap:6px}.dd .dyn:empty{display:none}.dd .mh{font:700 15px "Barlow Condensed",sans-serif;color:var(--y);padding:2px 4px}
button.on{background:#2f5d2a}.dsl{display:flex;flex-direction:column;gap:4px;padding:6px 8px;background:rgba(255,255,255,.06);border-radius:8px}.dsl label{font:600 14px Barlow,sans-serif}.dsl input{width:100%;accent-color:#f2b21b;touch-action:none}.dd.open>.ddt{outline:2px solid var(--y)}
body.mobile .dd .menu{top:calc(100% + 6px);bottom:auto;left:auto;right:0;transform:none;min-width:200px}`;document.head.append(st)})();
addEventListener('keydown',e=>{if(!started||e.repeat)return;if(e.code==='KeyU'&&!WALK.on)toggleHead();if(e.code==='KeyI'&&!WALK.on)toggleBeacon()});
