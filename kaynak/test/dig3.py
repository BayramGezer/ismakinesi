import asyncio,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':900,'height':640})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE, content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*', route)
        await pg.goto('file:///home/claude/ekskavator/test.html')
        await pg.wait_for_function("window.__dbg",timeout=120000)
        E=pg.evaluate
        await E("__startMode('free')");await pg.wait_for_timeout(500)
        F="for(let i=0;i<N;i++){__step(1/120);if(i%4==0)__frameFns()}"
        for name,setup,anim in [
          ('curl',"ex.arm=-1.3;ex.bucket=0.2","ex.bucket-=0.006;"),
          ('crowd',"ex.arm=-0.7;ex.bucket=-0.6","ex.arm-=0.004;"),
          ('crowd2',"ex.arm=-0.7;ex.bucket=-1.2","ex.arm-=0.004;ex.bucket-=0.002;")]:
            r=await E("""(()=>{const ex=__ex,T=__T2;ex.load=0;ex.x=%s;ex.z=-95;ex.yaw=0;ex.swing=0;ex.lift=0;%s;
              const tp=new THREE.Vector3();let best=null;for(let b=-0.6;b<=1;b+=0.02){ex.boom=b;__pose();__bk.updateMatrixWorld(true);let m=1e9;for(const z of[-0.5,0,0.5]){tp.set(0,0,z);}
                const t=new THREE.Vector3(TIPX,TIPY,0).applyMatrix4(__bk.matrixWorld);const d=Math.abs(t.y-(T.sample(t.x,t.z)-0.15));if(!best||d<best[0])best=[d,b]}
              ex.boom=best[1];__pose();let N=2;"""+F+""";let mx=0;for(let i=0;i<300;i++){%s ex.v.arm=ex.v.bucket=0;N=1;"""+F+""";mx=Math.max(mx,ex.load)}
              return [mx.toFixed(3),best[0].toFixed(2)]})()""" % ({'curl':'40','crowd':'52','crowd2':'64'}[name],setup,anim))
            print(name,r,errs[:2])
        await b.close()
asyncio.run(main())
