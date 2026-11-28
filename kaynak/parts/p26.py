p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(n,cnt,a[:120])
    s=s.replace(a,b)
P='/home/claude/ekskavator/parts/'
rep("/* ---------- Makine seçimi ve motorlar ---------- */",open(P+'v23.js').read()+"\n/* ---------- Makine seçimi ve motorlar ---------- */")
rep("})(),LI=null,","})(),VB=null,VT=null,EXP=null,PARKG=null,EXSC=1,EMPTYG=null,LI=null,")
rep("const SANDL=-3.0,WROCK=-7.0,WL=-6.5,RIVL=-1.55,SWELL=1.25,CAP=1.05,","let CAP=1.05;const SANDL=-3.0,WROCK=-7.0,WL=-6.5,RIVL=-1.55,SWELL=1.25,")
rep("const PREL=34.3e6,P0=1.5e6,QPUMP=0.0072,PENG=110e3,EFF=0.85,SWMAX=1.15,SWT=65e3,QSW=0.003,QTR=0.0035,TRV=1.5;","let PREL=34.3e6,P0=1.5e6,QPUMP=0.0072,PENG=110e3,EFF=0.85,SWMAX=1.15,SWT=65e3,QSW=0.003,QTR=0.0035,TRV=1.5;")
# oyuk: arazi köşesi taban kotunda çizilir, tavan ayrı bloklar
rep("p[k*3+1]=h[k]+yOff;colFn(hf,k,col,k*3);","p[k*3+1]=(VB&&hf===T&&VB[k]>-1e8?VB[k]:h[k])+yOff;colFn(hf,k,col,k*3);")
rep("k>=0&&itop(k)>-1e8)m=Math.min(m,tmp.y-itop(k))","k>=0)m=Math.min(m,clr(k,tmp.y))")
rep("k>=0&&itop(k)>-1e8)m=Math.min(m,tmp.y-itop(k)+0.07)","k>=0)m=Math.min(m,clr(k,tmp.y)+0.07)")
rep("else{CUT.V+=0.02*DX*DX;CUT.S+=0.02*DX*DX*400e3}return}",
 """else{CUT.V+=0.02*DX*DX;CUT.S+=0.02*DX*DX*400e3}return}
    const take=(vol,mf)=>{const vn=vx*nO.x+vy*nO.y+vz*nO.z;if(tooth&&vn>0.05&&ex.fullT<=0){CUTACC+=vol;CUTMF+=mf*vol;CUTZ+=curLZ*vol;CUTW+=vol}else pushDep(wx,wz,vx,vz,vol,mf);const bv=vol/SWELL;CUT.V+=bv;CUT.S+=bv*sigAt(k);CUT.D=Math.max(CUT.D,0.35)};
    // oyuk hücre: boşlukta kesecek bir şey yok; tavana yukarı çekişte tavanı, aşağı kazışta tabanı oyar
    if(VB[k]>-1e8){const vb=VB[k],vt=VT[k];if(ty>=vb-0.01&&ty<=vt+0.01)return;
      if(ty>vt){if(tooth&&vy>0.2){const d=voidCarve(k,vt,ty-vt);if(d>0)take(d*DX*DX*SWELL,mAtDepth(k,ty))}else{const pv=0.05*DX*DX;CUT.V+=pv;CUT.S+=pv*sigAt(k)*2}return}
      if(tooth&&atk>=0.25){const d=vb-ty;VB[k]=ty;OVD=true;T.touch(k);take(d*DX*DX*SWELL,mAtDepth(k,ty))}else{const pv=0.05*DX*DX;CUT.V+=pv;CUT.S+=pv*sigAt(k)}return}""")
rep("if(tooth&&!up_&&T.c[k]>0.5&&hs-ty>1.6){const pv=0.3*DX*DX;CUT.V+=pv;CUT.S+=pv*sigAt(k)*3;return}",
    "// derinde yandan kazınca üst toprak tavan olarak kalır (oyuk); malzemeye göre bir süre sonra göçer\n    if(tooth&&!up_&&T.c[k]>0.5&&hs-ty>0.85&&atk>=0.25&&ovOK(k,ty)){const d=voidCarve(k,ty,0.8);if(d>0)take(d*DX*DX*SWELL,mAtDepth(k,ty));return}")
# büyük ekskavatör ölçeklemesi
rep("  const H=(a,b)=>T.sample(ex.x+c*a+s*b,ex.z-s*a+c*b);","  const H=(a,b)=>T.sample(ex.x+(c*a+s*b)*EXSC,ex.z+(-s*a+c*b)*EXSC);")
rep("chassis.rotation.set(Math.atan2(hl-hr,2.2),ex.yaw,Math.atan2(hf-hb,3.8));","chassis.rotation.set(Math.atan2(hl-hr,2.2*EXSC),ex.yaw,Math.atan2(hf-hb,3.8*EXSC));")
rep("L=Math.min(2.3/Math.max(1e-3,Math.abs(dc)),1.62/Math.max(1e-3,Math.abs(ds)))","L=EXSC*Math.min(2.3/Math.max(1e-3,Math.abs(dc)),1.62/Math.max(1e-3,Math.abs(ds)))",2)
rep("trackRuts(ex.x,ex.z,ex.yaw,1.15,1.8,","trackRuts(ex.x,ex.z,ex.yaw,1.15*EXSC,1.8*EXSC,")
rep("chassis.position.y+2.2","chassis.position.y+2.2*EXSC")
rep("placeCyl(cylBoom[i],tA,tB,1.4)","placeCyl(cylBoom[i],tA,tB,1.4*EXSC)")
rep("placeCyl(cylArm,tA,tB,1.95)","placeCyl(cylArm,tA,tB,1.95*EXSC)")
rep("placeCyl(cylBk,tA,tB,1.55)","placeCyl(cylBk,tA,tB,1.55*EXSC)")
rep("    tA.set(R[0],R[1],i?0.25:-0.25);armG.localToWorld(tA);tB.set(BK_S[0],BK_S[1],i?0.25:-0.25);bkG.localToWorld(tB);placeLink(hL[i],tA,tB)}}",
    "    tA.set(R[0],R[1],i?0.25:-0.25);armG.localToWorld(tA);tB.set(BK_S[0],BK_S[1],i?0.25:-0.25);bkG.localToWorld(tB);placeLink(hL[i],tA,tB)}\n  for(const c of[...cylBoom,cylArm,cylBk])c.g.scale.set(EXSC,1,EXSC);for(const l of[...sideL,...hL])l.g.scale.set(EXSC,1,EXSC)}")
rep("G=[[boomG,[2.8,0.35],1700],[armG,[1.1,0.05],950],[bkG,[0.65,0.6],ex.tool==='hammer'?1900:780]","G=[[boomG,[2.8,0.35],1700*EXSC**3],[armG,[1.1,0.05],950*EXSC**3],[bkG,[0.65,0.6],(ex.tool==='hammer'?1900:780)*EXSC**3]")
rep("Math.hypot(px-ex.x,pz-ex.z)<2.5+r","Math.hypot(px-ex.x,pz-ex.z)<2.5*EXSC+r||(ACT.ex2&&EXP&&Math.hypot(px-EXP.x,pz-EXP.z)<2.5*EXP.s+r)")
rep("function mHalf(id){return{ex:2.6,","function mHalf(id){return{ex:2.6*EXSC,ex2:2.6*(EXP&&EXP.s||1),")
rep("hw=VEH[id]?VEH[id].W+0.15:{ex:1.65,","hw=VEH[id]?VEH[id].W+0.15:{ex:1.65*EXSC,ex2:1.65*(EXP&&EXP.s||1),")
# kayıt sistemi ve makine listesi
rep("MORD=['ex','dz','tr','sh','mt','gd','dr','ch','pv','rl','pk','hv','wl','lb']","MORD=['ex','ex2','dz','tr','sh','mt','gd','dr','ch','pv','rl','pk','hv','wl','lb']")
rep("const MOBJ=()=>({ex,dz:DZ,","const MOBJ=()=>({ex,ex2:EXP||{x:9000,z:9000,yaw:0,eng:0,v:0},dz:DZ,")
rep("const MGRP=()=>({ex:chassis,dz:dzG,","const MGRP=()=>({ex:chassis,ex2:PARKG||EMPTYG,dz:dzG,")
rep("case'ex':return[chassis","case'ex2':return PARKG?[PARKG]:[];case'ex':return[chassis")
rep("function activate(k,pos){","function activate(k,pos){if(k==='ex2')exInitPark();if(k==='ex2'&&EXP&&!PARKG){ACT.ex2=true;EXP.x=(pos||DEFP.ex2).x;EXP.z=(pos||DEFP.ex2).z;parkBuild()}")
rep("if(k==='ex')pose();else if(k==='dz')dzPose();","if(k==='ex')pose();else if(k==='ex2')parkUpd();else if(k==='dz')dzPose();")
rep("function setMach(m){if(!ACT[m])return;","function setMach(m){if(m==='ex2'){if(!ACT.ex2)return;if(!ACT.ex){toast('Önce 20 t ekskavatörü de sahaya çıkar');return}exSwap();m='ex'}if(!ACT[m])return;")
rep("if(e.code==='Digit1')setMach('ex');","if(e.code==='Digit1'){if(MACH==='ex'&&ACT.ex2)setMach('ex2');else setMach('ex')}")
rep("sel={ex:$('mEx').checked,","sel={ex:$('mEx').checked,ex2:$('mEx2').checked,")
rep("  for(const k of MORD)ACT[k]=sel[k];","  for(const k of MORD)ACT[k]=sel[k];exInitPark();if(ACT.ex2){if(EXP.x>5000){EXP.x=DEFP.ex2.x;EXP.z=DEFP.ex2.z;EXP.yaw=DEFP.ex2.yaw}parkBuild()}else if(EXP){EXP.x=EXP.z=9000;parkUpd()}")
rep('id="mEx" checked> Ekskavatör (20 t)</label>','id="mEx" checked> Ekskavatör (20 t)</label>\n    <label><input type="checkbox" id="mEx2" checked> Büyük ekskavatör (70 t)</label>')
rep("MPRICE={lb:12000,","MPRICE={ex2:65000,lb:12000,")
rep("MDESC={lb:","MDESC={ex2:'70 t sınıfı, ~3.5 m³ kova: 20 t ekskavatörün 1.5 katı',lb:")
rep("FUEL={lb:0.05,","FUEL={ex2:0.22,lb:0.05,")
rep("  for(const k in o.mach)activate(k,{x:o.mach[k][0],z:o.mach[k][1],yaw:o.mach[k][2]});","  for(const k in o.mach)activate(k,{x:o.mach[k][0],z:o.mach[k][1],yaw:o.mach[k][2]});if(ECO.exBig)exSetBig(true);")
rep("buildWorld();swampBuild();h0Sync();","buildWorld();swampBuild();h0Sync();VB&&ovReset();",2)
rep("function v22Step(dt){","function v22Step(dt){v23Step(dt);")
rep("v15Frame(dt);v19Frame(dt);ngFrame2(dt);","v15Frame(dt);v19Frame(dt);ngFrame2(dt);ovDraw();")
# asfalt/beton: dozer bıçağı, ripper, greyder, yükleyici, kırıcı da kırar
rep("      const h=T.h[k];if(h<=_p1.y)continue;\n      if(T.c[k]>0.5&&v<0.05)continue;","      const h=T.h[k];if(h<=_p1.y)continue;\n      if((AS[k]||T.cc[k]>0)&&h-T.b[k]<0.08){if(h-_p1.y>0.03&&Math.abs(v)>0.15&&Math.random()<0.14)asBreak(k,_p1.x,_p1.z,0,0);continue}\n      if(T.c[k]>0.5&&v<0.05)continue;",1)
rep("    if(k>=0){const depth=Math.max(0,T.h[k]-_p1.y);fr+=depth*140e3;","    if(k>=0){const depth=Math.max(0,T.h[k]-_p1.y);fr+=depth*140e3;if((AS[k]||T.cc[k]>0)&&T.h[k]-T.b[k]<0.08&&depth>0.03&&Math.random()<0.5)asBreak(k,_p1.x,_p1.z,0,0);")
rep("if(k>=0){const h=T.h[k];if(h>_p1.y&&!(T.c[k]>0.5&&v<0.05)){if(_p1.y<T.b[k]-0.03)rockHit++;","if(k>=0){const h=T.h[k];if((AS[k]||T.cc[k]>0)&&h-T.b[k]<0.08){if(h>_p1.y+0.03&&Math.abs(v)>0.2&&Math.random()<0.15)asBreak(k,_p1.x,_p1.z,0,0)}else if(h>_p1.y&&!(T.c[k]>0.5&&v<0.05)){if(_p1.y<T.b[k]-0.03)rockHit++;")
rep("const k=T.near(_p1.x,_p1.z);if(k<0)continue;const h=T.h[k];if(h<=_p1.y)continue;","const k=T.near(_p1.x,_p1.z);if(k<0)continue;const h=T.h[k];if(h<=_p1.y)continue;if((AS[k]||T.cc[k]>0)&&h-T.b[k]<0.08){if(fwd>0.1&&h-_p1.y>0.03&&Math.random()<0.3)asBreak(k,_p1.x,_p1.z,fx*fwd*0.3,fz*fwd*0.3);continue}")
rep("  const k=T.near(tmp.x,tmp.z);if(k<0)return;\n  if(tmp.y<=T.b[k]+0.12","  const k=T.near(tmp.x,tmp.z);if(k<0)return;\n  if((AS[k]||T.cc[k]>0)&&T.h[k]-T.b[k]<0.08&&tmp.y<T.h[k]+0.2){asBreak(k,tmp.x,tmp.z,(Math.random()-.5)*0.6,(Math.random()-.5)*0.6);return}\n  if(tmp.y<=T.b[k]+0.12",1)
# ekskavatör kovası: diş adaptörleri + sivri uçlar, yan kesiciler, aşınma şeritleri, kaldırma kulağı, ağız takviyesi
rep("for(let i=0;i<5;i++){const t=box(0.24,0.07,0.1,DARK,bkG,1.64,0.29,-0.5+i*0.25);t.rotation.z=0.06}",
 """{const TG=new THREE.ConeGeometry(0.052,0.2,4);TG.rotateY(Math.PI/4);TG.rotateZ(-Math.PI/2);
  seg([1.38,0.37],[1.5,0.31],0.07,1.26,STEEL,bkG);
  for(let i=0;i<5;i++){const z=-0.5+i*0.25;const a=box(0.2,0.095,0.11,DARK,bkG,1.55,0.295,z);a.rotation.z=0.06;const t=mesh(TG,DARK,bkG,1.7,0.29,z);t.rotation.z=0.06}
  for(let i=0;i<4;i++){const z=-0.375+i*0.25;const sh=box(0.12,0.05,0.13,STEEL,bkG,1.5,0.29,z);sh.rotation.z=0.06}
  for(const s of[-1,1]){const c=ext([[1.25,0.3],[1.6,0.26],[1.52,0.52],[1.32,0.62]],0.06,DARK,bkG,s*0.64,0.01);const w=box(0.5,0.04,0.065,STEEL,bkG,0.55,0.35,s*0.64);w.rotation.z=-0.5}
  for(const z of[-0.38,0,0.38]){const w=box(0.7,0.035,0.07,STEEL,bkG,0.7,1.035,z)}
  for(const z of[-0.45,0.45]){const w=box(0.5,0.035,0.06,STEEL,bkG,1.25,0.86,z);w.rotation.z=-0.62}
  box(0.95,0.08,1.26,STEEL,bkG,-0.12,0.25,0).rotation.z=1.3;
  {const e=mesh(new THREE.TorusGeometry(0.075,0.022,6,12),DARK,bkG,0.35,1.1,0);e.rotation.y=Math.PI/2}}""")
# shovel kovası: adaptör + sivri uç, uçlar arası ağız koruyucuları, yan aşınma plakaları, kapak kaburgaları
rep("  for(let q=0;q<7;q++){const z=-2.0+q*(4.0/6);const t=seg([3.4,2.8],[3.12,3.5],0.26,0.32,STEEL,shBk);t.position.z=z}",
 """  {const dx=-0.28,dy=0.72,dl=Math.hypot(dx,dy),ang=Math.atan2(dy,dx)-Math.PI/2,TG=new THREE.ConeGeometry(0.17,0.62,4);TG.rotateY(Math.PI/4);
   for(let q=0;q<7;q++){const z=-2.0+q*(4.0/6);const a=seg([3.42,2.78],[3.3,3.1],0.3,0.36,SGR,shBk);a.position.z=z;const t=mesh(TG,STEEL,shBk,3.3+dx/dl*0.3,3.1+dy/dl*0.3,z);t.rotation.z=ang}
   for(let q=0;q<6;q++){const z=-2.0+(q+0.5)*(4.0/6);const sh=seg([3.42,2.78],[3.36,2.98],0.16,0.4,STEEL,shBk);sh.position.z=z}
   for(const s of[-1,1]){box(1.6,0.9,0.06,STEEL,shBk,2.75,1.55,s*2.42);box(2.6,0.1,0.07,SGR,shBk,1.6,0.25,s*2.42)}
   for(let q=0;q<4;q++)box(0.12,2.2,0.12,SGR,shBk,-0.25,1.1,-1.5+q)}""")
rep('<span class="tag">prototip v0.22</span>','<span class="tag">prototip v0.23</span>')
rep("<li><kbd>U</kbd>Farlar · <kbd>I</kbd> döner tepe lambası</li>","<li><kbd>U</kbd>Farlar · <kbd>I</kbd> döner tepe lambası</li><li><kbd>1</kbd> ekskavatördeyken tekrar basınca büyük ekskavatöre (70 t) geçer</li>")
rep("for(const id of VORD)SHK[id]={p:0,vp:0,r:0,vr:0,y:0,vy:0};","for(const id of VORD)SHK[id]={p:0,vp:0,r:0,vr:0,y:0,vy:0};SHK.ex2={p:0,vp:0,r:0,vr:0,y:0,vy:0};")
rep("pair(a,b){const h=this.h,d=h[a]-h[b];if(d===0)return false;const hi=d>0?a:b,lo=d>0?b:a,ad=Math.abs(d);","pair(a,b){const h=this.h,d=h[a]-h[b];if(d===0)return false;const hi=d>0?a:b,lo=d>0?b:a,ad=Math.abs(d);if(this===T&&VB&&VB[hi]>-1e8)return false;")
open(p,'w').write(s);print('p26 ok')
