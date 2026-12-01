# görev motoru testi: ilan panosu, iş kabulü, tesviye adımının tamamlanması, eğitim dersi adımları
import asyncio,sys,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        ctx=await b.new_context(viewport={'width':1280,'height':720});await ctx.add_init_script("try{localStorage.setItem('ism_lang','tr');localStorage.removeItem('ism_prof')}catch(e){}")
        pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+str(e.stack)[:300]))
        pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_cur.html?lite=1');await pg.wait_for_function("window.__dbg",timeout=120000);await pg.wait_for_timeout(800)
        G=lambda e:pg.evaluate("__get("+json.dumps(e)+")")
        await G("startMode('free')");await pg.wait_for_timeout(1500)
        print('offers',await G("JSON.stringify(jobOffers().map(o=>o.kind+':'+o.mach+':'+o.xp))"))
        # dozer platform işi
        r=await G("(()=>{const o=jobMake('pad','dz',0,Math.random,false);jobAccept(o);return JOB.cur?JOB.cur.steps.map(s=>s.k).join(','):'yok'})()");print('kabul',r)
        await pg.screenshot(path='/tmp/job_0.png')
        # şantiyeye ışınla
        await G("(()=>{const st=JOB.cur.step;DZ.x=st.x;DZ.z=st.z;dzPose()})()");await pg.wait_for_timeout(1200)
        print('adım',await G("JOB.cur&&JOB.cur.si+' '+JOB.cur.step.k"))
        await G("(()=>{const Z=JOB.cur.steps[1].Z;window.__CAMO=[Z.cx-Math.cos(Z.yaw)*16+6,T.sample(Z.cx,Z.cz)+11,Z.cz+Math.sin(Z.yaw)*16+6,Z.cx,T.sample(Z.cx,Z.cz),Z.cz]})()")
        await pg.wait_for_timeout(1500);await pg.screenshot(path='/tmp/job_1.png')
        await pg.wait_for_timeout(800);print('grade önce',await G("JSON.stringify(stepEval(JOB.cur.steps[1]))"))
        # zemini hedefe getir (yarısı)
        await G("(()=>{const st=JOB.cur.step,Z=st.Z;for(let q=0;q<Z.cells.length;q+=2){const k=Z.cells[q];T.h[k]=st.tgt(Z.la[q],Z.lb[q]);T.touch(k)}})()");await pg.wait_for_timeout(1200)
        print('vis',await G("JSON.stringify({n:JOB.vis&&JOB.vis.objs.length,ov:JOB.vis&&JOB.vis.ov&&[JOB.vis.ov.m.visible,JOB.vis.ov.m.parent===scene,Array.from(JOB.vis.ov.m.geometry.attributes.position.array.slice(0,6)),Array.from(JOB.vis.ov.m.geometry.attributes.color.array.slice(0,6))],st:STAKES.length})"));print('yarım',await G("JSON.stringify(stepEval(JOB.cur.step))"));await pg.screenshot(path='/tmp/job_2.png')
        await G("(()=>{const st=JOB.cur.step,Z=st.Z;for(let q=0;q<Z.cells.length;q++){const k=Z.cells[q];T.h[k]=st.tgt(Z.la[q],Z.lb[q])+0.02;T.touch(k)}})()");await pg.wait_for_timeout(2000)
        print('tam',await G("JOB.cur&&JSON.stringify([JOB.cur.si,JOB.cur.step.k,stepEval(JOB.cur.step)])"));await G("window.__CAMO=null");print('bitti mi',await G("JSON.stringify({cur:!!JOB.cur,prof:PROF})"));await pg.screenshot(path='/tmp/job_3.png')
        await G("document.querySelectorAll('.uipov').forEach(e=>e.remove())")
        # ilan panosu
        await G("jobBoard()");await pg.wait_for_timeout(2500);await pg.screenshot(path='/tmp/job_4.png');await G("document.querySelectorAll('.uipov').forEach(e=>e.remove())")
        # eğitim: dozer dersi
        await G("tutStart(TUTL[0])");await pg.wait_for_timeout(800)
        print('ders',await G("JOB.cur&&JOB.cur.steps.map(s=>s.k).join(',')"))
        await G("DZ.eng=2");await pg.wait_for_timeout(800);print('motor sonrası',await G("JOB.cur.si+' '+JOB.cur.step.k"))
        await G("(()=>{const st=JOB.cur.step;DZ.x=st.x;DZ.z=st.z;dzPose()})()");await pg.wait_for_timeout(800);print('git sonrası',await G("JOB.cur.si+' '+JOB.cur.step.txt"))
        await pg.screenshot(path='/tmp/job_5.png')
        print('errs',errs[:5]);await b.close()
asyncio.run(main())
