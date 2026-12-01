import asyncio,sys,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        pg=await (await b.new_context(viewport={'width':640,'height':400})).new_page()
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_v036.html');await pg.wait_for_function("window.__dbg",timeout=120000)
        await pg.evaluate("document.querySelectorAll('.msel input[type=checkbox]').forEach(c=>c.checked=true)")
        await pg.evaluate("__startMode('free')");await pg.wait_for_timeout(800)
        await pg.evaluate("__setMach('tr');__setCam(1)");await pg.wait_for_timeout(500)
        print(await pg.evaluate("JSON.stringify({cab:__TRUCKS[0].cfg.cab,tr:[__TRUCKS[0].TRK.x,__TRUCKS[0].TRK.z]})"))
        for i,c in enumerate(json.loads(sys.argv[1])):
            await pg.evaluate(f"__TRUCKS[0].cfg.cab={json.dumps(c)}");await pg.wait_for_timeout(400);await pg.screenshot(path=f'trc{i}.png')
        await b.close()
asyncio.run(main())
