/* ---------- v0.50 Forklift (dizel, 3.5 t kapasite @ 500 mm yük merkezi, arkadan dümen) + kaldırılabilir yükler ----------
   Çatallar yükün cebine (palet boşluğu, kızak arası, takoz arası) girerse kalkınca yük çatalla birlikte gider.
   Cebin dışında yüke değen çatal ya da gövde forklifti durdurur. Yük, indirilince ilk değdiği yere (zemin ya da başka yük) bırakılır.
   Kapasite yük merkezine göre düşer (moment sabit); aşırı yükte direk kaldırmaz. Yük yüksekteyken hız sınırlanır. */
const FLD={FREE:1.45,HMAX:3.6,HMIN:-0.06,TMIN:-0.06,TMAX:0.12,FZ:0.32,FL:1.1,CAP:3500,LC:0.5};
// ---------- model (038'deki vDef'ten çağrılır: burada yalnız yerel sabitler) ----------
function flModel(g,W){
  const Y=M('#e3a21a'),YD=M('#b97f10'),BK=M('#26282d'),CW=M('#3b3e45'),RD=M('#c0392b');
  const wheel=(x,z,r,w,steer)=>{const wg=new THREE.Group();wg.position.set(x,r,z);g.add(wg);const sp=new THREE.Group();wg.add(sp);cyl(r,w,RUBBER,sp,0,0,0,'z',20);
    for(let i=0;i<14;i++){const a=i/14*6.283;const l=box(0.09,r*0.1,w*0.95,RUBBER,sp,Math.cos(a)*r*0.98,Math.sin(a)*r*0.98,0);l.rotation.z=a;l.noOutline=true}
    cyl(r*0.6,w+0.02,RD,sp,0,0,0,'z',14);cyl(r*0.22,w+0.05,BK,sp,0,0,0,'z',8);W.push({g:wg,s:sp,front:steer,r});return wg};
  // ön tahrik tekerleri (dışarıda), arka dümen tekerleri (karşı ağırlık altında)
  for(const s of[-1,1]){wheel(0.55,s*0.56,0.36,0.26,false);wheel(-1.15,s*0.44,0.29,0.2,true)}
  // şasi, yan basamaklar, çamurluklar
  box(2.3,0.42,0.86,BK,g,-0.35,0.42,0);
  for(const s of[-1,1]){rbox(2.05,0.5,0.12,0.05,Y,g,-0.4,0.72,s*0.5);box(0.5,0.05,0.3,STEEL,g,-0.05,0.35,s*0.62);
    const fp=[];for(let i=0;i<=8;i++){const a=0.25+i/8*(Math.PI-0.5);fp.push([0.55+Math.cos(a)*0.45,0.36+Math.sin(a)*0.45])}for(let i=8;i>=0;i--){const a=0.25+i/8*(Math.PI-0.5);fp.push([0.55+Math.cos(a)*0.41,0.36+Math.sin(a)*0.41])}ext(fp,0.3,Y,g,s*0.56,0.02)}
  // karşı ağırlık (döküm, yuvarlatılmış) + çeki pimi + arka farlar
  rbox(0.62,0.95,1.18,0.18,CW,g,-1.58,0.78,0);rbox(0.5,0.12,1.1,0.05,CW,g,-1.5,1.3,0);box(0.12,0.12,0.12,STEEL,g,-1.92,0.55,0);
  for(const s of[-1,1]){const l=box(0.03,0.08,0.14,M('#d0322a',0,0,{emissive:lin('#a01010'),emissiveIntensity:0.5}),g,-1.9,1.05,s*0.45);l.noOutline=true}
  // motor kaputu + koltuk + direksiyon + kollar
  rbox(1.05,0.22,0.95,0.08,Y,g,-0.75,1.1,0);box(0.45,0.1,0.45,BK,g,-0.72,1.26,0);rbox(0.12,0.5,0.45,0.05,BK,g,-0.98,1.5,0);
  rbox(0.45,0.55,0.9,0.08,Y,g,0.15,0.95,0);// ön konsol (pedallar, kolon)
  {const c=cyl(0.03,0.55,BK,g,-0.05,1.38,0,null,6);c.rotation.z=0.55;const sw=cyl(0.17,0.03,BK,g,-0.17,1.6,0,null,16);sw.rotation.z=0.55}
  for(let i=0;i<3;i++){const h=cyl(0.012,0.28,BK,g,0.05,1.32,0.28+i*0.06,null,5);h.rotation.z=-0.2;box(0.04,0.04,0.04,RD,g,0.08,1.47,0.28+i*0.06).noOutline=true}
  // koruyucu tavan (4 dikme, ızgaralı tavan)
  {const yt=2.15;for(const s of[-1,1]){const fp=box(0.07,yt-1.0,0.07,BK,g,0.32,(yt+1.0)/2,s*0.46);fp.rotation.z=0.12;box(0.07,yt-1.25,0.07,BK,g,-1.2,(yt+1.25)/2,s*0.46)}
   box(1.62,0.06,1.0,BK,g,-0.42,yt,0);for(let i=0;i<5;i++)box(1.5,0.04,0.04,BK,g,-0.42,yt+0.03,-0.36+i*0.18);
   {const b=box(0.12,0.12,0.12,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),g,-1.15,yt+0.1,0);b.noOutline=true}
   for(const s of[-1,1]){const l=box(0.08,0.1,0.14,GLAMP,g,0.4,yt-0.08,s*0.42);l.noOutline=true}}
  cyl(0.04,0.9,BK,g,-1.25,1.75,0.4,null,8);// egzoz
  // direk: dış kanallar sabit, iç kanallar serbest kaldırmadan sonra yükselir; taşıyıcı + çatallar
  const mg=new THREE.Group();mg.position.set(0.95,0.3,0);g.add(mg);
  for(const s of[-1,1]){box(0.1,2.25,0.09,BK,mg,0,1.1,s*0.4);box(0.06,2.2,0.04,STEEL,mg,0,1.1,s*0.35)}
  box(0.12,0.12,0.9,BK,mg,0,2.2,0);box(0.12,0.1,0.9,BK,mg,0,0.06,0);
  for(const s of[-1,1]){const t=cyl(0.05,0.7,CHROME,g,0.6,1.05,s*0.42,null,8);t.rotation.z=-1.15}// eğim silindirleri
  const ig=new THREE.Group();mg.add(ig);for(const s of[-1,1])box(0.08,2.2,0.08,M('#3a3d44'),ig,0.08,1.12,s*0.31);box(0.1,0.1,0.72,BK,ig,0.08,2.2,0);
  {cyl(0.07,1.7,CHROME,mg,-0.04,0.95,0,null,10);cyl(0.1,0.3,BK,mg,-0.04,0.2,0,null,10)}// orta kaldırma silindiri
  const cg=new THREE.Group();mg.add(cg);
  box(0.06,0.5,1.02,BK,cg,0.1,0.27,0);box(0.06,0.06,1.02,STEEL,cg,0.1,0.48,0);box(0.06,0.06,1.02,STEEL,cg,0.1,0.06,0);
  for(let i=0;i<6;i++)box(0.03,0.75,0.03,BK,cg,0.1,0.9,-0.42+i*0.168).noOutline=true;box(0.04,0.04,1.0,BK,cg,0.1,1.27,0);
  for(const s of[-1,1]){box(0.045,0.52,0.12,STEEL,cg,0.155,0.26,s*0.32);box(FLD_L(),0.045,0.12,STEEL,cg,0.155+0.55,-0.0225,s*0.32);
    const tip=box(0.12,0.03,0.12,STEEL,cg,0.155+1.1,-0.015,s*0.32);tip.rotation.z=-0.12}
  // zincirler
  const ch=[];for(const s of[-1,1]){const c=box(0.02,1,0.03,M('#1b1c20'),mg,0.04,1,s*0.16);c.noOutline=true;ch.push(c)}
  g.userData.fl={mg,ig,cg,ch}}
function FLD_L(){return 1.1}
// ---------- direk pozu ----------
function flPose(v){const U=v.g.userData.fl;if(!U)return;const h=v.fh||0;U.mg.rotation.z=v.ft||0;U.ig.position.y=Math.max(0,h-FLD.FREE);U.cg.position.set(0.04,-0.23+h,0);
  const top=2.2+U.ig.position.y;for(const c of U.ch){const y0=-0.23+h+0.45,L=Math.max(0.05,top-y0);c.scale.y=L;c.position.y=y0+L/2}}
{const _vp=vPose;vPose=function(v){_vp(v);if(v.id==='fl'){flPose(v);v.g.updateMatrixWorld(true)}}}

/* ---------- yükler ---------- */
const LOADS=[];let LDSPAWN=false;
const _flm=new THREE.Matrix4(),_flv=new THREE.Vector3(),_flq=new THREE.Quaternion(),_fls=new THREE.Vector3(),_fle=new THREE.Euler(0,0,0,'YZX');
// grubu malzemeye göre tek ağa birleştir (çizim çağrısı azalır)
function ldMerge(g){g.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(),by=new Map(),rm=[];
  g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.material.transparent)return;let q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));
    if(!q.attributes.normal)q.computeVertexNormals();const k=o.material;if(!by.has(k))by.set(k,[]);by.get(k).push(q);rm.push(o)});
  for(const o of rm)o.parent.remove(o);
  for(const[mat,list]of by){let n=0;for(const q of list)n+=q.attributes.position.count;const P=new Float32Array(n*3),Nn=new Float32Array(n*3);let o=0;
    for(const q of list){P.set(q.attributes.position.array,o*3);Nn.set(q.attributes.normal.array,o*3);o+=q.attributes.position.count}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(Nn,3));G.computeBoundingSphere();
    const m=new THREE.Mesh(G,mat);m.castShadow=m.receiveShadow=true;g.add(m)}}
// palet tabanı (EUR 1200×800×144): üst tahtalar, 9 takoz, alt kızaklar
function ldPallet(g,L,W,wood){const WD=wood||M('#c9a46a'),WK=M('#a9864f');
  for(let i=0;i<5;i++)box(L,0.022,0.14,WD,g,0,0.133,-W/2+0.07+i*(W-0.14)/4);
  for(const a of[-1,0,1])for(const b of[-1,0,1])box(a?0.145:0.145,0.078,b?0.1:0.145,WK,g,a*(L/2-0.0725),0.083,b*(W/2-0.05));
  for(const b of[-1,0,1])box(L,0.022,b?0.1:0.145,WD,g,0,0.011,b*(W/2-0.05));
  for(const a of[-1,0,1])box(0.145,0.022,W,WD,g,a*(L/2-0.0725),0.133,0)}
// tür tanımları: L (yerel x), W (yerel z), H, kütle (kg), cep bandı [p0,p1] (alt yüzeyden), giriş yönü
const LDK={
  cement:{n:'Çimento torbaları',L:1.2,W:0.8,H:1.12,m:1030,p:[0.022,0.122],ent:'xz',make(g){ldPallet(g,1.2,0.8);const B=M('#d9d6cc'),S=M('#9fa3a8');
    for(let l=0;l<5;l++)for(const a of[-1,1])for(const b of[-1,1]){const r=rbox(0.58,0.18,0.38,0.06,l%2?B:M('#cfcbc0'),g,a*0.3,0.144+0.09+l*0.19,b*0.2);r.rotation.y=(l%2)*0.03}
    box(1.21,0.02,0.81,S,g,0,0.144+0.97,0).noOutline=true}},
  brick:{n:'Tuğla paleti',L:1.2,W:0.8,H:0.98,m:1300,p:[0.022,0.122],ent:'xz',make(g){ldPallet(g,1.2,0.8);const R=M('#b5543a'),R2=M('#a14a33'),SB=M('#2b2b2b');
    for(let l=0;l<7;l++)box(1.16,0.115,0.76,l%2?R:R2,g,0,0.144+0.06+l*0.118,0);
    for(const a of[-0.35,0.35]){box(0.03,0.85,0.78,SB,g,a,0.144+0.42,0).noOutline=true;box(0.03,0.02,0.78,SB,g,a,0.98,0)}}},
  drums:{n:'Varil paleti (4×200 L)',L:1.2,W:1.2,H:1.06,m:780,p:[0.022,0.122],ent:'xz',make(g){ldPallet(g,1.2,1.2);const Bl=M('#1f5fa8'),Bd=M('#174a85');
    for(const a of[-1,1])for(const b of[-1,1]){const x=a*0.29,z=b*0.29;cyl(0.285,0.88,Bl,g,x,0.144+0.44,z,null,18);for(const y of[0.3,0.6])cyl(0.293,0.03,Bd,g,x,0.144+y,z,null,18);cyl(0.06,0.02,Bd,g,x+0.12,0.144+0.885,z,null,8)}}},
  ibc:{n:'IBC tank (1000 L su)',L:1.2,W:1.0,H:1.16,m:1060,p:[0.03,0.13],ent:'xz',make(g){const SB=M('#8c939c'),G=M('#3a3d44');
    for(const b of[-1,0,1])box(1.2,0.12,0.1,G,g,0,0.06,b*0.45);box(1.2,0.04,1.0,G,g,0,0.15,0);
    const tank=rbox(1.12,0.92,0.92,0.1,M('#eef0f0',0,0,{transparent:true,opacity:0.82}),g,0,0.64,0);tank.noOutline=true;
    {const wtr=box(1.08,0.78,0.88,M('#7fb6d6'),g,0,0.57,0);wtr.noOutline=true}
    for(let i=0;i<6;i++){const x=-0.56+i*0.224;for(const b of[-1,1])box(0.025,0.98,0.025,SB,g,x,0.66,b*0.48)}
    for(let i=0;i<5;i++){const z=-0.48+i*0.24;for(const a of[-1,1])box(0.025,0.98,0.025,SB,g,a*0.58,0.66,z)}
    for(const y of[0.4,0.75,1.12])for(const b of[-1,1]){box(1.18,0.025,0.025,SB,g,0,y,b*0.48);box(0.025,0.025,0.98,SB,g,b*0.58,y,0)}
    cyl(0.15,0.06,M('#2b2b2b'),g,0,1.15,0,null,14);cyl(0.06,0.12,G,g,0.62,0.25,0,'x',10)}},
  crate:{n:'Tahta sandık (kızaklı)',L:1.6,W:1.1,H:1.05,m:650,p:[0.0,0.1],ent:'x',make(g){const WD=M('#b98a52'),WK=M('#94693a');
    for(const b of[-1,1])box(1.6,0.1,0.12,WK,g,0,0.05,b*0.47);
    box(1.6,0.9,1.1,WD,g,0,0.55,0);for(const a of[-1,1]){box(0.08,0.92,1.12,WK,g,a*0.76,0.55,0);box(1.62,0.08,0.08,WK,g,0,0.14,a*0.52);box(1.62,0.08,0.08,WK,g,0,0.96,a*0.52)}
    for(const b of[-1,1]){const d=box(1.5,0.08,0.02,WK,g,0,0.55,b*0.555);d.rotation.x=0;d.rotation.z=0.5}
    box(1.62,0.05,1.12,WK,g,0,1.025,0)}},
  pipes:{n:'Çelik boru demeti (6×4 m)',L:4.0,W:0.95,H:0.68,m:960,p:[0.0,0.1],ent:'z',make(g){const ST=M('#5a5f66'),WK=M('#8e6a3d');
    for(const a of[-1.3,1.3])box(0.14,0.1,1.0,WK,g,a,0.05,0);
    const r=0.135;for(let i=0;i<3;i++){const t=cyl(r,4.0,ST,g,0,0.1+r,-0.29+i*0.29,'x',16);cyl(r*0.8,4.02,M('#2a2c30'),g,0,0.1+r,-0.29+i*0.29,'x',12)}
    for(let i=0;i<2;i++){cyl(r,4.0,ST,g,0,0.1+r+0.25,-0.145+i*0.29,'x',16);cyl(r*0.8,4.02,M('#2a2c30'),g,0,0.1+r+0.25,-0.145+i*0.29,'x',12)}
    cyl(r,4.0,ST,g,0,0.1+r+0.5,0,'x',16);
    for(const a of[-1,1]){const s=box(0.04,0.62,1.0,M('#d6b12c'),g,a*0.9,0.4,0);s.noOutline=true}}},
  block:{n:'Beton blok',L:0.8,W:1.6,H:0.8,m:2450,p:[0.02,0.14],ent:'x',make(g){const C=M('#b9b6ae'),C2=M('#a6a39b');
    box(0.8,0.66,1.6,C,g,0,0.47,0);for(const b of[-1,0,1])box(0.8,0.14,b?0.34:0.38,C2,g,0,0.07,b*0.63);
    for(const b of[-0.45,0.45])for(const a of[-1,1])cyl(0.08,0.03,C2,g,a*0.2,0.81,b,null,10)}},
  gen:{n:'Jeneratör (kızaklı)',L:2.2,W:1.05,H:1.42,m:1900,p:[0.03,0.13],ent:'z',make(g){const GN=M('#3f7a4f'),G=M('#2c2f36');
    for(const b of[-1,1])box(2.2,0.15,0.12,G,g,0,0.075,b*0.46);for(const a of[-0.6,0.6])box(0.24,0.15,1.05,G,g,a,0.075,0);
    box(2.2,0.04,1.05,G,g,0,0.17,0);rbox(2.1,1.2,1.0,0.06,GN,g,0,0.8,0);for(let i=0;i<8;i++)box(0.04,0.5,1.02,G,g,-0.9+i*0.06,0.8,0).noOutline=true;
    cyl(0.06,0.3,G,g,0.7,1.5,0.25,null,8);box(0.4,0.3,0.02,M('#d8d8d0'),g,0.4,0.95,0.51).noOutline=true}},
  pstack:{n:'Boş palet yığını (10)',L:1.2,W:0.8,H:1.44,m:250,p:[0.022,0.122],ent:'xz',make(g){for(let i=0;i<10;i++){const s=new THREE.Group();s.position.y=i*0.144;g.add(s);ldPallet(s,1.2,0.8,i%3?M('#c9a46a'):M('#bb9660'))}}}};
function ldMake(t,x,z,yaw){const K=LDK[t],g=new THREE.Group();g.rotation.order='YZX';scene.add(g);K.make(g);ldMerge(g);outline(g);
  const o={t,K,g,x,z,yaw,y:0,rx:0,rz:0,vy:0,car:false,L:K.L,W:K.W,H:K.H,m:K.m};LOADS.push(o);ldRest(o,true);return o}
// 2B dikdörtgen çakışması (ayrılan eksen)
function ldOv(a,ax,az,ay,aL,aW,b){const P=(x,z,yaw,L,W)=>{const c=Math.cos(yaw),s=Math.sin(yaw);return[[x+c*L/2+s*W/2,z-s*L/2+c*W/2],[x+c*L/2-s*W/2,z-s*L/2-c*W/2],[x-c*L/2-s*W/2,z+s*L/2-c*W/2],[x-c*L/2+s*W/2,z+s*L/2+c*W/2]]};
  const A=P(ax,az,ay,aL,aW),B=P(b.x,b.z,b.yaw,b.L,b.W);for(const yaw of[ay,b.yaw]){const c=Math.cos(yaw),s=Math.sin(yaw);for(const n of[[c,-s],[s,c]]){
    let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const p of A){const d=p[0]*n[0]+p[1]*n[1];a0=Math.min(a0,d);a1=Math.max(a1,d)}for(const p of B){const d=p[0]*n[0]+p[1]*n[1];b0=Math.min(b0,d);b1=Math.max(b1,d)}if(a1<b0+0.02||b1<a0+0.02)return false}}return true}
// altındaki destek: zemin (4 köşe + orta) ya da altında kalan başka yükün üstü
function ldSupport(o,x,z,yaw,yMax){const c=Math.cos(yaw),s=Math.sin(yaw),H=(a,b)=>T.sample(x+c*a+s*b,z-s*a+c*b),hl=o.L/2*0.9,hw=o.W/2*0.9;
  const hf=(H(hl,-hw)+H(hl,hw))/2,hb=(H(-hl,-hw)+H(-hl,hw))/2,hL=(H(hl,-hw)+H(-hl,-hw))/2,hR=(H(hl,hw)+H(-hl,hw))/2,hc=H(0,0);
  let y=Math.max(hc,(hf+hb)/2+0.01),rz=Math.atan2(hf-hb,o.L*0.9),rx=Math.atan2(hL-hR,o.W*0.9),on=null;
  for(const b of LOADS){if(b===o||b.car)continue;const top=b.y+b.H;if(top<=y+0.005||(yMax!=null&&top>yMax+0.05))continue;if(ldOv(o,x,z,yaw,o.L,o.W,b)){y=top;rz=b.rz;rx=b.rx;on=b}}
  return{y,rx:on?rx:Math.max(-0.35,Math.min(0.35,rx)),rz:on?rz:Math.max(-0.35,Math.min(0.35,rz)),on}}
function ldPoseG(o){o.g.position.set(o.x,o.y,o.z);o.g.rotation.set(o.rx,o.yaw,o.rz);o.g.updateMatrixWorld(true)}
function ldRest(o,snap){const S=ldSupport(o,o.x,o.z,o.yaw,o.y+0.02);if(snap||S.y>=o.y-0.005){o.y=S.y;o.vy=0;o.rx=S.rx;o.rz=S.rz}else o.fall=true;ldPoseG(o)}
// bırakılmış yüklerin düşmesi / zemin değişimi (kazı, dolgu)
let LDT=0;function ldStep(dt){LDT+=dt;const chk=LDT>0.25;if(chk)LDT=0;
  for(const o of LOADS){if(o.car)continue;if(o.fall){o.vy-=9.81*dt;o.y+=o.vy*dt;const S=ldSupport(o,o.x,o.z,o.yaw,o.y+0.3);if(o.y<=S.y){o.y=S.y;o.rx=S.rx;o.rz=S.rz;if(o.vy<-2){sfx.hit&&sfx.hit(Math.min(1,-o.vy/6),'truck');dust(o.x,o.y,o.z,2)}o.vy=0;o.fall=false}ldPoseG(o)}
    else if(chk){const S=ldSupport(o,o.x,o.z,o.yaw,o.y+0.02);if(S.y<o.y-0.03)o.fall=true;else if(Math.abs(S.y-o.y)>0.005||Math.abs(S.rx-o.rx)+Math.abs(S.rz-o.rz)>0.01){o.y=S.y;o.rx=S.rx;o.rz=S.rz;ldPoseG(o)}}}}
// dünya noktası → yük yereli (a: L ekseni, y: alt yüzeyden, b: W ekseni)
const _li=new THREE.Matrix4();function ldLocal(o,p,out){_li.copy(o.g.matrixWorld).invert();return out.copy(p).applyMatrix4(_li)}

/* ---------- çatal etkileşimi ---------- */
const _fp=[new THREE.Vector3(),new THREE.Vector3()],_fa=new THREE.Vector3(),_fb=new THREE.Vector3(),_fd=new THREE.Vector3();
// çatal noktaları (taşıyıcı yerelinde): topuk, orta, uç × sol/sağ; üst yüzey y=0
const FPTS=[];for(const s of[-1,1])for(const x of[0.25,0.7,1.2])FPTS.push([x,0,s*FLD.FZ]);
function flForkW(v,i,out){const U=v.g.userData.fl;const p=FPTS[i];return out.set(p[0],p[1],p[2]).applyMatrix4(U.cg.matrixWorld)}
// çatalların bu yüke göre durumu: cepte mi, ne kadar girdi, katı kısma mı değiyor
function flRel(v,o){const U=v.g.userData.fl,K=o.K;_fd.set(1,0,0).transformDirection(U.cg.matrixWorld);_li.copy(o.g.matrixWorld).invert();const dl=_fd.clone().transformDirection(_li);
  const ax=Math.abs(dl.x)>Math.abs(dl.z)?'x':'z',al=Math.max(Math.abs(dl.x),Math.abs(dl.z));
  let inN=0,hitSolid=false,yTop=-1e9,ins=0,lat=true,yMin=1e9;
  for(let i=0;i<FPTS.length;i++){flForkW(v,i,_fa);_fa.applyMatrix4(_li);const inside=Math.abs(_fa.x)<o.L/2&&Math.abs(_fa.z)<o.W/2;if(!inside)continue;
    const yt=_fa.y,yb=yt-0.045;inN++;yTop=Math.max(yTop,yt);yMin=Math.min(yMin,yb);
    const inPocket=yb>=-0.08&&yt<=K.p[1]+0.03;/* cebin altı: alt tahtalar/zemin */if(!inPocket&&yb<o.H&&yt>0)hitSolid=true}
  // giriş yönü uygun mu (çatal ekseni yükün giriş eksenine paralel, ±25°)
  const entOk=K.ent==='xz'||K.ent===ax;if(inN&&(!entOk||al<0.9))hitSolid=hitSolid||yMin<o.H&&yTop>0;
  // girme derinliği: uç noktaları içerdeyse ve topuk dışarıdaysa
  {flForkW(v,2,_fa);flForkW(v,5,_fb);_fa.applyMatrix4(_li);_fb.applyMatrix4(_li);const D=ax==='x'?o.L:o.W,c=ax==='x'?(_fa.x+_fb.x)/2:(_fa.z+_fb.z)/2,s=Math.sign(ax==='x'?dl.x:dl.z)||1;ins=Math.max(0,Math.min(D,D/2+s*c));
   for(const p of[_fa,_fb])if((ax==='x'?Math.abs(p.z)>o.W/2-0.04:Math.abs(p.x)>o.L/2-0.04))lat=false}
  return{inN,hitSolid,yTop,yMin,ins,D:ax==='x'?o.L:o.W,lat,entOk:entOk&&al>=0.9}}
function flCap(v,o){// yük merkezi: taşıyıcı yerelinde topuktan uzaklık
  _fa.copy(o.g.position);_fa.y+=o.H/2;_li.copy(v.g.userData.fl.cg.matrixWorld).invert();_fa.applyMatrix4(_li);const lc=Math.max(0.3,_fa.x-0.155);return{lc,cap:FLD.CAP*FLD.LC/Math.max(FLD.LC,lc)}}
function flNear(v,R){return LOADS.filter(o=>!o.car&&Math.hypot(o.x-v.x,o.z-v.z)<R+Math.max(o.L,o.W)/2)}
VTOOL.fl=(v,u,dt)=>{const U=v.g.userData.fl;if(!U)return;if(v.fh==null){v.fh=0;v.ft=0}
  const on=v.eng===2,rf=Math.max(0.35,v.rpm/v.maxR);let dh=on?u.ax*dt*0.5*rf*(v.car?Math.max(0.45,1-v.car.m/7000):1):0,dtl=on?(u.tl||0)*dt*0.12:0;
  v.msg=performance.now()-(v.fhit||0)<600?__L18s('Çatal yüke çarpıyor: yüksekliği ayarla'):'';
  // kaldırırken: cepteki yük alınır mı?
  if(!v.car&&dh>0){for(const o of flNear(v,3)){const r=flRel(v,o);if(!r.inN)continue;
      if(r.yTop>=o.K.p[1]-0.004&&r.yTop<=o.K.p[1]+0.075&&!r.hitSolid){
        if(!r.entOk||!r.lat){v.msg=__L18s('Çatallar cebe hizalı değil');dh=0;break}
        if(r.ins<r.D*0.45){v.msg=__L18s('Çatalı daha derine sok');dh=0;break}
        const C=flCap(v,o);if(o.m>C.cap){v.msg=__L18s('Aşırı yük')+' · '+(o.m/1000).toFixed(1)+' t > '+(C.cap/1000).toFixed(1)+' t';dh=0;break}
        v.car=o;o.car=true;o.fall=false;o.rel=new THREE.Matrix4().copy(U.cg.matrixWorld).invert().multiply(o.g.matrixWorld);sfx.hit&&sfx.hit(0.15,'truck');break}}}
  // indirirken: çatal bir yükün üstüne oturur
  if(!v.car&&dh<0){for(const o of flNear(v,3)){const r=flRel(v,o);if(r.inN&&!r.hitSolid&&r.yTop>o.H-0.06&&r.yTop<o.H+0.08&&r.yTop-0.045+dh<o.H){dh=Math.max(dh,0);break}if(r.inN&&r.yMin+dh<-0.02&&r.yTop<o.K.p[1]+0.05){dh=Math.max(dh,Math.min(0,-0.02-r.yMin));break}/* cepte: çatal yükün tabanından aşağı inmez */}}
  const h0=v.fh;v.fh=Math.max(FLD.HMIN,Math.min(FLD.HMAX,v.fh+dh));v.ft=Math.max(FLD.TMIN,Math.min(FLD.TMAX,v.ft+dtl));flPose(v);v.g.updateMatrixWorld(true);
  // kaldırma/indirme katı bir parçaya çarptıysa geri al
  if(!v.car&&Math.abs(v.fh-h0)>0){for(const o of flNear(v,3)){const r=flRel(v,o);if(r.hitSolid){v.fh=h0;flPose(v);v.g.updateMatrixWorld(true);break}}}
  // taşınan yük çatala bağlı; indirince değdiği yere bırakılır
  if(v.car){const o=v.car;_flm.multiplyMatrices(U.cg.matrixWorld,o.rel);_flm.decompose(_flv,_flq,_fls);_fle.setFromQuaternion(_flq,'YZX');
    o.x=_flv.x;o.y=_flv.y;o.z=_flv.z;o.yaw=_fle.y;o.rx=_fle.x;o.rz=_fle.z;o.g.position.copy(_flv);o.g.quaternion.copy(_flq);o.g.updateMatrixWorld(true);
    const S=ldSupport(o,o.x,o.z,o.yaw,o.y+0.05);if(o.y<=S.y+0.012&&v.fh<h0){o.car=false;o.rel=null;v.car=null;o.y=S.y;o.rx=S.rx;o.rz=S.rz;ldPoseG(o);sfx.hit&&sfx.hit(0.25,'truck')}
    else{const C=flCap(v,o);v.lc=C.lc;// yük yüksekte iken hız ve devrilme
      if(v.fh>0.6&&Math.abs(v.v)>1.6)v.v*=1-Math.min(0.5,dt*3)}}
  if(!v.car&&v.fh>0.6&&Math.abs(v.v)>2.6)v.v*=1-Math.min(0.5,dt*2);
  v.fres=0};
// arkadan dümen: ön dingil sabit noktadır, kuyruk savrulur; ~75° dümen açısı
{const _vs=vehStep;vehStep=function(v,u,dt){if(v.id!=='fl')return _vs(v,u,dt);v.steer=0;const st=u.st||0;const x0=v.x,z0=v.z,y0=v.yaw;
  const u2=Object.assign({},u,{st:0});_vs(v,u2,dt);
  const va=Math.abs(v.v),tgt=-st*1.3*(1-0.55*Math.min(1,va/5));v.rs=(v.rs||0)+Math.max(-1.8*dt,Math.min(1.8*dt,tgt-(v.rs||0)));
  const L=v.xf-v.xr,dy=-v.v*Math.tan(v.rs)/L*dt;
  if(Math.abs(dy)>1e-7){const fx=v.x+Math.cos(v.yaw)*v.xf,fz=v.z-Math.sin(v.yaw)*v.xf,ny=v.yaw+dy,nx=fx-Math.cos(ny)*v.xf,nz=fz+Math.sin(ny)*v.xf;
    if(Math.abs(nx)<HALF-3.5&&Math.abs(nz)<HALF-3.5&&!vehHit(v,nx,nz,ny)){v.x=nx;v.z=nz;v.yaw=ny}else{v.v=0}}
  v.steer=v.rs;v.moving=v.moving||Math.abs(dy)>1e-5}}
// çarpışma: makine gövdeleri yüklere; forkliftin çatalı ve taşıdığı yük
function ldHit(v,nx,nz,ny){if(!LOADS.length)return false;for(const o of LOADS){if(o.car)continue;if(ldHit1(v,nx,nz,ny,o)&&!ldHit1(v,v.x,v.z,v.yaw,o))return true}
  return ldHitCar(v,nx,nz,ny)}
// tek yüke çarpma (zaten içine girmişse kurtulmasına izin verilir)
function ldHit1(v,nx,nz,ny,o){const c=Math.cos(ny),s=Math.sin(ny),r=v.W;
  {const R=Math.hypot(o.L,o.W)/2+r+Math.max(Math.abs(v.L0),v.L1);if(Math.hypot(o.x-nx,o.z-nz)<=R){
    const oc=Math.cos(o.yaw),os=Math.sin(o.yaw);
    // forkliftte gövde noktaları direğin gerisinde kalır (çatal tam girince yük direğe dayanır); direk ayrıca ince noktalarla
    const pts=v.id==='fl'?[[-1.6,0,0.6],[-0.9,0,0.6],[-0.2,0,0.6],[0.45,0,0.55],[1.06,0.46,0.06],[1.06,-0.46,0.06],[1.06,0,0.06]]:null;
    const n=pts?pts.length:Math.floor((v.L1-v.L0-r*1.2)/Math.max(0.5,(v.L1-v.L0-r)/5))+1;
    for(let i=0;i<n;i++){const a=pts?pts[i][0]:v.L0+r*0.6+i*Math.max(0.5,(v.L1-v.L0-r)/5),b=pts?pts[i][1]:0,rr=pts?pts[i][2]:r*0.85;
      const px=nx+c*a+s*b,pz=nz-s*a+c*b,dx=px-o.x,dz=pz-o.z,la=oc*dx-os*dz,lb=os*dx+oc*dz;
      if(Math.abs(la)<o.L/2+rr&&Math.abs(lb)<o.W/2+rr&&o.y<T.sample(px,pz)+2.4)return true}}}
  if(v.id==='fl'&&v.g.userData.fl){const dyaw=ny-v.yaw,cc=Math.cos(dyaw),ss=Math.sin(dyaw);
    const mv=p=>{const dx=p.x-v.x,dz=p.z-v.z;p.x=nx+cc*dx+ss*dz;p.z=nz-ss*dx+cc*dz;return p};
    if(Math.hypot(o.x-nx,o.z-nz)<Math.hypot(o.L,o.W)/2+3){_li.copy(o.g.matrixWorld).invert();
      for(let i=0;i<FPTS.length;i++){flForkW(v,i,_fa);mv(_fa);_fa.applyMatrix4(_li);if(Math.abs(_fa.x)>=o.L/2||Math.abs(_fa.z)>=o.W/2)continue;const yt=_fa.y,yb=yt-0.045;
        const inPocket=yb>=-0.08&&yt<=o.K.p[1]+0.03;if(!inPocket&&yb<o.H&&yt>0){v.fhit=performance.now();return true}}}}
  return false}
function ldHitCar(v,nx,nz,ny){if(v.id==='fl'&&v.car){const dyaw=ny-v.yaw,cc=Math.cos(dyaw),ss=Math.sin(dyaw),mv=p=>{const dx=p.x-v.x,dz=p.z-v.z;p.x=nx+cc*dx+ss*dz;p.z=nz-ss*dx+cc*dz;return p};{const o=v.car,oc=Math.cos(o.yaw+dyaw),os=Math.sin(o.yaw+dyaw);_fa.set(o.x,0,o.z);mv(_fa);
      for(const b of LOADS){if(b===o||b.car)continue;if(b.y+b.H<o.y+0.02||b.y>o.y+o.H)continue;if(ldOv(o,_fa.x,_fa.z,o.yaw+dyaw,o.L,o.W,b))return true}}}
  return false}
{const _vh=vehHit;vehHit=function(v,nx,nz,ny){return _vh(v,nx,nz,ny)||ldHit(v,nx,nz,ny)}}
// iş yeri seçiminde yüklerin üstüne bölge açılmasın
{const _so=siteOk;siteOk=function(x,z,ha,hb,depth){if(!_so(x,z,ha,hb,depth))return false;const R=Math.hypot(ha,hb);return!LOADS.some(o=>!o.car&&Math.hypot(o.x-x,o.z-z)<R+Math.max(o.L,o.W)/2+1)}}
// yükleri forkliftin yakınındaki düz bir alana diz (ilk seferde)
function ldSpawn(){if(LDSPAWN||!ACT.fl||!VEH.fl)return;LDSPAWN=true;const v=VEH.fl;
  let Z=siteFind(v.x,v.z,v.yaw,7,4.5,0.3,9,30,false);if(!Z)Z=zoneMake(v.x+Math.cos(v.yaw)*12,v.z-Math.sin(v.yaw)*12,v.yaw,7,4.5);
  const list=[['cement',-5.2,-2.3,0],['brick',-3.0,-2.3,0],['drums',-0.6,-2.3,0],['ibc',1.9,-2.3,0],['pstack',4.4,-2.3,0],['crate',-4.4,2.2,0],['gen',-1.0,2.2,0],['block',2.0,2.2,Math.PI/2],['pipes',5.0,2.3,Math.PI/2]];
  for(const[t,a,b,dy]of list){const[x,z]=zoneW(Z,a,b);ldMake(t,x,z,Z.yaw+dy)}LDZ=Z}
let LDZ=null;
// arayüz
{const _vl=vehLab;vehLab=function(v){if(v.id!=='fl')return _vl(v);const o=v.car;
  return[__L18s('Çatal'),v.msg||((v.fh||0).toFixed(2)+' m · '+(o?(o.m/1000).toFixed(2)+' t':__L18s('boş'))),(v.fh||0)/FLD.HMAX,(o?__L18s(o.K.n)+' · ':'')+__L18s('eğim')+' '+Math.round((v.ft||0)*57.3)+'° · '+
    __L18s('R/↑ kaldır, F/↓ indir · ←/→ (Q/E) direk eğimi · çatalı palet boşluğuna sok, kaldır, götür, indir')]}}
{const _vt=vehTouch;vehTouch=function(t,L,Rl){_vt(t,L,Rl);if(MACH==='fl')Rl.textContent=__L18s('Çatal ↕ · eğim ↔')}}
{const _vh=vehHelp;vehHelp=function(m){return m==='fl'?__L18s('Forklift: çatalları palet boşluğuna hizala, yavaşça sür, kaldır (R/↑), götür, indir (F/↓). Kuyruk döner: dar yerde dikkat. Kapasite 3.5 t (50 cm yük merkezinde).'):_vh(m)}}
// döngü: yükler düşer, zemine uyar; forklift ilk seçildiğinde yükler dizilir
{const _vsa=vehStepAll;vehStepAll=function(dt){_vsa(dt);if(started){if(!LDSPAWN&&ACT.fl)ldSpawn();if(LOADS.length)ldStep(dt)}}}
// iş: depo düzenleme (yükleri işaretli alana taşı)
JOBK.store={m:['fl'],t:'Depo düzenleme',d:'Yükleri işaretli alana taşı ve düzgünce bırak.',make(r,R){const n=2+Math.min(2,Math.floor(R()*2+r*0.3));return{n,ha:3.2,hb:2.6,xp:40+n*25,cash:250+n*150,par:80+n*60,sub:n+' '+__L18s('yük')}}};
function ldInZone(Z){let n=0;for(const o of LOADS){if(o.car)continue;const dx=o.x-Z.cx,dz=o.z-Z.cz,c=Math.cos(Z.yaw),s=Math.sin(Z.yaw),a=c*dx-s*dz,b=s*dx+c*dz;if(Math.abs(a)<Z.ha&&Math.abs(b)<Z.hb)n++}return n}
STEPK.ldzone=st=>{const n=ldInZone(st.Z)-st.n0;return{p:Math.min(1,Math.max(0,n)/st.n),done:n>=st.n,info:Math.max(0,n)+' / '+st.n+' '+__L18s('yük')}};
{const _ja=jobAccept;jobAccept=function(o){if(o.kind!=='store')return _ja(o);const m=o.mach;if(MACH!==m)setMach(m);if(MACH!==m){toast(__L18s('Bu makine sahada değil'));return}
  ldSpawn();const M0=MOBJ()[m],p=o.p,Z=siteFind(M0.x,M0.z,M0.yaw,p.ha,p.hb,0.3,10,26,false);if(!Z){toast(__L18s('Yakında uygun yer bulunamadı; makineyi açık bir alana sür ve tekrar dene.'));return}
  jobBegin({title:o.title,steps:[{k:'ldzone',Z,n:p.n,prep:st=>{st.n0=ldInZone(Z)},txt:o.title+' · '+o.sub,hint:__L18s('Çatalı palet boşluğuna sok, R ile kaldır, sarı çerçeveye götür, F ile indir.'),hm:__L18s('Sol çubukla yaklaş, çatal palet boşluğuna girsin. Sağ çubuğu yukarı it: kaldır. Çerçeveye götür, aşağı çek: bırak.')}],xp:o.xp,cash:o.cash,par:o.par,daily:o.daily,mach:m})}}
// eğitim dersi
TUTL.push({id:'fl',m:'fl',t:'Forklift temelleri',d:'Paleti alma, taşıma ve bırakma.',steps:()=>[
  Object.assign({k:'cond',fn:()=>VEH.fl.eng===2,txt:__L18s('Motoru çalıştır')},H_ENG),
  {k:'cond',prep(){ldSpawn()},fn:()=>!!VEH.fl.car,txt:__L18s('Bir paleti kaldır'),hint:__L18s('Çatalı yere indir (F), paletin boşluğuna doğru düz sür, tam girince R ile kaldır.'),hm:__L18s('Sağ çubuğu aşağı çek: çatal iner. Sol çubukla palete düz gir, sağ çubuğu yukarı it: kaldır.'),hl:'stR',dir:[0,-1]},
  {k:'ldzone',prep(st){st.Z=tutAhead(8,1.8,1.6,0.3);st.n0=ldInZone(st.Z)},n:1,txt:__L18s('Yükü çerçeveye bırak'),hint:__L18s('Yükü alçakta taşı, çerçeveye gir, F ile indir, sonra geri çık.'),hm:__L18s('Yükü alçakta taşı. Çerçeveye gelince sağ çubuğu aşağı çek: yük bırakılır. Sonra geri çık.'),hl:'stR',dir:[0,1]}]});
