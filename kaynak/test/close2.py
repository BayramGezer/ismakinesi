import asyncio
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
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
        await pg.goto('file:///tmp/test_v035.html');await pg.wait_for_function("window.__dbg",timeout=120000)
        await pg.evaluate("document.querySelectorAll('.msel input[type=checkbox]').forEach(c=>c.checked=true)")
        await pg.evaluate("__startMode('free')");await pg.wait_for_timeout(1200)
        await pg.evaluate("document.querySelectorAll('.panel,.btns,#mm,.touch,h1,.tag,#toast,.toast').forEach(e=>e.style.visibility='hidden')")
        # shovel bucket side
        await pg.evaluate("""(()=>{const g=__shBk;g.updateMatrixWorld(true);const c=new THREE.Box3().setFromObject(g).getCenter(new THREE.Vector3());const y=__shG.rotation.y+Math.PI/2+0.35;window.__CAMO=[c.x+Math.sin(y)*12,c.y+2,c.z+Math.cos(y)*12,c.x,c.y,c.z]})()""")
        await pg.wait_for_timeout(600);await pg.screenshot(path='c2_sh.png')
        await pg.evaluate("""(()=>{const g=__shBk;const c=new THREE.Box3().setFromObject(g).getCenter(new THREE.Vector3());const y=__shG.rotation.y+0.5;window.__CAMO=[c.x+Math.sin(y)*11,c.y+1,c.z+Math.cos(y)*11,c.x,c.y,c.z]})()""")
        await pg.wait_for_timeout(600);await pg.screenshot(path='c2_sh2.png')
        # cab close
        await pg.evaluate("""(()=>{const o=__MGRP()().ex;o.updateMatrixWorld(true);const c=new THREE.Vector3(0.45,2.6,-0.8);__ch.children[0]&&0;const up=o;const w=c.clone().applyMatrix4(o.matrixWorld);const y=o.rotation.y+0.6;window.__CAMO=[w.x+Math.sin(y)*4.5,w.y+1.2,w.z+Math.cos(y)*4.5,w.x,w.y-0.3,w.z]})()""")
        await pg.wait_for_timeout(600);await pg.screenshot(path='c2_cab.png')
        # cab camera with boom raised
        await pg.evaluate("window.__CAMO=null;__setMach('ex');const e=__ex;e.th&&0;")
        await pg.evaluate("(()=>{const e=__ex;for(const k of ['boom','arm','bucket'])if(e[k]!==undefined)e[k]=e[k];e.boom=0.95;e.arm=-1.2;__pose();__setCam(1)})()")
        await pg.wait_for_timeout(1500);await pg.screenshot(path='c2_cabcam.png')
        await pg.evaluate("(()=>{const c=__cam;c.cp=0.55;})()");await pg.wait_for_timeout(800);await pg.screenshot(path='c2_cabcam2.png')
        print('errs',errs[:5]);await b.close()
asyncio.run(main())
