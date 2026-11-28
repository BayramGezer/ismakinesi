import asyncio,sys,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':900,'height':600})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' '+str(e.stack)[:300]))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE, content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*', route)
        await pg.goto('file:///home/claude/ekskavator/test.html')
        await pg.wait_for_function("window.__dbg",timeout=120000)
        E=pg.evaluate
        await E("__startMode('free')");await pg.wait_for_timeout(500)
        await E("""window.RUN=(N,fn)=>{const ci=x=>Math.round((x+160)/__DX);for(let i=0;i<N;i++){if(fn)fn(i);__step(1/120);if(i%4==0){__frameFns();const m=__curM();__T2.relax(2,ci(m.x)-46,ci(m.x)+46,ci(m.z)-46,ci(m.z)+46)}}};
          window.LG=()=>{const L=__massLedger();return L.total-L.src+L.sink};
          window.WM=(x0,x1,z0,z1)=>{const c=v=>Math.round((v+160)/__DX);return __massGrid(c(x0),c(x1),c(z0),c(z1))/1000};
          window.WV=(x0,x1,z0,z1)=>{const T=__T2;let v=0,mn=0,mx=0;for(let j=Math.round((z0+160)/__DX);j<=Math.round((z1+160)/__DX);j++)for(let i=Math.round((x0+160)/__DX);i<=Math.round((x1+160)/__DX);i++){const k=j*__N+i,d=T.h[k]-T.h0[k];v+=d;mn=Math.min(mn,d);mx=Math.max(mx,d)}return[v*__DX*__DX,mn,mx]};
          window.tipAt=(x,y)=>{const tp=new THREE.Vector3();let best=null;const ex=__ex,T=__T2;for(let b=-0.6;b<=1;b+=0.02){ex.boom=b;__pose();__bk.updateMatrixWorld(true);const t=new THREE.Vector3(1.70,0.03,0).applyMatrix4(__bk.matrixWorld);const d=Math.abs(t.y-y);if(!best||d<best[0])best=[d,b]}ex.boom=best[1];__pose();return best[0]};""")
        R={}
        # T0 taban defter + performans
        r=await E("(()=>{const t0=performance.now();RUN(240);const ms=(performance.now()-t0)/240;const L=__massLedger();window.L0=L;window.LP=LG();return [ms,L.total]})()")
        R['perf_ms_per_step']=round(r[0],2);print('perf step ms',r,errs[:2])
        # T1 kazı: ekskavatör sağlam toprakta kinematik kazı (arm çekme + kova kapama)
        r=await E("""(()=>{const ex=__ex,T=__T2,X=30,Z=-100;__setMach('ex');ex.eng=2;ex.x=X;ex.z=Z;ex.yaw=0;ex.swing=0;ex.lift=0;ex.tip=0;ex.arm=-0.75;ex.bucket=-1.0;ex.load=0;
          tipAt(X+5.6,T.sample(X+5.6,Z)-0.25);RUN(4);const v0=WV(X+1,X+8,Z-1.5,Z+1.5),m0=WM(X-1,X+10,Z-4,Z+4);let fmax=0;
          RUN(320,i=>{ex.arm-=0.0045;ex.bucket-=0.0028;ex.v.arm=ex.v.bucket=0;fmax=Math.max(fmax,__CUTFS.length())});
          const v1=WV(X+1,X+8,Z-1.5,Z+1.5);window.DUGV=v1[0]-v0[0];window.M1=m0;return {dMass_t:+(WM(X-1,X+10,Z-4,Z+4)-m0).toFixed(3),bucket_t:+(ex.load*1.44).toFixed(2),minDepth:+v1[1].toFixed(2),load:+ex.load.toFixed(3),Fmax_kN:+(fmax/1000).toFixed(1),dig:JSON.stringify(__DIGDBG)}})()""")
        R['T1']=r;print('  dM',await E('(()=>{const v=LG();const d=v-(window.LP||window.L0.total);window.LP=v;return (d/1000).toFixed(3)})()'));print('T1 kazı',r,errs[:2])
        # T3 kalıcılık: kovayı kaldır, 5 sn bekle
        r=await E("""(()=>{const ex=__ex,X=30,Z=-100;RUN(240,i=>{ex.boom=Math.min(1,ex.boom+0.004);ex.v.boom=0});RUN(240,i=>{ex.bucket=Math.max(-2.6,ex.bucket-0.006);ex.v.bucket=0});const a=WV(X+1,X+8,Z-1.5,Z+1.5);RUN(600);const c=WV(X+1,X+8,Z-1.5,Z+1.5);return {dMass_t:+(WM(X-1,X+10,Z-4,Z+4)-window.M1).toFixed(3),minDepth:+c[1].toFixed(2),load:+ex.load.toFixed(3)}})()""")
        R['T3']=r;print('  dM',await E('(()=>{const v=LG();const d=v-(window.LP||window.L0.total);window.LP=v;return (d/1000).toFixed(3)})()'));print('T3 kalıcı',r,errs[:2])
        # T4 taşıma: 90° dön
        r=await E("""(()=>{const ex=__ex,l0=ex.load;RUN(360,i=>{ex.swing+=Math.PI/2/360;ex.v.swing=0});RUN(60);return {l0:+l0.toFixed(3),l1:+ex.load.toFixed(3),ratio:+(ex.load/Math.max(1e-6,l0)).toFixed(3)}})()""")
        R['T4']=r;print('  dM',await E('(()=>{const v=LG();const d=v-(window.LP||window.L0.total);window.LP=v;return (d/1000).toFixed(3)})()'));print('T4 taşıma',r,errs[:2])
        # T7 yük → devirme momenti ve kaldırma kapasitesi
        r=await E("""(()=>{return {Mt_kNm:+(__BAL.mt/1000).toFixed(1),Ms_kNm:+(__BAL.ms/1000).toFixed(1),stab:+__BAL.stab.toFixed(2),cap_t:+(__BAL.cap/1000).toFixed(1),load:+__ex.load.toFixed(2)}})()""")
        R['T7_loaded']=r;print('T7 yüklü',r)
        # T5 döküm: kovayı aç, 8 sn bekle; yığın eğimi
        r=await E("""(()=>{const ex=__ex,T=__T2;const tp=new THREE.Vector3(1.7,0.03,0).applyMatrix4(__bk.matrixWorld);const cx=tp.x,cz=tp.z;const v0=WV(cx-4,cx+4,cz-4,cz+4);
          RUN(200,i=>{ex.bucket=Math.min(0.28,ex.bucket+0.03);ex.v.bucket=0});RUN(1100);const v1=WV(cx-4,cx+4,cz-4,cz+4);
          let smax=0,hmax=-9;for(let j=-11;j<=11;j++)for(let i=-11;i<=11;i++){const x=cx+i*__DX,z=cz+j*__DX,k=T.near(x,z),k2=T.near(x+__DX,z);if(T.c[k]<0.5&&T.c[k2]<0.5)smax=Math.max(smax,Math.abs(T.h[k]-T.h[k2])/__DX);hmax=Math.max(hmax,T.h[k]-T.h0[k])}
          const kk=T.near(cx,cz);return {dV:+(v1[0]-v0[0]).toFixed(3),pileH:+hmax.toFixed(2),maxSlope:+smax.toFixed(2),repose:+__reposeT(kk).toFixed(2),load:+ex.load.toFixed(3)}})()""")
        R['T5']=r;print('  dM',await E('(()=>{const v=LG();const d=v-(window.LP||window.L0.total);window.LP=v;return (d/1000).toFixed(3)})()'));print('T5 döküm',r,errs[:2])
        r=await E("""(()=>({Mt_kNm:+(__BAL.mt/1000).toFixed(1),stab:+__BAL.stab.toFixed(2),cap_t:+(__BAL.cap/1000).toFixed(1),load:+__ex.load.toFixed(2)}))()""")
        R['T7_empty']=r;print('T7 boş',r)
        # T2 önde birikme: dozer bıçağı sağlam toprakta
        r=await E("""(()=>{__activate('dz',{x:-20,z:-112,yaw:0});__setMach('dz');const D=__DZ;D.eng=2;D.rpm=1800;D.auto=false;D.x=-20;D.z=-112;D.yaw=0;D.v=0;RUN(30);const v0=WV(-22,-6,-114.5,-109.5);
          RUN(480,i=>{D.bl=-0.12;__dbg.keys.KeyW=true});__dbg.keys.KeyW=false;const v1=WV(-22,-6,-114.5,-109.5);let mk=0,mv=-9;for(let j=Math.round((-114.5+160)/__DX);j<=Math.round((-109.5+160)/__DX);j++)for(let i=Math.round((-22+160)/__DX);i<=Math.round((-6+160)/__DX);i++){const k=j*__N+i,d=__T2.h[k]-__T2.h0[k];if(d>mv){mv=d;mk=k}}return {at:[(-160+(mk%__N)*__DX).toFixed(1),(-160+((mk/__N)|0)*__DX).toFixed(1),__T2.c[mk],__LDA()[mk].toFixed(2)],moved:+(D.x+20).toFixed(1),vpile:+D.vpile.toFixed(2),maxRise:+v1[2].toFixed(2),minCut:+v1[1].toFixed(2),dVnet:+(v1[0]-v0[0]).toFixed(2)}})()""")
        R['T2']=r;print('  dM',await E('(()=>{const v=LG();const d=v-(window.LP||window.L0.total);window.LP=v;return (d/1000).toFixed(3)})()'));print('T2 önde birikme',r,errs[:2])
        # T6 malzeme: aynı kesme (d=0.3 m, w=1.2 m, 40°, 0.5 m/s) farklı malzemelerde kuvvet
        r=await E("""(()=>{const o=[0,0],M=__MAT,res={};const DG=Math.PI/180;
          const C=[['üst toprak (sağlam)',30,15e3,1800],['kil (sağlam)',22,45e3,1850],['kil (ıslak)',17,11e3,1850],['kuru kum (gevşek)',33,0,1700/1.12],['nemli kum (gevşek)',33,4e3,1700/1.12],['gevşek toprak',30,1.5e3,1800/1.25],['sıkışmış toprak',33,9e3,1800],['çakıl (gevşek)',38,0,1900/1.12],['kırılmış taş',42,0,2350/1.35],['ayrışmış kaya (sağlam)',40,400e3,2350]];
          for(const[n,ph,c,rho] of C){__wedgeF(0.3,1.2,40*DG,ph*DG,ph*DG*0.6,c,c*0.5,rho,0,0.5,o);res[n]=+(Math.hypot(o[0],o[1])/1000).toFixed(1)}return res})()""")
        R['T6_kN']=r;print('T6 malzeme kN',r)
        # T8 palet: gevşek dolgu üzerinde ve sağlam zeminde sürüş
        r=await E("""(()=>{const ex=__ex,T=__T2;const out={};for(const [nm,X,Z,fill] of [['gevşek',0,-125,true],['sağlam',0,-135,false]]){
            if(fill){window.FILLM=(window.FILLM||0)+260*0.25*1440;for(let a=0;a<260;a++)T.deposit(X-3+Math.random()*12,Z-2.5+Math.random()*5,0.25,0);{const ci=v=>Math.round((v+160)/__DX);for(let q=0;q<30;q++)T.relax(3,ci(X-8),ci(X+14),ci(Z-8),ci(Z+8))}}
            __setMach('ex');ex.eng=2;ex.rpm=1800;ex.x=X;ex.z=Z;ex.yaw=0;ex.swing=0;ex.lift=0;ex.tip=0;ex.boom=1.0;ex.arm=-2.2;ex.bucket=-2.6;RUN(20);const P0=__props(T.near(X+3,Z+1.15));out[nm+'_zemin']=(P0.intact?'sağlam ':'gevşek ')+__MAT[P0.kind].n;const HH=T.h.slice();RUN(600,i=>{__dbg.keys.KeyQ=__dbg.keys.KeyE=true});__dbg.keys.KeyQ=__dbg.keys.KeyE=false;RUN(30);let d=0;for(let s=-1;s<=1;s+=2)for(let a=2;a<6;a+=0.35){const k=T.near(X+a,Z+s*1.15);d=Math.min(d,T.h[k]-HH[k])}out[nm]={moved:+(ex.x-X).toFixed(1),rut_cm:+(d*100).toFixed(1),p_kPa:+(__TERR.p/1000).toFixed(0),sink_cm:+(__TERR.z*100).toFixed(1),bearing_kPa:+(__TERR.q/1000).toFixed(0)}}return out})()""")
        R['T8']=r;print('  dM',await E('(()=>{const v=LG();const d=v-(window.LP||window.L0.total);window.LP=v;return (d/1000).toFixed(3)})()'));print('T8 palet',r,errs[:2])
        # T9 kütle
        r=await E("""(()=>{RUN(600);const L=__massLedger(),L0=window.L0;const net=(L.total-L0.total)-(L.src-L0.src)+(L.sink-L0.sink);const fill=window.FILLM||0;return {fill_test_t:+(fill/1000).toFixed(2),net_minus_fill_t:+((net-fill)/1000).toFixed(3),grid_t:+((L.grid-L0.grid)/1000).toFixed(2),dem_t:+((L.dem-L0.dem)/1000).toFixed(2),pend_t:+((L.pend-L0.pend)/1000).toFixed(2),beds_t:+((L.beds-L0.beds)/1000).toFixed(2),src_t:+((L.src-L0.src)/1000).toFixed(2),sink_t:+((L.sink-L0.sink)/1000).toFixed(2),net_t:+(net/1000).toFixed(3),by:JSON.stringify(__LED.by)}})()""")
        R['T9']=r;print('T9 kütle',r,errs[:2])
        # T6b: gerçek kinematik kazı, hazırlanmış zeminlerde (aynı hareket)
        for nm,prep in [('üst toprak (sağlam)',''),('kil (sağlam, 0.6 m altı)','for(const k of K){T.h[k]=T.h0[k]-0.6}'),('kum (sağlam, -3.5 m)','for(const k of K){T.h[k]=-3.5}'),('gevşek toprak yığını','for(let a=0;a<220;a++)T.deposit(X+3+Math.random()*6,Z-2+Math.random()*4,0.25,0);for(let q=0;q<20;q++)T.relax(3,0,__N-1,0,__N-1)'),('çakıl yığını','for(let a=0;a<220;a++)T.deposit(X+3+Math.random()*6,Z-2+Math.random()*4,0.25,2.2);for(let q=0;q<20;q++)T.relax(3,0,__N-1,0,__N-1)'),('ayrışmış kaya (-7.5 m)','for(const k of K){T.h[k]=-7.5}')]:
            X={'üst toprak (sağlam)':40,'kil (sağlam, 0.6 m altı)':60,'kum (sağlam, -3.5 m)':80,'gevşek toprak yığını':100,'çakıl yığını':120,'ayrışmış kaya (-7.5 m)':140}[nm]
            r=await E("""(()=>{const ex=__ex,T=__T2,X=%s,Z=-150;const K=[];for(let j=Math.round((Z-4+160)/__DX);j<=Math.round((Z+4+160)/__DX);j++)for(let i=Math.round((X+2+160)/__DX);i<=Math.round((X+10+160)/__DX);i++){K.push(j*__N+i)}
              %s;for(const k of K)T.touch(k);T.dirty=true;
              __setMach('ex');ex.x=X;ex.z=Z;ex.yaw=0;ex.swing=0;ex.lift=0;ex.tip=0;ex.arm=-0.75;ex.bucket=-1.0;ex.load=0;
              const kk=T.near(X+5.6,Z),P=__props(kk),pre={mat:__MAT[P.kind].n,intact:P.intact,phi:+(P.phi*57.3).toFixed(0),c_kPa:+(P.c/1000).toFixed(1)};const e=tipAt(X+5.6,T.sample(X+5.6,Z)-0.25);RUN(4);let f=0,n=0,fm=0;RUN(240,i=>{ex.arm-=0.0045;ex.bucket-=0.0028;ex.v.arm=ex.v.bucket=0;const F=__CUTFS.length();if(F>1){f+=F;n++;fm=Math.max(fm,F)}});
              return Object.assign(pre,{reachErr:+e.toFixed(2),meanF_kN:+(f/Math.max(1,n)/1000).toFixed(1),maxF_kN:+(fm/1000).toFixed(1),load:+ex.load.toFixed(2)})})()""" % (X,prep))
            R['T6_'+nm]=r;print('T6',nm,r,errs[:2])
        json.dump(R,open('/tmp/fiz.json','w'),ensure_ascii=False,indent=1)
        print('ERRS',errs[:3]);await b.close()
asyncio.run(main())
