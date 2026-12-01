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

