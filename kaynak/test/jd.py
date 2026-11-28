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
        await pg.add_init_script("(()=>{let s=12345;Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}})()")
        await pg.goto('file:///home/claude/ekskavator/test.html')
        await pg.wait_for_function("window.__dbg",timeout=120000)
        E=pg.evaluate
        await E("__startMode('free')");await E("__set('BF2M',"+sys.argv[2]+")");await pg.wait_for_timeout(500)
        await E("""(()=>{window.SEQ=(X,Z,setup,seq,prep)=>{const ex=__ex,T=__T2;if(prep)prep(T,X,Z);__setMach('ex');ex.eng=2;ex.rpm=1850;ex.x=X;ex.z=Z;ex.yaw=0;ex.swing=0;ex.lift=0;ex.lv=0;ex.tip=0;ex.tipV=0;ex.over=false;ex.load=0;setup(ex);__pose();
            const ci=v=>Math.round((v+160)/__DX);let st={maxLift:0,maxDy:0,maxDlift:0,osc:0,maxF:0,maxDF:0,relief:0,steps:0,maxTip:0};let y0=__ch.position.y,l0=0,dir=0,F0=0;
            for(let i=0;i<30;i++){__step(1/120)}y0=__ch.position.y;F0=0;
            for(const [keys,t] of seq){for(const k of keys)__dbg.keys[k]=true;const N=Math.round(t*120);
              for(let i=0;i<N;i++){__step(1/120);if(i%4==0){__frameFns();T.relax(2,ci(X)-46,ci(X)+46,ci(Z)-46,ci(Z)+46)}
                const y=__ch.position.y,dy=Math.abs(y-y0);y0=y;const L=ex.lift,dl=L-l0;l0=L;const d=Math.sign(dl);if(Math.abs(dl)>1e-4){if(d!==dir&&dir!==0)st.osc++;dir=d}
                const F=ex.fdig;st.maxDF=Math.max(st.maxDF,Math.abs(F-F0));F0=F;st.maxF=Math.max(st.maxF,F);
                st.maxLift=Math.max(st.maxLift,L);st.maxTip=Math.max(st.maxTip,ex.tip);st.maxDy=Math.max(st.maxDy,dy);st.maxDlift=Math.max(st.maxDlift,Math.abs(dl));if(ex.relief)st.relief++;st.steps++;const m=__CONT.mode;if(m>=0){st['m'+m]=(st['m'+m]||0)+1;st.fs=(st.fs||0)+__CONT.Fs;st.fc=(st.fc||0)+__CONT.Fcap;st.fr=(st.fr||0)+Math.min(1e7,__CONT.Freq);st.nn=(st.nn||0)+1;__CONT.mode=-1}}
              for(const k of keys)__dbg.keys[k]=false}
            return {maxLift_deg:+(st.maxLift*57.3).toFixed(2),maxStepDy_cm:+(st.maxDy*100).toFixed(2),maxStepDlift_deg:+(st.maxDlift*57.3).toFixed(3),liftOsc:st.osc,maxF_kN:+(st.maxF/1000).toFixed(0),maxStepDF_kN:+(st.maxDF/1000).toFixed(1),relief_pct:+(100*st.relief/st.steps).toFixed(0),load:+ex.load.toFixed(2),pBoom_bar:+((ex.p.boom||0)/1e5).toFixed(0),maxTip_deg:+(st.maxTip*57.3).toFixed(2),modes:[st.m0||0,st.m1||0,st.m2||0],FsFcapFreq_kN:[(st.fs/st.nn/1000).toFixed(0),(st.fc/st.nn/1000).toFixed(0),(st.fr/st.nn/1000).toFixed(0)]}};return 1})()""")
        tests=[
         ('1 dik indirme', 40,-95,"ex=>{ex.boom=0.6;ex.arm=-1.9;ex.bucket=-0.4}", '[[["ArrowUp"],4]]',''),
         ('2 yatay giriş', 60,-95,"ex=>{ex.boom=0.1;ex.arm=-0.6;ex.bucket=0.1}", '[[["ArrowUp"],1.2],[["KeyS"],3]]',''),
         ('3 kazı döngüsü', 80,-95,"ex=>{ex.boom=0.3;ex.arm=-0.8;ex.bucket=-0.6}", '[[["ArrowUp"],1.6],[["KeyS"],2],[["KeyS","ArrowLeft"],2],[["ArrowLeft"],1],[["ArrowDown"],2]]',''),
         ('4 sert kil', 100,-95,"ex=>{ex.boom=0.3;ex.arm=-0.8;ex.bucket=-0.6}", '[[["ArrowUp"],1.6],[["KeyS"],2],[["KeyS","ArrowLeft"],2],[["ArrowLeft"],1],[["ArrowDown"],2]]','(T,X,Z)=>{for(let j=Math.round((Z-4+160)/__DX);j<=Math.round((Z+4+160)/__DX);j++)for(let i=Math.round((X+2+160)/__DX);i<=Math.round((X+10+160)/__DX);i++){const k=j*__N+i;T.h[k]=T.h0[k]-0.6;T.cp[k]=1;T.touch(k)}}'),
         ('5-6 yüklü kaldırma/ayrılma', 120,-95,"ex=>{ex.boom=0.3;ex.arm=-0.8;ex.bucket=-0.6}", '[[["ArrowUp"],1.4],[["KeyS","ArrowLeft"],3],[["ArrowLeft"],1],[["ArrowDown"],3]]',''),
        ]
        R={}
        for nm,X,Z,setup,seq,prep in [t for t in tests if t[0][0] in sys.argv[3]]:
            r=await E("(()=>SEQ(%s,%s,(%s),%s,(%s)))()"%(X,Z,setup,seq,prep or "null"));R[nm]=r;print(nm,r['load'],r['modes'],r['maxF_kN'],errs[:2])
        json.dump(R,open(sys.argv[1] if len(sys.argv)>1 else '/tmp/jump.json','w'),ensure_ascii=False)
        await b.close()
asyncio.run(main())
