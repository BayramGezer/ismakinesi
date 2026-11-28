/* ==================== v0.18: belden kırma ön yükleyici, gece modu ==================== */
/* ---------- Ön yükleyici (CAT 966 sınıfı: ~23 t, 225 kW, dingil mesafesi 3.55 m, 4.2 m³ kova, 1.64 m lastik) ---------- */
const WL_CAP=4.2;
function wlModel(g){const Y=M('#f2b21b'),YD=M('#c98d0c'),CP=M('#26282d'),W=g.userData.W,LT=M('#fff6c9',0,0,{emissive:lin('#fff3b0'),emissiveIntensity:0.6});
  const add=(par,x,z,r,w)=>{const wg=new THREE.Group();wg.position.set(x,r,z);par.add(wg);const sp=new THREE.Group();wg.add(sp);cyl(r,w,RUBBER,sp,0,0,0,'z',24);
    for(let i=0;i<18;i++){const a=i/18*6.28;for(const h of[-1,1]){const l=box(0.15,0.08,w*0.48,RUBBER,sp,Math.cos(a)*r,Math.sin(a)*r,h*w*0.24);l.rotation.z=a;l.rotation.x=h*0.45;l.noOutline=true}}
    cyl(r*0.58,w+0.02,Y,sp,0,0,0,'z',14);cyl(r*0.25,w+0.05,DARK,sp,0,0,0,'z',10);W.push({g:wg,s:sp,front:false,r});return wg};
  // arka şasi: motor kaputu (arkaya doğru alçalan), radyatör ızgarası, karşı ağırlık, arka aks
  box(3.9,0.55,1.15,DARK,g,-2.15,1.0,0);for(const s of[-1,1]){add(g,-1.78,s*1.12,0.82,0.62);const f=box(1.7,0.08,0.72,YD,g,-1.78,1.74,s*1.12);box(0.08,0.4,0.72,YD,g,-2.6,1.56,s*1.12)}
  ext([[-1.85,1.3],[-4.0,1.3],[-4.12,2.2],[-3.9,2.38],[-1.9,2.55]],1.55,Y,g,0,0.06);for(let i=0;i<5;i++)for(const s of[-1,1])box(1.4,0.03,0.02,DARK,g,-3.0,1.55+i*0.15,s*0.79);
  box(0.08,0.85,1.4,DARK,g,-4.16,1.8,0);for(let i=0;i<6;i++)box(0.03,0.05,1.36,Y,g,-4.2,1.45+i*0.13,0);box(0.45,0.75,2.35,YD,g,-4.3,1.0,0);
  for(const s of[-1,1]){const l=box(0.05,0.12,0.25,M('#d32f2f',0,0,{emissive:lin('#a00000'),emissiveIntensity:0.5}),g,-4.54,1.25,s*0.9);l.noOutline=true;const w=box(0.06,0.14,0.26,LT,g,-4.15,2.3,s*0.6);w.noOutline=true}
  cyl(0.08,0.75,DARK,g,-2.3,2.9,0.45,null,10);cyl(0.13,0.5,YD,g,-2.6,2.78,-0.45,null,10);box(0.6,0.5,0.6,DARK,g,-0.15,1.15,0);cyl(0.18,0.9,STEEL,g,0,1.15,0,null,10);
  // kabin: mafsalın hemen arkasında, geniş camlı
  {const x0=-1.75,x1=-0.25,cx=(x0+x1)/2,yb=1.85,yt=3.6;rbox(1.6,0.3,1.95,0.05,Y,g,cx,yb,0);
    for(const x of[x0+0.05,x1-0.05])for(const z of[-0.92,0.92])box(0.07,yt-yb,0.07,CP,g,x,(yb+yt)/2+0.1,z).noOutline=true;
    rbox(1.8,0.14,2.15,0.05,Y,g,cx,yt+0.08,0).noOutline=true;{const w=box(0.03,yt-yb-0.35,1.8,GLASS,g,x1-0.02,(yb+yt)/2+0.12,0);w.rotation.z=0.05}
    box(1.35,yt-yb-0.4,0.02,GLASS,g,cx,(yb+yt)/2+0.15,0.93);box(1.35,yt-yb-0.4,0.02,GLASS,g,cx,(yb+yt)/2+0.15,-0.93);box(0.02,1.0,1.7,GLASS,g,x0,(yb+yt)/2+0.3,0);
    box(0.45,0.5,0.5,DARK,g,cx-0.25,yb+0.5,0);for(const s of[-1,1]){const l=box(0.07,0.12,0.24,LT,g,x1+0.08,yt+0.05,s*0.7);l.noOutline=true;const r_=box(0.07,0.12,0.24,LT,g,x0-0.08,yt+0.05,s*0.7);r_.noOutline=true;cyl(0.015,0.5,DARK,g,x1+0.15,yt-0.3,s*1.15,'z',5)}
    {const b=box(0.14,0.14,0.14,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),g,cx-0.4,yt+0.22,-0.6);b.noOutline=true}
    for(let q=0;q<4;q++)box(0.36,0.05,0.24,STEEL,g,-1.1,0.55+q*0.36,-1.32);cyl(0.02,1.4,M('#e9e3d2'),g,-1.35,1.6,-1.25,null,5)}
  // ön şasi: kule, ön aks, çamurluklar; kollar ve kova bu gruba bağlı (mafsalla döner)
  const fr=new THREE.Group();g.add(fr);g.userData.fr=fr;
  box(2.4,0.6,1.1,DARK,fr,1.2,1.0,0);for(const s of[-1,1]){box(0.55,1.55,0.24,DARK,fr,0.6,1.65,s*0.55);add(fr,1.78,s*1.12,0.82,0.62);const f=box(1.4,0.08,0.72,YD,fr,1.9,1.74,s*1.12);f.rotation.z=-0.12}
  {const l1=box(0.06,0.14,0.28,LT,fr,0.85,2.45,0.35);l1.noOutline=true;const l2=box(0.06,0.14,0.28,LT,fr,0.85,2.45,-0.35);l2.noOutline=true}
  const arm=new THREE.Group();arm.position.set(0.6,2.15,0);fr.add(arm);for(const s of[-1,1])box(3.35,0.38,0.22,Y,arm,1.65,0,s*0.62);cyl(0.13,1.25,Y,arm,1.55,0,0,'z',10);
  const bell=box(0.9,0.22,0.2,YD,arm,1.25,0.45,0);bell.rotation.z=0.5;
  const bk=new THREE.Group();bk.position.set(3.3,0,0);arm.add(bk);
  const P=[[-0.32,0.85],[-0.32,-0.05],[-0.16,-0.36],[0.1,-0.5],[1.05,-0.5]];for(let i=0;i<P.length-1;i++)seg(P[i],P[i+1],0.07,3.1,Y,bk);
  for(const s of[-1,1])ext([[-0.32,0.85],[-0.32,-0.05],[-0.16,-0.36],[0.1,-0.5],[1.05,-0.5],[0.9,-0.2],[0.25,0.55]],0.06,Y,bk,s*1.55,0.01);
  box(0.26,0.06,3.15,STEEL,bk,0.98,-0.5,0);for(let i=0;i<9;i++)box(0.2,0.06,0.1,STEEL,bk,1.18,-0.5,-1.4+i*0.35);box(0.08,0.32,3.1,YD,bk,-0.32,1.0,0);for(const z of[-0.45,0.45])box(0.25,0.3,0.12,DARK,bk,-0.42,0.65,z);
  const hm=TOON('#8a6a48'),heap=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),hm);heap.position.set(0.4,-0.22,0);heap.visible=false;heap.castShadow=true;bk.add(heap);
  const lc=[makeCyl(0.12,0.08),makeCyl(0.12,0.08)],tc=makeCyl(0.13,0.085);for(const c of[...lc,tc])outline(c.g);
  g.userData.wl={fr,arm,bk,heap,hm,lc,tc}}
const WLE=[];for(let z=-1.45;z<=1.46;z+=0.29)WLE.push(new V3(1.12,-0.5,z));
const WLF=[];for(const p of[[0.1,-0.53],[0.6,-0.53],[-0.16,-0.4],[-0.34,-0.05]])for(const z of[-1.4,0,1.4])WLF.push(new V3(p[0],p[1],z));
function wlPose(v){const w=v.g.userData.wl;w.arm.rotation.z=v.la;w.bk.rotation.z=v.bt-v.la;v.g.updateMatrixWorld(true)}
function wlDraw(v){const w=v.g.userData.wl;for(let i=0;i<2;i++){const s=i?1:-1;_p1.set(0.95,0.85,s*0.55);w.fr.localToWorld(_p1);_p2.set(1.55,-0.22,s*0.62);w.arm.localToWorld(_p2);placeCyl(w.lc[i],_p1,_p2,1.0)}
  _p1.set(0.95,0.55,0);w.arm.localToWorld(_p1);_p2.set(-0.4,0.7,0);w.bk.localToWorld(_p2);placeCyl(w.tc,_p1,_p2,1.1);
  const f=v.load/WL_CAP;w.heap.visible=f>0.02;if(w.heap.visible){const s=Math.cbrt(f);w.heap.scale.set(0.62*s+0.1,0.45*s+0.05,1.45*s+0.1);w.heap.position.set(0.38,-0.48+0.42*s,0);w.hm.color.copy(_pc.setRGB(...(v.mf>4?C3('#a8763e'):v.mf>1.3?C3('#8e8a82'):v.mf>0.5?C3('#b48a58'):C3('#7a5838'))))}}
function wlPen(v){let m=1e9;for(const p of WLF){_p1.copy(p).applyMatrix4(v.g.userData.wl.bk.matrixWorld);const k=T.near(_p1.x,_p1.z);if(k>=0&&T.c[k]>0.5)m=Math.min(m,_p1.y-T.h[k])}
  for(const p of WLE){_p1.copy(p).applyMatrix4(v.g.userData.wl.bk.matrixWorld);const k=T.near(_p1.x,_p1.z);if(k>=0&&T.c[k]>0.5)m=Math.min(m,_p1.y-T.h[k]+0.1)}return m}
function wlTool(v,u,dt){const w=v.g.userData.wl,rf=Math.max(0.35,v.rpm/v.maxR),la0=v.la,bt0=v.bt,on=v.eng===2;
  if(!v.pe){v.pe=WLE.map(()=>new V3());v.peOK=false}
  v.la=Math.max(-0.62,Math.min(0.92,v.la+(on?u.ax:0)*0.36*dt*rf));v.bt=Math.max(-0.9,Math.min(0.8,v.bt+(on?u.tl:0)*0.95*dt*rf));
  
  vPose(v);wlPose(v);let pen=wlPen(v);
  // kova zemine bastırıyorsa önce makinenin ön tarafı kalkar (arka aks etrafında), kalkamazsa hareket durur
  if(pen<-0.06&&(v.la<la0||v.bt!==bt0)){const l0=v.lift;for(let it=0;it<4&&pen<-0.06&&v.lift<0.15;it++){v.lift=Math.min(0.15,v.lift+(-pen-0.03)/5.4);vPose(v);wlPose(v);pen=wlPen(v)}
    if(pen<-0.06){v.lift=l0;v.la=la0;v.bt=bt0;vPose(v);wlPose(v)}}
  if(v.lift>0){const l0=v.lift;v.lift=Math.max(0,l0-0.6*dt);vPose(v);wlPose(v);if(wlPen(v)<-0.06){v.lift=l0;vPose(v);wlPose(v)}else if(v.lift===0&&l0>0.01){shk('wl',-0.05,0,0.04);sfx.hit(0.4,'truck')}}
  // kesme ve dolum: kesici kenar ileri itilirken önündeki malzemeyi alır; sıkı zeminde ince talaş
  let cutA=0,vp=0;const room=()=>WL_CAP-v.load,flat=v.bt>-0.3&&v.bt<0.5;
  _p2.set(1,0,0).transformDirection(w.bk.matrixWorld);const fx=_p2.x,fz=_p2.z;
  for(let q=0;q<WLE.length;q++){_p1.copy(WLE[q]).applyMatrix4(w.bk.matrixWorld);const pe=v.pe[q],dx=_p1.x-pe.x,dy=_p1.y-pe.y,dz=_p1.z-pe.z,fwd=(dx*fx+dz*fz)/dt;pe.copy(_p1);if(!v.peOK)continue;
    const k=T.near(_p1.x,_p1.z);if(k<0)continue;const h=T.h[k];if(h<=_p1.y)continue;
    const intact=T.c[k]>0.5;let rem=h-Math.max(_p1.y,T.b[k]);if(rem<=0)continue;
    if(intact){if(fwd<0.08||!flat||rem<0.035)continue;rem=Math.min(rem,0.06+0.05*Math.min(1,fwd))}
    else if(fwd<0.02&&!(v.bt>bt0+1e-4))continue;
    const mf=T.matF(k),sk=sigAt(k);T.h[k]-=rem;T.cp[k]=0;T.touch(k);let vol=rem*DX*DX*(intact?SWELL:1);cutA+=rem*DX*DX*sk*(intact?2.2:0.6);
    const take=Math.min(vol,Math.max(0,room()));if(take>0){v.mf=(v.mf*v.load+mf*take)/(v.load+take);v.load+=take;vol-=take}
    if(vol>1e-6)pushDep(_p1.x+fx*0.3,_p1.z+fz*0.3,fx,fz,vol,mf)}
  v.peOK=true;
  for(let q=0;q<WLE.length;q+=2)for(const f of[0.35,0.8]){_p1.copy(WLE[q]).applyMatrix4(w.bk.matrixWorld);const y=_p1.y,h=T.sample(_p1.x+fx*f,_p1.z+fz*f);if(h>y)vp+=Math.min(1.4,h-y)*0.58*0.45}
  const spd=Math.max(0.3,Math.abs(v.v));v.fres=vp*1700*9.81*0.55+cutA/(spd*dt)*0.002*1e3;if(v.la!==la0||v.bt!==bt0)v.pow=Math.max(v.pow,0.45);if(pen<0&&v.v>0.05)v.fres+=60e3;
  // boşaltma: kova öne yatınca yük kenardan akar (topaklar kamyon kasasına ya da yere düşer)
  const tip=-v.bt;if(v.load>0.01&&tip>0.15){const out=Math.min(v.load,(tip-0.1)*2.4*dt*(0.4+v.load/WL_CAP));v.load-=out;v.acc=(v.acc||0)+out;
    while(v.acc>=0.11){v.acc-=0.11;const q=(Math.random()*WLE.length)|0;_p1.copy(WLE[q]).applyMatrix4(w.bk.matrixWorld);_p1.y-=0.15;const r=0.24+Math.random()*0.06;
      if(addChunk(_p1.x+fx*0.25,_p1.y,_p1.z+fz*0.25,v.mf,fx*0.6+Math.cos(v.yaw)*v.v,-0.4,fz*0.6-Math.sin(v.yaw)*v.v,r,0)<0){const c=bedLocalAny(_p1.x,_p1.y-1,_p1.z);if(c){useTruck(c);Bed.deposit(_bx,_bz,0.11,v.mf)}else T.deposit(_p1.x,_p1.z,0.11,v.mf)}}
    if(Math.random()<0.3)dust(_p1.x,_p1.y-0.5,_p1.z,0.5)}
  wlDraw(v)}

/* ---------- Gece modu: ay ışığı, yıldızlar, farlar, çalışma lambaları, ışık hüzmeleri, sokak lambaları, yanan pencereler ---------- */
const NG={on:false,k:0,mats:null,beams:{},spots:[],win:null,glow:[],t:0};
function ngCollect(){if(NG.mats)return;NG.mats=[];const seen=new Set();scene.traverse(o=>{const m=o.material;if(!m||Array.isArray(m)||seen.has(m)||!m.emissive)return;seen.add(m);const e=m.emissive,L=e.r+e.g+e.b;
  if(m.emissiveIntensity>0.2&&L>0.25)NG.mats.push({m,b:m.emissiveIntensity,beacon:e.r>0.5&&e.g<0.35&&e.b<0.1})})}
const NGLIGHT={ex:[upperRef,[1.3,1.95,-0.75],[1,-0.25,0]],dz:['dz',[2.6,2.7,0],[1,-0.3,0]],tr:['tr',[4.3,1.9,0],[1,-0.12,0]],mt:['mt',[6.75,1.5,0],[1,-0.1,0]],sh:['sh',[0.4,3.3,-0.6],[1,-0.3,0]],gd:['gd',[4.9,1.12,0],[1,-0.15,0]],
  dr:['dr',[1.6,2.95,-0.65],[1,-0.3,0]],ch:['ch',[3.6,1.2,0],[1,-0.12,0]],pv:['pv',[0.3,3.0,0],[1,-0.4,0]],rl:['rl',[0.8,3.6,0],[1,-0.35,0]],pk:['pk',[2.55,1.0,0],[1,-0.08,0]],hv:['hv',[2.9,3.25,0.4],[1,-0.3,0]],wl:['wl',[0.9,2.45,0],[1,-0.25,0]]};
function upperRef(){return upper}
function ngGroup(id){const e=NGLIGHT[id];if(!e)return null;if(typeof e[0]==='function')return e[0]();if(id==='hv'||id==='wl')return VEH[id].g.userData.fr;return MGRP()[id]}
function ngLights(){for(let i=0;i<2;i++){const s=new THREE.SpotLight(lin('#fff1cc'),0,60,0.55,0.55,1.2);s.castShadow=false;scene.add(s,s.target);NG.spots.push(s)}
  NG.work=new THREE.PointLight(lin('#ffe9c4'),0,26,1.6);scene.add(NG.work)}
ngLights();
function ngInit(){if(NG.bgeo)return;
  const bg=new THREE.CylinderGeometry(0.15,3.2,14,16,1,true);bg.translate(0,-7,0);bg.rotateZ(Math.PI/2);NG.bgeo=bg;
  NG.bmat=new THREE.MeshBasicMaterial({color:lin('#fff3c8'),transparent:true,opacity:0.07,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
  NG.pool=new THREE.MeshBasicMaterial({color:lin('#ffe8b0'),transparent:true,opacity:0.16,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
  const gt=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,240,200,1)');g.addColorStop(0.3,'rgba(255,220,150,.5)');g.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
  NG.gmat=new THREE.SpriteMaterial({map:gt,color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0});
  for(let x=-98;x<=20;x+=18)for(const s of[-1,1]){const z=112+s*4.4,y=T.sample(x,z),sp=new THREE.Sprite(NG.gmat);sp.position.set(x,y+4.8,z-s*0.8);sp.scale.setScalar(2.2);scene.add(sp);NG.glow.push(sp);
    const pl=new THREE.Mesh(new THREE.CircleGeometry(4.5,20),NG.pool);pl.rotation.x=-Math.PI/2;pl.position.set(x,y+0.08,z-s*0.8);pl.visible=false;scene.add(pl);NG.glow.push(pl)}
  ngCollect()}
function ngWindows(){if(!NG.win){let n=0;for(const b of BLD)for(let q=0;q<b.t.length;q++)if(b.t[q]===3)n++;NG.win=new THREE.InstancedMesh(new THREE.BoxGeometry(VS*1.01,VS*0.8,VS*1.01),new THREE.MeshBasicMaterial({color:lin('#ffd27a'),fog:true}),n);NG.win.frustumCulled=false;scene.add(NG.win)}
  let n=0;const o=_bo;for(const b of BLD)for(let q=0;q<b.t.length;q++){if(b.t[q]!==3||!b.alive[q])continue;if(((q*2654435761)>>>0)%5===0)continue;bPos(b,q,o.position);o.rotation.set(0,Math.atan2(b.s,b.c),0);o.scale.setScalar(1);o.updateMatrix();NG.win.setMatrixAt(n++,o.matrix)}
  NG.win.count=n;NG.win.instanceMatrix.needsUpdate=true}
function toggleNight(){NG.on=!NG.on;ngInit();if(NG.on){ngWindows();if(!NG.env)NG.env=scene.environment;scene.environment=null}else if(NG.env)scene.environment=NG.env;$('bNight').textContent=NG.on?'☀️ Gündüz (N)':'🌙 Gece (N)';toast(NG.on?'Gece modu: farlar ve çalışma lambaları açık':'Gündüz modu')}
const DAYC={fog:lin('#c9e4f6'),hemi:0.75,sun:1.75,sunC:lin('#fff4e0')},NIGHTC={fog:lin('#070d1a'),hemi:0.1,sun:0.2,sunC:lin('#9fb6ff')};let HEMI=null;
scene.traverse(o=>{if(o.isHemisphereLight)HEMI=o});
const _nc=new THREE.Color();
function ngFrame(dt){const tg=NG.on?1:0;if(NG.k===tg&&!NG.on)return;NG.k+=Math.max(-dt*0.8,Math.min(dt*0.8,tg-NG.k));const k=NG.k,s=k*k*(3-2*k);NG.t+=dt;
  skyMat.uniforms.night.value=s;scene.fog.color.copy(_nc.copy(DAYC.fog).lerp(NIGHTC.fog,s));scene.fog.near=70-40*s;scene.fog.far=300-120*s;
  if(HEMI)HEMI.intensity=DAYC.hemi+(NIGHTC.hemi-DAYC.hemi)*s;sunL.intensity=DAYC.sun+(NIGHTC.sun-DAYC.sun)*s;sunL.color.copy(_nc.copy(DAYC.sunC).lerp(NIGHTC.sunC,s));
  if(!NG.mats)return;for(const e of NG.mats){e.m.emissiveIntensity=e.b*(1+s*(e.beacon?3*(0.5+0.5*Math.sin(NG.t*7)):2.6))}
  NG.gmat.opacity=s*0.9;for(const p of NG.glow)if(p.isMesh)p.visible=s>0.05;if(NG.win)NG.win.visible=s>0.3;
  // aktif makinenin farları (gerçek ışık) ve tüm makinelerin hüzmeleri
  const id=MACH,G=ngGroup(id),L=NGLIGHT[id];
  for(let i=0;i<2;i++){const sp=NG.spots[i];sp.intensity=s*3.2;if(G&&L){_p1.set(L[1][0],L[1][1],L[1][2]+(i?0.6:-0.6));G.localToWorld(_p1);sp.position.copy(_p1);_p2.set(L[1][0]+L[2][0]*10,L[1][1]+L[2][1]*10,L[1][2]+(i?2.4:-2.4));G.localToWorld(_p2);sp.target.position.copy(_p2)}}
  if(G&&L){_p1.set(L[1][0]-1.2,L[1][1]+1.6,L[1][2]);G.localToWorld(_p1);NG.work.position.copy(_p1)}NG.work.intensity=s*1.4;
  for(const k_ of MORD){const g=ngGroup(k_);let b=NG.beams[k_];if(!g)continue;if(!b){b=new THREE.Mesh(NG.bgeo,NG.bmat);const e=NGLIGHT[k_];b.position.set(e[1][0],e[1][1],e[1][2]);b.rotation.z=Math.atan2(e[2][1],e[2][0]);b.renderOrder=5;g.add(b);NG.beams[k_]=b}
    b.visible=s>0.05&&ACT[k_]&&((MOBJ()[k_].eng??2)===2)}
  NG.bmat.opacity=0.07*s;wMesh.material.emissiveIntensity=0.4*(1-0.8*s);if(s>0.3&&frameN%120===0)ngWindows()}
$('bNight').onclick=()=>{toggleNight();$('c').focus()};
