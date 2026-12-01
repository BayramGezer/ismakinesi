/* ---------- Sabitler ---------- */
const N=MOBILE?801:913,SIZE=320,DX=SIZE/(N-1),HALF=SIZE/2;
const LOOSE=Math.tan(34*Math.PI/180),INTACT=Math.tan(62*Math.PI/180);
let CAP=1.05;const SANDL=-3.0,WROCK=-7.0,WL=-6.5,RIVL=-1.55,SWELL=1.25,DENS=1.8,LOOSE_DENS=1450;
const TRUCK={x:2.2,z:-6.6,floor:1.6};
// toprak malzeme parametreleri (kohezyon Pa, birim ağırlık kg/m³)
const SIG={loose:20e3,top:85e3,sub:150e3,sand:230e3,wrock:560e3};
// sıkışma: üzerinden sürekli geçilen yer sertleşir (gevşek toprak çok daha fazla)
const sigAt=k=>digSig(k);
const CUT={V:0,L:0,S:0,D:0,dir:new V3()};

var DIGK=(()=>{try{const v=parseFloat(localStorage.getItem('ism_digk2'));return v>0?v:1.0}catch(e){return 1.0}})(),VB=null,VT=null,EXP=null,PARKG=null,EXSC=1,EMPTYG=null,LI=null,SHVN=9,WET=null,INF=null,GPIT=null,SWPK=null,SWS=null,RAINR=0;
function flK(k){if(T.c[k]<0.5&&LI&&LI[k]<-1e8)LI[k]=Math.min(T.h[k],T.h0[k]);return T.c[k]<0.5&&LI&&LI[k]>T.b[k]?LI[k]:T.b[k]}
