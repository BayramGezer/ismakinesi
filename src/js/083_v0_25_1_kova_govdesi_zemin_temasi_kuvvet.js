/* ---------- v0.25.1: kova gövdesi–zemin teması kuvvet tabanlı (zıplama düzeltmesi) ----------
   Eskiden: kova gövdesi sağlam zemine 6 cm'den fazla girince makine, kuvvet bakılmadan, tek adımda 4 yinelemeyle (en fazla 11.5°) kaldırılıyordu;
   sonra kendi ağırlığıyla düşüp yeniden kaldırılıyordu → zıplama/sekme. Kova gövdesinin sağlam zemine baskısı ayrıca eski "sırt direnci" ile hidroliğe de ekleniyordu (çift sayım).
   Şimdi: temasta üç kuvvet karşılaştırılır:
     Fs   zeminin taşıma gücü (Terzaghi: c·Nc + γ·z·Nq + ½·γ·B·Nγ) × temas alanı, batma derinliğiyle kademeli
     Fcap silindirlerin o temas noktasına verebileceği en büyük kuvvet (tahliye basıncı × alan × kol) + ataşman/yük ağırlığı
     Freq makinenin arka palet kenarı etrafında önünü kaldırmak için gereken kuvvet (ağırlık momenti / kol)
   Fs < Fcap ve Fs < Freq → zemin göçer: kova gövdesinin altındaki sağlam zemin yerinde gevşer (kütle korunur), kova ilerler
   Freq ≤ Fcap < Fs → makinenin önü kalkar (hızı silindir hızıyla sınırlı, adım başına en fazla 0.15 rad/s)
   aksi halde → silindir durur, tahliye valfi açar. Tepki kuvveti (PLOWF) temas noktasından hidroliğe aktarılır, temas bitince yumuşakça söner. */
const _fc=new V3(),_mv=new V3(),_dirF=new V3(),PLOWF=new V3(),PLOWP=new V3(),_cp=new V3(),_upv=new V3(0,1,0),_rdv=new V3(),_pvv=new V3(),_cgv=new V3();
var CONT={Fs:0,Fcap:0,Freq:0,mode:-1,n:0,d:0},PENJ='',TCUT=0;
function exMassMoment(piv,dir){const s=EXSC,s3=s*s*s;let M=0;const add=(m,p)=>{M+=m*GRAV*((p.x-piv.x)*dir.x+(p.z-piv.z)*dir.z)};
  add(9500*s3,chassis.position);_cgv.set(-0.75*s,1.2*s,0).applyMatrix4(upper.matrixWorld);add(8600*s3,_cgv);
  for(const[f,p,m]of[[boomG,[2.8,0.35],1700*s3],[armG,[1.1,0.05],950*s3],[bkG,[0.6,0.7],toolMass()*s3],[bkG,[0.6,0.7],ex.load*rhoL(ex.mf||0)]]){_cgv.set(p[0],p[1],0).applyMatrix4(f.matrixWorld);add(m,_cgv)}return M}
function exContact(){if(ex.tool==='grapple'){PLOWF.set(0,0,0);CONT.mode=0;return 0}let n=0,dmax=0;const pts=[];_fc.set(0,0,0);_cp.set(0,0,0);let wsum=0;
  for(const p of PLOW){if(p.f!==bkG)continue;tmp.copy(p.l).applyMatrix4(bkG.matrixWorld);const k=T.near(tmp.x,tmp.z);if(k<0)continue;const c=clr(k,tmp.y)+0.03;if(c>=-0.02)continue;   // PLOW noktaları kabuktan 3 cm dışarıda: bu pay temas sayılmaz (diş yolunu izleyen taban sürtmez)
    const P=props(k),tp=Math.tan(P.phi),Nq=Math.exp(Math.PI*tp)*Math.tan(Math.PI/4+P.phi/2)**2,Nc=(Nq-1)/Math.max(0.05,tp),Ng=2*(Nq+1)*tp,z=-c;
    // noktanın hareketi: zemine dik bastırma → taşıma gücü (c·Nc + γ·z·Nq + ½γBNγ)·alan; teğet sürtme → sığ kama (sürme direnci)
    _mv.subVectors(tmp,p.p);const ml=_mv.length();let fr=1;if(ml>1e-5){_mv.divideScalar(ml);fr=Math.max(0,-_mv.y)}else _mv.set(0,-1,0);
    const fn=(P.c*Nc+P.rho*GRAV*z*Nq+0.5*P.rho*GRAV*0.3*Ng)*0.06*(TCUT>0&&p.l.x>0.95?Math.min(1,z/0.08):Math.min(1,0.85+z/0.04));
    wedgeF(Math.min(z,0.6),0.41,85*DEG,P.phi,P.del,P.c,P.c*0.5,P.rho,0,0,_wo);const ft=Math.hypot(_wo[0],_wo[1]);
    const f=fr*fn+(1-fr)*ft;_fc.addScaledVector(_mv,-f);_cp.addScaledVector(tmp,f);wsum+=f;n++;pts.push([k,tmp.y,p.l.x>0.95]);dmax=Math.max(dmax,z)}
  if(wsum>0)_cp.divideScalar(wsum);const Fs=_fc.length();if(Fs>1)_dirF.copy(_fc).divideScalar(Fs);else _dirF.set(0,1,0);
  CONT.n=n;CONT.d=dmax;if(!n){CONT.mode=-1;return 1}
  // silindir kapasitesi: temas kuvvetine karşı itmeye çalışan eklem tahliyeye kadar basabilir; diğer eklemler tahliyeye kadar tutar
  const u=ex.u||{};let Fd=0,Fh=1e12;
  for(const[j,piv]of[['boom',pB],['arm',pA],['bucket',pK]]){const t=torque(piv,_cp,_dirF,AX),at=Math.abs(t);if(at<0.05)continue;const dl=Math.abs(dLdt(j))+1e-6,uj=u[j]||0;
    const drive=Math.abs(uj)>0.03&&t*uj<0,ext=uj*dLdt(j)>0,A=drive?(ext?CYL[j].Ap:CYL[j].Ar):Math.min(CYL[j].Ap,CYL[j].Ar),cap=(PREL-P0)*A*dl/at;
    if(drive)Fd=Math.max(Fd,cap);else Fh=Math.min(Fh,cap)}
  const Wa=(1700+950+780)*EXSC**3*GRAV*0.35+ex.load*rhoL(ex.mf||0)*GRAV,Fcap=Math.min(Fd,Fh)+Wa;
  // makinenin önünü kaldırmak için gereken kuvvet (arka palet kenarı etrafında)
  const dc=Math.cos(ex.swing),ds=Math.sin(ex.swing),L=EXSC*Math.min(2.3/Math.max(1e-3,Math.abs(dc)),1.62/Math.max(1e-3,Math.abs(ds)));
  _rdv.set(dc,0,-ds).applyQuaternion(chassis.quaternion);_rdv.y=0;_rdv.normalize();_pvv.copy(chassis.position).addScaledVector(_rdv,-L);
  const dcp=(_cp.x-_pvv.x)*_rdv.x+(_cp.z-_pvv.z)*_rdv.z,Freq=dcp>0.3&&_dirF.y>LIFTDY?Math.max(0,exMassMoment(_pvv,_rdv))/(dcp*_dirF.y):1e12;
  CONT.Fs=Fs;CONT.Fcap=Fcap;CONT.Freq=Freq;PLOWP.copy(_cp);
  const yOK=TCUT>0||pts.some(q=>q[2]||yCap(q[0])>0.002);
  if(Fs<Fcap&&Fs<Freq&&yOK){// zemin göçer: kova gövdesinin altındaki sağlam zemin yerinde gevşer (kabarır), kütle korunur
    for(const[k,y,tq]of pts){const it=itopL(k),rem=Math.min(0.06,it-y,TCUT>0||tq?1:yCap(k));if(!(TCUT>0||tq))yAdd(k,Math.max(0,rem));if(rem<=0.002)continue;const sw=swOf(T.matF(k));
      if(T.c[k]>0.5){T.m[k]=T.matF(k);T.c[k]=0;LI[k]=T.h[k]-rem;LD[k]=1;T.h[k]+=rem*(sw-1)}
      else{const L0=T.h[k]-it,M0=L0*rhoL(T.m[k])*LD[k],mN=T.m[k];LI[k]=it-rem;T.h[k]+=rem*(sw-1);LD[k]=(M0+rem*sw*rhoL(mN))/((L0+rem*sw)*rhoL(mN))}
      T.touch(k)}
    PLOWF.copy(_dirF).multiplyScalar(Fs);CONT.mode=1;return 1}
  if(Freq<=Fcap){PLOWF.copy(_dirF).multiplyScalar(Freq);CONT.mode=2;ex.liftHold=0.15;return 2}
  if(roofBreak())return 1;
  PLOWF.copy(_dirF).multiplyScalar(Fcap);CONT.mode=0;ex.relief=true;return 0}

