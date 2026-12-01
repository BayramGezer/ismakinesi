# CPU bütçesi: kare başına hangi işin ne kadar sürdüğü (mobil öykünme, N=801). Render swiftshader'da yapay olarak pahalı: ayrı gösterilir.
import asyncio,json,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
SEL=sys.argv[1].split(',') if len(sys.argv)>1 else None
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        ctx=await b.new_context(viewport={'width':844,'height':390},is_mobile=True,has_touch=True,user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148')
        pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_cur.html');await pg.wait_for_function("window.__dbg",timeout=120000)
        G=lambda e:pg.evaluate("__get("+json.dumps(e)+")")
        if SEL: await G("(()=>{const S=%s;for(const k of MORD){const e=$(mcbId(k));if(e)e.checked=S.includes(k)}})()"%json.dumps(SEL))
        await G("startMode('free')");await pg.wait_for_timeout(2000)
        await pg.evaluate("""(()=>{const P=window.__PROF={};const W=(nm,obj,key)=>{const f=obj?obj[key]:__get(nm);const g=function(){const t=performance.now();try{return f.apply(this,arguments)}finally{const d=performance.now()-t;P[nm]=(P[nm]||0)+d}};if(obj)obj[key]=g;else __set(nm,g)};
          W('step');W('T.relax',__get('T'),'relax');W('syncRows');W('updGrass');W('updClods');W('drawChunks');W('render',__get('renderer'),'render');W('hud');W('audioUpdate');W('v15Frame');W('v19Frame');W('updateCam');W('ovDraw');W('drawDust');W('crumbs');
          for(const nm of['fbStep','knStep','bSupport','treeStep','soil','dem','pushSettle','v15Step','v19Step','waterStep','dmStep','treeStep','vehStepAll','exStep','dzStep','gdStep','trkStepAll','shStep','wetStep','rainStep']){try{if(typeof __get(nm)==='function')W(nm)}catch(e){}}
          window.__F0=performance.now();window.__FN=0;const rf=requestAnimationFrame;window.requestAnimationFrame=function(cb){return rf(function(t){window.__FN++;cb(t)})}})()""")
        async def measure(tag,sec):
            await pg.evaluate("for(const k in __PROF)__PROF[k]=0;window.__FN=0;window.__F0=performance.now()")
            await pg.wait_for_timeout(sec*1000)
            r=await pg.evaluate("(()=>{const n=Math.max(1,window.__FN),o={};for(const k in __PROF)if(__PROF[k]/n>0.05)o[k]=+(__PROF[k]/n).toFixed(2);return {frames:n,perFrameMs:o}})()")
            print(tag,json.dumps(r,ensure_ascii=False))
        await measure('BOŞTA',8)
        await G("(()=>{setMach('dz');DZ.eng=2;keys.KeyW=true;keys.ArrowUp=true})()");await pg.wait_for_timeout(1500);await G("keys.ArrowUp=false")
        await measure('DOZER İTİYOR',8)
        print('steps/frame ~',await G("H"));print('errs',errs[:3]);await b.close()
asyncio.run(main())
