/* ---------- Örnek noktalar ---------- */
const TIP=new V3(BK_LIP[0]+BK_TD[0]*BK_TL,BK_LIP[1]+BK_TD[1]*BK_TL,0);
const TEETH=[-0.5,-0.25,0,0.25,0.5].map(z=>({l:new V3(TIP.x,TIP.y,z),p:new V3()}));
const PLOW=[];{const cx=0.6,cy=0.65;for(let i=0;i<SHELL.length-1;i++){const a=SHELL[i],b=SHELL[i+1];let nx=b[1]-a[1],ny=-(b[0]-a[0]);const l=Math.hypot(nx,ny);nx/=l;ny/=l;if(((a[0]+b[0])/2-cx)*nx+((a[1]+b[1])/2-cy)*ny<0){nx=-nx;ny=-ny}
  for(const t of[0.2,0.7])for(const z of[-0.62,0,0.62])PLOW.push({l:new V3(a[0]+(b[0]-a[0])*t+nx*0.03,a[1]+(b[1]-a[1])*t+ny*0.03,z),n:new V3(nx,ny,0),f:bkG,p:new V3()})}}
const PLW=6/PLOW.length;
for(const p of[[1.2,-0.36],[2.3,-0.2]])PLOW.push({l:new V3(p[0],p[1],0),f:armG,p:new V3()});
const CP=[];for(const p of SHELL)for(const z of[-0.62,0.62])CP.push({l:new V3(p[0],p[1],z),f:bkG});
for(const z of[-0.55,0,0.55])CP.push({l:new V3(TIP.x,TIP.y,z),f:bkG});
for(const p of[[0.6,-0.36],[1.5,-0.25],[2.6,-0.12],[1.5,0.25]])CP.push({l:new V3(p[0],p[1],0),f:armG});
const HCP=CP.filter(c=>c.f===armG);for(const p of HBKP)for(const z of[-0.22,0.22])HCP.push({l:new V3(p.x,p.y,z),f:bkG});
const inB=(p,b)=>p.x>b[0]&&p.x<b[1]&&p.y>b[2]&&p.y<b[3]&&p.z>b[4]&&p.z<b[5];
const SELF_C=[-2.4,2.4,-0.2,1.15,-1.62,1.62],SELF_U=[-2.45,1.3,-0.1,2.45,-1.3,1.3];
const _w=new V3(),_l=new V3();
const ARMP=[[-0.85,0.22],[-0.7,0.48],[-0.45,0.5],[0.4,0.32],[2.98,0.14],[3.0,-0.12],[0.4,-0.36],[-0.35,-0.28],[-0.8,0.0]];
const BOOMP=[[-0.3,-0.25],[0.2,-0.38],[2.5,0.30],[5.9,-0.22],[5.95,0.2],[5.6,0.45],[2.7,1.0],[0.4,0.42],[-0.3,0.28]];
function inPolyG(P,x,y){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
// kova üzerinde arm/bom ile temas için ek noktalar (kabuk, kenar ortaları, bağlantı kulakları)
const BKP=[];for(let i=0;i<SHELL.length-1;i++){const p=SHELL[i],q=SHELL[i+1];for(let t=0;t<1;t+=0.25)BKP.push(new V3(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,0))}BKP.push(new V3(...SHELL[SHELL.length-1],0));
BKP.push(new V3(TIP.x,TIP.y,0),new V3(0.16,0.3,0));
function selfArm(){let n=0;for(const p of(ex.tool!=='bucket'?HBKP:BKP)){_w.copy(p).applyMatrix4(bkG.matrixWorld);
    _l.copy(_w);armG.worldToLocal(_l);if(Math.hypot(_l.x-2.9,_l.y)>0.28&&Math.abs(_l.z)<0.3&&inPolyG(ARMP,_l.x,_l.y))n++;
    _l.copy(_w);boomG.worldToLocal(_l);if(Math.abs(_l.z)<0.32&&inPolyG(BOOMP,_l.x,_l.y))n++}
  return n}
function collisions(){let n=0,what='',tid='tr';const sa=selfArm();if(sa){n+=sa;what='arm'}
  for(const c of(ex.tool!=='bucket'?HCP:CP)){_w.copy(c.l).applyMatrix4(c.f.matrixWorld);
    for(const c of TACT){const T_=c.TRK;if((_w.x-T_.x)**2+(_w.z-T_.z)**2>c.cfg.near2)continue;useTruck(c);_l.copy(_w);truck.worldToLocal(_l);let tb=false;for(const b of TBOX)if(inB(_l,b)){tb=true;break}
    if(!tb){_l.copy(_w);bedG.worldToLocal(_l);for(const b of bboxes())if(inB(_l,b)){tb=true;break}}if(tb){n++;what='truck';tid=c.id}}
    _l.copy(_w);chassis.worldToLocal(_l);if(inB(_l,SELF_C)){n++;what='self'}
    _l.copy(_w);upper.worldToLocal(_l);if(inB(_l,SELF_U)){n++;what='self'}}
  return{n,what,tid}}
function plowClear(){let m=1e9;if(ex.tool!=='bucket'){for(const p of[HAMPT,...HPLOW]){tmp.copy(p.l).applyMatrix4(bkG.matrixWorld);const k=T.near(tmp.x,tmp.z);if(k>=0)m=Math.min(m,tmp.y-T.h[k]+(p===HAMPT?0.35:0))}return m}
  const pts=PLOW;for(const p of pts){if(p.f!==bkG)continue;tmp.copy(p.l).applyMatrix4(bkG.matrixWorld);const k=T.near(tmp.x,tmp.z);if(k>=0)m=Math.min(m,clr(k,tmp.y))}
  for(const t of TEETH){tmp.copy(t.l).applyMatrix4(bkG.matrixWorld);const k=T.near(tmp.x,tmp.z);if(k>=0)m=Math.min(m,clr(k,tmp.y)+0.07)}return m}
function boulderClear(){if(ex.tool!=='hammer')return 1e9;let m=1e9;for(const p of[HAMPT.l,...HBKP]){tmp.copy(p).applyMatrix4(bkG.matrixWorld);
  for(let i=0;i<DM.max;i++){if(!DM.a[i]||DM.t[i]!==1||DM.r[i]<0.28)continue;const d=Math.hypot(DM.x[i]-tmp.x,DM.y[i]-tmp.y,DM.z[i]-tmp.z)-DM.r[i];if(d<m)m=d}}return m}
function rockClear(){let m=1e9;for(const t of(ex.tool!=='bucket'?[HAMPT]:TEETH)){tmp.copy(t.l).applyMatrix4(bkG.matrixWorld);const k=T.near(tmp.x,tmp.z);if(k>=0)m=Math.min(m,tmp.y-T.b[k])}return m}

