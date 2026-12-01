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
VTOOL.wl=(v,u,dt)=>wlTool(v,u,dt);
VTOOL.lb=(v,u,dt)=>trlTool(v,u,dt);
VTOOL.rl=(v,u,dt)=>{if(Math.abs(v.v)<0.05)return;const c=Math.cos(v.yaw),s=Math.sin(v.yaw);
  for(const a of[-1.7,1.7])for(let b=-1.0;b<=1.01;b+=0.25){const x=v.x+c*a+s*b,z=v.z-s*a+c*b,k=T.near(x,z);if(k<0)continue;
    if(AS[k]===1){AS[k]=2;T.touch(k)}else if(!AS[k]){T.cp[k]=Math.min(1,T.cp[k]+dt*0.4);T.w[k]=Math.min(1,T.w[k]+dt*0.3);if(T.c[k]<0.5&&T.h[k]-T.b[k]>0.02){T.h[k]-=0.01*dt;if(T.cp[k]>0.9){T.c[k]=1}T.touch(k)}}}};

