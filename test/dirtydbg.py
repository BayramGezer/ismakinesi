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
        await G("startMode('free')");await pg.wait_for_timeout(4000)
        await pg.evaluate("""(()=>{const T=__get('T');window.__DR={};const tp=T.touch.bind(T),tr=T.touchRows.bind(T);T.touch=function(k){const s=new Error().stack.split('\\n')[2].trim().slice(0,90);__DR[s]=(__DR[s]||0)+1;return tp(k)};T.touchRows=function(a,b){const s='ROWS '+new Error().stack.split('\\n')[2].trim().slice(0,90);__DR[s]=(__DR[s]||0)+1;return tr(a,b)};
          const sr=__get('syncRows');__set('syncRows',function(hf,m,c,g,j0,j1){window.__SR=(window.__SR||0)+(j1-j0+1);return sr.apply(this,arguments)})})()""")
        await pg.wait_for_timeout(8000)
        print(await pg.evaluate("JSON.stringify(Object.entries(__DR).sort((a,b)=>b[1]-a[1]).slice(0,8))"));print('rows synced',await pg.evaluate("window.__SR"))
        await b.close()
asyncio.run(main())
