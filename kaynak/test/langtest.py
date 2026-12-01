import asyncio,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
LANG=sys.argv[1] if len(sys.argv)>1 else 'en'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        ctx=await b.new_context(viewport={'width':1100,'height':640});await ctx.add_init_script(f"try{{localStorage.setItem('ism_lang','{LANG}')}}catch(e){{}}")
        pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append('C:'+m.text) if m.type=='error' else None)
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_v034.html');await pg.wait_for_function("window.__dbg",timeout=120000);await pg.wait_for_timeout(800)
        await pg.screenshot(path=f'lang_{LANG}_menu.png')
        await pg.evaluate("__startMode('free')");await pg.wait_for_timeout(800)
        await pg.evaluate("document.body.classList.add('mobile');document.getElementById('touch')&&document.getElementById('touch').classList.remove('hidden')")
        await pg.evaluate("(()=>{const d=document.getElementById('dd_ayar');if(d)d.querySelector('.ddt').click()})()");await pg.wait_for_timeout(400)
        await pg.screenshot(path=f'lang_{LANG}_game.png')
        print(LANG,'errs',errs[:6])
        await b.close()
asyncio.run(main())
