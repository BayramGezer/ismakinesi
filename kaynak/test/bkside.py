import asyncio,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        ctx=await b.new_context(viewport={'width':800,'height':600});pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_v036.html');await pg.wait_for_function("window.__dbg",timeout=120000)
        await pg.evaluate("document.querySelectorAll('.msel input[type=checkbox]').forEach(c=>c.checked=true)")
        await pg.evaluate("__startMode('free')");await pg.wait_for_timeout(1000)
        await pg.evaluate("document.querySelectorAll('.panel,.btns,#mm,.touch,h1,.tag,#toast,.toast').forEach(e=>e.style.visibility='hidden')")
        for nm,cl,side in [('closed',0,1),('open',1,1),('closed_b',0,-1),('open_q',1,0.5)]:
            await pg.evaluate(f"""(()=>{{const S=__SH;S.boom=0.6;S.stick=0.2;S.bk=0.1;S.clam={cl};}})()""")
            await pg.wait_for_timeout(300)
            await pg.evaluate(f"""(()=>{{const g=__shBk;__SH.clam={cl};g.updateMatrixWorld(true);const c=new THREE.Box3().setFromObject(g).getCenter(new THREE.Vector3());
              const z=new THREE.Vector3(0,0,1).transformDirection(g.matrixWorld),x=new THREE.Vector3(1,0,0).transformDirection(g.matrixWorld);const k={side};
              const d=z.multiplyScalar(k>0.9?13:-13);if(k==0.5)d.add(x.multiplyScalar(-6));window.__CAMO=[c.x+d.x,c.y+d.y+1,c.z+d.z,c.x,c.y,c.z]}})()""")
            await pg.wait_for_timeout(700);await pg.screenshot(path=f'bk_{nm}.png')
        print(errs[:3]);await b.close()
asyncio.run(main())
