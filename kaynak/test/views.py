import asyncio,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
IDS=sys.argv[1].split(',');HTML=sys.argv[2] if len(sys.argv)>2 else '/tmp/test_v039.html';TAG=sys.argv[3] if len(sys.argv)>3 else ''
ANG=[('f',0.0,0.25),('fl',0.8,0.35),('s',1.5708,0.12),('rl',2.4,0.35),('r',3.1416,0.2),('t',0.6,1.6)]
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
        await pg.evaluate("__startMode('free')");await pg.wait_for_timeout(1500)
        await pg.evaluate("document.querySelectorAll('.panel,.btns,#mm,.touch,h1,.tag,#toast,.toast').forEach(e=>e.style.visibility='hidden')")
        for k in IDS:
            for nm,a,el in ANG:
                info=await pg.evaluate("""([k,a,el])=>{const o=__MGRP()()[k];o.updateMatrixWorld(true);const B=new THREE.Box3().setFromObject(o),c=B.getCenter(new THREE.Vector3()),s=B.getSize(new THREE.Vector3());
                  const r=Math.max(s.x,s.y,s.z)*1.15;const yaw=o.rotation.y+a;const h=Math.cos(el)*r,v=Math.sin(el)*r;
                  window.__CAMO=[c.x+Math.cos(yaw)*h,c.y+v,c.z-Math.sin(yaw)*h,c.x,c.y,c.z];return [s.x,s.y,s.z].map(v=>+v.toFixed(2))}""",[k,a,el])
                await pg.wait_for_timeout(500);await pg.screenshot(path=f'v_{k}_{nm}{TAG}.png')
            print(k,info)
        print('errs',errs[:5]);await b.close()
asyncio.run(main())
