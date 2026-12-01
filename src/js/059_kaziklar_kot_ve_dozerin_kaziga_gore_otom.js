/* ---------- Kazıklar (kot) ve dozerin kazığa göre otomatik tesviyesi ---------- */
const STAKES=[];const stkMat=TOON('#c89b62'),stkTape=new THREE.MeshBasicMaterial({color:lin('#ff3fa4')});
function stkLabel(s){const c=document.createElement('canvas');c.width=128;c.height=48;const x=c.getContext('2d'),d=s.y-T.sample(s.x,s.z);x.fillStyle=d>=0?'#1f6fd1':'#d1421f';x.fillRect(0,0,128,48);x.fillStyle='#fff';x.font='700 30px Barlow,sans-serif';x.textAlign='center';x.fillText((d>=0?'D +':'K ')+(d>=0?d:-d).toFixed(2),64,35);
  const t=new THREE.CanvasTexture(c);if(s.lab){s.lab.material.map.dispose();s.lab.material.map=t;s.lab.material.needsUpdate=true}else{s.lab=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false}));s.lab.scale.set(0.9,0.34,1);s.lab.renderOrder=8;scene.add(s.lab)}}
function stkDraw(s){const g=T.sample(s.x,s.z);s.peg.position.set(s.x,g+0.55,s.z);s.tape.position.set(s.x,s.y,s.z);s.lab.position.set(s.x,Math.max(g,s.y)+1.45,s.z)}
function stkAdd(x,z){if(STAKES.length>=40){toast('En fazla 40 kazık');return}const s={x,z,y:T.sample(x,z)};s.peg=box(0.07,1.1,0.07,stkMat,scene,0,0,0);s.tape=box(0.5,0.035,0.05,stkTape,scene,0,0,0);s.tape.noOutline=true;
  {const f=box(0.02,0.12,0.2,M('#ff5a1f'),s.peg,0,0.5,0.1);f.noOutline=true}stkLabel(s);stkDraw(s);STAKES.push(s);toast('Kazık çakıldı · Q/E: kot ±0.25 m (Shift ile ±0.05) · Z: sök · dozerde G (otomatik bıçak) kazıklara göre düzler')}
function stkNear(x,z,R=3){let b=null,bd=R;for(const s of STAKES){const d=Math.hypot(s.x-x,s.z-z);if(d<bd){bd=d;b=s}}return b}
function stkDel(s){scene.remove(s.peg,s.tape,s.lab);STAKES.splice(STAKES.indexOf(s),1)}
// kazıklardan ağırlıklı en küçük kareler düzlemi (1 kazık: yatay, 2 kazık: aralarında eğim, 3+: eğimli/kavisli yüzey)
function stakeGrade(x,z){let A00=0,A01=0,A02=0,A11=0,A12=0,A22=0,b0=0,b1=0,b2=0,n=0,dm=1e9;
  for(const s of STAKES){const dx=s.x-x,dz=s.z-z,d2=dx*dx+dz*dz;if(d2>45*45)continue;dm=Math.min(dm,d2);const w=1/(d2+9);n++;A00+=w;A01+=w*dx;A02+=w*dz;A11+=w*dx*dx;A12+=w*dx*dz;A22+=w*dz*dz;b0+=w*s.y;b1+=w*s.y*dx;b2+=w*s.y*dz}
  if(!n||dm>30*30)return null;const lam=1e-3*A00;A11+=lam;A22+=lam;
  const det=A00*(A11*A22-A12*A12)-A01*(A01*A22-A12*A02)+A02*(A01*A12-A11*A02);if(Math.abs(det)<1e-12)return b0/A00;
  return(b0*(A11*A22-A12*A12)-A01*(b1*A22-A12*b2)+A02*(b1*A12-A11*b2))/det}
const _sv=new THREE.Vector3();
function dzStake(dt,rf){if(!STAKES.length)return false;_p1.set(3.62,DZ.bl,0);dzG.localToWorld(_p1);const gC=stakeGrade(_p1.x,_p1.z);if(gC===null){DZ.stk=false;return false}
  _p2.set(3.62,DZ.bl-DZ.tilt*(2/4.3),-2);dzG.localToWorld(_p2);_sv.set(3.62,DZ.bl+DZ.tilt*(2/4.3),2);dzG.localToWorld(_sv);const gL=stakeGrade(_p2.x,_p2.z),gR=stakeGrade(_sv.x,_sv.z);
  const cp=Math.cos(dzG.rotation.z),mx=0.95*Math.max(0.6,rf)*dt;if(DZ.v>1.5)DZ.v-=Math.min(DZ.v-1.5,3*dt);DZ.bl=cl_(DZ.bl+cl_((gC-_p1.y)/cp,-mx,mx),-0.55,1.45);
  if(gL!==null&&gR!==null){const eT=((gR-gL)-(_sv.y-_p2.y))*4.3/4;DZ.tilt=cl_(DZ.tilt+cl_(eT,-0.4*dt,0.4*dt),-0.45,0.45)}
  if(!DZ.stk)toast('Dozer kazık kotuna göre tesviye ediyor');DZ.stk=true;return true}

