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

