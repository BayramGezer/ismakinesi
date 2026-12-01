/* ---------- 5) Makine dengesi: ağırlık merkezi, devrilme kenarı, kaldırma kapasitesi ----------
   Kütleler: alt şasi + üst yapı (karşı ağırlıkla) + bom + arm + kova + yük; kova ucundaki zemin kuvveti de moment yapar.
   Devrilme kenarı: kule yönündeki palet kenarı. Moment pozitifse makine o kenar etrafında öne yatar (arka kalkar). */
const BAL={stab:1,cap:0,mt:0,ms:0};let EXTW=0;
const _cg=new V3(),_pv=new V3(),_dr=new V3(),_fx=new V3();
function exBalance(dt){if(!ACT.ex)return;const s=EXSC,s3=s*s*s,dc=Math.cos(ex.swing),ds=Math.sin(ex.swing);
  const L=s*Math.min(2.3/Math.max(1e-3,Math.abs(dc)),1.62/Math.max(1e-3,Math.abs(ds)));
  _dr.set(dc,0,-ds).applyQuaternion(chassis.quaternion);_dr.y=0;_dr.normalize();
  _pv.copy(chassis.position).addScaledVector(_dr,L);   // ön kenar (yatay düzlemde)
  const arm=p=>(p.x-_pv.x)*_dr.x+(p.z-_pv.z)*_dr.z;   // kenarın önündeki yatay mesafe (+: devirici)
  let Mt=0,Ms=0;const add=(m,p)=>{const a=arm(p)*m*GRAV;if(a>0)Mt+=a;else Ms-=a};
  add(9500*s3,chassis.position);
  _cg.set(-0.75*s,1.2*s,0).applyMatrix4(upper.matrixWorld);add(8600*s3,_cg);
  const lm=ex.load*rhoL(ex.mf||0);
  for(const[f,p,m]of[[boomG,[2.8,0.35],1700*s3],[armG,[1.1,0.05],950*s3],[bkG,[0.6,0.7],toolMass()*s3],[bkG,[0.6,0.7],lm]]){_cg.set(p[0],p[1],0).applyMatrix4(f.matrixWorld);add(m,_cg)}
  // zemin kuvveti (kova ucuna etkir): yukarı bileşen makineyi kenar etrafında kaldırmaya (dengelemeye) değil, aşağı bileşen devirmeye çalışır
  tip.copy(TIP).applyMatrix4(bkG.matrixWorld);const Fy=CUTFS.y*DIGK,a=arm(tip);if(-Fy*a>0)Mt+=-Fy*a;else Ms+=Fy*a;
  BAL.mt=Mt;BAL.ms=Ms;BAL.stab=Mt>1?Ms/Mt:99;
  // kaldırma kapasitesi: kova uç noktasında, devirmeden asılabilecek yük (ISO 10567 gibi %75'i)
  const ab=arm(tip);BAL.cap=ab>0.2?Math.max(0,(Ms-(Mt-lm*GRAV*Math.max(0,arm(_cg))))*0.75/(GRAV*ab)):99e3;
  // dinamik: net moment pozitifse ön kenar etrafında dönme (arka kalkar); kova yere dayalıysa yer tepkisi engeller
  const I=(21000*s3)*(L*L+1.5*s*s)*1.2,net=Mt-Ms;
  if(net>0||ex.tip>0){const grounded=plowClear()<0.03;let acc=net/I;if(grounded&&acc>0)acc=0;ex.tipV=(ex.tipV||0)+acc*dt;if(ex.tip<=0&&ex.tipV<0)ex.tipV=0;
    ex.tip=Math.max(0,ex.tip+ex.tipV*dt);if(ex.tip===0&&ex.tipV<0){if(ex.tipV<-0.4){shk('ex',0.08*dc,-0.06*ds,0.06);sfx.hit(Math.min(1,-ex.tipV),'truck')}ex.tipV=0}
    if(ex.tip>0)ex.tipV*=Math.exp(-dt*0.8);
    if(ex.tip>0.55&&!ex.over){ex.over=true;ex.eng=0;toast('Makine devrildi! ☰ Ayarlar → "Makineyi doğrult"','over');sfx.hit(1,'truck')}
    if(ex.over){ex.tip=Math.min(1.35,ex.tip+0.9*dt);ex.tipV=0}
    pose()}
  if(BAL.stab<1.15&&ex.tip<0.02&&!ex.over&&performance.now()-EXTW>3500){EXTW=performance.now();toast('Denge sınırında: yük ağır ya da kol çok uzak','bal')}}
function exRight(){ex.tip=0;ex.tipV=0;ex.over=false;pose();toast('Makine doğrultuldu')}

