/* ---------- Yaya mod ---------- */
const WALK={on:false,x:0,z:0,y:0,vy:0,yaw:0,ph:0,gnd:true,anc:null,pend:null};
const wkG=new THREE.Group();scene.add(wkG);wkG.visible=false;
{const VE=M('#ff7a1a'),SK=M('#e0b48c'),PA=M('#2f3a4c'),HH=M('#ffd21a'),BO=M('#3b2a1d');
  const legs=[];for(const s of[-1,1]){const l=new THREE.Group();l.position.set(0,0.92,s*0.11);wkG.add(l);box(0.15,0.86,0.16,PA,l,0,-0.43,0);box(0.26,0.1,0.15,BO,l,0.05,-0.87,0);legs.push(l)}
  box(0.26,0.6,0.42,VE,wkG,0,1.22,0);for(const s of[-1,1]){const b=box(0.27,0.05,0.43,M('#e8f0f0'),wkG,0,1.12+s*0.12,0);b.noOutline=true}
  const arms=[];for(const s of[-1,1]){const a=new THREE.Group();a.position.set(0,1.48,s*0.26);wkG.add(a);box(0.12,0.56,0.12,VE,a,0,-0.25,0);box(0.1,0.1,0.1,SK,a,0,-0.57,0);arms.push(a)}
  box(0.2,0.08,0.18,SK,wkG,0,1.56,0);rbox(0.22,0.24,0.22,0.06,SK,wkG,0,1.72,0);{const h=cyl(0.15,0.1,HH,wkG,0,1.86,0,null,12);cyl(0.19,0.025,HH,wkG,0.03,1.82,0,null,14)}
  wkG.userData={legs,arms};outline(wkG)}
function mHalf(id){return{ex:2.6*EXSC,ex2:2.6*(EXP&&EXP.s||1),ex3:2.6*(EXP3&&EXP3.s||1),dz:3.4,tr:5.6,mt:6.6,sh:6.5,gd:5.0}[id]||(VEH[id]?Math.max(-VEH[id].L0,VEH[id].L1):3)}
function walkBlock(x,z){const O=MOBJ();for(const id of MORD){if(!ACT[id])continue;const m=O[id],c=Math.cos(m.yaw),s=Math.sin(m.yaw),dx=x-m.x,dz=z-m.z,lx=dx*c-dz*s,lz=dx*s+dz*c,hw=VEH[id]?VEH[id].W+0.15:{ex:1.65*EXSC,ex2:1.65*(EXP&&EXP.s||1),ex3:1.65*(EXP3&&EXP3.s||1),dz:1.9,tr:1.5,mt:3.8,sh:4.5,gd:1.3}[id]||1.5;
  if(Math.abs(lx)<mHalf(id)*0.9+0.25&&Math.abs(lz)<hw+0.25)return true}return false}
function nearMach(x,z,pad){let best=null,bd=1e9;const O=MOBJ();for(const id of MORD){if(!ACT[id])continue;const m=O[id];const d=Math.hypot(m.x-x,m.z-z)-mHalf(id);if(d<pad&&d<bd){bd=d;best=id}}return best}
function walkOn(){if(WALK.on)return;const m=curM(),c=Math.cos(m.yaw),s=Math.sin(m.yaw),b=(VEH[MACH]?VEH[MACH].W:MACH==='sh'?4:MACH==='mt'?3.8:1.7)+1.2;
  WALK.x=m.x-s*b;WALK.z=m.z-c*b;if(walkBlock(WALK.x,WALK.z)){WALK.x=m.x+s*b;WALK.z=m.z+c*b}WALK.y=T.sample(WALK.x,WALK.z);WALK.vy=0;WALK.yaw=m.yaw;WALK.on=true;wkG.visible=true;cam.tx=undefined;cam.dist0=cam.dist;cam.dist=6;cam.pitch=Math.min(cam.pitch,0.35);
  toast('Yaya: WASD yürü, Shift koş, Space zıpla · Enter: makineye bin · G kazık · H zincir/kanca');touchUI();cv.focus()}
function walkOff(id){WALK.on=false;wkG.visible=false;WALK.pend=null;WALK.anc=null;if(cam.dist0)cam.dist=cam.dist0;cam.tx=undefined;if(id&&id!==MACH)setMach(id);else{touchUI();engBtn()}}
function walkToggle(){if(!started)return;if(!WALK.on){walkOn();return}const id=nearMach(WALK.x,WALK.z,2.5);if(id)walkOff(id);else toast('Binmek için bir makinenin yanına git')}
function walkStep(dt){if(!WALK.on)return;let f=ax('KeyW','KeyS'),r=-ax('KeyA','KeyD');if(TCH.on){f+=-tdz(TCH.ly);r+=tdz(TCH.lx)}const run=keys.ShiftLeft||keys.ShiftRight;
  const c=Math.cos(cam.yaw),s=Math.sin(cam.yaw);let mx=-c*f+s*r,mz=-s*f-c*r;const L=Math.hypot(mx,mz);
  const wd=waterD(WALK.x,WALK.z),sp=(run?3.6:1.6)*(wd>0.35?0.45:1)*(surf(WALK.x,WALK.z)===SURF.swamp?0.6:1);
  if(L>0.05){mx/=Math.max(1,L);mz/=Math.max(1,L);const nx=cl_(WALK.x+mx*sp*dt,-HALF+2,HALF-2),nz=cl_(WALK.z+mz*sp*dt,-HALF+2,HALF-2),h0=T.sample(WALK.x,WALK.z),h1=T.sample(nx,nz);
    if(((h1-h0)/(sp*dt+1e-6)<1.4||!WALK.gnd)&&!walkBlock(nx,nz)){WALK.x=nx;WALK.z=nz}WALK.yaw=Math.atan2(-mz,mx);WALK.ph+=dt*sp*3.2}else WALK.ph*=0.9;
  const g=T.sample(WALK.x,WALK.z);if(keys.Space&&WALK.gnd){WALK.vy=4.2;WALK.gnd=false}WALK.vy-=9.81*dt;WALK.y+=WALK.vy*dt;if(WALK.y<=g){WALK.y=g;WALK.vy=0;WALK.gnd=true}else if(WALK.y-g>0.05)WALK.gnd=WALK.vy<=0&&WALK.y-g<0.06;
  // kayaya ankraj delme
  if(WALK.anc){const a=WALK.anc;if(!DM.a[a.i]||Math.hypot(DM.x[a.i]-WALK.x,DM.z[a.i]-WALK.z)>DM.r[a.i]+1.8){WALK.anc=null;toast('Delme yarıda kaldı')}
    else{a.t+=dt;if(Math.random()<dt*8)sfx.hammer&&sfx.hammer(0.25);if(Math.random()<dt*10)dust(DM.x[a.i],DM.y[a.i]+DM.r[a.i],DM.z[a.i],0.3);if(a.t>=1.8){WALK.anc=null;WALK.pend={t:'r',i:a.i};toast('Ankraj takıldı, zincir elinde: bir makinenin yanına git, H ile bağla')}}}}
function walkDraw(){if(!WALK.on)return;wkG.position.set(WALK.x,WALK.y,WALK.z);wkG.rotation.y=WALK.yaw;const a=Math.sin(WALK.ph)*0.55,U=wkG.userData;U.legs[0].rotation.z=a;U.legs[1].rotation.z=-a;U.arms[0].rotation.z=-a*0.8;U.arms[1].rotation.z=a*0.8}
const _wl=new THREE.Vector3();
function walkCam(dt){const tx=WALK.x,tz=WALK.z,ty=WALK.y+1.5;if(cam.mode===1){camera.position.set(tx+Math.cos(WALK.yaw)*0.1,WALK.y+1.65,tz-Math.sin(WALK.yaw)*0.1);_wl.set(tx-Math.cos(cam.yaw)*10,WALK.y+1.65-Math.tan(cam.pitch-0.2)*10,tz-Math.sin(cam.yaw)*10);camera.lookAt(_wl);wkG.visible=false;return}
  wkG.visible=true;cam.tx=cam.tx===undefined?tx:cam.tx+(tx-cam.tx)*Math.min(1,dt*8);cam.tz=cam.tz===undefined?tz:cam.tz+(tz-cam.tz)*Math.min(1,dt*8);cam.ty+=(ty-cam.ty)*Math.min(1,dt*6);cLook.set(cam.tx,cam.ty,cam.tz);
  camera.position.set(cLook.x+Math.cos(cam.pitch)*Math.cos(cam.yaw)*cam.dist,cLook.y+Math.sin(cam.pitch)*cam.dist,cLook.z+Math.cos(cam.pitch)*Math.sin(cam.yaw)*cam.dist);
  const g=T.sample(camera.position.x,camera.position.z)+0.4;if(camera.position.y<g)camera.position.y=g;camera.lookAt(cLook)}
function walkTouch(t,L,Rl){const mk=(lab,fn)=>{const b=document.createElement('button');b.textContent=lab;b.onclick=()=>{fn();cv.focus()};t.append(b)};
  mk('📍 Kazık',()=>stakeKey('KeyG'));mk('▲ Kot',()=>stakeKey('KeyE'));mk('▼ Kot',()=>stakeKey('KeyQ'));mk('⛓ Zincir',chainKey);t.append(holdBtn('Zıpla','jump'));L.textContent='Yürü';Rl.textContent='—'}
function stakeKey(code,fine){if(code==='KeyG'){const x=WALK.x+Math.cos(WALK.yaw)*0.8,z=WALK.z-Math.sin(WALK.yaw)*0.8;if(stkNear(x,z,1.2)){toast('Burada zaten kazık var');return}stkAdd(x,z);return}
  const s=stkNear(WALK.x,WALK.z,3.5);if(!s){toast('Yakında kazık yok (G ile çak)');return}
  if(code==='KeyZ'){stkDel(s);toast('Kazık söküldü');return}const d=(fine?0.05:0.25)*(code==='KeyE'?1:-1);s.y+=d;stkLabel(s);stkDraw(s);const o=s.y-T.sample(s.x,s.z);toast('Kazık kotu '+(o>=0?'+':'')+o.toFixed(2)+' m · '+(o>0.02?'dolgu':o<-0.02?'kazı':'mevcut zemin'))}

