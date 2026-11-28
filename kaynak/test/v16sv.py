import asyncio
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        ctx=await b.new_context(viewport={'width':1000,'height':620})
        pg = await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE, content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*', route)
        await pg.goto('file:///home/claude/ekskavator/test.html')
        await pg.wait_for_timeout(2000)
        E=pg.evaluate
        F="for(let i=0;i<N;i++){__step(1/120);if(i%4==0)__frameFns()}"
        await E("localStorage.clear();__startMode('career',false)");await pg.wait_for_timeout(500)
        r=await E("(()=>{__ECO.money=60000;__buy('m:dr');__buy('m:pv');__buy('p:sluice');const v=__VEH.dr;v.eng=2;v.x=60;v.z=-30;v.ma=1;v.htype='bl';__setMach('dr');__dbg.keys.Space=true;const N=120*7;"+F+";__dbg.keys.Space=false;const k=__T.near(40,-20);__T.h[k]-=1;__T.c[k]=0;__save();return [__ECO.money,__HOLES.length,__T.h[k]]})()")
        print('before',r)
        await pg.reload();await pg.wait_for_timeout(2500)
        print('cont visible',await E("!document.getElementById('bCont').classList.contains('hidden')"))
        await E("__startMode('career',true)");await pg.wait_for_timeout(800)
        r=await E("(()=>{const k=__T.near(40,-20);return [__ECO.money,__HOLES.length,__T.h[k],Object.keys(__ACT).filter(k=>__ACT[k]).join(','),__PL.built.sluice,__VEH.dr.x]})()")
        print('after',r,errs[:3])
        await E("document.querySelectorAll('.help,.panel,.btns,.top,#mmap').forEach(e=>e.style.display='none');__VEH.pk.x=10;__VEH.pk.z=60;__VEH.pk.yaw=-1.57;__setMach('pk');__cam.yaw=-1.57;__cam.pitch=0.75;__cam.dist=45")
        await pg.wait_for_timeout(1500);await pg.screenshot(path='r0.png')
        await b.close()
asyncio.run(main())
