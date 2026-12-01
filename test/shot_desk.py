import asyncio,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
Q=sys.argv[1];OUT=sys.argv[2];ACT=sys.argv[3] if len(sys.argv)>3 else ''
W,H=(int(x) for x in (sys.argv[4] if len(sys.argv)>4 else '1280x720').split('x'))
LANG=sys.argv[5] if len(sys.argv)>5 else 'tr'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        ctx=await b.new_context(viewport={'width':W,'height':H});await ctx.add_init_script(f"try{{localStorage.setItem('ism_lang','{LANG}')}}catch(e){{}}")
        pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+str(e.stack)[:300]))
        pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_cur.html'+Q);await pg.wait_for_function("window.__dbg",timeout=120000);await pg.wait_for_timeout(1500)
        await pg.screenshot(path=f'/tmp/{OUT}_0.png')
        if ACT:
            for i,a in enumerate(ACT.split(';;')):
                if a.startswith('WAIT'):await pg.wait_for_timeout(int(a[4:]));continue
                r=await pg.evaluate(a)
                if r is not None:print('R',i,r)
                await pg.wait_for_timeout(1500);await pg.screenshot(path=f'/tmp/{OUT}_{i+1}.png')
        print('errs',errs[:5]);await b.close()
asyncio.run(main())
