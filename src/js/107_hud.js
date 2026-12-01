/* ---------- HUD ---------- */
let delivered=0;
const setBar=(el,f)=>{el.style.width=(Math.max(0,Math.min(1,f))*100).toFixed(1)+'%'};
const HB={gB:$('gB'),gT:$('gT'),gR:$('gR'),gL:$('gL'),gF:$('gF')};
let hudM='';
function hud(){const VT=viewTruck();if(VT)useTruck(VT);const bv=VT?Bed.volume():0,VV=VEH[MACH],isG=MACH==='gd',isD=MACH==='dz'||isG,isT=MACH==='tr'||MACH==='mt',isS=MACH==='sh',M_=curM(),engTxt=M_.eng===1?'Marş basılıyor…':'Motor kapalı · M ile çalıştır';
  const mk=MACH+ex.tool;if(mk!==hudM){hudM=mk;$('lB').textContent=VV?vehLab(VV)[0]:isS?'Kova':isT?'Kasa':isD?'Bıçak önü yük':ex.tool==='hammer'?'Kırıcı':ex.tool==='grapple'?'Kıskaç':'Kova';$('lF').textContent=VV?'Hız':isT?'Hız':isD?'İtme direnci':'Kazma kuvveti';
    $('circ').style.display=MACH==='ex'?'':'none';$('bTool').style.display=MACH==='ex'?'':'none';$('bMach').textContent='🚜 '+MNAME[MACH]+' ▾';$('bDump').style.display=TACT.length?'':'none'}
  if(VV){const L=vehLab(VV);$('tB').textContent=L[1];setBar(HB.gB,L[2]);$('tR').textContent=Math.round(VV.rpm)+' rpm';setBar(HB.gR,VV.rpm/VV.maxR);$('tL').textContent=Math.round(VV.pow*100)+'%';setBar(HB.gL,VV.pow);
    $('tF').textContent=(Math.abs(VV.v)*3.6).toFixed(1)+' km/sa';setBar(HB.gF,Math.abs(VV.v)/VV.vmax);$('tI').textContent=VV.eng!==2?engTxt:L[3]}
  else if(isS){$('tB').textContent=SH.load.toFixed(1)+' / 29 m³';setBar(HB.gB,SH.load/SH_CAP);
    $('tR').textContent=Math.round(SH.rpm)+' rpm';setBar(HB.gR,SH.rpm/2000);$('tL').textContent=Math.round(SH.pow*100)+'%';setBar(HB.gL,SH.pow);
    $('tF').textContent=Math.round(SH.fcut/1000)+' kN';setBar(HB.gF,SH.fcut/SH_FMAX);
    $('tI').textContent=SH.eng!==2?engTxt:SH.clam>0.1?'Alt kapak açık: boşaltıyor':SH.relief?'Kesme kuvveti sınırda: daha ince dilim al':SH.idle?'Otomatik rölanti':'Çalışma devri · 2 x 1450 kW'}
  else if(isT){$('tB').textContent=bv.toFixed(1)+' m³ · '+(bv*DENS).toFixed(1)+' t';setBar(HB.gB,bv/TC.cap);
    $('tR').textContent=Math.round(TRK.rpm)+' rpm';setBar(HB.gR,TRK.rpm/2200);$('tL').textContent=Math.round(TRK.pow*100)+'%';setBar(HB.gL,TRK.pow);
    $('tF').textContent=(Math.abs(TRK.v)*3.6).toFixed(0)+' km/sa';setBar(HB.gF,Math.abs(TRK.v)/TC.vmax);
    $('tI').textContent=TRK.eng!==2?engTxt:'Zemin: '+surf(TRK.x,TRK.z).n+' · kasa '+Math.round(TRK.tip*57.3)+'°'+(inDump(TRK.x,TRK.z)?' · döküm alanındasın':' · döküm alanı: turuncu direkler')}
  else if(isG){$('tB').textContent=GD.vpile.toFixed(1)+' m³';setBar(HB.gB,GD.vpile/4);
    $('tR').textContent=Math.round(GD.rpm)+' rpm';setBar(HB.gR,GD.rpm/2200);$('tL').textContent=Math.round(GD.pow*100)+'%';setBar(HB.gL,GD.pow);
    $('tF').textContent=Math.round(GD.fpush/1000)+' kN';setBar(HB.gF,GD.fpush/110e3);
    $('tI').textContent=GD.eng!==2?engTxt:(Math.abs(GD.v)*3.6).toFixed(1)+' km/sa · bıçak '+GD.bl.toFixed(2)+' m · açı '+Math.round(GD.ang*57.3)+'° · kaydırma '+GD.ss.toFixed(2)+' m'+(GD.slip>0.5?' · PATİNAJ':'')}
  else if(isD){$('tB').textContent=DZ.vpile.toFixed(1)+' m³';setBar(HB.gB,DZ.vpile/9);
    $('tR').textContent=Math.round(DZ.rpm)+' rpm';setBar(HB.gR,DZ.rpm/2000);$('tL').textContent=Math.round(DZ.pow*100)+'%';setBar(HB.gL,DZ.pow);
    $('tF').textContent=Math.round(DZ.fpush/1000)+' kN';setBar(HB.gF,DZ.fpush/430e3);
    $('tI').textContent=DZ.eng!==2?engTxt:(Math.abs(DZ.v)*3.6).toFixed(1)+' km/sa · bıçak '+DZ.bl.toFixed(2)+' m · ripper '+DZ.rp.toFixed(2)+' m'+(DZ.slip>0.5?' · PATİNAJ':'')}
  else{$('tB').textContent=ex.tool==='hammer'?(ex.hamOn?'vuruyor':'hazır'):ex.tool==='grapple'?(GRB.held.length+' tomruk · '+(GRB.mass/1000).toFixed(1)+' t · '+(ex.gj>0.5?'açık':'kapalı')):ex.load.toFixed(2)+' m³';setBar(HB.gB,ex.tool==='hammer'?(ex.hamOn?1:0):ex.tool==='grapple'?GRB.held.length/4:ex.load/CAP);
    $('tR').textContent=Math.round(ex.rpm)+' rpm';setBar(HB.gR,ex.rpm/2000);$('tL').textContent=Math.round(ex.pow*100)+'%';setBar(HB.gL,ex.pow);
    $('tF').textContent=Math.round(ex.fdig/1000)+' kN';setBar(HB.gF,ex.fdig/150e3);
    $('tI').textContent=ex.eng!==2?engTxt:ex.idle?'Otomatik rölanti':'Çalışma devri'}
  $('tT').textContent=VT?bv.toFixed(1)+' m³ · '+(bv*DENS).toFixed(0)+' t':'—';setBar(HB.gT,VT?bv/TC.cap:0);
  $('tS').textContent=delivered.toFixed(1)+' m³ · '+(delivered*DENS).toFixed(0)+' t · '+TRIPS+' sefer';
  if(MACH==='ex')for(const[id,j]of[['B','boom'],['A','arm'],['K','bucket'],['S','swing']]){const p=ex.p[j];$('p'+id).textContent=Math.round(p/1e5)+' bar';
    const b=$('b'+id);setBar(b.firstElementChild,p/PREL);b.classList.toggle('rel',p>=PREL-1)}}
function setMach(m){if(m==='ex2'||m==='ex3'){if(!ACT[m])return;if(!ACT.ex){toast('Önce ilk ekskavatörü de sahaya çıkar');return}inSlot(m,exSwap);m='ex'}if(!ACT[m])return;menuClose&&menuClose();if(WALK.on){WALK.on=false;wkG.visible=false;WALK.pend=null;if(cam.dist0)cam.dist=cam.dist0}const was=MACH;MACH=m;cam.tx=undefined;if(m==='sh')cam.dist=Math.max(cam.dist,40);else if(m==='mt')cam.dist=Math.max(cam.dist,34);else if((was==='sh'||was==='mt')&&cam.dist>30)cam.dist=19;touchUI();engBtn();
  const hint=curM().eng!==2?' · motoru çalıştır: M':'';toast((m==='tr'||m==='mt'?(m==='mt'?'Maden kamyonu':'Kamyon')+': W gaz, S fren/geri, A/D direksiyon, R/F damper. Turuncu direkli döküm sahasına dök':m==='dz'?'Dozer: W/S gaz, A/D yön, ↑↓ bıçak, ←→ tilt, R/F ripper':m==='sh'?'Shovel: W/S arm, ↑↓ bom, ←→ kova, A/D dönüş, R alttan boşalt':VEH[m]?vehHelp(m):m==='gd'?'Greyder: W/S gaz, A/D direksiyon, ↑↓ bıçak, ←→ bıçak açısı, Q/E kaydır, R/F yan eğim':'Ekskavatör')+hint);cv.focus()}
function nextMach(){const a=MORD.filter(k=>ACT[k]);setMach(a[(a.indexOf(MACH)+1)%a.length])}

