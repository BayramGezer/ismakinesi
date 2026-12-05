# traktör dersi uçtan uca + garaj izometrik görünüm
import asyncio,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1100,'height':620});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+str(e.stack)[:300]))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_cur.html');await pg.wait_for_function("window.__dbg",timeout=120000)
        G=lambda e:pg.evaluate("__get("+json.dumps(e)+")");R=lambda s:pg.evaluate("__dbg.run(%s)"%s)
        await G("feGo('garage')");await pg.wait_for_timeout(4000);await pg.screenshot(path='/tmp/tk_gar.png')
        await G("tutStart(TUTL.find(l=>l.id==='tk'))");await pg.wait_for_timeout(2500)
        st=lambda:G("JOB.cur?(JOB.cur.si+' '+JOB.cur.step.k):'bitti'")
        print('0',await st())
        await G("toggleEngine()");await R(3);print('1',await st())
        await G("keys.KeyF=true");await R(2.5);await G("keys.KeyF=false");await R(0.5);print('2',await st())
        await G("keys.KeyW=true")
        for i in range(14):
            await R(1.5);s=await st();print('3',i,s,await G("JOB.cur&&JOB.cur.ev?JOB.cur.ev.info:''"))
            if not s.endswith('plow'):break
        await G("keys.KeyW=false");await G("keys.KeyR=true");await R(2.5);await G("keys.KeyR=false");await R(1);print('4',await st())
        print('errs',errs[:4]);await b.close()
asyncio.run(main())
