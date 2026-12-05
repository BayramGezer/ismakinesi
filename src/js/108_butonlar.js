/* ---------- Butonlar ---------- */
function applyMachines(){const sel={ex:$('mEx').checked,ex2:$('mEx2').checked,ex3:$('mEx3').checked,dz:$('mDz').checked,tr:$('mTr').checked,sh:$('mSh').checked,mt:$('mMt').checked,gd:$('mGd').checked,dr:$('mDr').checked,ch:$('mCh').checked,pv:$('mPv').checked,rl:$('mRl').checked,pk:$('mPk').checked,hv:$('mHv').checked,wl:$('mWl').checked,lb:$('mLb').checked,tk:!!($('mTk')&&$('mTk').checked),fl:!!($('mFl')&&$('mFl').checked)};for(const k in sel)if(mLocked(k))sel[k]=false;if(!Object.values(sel).some(v=>v))sel[mLocked('ex')?'dz':'ex']=true;
  for(const k of MORD)ACT[k]=sel[k];exInitPark();if(ACT.ex2){if(EXP.x>5000){EXP.x=DEFP.ex2.x;EXP.z=DEFP.ex2.z;EXP.yaw=DEFP.ex2.yaw}parkBuild()}else if(EXP){EXP.x=EXP.z=9000;parkUpd()}exInitPark3();if(ACT.ex3){if(EXP3.x>5000){EXP3.x=DEFP.ex3.x;EXP3.z=DEFP.ex3.z;EXP3.yaw=DEFP.ex3.yaw}inSlot('ex3',parkBuild)}else if(EXP3){EXP3.x=EXP3.z=9000;inSlot('ex3',parkUpd)}LBD.on=!!ACT.lb;lbT.visible=!!ACT.lb;if(typeof lgPose==='function')lgPose();
  const hide=(list)=>list.forEach(o=>{o.visible=false});
  if(!ACT.ex){hide([chassis,...cylBoom.map(c=>c.g),cylArm.g,cylBk.g,...sideL.map(c=>c.g),...hL.map(c=>c.g)]);ex.x=ex.z=9000;pose()}
  if(!ACT.dz){hide([dzG,...dzArms.map(c=>c.g),...dzLift.map(c=>c.g),dzTiltC.g,...dzRipC.map(c=>c.g),...dzRipL.map(c=>c.g)]);DZ.x=DZ.z=9000;DZ.moving=false;dzPose()}
  for(const c of TRUCKS)if(!ACT[c.id]){hide([c.truck,...c.hoists.map(h=>h.g)]);c.TRK.x=c.TRK.z=9000;c.truck.position.set(9000,0,9000);c.truck.updateMatrixWorld(true)}
  TACT=TRUCKS.filter(c=>ACT[c.id]);
  for(const k of VORD){if(ACT[k]){ACT[k]=false;activate(k)}}hideVeh();
  if(!ACT.gd){hide([gdG,...gdBar.map(c=>c.g),...gdLift.map(c=>c.g)]);GD.x=GD.z=9000;gdPose()}
  if(!ACT.sh){hide([shG,...Object.values(SHCYL).flat().map(c=>c.g)]);SH.x=SH.z=9000;shPose()}
  $('msel').style.display='none';MACH=MORD.find(k=>ACT[k]);cam.tx=undefined;if(MACH==='sh')cam.dist=40;if(MACH==='mt')cam.dist=34;hudM=''}
function start(){if(started)return;applyMachines();started=true;$('help').classList.add('hidden');setTimeout(()=>{engBtn();toast(MNAME[MACH]+' · motoru çalıştır: M ya da "Motor" düğmesi')},300);if(MOBILE){TCH.on=true;$('touch').classList.remove('hidden');touchUI();try{const el=document.documentElement;(el.requestFullscreen||el.webkitRequestFullscreen).call(el).catch(()=>{})}catch(e){}}audioInit();if(AU.ctx)AU.ctx.resume();ex.lastIn=performance.now();cv.focus()}
$('bGo').onclick=()=>startMode('free');
$('bBlast').onclick=()=>{blastStart();cv.focus()};$('bEng').onclick=()=>{toggleEngine();cv.focus()};
$('bTool').onclick=()=>{if(MACH==='ex')setTool({bucket:'hammer',hammer:'grapple',grapple:'bucket'}[ex.tool]);cv.focus()};
$('bQR').onclick=()=>$('qrbox').classList.add('on');$('qrbox').onclick=()=>$('qrbox').classList.remove('on');
$('bHelp').onclick=()=>{$('help').classList.toggle('hidden')};
$('bCam').onclick=()=>{toggleCam();cv.focus()};
$('bSnd').onclick=()=>{AU.on=!AU.on;$('bSnd').textContent='Ses: '+(AU.on?'açık':'kapalı');if(AU.on){audioInit();AU.ctx&&AU.ctx.resume()}cv.focus()};
$('bDump').onclick=()=>{const VT=viewTruck();if(!VT)return;useTruck(VT);const v=Bed.volume();if(v<0.05){toast('Kamyon boş');return}delivered+=v;Bed.h.fill(0);Bed.dirty=true;BMC.a.fill(0);BMCD=true;for(let i=0;i<DM.max;i++){if(DM.a[i]&&bedLocalAny(DM.x[i],DM.y[i],DM.z[i])===VT)killChunk(i)}toast(v.toFixed(1)+' m³ gönderildi (kasa boşaltıldı)');cv.focus()};
$('bReset').onclick=()=>{CR.st.fill(0);initTerrain();for(const c of TRUCKS){for(const k of['h','b','c','m'])c.Bed[k].fill(0);c.Bed.dirty=true;c.BMC.a.fill(0);c.BMCD=true}BMCD=true;syncRows(T,tMesh,tColor,0,0,N-1);GRD=true;GK0=0;GK1=N*N;ex.load=0;DM.a.fill(0);DM.sl.fill(0);DM.n=0;placeRocks();MC.a.fill(0);MCD=true;CUTACC=CUTMF=0;delivered=0;v15Init();v16Reset();syncRows(T,tMesh,tColor,0,0,N-1);cv.focus()};

