import asyncio,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
Q=sys.argv[1] if len(sys.argv)>1 else ''
OUT=sys.argv[2] if len(sys.argv)>2 else 'mob'
ACT=sys.argv[3] if len(sys.argv)>3 else ''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        ctx=await b.new_context(viewport={'width':844,'height':390},device_scale_factor=2,is_mobile=True,has_touch=True,user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148');await ctx.add_init_script("try{localStorage.setItem('ism_lang','tr')}catch(e){}")
        pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+str(e.stack)[:400]))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_cur.html'+Q);await pg.wait_for_function("window.__dbg",timeout=120000);await pg.wait_for_timeout(1000)
        await pg.screenshot(path=f'/tmp/{OUT}_0.png');print('E0',errs[:5])
        if ACT:
            for i,a in enumerate(ACT.split(';;')):
                await pg.evaluate(a);await pg.wait_for_timeout(1200);await pg.screenshot(path=f'/tmp/{OUT}_{i+1}.png')
        print('errs',errs[:5]);await b.close()
asyncio.run(main())
