import asyncio,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':1000,'height':640})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:400]))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE, content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*', route)
        await pg.goto('file:///home/claude/ekskavator/test.html')
        await pg.wait_for_function("window.__dbg",timeout=90000)
        E=pg.evaluate
        await E("__startMode('free')");await pg.wait_for_timeout(500)
        await E("__ex.eng=2;__cam.mode=0;document.querySelectorAll('.help,.panel,.btns,.top,#mmap,#gauges,.gauges,#hyd').forEach(e=>e.style.display='none')")
        F="for(let i=0;i<N;i++){__step(1/120);if(i%4==0)__frameFns()}"
        pile=sys.argv[1]=='pile'
        r=await E("""(()=>{const ex=__ex,T=__T2;__setMach('ex');ex.x=40;ex.z=-95;ex.yaw=0;ex.lift=0;ex.swing=0;ex.boom=0.3;ex.arm=-1.0;ex.bucket=-0.7;ex.load=0;__pose();
          if("""+('true' if pile else 'false')+"""){for(let a=0;a<120;a++)T.deposit(46+Math.random()*2,-95+(Math.random()-.5)*3,1.0,0);for(let r=0;r<30;r++)T.relax(4)}
          const R=()=>{let v=0,mn=0;const i0=Math.round((ex.x-2+160)/__DX),j0=Math.round((ex.z-6+160)/__DX),n=Math.round(12/__DX);for(let j=j0;j<j0+n;j++)for(let i=i0;i<i0+n;i++){const k=j*__N+i;v+=T.h[k];mn=Math.min(mn,T.h[k]-T.h0[k])}return [v*__DX*__DX,mn]};
          let N=1;"""+F+""";const [v0]=R();const log=[];
          for(const [keys,t] of """+sys.argv[2]+"""){for(const k of keys)__dbg.keys[k]=true;N=Math.round(t*120);"""+F+""";for(const k of keys)__dbg.keys[k]=false;
            const [v,mn]=R();log.push([keys.join('+'),'b',ex.boom.toFixed(2),'a',ex.arm.toFixed(2),'k',ex.bucket.toFixed(2),'dV',(v-v0).toFixed(2),'load',ex.load.toFixed(2),'minDepth',mn.toFixed(2),'lift',ex.lift.toFixed(2),'F',(ex.fdig/1000).toFixed(0)])}
          return log})()""")
        for l in r: print(l)
        print(errs[:2])
        await E("__cam.yaw=-1.9;__cam.pitch=0.35;__cam.dist=13");await pg.wait_for_timeout(1500);await pg.screenshot(path='hole.png')
        await b.close()
asyncio.run(main())
