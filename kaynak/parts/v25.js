/* ==================== v0.25: fiziksel zemin modeli ====================
   Tek malzeme tablosu, kütle defteri, kazı kuvveti (kama denge yöntemi), makine dengesi, palet/lastik-zemin etkileşimi.
   Yöntem: 2.5D yükseklik ızgarası (sürekli ortam, kalıcı deformasyon) + hareket eden malzeme için DEM topakları (mevcut). */

/* ---------- 1) Malzeme tablosu ----------
   rb: yerinde (sağlam) yoğunluk kg/m³ · sw: kabarma (gevşek hacim / yerinde hacim) · phi: içsel sürtünme açısı (°)
   c: sağlam kohezyon (Pa) · cl: gevşek kohezyon (Pa) · del: çelik-zemin sürtünme oranı (δ/φ) · wetC: nemden gelen görünür kohezyon (Pa, kumda)
   kc,kphi,n: Bekker basınç-batma parametreleri (kN/m^(n+1), kN/m^(n+2)) · E: rijitlik (MPa) · mob: şev akış hızı (0..1) · damp: topak sönümü */
var MAT=[
  {id:'soil',   n:'Toprak',        rb:1800,sw:1.25,phi:30,c:15e3, cl:1.5e3,del:0.6, wetC:0,    kc:20, kphi:1500,nn:0.9,E:15, mob:0.42,damp:0.35},
  {id:'clay',   n:'Kil',           rb:1850,sw:1.30,phi:22,c:45e3, cl:6e3,  del:0.5, wetC:0,    kc:30, kphi:800, nn:0.6,E:10, mob:0.25,damp:0.5},
  {id:'sand',   n:'Kum',           rb:1700,sw:1.12,phi:33,c:0,    cl:0,    del:0.65,wetC:4e3,  kc:1,  kphi:1500,nn:1.1,E:30, mob:0.6, damp:0.2},
  {id:'crushed',n:'Kırılmış taş',  rb:2350,sw:1.35,phi:42,c:0,    cl:0,    del:0.55,wetC:0,    kc:0,  kphi:5000,nn:1.0,E:200,mob:0.35,damp:0.15},
  {id:'gravel', n:'Çakıl',         rb:1900,sw:1.12,phi:38,c:0,    cl:0,    del:0.6, wetC:600,  kc:0,  kphi:3000,nn:1.0,E:80, mob:0.45,damp:0.2},
  {id:'ore',    n:'Cevher',        rb:2700,sw:1.40,phi:40,c:0,    cl:0,    del:0.55,wetC:0,    kc:0,  kphi:5000,nn:1.0,E:200,mob:0.35,damp:0.15}];
// sağlam katmanlar (yerinde): üst toprak, kil (alt toprak), sıkı kum, ayrışmış kaya, çakıl ocağı
var STRAT={top:{k:0,c:15e3,phi:30},sub:{k:1,c:45e3,phi:22},sand:{k:2,c:2e3,phi:36},wrock:{k:3,c:400e3,phi:40},gpit:{k:4,c:5e3,phi:40}};
var LD=new Float32Array(N*N).fill(1); // gevşek katmanın sıkışma (yoğunluk) çarpanı: 1 = yeni dökülmüş, sw = yerinde yoğunluğa kadar sıkışmış
const DEG=Math.PI/180,GRAV=9.81;
const kindOf=mf=>mKind(mf);
// malzeme kodu karışımlarında (ör. toprak+kil) özellikler kodlar arasında doğrusal: kütle hesabı süreklidir
const MCODE=[0,0.25,1,1.6,2.2,2.6];
function mLerp(mf,f){if(mf<=0)return f(MAT[0]);if(mf>=2.6)return f(MAT[5]);let i=0;while(i<4&&mf>MCODE[i+1])i++;const t=(mf-MCODE[i])/(MCODE[i+1]-MCODE[i]);return f(MAT[i])*(1-t)+f(MAT[i+1])*t}
const swOf=mf=>mLerp(mf,M=>M.sw);
const rhoL=mf=>mLerp(mf,M=>M.rb/M.sw);                           // gevşek yoğunluk
function rhoBank(k,z){return (bankCol(k,z+0.005)-bankCol(k,z-0.005))/0.01}
function swK(k){return swOf(T.matF(k))}                                // sağlam hücreyi kazınca kabarma
function cutMul(k){return T.c[k]>0.5?swK(k):(LD?LD[k]:1)}            // kesilen h (m) başına oluşan gevşek hacim çarpanı
// hücrenin anlık fiziksel özellikleri (nem, sıkışma, sağlam/gevşek dahil)
const _PR={kind:0,rho:1800,phi:0.5,c:0,del:0.3,mob:0.4,kc:20,kphi:1500,nn:0.9,intact:false,sw:1.25,E:15};
function props(k){const P=_PR,w=WET?WET[wq(k)]:0.12;let phi,c,kind;
  if(T.c[k]>0.5){const s=(GPIT&&GPIT[k])?'gpit':T.mat(k);const S=STRAT[s]||STRAT.top;kind=S.k;phi=S.phi;c=S.c*(1+0.8*T.cp[k]);P.intact=true;P.rho=MAT[kind].rb}
  else{kind=kindOf(T.m[k]);const M=MAT[kind],ld=LD?LD[k]:1,f=Math.max(0,Math.min(1,(ld-1)/Math.max(0.01,M.sw-1)));phi=M.phi+3*f;c=M.cl+(M.c-M.cl)*0.6*f+M.cl*1.5*T.cp[k];P.intact=false;P.rho=M.rb/M.sw*ld}
  const M=MAT[kind];
  // nem: kil ve toprak ıslanınca kohezyon ve sürtünme düşer; kumda kılcal (görünür) kohezyon nemliyken en yüksek, doygunken sıfır
  if(kind===1){c*=1-0.75*Math.max(0,Math.min(1,(w-0.45)/0.5));phi-=10*Math.max(0,w-0.3)}
  else if(kind===0){c*=1-0.55*Math.max(0,Math.min(1,(w-0.5)/0.5));phi-=5*Math.max(0,w-0.5)}
  if(M.wetC){c+=M.wetC*4*w*(1-w)*(w>0.85?0:1);if(w>0.85)phi-=8}
  P.kind=kind;P.phi=Math.max(8,phi)*DEG;P.c=Math.max(0,c);P.del=P.phi*M.del;P.mob=M.mob*(w>0.85&&kind!==1?1.3:1);P.sw=M.sw;
  const soft=1-0.6*Math.max(0,w-0.3);P.kc=M.kc*soft*(P.intact?6:1)*(1+T.cp[k]);P.kphi=M.kphi*soft*(P.intact?6:1)*(1+2*T.cp[k]);P.nn=M.nn;P.E=M.E;return P}

/* ---------- 2) Kama denge yöntemi (evrensel kazı denklemi, McKyes/Reece tipi) ----------
   Kesici yüz (diş/dudak) önündeki zemin kaması: ağırlık + üstteki ek yük (kova içindeki malzeme) + kayma düzleminde kohezyon ve sürtünme
   + yüzde yapışma ve çelik sürtünmesi + zemini hızlandırma (atalet). β (kayma açısı) toplam kuvveti en aza indirecek şekilde seçilir (pasif göçme).
   Girdi: d derinlik (m), w genişlik (m), al kesme açısı (rad), phi, del, c, ca (Pa), rho (kg/m³), q ek yük (Pa), v hız (m/s).
   Çıktı: kesici yüze etkiyen kuvvet [Fx (harekete karşı, +), Fy (+ yukarı)] (N), hareket düzleminde. */
function wedgeF(d,w,al,phi,del,c,ca,rho,q,v,out){const g=rho*GRAV,sa=Math.sin(al),ca_=Math.cos(al),cota=ca_/sa;
  const nbx=sa,nby=ca_,tbx=-ca_,tby=sa,td=Math.tan(del),tp=Math.tan(phi),Ca=ca*d*w/sa;let best=1e18,bx=0,by=0;
  for(let i=0;i<18;i++){const be=(6+i*4.5)*DEG,sb=Math.sin(be),cb=Math.cos(be),cotb=cb/sb;
    const W=g*w*d*d*(cota+cotb)/2+q*w*d*(cota+cotb),C=c*d*w/sb,A=rho*v*v*w*d*sa/Math.max(0.2,Math.sin(al+be));
    // P*(nb - td*tb) + R*(nf - tp*s) = (0,W) + Ca*tb + (C+A)*s ;  s=(cb,sb), nf=(-sb,cb)
    const a11=nbx-td*tbx,a21=nby-td*tby,a12=-sb-tp*cb,a22=cb-tp*sb,b1=Ca*tbx+(C+A)*cb,b2=W+Ca*tby+(C+A)*sb,det=a11*a22-a12*a21;if(Math.abs(det)<1e-9)continue;
    const P=(b1*a22-a12*b2)/det,R=(a11*b2-a21*b1)/det;if(P<0||R<0)continue;
    const fx=P*a11-Ca*tbx,fy=P*a21-Ca*tby;const f=Math.hypot(fx,fy);if(f<best){best=f;bx=fx;by=fy}}
  if(best>=1e17){out[0]=0;out[1]=0;return out}out[0]=bx;out[1]=-by;return out}   // bıçağa etkiyen = kamaya etkiyenin tersi (yatay: harekete karşı)
// hızlı özgül direnç (Pa): d=0.3 m, 60° kesme açısında birim genişlik ve derinlik başına kuvvet — dozer, greyder, shovel, kova sırtı bunu kullanır
const SIGC=new Map(),_wo=[0,0];
function digSig(k){const P=props(k),key=P.kind*1e6+(P.intact?5e5:0)+Math.round(P.c/500)*100+Math.round(P.phi/DEG)+Math.round(P.rho/50)*1e7;let s=SIGC.get(key);
  if(s===undefined){wedgeF(0.3,1,60*DEG,P.phi,P.del,P.c,P.c*0.5,P.rho,0,0,_wo);s=Math.hypot(_wo[0],_wo[1])/0.3;if(SIGC.size>4000)SIGC.clear();SIGC.set(key,s)}return s}

/* ---------- 3) Diş kuvvetleri: her diş kendi derinliği, hızı ve saldırı açısıyla ---------- */
var TDI=-1;const TDR={d:new Float32Array(5),k:new Int32Array(5),vx:new Float32Array(5),vy:new Float32Array(5),vz:new Float32Array(5)};
const CUTF=new V3(),CUTFS=new V3(),_x=new V3(),_y=new V3(),_tw=new V3();let DIGDBG={F:0,d:0,al:0,mat:'',pen:0};
function tdReset(){TDR.d.fill(0);TDR.k.fill(-1)}
function toothForces(dt){CUTF.set(0,0,0);let dmax=0,km=-1,alm=0,pen=0;const w=1.22*EXSC/TEETH.length,fill=Math.min(1,ex.load/CAP);
  _tw.set(BK_TD[0],BK_TD[1],0).transformDirection(bkG.matrixWorld);
  for(let i=0;i<TEETH.length;i++){const d=Math.min(1.0,TDR.d[i]),k=TDR.k[i];if(d<0.004||k<0)continue;
    _x.set(TDR.vx[i],TDR.vy[i],TDR.vz[i]);let sp=_x.length();
    if(sp>8)continue;if(sp<0.05){_x.copy(vdem);sp=_x.length();if(sp<0.02)continue;sp=0}else _x.divideScalar(sp);if(sp===0)_x.normalize();sp=Math.min(sp,2.5);
    const atk=Math.max(-1,Math.min(1,_x.dot(_tw))),th=Math.acos(atk),al=Math.min(88*DEG,th+30*DEG);
    _y.set(0,1,0).addScaledVector(_x,-_x.y);if(_y.lengthSq()<0.04)_y.set(0,1,0).addScaledVector(_x,-_x.y).add(nO);_y.normalize();
    const P=props(k),q=rhoL(ex.mf||0)*GRAV*fill*0.45;
    wedgeF(d,w,al,P.phi,P.del,P.c,P.c*0.5,P.rho,q,sp,_wo);
    // dişin ucu: zemine girerken uçta taşıma gücü direnci (Terzaghi: c·Nc + γ·d·Nq), uç alanı ~0.003 m²
    const Nq=Math.exp(Math.PI*Math.tan(P.phi))*Math.tan(Math.PI/4+P.phi/2)**2,pp=(P.c*9+P.rho*GRAV*d*Nq)*0.003*Math.max(0,atk);
    // diş ekseni harekete dik ya da ters ise kama yalnızca dişin dar kesitinde oluşur (kova gövdesinin direnci ayrıca hesaplanır)
    const fa=atk>0?0.25+0.75*atk:0.2;CUTF.addScaledVector(_x,-(_wo[0]*fa+pp)).addScaledVector(_y,_wo[1]*fa);pen+=pp;
    if(d>dmax){dmax=d;km=k;alm=al}}
  CUTFS.lerp(CUTF,Math.min(1,dt*20));
  DIGDBG.F=CUTFS.length();DIGDBG.d=dmax;DIGDBG.al=alm/DEG;DIGDBG.pen=pen;if(km>=0)DIGDBG.mat=(T.c[km]>0.5?'sağlam ':'gevşek ')+MAT[props(km).kind].n}

/* ---------- 4) Kütle defteri ----------
   Izgara: sağlam sütun (katman yoğunluklarıyla) + gevşek katman (gevşek yoğunluk × sıkışma) ; topaklar ; kovalardaki/bekleyen malzeme ; kasalar.
   Bilerek eklenen/çıkarılan (tesis girişi, harita dışı, bina molozu, asfalt) ayrı sayaçta. */
var LED={src:0,sink:0,by:{}};
function ledAdd(kind,kg){LED.by[kind]=(LED.by[kind]||0)+kg;if(kg>0)LED.src+=kg;else LED.sink-=kg}
const REFZ=-14;
function bankCol(k,zt){if(zt<=REFZ)return 0;if(GPIT&&GPIT[k])return (zt-REFZ)*MAT[4].rb;const h0=T.h0[k];let m=0,z=REFZ;
  const seg=(a,b,r)=>{const lo=Math.max(a,z),hi=Math.min(b,zt);if(hi>lo)m+=(hi-lo)*r};
  const topB=h0>-1?h0-0.35:1e9;
  seg(-1e9,Math.min(WROCK,topB),MAT[3].rb);seg(WROCK,Math.min(SANDL,topB),MAT[2].rb);seg(SANDL,topB,MAT[1].rb);if(topB<1e8)seg(topB,1e9,MAT[0].rb);return m}
function itopL(k){if(T.c[k]>0.5)return T.h[k];const t=LI?LI[k]:-1e9;return t>-1e8?Math.min(t,T.h[k]):Math.min(T.h[k],T.h0[k])}
function massGrid(i0=1,i1=N-2,j0=1,j1=N-2){let m=0;const A=DX*DX;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*N+i,it=itopL(k),h=VB&&VB[k]>-1e8?T.h[k]-(VT[k]-VB[k]):T.h[k];
    m+=bankCol(k,it);if(h>it)m+=(h-it)*rhoL(T.m[k])*(LD?LD[k]:1)}return m*A}
function massDEM(){let m=0;for(let i=0;i<DM.max;i++)if(DM.a[i])m+=DM.v[i]*rhoL(DM.mf[i]);return m}
function massBeds(){let m=0;for(const c of TRUCKS){const B=c.Bed;for(let k=0;k<B.h.length;k++)m+=(B.h[k]-B.b[k])*B.dx*B.dx*rhoL(B.m[k])}return m}
function massPend(){let m=CUTACC>0?CUTACC*rhoL(CUTMF/CUTACC):0;if(typeof DZACC!=='undefined'&&DZACC>0)m+=DZACC*rhoL(DZMF/DZACC);
  if(typeof SH!=='undefined'&&SH.load>0)m+=SH.load*rhoL(SH.mf||0);
  for(const id in VEH){const v=VEH[id];if(v&&v.load>0)m+=v.load*rhoL(v.mf||0);if(v&&v.acc>0)m+=v.acc*rhoL(v.mf||0)}return m}
function massLedger(win){const g=win?massGrid(...win):massGrid(),d=massDEM(),b=massBeds(),p=massPend();return{grid:g,dem:d,beds:b,pend:p,total:g+d+b+p,src:LED.src,sink:LED.sink}}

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
  for(const[f,p,m]of[[boomG,[2.8,0.35],1700*s3],[armG,[1.1,0.05],950*s3],[bkG,[0.6,0.7],(ex.tool==='hammer'?1900:780)*s3],[bkG,[0.6,0.7],lm]]){_cg.set(p[0],p[1],0).applyMatrix4(f.matrixWorld);add(m,_cg)}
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

/* ---------- 6) Palet ve lastik: temas basıncı → batma (Bekker), sıkışma (kütle korunarak), taşıma gücü aşılırsa yana akma ---------- */
const TERR={z:0,p:0,q:0,slip:0};
function terraCell(k,p,b,dt,v,x,z,sx,sz){const P=props(k),pk=p/1000,kk=P.kc/b+P.kphi;const zt=Math.pow(pk/Math.max(1,kk),1/P.nn);TERR.z=Math.max(TERR.z,zt);
  // taşıma gücü (Terzaghi, şerit temel): q = c·Nc + 0.5·γ·B·Nγ
  const tp=Math.tan(P.phi),Nq=Math.exp(Math.PI*tp)*Math.tan(Math.PI/4+P.phi/2)**2,Nc=(Nq-1)/Math.max(0.05,tp),Ng=2*(Nq+1)*tp;
  const qu=P.c*Nc+0.5*P.rho*GRAV*b*Ng;TERR.q=Math.min(TERR.q||1e12,qu);
  const sp=Math.min(1,v*dt*3);if(sp<=0)return;
  if(!P.intact){// gevşek: sıkışma — yoğunluk artar, kalınlık azalır (kütle sabit)
    const it=itopL(k),Lk=T.h[k]-it;if(Lk>0.005){const ld0=LD[k],ldMax=1+(P.sw-1)*Math.min(1,pk/(pk+120)),ld1=Math.min(ldMax,ld0+(ldMax-ld0)*sp*0.5);
      if(ld1>ld0){const L1=Lk*ld0/ld1;T.h[k]=it+L1;LD[k]=ld1;T.cp[k]=Math.min(1,T.cp[k]+sp*0.05);T.touch(k)}}}
  else T.cp[k]=Math.min(1,T.cp[k]+sp*0.02);
  // taşıma gücü aşılıyorsa zemin yana akar (tekerlek yolu + kenar sırtı), kütle korunur
  if(p>qu*0.6&&!(GPIT&&GPIT[k]&&P.intact)){const r=Math.min(0.02,0.012*sp*Math.min(4,p/(qu*0.6)-0.6)),it=itopL(k),av=P.intact?r:Math.min(r,T.h[k]-it);
    if(av>1e-5&&T.h[k]-av>T.b[k]){const vol=av*DX*DX*(P.intact?P.sw:LD[k]),mf=P.intact?T.matF(k):T.m[k];T.h[k]-=av;T.touch(k);T.deposit(x+sx,z+sz,vol*0.5,mf);T.deposit(x-sx,z-sz,vol*0.5,mf)}}}
// palet/lastik izi: temas basıncından batma, sıkışma ve yana akma (kütle korunur). M: makine kütlesi (kg), w: palet/lastik genişliği
function trackRuts(X0,Z0,yaw,gauge,half,vl,vr,dt,w,M){if(LBD.on&&onDeck(X0,Z0))return;M=M||20000;const c=Math.cos(yaw),s=Math.sin(yaw),tracked=w>=0.55,offs=w>0.5?[-0.18,0.18]:[0];
  const p=tracked?M*GRAV/(2*2*half*w):Math.min(350e3,M*GRAV/(4*w*0.45));const cm=curM(),me=Math.hypot(cm.x-X0,cm.z-Z0)<8;const TZ=TERR.z,TQ=TERR.q;TERR.z=0;TERR.q=1e12;
  for(const[v0,sg]of[[vl,-1],[vr,1]]){const v=Math.abs(v0);
    for(let a=-half;a<=half+0.01;a+=0.3)for(const off of offs){const b=sg*gauge+off,x=X0+c*a+s*b,z=Z0-s*a+c*b,k=T.near(x,z);if(k<0||((T.cc[k]>0||AS[k])&&T.h[k]-T.b[k]<0.05))continue;
      if(v<0.03){if(a===-half&&off===offs[0]){const P=props(k);TERR.z=Math.max(TERR.z,Math.pow(p/1000/Math.max(1,P.kc/w+P.kphi),1/P.nn))}continue}
      const wt=WET?WET[wq(k)]:0;T.w[k]=Math.min(1,T.w[k]+dt*v*1.6*(1+wt));
      terraCell(k,p,w,dt,v,x,z,s*sg*(w*0.5+0.3),c*sg*(w*0.5+0.3));T.touch(k)}}
  if(me)TERR.p=p;else{TERR.z=TZ;TERR.q=TQ}}
// zemin yüzeyi: sürtünme (Mohr-Coulomb: tanφ + c/p) ve yuvarlanma direnci (batmadan) malzemeden
const _sfcC={};
function surf(x,z){const S=surfBase(x,z);const k=T.near(x,z);if(k<0||S===SURF.pave||S===SURF.paveW||S===SURF.fresh||S===SURF.deck||(T.cc[k]>0&&T.h[k]-T.b[k]<0.06))return S;
  const P=props(k),mu=Math.max(0.2,Math.min(0.95,0.9*(Math.tan(P.phi)+P.c/80e3))),zt=Math.pow(80/Math.max(1,P.kc/0.5+P.kphi),1/P.nn);
  const key=S.n+'|'+Math.round(mu*50)+'|'+Math.round(zt*200);let o=_sfcC[key];if(!o){o=_sfcC[key]=Object.assign({},S,{mu:S.mu?Math.min(S.mu,mu):mu,r:S.r+Math.min(0.12,zt*0.8)})}return o}

/* ---------- Ölçüm: kare süresi ve fizik paneli ---------- */
var PERF={f:0,fs:0,ph:0,n:0,max:0};
function perfAdd(fms,pms){PERF.f+=fms;PERF.ph+=pms;PERF.n++;PERF.max=Math.max(PERF.max,fms)}
let FIZP=null,FIZT=0,LBASE=null,LLAST=null;
function fizToggle(){if(!FIZP){FIZP=document.createElement('div');FIZP.id='fizP';FIZP.style.cssText='position:fixed;left:8px;bottom:74px;z-index:30;background:rgba(20,22,26,.82);color:#e8e6df;font:12px/1.45 ui-monospace,Menlo,monospace;padding:8px 10px;border-radius:8px;max-width:min(400px,calc(100vw - 16px));pointer-events:auto;white-space:pre-wrap;font-size:'+(MOBILE?'10.5px':'12px');
    FIZP.onclick=e=>{e.stopPropagation();const t=performance.now();const L=massLedger();if(!LBASE){LBASE=L}LLAST=L;fizUpd(true)};document.body.append(FIZP);FIZP.style.display='block';toast('Fizik paneli: kütleyi ölçmek için panele dokun');return}
  FIZP.style.display=FIZP.style.display==='none'?'block':'none'}
function fizUpd(force){if(!FIZP||FIZP.style.display==='none')return;const now=performance.now();if(!force&&now-FIZT<300)return;FIZT=now;
  const fps=PERF.n?1000/(PERF.f/PERF.n):0,ph=PERF.n?PERF.ph/PERF.n:0;let t='Kare '+(PERF.n?(PERF.f/PERF.n).toFixed(1):'-')+' ms ('+fps.toFixed(0)+' fps) · fizik '+ph.toFixed(1)+' ms · en kötü '+PERF.max.toFixed(0)+' ms\n';PERF.f=PERF.ph=PERF.n=0;PERF.max=0;
  if(MACH==='ex'){t+='Kazı: '+(CUTFS.length()*DIGK/1000).toFixed(1)+' kN · derinlik '+(DIGDBG.d*100).toFixed(0)+' cm · kesme açısı '+DIGDBG.al.toFixed(0)+'° · '+DIGDBG.mat+'\n';
    t+='Kova: '+ex.load.toFixed(2)+' m³ · '+(ex.load*rhoL(ex.mf||0)/1000).toFixed(2)+' t · bom basıncı '+((ex.p.boom||0)/1e5).toFixed(0)+' bar\n';
    t+='Denge: '+(BAL.stab>9?'>9':BAL.stab.toFixed(2))+' · kaldırma kap. '+(BAL.cap>9e4?'∞':(BAL.cap/1000).toFixed(1)+' t')+(ex.tip>0.005?' · ÖNE YATIK '+(ex.tip/DEG).toFixed(1)+'°':'')+'\n'}
  t+='Zemin: basınç '+(TERR.p/1000).toFixed(0)+' kPa · batma '+(TERR.z*100).toFixed(1)+' cm · taşıma gücü '+(TERR.q>1e11?'-':(TERR.q/1000).toFixed(0)+' kPa')+'\n';
  {const p=curM(),k=T.near(p.x,p.z);if(k>=0){const P=props(k);t+='Altındaki: '+(P.intact?'sağlam ':'gevşek ')+MAT[P.kind].n+' · ρ '+P.rho.toFixed(0)+' · φ '+(P.phi/DEG).toFixed(0)+'° · c '+(P.c/1000).toFixed(1)+' kPa · nem '+(WET?WET[wq(k)]:0).toFixed(2)+'\n'}}
  if(LLAST){const d=LLAST.total-LBASE.total-(LLAST.src-LBASE.src)+(LLAST.sink-LBASE.sink);t+='Kütle: '+(LLAST.total/1e6).toFixed(1)+' bin t · fark '+(d/1000).toFixed(2)+' t (dokun: yeniden ölç)'}else t+='Kütle defteri: panele dokun';
  FIZP.textContent=t}
function v25Step(dt){exBalance(dt)}
