/* ==================== v0.17: düzenli harita (köy, yollar, köprü, tarlalar, şantiye), harvester ==================== */
var ST_=null,FL_=null;
function STREETS(){return ST_||(ST_=[{p:[[-40,12.5],[-40,60],[-40,90],[-40,156]],w:3.6},{p:[[-104,112],[24,112]],w:3.2},{p:[[-24,12.5],[-24,-12]],w:3.0}])}
function FIELDS(){return FL_||(FL_=[{x:-78,z:40,w:44,d:30,yaw:0.04,t:1},{x:36,z:40,w:38,d:28,yaw:-0.06,t:2},{x:-118,z:42,w:20,d:30,yaw:0,t:3},{x:-75,z:140,w:34,d:22,yaw:0.05,t:2},{x:6,z:140,w:22,d:20,yaw:-0.04,t:1},{x:82,z:44,w:28,d:24,yaw:0.1,t:3}])}
function segD(x,z,a,b,c,d){const dx=c-a,dz=d-b,L=dx*dx+dz*dz,t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/L));return[Math.hypot(x-a-dx*t,z-b-dz*t),t]}
function streetD(x,z){let m=1e9;for(const S of STREETS())for(let q=0;q<S.p.length-1;q++)m=Math.min(m,segD(x,z,S.p[q][0],S.p[q][1],S.p[q+1][0],S.p[q+1][1])[0]-S.w);return m}
function inField(x,z,pad=2){for(const F of FIELDS()){const c=Math.cos(F.yaw),s=Math.sin(F.yaw),dx=x-F.x,dz=z-F.z,a=dx*c-dz*s,b=dx*s+dz*c;if(Math.abs(a)<F.w/2+pad&&Math.abs(b)<F.d/2+pad)return F}return null}
const FIELDK=new Uint8Array(N*N);
const BASE={x0:-40,x1:-8,z0:-30,z1:-8};
// yolları asfaltla, köprü dolgusu, tarlaları ve şantiye zeminini işaretle (initTerrain sonrası)
function buildWorld(){
  // şantiye zemini: düz, sıkıştırılmış çakıl
  {let H=0,n=0;for(let x=BASE.x0;x<=BASE.x1;x+=4)for(let z=BASE.z0;z<=BASE.z1;z+=4){H+=T.sample(x,z);n++}H/=n;
    for(let j=1;j<N-1;j++){const z=-HALF+j*DX;if(z<BASE.z0-6||z>BASE.z1+6)continue;for(let i=1;i<N-1;i++){const x=-HALF+i*DX;if(x<BASE.x0-6||x>BASE.x1+6)continue;const k=j*N+i;
      const d=Math.hypot(Math.max(0,BASE.x0-x,x-BASE.x1),Math.max(0,BASE.z0-z,z-BASE.z1)),t=sstep(0,6,d);T.h[k]=T.h0[k]=H+(T.h[k]-H)*t;if(d<0.1){T.w[k]=0.75;T.cp[k]=0.7}}}}
  for(const S of STREETS()){const P=[],pts=S.p;let segL=[];for(let q=0;q<pts.length-1;q++){const[a,b]=pts[q],[c,d]=pts[q+1],l=Math.hypot(c-a,d-b),n=Math.ceil(l);segL.push(n);
      for(let i=0;i<n;i++){const x=a+(c-a)*i/n,z=b+(d-b)*i/n;let h=T.sample(x,z);if(Math.abs(z-RIVC(x))<10)h=Math.max(h,0.45);P.push(h)}}
    const sm=P.map((_,i)=>{let a=0,n=0;for(let q=-14;q<=14;q++){a+=P[Math.max(0,Math.min(P.length-1,i+q))];n++}return a/n});
    let xs=1e9,xe=-1e9,zs=1e9,ze=-1e9;for(const[x,z]of pts){xs=Math.min(xs,x);xe=Math.max(xe,x);zs=Math.min(zs,z);ze=Math.max(ze,z)}
    const R=S.w+4;for(let j=1;j<N-1;j++){const z=-HALF+j*DX;if(z<zs-R||z>ze+R)continue;for(let i=1;i<N-1;i++){const x=-HALF+i*DX;if(x<xs-R||x>xe+R)continue;const k=j*N+i;if(T.cc[k]>0)continue;
      let bd=1e9,bu=0,off=0,acc=0;for(let q=0;q<pts.length-1;q++){const[d,t]=segD(x,z,pts[q][0],pts[q][1],pts[q+1][0],pts[q+1][1]);if(d<bd){bd=d;bu=acc+t*segL[q]}acc+=segL[q]}
      if(bd>S.w+4)continue;const s0=Math.max(0,Math.min(sm.length-1.001,bu)),f=Math.floor(s0),rh=sm[f]+(sm[Math.min(sm.length-1,f+1)]-sm[f])*(s0-f);
      if(bd<S.w){T.h[k]=T.h0[k]=rh;T.b[k]=rh;T.c[k]=1;T.cp[k]=0;T.w[k]=0;T.m[k]=0;AS[k]=2}
      else{const t=sstep(S.w,S.w+4,bd);T.h[k]=T.h0[k]=rh-0.02+(T.h[k]-rh)*t;if(bd<S.w+0.6){T.w[k]=0.6;T.cp[k]=0.5}}}}}
  FIELDK.fill(0);for(let j=0;j<N;j++){const z=-HALF+j*DX;for(let i=0;i<N;i++){const x=-HALF+i*DX,F=inField(x,z,0);if(F)FIELDK[j*N+i]=F.t*2+((((x*Math.cos(F.yaw)+z*Math.sin(F.yaw))/1.4)|0)&1)}}
  T.dirty=true;T.dj0=0;T.dj1=N-1}
// köprü, şantiye konteynerleri, elektrik direkleri, sokak lambaları, tabelalar
function buildProps(){const G=new THREE.Group();scene.add(G);const C=M('#c9c6be'),CD=M('#8f8c85'),WD=M('#6b4a30');
  {const z0=RIVC(-40),y=T.sample(-40,z0);const g=new THREE.Group();g.position.set(-40,y,z0);G.add(g);box(8.6,0.35,13,C,g,0,-0.12,0);
    for(const s of[-1,1]){box(0.35,0.9,13,C,g,s*4.15,0.45,0);for(let q=-6;q<=6;q+=2)box(0.4,1.0,0.4,CD,g,s*4.15,0.5,q);box(0.6,3.4,13.4,CD,g,s*4.0,-1.9,0)}
    outline(g)}
  {const y=T.sample(-24,-27);const cols=['#f2f2ee','#3a6ea5','#e0591f'];[-34,-27,-20].forEach((x,i)=>{const g=new THREE.Group();g.position.set(x,T.sample(x,-27),-27);G.add(g);
      rbox(6.0,2.6,2.44,0.06,M(cols[i]),g,0,1.35,0);for(let q=-2;q<=2;q++)box(0.05,2.4,0.02,M('#00000033'),g,q*1.1,1.35,1.23).noOutline=true;
      box(0.9,2.0,0.04,DARK,g,-1.8,1.1,1.24);box(1.6,0.9,0.04,GLASS,g,0.8,1.6,1.24);box(1.2,0.15,1.0,STEEL,g,-1.8,0.12,1.8);outline(g)});
    {const g=new THREE.Group();g.position.set(-13,T.sample(-13,-25),-25);G.add(g);cyl(1.2,5.5,M('#d8d4c8'),g,0,1.7,0,'x',16);for(const x of[-2,2])box(0.3,1.0,1.6,CD,g,x,0.5,0);box(0.5,1.0,0.5,M('#c62828'),g,3.3,0.5,0);outline(g)}
    {const g=new THREE.Group();g.position.set(-11,T.sample(-11,-14),-14);G.add(g);for(const x of[-3.5,3.5])for(const z of[-3,3])box(0.2,5,0.2,CD,g,x,2.5,z);const r=box(7.6,0.15,6.8,M('#6f7a82'),g,0,5.1,0);r.rotation.x=0.06;box(7.2,0.1,0.1,CD,g,0,4.8,-3);outline(g)}
    {const g=new THREE.Group();g.position.set(-22,T.sample(-22,-8),-8);G.add(g);for(const x of[-2.2,2.2])box(0.15,2.6,0.15,DARK,g,x,1.3,0);const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='#f2b31a';x.fillRect(0,0,512,128);x.fillStyle='#1d1d20';x.font='800 64px Barlow,sans-serif';x.textAlign='center';x.fillText('ŞANTİYE',256,88);
      const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const m=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1.15),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));m.position.set(0,2.5,0);g.add(m)}}
  // elektrik hattı: ana yolun kuzeyi
  {const P=[];for(let x=-150;x<=150;x+=30){const z=21,y=T.sample(x,z);P.push([x,y,z]);const g=new THREE.Group();g.position.set(x,y,z);G.add(g);cyl(0.14,9,WD,g,0,4.5,0,null,8);box(0.12,0.14,2.4,WD,g,0,8.6,0);for(const s of[-1,0,1])cyl(0.06,0.22,M('#e9e3d2'),g,0,8.8,s*1.0,null,6)}
    const wm=M('#1c1c1e');for(let q=0;q<P.length-1;q++)for(const s of[-1,0,1]){const A=new V3(P[q][0],P[q][1]+8.9,P[q][2]+s),B=new V3(P[q+1][0],P[q+1][1]+8.9,P[q+1][2]+s),Mid=A.clone().lerp(B,0.5);Mid.y-=0.9;
      for(const[a,b]of[[A,Mid],[Mid,B]]){const d=new V3().subVectors(b,a),L=d.length(),c=cyl(0.02,L,wm,G,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,null,4);c.quaternion.setFromUnitVectors(UP,d.normalize());c.noOutline=true}}}
  // köy sokak lambaları
  for(let x=-98;x<=20;x+=18){for(const s of[-1,1]){const z=112+s*4.4,y=T.sample(x,z),g=new THREE.Group();g.position.set(x,y,z);G.add(g);cyl(0.07,5,DARK,g,0,2.5,0,null,6);box(0.9,0.08,0.12,DARK,g,0,4.95,-s*0.4);const l=box(0.4,0.14,0.25,M('#fff4c2',0,0,{emissive:lin('#fff0a0'),emissiveIntensity:0.5}),g,0,4.85,-s*0.8);l.noOutline=true}}
  // köy tabelası
  {const g=new THREE.Group();const z=60,y=T.sample(-35.5,z);g.position.set(-35.5,y,z);G.add(g);box(0.12,2.2,0.12,DARK,g,0,1.1,0);const c=document.createElement('canvas');c.width=512;c.height=160;const x=c.getContext('2d');x.fillStyle='#1f5fa8';x.fillRect(0,0,512,160);x.strokeStyle='#fff';x.lineWidth=8;x.strokeRect(8,8,496,144);x.fillStyle='#fff';x.font='700 62px Barlow,sans-serif';x.textAlign='center';x.fillText('ALTINDERE',256,100);
    const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4,0.75),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));m.position.set(0,2.2,0);m.rotation.y=Math.PI/2;g.add(m)}
  return G}

/* ---------- Harvester: tekerlekli ağaç kesme makinesi (6x6, belden kırma, 10 m vinç, kesme kafası) ---------- */
const HVQ={ph:0,t:0,tree:-1,fell:-1,sl:0,rch:3.2,ht:-0.6,tsl:0,trch:0,tht:0};
function hvModel(g){const GR_=M('#3d6e2f'),GRD_=M('#2c5222'),YH=M('#f2b31a'),CP=M('#26282d'),W=g.userData.W,add=(par,x,z,r,w)=>{const wg=new THREE.Group();wg.position.set(x,r,z);par.add(wg);const sp=new THREE.Group();wg.add(sp);cyl(r,w,RUBBER,sp,0,0,0,'z',20);
    for(let i=0;i<16;i++){const a=i/16*6.28,l=box(0.1,0.07,w*0.95,RUBBER,sp,Math.cos(a)*r,Math.sin(a)*r,0);l.rotation.z=a;l.noOutline=true}cyl(r*0.55,w+0.02,YH,sp,0,0,0,'z',12);W.push({g:wg,s:sp,front:false,r});return wg};
  // arka gövde: motor
  box(3.4,0.5,1.2,DARK,g,-2.0,0.95,0);rbox(2.4,1.25,2.2,0.15,GR_,g,-2.55,1.75,0);for(let i=0;i<5;i++)box(1.6,0.03,0.02,DARK,g,-2.6,1.5+i*0.12,1.11);box(0.06,0.8,1.6,DARK,g,-3.77,1.75,0);
  cyl(0.07,0.9,DARK,g,-1.6,2.75,-0.6,null,8);for(const s of[-1,1]){add(g,-2.1,s*1.05,0.78,0.7);const l=box(0.05,0.1,0.18,M('#c62828',0,0,{emissive:lin('#7a0000'),emissiveIntensity:0.4}),g,-3.8,1.4,s*0.8);l.noOutline=true}
  box(0.5,0.6,0.8,DARK,g,-0.2,1.0,0);cyl(0.2,1.0,STEEL,g,-0.15,1.0,0,null,10);
  // ön gövde: boji tekerler, kabin, vinç
  const fr=new THREE.Group();fr.position.set(-0.15,0,0);g.add(fr);g.userData.fr=fr;
  box(3.6,0.5,1.1,DARK,fr,1.9,0.95,0);for(const s of[-1,1]){box(1.5,0.35,0.25,DARK,fr,2.3,0.7,s*0.72);add(fr,1.7,s*1.08,0.68,0.62);add(fr,2.95,s*1.08,0.68,0.62);box(1.9,0.07,0.7,GR_,fr,2.3,1.48,s*1.08)}
  box(3.0,0.4,2.2,GR_,fr,1.95,1.35,0);
  {const x0=1.2,x1=2.9,cx=(x0+x1)/2,zc=0.42;rbox(1.75,0.25,1.45,0.05,GR_,fr,cx,1.7,zc);for(const x of[x0+0.05,x1-0.05])for(const z of[zc-0.68,zc+0.68])box(0.07,1.55,0.07,CP,fr,x,2.55,z).noOutline=true;
    rbox(1.9,0.14,1.6,0.05,GR_,fr,cx,3.35,zc).noOutline=true;box(0.03,1.3,1.3,GLASS,fr,x1,2.55,zc);box(1.55,1.3,0.03,GLASS,fr,cx,2.55,zc+0.69);box(1.55,1.3,0.03,GLASS,fr,cx,2.55,zc-0.69);box(0.03,1.2,1.3,GLASS,fr,x0,2.6,zc);
    box(0.5,0.6,0.5,DARK,fr,cx-0.2,2.0,zc);for(const s of[-1,1]){const l=box(0.06,0.1,0.22,GLAMP,fr,x1+0.04,3.25,zc+s*0.5);l.noOutline=true}const b=box(0.12,0.12,0.12,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),fr,cx-0.5,3.5,zc+0.5);b.noOutline=true}
  const sl=new THREE.Group();sl.position.set(2.2,1.75,-0.62);fr.add(sl);cyl(0.38,0.9,GRD_,sl,0,0.2,0,null,12);
  const bm=new THREE.Group();bm.position.set(0,0.75,0);sl.add(bm);box(4.4,0.42,0.36,GR_,bm,2.2,0,0);
  const st=new THREE.Group();st.position.set(4.4,0,0);bm.add(st);box(4.8,0.34,0.3,GR_,st,2.4,0,0);box(2.2,0.26,0.24,YH,st,4.0,0,0);
  const hd=new THREE.Group();hd.position.set(4.9,0,0);st.add(hd);cyl(0.1,0.45,DARK,hd,0,-0.25,0,null,8);
  const hb=new THREE.Group();hb.position.set(0,-0.55,0);hd.add(hb);box(0.55,1.1,0.6,YH,hb,0,-0.4,0);box(0.62,0.2,0.66,DARK,hb,0,0.15,0);for(const s of[-1,1]){const k=box(0.08,0.5,0.4,DARK,hb,0.25,-0.4,s*0.38);k.rotation.y=s*0.4;cyl(0.16,0.12,DARK,hb,0.15,-0.7,s*0.32,'z',10)}const saw=box(0.06,0.06,0.9,CHROME,hb,0.1,-1.0,0.25);saw.noOutline=true;
  // vinç silindirleri
  const lc=makeCyl(0.08,0.05),fc=makeCyl(0.07,0.045);g.userData.crane={sl,bm,st,hd,hb,lc,fc};outline(lc.g);outline(fc.g)}
function hvIK(v){const c=v.g.userData.crane,L1=4.4,L2=4.9+0.4;const d=Math.max(1.5,Math.min(L1+L2-0.2,HVQ.rch)),h=HVQ.ht-1.0,D=Math.hypot(d,h),cs=Math.max(-1,Math.min(1,(L1*L1+D*D-L2*L2)/(2*L1*D)));
  const a1=Math.atan2(h,d)+Math.acos(cs),cb=Math.max(-1,Math.min(1,(L1*L1+L2*L2-D*D)/(2*L1*L2))),a2=-(Math.PI-Math.acos(cb));
  c.sl.rotation.y=HVQ.sl;c.bm.rotation.z=a1;c.st.rotation.z=a2;c.hd.rotation.z=-(a1+a2);
  v.g.updateMatrixWorld(true);_p1.set(0.9,-0.1,0);c.sl.localToWorld(_p1);_p2.set(1.6,-0.2,0);c.bm.localToWorld(_p2);placeCyl(c.lc,_p1,_p2,1.2);_p1.set(2.8,0.3,0);c.bm.localToWorld(_p1);_p2.set(0.8,0.25,0);c.st.localToWorld(_p2);placeCyl(c.fc,_p1,_p2,1.3)}
function hvTool(v,u,dt){const c=v.g.userData.crane,lerp=(a,b,k)=>a+(b-a)*Math.min(1,k);HVQ.t+=dt;
  const base=()=>{_p1.set(0,0,0);c.sl.localToWorld(_p1);return _p1};
  if(HVQ.ph===0){HVQ.sl=lerp(HVQ.sl,0,dt*2);HVQ.rch=lerp(HVQ.rch,3.2,dt*2);HVQ.ht=lerp(HVQ.ht,-0.6,dt*2);
    if(u.act&&Math.abs(v.v)<0.15&&v.eng===2){const b=base(),bx=b.x,bz=b.z;let best=-1,bd=1e9;
      tgNear(bx,bz,i=>{if(TRE.st[i]!==0)return;const dx=TRE.x[i]-bx,dz=TRE.z[i]-bz,d=Math.hypot(dx,dz);if(d<2.4||d>10)return;const lx=dx*Math.cos(v.yaw)-dz*Math.sin(v.yaw);if(lx<-1.5)return;if(d<bd){bd=d;best=i}});
      if(best<0){if(!HVQ.warn||performance.now()-HVQ.warn>2500){HVQ.warn=performance.now();toast('Vinç menzilinde (10 m) ağaç yok: ağaca yaklaş, dur ve Space')}return}
      HVQ.tree=best;HVQ.ph=1;HVQ.t=0;const dx=TRE.x[best]-bx,dz=TRE.z[best]-bz,wy=Math.atan2(-dz,dx);HVQ.tsl=Math.atan2(Math.sin(wy-v.yaw-(v.g.userData.fr.rotation.y)),Math.cos(wy-v.yaw-(v.g.userData.fr.rotation.y)));HVQ.trch=bd;HVQ.tht=TRE.y[best]-b.y+0.9}}
  else if(HVQ.ph===1){HVQ.sl=lerp(HVQ.sl,HVQ.tsl,dt*3);HVQ.rch=lerp(HVQ.rch,HVQ.trch,dt*3);HVQ.ht=lerp(HVQ.ht,HVQ.tht,dt*3);v.pow=0.6;if(HVQ.t>1.0){HVQ.ph=2;HVQ.t=0;SND.saw()}}
  else if(HVQ.ph===2){v.pow=0.9;if(HVQ.t>0.7){const i=HVQ.tree;if(TRE.st[i]===0){TRE.stump[i]=1;TRE.sp[i]=0;TRE.sx[i]=TRE.x[i];TRE.sz[i]=TRE.z[i];TRE.sy[i]=TRE.y[i];TRE.root[i]=0;
      const b=base(),dx=TRE.x[i]-b.x,dz=TRE.z[i]-b.z,m=Math.hypot(dx,dz)||1;TRE.dx[i]=-dz/m;TRE.dz[i]=dx/m;TRE.y[i]+=0.45;TRE.st[i]=1;TRE.th[i]=0.05;TRE.om[i]=0.5;TRE.cut=i+1;HVQ.fell=-1;SND.crack()}
      HVQ.ph=3;HVQ.t=0}}
  else if(HVQ.ph===3){if(HVQ.fell===HVQ.tree||HVQ.t>3){HVQ.ph=4;HVQ.t=0}}
  else if(HVQ.ph===4){const i=HVQ.tree;v.pow=0.8;HVQ.ht=lerp(HVQ.ht,TRE.y[i]-base().y+0.6,dt*3);if(Math.random()<0.25)dust(TRE.x[i]+TRE.dx[i]*HVQ.t*2,TRE.y[i]+0.5,TRE.z[i]+TRE.dz[i]*HVQ.t*2,0.5);
    if(HVQ.t>1.8){const s=TRE.s[i];for(let q=0;q<3;q++){const f=1+q*1.6;TRE.logs.push({x:TRE.x[i]+TRE.dx[i]*f*s,z:TRE.z[i]+TRE.dz[i]*f*s,y:TRE.y[i]-0.2,a:Math.atan2(-TRE.dz[i],TRE.dx[i])+Math.PI/2+(Math.random()-.5)*0.2,s:0.7+s*0.3})}
      TRE.st[i]=3;treeMat(i);treesUpd();logDraw();ECO.wood=(ECO.wood||0)+1;earn(60);toast('Ağaç kesildi ve tomruklandı'+(CAREER()?' · +$60':'')+' · kütük kaldı: ekskavatör ya da dozerle sök');HVQ.ph=5;HVQ.t=0;saveSoon&&saveSoon()}}
  else if(HVQ.ph===5){if(HVQ.t>0.6)HVQ.ph=0}
  hvIK(v)}
SND.saw=()=>{if(!sndOK())return;const t=AU.ctx.currentTime;osc(t,0.7,0.12,320,420,'sawtooth');nburst(t,0.7,0.2,'bandpass',2600,1800,1.2)};
