import asyncio,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':900,'height':640})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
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
        r=await E("""(()=>{const ex=__ex;ex.x=25;ex.z=-75;ex.boom=0.9;ex.arm=-1.3;const L=__LIM.bucket,ok=[];for(let b=L[0];b<=L[1]+1e-6;b+=0.05){ex.bucket=b;__pose();ok.push(__selfArm()?'X':'.')}return [L,ok.join('')]})()""")
        print(r,errs[:2]);await b.close()
asyncio.run(main())
