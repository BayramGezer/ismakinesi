/* ---------- Büyük ekskavatör (70 t sınıfı, CAT 374 boyutu): aynı fizik, ölçek 1.5 ---------- */
EMPTYG=new THREE.Group();
const CYL0=JSON.parse(JSON.stringify(CYL)),HYD0={QPUMP,PENG,SWT,QSW,QTR},EXBIG=1.5;
function exApplyScale(s){EXSC=s;chassis.scale.setScalar(s);for(const j in CYL){const e=j==='boom'?3:2;CYL[j].Ap=CYL0[j].Ap*s**e;CYL[j].Ar=CYL0[j].Ar*s**e;CYL[j].Q=CYL0[j].Q*s**(j==='boom'?3.5:3)}
  QPUMP=HYD0.QPUMP*s**3;PENG=HYD0.PENG*s**3;SWT=HYD0.SWT*s**4;QSW=HYD0.QSW*s**3;QTR=HYD0.QTR*s**3;CAP=CAP0*s**3;MMASS.ex=Math.round(21000*s**3);chassis.updateMatrixWorld(true)}
function exState(){const o={};for(const k in ex){const v=ex[k];o[k]=(v&&typeof v==='object')?JSON.parse(JSON.stringify(v)):v}return o}
function exLoad(o){for(const k in o){if(k==='s')continue;const v=o[k];if(v&&typeof v==='object'&&ex[k]&&typeof ex[k]==='object')Object.assign(ex[k],v);else ex[k]=v}}
function exInitPark(){if(EXP)return;EXP=exState();Object.assign(EXP,{x:9000,z:9000,yaw:0.35,swing:0,boom:0.75,arm:-1.9,bucket:-2.4,load:0,lift:0,lv:0,eng:0,s:EXBIG});
  if(!MNAME.ex2)MNAME.ex2='Büyük ekskavatör (70 t)';DEFP.ex2={x:-6,z:-64,yaw:0.35}}
function parkBuild(){if(!EXP)return;if(PARKG){scene.remove(PARKG)}const cur=exState(),cs=EXSC;exLoad(EXP);exApplyScale(EXP.s);pose();drawCyls();
  const piv=new THREE.Group(),y0=T.sample(EXP.x,EXP.z);piv.position.set(EXP.x,y0,EXP.z);piv.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(piv.matrixWorld).invert(),m4=new THREE.Matrix4();
  for(const p of[chassis,...cylBoom.map(c=>c.g),cylArm.g,cylBk.g,...sideL.map(c=>c.g),...hL.map(c=>c.g)]){p.updateMatrixWorld(true);const c=p.clone(true);const dl=[];c.traverse(o=>{if(o.isLight||o.isCamera)dl.push(o)});for(const o of dl)o.parent&&o.parent.remove(o);m4.multiplyMatrices(inv,p.matrixWorld);m4.decompose(c.position,c.quaternion,c.scale);piv.add(c)}
  piv.userData={yaw0:EXP.yaw};PARKG=piv;scene.add(piv);piv.visible=!!ACT[PSLOT]&&EXP.x<5000;exLoad(cur);exApplyScale(cs);pose();drawCyls()}
function parkUpd(){if(!PARKG||!EXP)return;PARKG.visible=!!ACT[PSLOT]&&EXP.x<5000;if(!PARKG.visible)return;PARKG.position.set(EXP.x,T.sample(EXP.x,EXP.z),EXP.z);PARKG.rotation.y=EXP.yaw-PARKG.userData.yaw0}
function exSwapOld(){}
function exSetBig(big){if((EXSC>1.2)===!!big)return;const cur=exState();exApplyScale(big?EXBIG:1);if(EXP){EXP.s=big?1:EXBIG;parkBuild()}if(big){MNAME.ex='Büyük ekskavatör (70 t)';MNAME.ex2='Ekskavatör'}else{MNAME.ex='Ekskavatör';MNAME.ex2='Büyük ekskavatör (70 t)'}pose();drawCyls()}
function v23Step(dt){ovStep(dt);parkUpd();inSlot('ex3',parkUpd)}

