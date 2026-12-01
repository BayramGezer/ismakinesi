/* ---------- Tesisler: yıkama tesisi (trommel), kırıcılar, konveyörler, aglomeratör, stacker, liç sahası, ADR ---------- */
var PH;
function plantArea(){return{x0:12,x1:76,z0:-106,z1:-76,px0:80,px1:110,pz0:-112,pz1:-74}}
function flatPlant(){const P=plantArea(),H=T.sample(44,-91)*0.2;PH=H;
  for(let j=1;j<N-1;j++){const z=-HALF+j*DX;if(z>P.z1+8)continue;for(let i=1;i<N-1;i++){const x=-HALF+i*DX;if(x<P.x0-8)continue;const k=j*N+i;
    const d1=Math.hypot(Math.max(0,P.x0-x,x-P.x1),Math.max(0,P.z0-z,z-P.z1)),d2=Math.hypot(Math.max(0,P.px0-x,x-P.px1),Math.max(0,P.pz0-z,z-P.pz1)),d=Math.min(d1,d2);if(d>8)continue;
    const t=sstep(0,8,d);T.h[k]=T.h0[k]=H+(T.h[k]-H)*t;if(d<0.3)T.w[k]=0.3}}}
const PL={built:{},feed:{t:0,g:0},pad:{t:0,rem:0},pond:0,parcels:[],stock:{},slot:-1,sl:{v:0,mf:0},rev:0};
const PARTS=[
  {id:'sluice',name:'Yıkama tesisi (trommel)',d:'Nehir kıyısına kurulur. Kepçeyle çakıl dök, altını ayırır.',p:1200},
  {id:'pump',name:'Dalgıç pompa',d:'Bulunduğun yerdeki çukurdan suyu çeker.',p:1500},
  {id:'cr1',name:'Birincil kırıcı + bunker',d:'Kamyonla cevher dök. Kurulmadan önce burası cevher alım noktası (%45 değer).',p:9000},
  {id:'cv1',name:'Konveyör 1',d:'Birincil kırıcıdan ikincil kırıcıya.',p:1500,req:'cr1'},
  {id:'cr2',name:'İkincil (konik) kırıcı',d:'Cevheri ince boyuta kırar.',p:6000,req:'cv1'},
  {id:'cv2',name:'Konveyör 2',d:'İkincil kırıcıdan aglomeratöre.',p:1500,req:'cr2'},
  {id:'ag',name:'Aglomeratör',d:'Çimento ile topaklar, liç için hazırlar.',p:5000,req:'cv2'},
  {id:'cv3',name:'Saha konveyörü + stacker',d:'Topaklanmış cevheri liç sahasına yığar.',p:3500,req:'ag'},
  {id:'pad',name:'Liç sahası (geomembran + damlama)',d:'Yığından altını çözer.',p:7000,req:'cv3'},
  {id:'adr',name:'ADR tesisi (karbon kolonları + döküm)',d:'Çözeltideki altını külçeye çevirir.',p:9000,req:'pad'}];
const SLOTS=[[-62],[-22],[18],[52]].map(([x])=>({x,z:RIVC(x)-9}));
const PG={};const _pg=(id)=>{const g=new THREE.Group();g.visible=false;scene.add(g);PG[id]=g;return g};
function conveyor(par,A,B,w=0.9){const g=new THREE.Group();par.add(g);const d=new V3().subVectors(B,A),L=d.length(),yaw=Math.atan2(-d.z,d.x),pit=Math.atan2(d.y,Math.hypot(d.x,d.z));
  g.position.copy(A);g.rotation.order='YZX';g.rotation.set(0,yaw,pit);const CF=M('#8a9097');
  for(const s of[-1,1])box(L,0.18,0.08,CF,g,L/2,0,s*(w/2+0.1));box(L,0.05,w,M('#1e1f22'),g,L/2,0.1,0);
  for(let x=0.6;x<L;x+=1.4){cyl(0.06,w,STEEL,g,x,0.05,0,'z',8).noOutline=true}cyl(0.25,w+0.1,DARK,g,0.15,0.05,0,'z',12);cyl(0.25,w+0.1,DARK,g,L-0.15,0.05,0,'z',12);
  for(let x=2;x<L-1;x+=4){const yy=A.y+(B.y-A.y)*x/L,gy=T.sample(A.x+(B.x-A.x)*x/L,A.z+(B.z-A.z)*x/L);const hh=Math.max(0.2,yy-gy);for(const s of[-1,1]){const l=box(0.1,hh,0.1,CF,g,x,-hh/2,s*(w/2+0.05));l.rotation.z=-pit}}
  box(L,0.03,0.5,M('#f2b31a'),g,L/2,0.32,w/2+0.3).noOutline=true;return{A:A.clone(),B:B.clone(),L}}
let PLB=null;
function buildPlantModels(){const y0=PH,P=(x,y,z)=>new V3(x,y0+y,z),C=M('#bdbab2'),ST=M('#8a9097'),BL_=M('#3a6ea5'),GRN=M('#5f8f4a');
  // yıkama tesisi (slot belirlenince taşınır)
  {const g=_pg('sluice');box(3.2,0.3,2.4,ST,g,0,0.15,0);const hp=new THREE.Mesh(new THREE.CylinderGeometry(1.7,0.6,1.5,4,1,true),M('#c9a227'));hp.rotation.y=Math.PI/4;hp.position.set(-0.6,2.3,0);g.add(hp);
    for(const x of[-1.4,0.2])for(const z of[-1,1])box(0.12,2.2,0.12,ST,g,x,1.1,z);const dr=new THREE.Group();dr.position.set(1.6,1.4,0);dr.rotation.z=-0.12;g.add(dr);cyl(0.7,3.2,M('#7a8088'),dr,1.4,0,0,'x',14);for(let i=0;i<5;i++)cyl(0.73,0.08,DARK,dr,0.1+i*0.65,0,0,'x',14);
    g.userData.drum=dr;const sl=box(4,0.12,0.9,M('#d0d4d8'),g,4.6,0.7,0);sl.rotation.z=-0.18;for(let i=0;i<7;i++){const r=box(0.05,0.08,0.86,DARK,g,3.0+i*0.5,0.95-i*0.09,0);r.noOutline=true}
    cyl(0.1,6,DARK,g,1,0.3,2.5,'x',8);box(0.8,0.6,0.6,M('#e0591f'),g,-1.5,0.5,1.8);outline(g)}
  // birincil kırıcı + bunker
  {const g=_pg('cr1');box(7,1.4,7,C,g,25,0.7+y0,-92.5);const hp=new THREE.Mesh(new THREE.CylinderGeometry(3.4,1.1,2.6,4,1,true),M('#c9a227'));hp.material.side=THREE.DoubleSide;hp.rotation.y=Math.PI/4;hp.position.set(25,y0+2.6,-91);g.add(hp);
    box(2.4,2.0,2.2,M('#3a6ea5'),g,25,y0+1.0,-95.2);for(const z of[-96.4,-94])cyl(0.9,0.25,DARK,g,25,y0+1.4,z,'z',16);box(1.2,0.9,1.0,GRN,g,27,y0+0.9,-96.6);
    for(const s of[-1,1])box(0.15,1.0,7,M('#f2b31a'),g,25+s*3.6,y0+1.9,-92.5);outline(g)}
  PLB={c1:conveyor(_pg('cv1'),P(26.5,1.1,-95.3),P(40,5.4,-95.3)),c2:conveyor(_pg('cv2'),P(44.5,1.2,-95.3),P(53.5,4.7,-95.3)),c3:conveyor(_pg('cv3'),P(63,1.3,-95.3),P(79,6.6,-95.3))};outline(PG.cv1);outline(PG.cv2);outline(PG.cv3);
  {const g=_pg('cr2');for(const x of[-1.5,1.5])for(const z of[-1.5,1.5])box(0.25,4.2,0.25,ST,g,42+x,y0+2.1,-95.3+z);box(3.6,0.25,3.6,ST,g,42,y0+4.3,-95.3);cyl(1.2,1.6,M('#3a6ea5'),g,42,y0+5.2,-95.3,null,16);
    {const c=new THREE.Mesh(new THREE.ConeGeometry(1.25,1.0,16),M('#2f5a8a'));c.position.set(42,y0+6.5,-95.3);g.add(c)}cyl(0.5,1.8,DARK,g,42,y0+3.2,-95.3,null,12);box(1.0,0.8,1.2,GRN,g,43.6,y0+4.8,-94);outline(g)}
  {const g=_pg('ag');const dr=new THREE.Group();dr.position.set(58,y0+3.2,-95.3);dr.rotation.z=-0.07;g.add(dr);cyl(1.4,8.5,M('#c96a1f'),dr,0,0,0,'x',20);for(const x of[-3,0,3])cyl(1.5,0.25,DARK,dr,x,0,0,'x',20);g.userData.drum=dr;
    for(const x of[-2.5,2.5])box(0.6,2.0,3.2,C,g,58+x,y0+1.0,-95.3);cyl(1.3,7,M('#d9d6cf'),g,57,y0+8.2,-99.5,null,16);{const c=new THREE.Mesh(new THREE.ConeGeometry(1.3,1.6,16),M('#d9d6cf'));c.rotation.x=Math.PI;c.position.set(57,y0+3.9,-99.5);g.add(c)}
    for(const x of[-1,1])for(const z of[-1,1])box(0.15,4.5,0.15,ST,g,57+x,y0+2.2,-99.5+z);outline(g)}
  {const g=_pg('pad');for(let z=-108;z<=-78;z+=4){const l=box(28,0.04,0.04,M('#111'),g,95,y0+0.08,z);l.noOutline=true}
    box(9,0.5,7,M('#2b8ad6'),g,71,y0-0.6,-109);for(const s of[-1,1])box(9.4,0.6,0.3,M('#2c2d30'),g,71,y0-0.1,-109+s*3.6);cyl(0.15,26,M('#2c2d30'),g,80,y0+0.3,-93,'z',8);outline(g)}
  {const g=_pg('adr');rbox(10,5,7,0.2,M('#d9d6cf'),g,64,y0+2.5,-82);box(10.4,0.3,7.4,M('#8a2f2a'),g,64,y0+5.1,-82);for(let i=0;i<4;i++)cyl(0.9,6,M('#5d87a6'),g,57+i*2.2,y0+3,-87.5,null,14);
    cyl(1.6,3,M('#9aa0a6'),g,70,y0+1.5,-88,null,16);cyl(0.3,5,DARK,g,67,y0+7,-80,null,10);box(2.2,2.4,0.1,M('#ffd21a',0,0,{emissive:lin('#a07000'),emissiveIntensity:0.3}),g,64,y0+2.6,-78.45);outline(g)}
  {const g=_pg('pump');box(0.8,1.2,0.8,M('#e0591f'),g,0,0.6,0);cyl(0.1,3,DARK,g,1.2,0.2,0,'x',8);outline(g)}
  // stacker
  {const g=PG.cv3,st=new THREE.Group();st.position.set(80,y0,-95.3);g.add(st);box(1.2,1.4,1.2,ST,st,0,0.7,0);const bm=new THREE.Group();bm.position.set(0,6.6,0);st.add(bm);
    box(15,0.25,1.0,ST,bm,7.5,0,0);box(15,0.05,0.9,M('#1e1f22'),bm,7.5,0.15,0);for(let x=1;x<15;x+=1.8)cyl(0.06,0.9,STEEL,bm,x,0.1,0,'z',6);box(1.0,6.6,0.6,ST,bm,14,-3.3,0);for(const s of[-1,1])cyl(0.5,0.4,RUBBER,bm,14,-6.1,s*0.6,'z',12);
    st.userData.bm=bm;PL.stk=st;outline(st)}
  // cevher alım tabelası
  {const g=new THREE.Group();scene.add(g);box(0.15,3,0.15,DARK,g,19,y0+1.5,-86);const c=document.createElement('canvas');c.width=256;c.height=96;const x=c.getContext('2d');x.fillStyle='#1d1d20';x.fillRect(0,0,256,96);x.fillStyle='#f2b31a';x.font='700 30px Barlow,sans-serif';x.textAlign='center';x.fillText('CEVHER ALIM',128,42);x.font='500 20px Barlow,sans-serif';x.fillStyle='#fff';x.fillText('bunkere dök',128,76);
    const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.0),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));m.position.set(19,y0+3.2,-86);m.rotation.y=Math.PI/2;g.add(m);PL.sign=g}}
function placeSluice(){const s=SLOTS[PL.slot];if(!s)return;const g=PG.sluice,y=T.sample(s.x,s.z);g.position.set(s.x,y,s.z);g.rotation.y=-Math.PI/2;g.visible=true;g.updateMatrixWorld(true)}
function buildPart(id,anim){PL.built[id]=true;const g=PG[id];if(id==='sluice'){placeSluice()}else if(id==='pump'){const m=curM();let bx=m.x,bz=m.z,bd=-1;for(let r=0;r<=14;r+=2)for(let a=0;a<6.28;a+=0.6){const x=m.x+Math.cos(a)*r,z=m.z+Math.sin(a)*r,d=waterD(x,z);if(d>bd){bd=d;bx=x;bz=z}}
    PUMPS.push({x:bx,z:bz});g.position.set(bx,T.sample(bx,bz),bz);g.visible=true;if(bd<0.05)toast('Pompa kuruldu (yakında su yok; çukur dolunca çeker)')}
  else if(g){g.visible=true}
  if(anim&&g){g.scale.y=0.05;PL.grow=PL.grow||[];PL.grow.push(g);const p=new V3();g.getWorldPosition(p);for(let i=0;i<8;i++)dust((id==='sluice'||id==='pump'?p.x:PLX(id))+(Math.random()-.5)*6,(PH||0)+1,(id==='sluice'||id==='pump'?p.z:-93)+(Math.random()-.5)*6,1)}
  if(id==='pad'){padMark(true)}if(id==='cr1')PL.sign.visible=false}
const PLX=id=>({cr1:25,cv1:33,cr2:42,cv2:49,ag:58,cv3:72,pad:95,adr:64})[id]||40;
const PADK=new Uint8Array(N*N);
function padMark(on){const P=plantArea();for(let j=0;j<N;j++){const z=-HALF+j*DX;if(z<P.pz0||z>P.pz1)continue;for(let i=0;i<N;i++){const x=-HALF+i*DX;if(x<P.px0||x>P.px1)continue;PADK[j*N+i]=on?1:0}}
  const j0=Math.round((P.pz0+HALF)/DX),j1=Math.round((P.pz1+HALF)/DX);T.touchRows(j0,j1)}
// alım bölgeleri: içine düşen topak ve yığılan toprak tesise girer
const INT=[{id:'hop',x:25,z:-91,r:3.0,top:5.5,on:()=>true},{id:'sl',r:1.9,top:4.2,on:()=>PL.built.sluice}];
function intakes(dt){const sl=SLOTS[PL.slot];if(sl){INT[1].x=sl.x;INT[1].z=sl.z-0.6}
  for(const I of INT){if(!I.on()||I.x===undefined)continue;const base=I.id==='hop'?PH:T.sample(I.x,I.z),rr=I.r*I.r;let v=0,m=0;
    for(let i=0;i<DM.max;i++){if(!DM.a[i])continue;const dx=DM.x[i]-I.x,dz=DM.z[i]-I.z;if(dx*dx+dz*dz>rr||DM.y[i]>base+I.top)continue;v+=DM.v[i];m+=DM.v[i]*DM.mf[i];killChunk(i)}
    if(frameN%10===0){const i0=Math.round((I.x-I.r+HALF)/DX),i1=Math.round((I.x+I.r+HALF)/DX),j0=Math.round((I.z-I.r+HALF)/DX),j1=Math.round((I.z+I.r+HALF)/DX);
      for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*N+i,x=-HALF+i*DX,z=-HALF+j*DX;if((x-I.x)**2+(z-I.z)**2>rr)continue;const ex_=T.h[k]-(I.id==='hop'?PH:T.h0[k])-0.05;if(ex_>0.02&&T.c[k]<0.5){const dv=ex_*DX*DX;v+=dv;m+=dv*T.m[k];T.h[k]-=ex_;T.touch(k)}}}
    if(v>0)feed(I.id,v,m/v)}}
function feed(id,v,mf){ledAdd('tesis girişi',-v*rhoL(mf));const t=v*1.8,g=t*oreG(mf);
  if(id==='sl'){PL.sl.v+=v;PL.sl.mf+=(mf-PL.sl.mf)*Math.min(1,v/Math.max(PL.sl.v,1e-6));PL.sl.g=(PL.sl.g||0)+g;return}
  if(!PL.built.cr1){const val=g*ECO.price*0.45;earn(val);ECO.buyT+=t;ECO.oreT+=t;if(val>1)toast('Cevher alım: '+t.toFixed(1)+' t · '+(t>0?(g/t).toFixed(2):0)+' g/t · +'+fmt$(val),'buy');return}
  PL.feed.t+=t;PL.feed.g+=g;ECO.oreT+=t}
const PATH=()=>{const P=[],B=PL.built,y0=PH;P.push({k:'cr1',p:new V3(25,y0+1.0,-95.3)});if(!B.cv1)return P;P.push({k:'cv1',belt:PLB.c1});if(!B.cr2)return P;P.push({k:'cr2',p:new V3(42,y0+1.5,-95.3)});if(!B.cv2)return P;P.push({k:'cv2',belt:PLB.c2});
  if(!B.ag)return P;P.push({k:'ag',p:new V3(62,y0+2.2,-95.3)});if(!B.cv3)return P;P.push({k:'cv3',belt:PLB.c3});P.push({k:'stk'});return P};
const pIM=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.28,0),TOON('#8a7a4a'),260);pIM.count=0;pIM.frustumCulled=false;scene.add(pIM);
let CRT=0;
function plantStep(dt){if(PH===undefined)return;const B=PL.built;
  for(const id of['sluice','ag'])if(B[id]&&PG[id]){const d=PG[id].userData.drum;if(d&&(id==='ag'?PL.parcels.length:PL.sl.v>0.01))d.rotation.x+=dt*1.5}
  if(B.sluice&&PL.sl.v>0.005){const dv=Math.min(PL.sl.v,0.9*dt),fr=dv/PL.sl.v,g=(PL.sl.g||0)*fr*0.78;PL.sl.v-=dv;PL.sl.g=(PL.sl.g||0)*(1-fr);ECO.gold+=g;ECO.prod+=g;ECO.sluiceG+=g;
    const s=SLOTS[PL.slot];T.deposit(s.x+0.3,s.z+6.2+Math.random(),dv*0.95,1);if(Math.random()<0.3)splash(s.x,T.sample(s.x,s.z)+1,s.z+4.5,0.6)}
  // birincil kırıcı: bunkerden 3 t/s
  if(B.cr1&&PL.feed.t>0.05){const path=PATH();CRT+=dt;if(CRT>0.2){CRT=0;const t=Math.min(PL.feed.t,0.6),g=PL.feed.g*t/PL.feed.t;PL.feed.t-=t;PL.feed.g-=g;PL.parcels.push({i:1,s:0,t,g});if(Math.random()<0.3)dust(25,PH+3,-93,0.6);SND.crush()}}
  const path=PATH(),keep=[];
  for(const p of PL.parcels){let st=path[p.i];if(!st){stockpile(path[path.length-1],p);continue}
    if(st.belt){p.s+=2.4*dt;if(p.s>=st.belt.L){p.i++;p.s=0;st=path[p.i];if(!st){stockpile(path[path.length-1],p);continue}}}
    if(!st.belt){if(st.k==='stk'){stack(p);continue}p.i++;p.s=0;if(!path[p.i]){stockpile(st,p);continue}}
    keep.push(p)}
  PL.parcels=keep;
  // liç: yığındaki altının %80'i zamanla çözeltiye geçer, ADR külçeye çevirir
  if(B.pad&&PL.pad.rem>1e-4){const d=PL.pad.rem*0.01*dt;PL.pad.rem-=d;PL.pond+=d}
  if(B.adr&&PL.pond>1e-4){const d=Math.min(PL.pond,PL.pond*0.05*dt+0.01*dt);PL.pond-=d;ECO.gold+=d;ECO.prod+=d;ECO.padG+=d}
  // çizim
  let n=0;const o=_bo;for(const p of PL.parcels){if(n>=260)break;const st=path[p.i];if(!st||!st.belt)continue;const f=p.s/st.belt.L;o.position.lerpVectors(st.belt.A,st.belt.B,f);o.position.y+=0.35;o.rotation.set(p.s,p.s*0.7,0);o.scale.setScalar(0.8+p.t*0.6);o.updateMatrix();pIM.setMatrixAt(n++,o.matrix)}
  pIM.count=n;pIM.instanceMatrix.needsUpdate=true;
  if(PL.grow&&PL.grow.length){for(const g of PL.grow)g.scale.y=Math.min(1,g.scale.y+dt*0.6);PL.grow=PL.grow.filter(g=>g.scale.y<1)}}
function stockpile(st,p){let x,z;if(st.belt){x=st.belt.B.x+1.2;z=st.belt.B.z}else if(st.k==='cr1'){x=27.5;z=-97.5}else if(st.p){x=st.p.x+2;z=st.p.z-1.5}else{x=80;z=-93}
  T.deposit(x+(Math.random()-.5)*1.5,z+(Math.random()-.5)*1.5,p.t/1.8,ORE(p.t>0?p.g/p.t:0));const i=Math.round((x+HALF)/DX),j=Math.round((z+HALF)/DX);PDB.i0=Math.min(PDB.i0,i-8);PDB.i1=Math.max(PDB.i1,i+8);PDB.j0=Math.min(PDB.j0,j-8);PDB.j1=Math.max(PDB.j1,j+8)}
let STK={a:0.2,da:0.12,r:14};
function stack(p){const st=PL.stk,bm=st.userData.bm;STK.a+=STK.da*0.05;if(STK.a>0.9||STK.a<-0.9)STK.da=-STK.da;bm.rotation.y=-STK.a;
  const x=80+Math.cos(STK.a)*14,z=-95.3+Math.sin(STK.a)*14;if(T.sample(x,z)>PH+5.8)STK.a+=STK.da*0.4;
  T.deposit(x+(Math.random()-.5),z+(Math.random()-.5),p.t/1.8*1.1,PL.built.pad?2.0:ORE(p.t>0?p.g/p.t:0));const i=Math.round((x+HALF)/DX),j=Math.round((z+HALF)/DX);PDB.i0=Math.min(PDB.i0,i-8);PDB.i1=Math.max(PDB.i1,i+8);PDB.j0=Math.min(PDB.j0,j-8);PDB.j1=Math.max(PDB.j1,j+8);
  if(PL.built.pad){PL.pad.t+=p.t;PL.pad.rem+=p.g*0.82}}

