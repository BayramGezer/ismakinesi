import asyncio,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
HTML=sys.argv[1] if len(sys.argv)>1 else '/tmp/test_v033.html'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        pg=await (await b.new_context(viewport={'width':1100,'height':640})).new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append('C:'+m.text) if m.type=='error' else None)
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file://'+HTML);await pg.wait_for_function("window.__dbg",timeout=120000)
        E=pg.evaluate
        await E("__startMode('free')");await pg.wait_for_timeout(500)
        await E("""(()=>{const ex=__get('ex');__setMach('ex');ex.eng=2;ex.rpm=1850;const K=__dbg.keys;
          const run=(keys,s)=>{for(const k of keys)K[k]=true;for(let i=0;i<s*120;i++)__step(1/120);for(const k of keys)K[k]=false};
          run(['ArrowUp'],1.4);run(['KeyS','ArrowUp'],1.2);for(const k of ['KeyS','ArrowUp'])K[k]=true;for(let i=0;i<40;i++)__step(1/120)})()""")
        await pg.screenshot(path='bp0.png')
        await E("__get('bpSet')(true)");await pg.wait_for_timeout(1500)
        await pg.screenshot(path='bp1.png')
        print('ok',await E("JSON.stringify({on:__get('BP').on,ok:__get('BP').ok,fdig:__get('ex').fdig,cont:__get('CONT').n,mode:__get('CONT').mode})"))
        await E("(()=>{const K=__dbg.keys;for(const k in K)K[k]=false;__setMach('dz')})()");await pg.wait_for_timeout(1200);await pg.screenshot(path='bp2.png')
        print(errs[:8]);await b.close()
asyncio.run(main())
