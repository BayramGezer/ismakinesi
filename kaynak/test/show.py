import asyncio
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':1100,'height':700});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route);await pg.goto('file:///tmp/test_v029c.html');await pg.wait_for_function("window.__dbg",timeout=120000);await pg.evaluate("__startMode('free')")
        E=pg.evaluate
        await E("""(()=>{window.RUN=(keys,t)=>{for(const k of keys)__dbg.keys[k]=true;for(let i=0;i<t*120;i++){__step(1/120);if(i%4==0)__frameFns()}for(const k of keys)__dbg.keys[k]=false};return 1})()""")
        # 1) ağaç devirme: ağacı kolun yanına koy, döndür
        r=await E("""(()=>{const ex=__ex,TRE=__get('TRE');__setMach('ex');ex.eng=2;ex.rpm=1850;ex.yaw=0;ex.swing=0;ex.boom=0.5;ex.arm=-1.2;ex.bucket=-0.5;__pose();
          const p=new THREE.Vector3(1.5,0,0).applyMatrix4(__get('armG').matrixWorld);const r=Math.hypot(p.x-ex.x,p.z-ex.z);
          for(const [ti,a] of [[0,-0.35],[1,-0.6]]){TRE.x[ti]=ex.x+Math.cos(a)*(r+(ti?1.5:0));TRE.z[ti]=ex.z-Math.sin(a)*(r+(ti?1.5:0));TRE.y[ti]=__T2.sample(TRE.x[ti],TRE.z[ti]);TRE.th[ti]=0;TRE.st[ti]=0;__get('tgSet')(ti);__get('treeMat')(ti)}__get('treesUpd')();
          RUN(['KeyD'],0.55);return [ex.x,ex.z,TRE.x[0],TRE.z[0]]})()""")
        x,z=r[2],r[3];y=await E(f"__T2.sample({x},{z})")
        await E(f"window.__CAMO=[{x+9},{y+5},{z+12},{x-2},{y+4},{z}]");await pg.wait_for_timeout(1200);await pg.screenshot(path='show_tree.png')
        # 2) tomruk dorsesi + kıskaç
        await E("""(()=>{const V=__get('VEH'),v=V.lb,LGD=__get('LGD'),TRL=__get('TRL'),TRE=__get('TRE'),ex=__ex;__get('ACT').lb=true;__get('applyMachines')();
          __setMach('lb');v.eng=2;v.v=0;__get('trlCouple')();v.yaw=LGD.t;v.x=LGD.Kx+Math.cos(v.yaw)*2.3;v.z=LGD.Kz-Math.sin(v.yaw)*2.3;for(let i=0;i<20;i++)__step(1/120);__get('trlCouple')();
          const L=TRE.logs;for(let q=0;q<7;q++){const lx=-3.6-(q>3?4.6:0),lz=-0.75+(q%4)*0.5;const x=LGD.Kx+lx*LGD.c+lz*LGD.s,z=LGD.Kz-lx*LGD.s+lz*LGD.c;const l={x,z,y:0,a:LGD.t,s:1};l.y=__get('logRest')(l,null);L.push(l);__get('lgTake')(l)}__get('logDraw')();
          // ekskavatörü dorsenin yanına, kıskaçla 2 tomruk tutar halde
          __setMach('ex');ex.x=LGD.Kx-Math.cos(LGD.t)*6+Math.sin(LGD.t)*6.5;ex.z=LGD.Kz+Math.sin(LGD.t)*6+Math.cos(LGD.t)*6.5;ex.yaw=LGD.t-Math.PI/2;ex.swing=0;__get('setTool')('grapple');ex.boom=0.75;ex.arm=-1.0;ex.bucket=0.55;__pose();for(let i=0;i<30;i++)__step(1/120);
          __get('grapStep')(0);const th=new THREE.Vector3(1.02,0,0).applyMatrix4(__get('grRot').matrixWorld);const ax=new THREE.Vector3(0,0,1).transformDirection(__get('grRot').matrixWorld),a=Math.atan2(-ax.z,ax.x);
          for(const o of[0,0.37])L.push({x:th.x+Math.sin(a)*o,z:th.z+Math.cos(a)*o,y:th.y,a,s:1});__get('grapToggle')();RUN([],0.8);return 1})()""")
        r=await E("(()=>{const L=__get('LGD');return [L.Kx,L.gK,L.Kz,L.t,__ex.x,__ex.z]})()")
        x,y,z,t,exx,exz=r;cx=(x+exx)/2-3;cz=(z+exz)/2
        await E(f"window.__CAMO=[{cx+10},{y+7},{cz+11},{cx},{y+1.5},{cz}]");await pg.wait_for_timeout(1500);await pg.screenshot(path='show_logs.png')
        print(errs[:3]);await b.close()
asyncio.run(main())
