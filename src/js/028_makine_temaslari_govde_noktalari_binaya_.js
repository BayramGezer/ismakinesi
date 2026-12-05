/* ---------- Makine temasları: gövde noktaları binaya/ağaca, ataşmanlar (kova, bıçak) hasar verir ---------- */
const BODY={ex:[[2.3,0.5,-1.6],[2.3,0.5,0],[2.3,0.5,1.6],[-2.3,0.5,-1.6],[-2.3,0.5,0],[-2.3,0.5,1.6],[0,0.5,-1.65],[0,0.5,1.65],[2.35,1.0,-0.8],[2.35,1.0,0.8],[-2.35,1.0,0],[0,2.4,0],[1,2.9,-0.8],[-1.5,2.2,0.8]],
  dz:[[4.05,0.2,-2.1],[4.05,0.2,-1],[4.05,0.2,0],[4.05,0.2,1],[4.05,0.2,2.1],[3.9,1.1,-2],[3.9,1.1,0],[3.9,1.1,2],[3.75,1.8,-1.5],[3.75,1.8,1.5],[2.4,2.5,-0.6],[2.4,2.5,0.6],[-1.0,3.4,0],[-1.6,3.7,0.8],[-0.2,3.7,-0.8],[0,0.8,-1.5],[0,0.8,1.5],[-2.6,0.8,-1.4],[-2.6,0.8,1.4],[-3.4,0.6,0]],
  gd:[[4.95,0.9,-0.7],[4.95,0.9,0.7],[4.3,0.7,-1.3],[4.3,0.7,1.3],[2.2,1.5,0],[0,1.0,-1.3],[0,1.0,1.3],[-2.6,0.8,-1.32],[-2.6,0.8,1.32],[-5.0,0.9,-0.8],[-5.0,0.9,0.8],[-1.5,2.8,0]],
  sh:[[4.9,1.2,-3.8],[4.9,1.2,0],[4.9,1.2,3.8],[-4.9,1.2,-3.8],[-4.9,1.2,0],[-4.9,1.2,3.8],[0,1.2,-3.9],[0,1.2,3.9],[2.5,1.2,-3.9],[-2.5,1.2,3.9]]};
const MASSF={ex:2.0,dz:4.9,gd:1.7,sh:54,tr:2.2,mt:16};
function bodyLocal(id){if(BODY[id])return BODY[id];if(VEH[id])return VEH[id].body;const c=TRUCKS.find(t=>t.id===id);if(!c)return[];const f=c.cfg,x1=f.blkO+f.blkL,x0=f.blkO-f.blkL,w=f.blkW,h=f.big?1.6:0.9;
  return[[x1,h,-w],[x1,h,0],[x1,h,w],[x1,h*2,0],[x1,h*2.8,-w*0.6],[x1,h*2.8,w*0.6],[0,h*3,0],[x0,h,-w],[x0,h,w],[0,h,-w],[0,h,w],[x1*0.5,h,-w],[x1*0.5,h,w]]}
const MGRP=()=>({ex:chassis,ex2:PARKG||EMPTYG,ex3:PARKG3||EMPTYG,dz:dzG,gd:gdG,sh:shG,tr:TRUCKS[0].truck,mt:TRUCKS[1].truck,dr:VEH.dr.g,ch:VEH.ch.g,pv:VEH.pv.g,rl:VEH.rl.g,pk:VEH.pk.g,hv:VEH.hv.g,wl:VEH.wl.g,lb:VEH.lb.g,tk:VEH.tk.g,fl:VEH.fl.g});
const _vq=new V3();
// gövde temas kontrolü; true dönerse hareket engellenir (sağlam blok önünde)
function bldMach(id,dx,dz,dt,thr=1){const g=MGRP()[id];if(!g)return false;let blocked=false;const mf=MASSF[id]||(VEH[id]?VEH[id].M/10000:2),mx=g.position.x,mz=g.position.z;const near=BLD.some(b=>bNear(b,mx+dx,mz+dz,9));
  const moving=Math.abs(dx)+Math.abs(dz)>1e-6;
  for(const p of bodyLocal(id)){_vq.set(p[0],p[1],p[2]);g.localToWorld(_vq);_vq.x+=dx;_vq.z+=dz;
    if(near&&moving){for(const b of BLD){if(!bNear(b,_vq.x,_vq.z,0.3))continue;const q=bLocal(b,_vq.x,_vq.y,_vq.z);if(q>=0&&b.alive[q]){blocked=true;bldPoint(_vq.x,_vq.y,_vq.z,mf*dt*(0.6+Math.abs(thr)),dx/dt*0.5,dz/dt*0.5)}}}
    if(moving)treePoint(_vq.x,_vq.y,_vq.z,mx,mz,dx,dz,(id==='dz'?1.3:id==='ex'?0.35:id==='gd'?0.5:0.15)*dt*(0.6+Math.abs(thr)))}
  return blocked}
// ataşmanlar: yalnızca hasar (kova/bıçak bloğu kırarak içinden geçer)
function toolContacts(dt){
  if(ACT.ex&&ex.tool==='bucket'){const sv=Math.abs(ex.v.boom)+Math.abs(ex.v.arm)+Math.abs(ex.v.bucket)+Math.abs(ex.v.swing);
    if(sv>0.04){const d=3.2*dt*Math.min(1.5,sv*2),near=BLD.some(b=>bNear(b,ex.x,ex.z,12));
      for(const t of TEETH){_vq.copy(t.l).applyMatrix4(bkG.matrixWorld);if(near)bldPoint(_vq.x,_vq.y,_vq.z,d,0,0);treePoint(_vq.x,_vq.y,_vq.z,ex.x,ex.z,0,0,0.12*dt*Math.min(1.5,sv*2))}
      for(const p of PLOW){_vq.copy(p.l).applyMatrix4(p.f.matrixWorld);if(near)bldPoint(_vq.x,_vq.y,_vq.z,d*0.6,0,0);treePoint(_vq.x,_vq.y,_vq.z,ex.x,ex.z,0,0)}}}
  if(ACT.gd&&Math.abs(GD.v)>0.05){for(let q=0;q<GDE.length;q+=2){_vq.copy(GDE[q]).applyMatrix4(gdB.matrixWorld);bldPoint(_vq.x,_vq.y+0.3,_vq.z,1.7*dt,0,0);treePoint(_vq.x,_vq.y+0.3,_vq.z,GD.x,GD.z,0,0,0.3*dt)}}
  if(ACT.sh){const sv=Math.abs(SH.v.boom)+Math.abs(SH.v.stick)+Math.abs(SH.v.bk)+Math.abs(SH.v.swing);if(sv>0.03)for(let q=0;q<SHCUT.length;q+=3){_vq.copy(SHCUT[q].l).applyMatrix4(shBk.matrixWorld);bldPoint(_vq.x,_vq.y,_vq.z,30*dt,0,0);treePoint(_vq.x,_vq.y,_vq.z,SH.x,SH.z,0,0)}}}

