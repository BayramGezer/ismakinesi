# forklift: palete gir, kaldır, taşı, indir, istifle; çarpışma; görünüm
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
        await G("(()=>{for(const k of MORD){const e=$(mcbId(k));if(e)e.checked=k==='fl'}startMode('free');setMach('fl')})()");await pg.wait_for_timeout(1500);await R(0.3)
        await G("window.flLevel=(v,o)=>{for(let i=0;i<40;i++){flPose(v);v.g.updateMatrixWorld(true);flForkW(v,0,_fa);const e=(o.y+(o.K.p[0]+o.K.p[1])/2+0.022)-_fa.y;if(Math.abs(e)<0.003)break;v.fh+=e}};0")
        print('yükler',await G("LOADS.map(o=>o.t+'@'+o.x.toFixed(1)+','+o.z.toFixed(1)+' y'+o.y.toFixed(2)).join(' | ')"))
        await G("(()=>{const o=LOADS[0],v=VEH.fl;window.__CAMO=[o.x+Math.sin(o.yaw)*9-Math.cos(o.yaw)*3,o.y+4,o.z+Math.cos(o.yaw)*9+Math.sin(o.yaw)*3,o.x,o.y+0.5,o.z]})()");await pg.wait_for_timeout(1500);await pg.screenshot(path='/tmp/fl_yard.png')
        # forklifti çimento paletinin önüne hizala
        await G("(()=>{const o=LOADS.find(q=>q.t==='cement'),v=VEH.fl;v.yaw=o.yaw;const d=0.6+2.35;v.x=o.x-Math.cos(o.yaw)*d;v.z=o.z+Math.sin(o.yaw)*d;v.v=0;v.fh=0;v.ft=0;v.eng=2;v.rpm=1500;vPose(v);window.__T=o;flLevel(v,o)})()")
        st=lambda:G("(v=>[v.v.toFixed(2),'h',v.fh.toFixed(2),'car',v.car?v.car.t:'-','msg',v.msg,'d',Math.hypot(v.x-__T.x,v.z-__T.z).toFixed(2)].join(' '))(VEH.fl)")
        await G("keys.KeyW=true")
        for i in range(6):
            await R(0.5);print('gir',i,await st())
        await G("keys.KeyW=false");await R(0.5)
        await G("(v=>{const c=Math.cos(v.yaw),s=Math.sin(v.yaw);window.__CAMO=[v.x+s*4+c*1.5,T.sample(v.x,v.z)+2.2,v.z+c*4-s*1.5,v.x+c*1.6,T.sample(v.x,v.z)+0.4,v.z-s*1.6]})(VEH.fl)");await pg.wait_for_timeout(1200);await pg.screenshot(path='/tmp/fl_in.png')
        await G("keys.KeyR=true");await R(2.0);await G("keys.KeyR=false");print('kaldır',await st(),await G("__T.y.toFixed(2)"))
        await G("keys.KeyS=true");await R(1.5);await G("keys.KeyS=false");await R(0.3);print('taşı(geri)',await st(),await G("__T.x.toFixed(1)+','+__T.z.toFixed(1)+' y'+__T.y.toFixed(2)"))
        await G("keys.KeyA=true;keys.KeyW=true");await R(1.0);await G("keys.KeyA=false;keys.KeyW=false");await R(0.3);print('taşı(dön)',await st(),await G("__T.x.toFixed(1)+','+__T.z.toFixed(1)+' yaw '+__T.yaw.toFixed(2)+' v '+VEH.fl.yaw.toFixed(2)"))
        await G("(v=>{const c=Math.cos(v.yaw),s=Math.sin(v.yaw);window.__CAMO=[v.x+s*5+c*3,T.sample(v.x,v.z)+2.8,v.z+c*5-s*3,v.x+c*1.2,T.sample(v.x,v.z)+1.2,v.z-s*1.2]})(VEH.fl)");await pg.wait_for_timeout(1200);await pg.screenshot(path='/tmp/fl_carry.png')
        await G("keys.KeyF=true");await R(3);await G("keys.KeyF=false");print('indir',await st(),await G("__T.car+' y'+__T.y.toFixed(2)+' zemin '+T.sample(__T.x,__T.z).toFixed(2)"))
        await G("keys.KeyS=true");await R(1.5);await G("keys.KeyS=false");print('geri',await st())
        # istif: çimentoyu tekrar al, tuğla paletinin üstüne koy
        await G("(()=>{const o=__T,v=VEH.fl;v.yaw=o.yaw;const d=0.6+1.2;v.x=o.x-Math.cos(o.yaw)*d;v.z=o.z+Math.sin(o.yaw)*d;v.v=0;v.fh=0.0;v.ft=0;vPose(v);flLevel(v,o)})()")
        await G("keys.KeyR=true");await R(2.0);await G("keys.KeyR=false");print('al2',await st())
        await G("keys.KeyR=true");await R(3.0);await G("keys.KeyR=false");print('yüksel',await st())
        await G("(()=>{const o=LOADS.find(q=>q.t==='brick'),v=VEH.fl;v.yaw=o.yaw;const d=0.6+1.2;v.x=o.x-Math.cos(o.yaw)*d;v.z=o.z+Math.sin(o.yaw)*d;v.v=0;vPose(v);VTOOL.fl(v,{thr:0,st:0,ax:0,tl:0,act:0},0.01)})()")
        await G("keys.KeyF=true");await R(6);await G("keys.KeyF=false");print('istif',await st(),await G("__T.car+' y'+__T.y.toFixed(2)+' tuğla üstü '+(LOADS.find(q=>q.t==='brick').y+LOADS.find(q=>q.t==='brick').H).toFixed(2)"))
        await G("keys.KeyS=true");await R(1.5);await G("keys.KeyS=false")
        await G("(()=>{const o=__T;window.__CAMO=[o.x+Math.sin(o.yaw)*6-Math.cos(o.yaw)*4,o.y+3,o.z+Math.cos(o.yaw)*6+Math.sin(o.yaw)*4,o.x,o.y,o.z]})()");await pg.wait_for_timeout(1500);await pg.screenshot(path='/tmp/fl_stack.png')
        # çarpışma: bloğa yandan çatal
        await G("(()=>{const o=LOADS.find(q=>q.t==='block'),v=VEH.fl;v.yaw=o.yaw;const d=0.4+2.6;v.x=o.x-Math.cos(v.yaw)*d;v.z=o.z+Math.sin(v.yaw)*d;v.v=0;v.fh=0.3;vPose(v);window.__B=o})()")
        await G("keys.KeyW=true");await R(3);await G("keys.KeyW=false");print('yanlış yükseklikte blok',await st(),await G("Math.hypot(VEH.fl.x-__B.x,VEH.fl.z-__B.z).toFixed(2)"))
        print('errs',errs[:4]);await b.close()
asyncio.run(main())
