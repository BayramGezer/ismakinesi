/* ---------- Ağaçlar: ormanlar, devrilme (kökünden sökülme), kesim (kütük kalır), kütük sökme, kök topu ---------- */
const TRE={n:0,dirty:false},TH0=10.5;
function forestBad(x,z){const P=plantArea();return Math.hypot(x,z)<16||Math.abs(z-RD.z)<7||Math.abs(z-RZ-Math.sin(x*0.07)*1.5)<7||haulD(x,z)[0]<HAULW+4||(x>14&&z<0&&z>-70)||
  (Math.abs(x-DZONE.x)<DZONE.w/2+5&&Math.abs(z-DZONE.z)<DZONE.d/2+5)||Math.hypot(x-SHP.x,z-SHP.z)<14||(x>P.x0-6&&z<P.z1+8&&z>P.pz0-6)||
  [-62,-22,18,52].some(sx=>Math.hypot(x-sx,z-(RZ+Math.sin(sx*0.07)*1.5-9))<11)||bSites().some(b=>Math.hypot(x-b.x,z-b.z)<Math.max(b.nx,b.nz)*VS*0.75+4)||(Math.abs(x-KNP.x)<14&&Math.abs(z-KNP.z)<10)||
  streetD(x,z)<6||(x>-40&&x<-8&&z>-30&&z<-6)||inField(x,z)||[[-6,-9],[-18,-17],[-24,-17],[-30,-17],[-35,-17],[-72,-6]].some(p=>Math.hypot(x-p[0],z-p[1])<7)||(x>-46&&x<-34&&z>60&&z<88)}
{const r=sd(97),L=[],MAXT=MOBILE?650:1300;const FR=[[-155,-150,-100,8,0.85],[-155,8,-128,150,0.8],[42,96,155,155,0.75],[84,-158,155,-122,0.7],[-62,-158,52,-126,0.6],[8,124,40,156,0.6],[-100,-150,-70,-100,0.55],[128,-60,155,90,0.5]];
  const G={};const ok=(x,z)=>{const gk=Math.floor(x/3.4)+','+Math.floor(z/3.4);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const l=G[(Math.floor(x/3.4)+a)+','+(Math.floor(z/3.4)+b)];if(l)for(const p of l)if(Math.hypot(p[0]-x,p[1]-z)<3.4)return false}(G[gk]=G[gk]||[]).push([x,z]);return true};
  for(const[x0,z0,x1,z1,den]of FR){const area=(x1-x0)*(z1-z0),n=area/14*den;for(let t=0;t<n*1.6&&L.length<MAXT;t++){const x=x0+r()*(x1-x0),z=z0+r()*(z1-z0);if(Math.abs(x)>HALF-3||Math.abs(z)>HALF-3||forestBad(x,z))continue;if(ok(x,z))L.push([x,z,0.75+r()*0.55,r()*6])}}
  for(let t=0;t<900&&L.length<MAXT;t++){const x=(r()-.5)*(SIZE-8),z=(r()-.5)*(SIZE-8);if(forestBad(x,z)||r()<0.7)continue;if(ok(x,z))L.push([x,z,0.7+r()*0.6,r()*6])}
  TRE.n=L.length;for(const k of['x','z','y','s','r','st','th','om','dx','dz','pf','root','stump','sp','sx','sz','sy'])TRE[k]=new Float32Array(TRE.n);
  L.forEach(([x,z,s,rr],i)=>{TRE.x[i]=x;TRE.z[i]=z;TRE.s[i]=s;TRE.r[i]=rr});
  const fol=[];for(let i=0;i<3;i++){const c=new THREE.ConeGeometry(1.35-i*0.33,2.1,7);c.translate(0,7.3+i*1.25,0);fol.push(c.toNonIndexed())}
  const pos=[],nrm=[];for(const g of fol){pos.push(...g.attributes.position.array);nrm.push(...g.attributes.normal.array)}
  const folG=new THREE.BufferGeometry();folG.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));folG.setAttribute('normal',new THREE.Float32BufferAttribute(nrm,3));
  const trG=new THREE.CylinderGeometry(0.12,0.3,10.2,7);trG.translate(0,5.1,0);
  const mk=(g,m,n=TRE.n)=>{const im=new THREE.InstancedMesh(g,m,n);im.castShadow=im.receiveShadow=true;scene.add(im);return im};
  TRE.f=mk(folG,TOON('#ffffff'));TRE.t=mk(trG,TOON('#7a4a2a'));TRE.fo=mk(folG,OUTT);TRE.to=mk(trG,OUTT);TRE.fo.castShadow=TRE.to.castShadow=false;
  const c=new THREE.Color();for(let i=0;i<TRE.n;i++){c.copy(lin('#2f9a3e')).multiplyScalar(0.8+0.35*Math.abs(Math.sin(TRE.r[i]*7)));TRE.f.setColorAt(i,c)}
  // kök plakası (sökülmüş ağaç / kök topu) ve kütük geometrileri
  const merge=gs=>{const p=[],n=[];for(let g of gs){g=g.index?g.toNonIndexed():g;p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array)}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));return G};
  const rp=[];{const s=new THREE.SphereGeometry(1,8,6);s.scale(1.05,1.05,0.42);rp.push(s)}for(let q=0;q<7;q++){const a=q/7*6.28,cg=new THREE.CylinderGeometry(0.05,0.13,1.2,5);cg.rotateZ(Math.PI/2);cg.translate(0.95,0,0);cg.rotateZ(a);rp.push(cg)}
  TRE.rootG=merge(rp);
  const sp=[];{const c=new THREE.CylinderGeometry(0.26,0.32,0.55,9);c.translate(0,0.22,0);sp.push(c)}for(let q=0;q<5;q++){const a=q/5*6.28,cg=new THREE.CylinderGeometry(0.04,0.12,0.9,5);cg.rotateZ(1.25);cg.translate(Math.cos(0)*0.45,0.02,0);cg.rotateY(a);sp.push(cg)}
  {const top=new THREE.CylinderGeometry(0.25,0.25,0.02,9);top.translate(0,0.5,0);sp.push(top)}TRE.stumpG=merge(sp);
  TRE.ri=mk(TRE.rootG,TOON('#6b4a30'));TRE.ri.count=TRE.n;TRE.si=mk(TRE.stumpG,TOON('#8a6440'));TRE.ri.frustumCulled=TRE.si.frustumCulled=false;
  // kök topları (sökülmüş kütükler) ve tomruk yığınları
  TRE.rb=[];TRE.rbi=mk(TRE.rootG,TOON('#5d4028'),300);TRE.rbi.count=0;TRE.rbi.frustumCulled=false;
  TRE.logs=[];TRE.li=mk((()=>{const g=new THREE.CylinderGeometry(0.17,0.19,4.2,8);g.rotateZ(Math.PI/2);return g})(),TOON('#8a5a34'),900);TRE.li.count=0;TRE.li.frustumCulled=false}
// ızgara: temas sorgusu yakın ağaçlara bakar
const TGC=10,TGN=Math.ceil(SIZE/TGC)+2,TGR=Array.from({length:TGN*TGN},()=>[]);const tgCell=(x,z)=>Math.max(0,Math.min(TGN-1,Math.floor((x+HALF)/TGC)+1))+Math.max(0,Math.min(TGN-1,Math.floor((z+HALF)/TGC)+1))*TGN;
TRE.cell=new Int32Array(TRE.n).fill(-1);
function tgSet(i){const c=tgCell(TRE.x[i],TRE.z[i]);if(c===TRE.cell[i])return;if(TRE.cell[i]>=0){const l=TGR[TRE.cell[i]],q=l.indexOf(i);if(q>=0)l.splice(q,1)}TGR[c].push(i);TRE.cell[i]=c}
function tgNear(x,z,fn){const ci=Math.floor((x+HALF)/TGC)+1,cj=Math.floor((z+HALF)/TGC)+1;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const i=ci+a,j=cj+b;if(i<0||j<0||i>=TGN||j>=TGN)continue;for(const t of TGR[j*TGN+i])if(fn(t)===false)return}}
const _tq=new THREE.Quaternion(),_tq2=new THREE.Quaternion(),_ta=new V3(),_tm=new THREE.Matrix4(),_ts=new V3(),_tp=new V3(),Z16=new THREE.Matrix4().makeScale(0,0,0);
function treeMat(i){if(TRE.st[i]===3){for(const m of[TRE.f,TRE.t,TRE.fo,TRE.to,TRE.ri])m.setMatrixAt(i,Z16)}
  else{_tq2.setFromAxisAngle(UP,TRE.r[i]);_ta.set(TRE.dz[i],0,-TRE.dx[i]);if(_ta.lengthSq()<1e-6)_ta.set(1,0,0);_ta.normalize();_tq.setFromAxisAngle(_ta,TRE.th[i]).multiply(_tq2);
    const s=TRE.s[i],lift=TRE.root[i]?0.55*s*Math.sin(TRE.th[i]):0;_ts.set(s,s*(0.9+0.3*Math.sin(TRE.r[i]*3)),s);_tp.set(TRE.x[i],TRE.y[i]-0.2+lift,TRE.z[i]);_tm.compose(_tp,_tq,_ts);for(const m of[TRE.f,TRE.t,TRE.fo,TRE.to])m.setMatrixAt(i,_tm);
    if(TRE.root[i]){_tq.setFromAxisAngle(_ta,TRE.th[i]-Math.PI/2).multiply(_tq2);_ts.setScalar(s*0.95);_tm.compose(_tp,_tq,_ts);TRE.ri.setMatrixAt(i,_tm)}else TRE.ri.setMatrixAt(i,Z16)}
  if(TRE.stump[i]){_tq.setFromAxisAngle(UP,TRE.r[i]);_ts.setScalar(TRE.s[i]);_tp.set(TRE.sx[i],TRE.sy[i]-0.05,TRE.sz[i]);_tm.compose(_tp,_tq,_ts);TRE.si.setMatrixAt(i,_tm)}else TRE.si.setMatrixAt(i,Z16)}
function treesUpd(){for(const m of[TRE.f,TRE.t,TRE.fo,TRE.to,TRE.ri,TRE.si])m.instanceMatrix.needsUpdate=true}
function placeTrees(){for(let i=0;i<TRE.n;i++){TRE.st[i]=0;TRE.th[i]=0;TRE.om[i]=0;TRE.dx[i]=1;TRE.dz[i]=0;TRE.root[i]=0;TRE.stump[i]=0;TRE.sp[i]=0;TRE.y[i]=T.sample(TRE.x[i],TRE.z[i]);tgSet(i);treeMat(i)}
  TRE.rb.length=0;TRE.logs.length=0;rbDraw();logDraw();treesUpd()}
function holeAt(x,z,dep,r){const i0=Math.round((x-r+HALF)/DX),i1=Math.round((x+r+HALF)/DX),j0=Math.round((z-r+HALF)/DX),j1=Math.round((z+r+HALF)/DX);let v=0;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(i<1||j<1||i>=N-1||j>=N-1)continue;const k=j*N+i,d=Math.hypot(-HALF+i*DX-x,-HALF+j*DX-z);if(d>r)continue;const c=dep*(1-d/r)**0.7,nh=Math.max(T.b[k],T.h[k]-c);v+=(T.h[k]-nh)*DX*DX;T.h[k]=nh;T.c[k]=0;LI[k]=nh;LD[k]=1;T.m[k]=0.2;T.touch(k)}
  for(let q=0;q<6;q++){const a=q*1.05;T.deposit(x+Math.cos(a)*(r+0.5),z+Math.sin(a)*(r+0.5),v*1.2/6,0.2)}}
// temas: dik ağaç düşer (gövde kökünden sökülür), kütük zorlanınca çıkar, yatan gövdeyi ve kök topunu makine iter
function treePoint(x,y,z,cx,cz,mvx,mvz,pull=0){tgNear(x,z,i=>{const dx=x-TRE.x[i],dz=z-TRE.z[i],s=TRE.s[i],yb=TRE.y[i];
  if(TRE.st[i]===0){if(Math.abs(dx)<1.2&&Math.abs(dz)<1.2&&Math.hypot(dx,dz)<0.32*s+0.2&&y>yb-0.3&&y<yb+TH0*s){let fx=TRE.x[i]-cx,fz=TRE.z[i]-cz;const m=Math.hypot(fx,fz)||1;TRE.dx[i]=fx/m;TRE.dz[i]=fz/m;TRE.st[i]=1;TRE.th[i]=Math.max(0.03,TRE.th[i]);TRE.om[i]=0.4;TRE.root[i]=1;SND.roots()}}
  else if(TRE.st[i]===2&&(mvx||mvz)&&y<yb+1.3&&TRE.pf[i]!==STEPN){const ux=TRE.dx[i],uz=TRE.dz[i],L=TH0*0.95*s,t=Math.max(-0.8,Math.min(L,dx*ux+dz*uz)),ex_=dx-ux*t,ez=dz-uz*t;
    if(Math.hypot(ex_,ez)<0.45*s+0.25){TRE.pf[i]=STEPN;TRE.x[i]+=mvx;TRE.z[i]+=mvz;TRE.y[i]=T.sample(TRE.x[i],TRE.z[i]);tgSet(i);treeMat(i);TRE.dirty=true}}
  if(TRE.stump[i]&&pull>0){const sx=x-TRE.sx[i],sz=z-TRE.sz[i];if(Math.hypot(sx,sz)<0.75*s+0.3&&y<TRE.sy[i]+0.7&&y>TRE.sy[i]-0.9){TRE.sp[i]+=pull;if(Math.random()<0.15){SND.crack();shk(MACH,(Math.random()-.5)*0.02,(Math.random()-.5)*0.02,0.01)}
    if(TRE.sp[i]>=1){TRE.stump[i]=0;const a=Math.atan2(TRE.sz[i]-cz,TRE.sx[i]-cx);rbAdd(TRE.sx[i]+Math.cos(a)*0.8,TRE.sz[i]+Math.sin(a)*0.8,s,TRE.r[i]);holeAt(TRE.sx[i],TRE.sz[i],0.55*s,1.1*s);dust(TRE.sx[i],TRE.sy[i]+0.5,TRE.sz[i],1);SND.thud();treeMat(i);TRE.dirty=true;ECO.stumps=(ECO.stumps||0)+1;toast('Kütük kökleriyle söküldü')}}}});
  for(const R of TRE.rb){if((mvx||mvz)&&R.pf!==STEPN&&Math.hypot(x-R.x,z-R.z)<1.1*R.s&&y<R.y+1.3){R.pf=STEPN;R.x+=mvx;R.z+=mvz;R.y=T.sample(R.x,R.z)+0.35*R.s;R.ry+=(Math.random()-.5)*0.1;TRE.rbD=true}}}
function rbAdd(x,z,s,r){if(TRE.rb.length>=300)TRE.rb.shift();TRE.rb.push({x,z,s,y:T.sample(x,z)+0.35*s,ry:r,pf:-1});TRE.rbD=true}
function rbDraw(){let n=0;for(const R of TRE.rb){_tq.setFromEuler(new THREE.Euler(Math.PI/2*0.85,R.ry,0));_ts.setScalar(R.s*0.9);_tp.set(R.x,R.y,R.z);_tm.compose(_tp,_tq,_ts);TRE.rbi.setMatrixAt(n++,_tm)}TRE.rbi.count=n;TRE.rbi.instanceMatrix.needsUpdate=true;TRE.rbD=false}
function logDraw(){let n=0;for(const l of TRE.logs){if(n>=900)break;_tq.setFromAxisAngle(UP,l.a);_ts.set(l.s,1,1);_tp.set(l.x,l.y,l.z);_tm.compose(_tp,_tq,_ts);TRE.li.setMatrixAt(n++,_tm)}TRE.li.count=n;TRE.li.instanceMatrix.needsUpdate=true}
function treeStep(dt){let ch=TRE.dirty;TRE.dirty=false;for(let i=0;i<TRE.n;i++){if(TRE.st[i]!==1)continue;ch=true;
  TRE.om[i]+=(3*9.81/(2*TH0*0.9*TRE.s[i]))*Math.sin(TRE.th[i])*dt;TRE.th[i]+=TRE.om[i]*dt;
  if(TRE.th[i]>=1.48){TRE.th[i]=1.48;TRE.st[i]=2;const L=TH0*0.75*TRE.s[i];SND.thud();for(let q=0;q<4;q++)dust(TRE.x[i]+TRE.dx[i]*L*(0.4+q*0.2),TRE.y[i]+0.3,TRE.z[i]+TRE.dz[i]*L*(0.4+q*0.2),0.9);
    if(TRE.root[i])holeAt(TRE.x[i]-TRE.dx[i]*0.3,TRE.z[i]-TRE.dz[i]*0.3,0.5*TRE.s[i],1.1*TRE.s[i]);if(TRE.cut&&TRE.cut===i+1){TRE.cut=0;HVQ.fell=i}}treeMat(i)}
  if(ch)treesUpd();if(TRE.rbD)rbDraw()}

