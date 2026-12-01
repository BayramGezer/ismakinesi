import asyncio,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        pg=await b.new_page()
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_cur.html');await pg.wait_for_function("window.__dbg",timeout=120000)
        G=lambda e:pg.evaluate("__get("+json.dumps(e)+")")
        print(await G("""(()=>{const v=VEH.wl,w=v.g.userData.wl,out=[];for(const[la,bt]of[[0.68,0.6],[0.68,-0.8],[0.5,-0.8]]){v.la=la;v.bt=bt;vPose(v);wlPose(v);const P=new THREE.Vector3();const r=[];for(const q of[[1.05,-0.5],[0.16,-0.5],[-0.32,0.86]]){P.set(q[0],q[1],0).applyMatrix4(w.bk.matrixWorld);const dx=P.x-v.x,dz=P.z-v.z;r.push([(dx*Math.cos(v.yaw)-dz*Math.sin(v.yaw)).toFixed(2),(P.y-T.sample(v.x,v.z)).toFixed(2)])}out.push(la+','+bt+': '+JSON.stringify(r))}return out.join(' | ')})()"""))
        await b.close()
asyncio.run(main())
