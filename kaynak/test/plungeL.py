import asyncio,sys,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':900,'height':600})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' '+str(e.stack)[:300]))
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
        await E("""(()=>{window.PL=(X,Z,setup,seq)=>{const ex=__ex,T=__T2,TIP=__get('TIP');{const LI=__LIA(),LD=__LDA();for(let j=Math.round((Z-6+160)/__DX);j<=Math.round((Z+6+160)/__DX);j++)for(let i=Math.round((X+1+160)/__DX);i<=Math.round((X+12+160)/__DX);i++){const k=j*__N+i;T.c[k]=0;LI[k]=T.h[k]-3;LD[k]=1;T.m[k]=0;T.cp[k]=0;T.touch(k)}}__setMach('ex');ex.eng=2;ex.rpm=1850;ex.x=X;ex.z=Z;ex.yaw=0;ex.swing=0;ex.lift=0;ex.lv=0;ex.tip=0;ex.load=0;setup(ex);__pose();
            const ci=v=>Math.round((v+160)/__DX);const w=new THREE.Vector3();for(let i=0;i<30;i++)__step(1/120);
            const out=[];let t=0;
            for(const [keys,tt] of seq){for(const k of keys)__dbg.keys[k]=true;const N=Math.round(tt*120);
              for(let i=0;i<N;i++){__step(1/120);t+=1/120;if(i%4==0){__frameFns();T.relax(2,ci(X)-46,ci(X)+46,ci(Z)-46,ci(Z)+46)}
                if(i%60==59){w.copy(TIP);__bk.localToWorld(w);const k=T.near(w.x,w.z);out.push([+t.toFixed(1),keys.join('+'),'tipY',+w.y.toFixed(2),'it',+__itopL(k).toFixed(2),'bf',+(__get('BFDBG').F/1e3).toFixed(0),'h',+T.h[k].toFixed(2),'load',+ex.load.toFixed(2),'F',+(__CUTFS.length()/1000).toFixed(0),'boom',+ex.boom.toFixed(2),'arm',+ex.arm.toFixed(2),'bk',+ex.bucket.toFixed(2),'pB',+((ex.p.boom||0)/1e5).toFixed(0),'lift',+(ex.lift*57.3).toFixed(1)])}}
              for(const k of keys)__dbg.keys[k]=false}
            return out};return 1})()""")
        tests=[
         ('A dik diş, bom aşağı', 40,-95,"ex=>{ex.boom=0.6;ex.arm=-1.9;ex.bucket=-0.4}", '[[["ArrowUp"],8]]'),
         ('B dik diş, bom aşağı+kol', 60,-95,"ex=>{ex.boom=0.5;ex.arm=-1.2;ex.bucket=-1.2}", '[[["ArrowUp"],3],[["ArrowUp","KeyS"],5]]'),
         ('C kova kapalı bom aşağı', 80,-95,"ex=>{ex.boom=0.5;ex.arm=-1.2;ex.bucket=0.6}", '[[["ArrowUp"],6],[["ArrowDown"],3]]'),
         ('D dolu, dik dal, çık', 100,-95,"ex=>{ex.boom=0.6;ex.arm=-1.6;ex.bucket=-0.8}", '[[["ArrowUp"],3],[["ArrowUp","KeyS"],3],[["ArrowLeft"],1.5],[["ArrowDown"],4]]'),
        ]
        for nm,X,Z,setup,seq in tests:
            r=await E("(()=>PL(%s,%s,(%s),%s))()"%(X,Z,setup,seq));print('==',nm);[print(' ',x) for x in r];print(errs[:2])
        await b.close()
asyncio.run(main())
