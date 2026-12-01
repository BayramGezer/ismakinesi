/* ---------- Kantar ve sefer sayacı ---------- */
const KN={L:16,W:8,yaw:Math.atan2(5,-24),last:-1,on:{},g:new THREE.Group()};scene.add(KN.g);
{const g=KN.g;const deck=box(KN.L,0.14,KN.W,STEEL,g,0,0.0,0);deck.receiveShadow=true;
  for(let i=0;i<8;i++)box(0.05,0.02,KN.W-0.2,DARK,g,-KN.L/2+1+i*2,0.08,0).noOutline=true;
  for(const s of[-1,1]){for(let i=0;i<8;i++)box(2,0.25,0.25,i%2?DARK:GDY,g,-KN.L/2+1+i*2,0.15,s*(KN.W/2+0.15))}
  const post=box(0.15,3.2,0.15,DARK,g,0,1.6,KN.W/2+1.6),cv_=document.createElement('canvas');cv_.width=256;cv_.height=128;KN.cv=cv_;KN.tex=new THREE.CanvasTexture(cv_);KN.tex.encoding=THREE.sRGBEncoding;
  const board=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.3),new THREE.MeshBasicMaterial({map:KN.tex}));board.position.set(0,3.4,KN.W/2+1.66);g.add(board);
  const bk=box(2.7,1.4,0.08,DARK,g,0,3.4,KN.W/2+1.58);const b2=board.clone();b2.rotation.y=Math.PI;b2.position.z=KN.W/2+1.5;g.add(b2);outline(g)}
function knText(t){const c=KN.cv.getContext('2d');c.fillStyle='#111';c.fillRect(0,0,256,128);c.fillStyle='#f2b31a';c.font='600 26px Barlow,sans-serif';c.textAlign='center';c.fillText('KANTAR',128,34);
  c.fillStyle='#ff5030';c.font='700 54px "Barlow Condensed",monospace';c.fillText(t,128,100);KN.tex.needsUpdate=true}
function knPlace(){const c=Math.cos(KN.yaw),s=Math.sin(KN.yaw),h0=T.sample(KNP.x-c*7.5,KNP.z+s*7.5),h1=T.sample(KNP.x+c*7.5,KNP.z-s*7.5);
  KN.g.position.set(KNP.x,(h0+h1)/2-0.04,KNP.z);KN.g.rotation.set(0,KN.yaw,0);KN.g.rotateZ(Math.atan2(h1-h0,15));knText('---.- t')}
function knStep(){for(const c of TACT){const t=c.TRK,dx=t.x-KNP.x,dz=t.z-KNP.z,co=Math.cos(KN.yaw),s=Math.sin(KN.yaw),lx=dx*co-dz*s,lz=dx*s+dz*co,on=Math.abs(lx)<KN.L/2-1&&Math.abs(lz)<KN.W/2;
    if(on&&Math.abs(t.v)<0.35){useTruck(c);const vol=Bed.volume(),gross=(c.cfg.m0+vol*1800)/1000,net=vol*1.8;if(Math.abs(gross-KN.last)>0.05){KN.last=gross;knText(gross.toFixed(1)+' t')}
      if(!KN.on[c.id]){KN.on[c.id]=1;toast('Kantar: brüt '+gross.toFixed(1)+' t · yük '+net.toFixed(1)+' t')}}
    else if(!on)KN.on[c.id]=0;
    if(t.tip>c.cfg.tip0&&inDump(t.x,t.z))c._dmp=1;if(c._dmp&&t.tip<0.02){c._dmp=0;TRIPS++}}}

