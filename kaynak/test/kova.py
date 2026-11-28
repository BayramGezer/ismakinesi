import asyncio,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':1000,'height':640})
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
        SW=sys.argv[1] if len(sys.argv)>1 else 'KeyA'
        for nm,X,Z,b0,a0 in [('A',40,-95,-0.4,-1.1),('B',60,-95,-0.4,-1.1),('C',80,-120,-0.4,-1.1),('D',-30,-60,-0.4,-1.1),('E',100,-140,-0.2,-1.0),('F',20,-130,-0.6,-1.2)]:
            r=await E("""(()=>{const ex=__ex,T=__T2,X=%s,Z=%s;__setMach('ex');ex.eng=2;ex.rpm=1850;ex.x=X;ex.z=Z;ex.yaw=0;ex.swing=0;ex.lift=0;ex.tip=0;ex.boom=0.35;ex.arm=%s;ex.bucket=%s;__pose();
              const ci=v=>Math.round((v+160)/__DX);const R=(N)=>{for(let i=0;i<N;i++){__step(1/120);if(i%%4==0){__frameFns();T.relax(2,ci(X)-46,ci(X)+46,ci(Z)-46,ci(Z)+46)}}};R(30);
              const log=[];let mx=0;for(const [keys,t,nm] of [[['ArrowUp'],0.7,'bom indi'],[['KeyS','ArrowLeft'],3.0,'arm+kepçe'],[['ArrowLeft'],1.8,'kepçe kapat'],[['ArrowDown'],2.5,'bom kalk'],[['%s'],2.5,'dön'],[['ArrowRight'],2.5,'boşalt']]){
                for(const k of keys)__dbg.keys[k]=true;const N=Math.round(t*120);for(let i=0;i<N;i++){__step(1/120);mx=Math.max(mx,ex.load);if(i%%4==0){__frameFns();T.relax(2,ci(X)-46,ci(X)+46,ci(Z)-46,ci(Z)+46)}}for(const k of keys)__dbg.keys[k]=false;
                log.push([nm,'boom',+ex.boom.toFixed(2),'arm',+ex.arm.toFixed(2),'Fteeth',+(__CUTFS.length()/1000).toFixed(0),'Fcont',+(__PLOWF.length()/1000).toFixed(0),'fdig',+(ex.fdig/1000).toFixed(0),'pB',+(ex.p.boom/1e5).toFixed(0),'relief',ex.relief,'cont',__CONT.mode,+(__CONT.Fs/1000).toFixed(0),+(__CONT.Fcap/1000).toFixed(0),+ex.load.toFixed(2),+ex.bucket.toFixed(2),+__BKST.cap.toFixed(2),__BKST.buried?'gömülü':''])}
              return [mx.toFixed(2),log]})()"""%(X,Z,a0,b0,SW))
            L=r[1];print(nm,'max',r[0],'kapatınca',L[2][-4],'kaldırınca',L[3][-4],'dönünce',L[4][-4],'boşaltınca',L[5][-4])
        print(errs[:2]);await b.close()
asyncio.run(main())
