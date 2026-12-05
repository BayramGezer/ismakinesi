/* ---------- Giriş ---------- */
const keys={};let started=false;
// dokunmatik çubuklar: sol (lx,ly) ve sağ (rx,ry), -1..1, aşağı/sağ pozitif
const TCH={jump:false,lx:0,ly:0,rx:0,ry:0,drive:false,hit:false,rpD:false,rpU:false,dump:false,on:false};
function makeStick(el,cb){const kn=el.querySelector('.knob'),R=58;let id=null,cx=0,cy=0;
  const mv=e=>{if(e.pointerId!==id)return;let dx=(e.clientX-cx)/R,dy=(e.clientY-cy)/R;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}kn.style.transform=`translate(${dx*R}px,${dy*R}px)`;cb(dx,dy);e.preventDefault()};
  el.addEventListener('pointerdown',e=>{id=e.pointerId;el.setPointerCapture(id);const r=el.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;if(!started)return;mv(e)});
  el.addEventListener('pointermove',mv);const up=e=>{if(e.pointerId!==id)return;id=null;kn.style.transform='';cb(0,0)};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
makeStick($('stL'),(x,y)=>{TCH.lx=x;TCH.ly=y});makeStick($('stR'),(x,y)=>{TCH.rx=x;TCH.ry=y});
function holdBtn(label,key,cls){const b=document.createElement('button');b.textContent=label;if(cls)b.className=cls;const on=e=>{TCH[key]=true;b.classList.add('on');e.preventDefault()},off=()=>{TCH[key]=false;b.classList.remove('on')};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('pointerleave',off);return b}
function touchUI(){if(!TCH.on)return;const t=$('tbtn');t.innerHTML='';const L=$('labL'),Rl=$('labR');if(WALK.on){walkTouch(t,L,Rl);return}
  if(MACH==='sh'){const d=document.createElement('button');d.textContent=TCH.drive?'Yürüyüş':'Çalışma';if(TCH.drive)d.className='on';d.onclick=()=>{TCH.drive=!TCH.drive;touchUI()};t.append(d,holdBtn('Boşalt','dump'));
    L.textContent=TCH.drive?'Paletler: ileri / dön':'Arm · dönüş';Rl.textContent='Bom · kova';return}
  if(MACH==='ex'){const d=document.createElement('button');d.textContent=TCH.drive?'Yürüyüş':'Çalışma';if(TCH.drive)d.className='on';d.onclick=()=>{TCH.drive=!TCH.drive;touchUI()};t.append(d);
    if(ex.tool==='hammer')t.append(holdBtn('Vur','hit'));if(ex.tool==='grapple'){const g=document.createElement('button');g.textContent='Kıskaç aç/kapa';g.onclick=()=>grapToggle();t.append(g,holdBtn('Döndür ↺','grL'),holdBtn('Döndür ↻','grR'))}
    L.textContent=TCH.drive?'Paletler: ileri / dön':'Arm · dönüş';Rl.textContent='Bom · kova'}
  else if(VEH[MACH]){vehTouch(t,L,Rl)}
  else if(MACH==='gd'){t.append(holdBtn('Kaydır ◀','ssL'),holdBtn('Kaydır ▶','ssR'),holdBtn('Eğim ▲','rpU'),holdBtn('Eğim ▼','rpD'));L.textContent='Gaz · direksiyon';Rl.textContent='Bıçak ↕ · açı ↔'}
  else if(MACH==='dz'){t.append(holdBtn('Ripper ▼','rpD'),holdBtn('Ripper ▲','rpU'));L.textContent='Gaz · yön';Rl.textContent='Bıçak · tilt'}
  else{L.textContent='Gaz / fren · direksiyon';Rl.textContent='Damper ▲▼'}}
function dzAuto(){DZ.auto=!DZ.auto;DZ.hY=null;toast(DZ.auto?'Otomatik bıçak açık: kesme kotu sabit tutulur':'Otomatik bıçak kapalı');touchUI()}
for(const ev of['contextmenu','selectstart','dragstart'])addEventListener(ev,e=>{if(!(e.target&&e.target.closest&&e.target.closest('input,textarea')))e.preventDefault()},{passive:false});
const tdz=v=>Math.abs(v)<0.12?0:(v-Math.sign(v)*0.12)/0.88;
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='F9'&&!e.repeat){e.preventDefault();fizToggle()}if(/^Arrow|Space/.test(e.code))e.preventDefault();if(e.code==='KeyV'&&!e.repeat)toggleCam();if(!e.repeat&&started){if(e.code==='Digit1'){if(MACH==='ex'&&(ACT.ex2||ACT.ex3))setMach(ACT.ex2&&ACT.ex3?(EXNXT=EXNXT==='ex2'?'ex3':'ex2'):ACT.ex2?'ex2':'ex3');else setMach('ex')}if(e.code==='Digit2')setMach('dz');if(e.code==='Digit3')setMach('tr');if(e.code==='Digit4')setMach('sh');if(e.code==='Digit5')setMach('mt');if(e.code==='Digit6')setMach('gd');{const dk={Digit7:'dr',Digit8:'ch',Digit9:'pv',Digit0:'rl',Minus:'pk',Equal:'hv',Backslash:'wl',IntlBackslash:'wl',BracketRight:'lb',Semicolon:'tk',Quote:'tk',Comma:'fl'}[e.code];if(dk)setMach(dk)}if(e.code==='KeyX')blastStart();if(e.code==='KeyN'&&!e.repeat)toggleNight();if(e.code==='KeyP')panStart();if(e.code==='KeyT'&&MACH==='dr')toggleHT();if(e.code==='KeyB'&&CAREER())(PNL.cur==='shop'?pnlClose():pnlShop());if(e.code==='F6'){e.preventDefault();PNL.cur==='save'?pnlClose():pnlSave()}if(e.code==='F7'){e.preventDefault();bpSet(!BP.on)}if(e.code==='KeyJ'&&CAREER())(PNL.cur==='tasks'?pnlClose():pnlTasks());if(e.code==='KeyK')(PNL.cur==='holes'?pnlClose():pnlHoles());if(e.code==='KeyL')(PNL.cur==='plant'?pnlClose():pnlPlant());if(e.code==='Escape')pnlClose();if(e.code==='KeyM')toggleEngine();if(e.code==='KeyT'&&MACH==='ex')setTool({bucket:'hammer',hammer:'grapple',grapple:'bucket'}[ex.tool]);if(e.code==='KeyG'&&MACH==='dz'&&!WALK.on)dzAuto()}});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
const ax=(p,n)=>(keys[p]?1:0)-(keys[n]?1:0);
const dz=v=>Math.abs(v)<0.15?0:(v-Math.sign(v)*0.15)/0.85;
let GPA=false;
function readDz(){const i={thr:ax('KeyW','KeyS'),st:ax('KeyA','KeyD'),bl:ax('ArrowDown','ArrowUp'),tl:ax('ArrowRight','ArrowLeft'),rp:ax('KeyR','KeyF')};
  if(TCH.on){i.thr+=-tdz(TCH.ly);i.st+=-tdz(TCH.lx);i.bl+=tdz(TCH.ry);i.tl+=tdz(TCH.rx);i.rp+=(TCH.rpD?1:0)-(TCH.rpU?1:0)}
  try{const gp=navigator.getGamepads&&[...navigator.getGamepads()].find(g=>g);if(gp){const a=gp.axes,b=gp.buttons,bv=n=>b[n]?b[n].value:0;
    i.thr+=-dz(a[1]||0);i.st+=-dz(a[0]||0);i.tl+=dz(a[2]||0);i.bl+=dz(a[3]||0);i.rp+=bv(6)-bv(7)}}catch(e){}
  for(const k in i)i[k]=Math.max(-1,Math.min(1,i[k]));return i}
function readTr(){const i={thr:ax('KeyW','KeyS'),st:ax('KeyA','KeyD'),bed:ax('KeyR','KeyF')};
  if(TCH.on){i.thr+=-tdz(TCH.ly);i.st+=-tdz(TCH.lx);i.bed+=-tdz(TCH.ry)}
  try{const gp=navigator.getGamepads&&[...navigator.getGamepads()].find(g=>g);if(gp){const a=gp.axes,b=gp.buttons,bv=n=>b[n]?b[n].value:0;i.thr+=bv(7)-bv(6);i.st+=-dz(a[0]||0);i.bed+=-dz(a[3]||0)}}catch(e){}
  for(const k in i)i[k]=Math.max(-1,Math.min(1,i[k]));return i}
function readInput(){const i={swing:ax('KeyA','KeyD'),arm:ax('KeyW','KeyS'),boom:ax('ArrowDown','ArrowUp'),bucket:ax('ArrowRight','ArrowLeft'),l:ax('KeyQ','KeyZ'),r:ax('KeyE','KeyC')};
  if(TCH.on){const lx=tdz(TCH.lx),ly=tdz(TCH.ly);if(TCH.drive){const f=-ly;i.l+=f+lx*0.9;i.r+=f-lx*0.9}else{i.swing+=-lx;i.arm+=-ly}i.boom+=tdz(TCH.ry);i.bucket+=tdz(TCH.rx)}
  try{const gp=navigator.getGamepads&&[...navigator.getGamepads()].find(g=>g);if(gp){const a=gp.axes,b=gp.buttons,bv=n=>b[n]?b[n].value:0;
    i.swing+=-dz(a[0]||0);i.arm+=-dz(a[1]||0);i.bucket+=dz(a[2]||0);i.boom+=dz(a[3]||0);i.l+=bv(4)-bv(6);i.r+=bv(5)-bv(7);GPA=!!(b[0]&&b[0].pressed)}}catch(e){}
  for(const k in i)i[k]=Math.max(-1,Math.min(1,i[k]));return i}

