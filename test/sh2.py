import asyncio
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':900,'height':500});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_cur.html');await pg.wait_for_timeout(1500)
        await pg.evaluate("window.__SHON=1;__dbg.start();__setMach('sh');__dbg.run(0.5)")
        print(await pg.evaluate("[__SH.eng,__SH.rpm|0,__SH.load.toFixed(1)]"))
        for q in range(6):
            r=await pg.evaluate("__dbg.keys.KeyW=true;__dbg.run(0.25);__dbg.keys.KeyW=false;[__SH.stick.toFixed(3),__SH.v.stick.toFixed(3),__SH.rpm|0,__SH.s.toFixed(2),__SH.fcut|0,__SH.u?__SH.u.stick:null]")
            print(r)
        print(errs);await b.close()
asyncio.run(main())
