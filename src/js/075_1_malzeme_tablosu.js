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

