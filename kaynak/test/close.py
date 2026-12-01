import asyncio,sys,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
HTML='/tmp/test_v035.html'
SHOTS=json.loads(sys.argv[1])
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        ctx=await b.new_context(viewport={'width':900,'height':600});await ctx.add_init_script("try{localStorage.setItem('ism_lang','tr')}catch(e){}")
        pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file://'+HTML);await pg.wait_for_function("window.__dbg",timeout=120000)
        await pg.evaluate("document.querySelectorAll('.msel input[type=checkbox]').forEach(c=>c.checked=true)")
        await pg.evaluate("__startMode('free')");await pg.wait_for_timeout(1200)
        await pg.evaluate("document.querySelectorAll('.panel,.btns,#mm,.touch,h1,.tag,#toast,.toast').forEach(e=>e.style.visibility='hidden')")
        for sh in SHOTS:
            name,setup,k,az,el,dist,dy=sh
            if setup: await pg.evaluate(setup)
            await pg.evaluate("""([k,az,el,dist,dy])=>{const o=__MGRP()()[k];o.updateMatrixWorld(true);const B=new THREE.Box3().setFromObject(o),c=B.getCenter(new THREE.Vector3());c.y+=dy;
              const a=o.rotation.y+az;window.__CAMO=[c.x+Math.sin(a)*Math.cos(el)*dist,c.y+Math.sin(el)*dist,c.z+Math.cos(a)*Math.cos(el)*dist,c.x,c.y,c.z]}""",[k,az,el,dist,dy])
            await pg.wait_for_timeout(600);await pg.screenshot(path=f'cl_{name}.png')
        print('errs',errs[:5]);await b.close()
asyncio.run(main())
