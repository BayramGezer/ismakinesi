# yalnız büyük/maden ekskavatörü seçilince oyun açılmalı (siyah ekran yok) ve sürülebilmeli
import asyncio,json,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def run(pg,sel,tag):
    G=lambda e:pg.evaluate("__get("+json.dumps(e)+")")
    await pg.goto('file:///tmp/test_cur.html');await pg.wait_for_function("window.__dbg",timeout=120000)
    await G("(()=>{const S=%s;for(const k of MORD){const e=$(mcbId(k));if(e)e.checked=S.includes(k)}startMode('free')})()"%json.dumps(sel));await pg.wait_for_timeout(2000)
    r=await G("JSON.stringify({MACH,EXSC:+EXSC.toFixed(2),act:Object.keys(ACT).filter(k=>ACT[k]),cam:[camera.position.x,camera.position.y,camera.position.z].map(v=>+v.toFixed(1)),name:MNAME.ex})")
    print(tag,r)
    await G("ex.eng=2");await pg.evaluate("__dbg.run(0.1)");await G("keys.KeyW=true");await pg.evaluate("__dbg.run(1.5)");await G("keys.KeyW=false")
    print(' arm hareket',await G("ex.arm.toFixed(2)"))
    if 'ex3' in sel and 'ex2' in sel:
        await G("setMach('ex3')");await pg.wait_for_timeout(500);print(' ex3e geçiş',await G("JSON.stringify({MACH,EXSC:+EXSC.toFixed(2)})"))
    await pg.screenshot(path=f'/tmp/bigex_{tag}.png')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':900,'height':520});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+str(e.stack)[:200]))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await run(pg,['ex2','tr'],'a');await run(pg,['ex3'],'b');await run(pg,['ex2','ex3','dz'],'c');await run(pg,['ex','ex2'],'d')
        print('errs',errs[:4]);await b.close()
asyncio.run(main())
