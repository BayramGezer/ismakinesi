import asyncio
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
IDS=['ex','dz','gd','sh','tr','mt','dr','ch','pv','rl','pk','hv','wl','lb']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        ctx=await b.new_context(viewport={'width':640,'height':400});pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_v036.html');await pg.wait_for_function("window.__dbg",timeout=120000)
        await pg.evaluate("document.querySelectorAll('.msel input[type=checkbox]').forEach(c=>c.checked=true)")
        await pg.evaluate("__startMode('free')");await pg.wait_for_timeout(800)
        await pg.evaluate("document.querySelectorAll('.panel,.btns,#mm,.touch,h1,.tag,#toast,.toast').forEach(e=>e.style.visibility='hidden')")
        for bp in [0,1]:
            await pg.evaluate(f"__get('bpSet')({'true' if bp else 'false'})")
            for k in IDS:
                await pg.evaluate(f"(()=>{{try{{__setMach('{k}');__setCam(1)}}catch(e){{}}}})()");await pg.wait_for_timeout(500)
                await pg.screenshot(path=f'cab_{bp}_{k}.png')
        print(errs[:3]);await b.close()
asyncio.run(main())
