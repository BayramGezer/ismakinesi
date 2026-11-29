import asyncio
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route);await pg.goto('file:///home/claude/ekskavator/test.html');await pg.wait_for_function("window.__dbg",timeout=120000)
        await pg.evaluate("__startMode('free')")
        r=await pg.evaluate("""(()=>{const T=__T2,N=__N,DX=__DX,out=[];const LG=__get('massLedger');const m0=LG().total;
          // iki hendek arasında 1 hücre ve 3 hücre kalın 5 m dilimler, tam genişlik duvar (karşılaştırma)
          const ci=x=>Math.round((x+160)/DX);const mk=(x0,z0,thick)=>{const i0=ci(x0),j0=ci(z0);for(let j=j0;j<j0+12;j++)for(let i=i0;i<i0+8+thick;i++){const k=j*N+i;if(i>=i0+4&&i<i0+4+thick)continue;T.h[k]-=5;T.touch(k)}return[i0+4,j0+6]};
          const A=mk(40,-90,1),B=mk(50,-90,3);
          const before=[A,B].map(([i,j])=>+(T.h[j*N+i]-T.h[j*N+i-2]).toFixed(2));
          const WC=__get('wallCheck');let n=0;for(let s=0;s<40;s++){n+=WC(42,-87,8)+WC(52,-87,8)}
          const after=[A,B].map(([i,j])=>+(T.h[j*N+i]-T.h[j*N+i-2]).toFixed(2));
          // normal düz arazide yanlış tetikleme var mı
          let f=0;for(let s=0;s<3;s++)f+=WC(0,-60,30)+WC(80,40,30)+WC(-60,100,30);
          return {before,after,n,falsePos:f,dMass_t:((LG().total-m0)/1000).toFixed(3)}})()""")
        print(r,errs[:2]);await b.close()
asyncio.run(main())
