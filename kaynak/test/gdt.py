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
        r=await E("""(()=>{const G=__GD,T=__T2,out=[];__activate('gd',{x:-40,z:-100,yaw:0});__setMach('gd');G.eng=2;G.rpm=1800;let t=0;const ci=v=>Math.round((v+160)/__DX);
          const run=(keys,tt)=>{for(const k of keys)__dbg.keys[k]=true;const N=Math.round(tt*120);for(let i=0;i<N;i++){__step(1/120);t+=1/120;if(i%4==0){__frameFns();T.relax(2,ci(G.x)-46,ci(G.x)+46,ci(G.z)-46,ci(G.z)+46)}
            if(i%120==119)out.push([t|0,keys.join('+'),'x',+G.x.toFixed(1),'v',+G.v.toFixed(2),'bl',+(G.bl||0).toFixed(2),'cut_kN',+((G.cut||0)/1e3).toFixed(0)])}for(const k of keys)__dbg.keys[k]=false};
          for(let i=0;i<30;i++)__step(1/120);run(['ArrowUp'],2);run(['KeyW'],6);run(['KeyW','ArrowUp'],3);run(['KeyW'],5);return out})()""")
        for x in r:print(x)
        print(errs[:2]);await b.close()
asyncio.run(main())
