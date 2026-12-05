# forklift dersi + depo işi: adımlar kuruluyor mu, kaldır adımı forkliftle geçiyor mu
import asyncio,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1100,'height':620});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+str(e.stack)[:300]))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_cur.html');await pg.wait_for_function("window.__dbg",timeout=120000)
        G=lambda e:pg.evaluate("__get("+json.dumps(e)+")");R=lambda s:pg.evaluate("__dbg.run(%s)"%s)
        await G("tutStart(TUTL.find(l=>l.id==='fl'))");await pg.wait_for_timeout(2500)
        st=lambda:G("JOB.cur?(JOB.cur.si+' '+JOB.cur.step.k+' '+(JOB.cur.ev?JOB.cur.ev.info:'')):'bitti'")
        await G("toggleEngine()");await R(3);await pg.wait_for_timeout(600);print('1',await st(),await G("LOADS.length"))
        # kaldırma adımı: yakındaki paleti doğrudan çatala al (sürüş fltest'te sınanıyor)
        await G("(()=>{const v=VEH.fl,o=LOADS.find(q=>q.t==='cement');v.yaw=o.yaw;const d=1.72;v.x=o.x-Math.cos(o.yaw)*d;v.z=o.z+Math.sin(o.yaw)*d;v.fh=0;vPose(v);for(let i=0;i<40;i++){flPose(v);v.g.updateMatrixWorld(true);flForkW(v,0,_fa);const e=(o.y+0.094)-_fa.y;if(Math.abs(e)<0.003)break;v.fh+=e}})()")
        await G("keys.KeyR=true");await R(1.5);await G("keys.KeyR=false");await pg.wait_for_timeout(800);print('2',await st(),await G("VEH.fl.car&&VEH.fl.car.t"))
        # yükü çerçeveye ışınla, indir
        await G("(()=>{const v=VEH.fl,Z=JOB.cur.step.Z;const d=1.72;v.yaw=Z.yaw;v.x=Z.cx-Math.cos(Z.yaw)*d;v.z=Z.cz+Math.sin(Z.yaw)*d;vPose(v)})()")
        await R(0.2);await G("keys.KeyF=true");await R(3);await G("keys.KeyF=false");await pg.wait_for_timeout(900);print('3',await st())
        # depo işi kabulü
        print('iş',await G("(()=>{const o=jobMake('store','fl',0,Math.random,false);jobAccept(o);return JOB.cur?JOB.cur.steps.map(s=>s.k).join(','):'yok'})()"))
        print('errs',errs[:4]);await b.close()
asyncio.run(main())
