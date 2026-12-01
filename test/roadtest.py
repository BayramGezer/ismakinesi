import asyncio,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        ctx=await b.new_context(viewport={'width':1280,'height':720});await ctx.add_init_script("try{localStorage.setItem('ism_lang','tr');localStorage.removeItem('ism_road')}catch(e){}")
        pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+str(e.stack)[:300]));pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_cur.html?lite=1');await pg.wait_for_function("window.__dbg",timeout=120000);await pg.wait_for_timeout(800)
        G=lambda e:pg.evaluate("__get("+json.dumps(e)+")")
        await G("feGo('maps')");await pg.wait_for_timeout(2500);await pg.screenshot(path='/tmp/rd_0.png')
        print('geom',await G("JSON.stringify((g=>({L:g.L,nS:g.nS,maxcut:Math.max(...g.nat.map((v,i)=>v-g.des[i])).toFixed(2),maxfill:Math.max(...g.nat.map((v,i)=>g.des[i]-v)).toFixed(2)}))(roadGeom()))"))
        await G("roadPlay(false)");await pg.wait_for_timeout(2500)
        print('iş',await G("JOB.cur&&JSON.stringify([JOB.cur.title,JOB.cur.steps.map(s=>s.k),MACH])"))
        await pg.screenshot(path='/tmp/rd_1.png')
        # her aşamayı zorla bitir
        for it in range(4):
            await G("(()=>{const st=JOB.cur.step;const o=MOBJ()[MACH];o.x=st.x;o.z=st.z;if(MACH==='dz')dzPose();else if(MACH==='gd')gdPose()})()");await pg.wait_for_timeout(900)
            k=await G("JOB.cur&&JOB.cur.step.k");print('adım',k,await G("JOB.cur&&JOB.cur.title"))
            if it==0:
                Z=await G("(()=>{const Z=JOB.cur.step.Z;window.__CAMO=[Z.cx+18,T.sample(Z.cx,Z.cz)+16,Z.cz+18,Z.cx,T.sample(Z.cx,Z.cz),Z.cz];return 1})()");await pg.wait_for_timeout(900);await pg.screenshot(path='/tmp/rd_2.png');await G("window.__CAMO=null")
            await G("""(()=>{const st=JOB.cur.step,Z=st.Z;if(st.k==='trees'){for(let i=0;i<TRE.n;i++){const c=Math.cos(Z.yaw),s=Math.sin(Z.yaw),dx=TRE.x[i]-Z.cx,dz=TRE.z[i]-Z.cz,a=c*dx-s*dz,b=s*dx+c*dz;if(Math.abs(a)<=Z.ha&&Math.abs(b)<=Z.hb&&TRE.st[i]===0){TRE.st[i]=3;treeMat(i)}}}
               else if(st.k==='grade'){for(let q=0;q<Z.cells.length;q++){const k=Z.cells[q];T.h[k]=st.tgt(Z.la[q],Z.lb[q]);T.touch(k)}}})()""");await pg.wait_for_timeout(1800)
            print(' sonrası',await G("JSON.stringify([!!JOB.cur,roadProg()])"))
            await G("document.querySelectorAll('.uipov').forEach(e=>e.remove());roadNext()");await pg.wait_for_timeout(600)
        await G("(()=>{const Z=roadSegZone(0,8);window.__CAMO=[Z.cx+22,T.sample(Z.cx,Z.cz)+18,Z.cz+22,Z.cx,T.sample(Z.cx,Z.cz),Z.cz]})()");await pg.wait_for_timeout(1000);await pg.screenshot(path='/tmp/rd_3.png')
        await G("(()=>{window.__CAMO=[0,40,0,500,60,0]})()");await pg.wait_for_timeout(1000);await pg.screenshot(path='/tmp/rd_4.png')
        print('errs',errs[:4]);await b.close()
asyncio.run(main())
