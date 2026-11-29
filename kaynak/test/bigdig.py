import asyncio,sys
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
        E=pg.evaluate
        await E("__startMode('free')");await pg.wait_for_timeout(300)
        if sys.argv[1]=='off': await E("__set('wallStep',function(){})")
        r=await E("""(()=>{const ex=__ex,T=__T2,N=__N,DX=__DX;__setMach('ex');__get('exSetBig')(true);ex.eng=2;ex.rpm=1850;ex.x=60;ex.z=-95;ex.yaw=0;ex.swing=0;ex.boom=0.5;ex.arm=-1.2;ex.bucket=-0.6;__pose();
          const ci=v=>Math.round((v+160)/DX);let t=0;
          const run=(keys,tt)=>{for(const k of keys)__dbg.keys[k]=true;const n=Math.round(tt*120);for(let i=0;i<n;i++){__step(1/120);if(i%4==0){__frameFns();T.relax(2,ci(ex.x)-60,ci(ex.x)+60,ci(ex.z)-60,ci(ex.z)+60)}}for(const k of keys)__dbg.keys[k]=false};
          for(let c=0;c<14;c++){ex.swing=((c*7)%5-2)*0.05;ex.load=0;__set('CUTACC',0);run(['ArrowUp'],1.6);run(['KeyS','ArrowUp'],2);run(['KeyS','ArrowLeft'],2);run(['ArrowDown'],2.5);__set('CUTACC',0);ex.load=0;run(['KeyW','ArrowRight'],2.5)}
          // ince sağlam dilim taraması
          let worst=0,cnt=0;const it=__get('itopL'),tr=__get('thinRun');for(let j=ci(ex.z)-40;j<ci(ex.z)+40;j++)for(let i=ci(ex.x)-10;i<ci(ex.x)+60;i++){const k=j*N+i,h=it(k);
            for(const[di,dj]of[[1,0],[0,1]]){const a=tr(i,j,di,dj,h),b=tr(i,j,-di,-dj,h);if(!a||!b)continue;const w=(a[0]+b[0]+1)*DX,H=h-Math.max(a[1],b[1]);if(H>1.5){cnt++;worst=Math.max(worst,H)}}}
          let mn=1e9;for(let j=ci(ex.z)-30;j<ci(ex.z)+30;j++)for(let i=ci(ex.x);i<ci(ex.x)+60;i++){const k=j*N+i;mn=Math.min(mn,T.h[k]-T.h0[k])}
          return {thin_over1_5m:cnt,worstH:+worst.toFixed(2),pitDepth:+mn.toFixed(2),WCN:__get('WCN')}})()""")
        print(sys.argv[1],r,errs[:2]);await b.close()
asyncio.run(main())
