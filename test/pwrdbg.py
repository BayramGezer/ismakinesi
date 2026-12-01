import asyncio,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        pg=await b.new_page()
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_cur.html');await pg.wait_for_function("window.__dbg",timeout=120000)
        G=lambda e:pg.evaluate("__get("+json.dumps(e)+")")
        await G("startMode('free')");await pg.wait_for_timeout(9000)
        print(await G("JSON.stringify({MACH,DMn:DM.n,dmAw:PWR.dmAw,quiet:PWR.quiet,veh:VORD.filter(k=>ACT[k]).map(k=>k+':'+VEH[k].v.toFixed(3)+':'+pwrAwake(k)+':'+VEH[k].eng),ex:pwrAwake('ex'),exAsleep:exAsleep(),mvAge:Object.fromEntries(Object.entries(PWR.mv).map(([k,t])=>[k,Math.round(performance.now()-t)]))})"))
        await b.close()
asyncio.run(main())
