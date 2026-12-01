/* ---------- Poz ---------- */
function pose(){const c=Math.cos(ex.yaw),s=Math.sin(ex.yaw);
  const H=(a,b)=>T.sample(ex.x+(c*a+s*b)*EXSC,ex.z+(-s*a+c*b)*EXSC);
  const hf=(H(1.9,-1.1)+H(1.9,1.1))/2,hb=(H(-1.9,-1.1)+H(-1.9,1.1))/2,hl=(H(1.9,-1.1)+H(-1.9,-1.1))/2,hr=(H(1.9,1.1)+H(-1.9,1.1))/2;
  chassis.position.set(ex.x,(hf+hb)/2+0.04,ex.z);chassis.rotation.set(Math.atan2(hl-hr,2.2*EXSC),ex.yaw,Math.atan2(hf-hb,3.8*EXSC));
  if(ex.lift>1e-4){const dc=Math.cos(ex.swing),ds=Math.sin(ex.swing),L=EXSC*Math.min(2.3/Math.max(1e-3,Math.abs(dc)),1.62/Math.max(1e-3,Math.abs(ds)));_la.set(ds,0,dc);_lq.setFromAxisAngle(_la,ex.lift);
    _lp.set(-dc*L,-0.04,ds*L);_lv.copy(_lp).applyQuaternion(_lq);_lp.sub(_lv).applyQuaternion(chassis.quaternion);chassis.position.add(_lp);chassis.quaternion.multiply(_lq)}
  if(ex.tip>1e-4){const dc=Math.cos(ex.swing),ds=Math.sin(ex.swing),L=EXSC*Math.min(2.3/Math.max(1e-3,Math.abs(dc)),1.62/Math.max(1e-3,Math.abs(ds)));_la.set(ds,0,dc);_lq.setFromAxisAngle(_la,-ex.tip);
    _lp.set(dc*L,-0.04,-ds*L);_lv.copy(_lp).applyQuaternion(_lq);_lp.sub(_lv).applyQuaternion(chassis.quaternion);chassis.position.add(_lp);chassis.quaternion.multiply(_lq)}
  upper.rotation.y=ex.swing;boomG.rotation.z=ex.boom;armG.rotation.z=ex.arm;bkG.rotation.z=ex.bucket;
  chassis.updateMatrixWorld(true)}
const _la=new THREE.Vector3(),_lp=new THREE.Vector3(),_lv=new THREE.Vector3(),_lq=new THREE.Quaternion();
function exLiftArm(){const dc=Math.cos(ex.swing),ds=Math.sin(ex.swing),L=EXSC*Math.min(2.3/Math.max(1e-3,Math.abs(dc)),1.62/Math.max(1e-3,Math.abs(ds)));tmp.copy(TIP).applyMatrix4(bkG.matrixWorld);return Math.max(2,L+Math.hypot(tmp.x-ex.x,tmp.z-ex.z))}
const tA=new V3(),tB=new V3(),tmp=new V3(),nO=new V3();
function drawCyls(){
  for(let i=0;i<2;i++){const z=0.25+(i?0.36:-0.36);tA.set(0.95+BOOM_A[0],1.0+BOOM_A[1],z);upper.localToWorld(tA);tB.set(BOOM_B[0],BOOM_B[1],i?0.36:-0.36);boomG.localToWorld(tB);placeCyl(cylBoom[i],tA,tB,1.4*EXSC)}
  tA.set(ARM_A[0],ARM_A[1],0);boomG.localToWorld(tA);tB.set(ARM_B[0],ARM_B[1],0);armG.localToWorld(tB);placeCyl(cylArm,tA,tB,1.95*EXSC);
  const R=bkR(ex.bucket);lastR=R;tA.set(BK_A[0],BK_A[1],0);armG.localToWorld(tA);tB.set(R[0],R[1],0);armG.localToWorld(tB);placeCyl(cylBk,tA,tB,1.55*EXSC);
  for(let i=0;i<2;i++){const z=i?0.18:-0.18;tA.set(BK_Q[0],BK_Q[1],z);armG.localToWorld(tA);tB.set(R[0],R[1],z);armG.localToWorld(tB);placeLink(sideL[i],tA,tB);
    tA.set(R[0],R[1],i?0.25:-0.25);armG.localToWorld(tA);tB.set(BK_S[0],BK_S[1],i?0.25:-0.25);bkG.localToWorld(tB);placeLink(hL[i],tA,tB)}
  for(const c of[...cylBoom,cylArm,cylBk])c.g.scale.set(EXSC,1,EXSC);for(const l of[...sideL,...hL])l.g.scale.set(EXSC,1,EXSC)}

