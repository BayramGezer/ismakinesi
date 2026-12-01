/* ---------- Toprak etkileşimi ---------- */
let cutDust=0,curLZ=0;
function soil(dt){nO.copy(NOPEN).transformDirection(bkG.matrixWorld);let cutV=0;const ham=ex.tool==='hammer';if(ex.fullT>0)ex.fullT-=dt;
  const dec=Math.exp(-dt/0.18);CUT.V*=dec;CUT.S*=dec;CUT.L*=dec;CUT.D*=Math.exp(-dt/0.35);if(ex.tool==='grapple')return;
  {const t=ham?HAMPT:TEETH[2];tmp.copy(t.l).applyMatrix4(bkG.matrixWorld);_l.subVectors(tmp,t.p);const d=_l.length();CUT.L+=d;CUT.dir.multiplyScalar(dec).add(_l)}
  const cutK=(k,ty,vx,vy,vz,tooth,wx,wy,wz,atk=1)=>{const hs=T.h[k];if(ty>=hs)return;if(tooth&&TDI>=0){const dd=hs-ty;if(dd>TDR.d[TDI]){TDR.d[TDI]=dd;TDR.k[TDI]=k}}
    if((AS[k]||T.cc[k]>0)&&hs-T.b[k]<0.08){if(tooth&&hs-ty>0.045&&asBreak(k,wx,wz,vx,vz)){CUT.V+=0.06*DX*DX;CUT.S+=0.06*DX*DX*300e3}else{CUT.V+=0.02*DX*DX;CUT.S+=0.02*DX*DX*400e3}return}
    const take=(vol,mf)=>{const vn=vx*nO.x+vy*nO.y+vz*nO.z;if(tooth&&(vn>0.05||atk>0.15)&&ex.fullT<=0){CUTACC+=vol;CUTMF+=mf*vol;CUTZ+=curLZ*vol;CUTW+=vol}else pushDep(wx,wz,vx,vz,vol,mf);const bv=vol/SWELL;CUT.V+=bv;CUT.S+=bv*sigAt(k);CUT.D=Math.max(CUT.D,0.35)};
    // oyuk hücre: boşlukta kesecek bir şey yok; tavana yukarı çekişte tavanı, aşağı kazışta tabanı oyar
    if(VB[k]>-1e8){const vb=VB[k],vt=VT[k];if(ty>=vb-0.01&&ty<=vt+0.01)return;
      if(ty>vt){if(tooth&&vy>0.2){const d=voidCarve(k,vt,ty-vt);if(d>0)take(d*DX*DX*swK(k),mAtDepth(k,ty))}else{const pv=0.05*DX*DX;CUT.V+=pv;CUT.S+=pv*sigAt(k)*2}return}
      if(tooth&&atk>=0.25){const d=vb-ty;VB[k]=ty;OVD=true;T.touch(k);take(d*DX*DX*swK(k),mAtDepth(k,ty))}else{const pv=0.05*DX*DX;CUT.V+=pv;CUT.S+=pv*sigAt(k)}return}
    let tgt=Math.max(ty,flK(k)),rem=hs-tgt;if(rem<=0)return;
    // kova sırtı gevşek toprağa gömülüyse yalnızca süpürdüğü kadarını iter (durduğu yerde delik açmaz)
    if(!tooth&&T.c[k]<0.5&&sideBlocked(wx,wz,hs,vx,vy,vz))return;
    if(!tooth&&T.c[k]<0.5){const lim=(Math.max(0,SHVN)*dt*1.4+0.002)*(PRESSF?0.25:1);if(rem>lim){const ex_=rem-lim;rem=lim;tgt=hs-rem;CUT.V+=ex_*DX*DX*0.2;CUT.S+=ex_*DX*DX*0.2*30e3}}
    // sağlam zemini diş ancak ucunun gösterdiği yöne giderken keser; taban/yan/geri hareket kesmez, kova zemine dayanır
    const up_=tooth&&vy>0.35*Math.hypot(vx,vy,vz);if(tooth&&digGuard(k,ty,rem,vx,vy,vz,wx,wz,atk,up_))return;
    if(tooth&&T.c[k]>0.5&&atk<0.25&&!up_){const pv=Math.min(rem,0.15)*DX*DX*0.4;CUT.V+=pv;CUT.S+=pv*sigAt(k);return}
    // dişler zemini sıyırıyorsa (3.5 cm altı) kesmez: kazmak için bastırmak gerekir
    // derinde yandan kazınca üst toprak tavan olarak kalır (oyuk); malzemeye göre bir süre sonra göçer
    if(tooth&&!up_&&T.c[k]>0.5&&hs-ty>0.85&&atk>=0.25&&ovOK(k,ty)){const d=voidCarve(k,ty,0.8);if(d>0)take(d*DX*DX*swK(k),mAtDepth(k,ty));return}
    if(tooth&&T.c[k]>0.5&&hs-ty<0.035){const pv=rem*DX*DX*0.6;CUT.V+=pv;CUT.S+=pv*sigAt(k);return}
    // kova sırtı ve arm yerinde (sıkı) toprağı kesmez: bastırınca direnç oluşur, yalnızca gevşek toprağı yana iter
    if(!tooth&&T.c[k]>0.5)return;
    const sk=sigAt(k),mf=T.matF(k),wasI=T.c[k]>0.5,sod=wasI&&Math.abs(hs-T.h0[k])<0.05&&T.w[k]<0.45&&!(FIELDK&&FIELDK[k]);let vol=rem*DX*DX*cutMul(k);T.h[k]=tgt;T.cp[k]*=rem>0.15?0.2:0.7;T.touch(k);const sp=Math.hypot(vx,vy,vz);cutV=Math.max(cutV,sp);
    if(tooth){CUT.D=Math.max(CUT.D,hs-ty);if(wasI&&hs-ty>0.02)TCUT=0.3}
    const bv=rem*DX*DX*(tooth?1:1.6);CUT.V+=bv;CUT.S+=bv*sk;
    const vn=vx*nO.x+vy*nO.y+vz*nO.z;
    // kova ağzı yönünde kesilen toprak kovaya girer; kovada yer yoksa önüne itilir
    if(tooth&&(((vn>0.05||atk>0.15)&&ex.fullT<=0)||FORCEIN)){FORCEIN=false;CUTACC+=vol;CUTMF+=mf*vol;CUTZ+=curLZ*vol;CUTW+=vol;vol=0}
    if(vol>1e-6){if(tooth){let hx=vx,hz=vz,m=Math.hypot(hx,hz);if(m<0.05){hx=wx-ex.x;hz=wz-ex.z;m=Math.hypot(hx,hz)||1}
        pushDep(wx+hx/m*DX,wz+hz/m*DX,hx,hz,vol,mf)}
      else{T.deposit(wx+_l.x*0.75,wz+_l.z*0.75,vol,mf)}}
    cutDust+=rem*sp*2;if(tooth&&Math.random()<Math.min(0.6,rem*3+0.08))spray(wx,ty+0.05,wz,1+(Math.random()*2|0),mf,0.8,1.0,vx*0.3,vz*0.3);if(tooth)ex.mudB=Math.min(1.2,ex.mudB+rem*DX*DX*0.12);
    if(tooth&&wasI&&CLODB>=1&&CUTACC>0.06&&Math.random()<Math.min(0.5,rem*2.2+(sod?0.25:0))){CLODB-=1.5;const ci=addChunk(wx,Math.max(ty,tgt)+0.12,wz,mf,vx*0.25+(Math.random()-.5)*0.4,0.2+Math.random()*0.4,vz*0.25+(Math.random()-.5)*0.4,0.07+Math.random()*0.08,0);if(ci>=0){const cv=Math.min(CUTACC,DM.v[ci]),f=1-cv/CUTACC;CUTACC-=cv;CUTMF*=f;CUTZ*=f;CUTW*=f}if(ci>=0&&sod){cMesh.setColorAt(ci,SODC);cMesh.instanceColor.needsUpdate=true}}};
  const proc=(pt,frame,tooth)=>{const ox=pt.p.x,oy=pt.p.y,oz=pt.p.z;tmp.copy(pt.l).applyMatrix4(frame.matrixWorld);
    const vx=(tmp.x-ox)/dt,vy=(tmp.y-oy)/dt,vz=(tmp.z-oz)/dt;pt.p.copy(tmp);
    let atk=1;if(tooth){_td.set(BK_TD[0],BK_TD[1],0).transformDirection(frame.matrixWorld);const sp=Math.hypot(vx,vy,vz);atk=sp<0.02?0:(vx*_td.x+vy*_td.y+vz*_td.z)/sp;if(TDI>=0){TDR.vx[TDI]=vx;TDR.vy[TDI]=vy;TDR.vz[TDI]=vz}}
    if(!tooth){const k=T.near(tmp.x,tmp.z);if(k<0)return;SHVN=9;if(pt.n){_l.copy(pt.n).transformDirection(frame.matrixWorld);SHVN=vx*_l.x+vy*_l.y+vz*_l.z;_l.y=0;const sz=pt.l.z<-0.1?-1:pt.l.z>0.1?1:0;if(sz){_td.set(0,0,sz).transformDirection(frame.matrixWorld);_l.addScaledVector(_td,0.7)}if(_l.lengthSq()<1e-4)_l.set(0,0,1).transformDirection(frame.matrixWorld);_l.y=0;_l.normalize()}else _l.set(0,0,pt.l.z<0?-1:1).transformDirection(frame.matrixWorld);cutK(k,tmp.y,vx,vy,vz,false,tmp.x,tmp.y,tmp.z);return}
    // diş, bu karede taradığı yol boyunca keser: her ızgara noktası, dişin o noktadan geçtiği yükseklikte kesilir (çizginin altı kazılmaz)
    const sx=tmp.x-ox,sz=tmp.z-oz,L2=sx*sx+sz*sz,fx=(Math.min(tmp.x,ox)-T.ox)/DX,fz=(Math.min(tmp.z,oz)-T.oz)/DX;
    const i0=Math.floor(fx),j0=Math.floor(fz),i1=Math.ceil((Math.max(tmp.x,ox)-T.ox)/DX),j1=Math.ceil((Math.max(tmp.z,oz)-T.oz)/DX);
    if(i1-i0>4||j1-j0>4)return;curLZ=pt.l.z;
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(i<1||j<1||i>=N-1||j>=N-1)continue;const k=j*N+i,X=T.ox+i*DX,Z=T.oz+j*DX;
      let t=L2>1e-8?((X-ox)*sx+(Z-oz)*sz)/L2:1;t=Math.max(0,Math.min(1,t));const qx=ox+sx*t,qz=oz+sz*t,d=Math.hypot(X-qx,Z-qz);if(d>DX*0.72)continue;
      cutK(k,oy+(tmp.y-oy)*t,vx,vy,vz,true,X,oy+(tmp.y-oy)*t,Z,atk)}};
  if(!ham){const v0=CUT.V,s0=CUT.S;tdReset();for(let ti=0;ti<TEETH.length;ti++){TDI=ti;proc(TEETH[ti],bkG,true)}TDI=-1;CUT.V=v0;CUT.S=s0;toothForces(dt)}else CUTFS.set(0,0,0);
  for(const p of PLOW)if(!(ham&&p.f===bkG))proc(p,p.f,false);
  ex.cutP=ex.fdig*cutV;
  if(cutDust>0.6){cutDust=0;tmp.copy(ham?HAMPT.l:TIP).applyMatrix4(bkG.matrixWorld);dust(tmp.x,T.sample(tmp.x,tmp.z)+0.15,tmp.z,1)}
  // kesilen toprak kovanın içinde farklı boyutlu topaklara dönüşür (hacim korunur)
  bucketStep(dt);wallStep(dt)}

