/* ---------- 4) Tomruk dorsesi: çekiciden lowbed ayrılıp tomruk dorsesi takılabilir (O / dokunmatik: Dorse) ---------- */
// ölçüler: kingpin → arka boji 8.6 m, yatak (bunk) üst kotu 1.55 m, 4 yatak, iki yanda dikmeler (2.1 m), 2 aks
const LG_L=8.6,LG_DH=1.55,LG_B0=-1.3,LG_B1=-11.0,LG_HW=1.25;
var TRL={att:"low"},LGD={Kx:6,Kz:-46,Rx:14.6,Rz:-46,t:0,c:1,s:0,gK:0,gR:0,tp:0,wr:0,init:false};
const logT=new THREE.Group();logT.rotation.order='YZX';scene.add(logT);logT.visible=false;const LGW=[];let LGLEG=null;
{const DK=M('#33363c'),RD=M('#c22f22'),ST=STEEL;
  box(10.6,0.28,0.9,DK,logT,-5.7,1.35,0);for(const s of[-1,1])box(10.6,0.22,0.12,DK,logT,-5.7,1.35,s*0.5);
  box(1.8,0.12,1.6,DK,logT,-0.6,1.3,0);cyl(0.45,0.06,DK,logT,0,1.27,0,null,14);
  // ön siper (tomruk kayması için)
  box(0.18,1.9,2.4,RD,logT,-1.05,LG_DH+0.95,0);for(let i=0;i<4;i++)box(0.2,0.08,2.3,DK,logT,-1.12,LG_DH+0.2+i*0.45,0);
  for(const x of[-2.2,-4.6,-7.2,-9.9]){box(0.28,0.22,LG_HW*2,RD,logT,x,LG_DH-0.11,0);for(const s of[-1,1]){box(0.12,2.1,0.12,RD,logT,x,LG_DH+1.05,s*(LG_HW-0.06));box(0.2,0.12,0.2,DK,logT,x,LG_DH+2.1,s*(LG_HW-0.06))}}
  for(const x of[-8.0,-9.3])for(const s of[-1,1]){const wg=new THREE.Group();wg.position.set(x,0.52,s*0.95);logT.add(wg);const sp=new THREE.Group();wg.add(sp);cyl(0.52,0.62,RUBBER,sp,0,0,0,'z',16);cyl(0.28,0.64,ST,sp,0,0,0,'z',10);LGW.push(sp)}
  for(const s of[-1,1])box(2.4,0.06,0.7,DK,logT,-8.65,1.15,s*0.95);
  for(const s of[-1,1]){const t=box(0.05,0.15,0.3,M('#d32f2f',0,0,{emissive:lin('#a00000'),emissiveIntensity:0.5}),logT,-11.0,1.25,s*1.0);t.noOutline=true}
  // ayaklar (dorse ayrılınca iner)
  LGLEG=new THREE.Group();logT.add(LGLEG);for(const s of[-1,1]){box(0.14,1.15,0.14,DK,LGLEG,-1.7,0.63,s*0.75);box(0.35,0.06,0.35,DK,LGLEG,-1.7,0.04,s*0.75)}
  outline(logT)}
function lgInitAt(x,z,t){LGD.Kx=x;LGD.Kz=z;LGD.t=t;LGD.Rx=x-Math.cos(t)*LG_L;LGD.Rz=z+Math.sin(t)*LG_L;LGD.init=true;lgGeom()}
function lgGeom(){LGD.c=Math.cos(LGD.t);LGD.s=Math.sin(LGD.t);LGD.gK=rawS(LGD.Kx,LGD.Kz);LGD.gR=rawS(LGD.Rx,LGD.Rz);LGD.tp=(LGD.gK-LGD.gR)/LG_L}
function lgUpd(v){const[kx,kz]=lbFrame(v);let dx=kx-LGD.Rx,dz=kz-LGD.Rz,d=Math.hypot(dx,dz)||1;if(Math.abs(d-LG_L)>1.5){const c=Math.cos(v.yaw),s=Math.sin(v.yaw);LGD.Rx=kx-c*LG_L;LGD.Rz=kz+s*LG_L;dx=kx-LGD.Rx;dz=kz-LGD.Rz;d=LG_L}
  LGD.Rx=kx-dx/d*LG_L;LGD.Rz=kz-dz/d*LG_L;let t=Math.atan2(-(kz-LGD.Rz),kx-LGD.Rx),a=t-v.yaw;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;
  if(Math.abs(a)>1.35){a=Math.sign(a)*1.35;t=v.yaw+a;LGD.Rx=kx-Math.cos(t)*LG_L;LGD.Rz=kz+Math.sin(t)*LG_L}LGD.Kx=kx;LGD.Kz=kz;LGD.t=t;lgGeom()}
function lgPose(){if(!LGD.init)lgInitAt(LGP0[0],LGP0[1],LGP0[2]);logT.visible=!!ACT.lb;logT.position.set(LGD.Kx,LGD.gK,LGD.Kz);logT.rotation.set(0,LGD.t,Math.atan(LGD.tp));
  for(const w of LGW)w.rotation.z=-LGD.wr;LGLEG.visible=TRL.att!=='log'}
const LGP0=[6,-46,Math.PI];
function lgLocal(x,z){const dx=x-LGD.Kx,dz=z-LGD.Kz;return[dx*LGD.c-dz*LGD.s,dx*LGD.s+dz*LGD.c]}
function lgDeck(x,z){if(!ACT.lb||!LGD.init)return -1e9;const[lx,lz]=lgLocal(x,z);if(lx>LG_B0||lx<LG_B1||Math.abs(lz)>LG_HW)return -1e9;return LGD.gK+LG_DH+0.03+lx*LGD.tp}
// dorse yataklarına bırakılan tomruk dorseyle taşınır
function lgTake(l){const[lx,lz]=lgLocal(l.x,l.z);if(lx>LG_B0+0.3||lx<LG_B1-0.3||Math.abs(lz)>LG_HW+0.1){delete l.tr;return}
  l.tr=[lx,lz,l.y-(LGD.gK+LG_DH+lx*LGD.tp),l.a-LGD.t]}
function lgCarry(){let moved=false,m=0;for(const l of TRE.logs){if(!l.tr)continue;const[lx,lz,ly,la]=l.tr;l.x=LGD.Kx+lx*LGD.c+lz*LGD.s;l.z=LGD.Kz-lx*LGD.s+lz*LGD.c;l.y=LGD.gK+LG_DH+lx*LGD.tp+ly;l.a=LGD.t+la;moved=true;m+=logMass(l)}
  if(moved)logDraw();return m}
// çekici: römork yoksa yalnız çekici; lowbed eski davranış; tomruk dorsesi kendi kinematiği
function trlTool(v,u,dt){if(TRL.att==='low')return lbTool(v,u,dt);
  if(Math.abs(u.ax)>0.1&&!trlTool.w){trlTool.w=1;toast(TRL.att==='log'?'Tomruk dorsesinde rampa yok':'Dorse takılı değil')}else if(Math.abs(u.ax)<=0.1)trlTool.w=0;
  v.cargo=[];if(TRL.att==='log'){const R0x=LGD.Rx,R0z=LGD.Rz;lgUpd(v);LGD.wr+=Math.hypot(LGD.Rx-R0x,LGD.Rz-R0z)/0.52*Math.sign(v.v||1);v.M=14000+7500+lgCarry()}else v.M=14000;lgPose()}
function trlCouple(){const v=VEH.lb;if(!v||MACH!=='lb')return;if(Math.abs(v.v)>0.4){toast('Dorse için önce dur');return}
  if(TRL.att){const was=TRL.att;TRL.att=null;lgPose();toast((was==='low'?'Lowbed':'Tomruk dorsesi')+' ayrıldı · başka dorsenin önüne geri geri yanaş ve O');return}
  const[kx,kz]=lbFrame(v),cand=[['low',LBD.Kx,LBD.Kz,LBD.t],['log',LGD.Kx,LGD.Kz,LGD.t]];let best=null,bd=1e9;
  for(const[id,x,z,t]of cand){const d=Math.hypot(kx-x,kz-z);let a=t-v.yaw;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;if(d<2.2&&Math.abs(a)<0.6&&d<bd){bd=d;best=id}}
  if(!best){const dl=Math.hypot(kx-LBD.Kx,kz-LBD.Kz),dg=Math.hypot(kx-LGD.Kx,kz-LGD.Kz);toast('Beşinci teker dorse pimine uzak ('+Math.min(dl,dg).toFixed(1)+' m): dorsenin önüne düz, geri geri yanaş');return}
  TRL.att=best;if(best==='log'){lgUpd(v)}else{lbUpd(v)}SND.thud();toast((best==='low'?'Lowbed':'Tomruk dorsesi')+' takıldı')}
addEventListener('keydown',e=>{if(!started||e.repeat||WALK.on)return;if(e.code==='KeyO'&&MACH==='lb')trlCouple();if(e.code==='Space'&&MACH==='ex'&&ex.tool==='grapple')grapToggle()});
function trlLab(v){const n=TRE.logs.filter(l=>l.tr).length;return['Dorse',TRL.att==='log'?'tomruk dorsesi · '+n+' tomruk':'yok (yalnız çekici)',n/12,'O: dorse ayır / tak · tomruk dorsesine ekskavatör kıskacıyla yükle']}

