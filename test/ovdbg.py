import asyncio,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1000,'height':600});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_cur.html?lite=1');await pg.wait_for_function("window.__dbg",timeout=120000)
        G=lambda e:pg.evaluate("__get("+json.dumps(e)+")")
        await G("startMode('free')");await pg.wait_for_timeout(1500)
        await G("(()=>{const o=jobMake('pad','dz',0,Math.random,false);jobAccept(o);const st=JOB.cur.step;DZ.x=st.x;DZ.z=st.z;dzPose()})()");await pg.wait_for_timeout(1500)
        print(await G("JSON.stringify({k:JOB.cur.step.k,si:JOB.cur.si,Z:[JOB.cur.steps[1].Z.cx,JOB.cur.steps[1].Z.cz],dz:[DZ.x,DZ.z],field:inField(JOB.cur.steps[1].Z.cx,JOB.cur.steps[1].Z.cz),fb:forestBad(JOB.cur.steps[1].Z.cx,JOB.cur.steps[1].Z.cz)})"))
        await G("(()=>{const Z=JOB.cur.steps[1].Z;window.__CAMO=[Z.cx+12,T.sample(Z.cx,Z.cz)+14,Z.cz+12,Z.cx,T.sample(Z.cx,Z.cz),Z.cz]})()");await pg.wait_for_timeout(800)
        await pg.screenshot(path='/tmp/ov_a.png')
        await G("(()=>{JOB.vis.ov.m.material=new THREE.MeshBasicMaterial({color:0xff0000});const b=new THREE.Mesh(new THREE.BoxGeometry(3,3,3),new THREE.MeshBasicMaterial({color:0x00ff00}));const Z=JOB.cur.steps[1].Z;b.position.set(Z.cx,T.sample(Z.cx,Z.cz)+2,Z.cz);scene.add(b)})()");await pg.wait_for_timeout(800)
        await pg.screenshot(path='/tmp/ov_b.png');print(errs[:3]);await b.close()
asyncio.run(main())
