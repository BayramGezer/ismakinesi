# v0.29 özellik testleri: F1 derin hendekte dolu kova itmesi yüzeye yığın yapmasın, F2 ağaç yandan itilince devrilsin,
# F3 kıskaç tomruk tutar/kaldırır/bırakır, F4 çekici lowbed'i ayırır, tomruk dorsesini takar, dorse tomrukları taşır. Kullanım: python3 feat.py [test.html] [F1,F2..]
import asyncio,sys,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
HTML=sys.argv[1] if len(sys.argv)>1 else '/home/claude/ekskavator/test.html'
ONLY=sys.argv[2].split(',') if len(sys.argv)>2 else None
async def page(b):
    pg=await b.new_page(viewport={'width':640,'height':400});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    async def route(r):
        u=r.request.url
        if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
        elif u.startswith('file:'): await r.continue_()
        else: await r.abort()
    await pg.route('**/*',route);await pg.add_init_script("(()=>{let s=4242;Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}})()")
    await pg.goto('file://'+HTML);await pg.wait_for_function("window.__dbg",timeout=120000);await pg.evaluate("__startMode('free')");await pg.wait_for_timeout(200)
    await pg.evaluate("""(()=>{window.RUN=(keys,t,f)=>{for(const k of keys)__dbg.keys[k]=true;const n=Math.round(t*120);for(let i=0;i<n;i++){__step(1/120);if(i%4==0)__frameFns();if(f)f(i)}for(const k of keys)__dbg.keys[k]=false};
      window.TIPW=()=>{const w=new THREE.Vector3().copy(__get('TIP'));__bk.localToWorld(w);return w};return 1})()""")
    return pg,errs
F1=r"""(()=>{const ex=__ex,T=__T2,N=__N,DX=__DX,X=60,Z=-95;__setMach('ex');ex.eng=2;ex.rpm=1850;ex.x=X;ex.z=Z;ex.yaw=0;ex.swing=0;ex.lift=0;ex.tip=0;
  const ci=v=>Math.round((v+160)/DX);const g0=T.h[T.near(X+5,Z)];const DEP=2.2;const inT=(i,j)=>{const x=-160+i*DX,z=-160+j*DX;return x>X+3.6&&x<X+8.5&&Math.abs(z-Z)<1.0};
  for(let j=ci(Z-4);j<=ci(Z+4);j++)for(let i=ci(X+1);i<=ci(X+11);i++){const k=j*N+i;if(inT(i,j)){T.h[k]=g0-DEP;T.c[k]=1;T.touch(k)}}
  // kovayı hendeğin uzak ucunun tabanına koy (diş ucu x≈X+7.6)
  let best=1e9,bb=null;const ybot=g0-DEP;ex.bucket=-0.9;for(let b=-0.7;b<=1.0;b+=0.02)for(let a=-2.4;a<=-0.3;a+=0.03){ex.boom=b;ex.arm=a;__pose();const w=TIPW();const e=Math.hypot(w.x-(X+7.6),(w.y-(ybot+0.08))*2,w.z-Z);if(e<best){best=e;bb=[b,a]}}
  ex.boom=bb[0];ex.arm=bb[1];__pose();for(let i=0;i<10;i++)__step(1/120);
  __set('CUTACC',1.75);__set('CUTW',1.75);__set('CUTMF',0);__set('CUTZ',0);
  const snap=[];for(let j=ci(Z-4);j<=ci(Z+4);j++)for(let i=ci(X+1);i<=ci(X+11);i++){const k=j*N+i;if(!inT(i,j))snap.push([k,T.h[k]])}
  const t0=TIPW();RUN(['KeyS'],3.0);const t1=TIPW();
  let rise=0,rk=-1;for(const[k,h]of snap){if(T.h[k]-h>rise){rise=T.h[k]-h;rk=k}}let ra=0;for(const[k,h]of snap){const x=-160+(k%N)*DX;if(x<X+8.3)ra=Math.max(ra,T.h[k]-h)}const rpos=rk>=0?[+((-160+(rk%N)*DX)-X).toFixed(2),+((-160+((rk/N)|0)*DX)-Z).toFixed(2),T.c[rk]]:null;let D=null;try{D=__get('DEPY')}catch(e){}
  return {fitErr:+best.toFixed(2),tipMove:+(t0.x-t1.x).toFixed(2),tipDepth:+(t1.y-g0).toFixed(2),surfaceRise:+rise.toFixed(3),riseAhead:+ra.toFixed(3),risePos:rpos,load:+ex.load.toFixed(2),dep:D?JSON.stringify(D):null}})()"""
F1b=r"""(()=>{const ex=__ex,T=__T2,N=__N,DX=__DX,X=60,Z=-95;__setMach('ex');ex.eng=2;ex.rpm=1850;ex.x=X;ex.z=Z;ex.yaw=0;ex.swing=0;ex.lift=0;ex.tip=0;
  const ci=v=>Math.round((v+160)/DX);const g0=T.h[T.near(X+5,Z)];const DEP=2.2;const inT=(i,j)=>{const x=-160+i*DX,z=-160+j*DX;return x>X+3.6&&x<X+8.5&&Math.abs(z-Z)<1.0};
  for(let j=ci(Z-4);j<=ci(Z+4);j++)for(let i=ci(X+1);i<=ci(X+11);i++){const k=j*N+i;if(inT(i,j)){T.h[k]=g0-DEP;T.c[k]=1;T.touch(k)}}
  // kovayı hendeğin uzak ucunun tabanına koy (diş ucu x≈X+7.6)
  let best=1e9,bb=null;const ybot=g0-DEP;ex.bucket=-0.9;for(let b=-0.7;b<=1.0;b+=0.02)for(let a=-2.4;a<=-0.3;a+=0.03){ex.boom=b;ex.arm=a;__pose();const w=TIPW();const e=Math.hypot(w.x-(X+7.6),(w.y-(ybot+0.08))*2,w.z-Z);if(e<best){best=e;bb=[b,a]}}
  ex.boom=bb[0];ex.arm=bb[1];__pose();for(let i=0;i<10;i++)__step(1/120);
  __set('CUTACC',1.75);__set('CUTW',1.75);__set('CUTMF',0);__set('CUTZ',0);
  const snap=[];for(let j=ci(Z-4);j<=ci(Z+4);j++)for(let i=ci(X+1);i<=ci(X+11);i++){const k=j*N+i;if(!inT(i,j))snap.push([k,T.h[k]])}
  const t0=TIPW();RUN(['KeyS','ArrowUp'],3.0);const t1=TIPW();
  let rise=0,rk=-1;for(const[k,h]of snap){if(T.h[k]-h>rise){rise=T.h[k]-h;rk=k}}let ra=0;for(const[k,h]of snap){const x=-160+(k%N)*DX;if(x<X+8.3)ra=Math.max(ra,T.h[k]-h)}const rpos=rk>=0?[+((-160+(rk%N)*DX)-X).toFixed(2),+((-160+((rk/N)|0)*DX)-Z).toFixed(2),T.c[rk]]:null;let D=null;try{D=__get('DEPY')}catch(e){}
  return {fitErr:+best.toFixed(2),tipMove:+(t0.x-t1.x).toFixed(2),tipDepth:+(t1.y-g0).toFixed(2),surfaceRise:+rise.toFixed(3),riseAhead:+ra.toFixed(3),risePos:rpos,load:+ex.load.toFixed(2),dep:D?JSON.stringify(D):null}})()"""
F5=r"""(()=>{const ex=__ex,T=__T2,N=__N,DX=__DX,X=60,Z=-95;__setMach('ex');ex.eng=2;ex.rpm=1850;ex.x=X;ex.z=Z;ex.yaw=0;ex.swing=0;ex.lift=0;ex.tip=0;
  const ci=v=>Math.round((v+160)/DX);const g0=T.h[T.near(X+5,Z)];const DEP=2.2;const inT=(i,j)=>{const x=-160+i*DX,z=-160+j*DX;return x>X+3.6&&x<X+8.5&&Math.abs(z-Z)<1.0};
  for(let j=ci(Z-4);j<=ci(Z+4);j++)for(let i=ci(X+1);i<=ci(X+11);i++){const k=j*N+i;if(inT(i,j)){T.h[k]=g0-DEP;T.c[k]=1;T.touch(k)}}
  // kovayı hendeğin uzak ucunun tabanına koy (diş ucu x≈X+7.6)
  let best=1e9,bb=null;const ybot=g0-DEP;const td=new THREE.Vector3();for(let b=-0.7;b<=1.0;b+=0.03)for(let a=-2.4;a<=-0.3;a+=0.04)for(let c=-2.2;c<=0.8;c+=0.06){ex.boom=b;ex.arm=a;ex.bucket=c;__pose();const w=TIPW();td.set(0.596,-0.803,0).transformDirection(__bk.matrixWorld);const e=Math.hypot(w.x-(X+7.6),(w.y-(ybot+0.12))*2,w.z-Z)+Math.hypot(td.x+0.92,td.y+0.38)*1.5;if(e<best){best=e;bb=[b,a,c]}}
  ex.boom=bb[0];ex.arm=bb[1];ex.bucket=bb[2];__pose();for(let i=0;i<10;i++)__step(1/120);
  __set('CUTACC',1.75);__set('CUTW',1.75);__set('CUTMF',0);__set('CUTZ',0);
  const snap=[];for(let j=ci(Z-4);j<=ci(Z+4);j++)for(let i=ci(X+1);i<=ci(X+11);i++){const k=j*N+i;if(!inT(i,j))snap.push([k,T.h[k]])}
  const t0=TIPW();RUN(['KeyS'],3.0);const t1=TIPW();
  let rise=0,rk=-1;for(const[k,h]of snap){if(T.h[k]-h>rise){rise=T.h[k]-h;rk=k}}let ra=0;for(const[k,h]of snap){const x=-160+(k%N)*DX;if(x<X+8.3)ra=Math.max(ra,T.h[k]-h)}const rpos=rk>=0?[+((-160+(rk%N)*DX)-X).toFixed(2),+((-160+((rk/N)|0)*DX)-Z).toFixed(2),T.c[rk]]:null;let D=null;try{D=__get('DEPY')}catch(e){}
  return {fitErr:+best.toFixed(2),tipMove:+(t0.x-t1.x).toFixed(2),tipDepth:+(t1.y-g0).toFixed(2),surfaceRise:+rise.toFixed(3),riseAhead:+ra.toFixed(3),risePos:rpos,load:+ex.load.toFixed(2),dep:D?JSON.stringify(D):null}})()"""
F5b=r"""(()=>{const ex=__ex,T=__T2,N=__N,DX=__DX,X=60,Z=-95;__setMach('ex');ex.eng=2;ex.rpm=1850;ex.x=X;ex.z=Z;ex.yaw=0;ex.swing=0;ex.lift=0;ex.tip=0;
  const ci=v=>Math.round((v+160)/DX);const g0=T.h[T.near(X+5,Z)];const DEP=2.2;const inT=(i,j)=>{const x=-160+i*DX,z=-160+j*DX;return x>X+3.6&&x<X+8.5&&Math.abs(z-Z)<1.0};
  for(let j=ci(Z-4);j<=ci(Z+4);j++)for(let i=ci(X+1);i<=ci(X+11);i++){const k=j*N+i;if(inT(i,j)){T.h[k]=g0-DEP;T.c[k]=1;T.touch(k)}}
  // kovayı hendeğin uzak ucunun tabanına koy (diş ucu x≈X+7.6)
  let best=1e9,bb=null;const ybot=g0-DEP;const td=new THREE.Vector3();for(let b=-0.7;b<=1.0;b+=0.03)for(let a=-2.4;a<=-0.3;a+=0.04)for(let c=-2.2;c<=0.8;c+=0.06){ex.boom=b;ex.arm=a;ex.bucket=c;__pose();const w=TIPW();td.set(0.596,-0.803,0).transformDirection(__bk.matrixWorld);const e=Math.hypot(w.x-(X+7.6),(w.y-(ybot+0.12))*2,w.z-Z)+Math.hypot(td.x+0.92,td.y+0.38)*1.5;if(e<best){best=e;bb=[b,a,c]}}
  ex.boom=bb[0];ex.arm=bb[1];ex.bucket=bb[2];__pose();for(let i=0;i<10;i++)__step(1/120);
  __set('CUTACC',1.75);__set('CUTW',1.75);__set('CUTMF',0);__set('CUTZ',0);
  const snap=[];for(let j=ci(Z-4);j<=ci(Z+4);j++)for(let i=ci(X+1);i<=ci(X+11);i++){const k=j*N+i;if(!inT(i,j))snap.push([k,T.h[k]])}
  const t0=TIPW();window.MX={bf:0,pa:0,pb:0,n:0};RUN(['KeyS','ArrowUp'],3.0,i=>{const B=__get('BFDBG');MX.bf=Math.max(MX.bf,B.F);MX.pa=Math.max(MX.pa,(ex.p.arm||0)/1e5);MX.n=Math.max(MX.n,__get('BLK').n)});const t1=TIPW();
  let rise=0,rk=-1;for(const[k,h]of snap){if(T.h[k]-h>rise){rise=T.h[k]-h;rk=k}}let ra=0;for(const[k,h]of snap){const x=-160+(k%N)*DX;if(x<X+8.3)ra=Math.max(ra,T.h[k]-h)}const rpos=rk>=0?[+((-160+(rk%N)*DX)-X).toFixed(2),+((-160+((rk/N)|0)*DX)-Z).toFixed(2),T.c[rk]]:null;let D=null;try{D=__get('DEPY')}catch(e){}
  return {MX:JSON.stringify(MX),fitErr:+best.toFixed(2),tipMove:+(t0.x-t1.x).toFixed(2),tipDepth:+(t1.y-g0).toFixed(2),surfaceRise:+rise.toFixed(3),riseAhead:+ra.toFixed(3),risePos:rpos,load:+ex.load.toFixed(2),dep:D?JSON.stringify(D):null}})()"""
F5c=r"""(()=>{const ex=__ex,T=__T2,N=__N,DX=__DX,X=60,Z=-95;__setMach('ex');ex.eng=2;ex.rpm=1850;ex.x=X;ex.z=Z;ex.yaw=0;ex.swing=0;ex.lift=0;ex.tip=0;
  const ci=v=>Math.round((v+160)/DX);const g0=T.h[T.near(X+5,Z)];const DEP=2.2;const inT=(i,j)=>{const x=-160+i*DX,z=-160+j*DX;return x>X+3.6&&x<X+8.5&&Math.abs(z-Z)<1.0};
  for(let j=ci(Z-4);j<=ci(Z+4);j++)for(let i=ci(X+1);i<=ci(X+11);i++){const k=j*N+i;if(inT(i,j)){T.h[k]=g0-DEP;T.c[k]=1;T.touch(k)}}
  // kovayı hendeğin uzak ucunun tabanına koy (diş ucu x≈X+7.6)
  let best=1e9,bb=null;const ybot=g0-DEP;const td=new THREE.Vector3();for(let b=-0.7;b<=1.0;b+=0.03)for(let a=-2.4;a<=-0.3;a+=0.04)for(let c=-2.2;c<=0.8;c+=0.06){ex.boom=b;ex.arm=a;ex.bucket=c;__pose();const w=TIPW();td.set(0.596,-0.803,0).transformDirection(__bk.matrixWorld);const e=Math.hypot(w.x-(X+7.6),(w.y-(ybot+0.12))*2,w.z-Z)+Math.hypot(td.x+0.92,td.y+0.38)*1.5;if(e<best){best=e;bb=[b,a,c]}}
  ex.boom=bb[0];ex.arm=bb[1];ex.bucket=bb[2];__pose();for(let q=0;q<300&&__get('plowClear')()<-0.02;q++){ex.boom+=0.002;__pose()}for(let i=0;i<10;i++)__step(1/120);
  __set('CUTACC',1.75);__set('CUTW',1.75);__set('CUTMF',0);__set('CUTZ',0);
  const snap=[];for(let j=ci(Z-4);j<=ci(Z+4);j++)for(let i=ci(X+1);i<=ci(X+11);i++){const k=j*N+i;if(!inT(i,j))snap.push([k,T.h[k]])}
  const t0=TIPW();window.MX={bf:0,pa:0,pb:0,n:0};RUN(['KeyS','ArrowUp'],3.0,i=>{const B=__get('BFDBG');MX.bf=Math.max(MX.bf,B.F);MX.pa=Math.max(MX.pa,(ex.p.arm||0)/1e5);MX.n=Math.max(MX.n,__get('BLK').n)});const t1=TIPW();
  let rise=0,rk=-1;for(const[k,h]of snap){if(T.h[k]-h>rise){rise=T.h[k]-h;rk=k}}let ra=0;for(const[k,h]of snap){const x=-160+(k%N)*DX;if(x<X+8.3)ra=Math.max(ra,T.h[k]-h)}const rpos=rk>=0?[+((-160+(rk%N)*DX)-X).toFixed(2),+((-160+((rk/N)|0)*DX)-Z).toFixed(2),T.c[rk]]:null;let D=null;try{D=__get('DEPY')}catch(e){}
  return {MX:JSON.stringify(MX),fitErr:+best.toFixed(2),tipMove:+(t0.x-t1.x).toFixed(2),tipDepth:+(t1.y-g0).toFixed(2),surfaceRise:+rise.toFixed(3),riseAhead:+ra.toFixed(3),risePos:rpos,load:+ex.load.toFixed(2),dep:D?JSON.stringify(D):null}})()"""
F2=r"""(()=>{const ex=__ex,TRE=__get('TRE');__setMach('ex');ex.eng=2;ex.rpm=1850;
  // ağacı ekskavatörün kolunun yanına taşı: kolun 4 m ötesinde, dönüş yönünde
  let ti=0;for(let i=0;i<TRE.n;i++)if(TRE.st[i]===0){ti=i;break}const X=ex.x,Z=ex.z;ex.yaw=0;ex.swing=0;ex.boom=0.5;ex.arm=-1.2;ex.bucket=-0.5;__pose();
  const p=new THREE.Vector3(1.5,0,0).applyMatrix4(__get('armG').matrixWorld);
  // ağacı kolun yanına (dönüş yönünde 1.2 m) koy
  const sideA=-0.35;const r=Math.hypot(p.x-X,p.z-Z);TRE.x[ti]=X+Math.cos(sideA)*r;TRE.z[ti]=Z-Math.sin(sideA)*r;TRE.y[ti]=__T2.sample(TRE.x[ti],TRE.z[ti]);TRE.th[ti]=0;__get('tgSet')(ti);__get('treeMat')(ti);
  const res={tree:ti,s:+TRE.s[ti].toFixed(2),lean:[]};let fellAt=-1;
  RUN(['KeyD'],3,i=>{if(i%30==0)res.lean.push(+(TRE.th[ti]*57.3).toFixed(1));if(fellAt<0&&TRE.st[ti]>0)fellAt=i/120});
  RUN([],3);res.fellAt=fellAt;res.state=TRE.st[ti];res.dir=[+TRE.dx[ti].toFixed(2),+TRE.dz[ti].toFixed(2)];res.root=TRE.root[ti];res.pushN=__get('TPUSH').n;return res})()"""
F3=r"""(()=>{const ex=__ex,TRE=__get('TRE'),T=__T2;__setMach('ex');ex.eng=2;ex.rpm=1850;const X=60,Z=-95;ex.x=X;ex.z=Z;ex.yaw=0;ex.swing=0;__get('setTool')('grapple');
  // kıskacı dik aşağı bakacak (+x yerel aşağı) ayarla, boğazı yerden 1.2 m yukarıda
  let best=1e9,bb=null;const gy=T.sample(X+6,Z);for(let b=-0.4;b<=1.0;b+=0.02)for(let a=-2.2;a<=-0.5;a+=0.04)for(let k=-2.0;k<=1.0;k+=0.05){ex.boom=b;ex.arm=a;ex.bucket=k;__pose();
     const d=new THREE.Vector3(1,0,0).transformDirection(__bk.matrixWorld);const w=new THREE.Vector3(1.8,0.31,0).applyMatrix4(__bk.matrixWorld);const e=Math.abs(d.y+1)*3+Math.hypot(w.x-(X+6),w.y-(gy+1.3));if(e<best){best=e;bb=[b,a,k]}}
  [ex.boom,ex.arm,ex.bucket]=bb;__pose();for(let i=0;i<30;i++)__step(1/120);__get('grapStep')(0);
  const th=new THREE.Vector3(1.02,0,0).applyMatrix4(__get('grRot').matrixWorld);
  // kıskacın altına iki tomruk (yan yana, kıskaç düzlemine dik) koy
  const L=TRE.logs;const n0=L.length;const ax=new THREE.Vector3(0,0,1).transformDirection(__get('grRot').matrixWorld),a=Math.atan2(-ax.z,ax.x);
  for(const o of[0,0.37])L.push({x:th.x+Math.sin(a)*o,z:th.z+Math.cos(a)*o,y:T.sample(th.x,th.z)+0.2,a,s:1});__get('logDraw')();
  const r={fit:+best.toFixed(2),throatH:+(th.y-gy).toFixed(2)};
  const TH=()=>new THREE.Vector3(1.02,0,0).applyMatrix4(__get('grRot').matrixWorld).y-gy;for(let q=0;q<60&&TH()>0.32;q++)RUN(['ArrowUp'],0.05);r.throatAfterLower=+(new THREE.Vector3(1.02,0,0).applyMatrix4(__get('grRot').matrixWorld).y-gy).toFixed(2);
  __get('grapToggle')();RUN([],1.0);const G=__get('GRB');r.held=G.held.length;r.massKg=Math.round(G.mass);
  RUN(['ArrowDown'],2.0);r.logY=+(L[n0].y-gy).toFixed(2);r.pB=Math.round((ex.p.boom||0)/1e5);
  RUN(['KeyA'],1.5);__get('grapToggle')();RUN([],1.2);r.heldAfter=G.held.length;r.restY=[+(L[n0].y-T.sample(L[n0].x,L[n0].z)).toFixed(2),+(L[n0+1].y-T.sample(L[n0+1].x,L[n0+1].z)).toFixed(2)];
  return r})()"""
F4=r"""(()=>{const V=__get('VEH'),v=V.lb,LGD=__get('LGD'),LBD=__get('LBD'),TRL=__get('TRL'),TRE=__get('TRE');__setMach('lb');v.eng=2;v.rpm=1200;
  const r={start:TRL.att};
  // lowbed'i ayır
  v.v=0;__get('trlCouple')();r.afterDetach=TRL.att;const lbK=[LBD.Kx,LBD.Kz];
  // tomruk dorsesinin önüne konum: beşinci teker pime 0.6 m
  v.yaw=LGD.t;v.x=LGD.Kx+Math.cos(v.yaw)*(1.7+0.6);v.z=LGD.Kz-Math.sin(v.yaw)*(1.7+0.6);v.v=0;for(let i=0;i<20;i++)__step(1/120);
  __get('trlCouple')();r.afterCouple=TRL.att;
  // dorseye 3 tomruk koy, ilerle
  const L=TRE.logs,n0=L.length;for(let q=0;q<3;q++){const lx=-3.4-q*0.0,lz=-0.4+q*0.4;const x=LGD.Kx+lx*LGD.c+lz*LGD.s,z=LGD.Kz-lx*LGD.s+lz*LGD.c;const l={x,z,y:0,a:LGD.t,s:1};l.y=__get('logRest')(l,null);L.push(l);__get('lgTake')(l)}
  r.onTrailer=L.filter(l=>l.tr).length;const k0=[LGD.Kx,LGD.Kz],l0=[L[n0].x,L[n0].z];
  RUN(['KeyW'],6);r.trailerMoved=+Math.hypot(LGD.Kx-k0[0],LGD.Kz-k0[1]).toFixed(2);r.logMoved=+Math.hypot(L[n0].x-l0[0],L[n0].z-l0[1]).toFixed(2);
  r.lowbedStayed=+Math.hypot(LBD.Kx-lbK[0],LBD.Kz-lbK[1]).toFixed(3);r.mass=v.M;r.v=+v.v.toFixed(2);r.logAboveDeck=+(L[n0].y-(LGD.gK+1.55)).toFixed(2);return r})()"""
T={'F1':F1,'F1b':F1b,'F5':F5,'F5b':F5b,'F5c':F5c,'F2':F2,'F3':F3,'F4':F4}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        for nm,js in T.items():
            if ONLY and nm not in ONLY:continue
            pg,errs=await page(b)
            try:r=await pg.evaluate(js)
            except Exception as e:r='HATA '+str(e)[:400]
            print(nm,r,errs[:2],flush=True);await pg.close()
        await b.close()
asyncio.run(main())
