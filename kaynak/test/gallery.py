import asyncio,sys,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
IDS=sys.argv[1].split(',') if len(sys.argv)>1 else None
HTML=sys.argv[2] if len(sys.argv)>2 else '/tmp/test_v034.html'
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
        ids=IDS or await pg.evaluate("Object.keys(__MGRP()())")
        await pg.evaluate("document.querySelectorAll('.panel,.btns,#mm,.touch,h1,.tag').forEach(e=>e.style.visibility='hidden')")
        print("ids",ids)
        for k in ids:
            info=await pg.evaluate("""k=>{const o=__MGRP()()[k];if(!o||o.position.x>5000)return null;o.updateMatrixWorld(true);const B=new THREE.Box3().setFromObject(o),c=B.getCenter(new THREE.Vector3()),s=B.getSize(new THREE.Vector3());
              const r=Math.max(s.x,s.y,s.z);const a=o.rotation.y+0.9+(k==="ex"?0:0);window.__CAMO=[c.x+Math.sin(a)*r*1.25,c.y+r*0.45,c.z+Math.cos(a)*r*1.25,c.x,c.y,c.z];return [s.x,s.y,s.z].map(v=>+v.toFixed(2))}""",k)
            if not info: print(k,'yok');continue
            await pg.wait_for_timeout(700);await pg.screenshot(path=f'gal_{k}.png');print(k,info)
        print('errs',errs[:5]);await b.close()
asyncio.run(main())
