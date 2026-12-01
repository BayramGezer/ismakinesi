/* ==================== v0.21: Lowbed (ağır nakliye çekici + arkadan rampalı alçak römork) ==================== */
// Çekici: 6x4, 440 kW, dingil mesafesi ~4.3 m (ön aks +2.6, tandem -1.0/-2.4, beşinci teker -1.7)
// Römork: kingpin → arka boji 10.2 m, güverte yüksekliği 1.0 m, güverte 8.8 × 3.0 m, arka rampalar 3.6 m (~16°)
var LBD={on:false,skip:false,Kx:0,Kz:0,c:1,s:0,gK:0,gR:0,gE:0,tp:0,ramp:0,t:0,Rx:0,Rz:0,wr:0,init:false};
const LB_L=10.2,LB_D0=-2.4,LB_D1=-11.2,LB_RL=3.6,LB_HW=1.5,LB_DH=1.0;
function rawS(x,z){const p=LBD.skip;LBD.skip=true;const r=T.sample(x,z);LBD.skip=p;return r}
// güverte/rampa yüzeyi (yoksa -1e9)
function deckH(x,z){const dx=x-LBD.Kx,dz=z-LBD.Kz,lx=dx*LBD.c-dz*LBD.s,lz=dx*LBD.s+dz*LBD.c;if(Math.abs(lz)>LB_HW||lx>LB_D0||lx<LB_D1-LB_RL)return -1e9;
  const yd=LBD.gK+LB_DH+lx*LBD.tp;if(lx>=LB_D1)return yd;if(LBD.ramp<0.97)return -1e9;const yE=LBD.gK+LB_DH+LB_D1*LBD.tp,t=(lx-(LB_D1-LB_RL))/LB_RL;return LBD.gE+(yE-LBD.gE)*t}
function onDeck(x,z){return LBD.on&&deckH(x,z)>rawS(x,z)+0.15}
function lbModel(g,add){const R=M('#c22f22'),RD=M('#8e1f17'),CH=M('#2a2c31'),CR=M('#d9dde2'),LT=M('#fff6c9',0,0,{emissive:lin('#fff3b0'),emissiveIntensity:0.6});
  box(6.6,0.32,1.0,CH,g,0.1,0.82,0);for(const s of[-1,1])box(6.4,0.3,0.1,CH,g,0.1,0.82,s*0.48);
  // kabin (önden motorlu değil, kabin-üstü motor; uzun kabin, tavan rüzgarlığı)
  rbox(2.15,2.25,2.5,0.12,R,g,2.35,2.25,0);box(0.04,1.0,2.2,GLASS,g,3.44,2.75,0);for(const s of[-1,1]){box(1.0,0.75,0.02,GLASS,g,2.75,2.75,s*1.255);const m=box(0.05,0.45,0.2,CH,g,3.55,2.75,s*1.42);m.noOutline=true}
  box(0.1,0.55,2.45,RD,g,3.45,1.45,0);for(let i=0;i<4;i++)box(0.04,0.06,1.7,CH,g,3.5,1.25+i*0.13,0);box(0.25,0.3,2.5,CH,g,3.55,0.8,0);
  rbox(1.7,0.45,2.4,0.15,R,g,2.0,3.6,0);for(const s of[-1,1]){const l=box(0.06,0.14,0.36,LT,g,3.62,0.95,s*0.95);l.noOutline=true}
  {const b=box(1.1,0.1,0.22,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),g,2.4,3.9,0);b.noOutline=true}
  for(const s of[-1,1]){cyl(0.11,2.2,CR,g,1.05,2.4,s*0.95,null,10);box(0.9,0.55,0.7,CR,g,0.5,1.25,s*1.05)}box(0.55,0.5,1.9,CH,g,0.8,1.3,0);
  // beşinci teker ve çamurluklar
  cyl(0.55,0.12,CH,g,-1.7,1.2,0,null,16);for(const x of[-1.0,-2.4])for(const s of[-1,1])box(0.95,0.06,0.62,CH,g,x,1.12,s*0.98);
  for(const s of[-1,1]){add(2.6,s*1.0,0.53,0.38,R,true);add(-1.0,s*0.95,0.53,0.62,R,false);add(-2.4,s*0.95,0.53,0.62,R,false)}}
// römork: dünya uzayında ayrı grup
const lbT=new THREE.Group();lbT.rotation.order='YZX';scene.add(lbT);lbT.visible=false;const LBW=[],LBR=[];
{const DK=M('#3a3d43'),YL=M('#f2b21b'),ST=STEEL,PL=M('#6a6e75');
  // boyun (gooseneck) ve güverte
  ext([[0.7,1.25],[0.7,1.65],[-1.9,1.65],[-2.4,LB_DH+0.02],[-2.4,LB_DH-0.32],[-1.6,1.25]],2.5,DK,lbT,0,0);
  box(LB_D0-LB_D1,0.3,LB_HW*2,DK,lbT,(LB_D0+LB_D1)/2,LB_DH-0.15,0);for(let x=LB_D1+0.2;x<LB_D0;x+=0.55)box(0.3,0.03,LB_HW*2-0.05,PL,lbT,x,LB_DH+0.01,0).noOutline=true;
  for(const s of[-1,1]){box(LB_D0-LB_D1,0.18,0.12,YL,lbT,(LB_D0+LB_D1)/2,LB_DH-0.12,s*(LB_HW-0.04));for(let x=LB_D1+0.6;x<LB_D0;x+=1.2)cyl(0.04,0.12,ST,lbT,x,LB_DH+0.05,s*(LB_HW-0.12),null,6)}
  for(let i=0;i<8;i++){const l=box(0.12,0.06,0.04,M('#ffb21a',0,0,{emissive:lin('#ff9a00'),emissiveIntensity:0.5}),lbT,LB_D0-0.5-i*1.1,LB_DH-0.12,LB_HW+0.02);l.noOutline=true;const r=l.clone();r.position.z=-LB_HW-0.02;lbT.add(r)}
  box(0.12,0.4,LB_HW*2,YL,lbT,LB_D1-0.02,LB_DH-0.25,0);for(const s of[-1,1]){const t=box(0.05,0.15,0.3,M('#d32f2f',0,0,{emissive:lin('#a00000'),emissiveIntensity:0.5}),lbT,LB_D1-0.06,LB_DH-0.3,s*1.15);t.noOutline=true}
  // arka boji: 3 aks, ikiz alçak lastik (r 0.42)
  for(const x of[-8.6,-9.6,-10.6])for(const s of[-1,1]){const wg=new THREE.Group();wg.position.set(x,0.42,s*1.05);lbT.add(wg);const sp=new THREE.Group();wg.add(sp);cyl(0.42,0.62,RUBBER,sp,0,0,0,'z',16);cyl(0.24,0.64,ST,sp,0,0,0,'z',10);LBW.push(sp)}
  box(2.6,0.25,2.2,DK,lbT,-9.6,0.78,0);
  // rampalar (menteşe güverte sonunda)
  for(const s of[-1,1]){const pg=new THREE.Group();pg.position.set(LB_D1,LB_DH,s*0.85);lbT.add(pg);const r=box(LB_RL,0.1,0.95,YL,pg,-LB_RL/2,0,0);for(let i=0;i<9;i++)box(0.05,0.05,0.9,DK,pg,-0.25-i*0.38,0.07,0).noOutline=true;LBR.push(pg)}
  outline(lbT)}
function lbFrame(v){const c=Math.cos(v.yaw),s=Math.sin(v.yaw);return[v.x-c*1.7,v.z+s*1.7]}
function lbInit(v){const[kx,kz]=lbFrame(v),c=Math.cos(v.yaw),s=Math.sin(v.yaw);LBD.Rx=kx-c*LB_L;LBD.Rz=kz+s*LB_L;LBD.init=true;lbUpd(v)}
function lbUpd(v){const[kx,kz]=lbFrame(v);let dx=kx-LBD.Rx,dz=kz-LBD.Rz,d=Math.hypot(dx,dz)||1;if(Math.abs(d-LB_L)>1.5){const c=Math.cos(v.yaw),s=Math.sin(v.yaw);LBD.Rx=kx-c*LB_L;LBD.Rz=kz+s*LB_L;dx=kx-LBD.Rx;dz=kz-LBD.Rz;d=LB_L}LBD.Rx=kx-dx/d*LB_L;LBD.Rz=kz-dz/d*LB_L;
  let t=Math.atan2(-(kz-LBD.Rz),kx-LBD.Rx);let a=t-v.yaw;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;
  if(Math.abs(a)>1.35){a=Math.sign(a)*1.35;t=v.yaw+a;LBD.Rx=kx-Math.cos(t)*LB_L;LBD.Rz=kz+Math.sin(t)*LB_L}
  LBD.Kx=kx;LBD.Kz=kz;LBD.t=t;LBD.c=Math.cos(t);LBD.s=Math.sin(t);LBD.gK=rawS(kx,kz);LBD.gR=rawS(LBD.Rx,LBD.Rz);LBD.tp=(LBD.gK-LBD.gR)/LB_L;
  LBD.gE=rawS(kx+LBD.c*(LB_D1-LB_RL),kz-LBD.s*(LB_D1-LB_RL))}
function lbPose(v){lbT.visible=ACT.lb;if(!LBD.init)lbInit(v);lbT.position.set(LBD.Kx,LBD.gK,LBD.Kz);lbT.rotation.set(0,LBD.t,Math.atan(LBD.tp));
  for(const w of LBW)w.rotation.z=-LBD.wr;
  for(const r of LBR)r.rotation.z=LBD.ramp>0.001?-1.45+(Math.asin(Math.min(1,Math.max(-1,(LBD.gK+LB_DH+LB_D1*LBD.tp-LBD.gE)/LB_RL)))+1.45)*LBD.ramp:-1.45}
// güvertedeki makineler römorkla birlikte taşınır
function lbCarried(){const out=[];const O=MOBJ();for(const id of MORD){if(id==='lb'||!ACT[id])continue;const m=O[id];const dx=m.x-LBD.Kx,dz=m.z-LBD.Kz,lx=dx*LBD.c-dz*LBD.s,lz=dx*LBD.s+dz*LBD.c;
  if(lx<LB_D0+0.6&&lx>LB_D1-0.4&&Math.abs(lz)<LB_HW+0.3)out.push(id)}return out}
function lbTool(v,u,dt){if(!LBD.init)lbInit(v);
  // rampa: ↑↓ (yalnızca dururken)
  if(Math.abs(u.ax)>0.1){if(Math.abs(v.v)<0.3){LBD.ramp=Math.max(0,Math.min(1,LBD.ramp-u.ax*0.35*dt));v.pow=Math.max(v.pow,0.3)}else if(!lbTool.w){lbTool.w=1;toast('Rampayı oynatmak için dur')}}else lbTool.w=0;
  if(LBD.ramp>0.02&&Math.abs(v.v)>1.5){v.v*=0.97;if(!lbTool.r){lbTool.r=1;toast('Rampalar aşağıda: önce kaldır (↑)')}}else lbTool.r=0;
  const car=lbCarried(),c0=LBD.c,s0=LBD.s,K0x=LBD.Kx,K0z=LBD.Kz,t0=LBD.t,R0x=LBD.Rx,R0z=LBD.Rz;
  lbUpd(v);LBD.wr+=Math.hypot(LBD.Rx-R0x,LBD.Rz-R0z)/0.42*Math.sign(v.v||1);
  let mass=32000;const O=MOBJ();
  for(const id of car){const m=O[id],dx=m.x-K0x,dz=m.z-K0z,lx=dx*c0-dz*s0,lz=dx*s0+dz*c0;m.x=LBD.Kx+lx*LBD.c+lz*LBD.s;m.z=LBD.Kz-lx*LBD.s+lz*LBD.c;m.yaw+=LBD.t-t0;mass+=VEH[id]?VEH[id].M:MMASS[id]||20000}
  if(WALK.on){const dx=WALK.x-K0x,dz=WALK.z-K0z,lx=dx*c0-dz*s0,lz=dx*s0+dz*c0;if(lx<LB_D0&&lx>LB_D1&&Math.abs(lz)<LB_HW){WALK.x=LBD.Kx+lx*LBD.c+lz*LBD.s;WALK.z=LBD.Kz-lx*LBD.s+lz*LBD.c}}
  v.M=mass;v.cargo=car;lbPose(v)}

Object.assign(SURF,{deck:{r:0.02,vf:1,mu:0.65,n:'lowbed güvertesi'}});

