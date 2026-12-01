# ön yükleyici: gevşek yığına dalınca kova dolar mı, yük görünümü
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
        G=lambda e:pg.evaluate("__get("+json.dumps(e)+")")
        await G("(()=>{for(const k of MORD){const e=$(mcbId(k));if(e)e.checked=k==='wl'}startMode('free')})()");await pg.wait_for_timeout(1500)
        print('struck',await G("WLB.struck.toFixed(2)+' cap '+WL_CAP"))
        await G("(()=>{const v=VEH.wl;v.eng=2;v.rpm=v.maxR||1800;v.bt=0.05;for(let a=-0.62;a<0.5;a+=0.01){v.la=a;vPose(v);wlPose(v);if(wlPen(v)>0.03)break}const c=Math.cos(v.yaw),s=Math.sin(v.yaw);for(let i=0;i<220;i++){const d=4.6+Math.random()*3.5,w=(Math.random()-0.5)*3.4;T.deposit(v.x+c*d+s*w,v.z-s*d+c*w,0.06,0)}for(let i=0;i<60;i++)T.relax(1);T.dirty=true;const p=v.x+c*7.5,q=v.z-s*7.5;window.__CAMO=[v.x+s*11+c*4,T.sample(v.x,v.z)+3.5,v.z+c*11-s*4,v.x+c*4,T.sample(v.x,v.z)+1.2,v.z-s*4]})()")
        await pg.wait_for_timeout(800);await pg.screenshot(path='/tmp/wl_0.png')
        R=lambda sec:pg.evaluate("__dbg.run(%s)"%sec)
        await G("keys.KeyW=true")
        for t in range(8):
            await R(0.5);print('t',t,await G("(v=>[v.load.toFixed(2),v.v.toFixed(2),v.la.toFixed(2),v.bt.toFixed(2),'pen',wlPen(v).toFixed(2),'fres',(v.fres/1000|0)].join(' '))(VEH.wl)"))
        await G("keys.ArrowLeft=true");await R(1.2);await G("keys.KeyW=false");await R(0.6);await G("keys.ArrowLeft=false")
        print('topla',await G("(v=>[v.load.toFixed(2),v.la.toFixed(2),v.bt.toFixed(2)].join(' '))(VEH.wl)"));await pg.wait_for_timeout(600);await pg.screenshot(path='/tmp/wl_1.png')
        await G("keys.KeyR=true");await R(2.5);await G("keys.KeyR=false")
        await G("(v=>{const c=Math.cos(v.yaw),s=Math.sin(v.yaw);window.__CAMO=[v.x+s*8+c*5,T.sample(v.x,v.z)+4.5,v.z+c*8-s*5,v.x+c*3.5,T.sample(v.x,v.z)+2.6,v.z-s*3.5]})(VEH.wl)");await pg.wait_for_timeout(900);await pg.screenshot(path='/tmp/wl_2.png')
        await G("(v=>{const w=v.g.userData.wl;const p=new THREE.Vector3(0.4,0.2,0).applyMatrix4(w.bk.matrixWorld);const c=Math.cos(v.yaw),s=Math.sin(v.yaw);window.__CAMO=[p.x+s*5.5-c*1.5,p.y+1.6,p.z+c*5.5+s*1.5,p.x,p.y,p.z]})(VEH.wl)");await pg.wait_for_timeout(900);await pg.screenshot(path='/tmp/wl_4.png');await G("keys.ArrowRight=true");await R(0.5);await G("keys.ArrowRight=false");await pg.wait_for_timeout(700);await pg.screenshot(path='/tmp/wl_5.png');print('kaldır',await G("(v=>[v.load.toFixed(2),v.la.toFixed(2),v.bt.toFixed(2)].join(' '))(VEH.wl)"))
        await G("keys.ArrowRight=true");await R(2.5);await G("keys.ArrowRight=false");print('döküm',await G("(v=>[v.load.toFixed(2),v.la.toFixed(2),v.bt.toFixed(2)].join(' '))(VEH.wl)"));await pg.wait_for_timeout(600);await pg.screenshot(path='/tmp/wl_3.png')
        print('errs',errs[:4]);await b.close()
asyncio.run(main())
