import asyncio,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
Q=sys.argv[1] if len(sys.argv)>1 else '?lite=1'
LANG=sys.argv[2] if len(sys.argv)>2 else 'tr'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        ctx=await b.new_context(viewport={'width':1100,'height':640});await ctx.add_init_script(f"try{{localStorage.setItem('ism_lang','{LANG}')}}catch(e){{}}")
        pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append('C:'+m.text) if m.type=='error' else None)
        pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        try:
          await pg.goto('file:///tmp/test_cur.html'+Q);await pg.wait_for_function("window.__dbg",timeout=60000)
        except Exception as e:
          print('ERRS',errs[:8]);return
        await pg.wait_for_timeout(800)
        st=await pg.evaluate('__get("JSON.stringify({lite:FV.lite,pro:FV.pro,chk:MORD.map(k=>{const e=document.getElementById(mcbId(k));return k+\':\'+(e?(e.checked?1:0)+(e.disabled?\'L\':\'\'):\'-\')}).join(\' \')})")')
        print(st)
        await pg.screenshot(path='fv_menu.png')
        await pg.evaluate("__get('feStart')('career',false)");await pg.wait_for_timeout(500)
        print('after career click: started=',await pg.evaluate('__get("started")'),'pnl=',await pg.evaluate('__get("PNL.cur")'))
        await pg.screenshot(path='fv_pay.png')
        await pg.evaluate('__get("pnlClose()")')
        await pg.evaluate("__get('feStart')('free')");await pg.wait_for_timeout(1500)
        print('free: ACT=',await pg.evaluate('__get("JSON.stringify(Object.keys(ACT).filter(k=>ACT[k]))")'),'MACH=',await pg.evaluate('__get("MACH")'))
        await pg.evaluate('__get("setMach(\'sh\')")');await pg.wait_for_timeout(200)
        print('after setMach sh: MACH=',await pg.evaluate('__get("MACH")'),'pnl=',await pg.evaluate('__get("PNL.cur")'))
        await pg.evaluate('__get("pnlClose()")')
        await pg.evaluate('__get("setMach(\'gd\')")');print('gd ->',await pg.evaluate('__get("MACH")'))
        await pg.evaluate('__get("fvShow()")');await pg.wait_for_timeout(200)
        await pg.click('[data-fv=buy]');await pg.wait_for_timeout(600)
        print('after buy pro=',await pg.evaluate('__get("FV.pro")'),'ls=',await pg.evaluate('__get("localStorage.getItem(\'ism_pro\')")'))
        await pg.screenshot(path='fv_after.png')
        print('errs',errs[:6])
        await b.close()
asyncio.run(main())
