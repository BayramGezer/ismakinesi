/* ---------- Gece modu: ay ışığı, yıldızlar, farlar, çalışma lambaları, ışık hüzmeleri, sokak lambaları, yanan pencereler ---------- */
const NG={on:false,k:0,mats:null,beams:{},spots:[],win:null,glow:[],t:0};
function ngCollect(){if(NG.mats)return;NG.mats=[];const seen=new Set();scene.traverse(o=>{const m=o.material;if(!m||Array.isArray(m)||seen.has(m)||!m.emissive)return;seen.add(m);const e=m.emissive,L=e.r+e.g+e.b;
  if(m.emissiveIntensity>0.2&&L>0.25)NG.mats.push({m,b:m.emissiveIntensity,beacon:e.r>0.5&&e.g<0.35&&e.b<0.1})})}
const NGLIGHT={ex:[upperRef,[1.3,1.95,-0.75],[1,-0.25,0]],dz:['dz',[2.6,2.7,0],[1,-0.3,0]],tr:['tr',[4.3,1.9,0],[1,-0.12,0]],mt:['mt',[6.75,1.5,0],[1,-0.1,0]],sh:['sh',[0.4,3.3,-0.6],[1,-0.3,0]],gd:['gd',[4.9,1.12,0],[1,-0.15,0]],
  dr:['dr',[1.6,2.95,-0.65],[1,-0.3,0]],ch:['ch',[3.6,1.2,0],[1,-0.12,0]],pv:['pv',[0.3,3.0,0],[1,-0.4,0]],rl:['rl',[0.8,3.6,0],[1,-0.35,0]],pk:['pk',[2.55,1.0,0],[1,-0.08,0]],hv:['hv',[2.9,3.25,0.4],[1,-0.3,0]],wl:['wl',[0.9,2.45,0],[1,-0.25,0]],lb:['lb',[3.6,1.0,0],[1,-0.08,0]],tk:['tk',[2.25,1.6,0],[1,-0.12,0]],fl:['fl',[0.45,2.05,0],[1,-0.3,0]]};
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
function toggleNight(){NG.on=!NG.on;for(const k of MORD)LT.hd[k]=NG.on;ngInit();if(NG.on){ngWindows();if(!NG.env)NG.env=scene.environment;scene.environment=null}else if(NG.env)scene.environment=NG.env;$('bNight').textContent=NG.on?'☀️ Gündüz (N)':'🌙 Gece (N)';toast(NG.on?'Gece modu: farlar ve çalışma lambaları açık':'Gündüz modu')}
const DAYC={fog:lin('#c9e4f6'),hemi:0.75,sun:1.75,sunC:lin('#fff4e0')},NIGHTC={fog:lin('#070d1a'),hemi:0.1,sun:0.2,sunC:lin('#9fb6ff')};let HEMI=null;
scene.traverse(o=>{if(o.isHemisphereLight)HEMI=o});
const _nc=new THREE.Color();
function ngFrame(dt){const tg=NG.on?1:0;NG.k+=Math.max(-dt*0.8,Math.min(dt*0.8,tg-NG.k));const k=NG.k,s=k*k*(3-2*k);NG.t+=dt;
  envApply(s);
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

