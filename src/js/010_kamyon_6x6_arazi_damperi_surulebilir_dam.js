/* ---------- Kamyon (6x6 arazi damperi, sürülebilir, damperli) ---------- */
let truck=new THREE.Group();truck.rotation.order='YZX';scene.add(truck);
const F=TRUCK.floor,TW=M('#ffc21c'),BED=M('#f5c51e'),TRB=RUBBER.clone(),TRD=M('#c79508');
let TRK={eng:0,crank:0,x:TRUCK.x,z:TRUCK.z,yaw:0,v:0,steer:0,tip:0,rpm:600,pow:0,wr:0,lastIn:-1e9,idle:true,mud:0,dumpAcc:0,moving:false,beepT:0};
// belden kırma kaya kamyonu (CAT 730/745 tipi): önde motor+kabin ünitesi (mafsalla döner), arkada boji akslı damper ünitesi
const frontG=new THREE.Group();frontG.position.set(0.95,0,0);truck.add(frontG);truck.userData.front=frontG;
const LIT=M('#fff6c9',0,0,{emissive:lin('#fff3b0'),emissiveIntensity:0.6}),TCP=M('#26282d');
for(const s of[-1,1])box(4.7,0.38,0.22,DARK,truck,-1.35,1.0,s*0.46);for(const x of[-3.45,-2.05,-0.75,0.35])box(0.16,0.26,0.92,DARK,truck,x,1.0,0);
for(const s of[-1,1]){box(2.0,0.34,0.22,DARK,truck,-2.05,0.66,s*0.8);cyl(0.22,0.4,STEEL,truck,-2.05,0.72,s*0.62,'z',12)}
box(0.7,0.6,0.85,DARK,truck,0.62,1.05,0);cyl(0.22,1.0,STEEL,truck,0.9,1.05,0,null,12);box(0.5,0.3,0.6,DARK,truck,0.95,1.5,0);
let WHL=[];const tireG=new THREE.CylinderGeometry(0.64,0.64,0.56,26);tireG.rotateX(Math.PI/2);const lugG=new THREE.BoxGeometry(0.13,0.07,0.27);
const mkW=(par,x,s)=>{const hub=new THREE.Group();hub.position.set(x,0.64,s*1.12);par.add(hub);const rot=new THREE.Group();hub.add(rot);mesh(tireG,TRB,rot);
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2;for(const h of[-1,1]){const l=mesh(lugG,TRB,rot,Math.cos(a)*0.645,Math.sin(a)*0.645,h*0.14);l.rotation.z=a+Math.PI/2;l.rotation.x=h*0.45;l.noOutline=true}}
  cyl(0.36,0.58,TW,rot,0,0,s*0.01,'z',14);cyl(0.2,0.6,STEEL,rot,0,0,0,'z',10);for(let i=0;i<8;i++){const a=i/8*6.28;cyl(0.03,0.62,DARK,rot,Math.cos(a)*0.27,Math.sin(a)*0.27,0,'z',5).noOutline=true}WHL.push({hub,rot,steer:0})};
for(const s of[-1,1]){mkW(frontG,1.8,s);mkW(truck,-1.35,s);mkW(truck,-2.75,s)}
for(const s of[-1,1]){box(2.5,0.07,0.66,TRD,truck,-2.05,1.42,s*1.12);box(0.07,0.4,0.66,TRD,truck,-3.3,1.25,s*1.12)}
// ön ünite: şasi, eğimli motor kaputu, ızgara, tampon, çamurluklar
box(3.0,0.36,0.6,DARK,frontG,1.75,0.95,0);
ext([[1.05,1.1],[3.05,1.1],[3.28,1.5],[3.12,2.0],[1.3,2.18],[1.05,2.12]],1.66,TW,frontG,0,0.06);
box(0.08,0.72,1.36,DARK,frontG,3.24,1.55,0);for(let i=0;i<6;i++)box(0.03,0.05,1.32,TW,frontG,3.29,1.25+i*0.12,0);
box(0.32,0.4,2.45,DARK,frontG,3.38,0.85,0);box(0.5,0.12,0.8,DARK,frontG,3.4,0.6,0);
for(const s of[-1,1]){const hl=box(0.06,0.15,0.34,LIT,frontG,3.3,1.9,s*0.6);hl.noOutline=true;const fl=box(0.05,0.12,0.25,LIT,frontG,3.56,0.95,s*1.05);fl.noOutline=true}
for(const s of[-1,1]){const z=s*1.12;const a=box(0.75,0.08,0.68,TRD,frontG,1.12,1.32,z);a.rotation.z=-0.55;box(0.95,0.08,0.68,TRD,frontG,1.8,1.5,z);const c=box(0.75,0.08,0.68,TRD,frontG,2.5,1.32,z);c.rotation.z=0.55}
cyl(0.075,0.75,DARK,frontG,2.6,2.5,0.55,null,10);{const r=box(0.18,0.03,0.14,DARK,frontG,2.62,2.89,0.55);r.rotation.z=-0.3}cyl(0.12,0.45,TRD,frontG,2.6,2.35,-0.55,null,10);
// kabin: ortada, büyük ön cam, yan camlar, ROPS dikmeleri, ayna kolları, tepe lambası, merdiven
{const x0=-0.05,x1=1.3,cx=(x0+x1)/2,yb=1.62,yt=3.3;
  rbox(1.45,0.34,2.05,0.05,TW,frontG,cx,yb,0);
  for(const x of[x0+0.04,x1-0.06])for(const z of[-0.98,0.98])box(0.07,yt-yb-0.1,0.07,TCP,frontG,x,(yb+yt)/2,z).noOutline=true;
  rbox(1.6,0.14,2.2,0.05,TW,frontG,cx+0.05,yt,0).noOutline=true;box(0.2,0.04,1.9,TCP,frontG,x1+0.12,yt-0.08,0).noOutline=true;
  {const w=box(0.03,yt-yb-0.35,1.9,GLASS,frontG,x1-0.03,(yb+yt)/2+0.08,0);w.rotation.z=0.06}box(1.25,yt-yb-0.45,0.02,GLASS,frontG,cx,(yb+yt)/2+0.1,0.99);box(1.25,yt-yb-0.45,0.02,GLASS,frontG,cx,(yb+yt)/2+0.1,-0.99);box(0.02,0.8,1.8,GLASS,frontG,x0,(yb+yt)/2+0.3,0);
  box(0.45,0.5,0.5,DARK,frontG,cx-0.25,yb+0.45,0);box(0.03,1.1,0.04,TCP,frontG,cx+0.2,(yb+yt)/2,1.0).noOutline=true;
  for(const s of[-1,1]){cyl(0.015,0.55,DARK,frontG,x1+0.25,yt-0.45,s*1.22,'z',5);box(0.04,0.3,0.18,DARK,frontG,x1+0.25,yt-0.5,s*1.5)}
  for(const s of[-1,1]){const l=box(0.06,0.1,0.22,LIT,frontG,x1+0.12,yt+0.03,s*0.7);l.noOutline=true}
  {const b=box(0.14,0.14,0.14,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),frontG,cx-0.3,yt+0.14,-0.7);b.noOutline=true}
  for(let q=0;q<3;q++)box(0.38,0.05,0.22,STEEL,frontG,0.2,0.55+q*0.38,-1.22);cyl(0.02,1.1,M('#e9e3d2'),frontG,-0.02,1.95,-1.1,null,5)}
// arka lamba, çeki demiri
box(0.22,0.3,2.3,DARK,truck,-3.8,0.95,0);for(const s of[-1,1]){const tl=box(0.05,0.12,0.26,M('#d32f2f',0,0,{emissive:lin('#a00000'),emissiveIntensity:0.5}),truck,-3.92,0.98,s*0.95);tl.noOutline=true}
// damper kasası: önde yüksek duvar ve kabin üstüne uzanan siperlik, yanlar dışa açık, arkada eğik dudak
let bedG=new THREE.Group();bedG.position.set(-3.45,F-0.1,0);truck.add(bedG);
box(5.45,0.16,2.6,BED,bedG,2.72,0.02,0);{const lp=box(0.7,0.12,2.6,BED,bedG,0.28,0.12,0);lp.rotation.z=0.22}
for(const s of[-1,1]){const w=ext([[0,0.1],[5.45,0.1],[5.45,1.45],[4.6,1.4],[0,0.92]],0.1,BED,bedG,s*1.27,0.015);
  for(let i=0;i<6;i++)box(0.1,1.0-i*0.02,0.08,TRD,bedG,0.45+i*0.95,0.62+i*0.04,s*1.34);
  {const r=box(5.5,0.11,0.16,TRD,bedG,2.72,1.17,s*1.33);r.rotation.x=0;const tr=box(5.5,0.07,0.1,TRD,bedG,2.72,0.55,s*1.34)}}
box(0.16,1.6,2.66,BED,bedG,5.47,0.88,0);for(let i=0;i<3;i++)box(0.08,1.4,0.1,TRD,bedG,5.58,0.82,-0.9+i*0.9);
{const c=box(1.15,0.12,2.66,BED,bedG,6.02,1.62,0);c.rotation.z=-0.08}for(let i=0;i<3;i++)box(1.0,0.1,0.08,TRD,bedG,6.0,1.52,-1.0+i*1.0);
for(let i=0;i<4;i++)box(5.4,0.14,0.14,DARK,bedG,2.72,-0.12,-0.9+i*0.6);for(let i=0;i<5;i++)box(0.14,0.12,2.4,DARK,bedG,0.6+i*1.1,-0.1,0);
let tailG=new THREE.Group();tailG.position.set(-0.03,1.0,0);bedG.add(tailG);box(0.1,0.88,2.58,BED,tailG,0,-0.45,0);box(0.12,0.08,2.6,TRD,tailG,0,-0.08,0);
const hoist=makeCyl(0.12,0.08);let hoists=[hoist];

// kasa içindeki toprak yüzeyi ve kasaya kaynaşan topaklar
bedG.add(bMesh);bMesh.position.set(Bed.ox+11*Bed.dx,0.1,Bed.oz+5*Bed.dx);
let BMC={max:1500,ptr:0,y0:new Float32Array(1500),r:new Float32Array(1500),a:new Uint8Array(1500),base:new Float32Array(1500*16)};
let bmcMesh=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),TOON('#ffffff'),BMC.max);bmcMesh.castShadow=true;bmcMesh.frustumCulled=false;bedG.add(bmcMesh);
{const c=new THREE.Color(1,1,1);for(let i=0;i<BMC.max;i++)bmcMesh.setColorAt(i,c);bmcMesh.instanceMatrix.array.fill(0)}
let BMCD=false;
function updBMC(){const a=bmcMesh.instanceMatrix.array;for(let j=0;j<BMC.max;j++){const o=j*16;if(!BMC.a[j]){if(a[o+15]!==0)for(let q=0;q<16;q++)a[o+q]=0;continue}
  const x=BMC.base[o+12],z=BMC.base[o+14],h=Bed.sample(x,z),r=BMC.r[j];if(h<0.03){BMC.a[j]=0;for(let q=0;q<16;q++)a[o+q]=0;continue}
  if(h>BMC.y0[j]+0.35){for(let q=0;q<16;q++)a[o+q]=0;continue}for(let q=0;q<16;q++)a[o+q]=BMC.base[o+q];a[o+13]=0.1+h-r*0.25}
  bmcMesh.instanceMatrix.needsUpdate=true;BMCD=false}
// çarpışma kutuları: kamyon gövdesi (kamyon yerel) ve kasa (kasa yerel)
let TBOX=[[-3.95,4.3,0.6,1.2,-0.6,0.6],[0.85,2.35,1.55,3.45,-1.05,1.05],[1.95,4.3,0.9,2.25,-0.85,0.85],[1.9,3.6,0,1.3,-1.45,1.45],[-3.5,-0.55,0,1.3,-1.45,1.45]];
let BBOX_FIX=[[0,5.45,-0.15,0.1,-1.32,1.32],[0,5.45,0.1,1.25,1.18,1.32],[0,5.45,0.1,1.25,-1.32,-1.18],[5.4,5.56,0.1,1.62,-1.32,1.32],[5.45,6.5,1.48,1.62,-1.32,1.32]];
let BBOX_TAIL=[-0.1,0.03,0.1,0.98,-1.32,1.32];
const bboxes=()=>TRK.tip<0.1?[...BBOX_FIX,BBOX_TAIL]:BBOX_FIX;
let _bx=0,_by=0,_bz=0;
// kamyon tipi parametreleri; birden çok kamyon aynı kodu bağlam değiştirerek kullanır (useTruck)
const C6={id:'tr',near2:40,htop:7,bl0:0.08,bl1:5.38,bw:1.17,bh:2.2,m0:22000,P:280e3,vmax:13,vrev:4.5,stmax:0.55,wb:4.8,af:2.75,ar:-2.05,hw:1.1,wr:0.64,rad:3,blkL:4.3,blkW:1.5,blkO:0.2,
  rutG:1.12,rutH:2.9,rutW:0.5,tipMax:0.95,tipRate:0.2,tip0:0.32,flowK:1.8,flow0:0.06,big:false,lipX:-0.15,lipH:0.5,spreadZ:1.05,cap:12,idle:650,rpmLo:800,rpmMax:2000,
  cab:[2.15,2.7,0.2],look:[14,0.8,0],camY:2.6,camD:19,hoistPts:[[[0.25,1.15,0],[4.6,-0.12,0],1.0]],exh:[3.55,2.85,0.55],snd:1.1,lp:1};
let TC=C6,CURT=null;
const TRUCKS=[];let TACT=[];
function useTruck(c){if(CURT===c)return;if(CURT)CURT.BMCD=BMCD;CURT=c;TC=c.cfg;truck=c.truck;TRK=c.TRK;bedG=c.bedG;tailG=c.tailG;hoists=c.hoists;WHL=c.WHL;Bed=c.Bed;bMesh=c.bMesh;BMC=c.BMC;bmcMesh=c.bmcMesh;BMCD=c.BMCD;TBOX=c.TBOX;BBOX_FIX=c.BBOX_FIX;BBOX_TAIL=c.BBOX_TAIL}
function bedLocal(x,y,z){_l.set(x,y,z);bedG.worldToLocal(_l);_bx=_l.x;_by=_l.y;_bz=_l.z;return _bx>TC.bl0&&_bx<TC.bl1&&Math.abs(_bz)<TC.bw&&_by>-0.3&&_by<TC.bh}
function bedLocalAny(x,y,z){for(const c of TACT){const T_=c.TRK,dx=x-T_.x,dz=z-T_.z;if(dx*dx+dz*dz>c.cfg.near2)continue;useTruck(c);if(bedLocal(x,y,z))return c}return null}
function trkBlockC(c,x,z,rad){const T_=c.TRK,cf=c.cfg,dx=x-T_.x,dz=z-T_.z,co=Math.cos(T_.yaw),s=Math.sin(T_.yaw),lx=dx*co-dz*s,lz=dx*s+dz*co;return Math.abs(lx-cf.blkO)<cf.blkL+rad&&Math.abs(lz)<cf.blkW+rad}
function trkBlock(x,z,rad,skip){for(const c of TACT){if(c!==skip&&trkBlockC(c,x,z,rad))return true}return false}
function viewTruck(){if(MACH==='tr'||MACH==='mt'){const c=TRUCKS.find(c=>c.id===MACH);if(c)return c}const p=curM();let best=null,bd=1e18;for(const c of TACT){const d=(c.TRK.x-p.x)**2+(c.TRK.z-p.z)**2;if(d<bd){bd=d;best=c}}return best}
// döküm alanı
{const pm=M('#ff7a1a'),wm=M('#f5f5f0');for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const x=DZONE.x+a*DZONE.w/2,z=DZONE.z+b*DZONE.d/2;
  const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);for(let i=0;i<4;i++)cyl(0.08,0.4,i%2?wm:pm,g,0,0.2+i*0.4,0,null,8);box(0.7,0.4,0.04,pm,g,0.35,1.55,0);DZONE.poles=(DZONE.poles||[]).concat([g])}}
const inDump=(x,z)=>Math.abs(x-DZONE.x)<DZONE.w/2&&Math.abs(z-DZONE.z)<DZONE.d/2;
TRUCKS.push({id:'tr',idx:0,truck,TRK,bedG,tailG,hoists:[hoist],WHL,Bed,bMesh,BMC,bmcMesh,BMCD:false,TBOX,BBOX_FIX,BBOX_TAIL,TRB,cfg:C6});useTruck(TRUCKS[0]);
