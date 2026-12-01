/* ---------- Araç arayüzü, mod seçimi, paneller ---------- */
function vehLab(v){switch(v.id){
  case'dr':{const h=v.hole;return['Delik',h?h.depth.toFixed(1)+' / '+h.tgt+' m':(v.htype==='ex'?'arama 30 m':'patlatma 6 m'),h?h.depth/h.tgt:0,(v.ma<0.97?'Direği kaldır (R) · ':'Space: del · ')+'T: '+(v.htype==='ex'?'Arama sondajı':'Patlatma deliği')+' · boş delik '+HOLES.filter(q=>q.t==='bl'&&q.done&&!q.charged).length]}
  case'ch':{const n=HOLES.filter(h=>h.t==='bl'&&h.done&&!h.charged).length,c=HOLES.filter(h=>h.charged).length;return['Dolu delik',c+' dolu · '+n+' boş',Math.min(1,v.holeP/1.3),'Deliğin yanında dur, Space basılı tut · X ile ateşle']}
  case'pv':return['Tabla',v.sd>0.9?'İNDİ: asfaltlıyor':'kalkık',v.sd,'F/↓ tablayı indir, yavaş sür · asfalt '+ECO.paved.toFixed(0)+' m² · zemin: '+surf(v.x,v.z).n];
  case'rl':return['Sıkıştırma',surf(v.x,v.z).n,0,'Taze asfaltın üstünden geç: sıkışınca kamyonlar tam hızda gider'];
  case'lb':if(TRL.att!=='low')return trlLab(v);return['Yük',(v.cargo&&v.cargo.length?v.cargo.map(k=>MNAME[k]).join(', '):'boş')+' · rampa '+(LBD.ramp>0.97?'aşağıda':LBD.ramp<0.03?'yukarıda':'%'+Math.round(LBD.ramp*100)),LBD.ramp,'↓ rampayı indir · makineyle rampadan güverteye çık · lowbed\'e bin, ↑ rampayı kaldır, götür'];
  case'wl':return['Kova',(v.load).toFixed(1)+' / '+WL_CAP+' m³'+(v.lift>0.01?' · ön kalktı':''),v.load/WL_CAP,'↑↓ kol · ←→ (Q/E) kova devir · yığına sür, kovayı kaldır, kamyona boşalt'];
  case'hv':return['Vinç',['hazır','uzanıyor','kesiyor','düşüyor','tomrukluyor','toplanıyor'][HVQ.ph],0,'Ağacın yanında dur, Space: kes ve tomrukla · kesilen ağaç '+(ECO.wood||0)];
  default:return['Zemin',surf(v.x,v.z).n,surf(v.x,v.z).vf,panSpot()?'Suyun kenarındasın: Tava (P)':'Nehir kuzeyde · zemin: '+surf(v.x,v.z).n]}}
function vehTouch(t,L,Rl){L.textContent='Gaz · direksiyon';
  if(MACH==='dr'){t.append(holdBtn('Del','hit'));Rl.textContent='Direk ↕'}
  else if(MACH==='ch'){t.append(holdBtn('Doldur','hit'));Rl.textContent='—'}
  else if(MACH==='pv'){Rl.textContent='Tabla ↓ indir · ↑ kaldır'}
  else if(MACH==='hv'){t.append(holdBtn('Kes','hit'));Rl.textContent='—'}
  else if(MACH==='wl'){Rl.textContent='Kol ↕ · kova ↔'}
  else if(MACH==='lb'){Rl.textContent=TRL.att==='low'?'Rampa ↕':'—';const b=document.createElement('button');b.textContent='Dorse ayır/tak';b.onclick=()=>trlCouple();t.append(b)}
  else if(MACH==='pk'){Rl.textContent='—'}
  else Rl.textContent='—'}
function vehHelp(m){return{dr:'Sondaj: R/F direk, Space del, T delik tipi (patlatma/arama), K sonuçlar',ch:'Şarj aracı: patlatma deliğinin yanında dur, Space basılı tut. X ile ateşle',pv:'Finişer: F/↓ tablayı indir, yavaşça sür. Silindirle sıkıştır',rl:'Silindir: taze asfaltın üstünden geç',wl:'Ön yükleyici: kovayı yere indir, yığına sür (dolar), ↑ ile kaldır, kamyonun yanında ← ile boşalt. Kovayı bastırınca ön taraf kalkar',hv:'Harvester: ağaca yaklaş, dur, Space ile kes. Kütükleri ekskavatör ya da dozerle sök',pk:'Pikap: nehir kenarında dur, P ile tava çalkala'}[m]}
function startMode(mode,cont){MODE=mode;document.body.classList.toggle('career',mode==='career');
  if(mode==='career'){for(const k of MORD){const el=$('m'+k[0].toUpperCase()+k.slice(1));if(el)el.checked=(k==='ex'||k==='pk')}
    if(!cont){Object.assign(ECO,{money:300,gold:0,price:85,sold:0,prod:0,pans:0,sluiceG:0,assays:0,best:0,blasts:0,holesBl:0,oreT:0,buyT:0,paved:0,fuel:0,tasks:{},t:0})}}
  start();
  if(mode==='free')freeSetup();
  else{if(cont&&loadGame()){syncRows(T,tMesh,tColor,0,0,N-1);T.dj0=1e9;T.dj1=-1;GRD=true;GK0=0;GK1=N*N;wsInit();toast('Kayıt yüklendi · '+fmt$(ECO.money))}else{setMach('pk');setTimeout(pnlTasks,600)}SAVT=20}
  ecoHud()}
$('bCar').onclick=()=>startMode('career',false);$('bCont').onclick=()=>startMode('career',true);
if(hasSave())$('bCont').classList.remove('hidden');
$('pnlX').onclick=pnlClose;
$('pnlB').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.buy)buy(b.dataset.buy);if(b.dataset.assay){const h=HOLES[+b.dataset.assay];if(h){assay(h);pnlHoles()}}});
$('bShop').onclick=()=>PNL.cur==='shop'?pnlClose():pnlShop();$('bTasks').onclick=()=>PNL.cur==='tasks'?pnlClose():pnlTasks();
$('bPlant').onclick=()=>PNL.cur==='plant'?pnlClose():pnlPlant();$('bHoles').onclick=()=>PNL.cur==='holes'?pnlClose():pnlHoles();
$('bSell').onclick=()=>{sellGold();cv.focus()};$('bPan').onclick=()=>{panStart();cv.focus()};
setInterval(()=>{if(PNL.cur==='plant')pnlPlant()},1000);

let PROPS=null;

