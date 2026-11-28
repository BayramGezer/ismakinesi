import asyncio
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':900,'height':640})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:500]))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE, content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*', route)
        await pg.goto('file:///home/claude/ekskavator/test.html')
        await pg.wait_for_function("window.__dbg",timeout=120000)
        E=pg.evaluate
        await E("__startMode('free')");await pg.wait_for_timeout(800)
        await E("document.querySelectorAll('.help,.panel,#hyd,#mmap,.hyd,#hud,.top,.btns,#bar,.bar').forEach(e=>e.style.display='none')")
        F="for(let i=0;i<N;i++){__step(1/120);if(i%4==0)__frameFns()}"
        await E("""(()=>{const ex=__ex;__setMach('ex');ex.x=25;ex.z=-75;ex.yaw=0;ex.swing=0;ex.boom=0.95;ex.arm=-1.5;ex.bucket=-0.6;__pose();let N=30;"""+F+"""})()""")
        c=await E("(()=>{const W=m=>new THREE.Vector3(...m).transformDirection(__bk.matrixWorld);const v=new THREE.Vector3(0.8,0.6,0).applyMatrix4(__bk.matrixWorld);const f=W([1,0,0]),u=W([0,1,0]),zz=W([0,0,1]);return [v.x,v.y,v.z,f.x,f.y,f.z,u.x,u.y,u.z,zz.x,zz.y,zz.z]})()")
        x,y,z,fx,fy,fz,ux,uy,uz,zx,zy,zz=c
        V=lambda a,b2,c2:(fx*a+ux*b2+zx*c2,fy*a+uy*b2+zy*c2,fz*a+uz*b2+zz*c2)
        views=[V(0,0,2.9),V(2.4,-0.6,2.0),V(2.0,-0.4,-2.0),V(0.4,-2.6,1.0)]
        for i,(a,bq,cq) in enumerate(views):
            await E(f"window.__CAMO=[{x+a},{y+bq},{z+cq},{x},{y},{z}]");await pg.wait_for_timeout(1300);await pg.screenshot(path=f'k{i}.png')
        print(errs[:3]);await b.close()
asyncio.run(main())
