import asyncio
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        pg=await (await b.new_context(viewport={'width':800,'height':500})).new_page()
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_v038.html');await pg.wait_for_function("window.__dbg",timeout=120000)
        await pg.evaluate("__startMode('free')");await pg.wait_for_timeout(800)
        await pg.evaluate("""(()=>{const ex=__get('ex');__setMach('ex');ex.eng=2;ex.rpm=1850;const K=__dbg.keys;const run=(keys,s)=>{for(const k of keys)K[k]=true;for(let i=0;i<s*120;i++)__step(1/120);for(const k of keys)K[k]=false};
          run(['ArrowUp'],1.4);run(['KeyS','ArrowUp'],1.5);run(['ArrowLeft'],1.2);run(['ArrowDown'],1.2);run(['KeyA'],1.5);run(['ArrowRight'],1.2)})()""")
        await pg.wait_for_timeout(1500)
        print(await pg.evaluate("JSON.stringify({f:__get(\"GFX\").frame,t:__get(\"GFX\").tiles.length})"));print(await pg.evaluate("""(()=>{const out=[];__get('GFX').auto.forEach(o=>{const a=o.instanceMatrix.array,c=o.userData._cap;let last=-1;for(let i=c-1;i>=0;i--){const b=i*16;if(a[b]||a[b+1]||a[b+5]||a[b+10]){last=i;break}}if(last>=0||o.count>0)out.push([c,o.count,last])});return JSON.stringify(out)})()"""))
        await b.close()
asyncio.run(main())
