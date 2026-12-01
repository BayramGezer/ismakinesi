/* ---------- Hidrolik + yük modeli ---------- */
const AX=new V3(),UPW=new V3(),pB=new V3(),pA=new V3(),pK=new V3(),pS=new V3(),tip=new V3(),vdem=new V3(),Fs=new V3(),gF=new V3(),_c=new V3(),_r=new V3();
function torque(piv,p,Fv,axis){_r.subVectors(p,piv);_c.crossVectors(_r,Fv);return _c.dot(axis)}
function hydraulics(u,dt){
  AX.set(0,0,1).transformDirection(upper.matrixWorld);UPW.set(0,1,0).transformDirection(chassis.matrixWorld);
  boomG.getWorldPosition(pB);armG.getWorldPosition(pA);bkG.getWorldPosition(pK);upper.getWorldPosition(pS);
  tip.copy(TIP).applyMatrix4(bkG.matrixWorld);
  const dl={boom:dLdt('boom'),arm:dLdt('arm'),bucket:dLdt('bucket')};
  // istenen uç hızı (yön için)
  vdem.set(0,0,0);
  for(const[j,piv]of[['boom',pB],['arm',pA],['bucket',pK]]){const ext=u[j]*dl[j]>0,A=ext?CYL[j].Ap:CYL[j].Ar,w=u[j]*CYL[j].Q/A/Math.abs(dl[j]);
    _r.subVectors(tip,piv);_c.crossVectors(AX,_r).multiplyScalar(w);vdem.add(_c)}
  _r.subVectors(tip,pS);_c.crossVectors(UPW,_r).multiplyScalar(u.swing*SWMAX);vdem.add(_c);
  // toprak direnci: kesit alanı (kaldırılan hacim / kat edilen yol) x malzemenin kesme gerilmesi
  const fill=ex.load/CAP;Fs.set(0,0,0);let mag=0;const vl=vdem.length();
  if(false&&CUT.V>1e-5&&vl>1e-3){const A=Math.min(3,CUT.V/(CUT.L+0.06)),sig=CUT.S/Math.max(1e-6,CUT.V);_l.copy(CUT.dir);const dl0=_l.length();
    const al=dl0>1e-6?Math.max(0,vdem.dot(_l)/(vl*dl0)):0;
    mag=DIGK*A*sig*(0.3+0.7*Math.min(1,CUT.D/0.55))*(1+0.45*fill)*al;Fs.copy(vdem).divideScalar(-vl);if(-Fs.y>0)mag*=1-0.7*(-Fs.y);Fs.multiplyScalar(mag)}
  Fs.addScaledVector(CUTFS,DIGK);mag=Fs.length()+PLOWF.length()+BODYF.length();
  ex.fdig+= (mag-ex.fdig)*Math.min(1,dt*10);
  // yerçekimi yükleri
  const lm=ex.load*rhoL(ex.mf||0),G=[[boomG,[2.8,0.35],1700*EXSC**3],[armG,[1.1,0.05],950*EXSC**3],[bkG,[0.6,0.7],toolMass()*EXSC**3],[bkG,[0.6,0.7],lm]];
  const tau={boom:0,arm:0,bucket:0};
  G.forEach(([f,p,m],i)=>{tmp.set(p[0],p[1],0).applyMatrix4(f.matrixWorld);gF.set(0,-m*9.81,0);tau.boom+=torque(pB,tmp,gF,AX);if(i>0)tau.arm+=torque(pA,tmp,gF,AX);if(i>1)tau.bucket+=torque(pK,tmp,gF,AX)});
  tau.boom+=torque(pB,tip,Fs,AX);tau.arm+=torque(pA,tip,Fs,AX);tau.bucket+=torque(pK,tip,Fs,AX);
  bodyForce2();if(BODYF.lengthSq()>1){tau.boom+=torque(pB,BODYP,BODYF,AX);tau.arm+=torque(pA,BODYP,BODYF,AX);tau.bucket+=torque(pK,BODYP,BODYF,AX)}
  if(PLOWF.lengthSq()>1){tau.boom+=torque(pB,PLOWP,PLOWF,AX);tau.arm+=torque(pA,PLOWP,PLOWF,AX);tau.bucket+=torque(pK,PLOWP,PLOWF,AX)}
  const tauS=torque(pS,tip,Fs,UPW);
  // basınç ve tahliye
  const C={};let Qtot=0,pmax=P0;ex.relief=false;
  for(const j of['boom','arm','bucket']){const uj=u[j];if(Math.abs(uj)<0.03){C[j]={Q:0,p:0,stall:false};continue}
    const Fh=-tau[j]/dl[j],ext=uj*dl[j]>0,A=ext?CYL[j].Ap:CYL[j].Ar;let p=(ext?Math.max(0,Fh):Math.max(0,-Fh))/A+P0;
    const[lo,hi]=LIM[j];const atEnd=(uj>0&&ex[j]>=hi-1e-3)||(uj<0&&ex[j]<=lo+1e-3);
    let stall=false;if(p>PREL||atEnd){p=PREL;stall=true;ex.relief=true}
    C[j]={Q:Math.abs(uj)*CYL[j].Q,p,stall,A};Qtot+=C[j].Q;pmax=Math.max(pmax,p)}
  if(Math.abs(u.swing)>0.03){const tq=Math.max(0,-Math.sign(u.swing)*tauS);let p=P0+tq/SWT*(PREL-P0),stall=tq>SWT;if(stall){p=PREL;ex.relief=true}
    C.swing={Q:Math.abs(u.swing)*QSW,p,stall};Qtot+=C.swing.Q;pmax=Math.max(pmax,p)}else C.swing={Q:0,p:0,stall:false};
  for(const k of['l','r']){C[k]={Q:Math.abs(u[k])*QTR,p:P0+9e6};Qtot+=C[k].Q;if(C[k].Q)pmax=Math.max(pmax,C[k].p)}
  // pompa: devir ve motor gücü sınırı
  const rf=Math.max(0.2,ex.rpm/1850),Qav=Math.min(QPUMP*rf,PENG*EFF*rf/pmax),share=Qtot>0?Math.min(1,Qav/Qtot):1;
  let pw=0;for(const k in C)if(C[k].Q)pw+=C[k].p*C[k].Q*share/EFF;ex.pow=Math.min(1,pw/PENG);
  for(const j of['boom','arm','bucket']){const c=C[j];ex.p[j]=c.p;let t=0;if(c.Q&&!c.stall)t=Math.sign(u[j])*c.Q*share/c.A/Math.abs(dl[j]);ex.v[j]+=(t-ex.v[j])*Math.min(1,dt*9)}
  ex.p.swing=C.swing.p;{const t=C.swing.stall?0:u.swing*SWMAX*share;const ac=C.swing.stall?6:(Math.abs(t)<Math.abs(ex.v.swing)||t*ex.v.swing<0?3.8:1.8);ex.v.swing+=(t-ex.v.swing)*Math.min(1,dt*ac)}
  for(const k of['l','r'])ex.v[k]+=(u[k]*share-ex.v[k])*Math.min(1,dt*3)}

