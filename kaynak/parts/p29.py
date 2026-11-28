p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a);assert n==cnt,(n,cnt,a[:120]);s=s.replace(a,b)
P='/home/claude/ekskavator/parts/'
# temas: kuvvet karşılaştırması; kaldırma hızı sınırlı
rep("  if(pen&&!(oa<-0.02&&oa<ob-0.0015)){const l0=ex.lift,A_=exLiftArm();for(let it=0;it<4&&pen&&ex.lift<0.2;it++){ex.lift=Math.min(0.2,ex.lift+(-pa-0.045)/A_);pose();pa=plowClear();pen=pa<-0.06&&pa<pb-0.0015}\n    if(pen){ex.lift=l0;pose();pa=plowClear()}else{ex.lv=0;ra=rockClear();if(ex.lift>0.02&&Math.random()<0.05)sfx.clank&&sfx.clank()}}",
    "  if(pen&&!(oa<-0.02&&oa<ob-0.0015)){const md=exContact();\n    if(md===1){pa=plowClear();pen=false}\n    else if(md===2){const l0=ex.lift,A_=exLiftArm(),lmax=Math.min(0.2,l0+0.15*dt);for(let it=0;it<4&&pen&&ex.lift<lmax;it++){ex.lift=Math.min(lmax,ex.lift+(-pa-0.045)/A_);pose();pa=plowClear();pen=pa<-0.06&&pa<pb-0.0015}\n      if(pen){ex.lift=l0;pose();pa=plowClear()}else{ex.lv=0;ra=rockClear();if(ex.lift>0.02&&Math.random()<0.05)sfx.clank&&sfx.clank()}}}")
# çift sayım: sağlam zemine bastıran kova sırtının eski direnci kaldırıldı (temas kuvveti PLOWF ile tek yerden)
rep("if(!tooth&&T.c[k]>0.5){const pv=rem*DX*DX*PLW*1.5;CUT.V+=pv*0.5;CUT.S+=pv*0.5*sigAt(k);return}","if(!tooth&&T.c[k]>0.5)return;")
# hidrolik: temas tepkisi gerçek temas noktasından momente girer
rep("tau.boom+=torque(pB,tip,Fs,AX);tau.arm+=torque(pA,tip,Fs,AX);tau.bucket+=torque(pK,tip,Fs,AX);","tau.boom+=torque(pB,tip,Fs,AX);tau.arm+=torque(pA,tip,Fs,AX);tau.bucket+=torque(pK,tip,Fs,AX);\n  if(PLOWF.lengthSq()>1){tau.boom+=torque(pB,PLOWP,PLOWF,AX);tau.arm+=torque(pA,PLOWP,PLOWF,AX);tau.bucket+=torque(pK,PLOWP,PLOWF,AX)}")
rep("  if(ex.lift>0){ex.lv+=4.2*dt;","  if(ex.liftHold>0)ex.liftHold-=dt;\n  if(ex.lift>0&&!(ex.liftHold>0)){ex.lv+=4.2*dt;")
rep("Fs.addScaledVector(CUTFS,DIGK);mag=Fs.length();","Fs.addScaledVector(CUTFS,DIGK);mag=Fs.length()+PLOWF.length();")
rep("function v25Step(dt){exBalance(dt)}","function v25Step(dt){PLOWF.multiplyScalar(Math.exp(-dt/0.08));exBalance(dt)}")
rep("/* ---------- Makine seçimi ve motorlar ---------- */",open(P+'v25c.js').read()+"\n/* ---------- Makine seçimi ve motorlar ---------- */")
rep('<span class="tag">prototip v0.25</span>','<span class="tag">prototip v0.25.1</span>')
open(p,'w').write(s);print('p29 ok')
