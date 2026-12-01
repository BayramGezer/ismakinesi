/* ---------- Harvester: tekerlekli ağaç kesme makinesi (6x6, belden kırma, 10 m vinç, kesme kafası) ---------- */
const HVQ={ph:0,t:0,tree:-1,fell:-1,sl:0,rch:4.6,ht:0.1,tsl:0,trch:0,tht:0};
function hvModel(g){const GR_=M('#e0a90f'),GRD_=M('#3a3d42'),YH=M('#9aa0a8'),CP=M('#26282d'),W=g.userData.W,add=(par,x,z,r,w)=>{const wg=new THREE.Group();wg.position.set(x,r,z);par.add(wg);const sp=new THREE.Group();wg.add(sp);cyl(r,w,RUBBER,sp,0,0,0,'z',20);
    for(let i=0;i<16;i++){const a=i/16*6.28,l=box(0.1,0.07,w*0.95,RUBBER,sp,Math.cos(a)*r,Math.sin(a)*r,0);l.rotation.z=a;l.noOutline=true}cyl(r*0.55,w+0.02,YH,sp,0,0,0,'z',12);W.push({g:wg,s:sp,front:false,r});return wg};
  // arka gövde: motor
  box(3.4,0.5,1.2,DARK,g,-2.0,0.95,0);rbox(2.4,1.25,2.2,0.15,GR_,g,-2.55,1.75,0);for(let i=0;i<5;i++)box(1.6,0.03,0.02,DARK,g,-2.6,1.5+i*0.12,1.11);box(0.06,0.8,1.6,DARK,g,-3.77,1.75,0);
  cyl(0.07,0.9,DARK,g,-1.6,2.75,-0.6,null,8);for(const s of[-1,1]){add(g,-2.1,s*1.05,0.78,0.7);const l=box(0.05,0.1,0.18,M('#c62828',0,0,{emissive:lin('#7a0000'),emissiveIntensity:0.4}),g,-3.8,1.4,s*0.8);l.noOutline=true}
  box(0.5,0.6,0.8,DARK,g,-0.2,1.0,0);cyl(0.2,1.0,STEEL,g,-0.15,1.0,0,null,10);
  // ön gövde: boji tekerler, kabin, vinç
  const fr=new THREE.Group();fr.position.set(-0.15,0,0);g.add(fr);g.userData.fr=fr;
  box(3.6,0.5,1.1,DARK,fr,1.9,0.95,0);for(const s of[-1,1]){box(1.5,0.35,0.25,DARK,fr,2.3,0.7,s*0.72);add(fr,1.7,s*1.08,0.68,0.62);add(fr,2.95,s*1.08,0.68,0.62);box(1.9,0.07,0.7,GR_,fr,2.3,1.48,s*1.08)}
  box(3.0,0.4,2.2,GR_,fr,1.95,1.35,0);
  {const x0=1.2,x1=2.9,cx=(x0+x1)/2,zc=0.42;rbox(1.75,0.25,1.45,0.05,GR_,fr,cx,1.7,zc);for(const x of[x0+0.05,x1-0.05])for(const z of[zc-0.68,zc+0.68])box(0.07,1.55,0.07,CP,fr,x,2.55,z).noOutline=true;
    rbox(1.9,0.14,1.6,0.05,GR_,fr,cx,3.35,zc).noOutline=true;box(0.03,1.3,1.3,GLASS,fr,x1,2.55,zc);box(1.55,1.3,0.03,GLASS,fr,cx,2.55,zc+0.69);box(1.55,1.3,0.03,GLASS,fr,cx,2.55,zc-0.69);box(0.03,1.2,1.3,GLASS,fr,x0,2.6,zc);
    box(0.5,0.6,0.5,DARK,fr,cx-0.2,2.0,zc);for(const s of[-1,1]){const l=box(0.06,0.1,0.22,GLAMP,fr,x1+0.04,3.25,zc+s*0.5);l.noOutline=true}const b=box(0.12,0.12,0.12,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),fr,cx-0.5,3.5,zc+0.5);b.noOutline=true}
  const sl=new THREE.Group();sl.position.set(2.2,1.75,-0.62);fr.add(sl);cyl(0.38,0.9,GRD_,sl,0,0.2,0,null,12);
  const bm=new THREE.Group();bm.position.set(0,0.75,0);sl.add(bm);box(4.4,0.42,0.36,GR_,bm,2.2,0,0);
  const st=new THREE.Group();st.position.set(4.4,0,0);bm.add(st);box(4.8,0.34,0.3,GR_,st,2.4,0,0);box(2.2,0.26,0.24,YH,st,4.0,0,0);
  const hd=new THREE.Group();hd.position.set(4.9,0,0);st.add(hd);cyl(0.1,0.45,DARK,hd,0,-0.25,0,null,8);
  const hb=new THREE.Group();hb.position.set(0,-0.55,0);hd.add(hb);box(0.55,1.1,0.6,YH,hb,0,-0.4,0);box(0.62,0.2,0.66,DARK,hb,0,0.15,0);for(const s of[-1,1]){const k=box(0.08,0.5,0.4,DARK,hb,0.25,-0.4,s*0.38);k.rotation.y=s*0.4;cyl(0.16,0.12,DARK,hb,0.15,-0.7,s*0.32,'z',10)}const saw=box(0.06,0.06,0.9,CHROME,hb,0.1,-1.0,0.25);saw.noOutline=true;
  // vinç silindirleri
  const lc=makeCyl(0.08,0.05),fc=makeCyl(0.07,0.045);g.userData.crane={sl,bm,st,hd,hb,lc,fc};outline(lc.g);outline(fc.g)}
function hvIK(v){const c=v.g.userData.crane,L1=4.4,L2=4.9+0.4;const d=Math.max(1.5,Math.min(L1+L2-0.2,HVQ.rch)),h=HVQ.ht-1.0,D=Math.hypot(d,h),cs=Math.max(-1,Math.min(1,(L1*L1+D*D-L2*L2)/(2*L1*D)));
  const a1=Math.atan2(h,d)+Math.acos(cs),cb=Math.max(-1,Math.min(1,(L1*L1+L2*L2-D*D)/(2*L1*L2))),a2=-(Math.PI-Math.acos(cb));
  c.sl.rotation.y=HVQ.sl;c.bm.rotation.z=a1;c.st.rotation.z=a2;c.hd.rotation.z=-(a1+a2);
  v.g.updateMatrixWorld(true);_p1.set(0.9,-0.1,0);c.sl.localToWorld(_p1);_p2.set(1.6,-0.2,0);c.bm.localToWorld(_p2);placeCyl(c.lc,_p1,_p2,1.2);_p1.set(2.8,0.3,0);c.bm.localToWorld(_p1);_p2.set(0.8,0.25,0);c.st.localToWorld(_p2);placeCyl(c.fc,_p1,_p2,1.3)}
function hvTool(v,u,dt){const c=v.g.userData.crane,lerp=(a,b,k)=>a+(b-a)*Math.min(1,k);HVQ.t+=dt;
  const base=()=>{_p1.set(0,0,0);c.sl.localToWorld(_p1);return _p1};
  if(HVQ.ph===0){HVQ.sl=lerp(HVQ.sl,0,dt*2);HVQ.rch=lerp(HVQ.rch,4.6,dt*2);HVQ.ht=lerp(HVQ.ht,0.1,dt*2);
    if(u.act&&Math.abs(v.v)<0.15&&v.eng===2){const b=base(),bx=b.x,bz=b.z;let best=-1,bd=1e9;
      tgNear(bx,bz,i=>{if(TRE.st[i]!==0)return;const dx=TRE.x[i]-bx,dz=TRE.z[i]-bz,d=Math.hypot(dx,dz);if(d<2.4||d>10)return;const lx=dx*Math.cos(v.yaw)-dz*Math.sin(v.yaw);if(lx<-1.5)return;if(d<bd){bd=d;best=i}});
      if(best<0){if(!HVQ.warn||performance.now()-HVQ.warn>2500){HVQ.warn=performance.now();toast('Vinç menzilinde (10 m) ağaç yok: ağaca yaklaş, dur ve Space')}return}
      HVQ.tree=best;HVQ.ph=1;HVQ.t=0;const dx=TRE.x[best]-bx,dz=TRE.z[best]-bz,wy=Math.atan2(-dz,dx);HVQ.tsl=Math.atan2(Math.sin(wy-v.yaw-(v.g.userData.fr.rotation.y)),Math.cos(wy-v.yaw-(v.g.userData.fr.rotation.y)));HVQ.trch=bd;HVQ.tht=TRE.y[best]-b.y+0.9}}
  else if(HVQ.ph===1){HVQ.sl=lerp(HVQ.sl,HVQ.tsl,dt*3);HVQ.rch=lerp(HVQ.rch,HVQ.trch,dt*3);HVQ.ht=lerp(HVQ.ht,HVQ.tht,dt*3);v.pow=0.6;if(HVQ.t>1.0){HVQ.ph=2;HVQ.t=0;SND.saw()}}
  else if(HVQ.ph===2){v.pow=0.9;if(HVQ.t>0.7){const i=HVQ.tree;if(TRE.st[i]===0){TRE.stump[i]=1;TRE.sp[i]=0;TRE.sx[i]=TRE.x[i];TRE.sz[i]=TRE.z[i];TRE.sy[i]=TRE.y[i];TRE.root[i]=0;
      const b=base(),dx=TRE.x[i]-b.x,dz=TRE.z[i]-b.z,m=Math.hypot(dx,dz)||1;TRE.dx[i]=-dz/m;TRE.dz[i]=dx/m;TRE.y[i]+=0.45;TRE.st[i]=1;TRE.th[i]=0.05;TRE.om[i]=0.5;TRE.cut=i+1;HVQ.fell=-1;SND.crack()}
      HVQ.ph=3;HVQ.t=0}}
  else if(HVQ.ph===3){if(HVQ.fell===HVQ.tree||HVQ.t>3){HVQ.ph=4;HVQ.t=0}}
  else if(HVQ.ph===4){const i=HVQ.tree;v.pow=0.8;HVQ.ht=lerp(HVQ.ht,TRE.y[i]-base().y+0.6,dt*3);if(Math.random()<0.25)dust(TRE.x[i]+TRE.dx[i]*HVQ.t*2,TRE.y[i]+0.5,TRE.z[i]+TRE.dz[i]*HVQ.t*2,0.5);
    if(HVQ.t>1.8){const s=TRE.s[i];for(let q=0,nq=Math.max(3,Math.floor(TH0*s*0.8/4.2));q<nq;q++){const f=1+q*1.6;TRE.logs.push({x:TRE.x[i]+TRE.dx[i]*f*s,z:TRE.z[i]+TRE.dz[i]*f*s,y:TRE.y[i]-0.2,a:Math.atan2(-TRE.dz[i],TRE.dx[i])+Math.PI/2+(Math.random()-.5)*0.2,s:0.7+s*0.3})}
      TRE.st[i]=3;treeMat(i);treesUpd();logDraw();ECO.wood=(ECO.wood||0)+1;earn(60);toast('Ağaç kesildi ve tomruklandı'+(CAREER()?' · +$60':'')+' · kütük kaldı: ekskavatör ya da dozerle sök');HVQ.ph=5;HVQ.t=0;saveSoon&&saveSoon()}}
  else if(HVQ.ph===5){if(HVQ.t>0.6)HVQ.ph=0}
  hvIK(v)}
SND.saw=()=>{if(!sndOK())return;const t=AU.ctx.currentTime;osc(t,0.7,0.12,320,420,'sawtooth');nburst(t,0.7,0.2,'bandpass',2600,1800,1.2)};

