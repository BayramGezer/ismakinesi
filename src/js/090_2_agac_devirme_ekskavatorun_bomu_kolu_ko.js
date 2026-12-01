/* ---------- 2) Ağaç devirme: ekskavatörün bomu, kolu, kovası ve üst yapısı gövdeye yandan bastırınca ağaç eğilir, kökleri kopunca devrilir ----------
   Temas noktası gövdeyi yarıçapı kadar itecek kadar ağaç kök plakası etrafında döner (eğim = batma / temas yüksekliği): yüksekten itmek
   kolaydır (kaldıraç). Eğim ~6–9°'yi (kalın ağaçta daha çok) geçince kök plakası kopar: kök kırılma sesi, ağaç itilen yöne devrilir. */
const EXTC=[];
{const add=(f,x,y,z)=>EXTC.push({f,l:new V3(x,y,z),p:new V3(),ok:false});
  const edge=(P,f,zz)=>{for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];for(const t of[0,0.5])for(const z of zz)add(f,a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,z)}};
  edge(BOOMP,boomG,[-0.38,0.38]);edge(ARMP,armG,[-0.32,0.32]);
  for(const p of SHELL)for(const z of[-0.62,0,0.62])add(bkG,p[0],p[1],z);
  for(const[x,y]of[[-2.45,0.7],[-2.45,1.5],[-1.4,1.2],[0,1.2],[1.1,1.2]])for(const z of[-1.3,0,1.3])add(upper,x,y,z)}
const _tcw=new V3(),_tcd=new V3();var TPUSH={n:0,fell:0};
function exTreeStep(dt){YDt+=dt;if(!ACT.ex||!TRE.n)return;for(const p of EXTC){
    _tcw.copy(p.l).applyMatrix4(p.f.matrixWorld);if(!p.ok){p.p.copy(_tcw);p.ok=true;continue}_tcd.subVectors(_tcw,p.p);p.p.copy(_tcw);
    if(_tcd.x*_tcd.x+_tcd.z*_tcd.z<1e-8||_tcd.lengthSq()>1)continue;treePush(_tcw.x,_tcw.y,_tcw.z,_tcd.x,_tcd.z)}}
function treePush(x,y,z,mx,mz){tgNear(x,z,i=>{if(TRE.st[i]!==0)return;const s=TRE.s[i],yb=TRE.y[i]-0.2,hh=y-yb,Ht=TH0*s;if(hh<0.15||hh>Ht)return;
  const th=TRE.th[i],cx=TRE.x[i]+TRE.dx[i]*Math.sin(th)*hh,cz=TRE.z[i]+TRE.dz[i]*Math.sin(th)*hh,ddx=cx-x,ddz=cz-z,d=Math.hypot(ddx,ddz),rr=s*(0.3-0.18*hh/Ht)+0.2;
  if(d>=rr||mx*ddx+mz*ddz<=0)return;
  const ux=ddx/(d||1),uz=ddz/(d||1);if(th<0.02){TRE.dx[i]=ux;TRE.dz[i]=uz}else{const bx=TRE.dx[i]+ux*0.2,bz=TRE.dz[i]+uz*0.2,bm=Math.hypot(bx,bz)||1;TRE.dx[i]=bx/bm;TRE.dz[i]=bz/bm}
  const dth=(rr-d)/Math.max(0.8,hh);TRE.th[i]=th+dth;TRE.dirty=true;treeMat(i);TPUSH.n++;
  if(dth>0.001)SND.creak(Math.min(1,dth*60));
  if(TRE.th[i]>0.1+0.05*s){TRE.st[i]=1;TRE.om[i]=0.35;TRE.root[i]=1;SND.roots();shk(MACH,(Math.random()-.5)*0.02,(Math.random()-.5)*0.02,0.01);TPUSH.fell++;
    if(!treePush.t||performance.now()-treePush.t>6000){treePush.t=performance.now();toast('Kökleri koptu, ağaç devriliyor')}}})}
SND.roots=()=>{if(!sndOK()||!sndRate('rt',500))return;const t=AU.ctx.currentTime;
  for(let i=0;i<11;i++){const tt=t+Math.random()*0.8;nburst(tt,0.03+Math.random()*0.06,0.22+Math.random()*0.25,'bandpass',1400+Math.random()*2800,800,2.5)} // lif ve kök kopmaları (çatırtı)
  nburst(t+0.04,1.0,0.32,'lowpass',420,70,0.8);osc(t,0.7,0.35,68,32);           // kök plakasının topraktan yırtılması
  osc(t+0.12,0.6,0.07,170,95,'sawtooth')};                                  // gövde gıcırtısı
SND.creak=a=>{if(!sndOK()||!sndRate('cr',220))return;const t=AU.ctx.currentTime;osc(t,0.28,0.045*a+0.01,130+Math.random()*70,85,'sawtooth');if(Math.random()<0.6)nburst(t+Math.random()*0.1,0.05,0.1*a+0.03,'bandpass',2400,1500,3)};

/* devrilmiş ağacı tomruklara ayır (dallar budanır, gövde 4 m'lik parçalara) */
function treeLogs(i,gx,gz){const s=TRE.s[i],ls=0.7+0.3*s,L=4.2*ls,n=Math.max(1,Math.floor(TH0*s*0.8/L)),a=Math.atan2(-TRE.dz[i],TRE.dx[i]),out=[];
  for(let q=0;q<n;q++){const f=0.7+L*(q+0.5),x=TRE.x[i]+TRE.dx[i]*f,z=TRE.z[i]+TRE.dz[i]*f,l={x,z,y:T.sample(x,z)+0.2,a,s:ls};TRE.logs.push(l);out.push(l)}
  if(TRE.root[i])rbAdd(TRE.x[i]-TRE.dx[i]*0.3,TRE.z[i]-TRE.dz[i]*0.3,s,TRE.r[i]);
  TRE.st[i]=3;treeMat(i);treesUpd();ECO.wood=(ECO.wood||0)+1;dust(TRE.x[i]+TRE.dx[i]*3,TRE.y[i]+0.5,TRE.z[i]+TRE.dz[i]*3,0.7);SND.crack();return out}

