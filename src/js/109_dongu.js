/* ---------- Döngü ---------- */
function size(){renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
addEventListener('resize',size);size();
syncRows(T,tMesh,tColor,0,0,N-1);T.dj0=1e9;T.dj1=-1;updGrass();updClods();
dzPose();shPose();gdPose();v15Init();v16Init();for(const c of TRUCKS){useTruck(c);trkPose()}useTruck(TRUCKS[0]);TACT=TRUCKS.slice();placeRocks();
pose();for(const t of TEETH)t.p.copy(t.l).applyMatrix4(bkG.matrixWorld);for(const p of PLOW)p.p.copy(p.l).applyMatrix4(p.f.matrixWorld);
let PB0=1e9,PB1=-1,last=performance.now(),acc=0,frameN=0,GRD=true,GK0=0,GK1=N*N;const H=1/120;
// çarpma sarsıntısı: makine gövdesi yay-sönüm gibi kısa salınır (görsel; fizik pozunu bozmaz)
const SHK={ex:{p:0,vp:0,r:0,vr:0,y:0,vy:0},dz:{p:0,vp:0,r:0,vr:0,y:0,vy:0},tr:{p:0,vp:0,r:0,vr:0,y:0,vy:0},sh:{p:0,vp:0,r:0,vr:0,y:0,vy:0},mt:{p:0,vp:0,r:0,vr:0,y:0,vy:0},gd:{p:0,vp:0,r:0,vr:0,y:0,vy:0}};for(const id of VORD)SHK[id]={p:0,vp:0,r:0,vr:0,y:0,vy:0};SHK.ex2={p:0,vp:0,r:0,vr:0,y:0,vy:0};SHK.ex3={p:0,vp:0,r:0,vr:0,y:0,vy:0};
function shk(m,p,r,y){const s=SHK[m];s.vp+=p;s.vr+=r;s.vy+=y}
function shkStep(dt){for(const k in SHK){const s=SHK[k],w=k==='tr'?11:k==='mt'?7:k==='sh'?9:15,z=k==='tr'||k==='mt'?0.16:0.22;
  s.vp+=(-w*w*s.p-2*z*w*s.vp)*dt;s.p+=s.vp*dt;s.vr+=(-w*w*s.r-2*z*w*s.vr)*dt;s.r+=s.vr*dt;s.vy+=(-w*w*s.y-2*z*w*s.vy)*dt;s.y+=s.vy*dt;
  s.p=Math.max(-0.035,Math.min(0.035,s.p));s.r=Math.max(-0.035,Math.min(0.035,s.r));s.y=Math.max(-0.08,Math.min(0.08,s.y))}}
const SHM={ex:new THREE.Matrix4(),tr:new THREE.Matrix4(),mt:new THREE.Matrix4()},_shi=new THREE.Matrix4();let SHON=false;
function shakeOn(){const G=MGRP();
  for(const k in G){const g=G[k],s=SHK[k];if(SHM[k])_shi.copy(g.matrixWorld).invert();g.rotation.z+=s.p;g.rotation.x+=s.r;g.position.y+=s.y;g.updateMatrixWorld(true);if(SHM[k])SHM[k].copy(g.matrixWorld).multiply(_shi)}SHON=true}
function shakeOff(){const G=MGRP();for(const k in G){const g=G[k],s=SHK[k];g.rotation.z-=s.p;g.rotation.x-=s.r;g.position.y-=s.y;g.updateMatrixWorld(true)}SHON=false}
function frame(now){if(gfxSkip(now)){requestAnimationFrame(frame);return}const _f0=performance.now();const dt=Math.max(0,Math.min(0.05,(now-last)/1000));last=now;acc+=dt;let n=0;hits.bed=hits.ground=hits.rock=0;
  const _ps=performance.now();while(acc>=H&&n<8){step(H);acc-=H;n++}if(n>=8)acc=0;const _pms=performance.now()-_ps;
  // aktif bölgeler: makinelerin ve kamyonun çevresi; ara sıra tüm harita
  {const RB=MOBILE?34:46,ci=x=>Math.round((x+HALF)/DX),act=[],aw=k=>pwrAwake(k);if(ACT.ex&&aw('ex'))act.push([ex.x,ex.z]);if(ACT.dz&&aw('dz'))act.push([DZ.x,DZ.z]);for(const c of TACT)if(aw(c.id))act.push([c.TRK.x,c.TRK.z]);if(ACT.sh&&aw('sh'))act.push([SH.x,SH.z]);if(ACT.gd&&aw('gd'))act.push([GD.x,GD.z]);
    for(const[ax_,az]of act)T.relax(2,ci(ax_)-RB,ci(ax_)+RB,ci(az)-RB,ci(az)+RB);
    if(!PWR.quiet&&(!MOBILE||frameN%2===0)){const B=24,b0=((MOBILE?frameN>>1:frameN)*B)%N;T.relax(1,1,N-2,Math.max(1,b0),Math.min(N-2,b0+B))}for(const c of TACT)c.Bed.relax(2);
    if(T.dirty&&T.dj1>=T.dj0){const j0=T.dj0,j1=Math.min(T.dj1,j0+140);syncRows(T,tMesh,tColor,0,j0,j1);if(j1<T.dj1){T.dj0=j1+1;T.dirty=true}else{T.dj0=1e9;T.dj1=-1}GRD=true;GK0=Math.min(GK0,Math.max(0,j0)*N);GK1=Math.max(GK1,Math.min(N,j1+1)*N)}else T.dirty=false}for(const c of TACT)if(c.Bed.dirty)syncHF(c.Bed,c.bMesh,bColor,-0.03);
  soilMesh.visible=false;
  
  if(++frameN%4===0&&GRD){updGrass(GK0,GK1);updClods(GK0,GK1);GRD=false;GK0=1e9;GK1=-1}
  {const p=ex.mf>0.5?CS:CD;SOILM.color.setRGB(p[0],p[1],p[2])}
  for(const[st,a,b]of JOY){st.rotation.z=-(ex.u[a]||0)*0.35;st.rotation.x=(ex.u[b]||0)*0.35}
  shakeOn();if(ACT.ex){drawTracks();drawCyls()}if(ACT.dz){dzDrawTracks();dzDrawLinks()}if(ACT.gd)gdDrawLinks();for(const c of TACT){useTruck(c);trkDraw()}if(ACT.sh){shDrawTracks();shDrawCyls();shDrawLoad()}drawChunks();crumbs(dt);if(frameN%10===0)mudUpdate(dt*10);for(const c of TACT){useTruck(c);if(BMCD||frameN%6===1)updBMC()}if(MCD||frameN%6===3)updMC();drawDust(dt);exhaust(dt);drawSmoke(dt);{const VT=viewTruck();if(VT)useTruck(VT)}updateCam(dt);v15Frame(dt);v19Frame(dt);ngFrame2(dt);ovDraw();
  {const VT=viewTruck();if(VT)useTruck(VT);const p=curM();sunL.target.position.set(p.x,0,p.z);sunL.position.set(p.x+SUN.x*40,SUN.y*40,p.z+SUN.z*40)}
  audioUpdate(dt);hud();gfxFrame();if(!bpRender(dt))renderer.render(scene,camera);shakeOff();perfAdd(performance.now()-_f0,_pms);fizUpd();bkHeapDraw();requestAnimationFrame(frame)}
requestAnimationFrame(frame);
