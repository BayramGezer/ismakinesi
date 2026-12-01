/* ---------- Silindir kinematiği ---------- */
const rot2=(t,p)=>[Math.cos(t)*p[0]-Math.sin(t)*p[1],Math.sin(t)*p[0]+Math.cos(t)*p[1]];
const BOOM_A=[0.55,-0.75],BOOM_B=[2.3,0.2],ARM_A=[3.3,1.0],ARM_B=[-0.65,0.35];
const BK_A=[0.55,0.42],BK_Q=[2.73,0.005],BK_L1=0.66,BK_L2=0.62,BK_S=[-0.04,0.26];
function circ(c1,r1,c2,r2){const dx=c2[0]-c1[0],dy=c2[1]-c1[1],d=Math.hypot(dx,dy);if(d>r1+r2||d<Math.abs(r1-r2)||d<1e-9)return null;
  const a=(r1*r1-r2*r2+d*d)/(2*d),h=Math.sqrt(Math.max(0,r1*r1-a*a)),mx=c1[0]+a*dx/d,my=c1[1]+a*dy/d;
  const p1=[mx+h*dy/d,my-h*dx/d],p2=[mx-h*dy/d,my+h*dx/d];return p1[1]>p2[1]?p1:p2}
let lastR=[2.6,0.65];
function bkR(t){const s=rot2(t,BK_S),S=[2.9+s[0],s[1]];const R=circ(BK_Q,BK_L1,S,BK_L2);return R||lastR}
const CYLLEN={boom:t=>{const b=rot2(t,BOOM_B);return Math.hypot(b[0]-BOOM_A[0],b[1]-BOOM_A[1])},
  arm:t=>{const b=rot2(t,ARM_B);return Math.hypot(5.7+b[0]-ARM_A[0],b[1]-ARM_A[1])},
  bucket:t=>{const R=bkR(t);return Math.hypot(R[0]-BK_A[0],R[1]-BK_A[1])}};
const dLdt=j=>{const f=CYLLEN[j],t=ex[j];const d=(f(t+1e-3)-f(t-1e-3))/2e-3;return (Math.abs(d)<0.05?(d<0?-0.05:0.05):d)*EXSC};
// 20 t sınıfı değerler: çap/kol çapı, makaralı valf debisi
const CYL={boom:{Ap:0.02262,Ar:0.01127,Q:0.0047},arm:{Ap:0.01539,Ar:0.00754,Q:0.0047},bucket:{Ap:0.0154,Ar:0.0077,Q:0.0042}};
const LIM={boom:[-0.65,1.0],arm:[-2.7,-0.5],bucket:[-3.05,0.28]};
let PREL=34.3e6,P0=1.5e6,QPUMP=0.0072,PENG=110e3,EFF=0.85,SWMAX=1.15,SWT=65e3,QSW=0.003,QTR=0.0035,TRV=1.5;

