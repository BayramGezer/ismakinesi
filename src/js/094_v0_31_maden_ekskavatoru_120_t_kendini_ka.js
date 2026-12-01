/* ==================== v0.31: maden ekskavatörü (120 t) + kendini kaldırma ==================== */
// Üçüncü ekskavatör: aynı fizik, ölçek 1.8 (PC1250 sınıfı, ~6 m³ kova). Park yuvası ex3; aktif makineyle yer değiştirir (ex2 gibi).
// dL/dθ ölçekle büyür (eski hata düzeltildi). Bom silindiri ağırlıkla (s³) büyür: ağır ataşmanı taşır, kova bastırılınca büyük makine de kalkar. Kol/kova (kazı) alanı s²; bom açısal hızı 1/√s.
var EXP3=null,PARKG3=null,PSLOT='ex2',EXNXT='ex3';const EXMINE=1.8;
function inSlot(k,f){if(k!=='ex3')return f();const sw=()=>{let t=EXP;EXP=EXP3;EXP3=t;t=PARKG;PARKG=PARKG3;PARKG3=t};sw();PSLOT='ex3';try{return f()}finally{sw();PSLOT='ex2'}}
function exName(s){return s>1.65?'Maden ekskavatörü (120 t)':s>1.2?'Büyük ekskavatör (70 t)':'Ekskavatör'}
function exNames(){const i=PSLOT==='ex3',e2=i?EXP3:EXP,e3=i?EXP:EXP3;MNAME.ex=exName(EXSC);if(e2){MNAME.ex2=exName(e2.s);MMASS.ex2=Math.round(21000*e2.s**3)}if(e3){MNAME.ex3=exName(e3.s);MMASS.ex3=Math.round(21000*e3.s**3)}}
function exScales(){const i=PSLOT==='ex3',e2=i?EXP3:EXP,e3=i?EXP:EXP3;return[EXSC,e2?e2.s:EXBIG,e3?e3.s:EXMINE]}
function exInitPark3(){if(EXP3)return;EXP3=exState();Object.assign(EXP3,{x:9000,z:9000,yaw:-0.5,swing:0,boom:0.75,arm:-1.9,bucket:-2.4,load:0,lift:0,lv:0,tip:0,eng:0,s:EXMINE});
  if(!DEFP.ex3)DEFP.ex3={x:12,z:-60,yaw:-0.5};exNames()}
function exRestoreScales(){let S=ECO.exS;if(!S&&ECO.exBig)S=[EXBIG,1,EXMINE];if(!S)return;const cur=exState();exApplyScale(S[0]);
  if(EXP){EXP.s=S[1];if(ACT.ex2)parkBuild()}if(EXP3){EXP3.s=S[2];if(ACT.ex3)inSlot('ex3',parkBuild)}exNames();exLoad(cur);pose();drawCyls()}
function exSwap(){if(!EXP||!ACT[PSLOT])return false;for(let i=0;i<DM.max;i++)if(DM.a[i]&&DM.inB[i]){DM.a[i]=0;DM.inB[i]=0;DM.n--}
  const cur=exState();cur.s=EXSC;const nx=EXP;exLoad(nx);exApplyScale(nx.s);EXP=cur;pose();drawCyls();parkBuild();exNames();ECO.exS=exScales();ECO.exBig=EXSC>1.2?1:0;
  cam.tx=undefined;cam.dist=EXSC>1.65?Math.max(cam.dist,32):EXSC>1.2?Math.max(cam.dist,27):Math.min(cam.dist,22);
  toast(MNAME.ex+' · kova ~'+(1.05*EXSC**3).toFixed(1)+' m³, '+Math.round(21*EXSC**3)+' t');return true}
// kova zemine bastırılınca makinenin kalkması: bom/kol/kova hareketinin kovayı zemine sokmayacağı kadar ön (ya da yan) kalkar.
// Hedef: bu adımın hareketinin yarattığı ek batmayı gidermek (önceden gömülü kova makineyi fırlatmaz). Geometrik çözüm: sekant (gerçek kalkma–açıklık eğimi ölçülür), en çok LIFTMAX, hız LIFTRATE ile sınırlı (silindir hızı zaten hidrolikle sınırlı)
var PDWALL=0,LIFTMAX=0.42,LIFTRATE=0.6,LIFTDY=0.6;
function liftSolve(pa,pb,PTOL,lmax){let A=exLiftArm();
  for(let it=0;it<10;it++){if(!(pa<-0.06&&pa<pb-PTOL)||ex.lift>=lmax)break;const l0=ex.lift,p0=pa;
    ex.lift=Math.min(lmax,ex.lift+Math.max(3e-4,(Math.min(-0.045,pb)-pa)/A));pose();pa=plowClear();const d=(pa-p0)/Math.max(1e-6,ex.lift-l0);if(d>0.3)A=d}
  return pa}


