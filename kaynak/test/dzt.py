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
        r=await E("""(()=>{const D=__DZ,T=__T2,out=[];__activate('dz',{x:-40,z:-100,yaw:0});__setMach('dz');D.eng=2;D.rpm=1800;D.x=-40;D.z=-100;D.yaw=0;D.v=0;D.bl=0.3;D.auto=false;const p=new THREE.Vector3();
          const ci=v=>Math.round((v+160)/__DX);let t=0;
          const run=(keys,tt)=>{for(const k of keys)__dbg.keys[k]=true;const N=Math.round(tt*120);for(let i=0;i<N;i++){__step(1/120);t+=1/120;if(i%4==0){__frameFns();T.relax(2,ci(D.x)-46,ci(D.x)+46,ci(D.z)-46,ci(D.z)+46)}
            if(i%120==119){p.set(3.62,D.bl,0);__dzG.localToWorld(p);const k=T.near(p.x,p.z);const f=v=>v===undefined?'U':+(+v).toFixed(2);out.push([t|0,keys.join('+'),'x',f(D.x),'v',f(D.v),'bl',f(D.bl),'edgeY',f(p.y),'g0',f(__T.h0?__T.h0[k]:k),'pitch',f(__dzG.rotation.z*57.3),'cut_kN',f(D.cut/1e3),'push_kN',f(D.fpush/1e3),'slip',f(D.slip)])}}
            for(const k of keys)__dbg.keys[k]=false};
          for(let i=0;i<30;i++)__step(1/120);run(['ArrowUp'],2.5);run(['KeyW','ArrowUp'],4);run(['KeyW'],14);run(['ArrowDown'],2);run(['KeyS'],4);return out})()""")
        for x in r:print(x)
        print(errs[:2]);await b.close()
asyncio.run(main())
