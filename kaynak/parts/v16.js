/* ==================== v0.16: kariyer modu, cevher, sondaj, şarj, tesis, asfalt, su ==================== */
let MODE='free';const CAREER=()=>MODE==='career';
const ECO={money:300,gold:0,price:85,sold:0,prod:0,pans:0,sluiceG:0,assays:0,best:0,blasts:0,holesBl:0,oreT:0,buyT:0,paved:0,fuel:0,tasks:{},t:0};
const fmt$=v=>'$'+Math.round(v).toLocaleString('tr-TR');
const fmtG=g=>g<1000?g.toFixed(g<10?2:1)+' g':(g/1000).toFixed(2)+' kg';
function pay(c,what){if(!CAREER()||c<=0)return true;if(ECO.money<c){toast('Yetersiz para: '+fmt$(c)+' gerekiyor'+(what?' · '+what:''),'nomoney');return false}ECO.money-=c;return true}
function earn(v){if(CAREER())ECO.money+=v}

/* ---------- Cevher alanı: nehir kıyısında plaser altın, doğudaki kaya platonun altında cevher kütleleri ---------- */
// malzeme kodu: altın içeren malzeme mf = 2.6 + 20·(g/t). Karışınca kod doğrusal karıştığından altın korunur (seyrelme gerçekçi)
const ORE=g=>2.6+20*g,oreG=mf=>Math.max(0,(mf-2.6)/20);
const RIVC=x=>RZ+Math.sin(x*0.07)*1.5;
var PLC=null,OREB=null;
function placerG(x,z){if(!PLC)return 0;const d=Math.abs(z-RIVC(x));if(d>14)return 0;let g=0;for(const[px,a,w]of PLC)g+=a*Math.exp(-(((x-px)/w)**2));return g*(1-d/14)*(0.55+0.45*Math.sin(x*0.9+z*0.4)**2)}
function oreAt(x,y,z){if(!OREB)return 0;let g=0;
  for(const[cx,cy,cz,rx,ry,rz,pk]of OREB){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q<1)g=Math.max(g,pk*(1-q*q))}
  if(y>-3.4&&y<0.8&&Math.abs(z-RZ)<17){const p=placerG(x,z);if(p>0)g=Math.max(g,p*(0.45+0.55*sstep(0.8,-2.6,y)))}
  return g}
PLC=[[-62,2.8,14],[-22,2.0,11],[18,3.6,9],[52,2.4,13],[88,3.2,11],[-96,2.2,9]];
OREB=[[72,-1,-38,14,8,10,4.2],[94,-2,-22,7,7,6,6.5],[57,-3,-50,9,6,7,2.6],[84,-8,-40,10,5,8,3.4]];

/* ---------- Yol yüzeyi: tekerlekli araçlar toprakta yavaş, asfaltta hızlı ---------- */
const AS=new Uint8Array(N*N);
const SURF={pave:{r:0.012,vf:1,n:'asfalt'},fresh:{r:0.02,vf:0.85,n:'taze asfalt'},loose:{r:0.09,vf:0.42,n:'gevşek toprak'},road:{r:0.04,vf:0.58,n:'toprak yol'},grass:{r:0.055,vf:0.48,n:'arazi'}};
function surf(x,z){const k=T.near(x,z);if(k<0)return SURF.grass;const hard=T.h[k]-T.b[k]<0.06;
  if((AS[k]===2&&hard)||(T.cc[k]>0&&hard))return SURF.pave;if(AS[k]===1&&hard)return SURF.fresh;if(T.c[k]<0.5)return SURF.loose;return T.w[k]>0.45?SURF.road:SURF.grass}

/* ---------- Su: kaba ızgarada sanal boru modeli; nehirden kanala/çukura akar, yeraltı suyu derin çukura sızar ---------- */
const WS={s:4};WS.n=Math.ceil(N/WS.s);WS.c=SIZE/(WS.n-1);
{const n=WS.n*WS.n;for(const k of['b','d','fL','fR','fU','fD'])WS[k]=new Float32Array(n);WS.src=new Uint8Array(n);WS.row=new Uint8Array(WS.n)}
const PUMPS=[];
function wsTerrain(){const n=WS.n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=-HALF+i*WS.c,z=-HALF+j*WS.c,q=j*n+i;WS.b[q]=T.sample(x,z)}}
function wsInit(){const n=WS.n;wsTerrain();WS.d.fill(0);for(const k of['fL','fR','fU','fD'])WS[k].fill(0);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=-HALF+i*WS.c,z=-HALF+j*WS.c,q=j*n+i;WS.src[q]=Math.abs(z-RIVC(x))<2.3?1:0;if(WS.src[q])WS.d[q]=Math.max(0,RIVL-WS.b[q])}WS.row.fill(1)}
function wsStep(dt){const n=WS.n,b=WS.b,d=WS.d,L=WS.fL,R=WS.fR,U=WS.fU,D=WS.fD,G=9.81/WS.c,rw=WS.row,nr=new Uint8Array(n);
  for(let j=0;j<n;j++){if(!rw[j]&&!(j>0&&rw[j-1])&&!(j<n-1&&rw[j+1]))continue;for(let i=0;i<n;i++){const q=j*n+i;if(d[q]<=1e-5&&!WS.src[q]){L[q]=R[q]=U[q]=D[q]=0;continue}
    const H=b[q]+d[q];L[q]=i>0?Math.max(0,L[q]*0.99+dt*G*(H-b[q-1]-d[q-1])):0;R[q]=i<n-1?Math.max(0,R[q]*0.99+dt*G*(H-b[q+1]-d[q+1])):0;
    U[q]=j>0?Math.max(0,U[q]*0.99+dt*G*(H-b[q-n]-d[q-n])):0;D[q]=j<n-1?Math.max(0,D[q]*0.99+dt*G*(H-b[q+n]-d[q+n])):0;
    const o=(L[q]+R[q]+U[q]+D[q])*dt;if(o>d[q]&&o>0){const K=d[q]/o;L[q]*=K;R[q]*=K;U[q]*=K;D[q]*=K}}}
  for(let j=0;j<n;j++){if(!rw[j]&&!(j>0&&rw[j-1])&&!(j<n-1&&rw[j+1]))continue;let wet=false;for(let i=0;i<n;i++){const q=j*n+i;
    let inn=0;if(i>0)inn+=R[q-1];if(i<n-1)inn+=L[q+1];if(j>0)inn+=D[q-n];if(j<n-1)inn+=U[q+n];
    let nd=d[q]+dt*(inn-L[q]-R[q]-U[q]-D[q]);
    if(WS.src[q])nd=Math.max(0,RIVL-b[q]);
    else{if(b[q]+nd<WL&&b[q]<WL)nd+=0.006*dt;else if(nd>0)nd=Math.max(0,nd-0.0012*dt)}
    d[q]=nd;if(nd>1e-4||WS.src[q])wet=true}nr[j]=wet?1:0}
  for(const p of PUMPS){const i0=Math.round((p.x+HALF)/WS.c),j0=Math.round((p.z+HALF)/WS.c);let got=0;for(let dj=-2;dj<=2;dj++)for(let di=-2;di<=2;di++){const i=i0+di,j=j0+dj;if(i<0||j<0||i>=n||j>=n)continue;const q=j*n+i;if(WS.src[q])continue;const r=Math.min(d[q],0.05*dt);d[q]-=r;got+=r}p.on=got>1e-5;nr[Math.max(0,Math.min(n-1,j0))]=1}
  WS.row=nr}
function waterD(x,z){const i=Math.round((x+HALF)/WS.c),j=Math.round((z+HALF)/WS.c);if(i<0||j<0||i>=WS.n||j>=WS.n)return 0;const q=j*WS.n+i,dd=WS.d[q];return dd>0.01?Math.max(0,WS.b[q]+dd-T.sample(x,z)):0}
const wMesh=(()=>{const n=WS.n,g=new THREE.PlaneGeometry(SIZE,SIZE,n-1,n-1);g.rotateX(-Math.PI/2);
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:lin('#2b8ad6'),roughness:0.12,metalness:0.1,transparent:true,opacity:0.86,emissive:lin('#0b3f6e'),emissiveIntensity:0.4}));m.receiveShadow=true;m.frustumCulled=false;scene.add(m);return m})();
function wsDraw(){const n=WS.n,p=wMesh.geometry.attributes.position,a=p.array;for(let q=0;q<n*n;q++){const dd=WS.d[q];a[q*3+1]=dd>0.025?WS.b[q]+dd:WS.b[q]-1.2}p.needsUpdate=true}
const SPL=[];for(let i=0;i<40;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dustTex,color:lin('#e8f4ff'),transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);SPL.push(s)}let splP=0;
function splash(x,y,z,a){const s=SPL[splP++%SPL.length];s.position.set(x+(Math.random()-.5),y,z+(Math.random()-.5));s.life=1;s.a=a;s.vy=1.5+Math.random();s.visible=true}
function drawSplash(dt){for(const s of SPL){if(!s.visible)continue;s.life-=dt*1.6;if(s.life<=0){s.visible=false;continue}s.position.y+=s.vy*dt;s.vy-=4*dt;s.scale.setScalar(0.5+(1-s.life)*1.6);s.material.opacity=s.life*0.6*s.a}}

/* ---------- Hafif araçlar: pikap, şarj aracı, asfalt finişeri, silindir, sondaj makinesi ---------- */
const VEH={};
function vehModel(id){const g=new THREE.Group();g.rotation.order='YZX';scene.add(g);const W=[],add=(x,z,r,w,mat,front)=>{const wg=new THREE.Group();wg.position.set(x,r,z);g.add(wg);const sp=new THREE.Group();wg.add(sp);cyl(r,w,RUBBER,sp,0,0,0,'z',18);cyl(r*0.55,w+0.02,mat||STEEL,sp,0,0,0,'z',12);W.push({g:wg,s:sp,front,r});return wg};
  const CP=M('#26282d');
  if(id==='pk'){const B=M('#f2f2ee'),BD=M('#c9c9c4');
    box(5.0,0.25,1.6,DARK,g,0,0.55,0);rbox(1.45,0.6,1.85,0.12,B,g,1.75,0.98,0);rbox(1.95,0.95,1.85,0.12,B,g,0.15,1.35,0);
    box(0.03,0.55,1.6,GLASS,g,1.13,1.55,0);box(1.6,0.45,0.02,GLASS,g,0.15,1.6,0.93);box(1.6,0.45,0.02,GLASS,g,0.15,1.6,-0.93);
    box(1.95,0.08,1.85,BD,g,-1.75,0.72,0);for(const s of[-1,1])box(1.95,0.5,0.06,B,g,-1.75,0.98,s*0.9);box(0.06,0.5,1.85,B,g,-2.72,0.98,0);
    box(0.25,0.25,1.95,DARK,g,2.55,0.6,0);box(0.2,0.2,1.95,DARK,g,-2.8,0.55,0);for(const s of[-1,1]){const l=box(0.05,0.12,0.3,GLAMP,g,2.5,1.0,s*0.62);l.noOutline=true}
    {const b=box(0.2,0.09,1.2,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),g,0.2,1.86,0);b.noOutline=true}
    cyl(0.012,2.6,M('#ff7a1a'),g,-2.6,2.1,-0.85,null,5);{const f=box(0.02,0.25,0.4,M('#ff3b1a'),g,-2.6,3.3,-0.65);f.noOutline=true}
    cyl(0.32,0.05,STEEL,g,-1.6,0.78,0.3,null,16);box(0.6,0.05,0.15,M('#7a4a2a'),g,-2.1,0.8,-0.4);
    for(const s of[-1,1]){add(1.6,s*0.82,0.38,0.28,null,true);add(-1.55,s*0.82,0.38,0.28,null,false)}}
  else if(id==='ch'){const R=M('#d8402c'),WH=M('#ecebe6');
    box(6.6,0.35,1.1,DARK,g,0,0.75,0);rbox(1.6,1.7,2.35,0.12,R,g,2.75,1.75,0);box(0.03,0.75,2.1,GLASS,g,3.56,2.05,0);
    for(const s of[-1,1])box(0.8,0.6,0.02,GLASS,g,2.85,2.05,s*1.18);
    {const t=cyl(0.85,3.3,WH,g,0.15,1.85,0,'x',20);cyl(0.9,0.1,DARK,g,1.8,1.85,0,'x',20);cyl(0.9,0.1,DARK,g,-1.5,1.85,0,'x',20)}
    box(1.6,0.9,2.2,R,g,-2.45,1.45,0);{const r=cyl(0.55,0.9,DARK,g,-2.6,2.35,0,'z',16);cyl(0.58,0.08,R,g,-2.6,2.35,0.48,'z',16);cyl(0.58,0.08,R,g,-2.6,2.35,-0.48,'z',16)}
    {const h=cyl(0.04,1.6,M('#111'),g,-3.25,1.6,0.3,null,6);h.rotation.z=0.4}
    {const pl=box(0.02,0.55,0.55,M('#ff8a1a'),g,-3.26,1.55,-0.5);pl.rotation.x=Math.PI/4;pl.noOutline=true}
    for(const s of[-1,1]){const p=box(0.02,0.5,0.5,M('#ff8a1a'),g,0.15,1.85,s*0.86);p.rotation.x=Math.PI/4;p.noOutline=true}
    for(const s of[-1,1]){const b=box(0.12,0.12,0.12,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),g,2.4,2.68,s*0.9);b.noOutline=true;const l=box(0.05,0.15,0.3,GLAMP,g,3.58,1.2,s*0.85);l.noOutline=true}
    box(0.3,0.3,2.4,DARK,g,3.6,0.85,0);cyl(0.07,1.2,DARK,g,2.05,2.4,1.0,null,8);
    for(const s of[-1,1]){add(2.4,s*1.0,0.55,0.4,null,true);add(-1.4,s*1.0,0.55,0.4,null,false);add(-2.4,s*1.0,0.55,0.4,null,false)}}
  else if(id==='pv'){const Y=GDY;
    for(const s of[-1,1]){box(3.0,0.55,0.4,DARK,g,0,0.3,s*1.15);for(let i=0;i<5;i++)cyl(0.2,0.42,WORN,g,-1.2+i*0.6,0.25,s*1.15,'z',10)}
    box(3.2,0.8,1.9,Y,g,0,1.0,0);rbox(1.6,0.8,1.8,0.1,Y,g,-0.4,1.75,0);
    for(const s of[-1,1]){const w=box(1.6,0.06,0.95,Y,g,2.15,1.25,s*0.98);w.rotation.x=s*0.55}box(1.6,0.6,0.06,Y,g,2.15,0.95,0);box(0.06,0.7,2.2,Y,g,2.95,1.1,0);
    box(0.4,0.35,3.8,DARK,g,-2.45,0.4,0);cyl(0.17,3.8,STEEL,g,-2.05,0.25,0,'z',10);
    const sc=new THREE.Group();sc.position.set(-2.9,0,0);g.add(sc);box(0.7,0.45,3.6,Y,sc,0,0.3,0);box(0.75,0.05,3.6,STEEL,sc,0,0.05,0);for(const s of[-1,1])box(0.75,0.6,0.06,Y,sc,0,0.4,s*1.82);box(0.1,0.25,3.4,DARK,sc,-0.38,0.55,0);
    box(0.8,0.06,1.2,STEEL,g,-1.4,1.55,0);for(const x of[-1.75,-0.55])for(const z of[-0.9,0.9])box(0.06,1.5,0.06,CP,g,x,2.3,z).noOutline=true;rbox(1.5,0.1,2.2,0.04,Y,g,-1.15,3.05,0).noOutline=true;
    box(0.4,0.6,0.4,DARK,g,-1.5,1.9,0.5);box(0.5,0.5,0.6,DARK,g,-1.5,1.85,-0.5);cyl(0.07,0.6,DARK,g,-0.3,2.35,0.6,null,8);
    {const b=box(0.12,0.12,0.12,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),g,-1.15,3.15,0);b.noOutline=true}
    g.userData.screed=sc}
  else if(id==='rl'){const Y=GDY;
    for(const x of[-1.7,1.7]){cyl(0.62,2.0,STEEL,g,x,0.62,0,'z',22);cyl(0.3,2.06,DARK,g,x,0.62,0,'z',12);box(1.5,0.12,2.25,Y,g,x,1.32,0);for(const s of[-1,1])box(1.5,0.8,0.08,Y,g,x,0.9,s*1.1)}
    box(1.6,0.9,1.4,Y,g,-0.2,1.5,0);box(0.6,0.5,0.6,DARK,g,0.6,1.3,0);box(0.7,0.08,1.0,STEEL,g,0.1,1.98,0);box(0.4,0.55,0.45,DARK,g,0.1,2.25,0);
    for(const x of[-0.4,0.7])for(const z of[-0.6,0.6])box(0.06,1.6,0.06,CP,g,x,2.75,z).noOutline=true;rbox(1.4,0.08,1.4,0.04,Y,g,0.15,3.57,0).noOutline=true;
    cyl(0.06,0.6,DARK,g,-0.7,2.2,0.5,null,8);{const b=box(0.12,0.12,0.12,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),g,0.15,3.67,0);b.noOutline=true}
    g.userData.drums=[]}
  else if(id==='dr'){const Y=GDY;
    for(const s of[-1,1]){ext([[-1.8,0.12],[1.75,0.12],[1.85,0.3],[1.6,0.62],[-1.6,0.62],[-1.85,0.3]],0.45,DARK,g,s*1.1,0.03);cyl(0.3,0.47,STEEL,g,-1.5,0.36,s*1.1,'z',12);cyl(0.3,0.47,STEEL,g,1.5,0.36,s*1.1,'z',14);for(let i=0;i<5;i++)box(0.62,0.07,0.5,WORN,g,-1.6+i*0.8,0.07,s*1.1).noOutline=true}
    rbox(3.5,0.9,2.2,0.1,Y,g,-0.35,1.15,0);rbox(1.6,1.2,1.8,0.1,Y,g,-1.25,2.1,0.1);for(let i=0;i<6;i++)box(1.2,0.03,0.02,DARK,g,-1.25,1.8+i*0.12,1.01);
    {const x0=0.2,x1=1.6,z0=-1.15,z1=-0.15,cx=(x0+x1)/2,cz=(z0+z1)/2;rbox(1.4,1.25,1.0,0.06,Y,g,cx,2.25,cz);box(0.03,0.75,0.85,GLASS,g,x1+0.01,2.35,cz);box(1.1,0.7,0.02,GLASS,g,cx,2.35,z0-0.01);box(1.1,0.7,0.02,GLASS,g,cx,2.35,z1+0.01);box(1.45,0.08,1.05,DARK,g,cx,2.92,cz)}
    cyl(0.07,0.7,DARK,g,-1.8,3.0,0.6,null,8);cyl(0.35,1.0,DARK,g,-0.5,2.0,0.7,null,12);
    const mg=new THREE.Group();mg.position.set(2.1,1.35,0.35);g.add(mg);
    box(0.36,10.0,0.42,Y,mg,0,3.6,0);box(0.1,9.8,0.12,DARK,mg,0.24,3.6,0);for(let i=0;i<9;i++)box(0.42,0.05,0.5,DARK,mg,0,-1.0+i*1.1,0);
    box(0.5,0.7,0.6,DARK,mg,0,-1.2,0);const head=new THREE.Group();mg.add(head);box(0.5,0.6,0.5,M('#2f3a46'),head,0.25,0,0);cyl(0.12,0.4,STEEL,head,0.25,-0.45,0,null,10);
    const rod=cyl(0.055,1,CHROME,mg,0.25,0,0,null,8);for(let i=0;i<4;i++)cyl(0.05,3.6,CHROME,g,-1.9+i*0.12,1.9,-0.9,'x',6);
    g.userData.mast=mg;g.userData.head=head;g.userData.rod=rod}
  else if(id==='hv'){g.userData.W=W;hvModel(g)}
  g.userData.W=W;return g}
function vDef(id,o){const g=vehModel(id),v=Object.assign({id,x:0,z:0,yaw:0,v:0,w:0,steer:0,eng:0,crank:0,rpm:0,pow:0,idle:true,lastIn:-1e9,moving:false,wr:0,ts:0,u:{thr:0,st:0,ax:0,act:0},g,fpush:0},o);
  v.body=[];for(const x of[v.L0,0,v.L1])for(const s of[-1,1])v.body.push([x,0.6,s*v.W]);v.body.push([v.L1,1.4,0],[v.L0,1.4,0]);
  outline(g);VEH[id]=v;return v}
vDef('pk',{name:'Pikap',x:-6,z:-9,yaw:0,M:2300,P:110e3,vmax:22,xf:1.6,xr:-1.55,W:0.95,L0:-2.85,L1:2.7,cab:[0.25,1.55,-0.4],look:[9,0.9,-0.4],camY:1.4,fuel:0.02,exh:[-2.7,0.4,0.6],idleR:750,maxR:4200});
vDef('ch',{name:'Şarj aracı',x:-18,z:-17,yaw:-Math.PI/2,M:15000,P:220e3,vmax:16,xf:2.4,xr:-1.9,W:1.25,L0:-3.4,L1:3.7,cab:[2.7,2.55,-0.45],look:[10,1.0,-0.45],camY:2.4,fuel:0.05,exh:[2.05,3.0,1.0],idleR:700,maxR:2100,holeP:0});
vDef('pv',{name:'Asfalt finişeri',x:-30,z:-17,yaw:-Math.PI/2,M:18000,P:130e3,vmax:1.8,track:true,xf:1.3,xr:-1.3,W:1.85,L0:-3.3,L1:3.0,cab:[-1.15,2.75,0.4],look:[6,-0.4,0],camY:2.3,fuel:0.05,exh:[-0.3,2.7,0.6],idleR:800,maxR:2000,sd:0});
vDef('rl',{name:'Silindir',x:-35,z:-17,yaw:-Math.PI/2,M:10000,P:75e3,vmax:3.2,xf:1.7,xr:-1.7,W:1.15,L0:-2.4,L1:2.4,cab:[0.1,2.7,0.0],look:[8,-0.2,0],camY:2.1,fuel:0.03,exh:[-0.7,2.5,0.5],idleR:850,maxR:2200,drum:true});
vDef('dr',{name:'Sondaj makinesi',x:-24,z:-17,yaw:-Math.PI/2,M:21000,P:250e3,vmax:1.1,track:true,xf:1.5,xr:-1.5,W:1.4,L0:-2.3,L1:2.6,cab:[0.95,2.55,-0.65],look:[8,-0.5,0.2],camY:2.6,fuel:0.06,exh:[-1.8,3.3,0.6],idleR:900,maxR:2000,ma:0,hole:null,htype:'bl',depth:0});
vDef('hv',{name:'Harvester',x:-72,z:-6,yaw:Math.PI,M:22900,P:200e3,vmax:6,xf:2.3,xr:-2.1,W:1.4,L0:-3.9,L1:3.9,cab:[1.9,2.75,0.27],look:[10,-0.6,0.3],camY:2.4,fuel:0.05,exh:[-1.6,3.2,-0.6],idleR:800,maxR:1900});
const VORD=['dr','ch','pv','rl','pk','hv'],DEFP0={dr:[-24,-17],ch:[-18,-17],pv:[-30,-17],rl:[-35,-17],pk:[-6,-9],hv:[-72,-6]};
function vPose(v){const c=Math.cos(v.yaw),s=Math.sin(v.yaw),H=(a,b)=>T.sample(v.x+c*a+s*b,v.z-s*a+c*b);
  const hf=(H(v.xf,-v.W*0.85)+H(v.xf,v.W*0.85))/2,hb=(H(v.xr,-v.W*0.85)+H(v.xr,v.W*0.85))/2,hl=(H(v.xf,-v.W*0.85)+H(v.xr,-v.W*0.85))/2,hr=(H(v.xf,v.W*0.85)+H(v.xr,v.W*0.85))/2,L=v.xf-v.xr;
  v.g.position.set(v.x,hb+(hf-hb)*(-v.xr/L)+0.01,v.z);v.g.rotation.set(Math.atan2(hl-hr,2*v.W*0.85)*0.9,v.yaw,Math.atan2(hf-hb,L));
  for(const w of v.g.userData.W){w.s.rotation.z=-v.wr*(0.38/w.r);if(w.front)w.g.rotation.y=v.steer}
  if(v.id==='dr'){const mg=v.g.userData.mast;mg.rotation.z=(1-v.ma)*1.52;const span=8.6,f=v.hole&&v.depth>0?((v.depth%4)/4):0;v.g.userData.head.position.y=8.0-f*span;
    const hy=v.g.userData.head.position.y-0.6,rl=Math.max(0.1,hy+1.3);v.g.userData.rod.scale.y=rl;v.g.userData.rod.position.y=hy-rl/2}
  if(v.id==='pv')v.g.userData.screed.position.y=(1-v.sd)*0.35;
  if(v.id==='hv')v.g.userData.fr.rotation.y=v.steer*0.8;
  v.g.updateMatrixWorld(true)}
function vehBlock(x,z,rad,skip){for(const id of VORD){const v=VEH[id];if(v===skip||!ACT[id])continue;const dx=x-v.x,dz=z-v.z,c=Math.cos(v.yaw),s=Math.sin(v.yaw),lx=dx*c-dz*s,lz=dx*s+dz*c;
  if(Math.abs(lx-(v.L0+v.L1)/2)<(v.L1-v.L0)/2+rad&&Math.abs(lz)<v.W+rad)return true}return false}
function vehHit(v,nx,nz,ny){const c=Math.cos(ny),s=Math.sin(ny),r=v.W;for(let a=v.L0+r*0.6;a<=v.L1-r*0.6+0.01;a+=Math.max(0.8,(v.L1-v.L0-r)/4)){const px=nx+c*a,pz=nz-s*a;
  if(ACT.ex&&Math.hypot(px-ex.x,pz-ex.z)<2.5+r)return true;if(ACT.dz&&Math.hypot(px-DZ.x,pz-DZ.z)<3.0+r)return true;
  if(trkBlock(px,pz,r)||shBlock(px,pz,r)||gdBlock0(px,pz,r)||vehBlock(px,pz,r,v))return true}return false}
const Z_VH=()=>({thr:0,st:0,ax:0,act:0});
function readVeh(){const i={thr:ax('KeyW','KeyS'),st:ax('KeyA','KeyD'),ax:ax('KeyR','KeyF')+ax('ArrowUp','ArrowDown'),act:(keys.Space||TCH.hit)?1:0};
  if(TCH.on){i.thr+=-tdz(TCH.ly);i.st+=-tdz(TCH.lx);i.ax+=-tdz(TCH.ry)}
  try{const gp=navigator.getGamepads&&[...navigator.getGamepads()].find(g=>g);if(gp){const a=gp.axes,b=gp.buttons,bv=n=>b[n]?b[n].value:0;i.thr+=bv(7)-bv(6);i.st+=-dz(a[0]||0);i.ax+=-dz(a[3]||0);if(b[0]&&b[0].pressed)i.act=1}}catch(e){}
  for(const k of['thr','st','ax'])i[k]=Math.max(-1,Math.min(1,i[k]));return i}
function vehStep(v,u,dt){v.u=u;engTick(v,dt);vPose(v);
  const sf=surf(v.x,v.z),wd=waterD(v.x,v.z),W=v.M*9.81,pitch=v.g.rotation.z,rf=Math.max(0.3,v.rpm/v.maxR);let vm=v.vmax*(v.track?1:sf.vf)*(wd>0.5?0.45:1);
  if(v.id==='pv'&&v.sd>0.9)vm=Math.min(vm,0.9);if(v.id==='dr'&&v.ma>0.05)vm=Math.min(vm,0.25);
  const res=((v.track?0.05:sf.r)+Math.min(0.35,wd*0.3))*W,thr=u.thr,va=Math.abs(v.v);let a;
  if(Math.abs(thr)>0.03&&thr*v.v<-0.1){a=-Math.sign(v.v)*Math.min(va/dt,5);v.pow=0.1}
  else if(Math.abs(thr)>0.03){const dir=Math.sign(thr),Fe=Math.min(0.6*W,v.P*0.85*rf/Math.max(va,0.8))*Math.abs(thr);let net=Fe-res;if(net<0&&v.v*dir<=0.02)net=0;a=dir*net/v.M-9.81*Math.sin(pitch);v.pow=Math.min(1,Fe*Math.max(va,0.8)/(v.P*0.85))}
  else{a=-Math.sign(v.v)*Math.min(va/dt,res/v.M+1.2)-9.81*Math.sin(pitch)*(va>0.4?1:0);v.pow=0.05}
  const pv0=v.v;v.v+=a*dt;const lim=vm*(v.track?1:rf*1.15);if(v.v>lim)v.v=Math.max(lim,Math.min(v.v,pv0)-4*dt);if(v.v<-lim*0.45)v.v=Math.min(-lim*0.45,Math.max(v.v,pv0)+4*dt);if(Math.abs(thr)<0.03&&Math.abs(v.v)<0.2)v.v=0;
  let ny,nx,nz;
  if(v.track){v.w+=(u.st*0.45-v.w)*Math.min(1,dt*3);ny=v.yaw+v.w*dt;nx=v.x+Math.cos(ny)*v.v*dt;nz=v.z-Math.sin(ny)*v.v*dt;v.ts+=v.v*dt}
  else{const st=u.st*0.6*(1-0.6*Math.min(1,va/Math.max(6,v.vmax)));v.steer+=Math.max(-1.1*dt,Math.min(1.1*dt,st-v.steer));const L=v.xf-v.xr,w=v.v*Math.tan(v.steer)/L;ny=v.yaw+w*dt;
    const rx=v.x+Math.cos(v.yaw)*v.xr+Math.cos(ny)*v.v*dt,rz=v.z-Math.sin(v.yaw)*v.xr-Math.sin(ny)*v.v*dt;nx=rx-Math.cos(ny)*v.xr;nz=rz+Math.sin(ny)*v.xr}
  const moved=Math.abs(nx-v.x)+Math.abs(nz-v.z)+Math.abs(ny-v.yaw)>1e-7;
  if(moved){if(Math.abs(nx)<HALF-3.5&&Math.abs(nz)<HALF-3.5&&!vehHit(v,nx,nz,ny)&&!bldMach(v.id,nx-v.x,nz-v.z,dt,thr)){v.x=nx;v.z=nz;v.yaw=ny}
    else{if(Math.abs(v.v)>0.8){shk(v.id,-0.1*Math.sign(v.v)*Math.min(1,Math.abs(v.v)/4),(Math.random()-.5)*0.05,0.03);sfx.hit(0.4,'truck')}v.v=0;v.w=0}}
  v.wr+=v.v*dt/0.38;v.moving=Math.abs(v.v)>0.05||Math.abs(v.w)>0.02;
  if(v.moving){const c=Math.cos(v.yaw),s=Math.sin(v.yaw);trackRuts(v.x+c*(v.xf+v.xr)/2,v.z-s*(v.xf+v.xr)/2,v.yaw,v.W*0.85,(v.xf-v.xr)/2,v.v,v.v,dt*(v.M/20000),v.track?0.5:0.35);
    if(wd>0.15&&Math.random()<Math.min(1,Math.abs(v.v)*0.3))splash(v.x+c*v.L1,T.sample(v.x,v.z)+wd,v.z-s*v.L1,Math.min(1,wd))}
  VTOOL[v.id]&&VTOOL[v.id](v,u,dt);
  const act=Math.abs(u.thr)+Math.abs(u.st)+Math.abs(u.ax)+u.act>0.05;if(act)v.lastIn=performance.now();v.idle=performance.now()-v.lastIn>4000;
  const tgt=v.eng!==2?(v.eng===1?190:0):v.idle?v.idleR:v.idleR+(v.maxR-v.idleR)*(0.35+0.65*Math.max(Math.abs(u.thr),v.pow)),rate=tgt>v.rpm?900:600;v.rpm+=Math.max(-rate*dt,Math.min(rate*dt,tgt-v.rpm));if(v.eng===2&&v.rpm<v.idleR*0.85)v.rpm=v.idleR*0.85}
function vehStepAll(dt){for(const id of VORD){if(!ACT[id])continue;const v=VEH[id];vehStep(v,(MACH===id&&started&&v.eng===2)?readVeh():Z_VH(),dt)}}
for(const id of VORD){const v=VEH[id];EXH.push({acc:0,prev:0,src:()=>{tmp.set(...v.exh);v.g.localToWorld(tmp);return tmp},m:()=>v,k:id,big:v.M>12000?1:0.6})}

/* ---------- Sondaj: arama sondajı (30 m, laboratuvar analizi) ve patlatma deliği (6 m) ---------- */
const HOLES=[];const HMAX=400;
const hCol=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16,0.2,0.1,8),TOON('#2a2622'),HMAX),hCap=new THREE.InstancedMesh(new THREE.ConeGeometry(0.13,0.3,6),TOON('#ffffff'),HMAX),hStk=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.04,0.04,1.7,6),TOON('#ffffff'),HMAX);
for(const m of[hCol,hCap,hStk]){m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(HMAX*3).fill(1),3);m.count=0;m.frustumCulled=false;scene.add(m)}
const GRC=g=>g<0.2?'#9aa0a6':g<0.6?'#7cbf5a':g<1.5?'#f2d31a':g<3?'#ff9a1a':'#ff3b2a';
function holesDraw(){const o=_bo,c=new THREE.Color();let n=0;for(const h of HOLES){if(n>=HMAX)break;o.rotation.set(0,0,0);o.scale.setScalar(1);o.position.set(h.x,h.y0+0.03,h.z);o.updateMatrix();hCol.setMatrixAt(n,o.matrix);
  if(h.t==='ex'){o.position.y=h.y0+0.85;o.updateMatrix();hStk.setMatrixAt(n,o.matrix);c.copy(lin(h.res?GRC(h.max):'#e8e6e0'));hStk.setColorAt(n,c);o.position.y=-50;o.updateMatrix();hCap.setMatrixAt(n,o.matrix)}
  else{o.position.y=h.y0+0.25;o.updateMatrix();hCap.setMatrixAt(n,o.matrix);c.copy(lin(h.charged?'#d8202a':h.done?'#ff8a1a':'#bdb6a6'));hCap.setColorAt(n,c);o.position.y=-50;o.updateMatrix();hStk.setMatrixAt(n,o.matrix)}
  n++}
  for(const m of[hCol,hCap,hStk]){m.count=n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}}
let DRT=0;
const VTOOL={};
VTOOL.dr=(v,u,dt)=>{v.ma=Math.max(0,Math.min(1,v.ma+u.ax*0.25*dt*(v.eng===2?1:0)));v.drilling=false;
  _vq.set(0,-1.35,0);v.g.userData.mast.localToWorld(_vq);const cx=_vq.x,cz=_vq.z;
  if(u.act&&v.ma>0.97&&Math.abs(v.v)<0.03&&v.eng===2){
    if(v.hole&&Math.hypot(v.hole.x-cx,v.hole.z-cz)>0.4)v.hole=null;
    if(!v.hole){const old=HOLES.find(h=>Math.hypot(h.x-cx,h.z-cz)<0.6);if(old){if(old.done){toast('Bu delik tamam: makineyi kaydır','hdone');return}v.hole=old}
      else{if(HOLES.length>=HMAX){toast('Delik sınırı doldu');return}v.hole={x:cx,z:cz,y0:T.sample(cx,cz),depth:0,t:v.htype,tgt:v.htype==='ex'?30:6,done:false,charged:false};HOLES.push(v.hole)}}
    const h=v.hole,yb=h.y0-h.depth,k=T.near(cx,cz),rock=k>=0&&yb<T.b[k]+0.05;
    h.depth=Math.min(h.tgt,h.depth+(rock?1.1:2.2)*(h.t==="ex"?0.9:1)*dt);v.depth=h.depth;v.drilling=true;v.pow=Math.max(v.pow,0.75);
    DRT+=dt;if(DRT>0.09){DRT=0;SND.drill(rock);if(Math.random()<0.5)dust(cx,h.y0+0.3,cz,rock?0.7:0.4);shk('dr',(Math.random()-.5)*0.006,(Math.random()-.5)*0.006,0.003)}
    if(h.depth>=h.tgt){h.done=true;v.hole=null;if(h.t==='ex')assay(h);else toast('Patlatma deliği hazır ('+HOLES.filter(q=>q.t==='bl'&&q.done&&!q.charged).length+' boş delik) · şarj aracıyla doldur');holesDraw();saveSoon()}
    else if(Math.random()<0.02)holesDraw()}};
function assay(h){if(!pay(CAREER()?150:0,'analiz')){h.res=null;h.pend=false;toast('Analiz için 150 $ gerekiyor; sondaj sonuçlarından tekrar iste');return}
  h.pend=true;toast('Karot numunesi laboratuvara gönderildi (6 sn)');setTimeout(()=>{const r=[];let mx=0;for(let d=0;d<h.tgt;d+=2){let g=0;for(let q=0.25;q<2;q+=0.5)g+=oreAt(h.x,h.y0-d-q,h.z)/4;g=Math.max(0,g*(0.85+Math.random()*0.3));r.push(+g.toFixed(2));mx=Math.max(mx,g)}
    h.res=r;h.max=mx;h.pend=false;ECO.assays++;ECO.best=Math.max(ECO.best,mx);holesDraw();toast('Analiz sonucu: en yüksek '+mx.toFixed(2)+' g/t'+(mx>1?' · CEVHER!':''));if(PNL.cur==='holes')pnlHoles();saveSoon()},6000)}
VTOOL.ch=(v,u,dt)=>{if(!u.act||Math.abs(v.v)>0.05||v.eng!==2){v.holeP=0;return}
  let best=null,bd=6.5;for(const h of HOLES){if(h.t!=='bl'||!h.done||h.charged)continue;const d=Math.hypot(h.x-v.x,h.z-v.z);if(d<bd){bd=d;best=h}}
  if(!best){toast('Yakında doldurulacak delik yok (6 m)','nohole');return}
  v.holeP+=dt;v.pow=0.4;if(Math.random()<0.1)splash(best.x,best.y0+0.3,best.z,0.3);
  if(v.holeP>1.3){v.holeP=0;if(!pay(CAREER()?40:0,'patlayıcı'))return;best.charged=true;holesDraw();toast('Delik dolduruldu · dolu delik: '+HOLES.filter(h=>h.charged).length+' · X ile ateşle','chg')}};
VTOOL.pv=(v,u,dt)=>{if(Math.abs(u.ax)>0.3){v.sdT=(v.sdT||0)+dt;if(v.sdT<dt*1.5)v.sd=u.ax<0?1:0}else v.sdT=0;
  if(v.sd<0.9||v.v<0.03)return;const c=Math.cos(v.yaw),s=Math.sin(v.yaw);let cnt=0;
  for(let a=-3.25;a<=-2.6;a+=0.22)for(let b=-1.8;b<=1.81;b+=0.22){const x=v.x+c*a+s*b,z=v.z-s*a+c*b,k=T.near(x,z);if(k<0||AS[k])continue;
    _vq.set(a,0,b);v.g.localToWorld(_vq);const y=_vq.y+0.04;T.h[k]=y;T.b[k]=y;T.c[k]=1;T.cp[k]=0;T.w[k]=0;T.m[k]=0;T.cc[k]=0;AS[k]=1;T.touch(k);cnt++}
  if(cnt){ECO.paved+=cnt*DX*DX;if(CAREER()){ECO.money-=cnt*0.45;if(ECO.money<0){ECO.money=0;v.sd=0;toast('Asfalt için para kalmadı')}}GRD=true}};
VTOOL.hv=hvTool;
VTOOL.rl=(v,u,dt)=>{if(Math.abs(v.v)<0.05)return;const c=Math.cos(v.yaw),s=Math.sin(v.yaw);
  for(const a of[-1.7,1.7])for(let b=-1.0;b<=1.01;b+=0.25){const x=v.x+c*a+s*b,z=v.z-s*a+c*b,k=T.near(x,z);if(k<0)continue;
    if(AS[k]===1){AS[k]=2;T.touch(k)}else if(!AS[k]){T.cp[k]=Math.min(1,T.cp[k]+dt*0.4);T.w[k]=Math.min(1,T.w[k]+dt*0.3);if(T.c[k]<0.5&&T.h[k]-T.b[k]>0.02){T.h[k]-=0.01*dt;if(T.cp[k]>0.9){T.c[k]=1}T.touch(k)}}}};

/* ---------- Delik patlatma: dolu delikler aynı anda ateşlenir ---------- */
function blastStart(){if(!started)return;const ch=HOLES.filter(h=>h.charged);if(!ch.length){const nb=HOLES.filter(h=>h.t==='bl'&&h.done).length;toast(nb?'Delikler boş: şarj aracını (8) her deliğin yanına getir ve Space basılı tut, sonra Patlat':'Önce sondaj makinesiyle (7) patlatma deliği del: R direği kaldır, T ile "Patlatma deliği", Space ile del');return}
  if(BL.t>0)return;for(const k of MORD){if(!ACT[k])continue;const o=MOBJ()[k];for(const h of ch)if(Math.hypot(o.x-h.x,o.z-h.z)<30){toast(MNAME[k]+' patlatma alanına çok yakın: 30 m uzaklaş');return}}
  BL.t=4;BL.list=ch;toast('Patlatma! Siren çalıyor, 4 sn');SND.siren(4)}
function blastHoles(list){const R=2.3,FR=new Set();let rocks=Math.min(150,DM.max-DM.n-150),cx=0,cz=0;
  for(const h of list){cx+=h.x/list.length;cz+=h.z/list.length;const bot=h.y0-h.depth,i0=Math.round((h.x-R+HALF)/DX),i1=Math.round((h.x+R+HALF)/DX),j0=Math.round((h.z-R+HALF)/DX),j1=Math.round((h.z+R+HALF)/DX);
    // serbest yüz: en alçak yön
    let fx=0,fz=0,lo=1e9;for(let a=0;a<8;a++){const dx=Math.cos(a*0.785),dz=Math.sin(a*0.785),y=T.sample(h.x+dx*4.5,h.z+dz*4.5);if(y<lo){lo=y;fx=dx;fz=dz}}const free=lo<h.y0-1.2;
    for(let j=Math.max(1,j0);j<=Math.min(N-2,j1);j++)for(let i=Math.max(1,i0);i<=Math.min(N-2,i1);i++){const k=j*N+i,x=-HALF+i*DX,z=-HALF+j*DX,r=Math.hypot(x-h.x,z-h.z);if(r>R||FR.has(k))continue;
      const top=T.h[k];if(top-bot<0.1)continue;FR.add(k);const f=top-bot;let g=0;for(let q=0.2;q<f;q+=0.7)g+=oreAt(x,top-q,z);g/=Math.max(1,Math.ceil(f/0.7));
      const code=g>0.05?ORE(g):(T.c[k]<0.5?T.m[k]:1.6),sw=f*(T.c[k]>0.5?1.32:1.05),tf=free?0.3:0,stay=sw*(1-tf);
      T.h[k]=bot+stay;T.b[k]=Math.min(T.b[k],bot-0.02);T.c[k]=0;T.m[k]=code;T.cp[k]=0;T.w[k]=0;T.cc[k]=0;AS[k]=0;T.touch(k);
      if(tf>0){const th=sw*tf*DX*DX;for(let q=0;q<2;q++){const d=1.5+Math.random()*6;T.deposit(x+fx*d+(Math.random()-.5),z+fz*d+(Math.random()-.5),th/2,code)}}}
    const nr=Math.min(rocks,8);rocks-=nr;for(let q=0;q<nr;q++){const r=0.14+Math.pow(Math.random(),1.6)*0.32,g=oreAt(h.x,h.y0-1.5,h.z);addChunk(h.x+(Math.random()-.5)*2,h.y0+r+0.4,h.z+(Math.random()-.5)*2,g>0.05?ORE(g):2,fx*(2+Math.random()*6)+(Math.random()-.5)*3,3+Math.random()*7,fz*(2+Math.random()*6)+(Math.random()-.5)*3,r,1)}
    for(let q=0;q<3;q++)dust(h.x+(Math.random()-.5)*3,h.y0+Math.random()*3,h.z+(Math.random()-.5)*3,1);for(let q=0;q<2;q++)smoke(h.x,h.y0+1+Math.random()*2,h.z,0.25,1,fx,fz)}
  {const i=Math.round((cx+HALF)/DX),j=Math.round((cz+HALF)/DX);T.touchRows(j-40,j+40);for(let it=0;it<3;it++)T.relax(5,i-40,i+40,j-40,j+40)}
  for(const h of list){const ix=HOLES.indexOf(h);if(ix>=0)HOLES.splice(ix,1)}holesDraw();
  ECO.blasts++;ECO.holesBl+=list.length;CAMSHK=Math.max(0.2,1.3-Math.hypot(camera.position.x-cx,camera.position.z-cz)/120);SND.blast();
  for(const k of MORD){if(!ACT[k])continue;const o=MOBJ()[k],d=Math.hypot(o.x-cx,o.z-cz),a=Math.max(0,0.12*(1-d/120));shk(k,a*(Math.random()-.5)*2,a*(Math.random()-.5)*2,a*0.6)}
  toast(list.length+' delik patlatıldı: kaya gevşedi, yükleyebilirsin');saveSoon()}

/* ---------- Tava ile altın arama (nehir kıyısı) ---------- */
const PAN={on:false,t:0,dep:new Map()};
function panSpot(){const m=curM();if(!m||Math.abs(m.v||0)>0.1)return null;const c=Math.cos(m.yaw||0),s=Math.sin(m.yaw||0);
  for(const r of[0,3,6,9])for(let a=0;a<6.28;a+=0.8){const x=m.x+Math.cos(a)*r,z=m.z+Math.sin(a)*r;if(waterD(x,z)>0.08||Math.abs(z-RIVC(x))<2.2)return{x,z}}return null}
function panStart(){if(PAN.on||!started)return;if(MACH!=='pk'&&CAREER()&&!ACT.pk){toast('Tava için pikabı nehir kıyısına götür');return}const p=panSpot();if(!p){toast('Tava için suyun kenarında dur (nehre 8 m)','pan');return}
  PAN.on=true;PAN.t=0;PAN.p=p;$('panv').classList.add('on');SND.pan()}
function panTick(dt){if(!PAN.on)return;PAN.t+=dt;const c=$('panc'),x=c.getContext('2d'),W=c.width,f=PAN.t/3.2;x.clearRect(0,0,W,W);
  x.fillStyle='#4a4f57';x.beginPath();x.arc(W/2,W/2,W*0.46,0,7);x.fill();x.fillStyle='#6b7079';x.beginPath();x.arc(W/2,W/2,W*0.38,0,7);x.fill();
  x.fillStyle='rgba(90,150,200,.55)';x.beginPath();x.arc(W/2,W/2,W*0.36,0,7);x.fill();
  const n=Math.round(90*(1-f*0.85));for(let i=0;i<n;i++){const a=i*2.4+PAN.t*(3+i%5),r=W*(0.05+0.3*((i*37)%100)/100)*(1-f*0.3);x.fillStyle=i%7?'#8a6a48':'#5b4632';x.fillRect(W/2+Math.cos(a)*r,W/2+Math.sin(a)*r,3,3)}
  if(f>0.6){x.fillStyle='#ffd21a';for(let i=0;i<6;i++){const a=i*1.1;x.fillRect(W/2+Math.cos(a)*W*0.06,W/2+Math.sin(a)*W*0.05+W*0.1,3,2)}}
  if(PAN.t>3.2){PAN.on=false;$('panv').classList.remove('on');const p=PAN.p,key=Math.round(p.x/6)+','+Math.round(p.z/6),dep=PAN.dep.get(key)??1,g0=Math.max(oreAt(p.x,-1.6,p.z),placerG(p.x,p.z)*0.8);
    const g=g0*0.22*dep*(0.6+Math.random()*0.8);PAN.dep.set(key,dep*0.82);ECO.pans++;
    if(g<0.01)toast('Tavada altın yok. Nehir boyunca başka yer dene');else{ECO.gold+=g;ECO.prod+=g;toast('Tavada '+g.toFixed(2)+' g altın! '+(dep<0.5?'(bu nokta tükeniyor)':''))}saveSoon()}}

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
function feed(id,v,mf){const t=v*1.8,g=t*oreG(mf);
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

/* ---------- Mağaza, görevler, paneller ---------- */
const MPRICE={hv:10000,ex:12000,tr:6000,dz:12000,gd:9000,dr:9000,ch:4000,pv:8000,rl:4000,pk:3000,mt:40000,sh:90000};
const MDESC={hv:'Ağaç keser, tomruklar (vinç 10 m)',ex:'20 t paletli ekskavatör',tr:'6x6 arazi damperi, ~12 m³',dz:'D9 sınıfı dozer, ripper',gd:'Yol ve şev tesviyesi',dr:'Arama sondajı + patlatma deliği',ch:'Patlatma deliklerini doldurur',pv:'Toprak yolu asfaltlar',rl:'Asfaltı ve dolguyu sıkıştırır',pk:'Hızlı ulaşım, tava',mt:'230 t yük, rijit şasi',sh:'540 t, 29 m³ kova'};
const PNL={cur:null};
function pnlOpen(id,html){PNL.cur=id;$('pnlB').innerHTML=html;$('pnl').classList.add('on')}
function pnlClose(){PNL.cur=null;$('pnl').classList.remove('on');cv.focus()}
function pnlShop(){let h='<h2>Mağaza</h2><p class="mut">Bakiye: <b>'+fmt$(ECO.money)+'</b> · altın fiyatı '+fmt$(ECO.price)+'/g</p><h3>Makineler</h3>';
  for(const k of MORD){const own=ACT[k];h+='<div class="row"><div><b>'+MNAME[k]+'</b><br><small>'+(MDESC[k]||'')+'</small></div>'+(own?'<span class="own">Sahada</span>':'<button data-buy="m:'+k+'"'+(ECO.money<MPRICE[k]?' disabled':'')+'>'+fmt$(MPRICE[k])+'</button>')+'</div>'}
  h+='<h3>Tesis</h3>';for(const p of PARTS){const own=PL.built[p.id]&&p.id!=='pump',lock=p.req&&!PL.built[p.req];h+='<div class="row"><div><b>'+p.name+'</b><br><small>'+p.d+(lock?' · önce: '+PARTS.find(q=>q.id===p.req).name:'')+'</small></div>'+(own?'<span class="own">Kuruldu</span>':'<button data-buy="p:'+p.id+'"'+(lock||ECO.money<p.p?' disabled':'')+'>'+fmt$(p.p)+'</button>')+'</div>'}
  h+='<p class="mut">Sarf: arama sondajı analizi 150 $, patlatma deliği şarjı 40 $, asfalt ~4.7 $/m², yakıt çalışırken.</p>';pnlOpen('shop',h)}
function buy(s){const[t,id]=s.split(':');
  if(t==='m'){if(ACT[id])return;if(!pay(MPRICE[id],MNAME[id]))return;activate(id);toast(MNAME[id]+' sahaya geldi');setMach(id)}
  else{const p=PARTS.find(q=>q.id===id);if(PL.built[id]&&id!=='pump')return;if(p.req&&!PL.built[p.req])return;if(id==='sluice'){let m=curM(),bi=0,bd=1e9;SLOTS.forEach((s,i)=>{const d=Math.hypot(s.x-m.x,s.z-m.z);if(d<bd){bd=d;bi=i}});PL.slot=bi}
    if(!pay(p.p,p.name))return;buildPart(id,true);toast(p.name+' kuruldu'+(id==='sluice'?' (nehir kıyısı, x '+Math.round(SLOTS[PL.slot].x)+')':''))}
  saveSoon();if(PNL.cur==='shop')pnlShop()}
const TASKS=[
  {t:'Nehirde tava çalkala',d:'Pikabı nehir kıyısına sür (kuzeyde, haritada mavi), suyun kenarında dur ve Tava (P). Nehrin kıvrımlarında altın daha bol.',ok:()=>ECO.pans>=3,r:100},
  {t:'İlk 2 gram altın',d:'Farklı noktalarda tava çalkala. Aynı nokta tükenir.',ok:()=>ECO.prod>=2,r:150},
  {t:'Altını sat',d:'"Altın sat" düğmesiyle altını paraya çevir.',ok:()=>ECO.sold>0,r:0},
  {t:'Yıkama tesisi kur',d:'Mağaza → Tesis → Yıkama tesisi. En yakın nehir noktasına kurulur.',ok:()=>PL.built.sluice,r:200},
  {t:'Çakıl yıka: 15 g altın',d:'Ekskavatörle nehir kıyısındaki çakılı kaz (1-3 m derin en zengin), tesisin bunkerine dök.',ok:()=>ECO.sluiceG>=15,r:500},
  {t:'Kamyon al',d:'Daha uzaktaki zengin çakılı taşımak ve cevher için 6x6 kamyon.',ok:()=>ACT.tr,r:300},
  {t:'Sondaj makinesi al, 3 arama sondajı',d:'Doğudaki gri kaya platoya git. T ile "Arama sondajı" seç, direği R ile dik, Space ile del. Her analiz 150 $.',ok:()=>ECO.assays>=3,r:1500},
  {t:'Cevheri bul (≥ 1 g/t)',d:'Sondaj sonuçlarına bak. Turuncu/kırmızı direkler zengin. Cevher platonun altında, 2-15 m derinde.',ok:()=>ECO.best>=1,r:2000},
  {t:'İlk patlatma',d:'Şarj aracı al. Cevherin üstüne patlatma delikleri del (T: Patlatma deliği), şarj aracıyla Space ile doldur, makineleri uzaklaştır, X ile patlat.',ok:()=>ECO.blasts>=1,r:1500},
  {t:'Cevher sat: 40 t',d:'Gevşeyen cevheri kamyona yükle, tesis sahasındaki bunkere dök (güneyde, ikinci taşıma yolu). Kırıcı kurulana kadar alıcı %45 öder.',ok:()=>ECO.oreT>=40,r:2500},
  {t:'Birincil kırıcıyı kur',d:'Mağaza → Tesis. Artık bunkere dökülen cevher işlenir.',ok:()=>PL.built.cr1,r:2000},
  {t:'Kırma ve topaklama hattı',d:'Konveyörler, ikincil kırıcı, aglomeratör ve saha konveyörü. Eksik kalan yerde stok yığını oluşur.',ok:()=>PL.built.cv3,r:4000},
  {t:'Liç sahası ve ADR',d:'Yığındaki altın çözülür, ADR külçeye çevirir.',ok:()=>PL.built.adr,r:5000},
  {t:'Orman: harvester ile 5 ağaç kes',d:'Mağazadan harvester al, batıdaki ormana git. Ağacın yanında dur, Space: keser ve tomruklar (+$60/ağaç).',ok:()=>(ECO.wood||0)>=5,r:1000},
  {t:'3 kütüğü kökünden sök',d:'Kalan kütüklere ekskavatör kovasıyla ya da dozer bıçağıyla yüklen. Kök topu yerinden çıkar.',ok:()=>(ECO.stumps||0)>=3,r:800},
  {t:'Yolu asfaltla: 150 m²',d:'Kamyonlar toprak yolda yavaş. Asfalt finişeri al, F/↓ ile tablayı indir ve yavaşça sür. Ardından silindirle sıkıştır.',ok:()=>ECO.paved>=150,r:3000},
  {t:'Liçten 100 g altın',d:'Cevheri sürekli besle.',ok:()=>ECO.padG>=100,r:8000},
  {t:'1 kg altın üret',d:'Toplam üretim 1 kg. Maden patronu oldun!',ok:()=>ECO.prod>=1000,r:25000}];
function taskTick(){if(!CAREER())return;for(let i=0;i<TASKS.length;i++){if(ECO.tasks[i])continue;if(TASKS[i].ok()){ECO.tasks[i]=1;earn(TASKS[i].r);toast('Görev tamam: '+TASKS[i].t+(TASKS[i].r?' · ödül '+fmt$(TASKS[i].r):''));saveSoon();if(PNL.cur==='tasks')pnlTasks()}break}}
function curTask(){for(let i=0;i<TASKS.length;i++)if(!ECO.tasks[i])return TASKS[i];return null}
function pnlTasks(){let h='<h2>Görevler</h2><p class="mut">Hikâye: kasabanın kuzeyindeki nehirde altın parlıyor. Tava ile başla, kazandıkça makine ve tesis al. Doğudaki kaya platonun altında asıl cevher var: sondajla bul, patlat, kır, liçle ve külçe dök.</p>';
  TASKS.forEach((t,i)=>{const d=ECO.tasks[i],c=!d&&curTask()===t;h+='<div class="task'+(d?' done':'')+(c?' cur':'')+'"><b>'+(d?'✓ ':c?'▶ ':'')+t.t+'</b>'+(t.r?' <small>ödül '+fmt$(t.r)+'</small>':'')+(c||!d?'<br><small>'+t.d+'</small>':'')+'</div>'});pnlOpen('tasks',h)}
function pnlHoles(){const ex=HOLES.filter(h=>h.t==='ex'),bl=HOLES.filter(h=>h.t==='bl');let h='<h2>Sondaj sonuçları</h2><p class="mut">'+bl.length+' patlatma deliği ('+bl.filter(q=>q.charged).length+' dolu) · '+ex.length+' arama sondajı. Renk: gri &lt;0.2 · yeşil &lt;0.6 · sarı &lt;1.5 · turuncu &lt;3 · kırmızı ≥3 g/t</p>';
  ex.forEach((q,i)=>{h+='<div class="row hole"><div><b>S-'+(i+1)+'</b> <small>x '+q.x.toFixed(0)+', z '+q.z.toFixed(0)+'</small><br>';
    if(q.res){h+='<div class="log">'+q.res.map((g,d)=>'<i title="'+(d*2)+'-'+(d*2+2)+' m: '+g+' g/t" style="background:'+GRC(g)+'"></i>').join('')+'</div><small>en yüksek '+q.max.toFixed(2)+' g/t · '+q.res.reduce((a,g,d)=>g>=1?a+'<br>'+(d*2)+'-'+(d*2+2)+' m: '+g+' g/t':a,'')+'</small>'}
    else h+=q.pend?'<small>analiz bekleniyor…</small>':'<button data-assay="'+HOLES.indexOf(q)+'">Analiz iste (150 $)</button>';h+='</div></div>'});
  if(!ex.length)h+='<p>Henüz arama sondajı yok. Sondaj makinesinde T ile "Arama sondajı" seç.</p>';pnlOpen('holes',h)}
function pnlPlant(){const B=PL.built,f=n=>B[n]?'✓':'—';let h='<h2>Tesis</h2>';
  h+='<div class="row"><div>Yıkama tesisi '+f('sluice')+'<br><small>bunkerde '+PL.sl.v.toFixed(1)+' m³ · üretilen '+fmtG(ECO.sluiceG)+'</small></div></div>';
  h+='<div class="row"><div>Bunker / kırıcı '+f('cr1')+'<br><small>'+(B.cr1?'bekleyen '+PL.feed.t.toFixed(1)+' t ('+(PL.feed.t>0?(PL.feed.g/PL.feed.t).toFixed(2):'0')+' g/t)':'cevher alım noktası: %45 değer')+' · toplam '+ECO.oreT.toFixed(0)+' t</small></div></div>';
  h+='<div class="row"><div>Hat: konveyör 1 '+f('cv1')+' · ikincil kırıcı '+f('cr2')+' · konveyör 2 '+f('cv2')+' · aglomeratör '+f('ag')+' · stacker '+f('cv3')+'<br><small>bantta '+PL.parcels.reduce((a,p)=>a+p.t,0).toFixed(1)+' t</small></div></div>';
  h+='<div class="row"><div>Liç sahası '+f('pad')+' · ADR '+f('adr')+'<br><small>yığın '+PL.pad.t.toFixed(0)+' t · yığında çözülecek '+fmtG(PL.pad.rem)+' · çözeltide '+fmtG(PL.pond)+' · liçten üretilen '+fmtG(ECO.padG)+'</small></div></div>';
  h+='<p class="mut">Toplam üretim '+fmtG(ECO.prod)+' · satılan '+fmtG(ECO.sold)+' · asfalt '+ECO.paved.toFixed(0)+' m² · patlatma '+ECO.blasts+'</p>';pnlOpen('plant',h)}
function sellGold(){if(ECO.gold<0.005){toast('Satacak altın yok');return}const v=ECO.gold*ECO.price;ECO.money+=v;ECO.sold+=ECO.gold;toast(fmtG(ECO.gold)+' altın satıldı: +'+fmt$(v));ECO.gold=0;saveSoon()}

/* ---------- Makineleri sahaya çıkarma (kariyerde satın alınca) ---------- */
const DEFP={};
function machObjs(k){switch(k){case'ex':return[chassis,...cylBoom.map(c=>c.g),cylArm.g,cylBk.g,...sideL.map(c=>c.g),...hL.map(c=>c.g)];case'dz':return[dzG,...dzArms.map(c=>c.g),...dzLift.map(c=>c.g),dzTiltC.g,...dzRipC.map(c=>c.g)];
  case'sh':return[shG,...Object.values(SHCYL).flat().map(c=>c.g)];case'gd':return[gdG,...gdBar.map(c=>c.g),...gdLift.map(c=>c.g)];case'tr':case'mt':{const c=TRUCKS.find(t=>t.id===k);return[c.truck,...c.hoists.map(h=>h.g)]}default:return VEH[k]?[VEH[k].g]:[]}}
function capDef(){DEFP.ex={x:ex.x,z:ex.z,yaw:ex.yaw};DEFP.dz={x:DZ.x,z:DZ.z,yaw:DZ.yaw};DEFP.sh={x:SH.x,z:SH.z,yaw:SH.yaw};DEFP.gd={x:GD.x,z:GD.z,yaw:GD.yaw};for(const c of TRUCKS)DEFP[c.id]={x:c.TRK.x,z:c.TRK.z,yaw:c.TRK.yaw};for(const k of VORD)DEFP[k]={x:VEH[k].x,z:VEH[k].z,yaw:VEH[k].yaw}}
function activate(k,pos){const was=ACT[k];if(was&&!pos)return;ACT[k]=true;if(!was)for(const o of machObjs(k))o.visible=true;const p=pos||DEFP[k],o=MOBJ()[k];o.x=p.x;o.z=p.z;o.yaw=p.yaw;
  if(k==='ex')pose();else if(k==='dz')dzPose();else if(k==='sh')shPose();else if(k==='gd')gdPose();else if(VEH[k])vPose(VEH[k]);else{const c=TRUCKS.find(t=>t.id===k);useTruck(c);c.truck.position.set(p.x,0,p.z);trkPose();TACT=TRUCKS.filter(t=>ACT[t.id])}hudM=''}
function hideVeh(){for(const k of VORD)if(!ACT[k]){VEH[k].g.visible=false;VEH[k].x=VEH[k].z=9000;vPose(VEH[k])}}

/* ---------- Kayıt (yalnızca kariyer) ---------- */
const SKEY='ismakinesi_kariyer_v17';let SAVT=0,B0=null;
function saveSoon(){SAVT=Math.min(SAVT,2)}
function b64(u8){let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)}
function ub64(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function saveGame(){if(!CAREER()||!started)return;try{
  const idx=[],vh=[],vb=[],vm=[];for(let k=0;k<N*N;k++){if(Math.abs(T.h[k]-T.h0[k])>0.004||T.c[k]<0.5||T.b[k]!==B0[k]||AS[k]){idx.push(k);vh.push(Math.round(T.h[k]*100));vb.push(Math.round(Math.max(-320,Math.min(320,T.b[k]))*100));vm.push(Math.round(Math.max(-300,Math.min(320,T.m[k]))*100))}}
  const cc=new Uint8Array(idx.length);for(let i=0;i<idx.length;i++)cc[i]=(T.c[idx[i]]<0.5?1:0)|(AS[idx[i]]<<1)|(T.cc[idx[i]]>0?8:0);
  const mach={};for(const k of MORD)if(ACT[k]){const o=MOBJ()[k];mach[k]=[+o.x.toFixed(2),+o.z.toFixed(2),+o.yaw.toFixed(3)]}
  const bl=BLD.map(b=>b64(b.alive));const tr=[];for(let i=0;i<TRE.n;i++)if(TRE.st[i]||TRE.stump[i])tr.push([i,+TRE.x[i].toFixed(2),+TRE.z[i].toFixed(2),TRE.dx[i],TRE.dz[i],TRE.st[i],TRE.root[i],TRE.stump[i]]);const logs=TRE.logs,rbs=TRE.rb.map(R=>[R.x,R.z,R.s,R.ry]);
  const o={v:17,eco:ECO,pl:{built:PL.built,feed:PL.feed,pad:PL.pad,pond:PL.pond,slot:PL.slot,sl:PL.sl},pumps:PUMPS,holes:HOLES.map(h=>({x:h.x,z:h.z,y0:h.y0,depth:h.depth,t:h.t,tgt:h.tgt,done:h.done,charged:h.charged,res:h.res,max:h.max})),mach,bl,tr,logs,rbs,pan:[...PAN.dep],
    ti:b64(new Uint8Array(new Int32Array(idx).buffer)),th:b64(new Uint8Array(new Int16Array(vh).buffer)),tb:b64(new Uint8Array(new Int16Array(vb).buffer)),tm:b64(new Uint8Array(new Int16Array(vm).buffer)),tc:b64(cc)};
  localStorage.setItem(SKEY,JSON.stringify(o));SAVT=45}catch(e){SAVT=90;toast('Kayıt yapılamadı (tarayıcı depolama kapalı ya da dolu)','sv')}}
function hasSave(){try{return!!localStorage.getItem(SKEY)}catch(e){return false}}
function loadGame(){let o;try{o=JSON.parse(localStorage.getItem(SKEY))}catch(e){return false}if(!o||o.v!==17)return false;
  Object.assign(ECO,o.eco);Object.assign(PL,{feed:o.pl.feed,pad:o.pl.pad,pond:o.pl.pond,slot:o.pl.slot,sl:o.pl.sl});
  const idx=new Int32Array(ub64(o.ti).buffer),vh=new Int16Array(ub64(o.th).buffer),vb=new Int16Array(ub64(o.tb).buffer),vm=new Int16Array(ub64(o.tm).buffer),cc=ub64(o.tc);
  for(let i=0;i<idx.length;i++){const k=idx[i];T.h[k]=vh[i]/100;T.b[k]=vb[i]/100;T.m[k]=vm[i]/100;T.c[k]=(cc[i]&1)?0:1;AS[k]=(cc[i]>>1)&3;if(!(cc[i]&8)&&T.cc[k]>0){T.cc[k]=0;ROADK[k]=0}}
  T.dirty=true;T.dj0=0;T.dj1=N-1;
  for(const id in o.pl.built)if(o.pl.built[id]&&id!=='pump')buildPart(id,false);for(const p of(o.pumps||[])){PUMPS.push(p);PG.pump.position.set(p.x,T.sample(p.x,p.z),p.z);PG.pump.visible=true;PL.built.pump=true}
  HOLES.length=0;for(const h of o.holes)HOLES.push(h);holesDraw();
  for(const k in o.mach)activate(k,{x:o.mach[k][0],z:o.mach[k][1],yaw:o.mach[k][2]});
  o.bl.forEach((s,bi)=>{const b=BLD[bi],a=ub64(s);for(let q=0;q<a.length;q++)if(!a[q]&&b.alive[q]){b.alive[q]=0;const id=b.id[q];for(let r=0;r<16;r++){bIM.instanceMatrix.array[id*16+r]=0;bIMO.instanceMatrix.array[id*16+r]=0}}});bIM.instanceMatrix.needsUpdate=bIMO.instanceMatrix.needsUpdate=true;
  for(const[i,x,z,dx,dz,st,root,stp]of o.tr){if(stp){TRE.stump[i]=1;TRE.sx[i]=TRE.x[i];TRE.sz[i]=TRE.z[i];TRE.sy[i]=TRE.y[i]}TRE.x[i]=x;TRE.z[i]=z;TRE.dx[i]=dx;TRE.dz[i]=dz;TRE.st[i]=st===undefined?2:(st===1?2:st);TRE.root[i]=root||0;TRE.th[i]=TRE.st[i]?1.48:0;TRE.y[i]=T.sample(x,z);tgSet(i);treeMat(i)}treesUpd();
  if(o.logs){TRE.logs.length=0;TRE.logs.push(...o.logs);logDraw()}if(o.rbs){TRE.rb.length=0;for(const[x,z,s_,ry]of o.rbs)TRE.rb.push({x,z,s:s_,ry,y:T.sample(x,z)+0.35*s_,pf:-1});rbDraw()}
  PAN.dep=new Map(o.pan||[]);return true}
addEventListener('pagehide',()=>saveGame());document.addEventListener('visibilitychange',()=>{if(document.hidden)saveGame()});

/* ---------- Ek sesler ---------- */
SND.drill=rock=>{if(!sndOK())return;const t=AU.ctx.currentTime;nburst(t,0.05,rock?0.16:0.08,'bandpass',rock?2200:1200,900,2);osc(t,0.05,0.06,rock?180:120,90,'square')};
SND.crush=()=>{if(!sndOK()||!sndRate('cru',180))return;const t=AU.ctx.currentTime;nburst(t,0.25,0.12,'bandpass',500,250,1);osc(t,0.15,0.06,90,60)};
SND.pan=()=>{if(!sndOK())return;const t=AU.ctx.currentTime;for(let i=0;i<6;i++)nburst(t+i*0.5,0.45,0.08,'bandpass',1500,700,0.8)};

/* ---------- Ana bağlantılar ---------- */
function v16Init(){buildWorld();if(!PROPS)PROPS=buildProps();if(B0===null)B0=new Float32Array(T.b);capDef();buildPlantModels();wsInit();holesDraw();hideVeh();for(const id of VORD)if(ACT[id])vPose(VEH[id])}
function v16Step(dt){vehStepAll(dt)}
let WSA=0,WST=0,ECT=0;
function v16Frame(dt){WSA+=dt;let n=0;while(WSA>1/30&&n<2){wsStep(1/30);WSA-=1/30;n++}if(n>=2)WSA=0;WST+=dt;if(WST>0.6){WST=0;wsTerrain()}if(frameN%2===0)wsDraw();drawSplash(dt);
  intakes(dt);plantStep(dt);panTick(dt);
  if(CAREER()){for(const k of MORD){if(!ACT[k])continue;const m=MOBJ()[k];if(m.eng===2){const f=(FUEL[k]||0.05)*(0.25+(m.pow||0));ECO.money-=f*dt;ECO.fuel+=f*dt}}if(ECO.money<0)ECO.money=0;
    ECO.t+=dt;if(frameN%60===0)ECO.price=Math.max(60,Math.min(110,ECO.price*(1+(Math.random()-.5)*0.01)));SAVT-=dt;if(SAVT<=0)saveGame();if(frameN%30===0)taskTick()}
  for(const id of VORD)if(ACT[id])vPose(VEH[id]);
  if(frameN%10===0)ecoHud()}
const FUEL={hv:0.05,ex:0.08,dz:0.15,tr:0.08,sh:1.2,mt:0.6,gd:0.08,dr:0.1,ch:0.06,pv:0.06,rl:0.04,pk:0.02};
function ecoHud(){const e=$('eco');if(!e)return;const ps=panSpot(),pb=$('bPan');if(pb)pb.style.display=ps&&(MACH==='pk'||!CAREER())?'':'none';
  const nch=HOLES.filter(h=>h.charged).length,nbl=HOLES.filter(h=>h.t==='bl'&&h.done&&!h.charged).length,bb=$('bBlast');bb.style.display='';bb.textContent=nch?'💥 Patlat ('+nch+' dolu)':'💥 Patlatma';bb.classList.toggle('pri',nch>0);
  const hint=nch?'Patlatmaya hazır: makineleri 30 m uzaklaştır → 💥 Patlat (X)':nbl?nbl+' boş delik: şarj aracını (8) deliğin yanına getir, Space basılı tut':(MACH==='dr'?'Sondaj: R ile direği kaldır, T ile delik tipi, Space ile del':'');
  if(!CAREER()){e.innerHTML=(ECO.prod>0?'Altın '+fmtG(ECO.gold):'')+(hint?'<br><span>'+hint+'</span>':'');return}const ct=curTask();
  e.innerHTML='<b>'+fmt$(ECO.money)+'</b> · altın <b>'+fmtG(ECO.gold)+'</b> ('+fmt$(ECO.price)+'/g)'+(ct?'<br><span>▶ '+ct.t+'</span>':'')+(hint?'<br><span>'+hint+'</span>':'')}

function v16Reset(){HOLES.length=0;holesDraw();AS.fill(0);buildWorld();wsInit();PL.parcels=[];PL.feed={t:0,g:0};PL.pad={t:0,rem:0};PL.pond=0;PL.sl={v:0,mf:0};if(PL.built.pad)padMark(true);PAN.dep.clear()}
function freeSetup(){PL.slot=0;for(const p of PARTS)if(p.id!=='pump')buildPart(p.id,false)}
function toggleHT(){const v=VEH.dr;v.htype=v.htype==='ex'?'bl':'ex';v.hole=null;toast(v.htype==='ex'?'Arama sondajı: 30 m, karot analizi':'Patlatma deliği: 6 m');touchUI()}

/* ---------- Araç arayüzü, mod seçimi, paneller ---------- */
function vehLab(v){switch(v.id){
  case'dr':{const h=v.hole;return['Delik',h?h.depth.toFixed(1)+' / '+h.tgt+' m':(v.htype==='ex'?'arama 30 m':'patlatma 6 m'),h?h.depth/h.tgt:0,(v.ma<0.97?'Direği kaldır (R) · ':'Space: del · ')+'T: '+(v.htype==='ex'?'Arama sondajı':'Patlatma deliği')+' · boş delik '+HOLES.filter(q=>q.t==='bl'&&q.done&&!q.charged).length]}
  case'ch':{const n=HOLES.filter(h=>h.t==='bl'&&h.done&&!h.charged).length,c=HOLES.filter(h=>h.charged).length;return['Dolu delik',c+' dolu · '+n+' boş',Math.min(1,v.holeP/1.3),'Deliğin yanında dur, Space basılı tut · X ile ateşle']}
  case'pv':return['Tabla',v.sd>0.9?'İNDİ: asfaltlıyor':'kalkık',v.sd,'F/↓ tablayı indir, yavaş sür · asfalt '+ECO.paved.toFixed(0)+' m² · zemin: '+surf(v.x,v.z).n];
  case'rl':return['Sıkıştırma',surf(v.x,v.z).n,0,'Taze asfaltın üstünden geç: sıkışınca kamyonlar tam hızda gider'];
  case'hv':return['Vinç',['hazır','uzanıyor','kesiyor','düşüyor','tomrukluyor','toplanıyor'][HVQ.ph],0,'Ağacın yanında dur, Space: kes ve tomrukla · kesilen ağaç '+(ECO.wood||0)];
  default:return['Zemin',surf(v.x,v.z).n,surf(v.x,v.z).vf,panSpot()?'Suyun kenarındasın: Tava (P)':'Nehir kuzeyde · zemin: '+surf(v.x,v.z).n]}}
function vehTouch(t,L,Rl){L.textContent='Gaz · direksiyon';
  if(MACH==='dr'){t.append(holdBtn('Del','hit'));const b=document.createElement('button');b.textContent=VEH.dr.htype==='ex'?'Arama':'Patlatma';b.onclick=toggleHT;t.append(b);Rl.textContent='Direk ↕'}
  else if(MACH==='ch'){t.append(holdBtn('Doldur','hit'));Rl.textContent='—'}
  else if(MACH==='pv'){Rl.textContent='Tabla ↓ indir · ↑ kaldır'}
  else if(MACH==='hv'){t.append(holdBtn('Kes','hit'));Rl.textContent='—'}
  else if(MACH==='pk'){const b=document.createElement('button');b.textContent='Tava';b.onclick=panStart;t.append(b);Rl.textContent='—'}
  else Rl.textContent='—'}
function vehHelp(m){return{dr:'Sondaj: R/F direk, Space del, T delik tipi (patlatma/arama), K sonuçlar',ch:'Şarj aracı: patlatma deliğinin yanında dur, Space basılı tut. X ile ateşle',pv:'Finişer: F/↓ tablayı indir, yavaşça sür. Silindirle sıkıştır',rl:'Silindir: taze asfaltın üstünden geç',hv:'Harvester: ağaca yaklaş, dur, Space ile kes. Kütükleri ekskavatör ya da dozerle sök',pk:'Pikap: nehir kenarında dur, P ile tava çalkala'}[m]}
function startMode(mode,cont){MODE=mode;document.body.classList.toggle('career',mode==='career');
  if(mode==='career'){for(const k of MORD){const el=$('m'+k[0].toUpperCase()+k[1]);if(el)el.checked=(k==='ex'||k==='pk')}
    if(!cont){Object.assign(ECO,{money:300,gold:0,price:85,sold:0,prod:0,pans:0,sluiceG:0,assays:0,best:0,blasts:0,holesBl:0,oreT:0,buyT:0,paved:0,fuel:0,tasks:{},t:0})}}
  start();
  if(mode==='free')freeSetup();
  else{if(cont&&loadGame()){syncRows(T,tMesh,tColor,0,0,N-1);T.dj0=1e9;T.dj1=-1;GRD=true;GK0=0;GK1=N*N;wsInit();toast('Kayıt yüklendi · '+fmt$(ECO.money))}else{setMach('pk');setTimeout(pnlTasks,600)}SAVT=20}
  ecoHud()}
$('bCar').onclick=()=>startMode('career',false);$('bCont').onclick=()=>startMode('career',true);
if(hasSave())$('bCont').classList.remove('hidden');
$('pnlX').onclick=pnlClose;
$('pnlB').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.buy)buy(b.dataset.buy);if(b.dataset.assay){const h=HOLES[+b.dataset.assay];if(h){assay(h);pnlHoles()}}});
$('bShop').onclick=()=>PNL.cur==='shop'?pnlClose():pnlShop();$('bTasks').onclick=()=>PNL.cur==='tasks'?pnlClose():pnlTasks();
$('bPlant').onclick=()=>PNL.cur==='plant'?pnlClose():pnlPlant();$('bHoles').onclick=()=>PNL.cur==='holes'?pnlClose():pnlHoles();
$('bSell').onclick=()=>{sellGold();cv.focus()};$('bPan').onclick=()=>{panStart();cv.focus()};
setInterval(()=>{if(PNL.cur==='plant')pnlPlant()},1000);

let PROPS=null;
