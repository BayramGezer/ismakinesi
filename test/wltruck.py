# ön yükleyici kamyona yanaşıp yükleyebilmeli
import asyncio,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1000,'height':600});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+str(e.stack)[:200]))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        G=lambda e:pg.evaluate("__get("+json.dumps(e)+")");R=lambda s:pg.evaluate("__dbg.run(%s)"%s)
        for raise_ in [False,True]:
            await pg.goto('file:///tmp/test_cur.html');await pg.wait_for_function("window.__dbg",timeout=120000)
            await G("(()=>{for(const k of MORD){const e=$(mcbId(k));if(e)e.checked=k==='wl'||k==='tr'}startMode('free');setMach('wl')})()");await pg.wait_for_timeout(1500)
            await G("""(()=>{const v=VEH.wl,c=TRUCKS.find(t=>t.id==='tr');v.x=-60;v.z=-100;v.yaw=0;v.eng=2;v.rpm=1800;v.load=3.5;v.mf=0.3;vPose(v);wlPose(v);
              c.TRK.x=v.x+10;c.TRK.z=v.z;c.TRK.yaw=Math.PI/2;useTruck(c);trkPose();window.__CAMO=[v.x+5,T.sample(v.x,v.z)+9,v.z+14,v.x+7,T.sample(v.x,v.z)+2,v.z]})()""")
            if raise_:
                await G("keys.KeyR=true");await R(5);await G("keys.KeyR=false")
            print('raise',raise_,'kova yüksekliği',await G("wlBucketH(VEH.wl).toFixed(2)"),'kasa h',await G("TRUCKS.find(t=>t.id==='tr').cfg.bh"))
            await G("keys.KeyW=true");await R(6);await G("keys.KeyW=false");await R(0.5)
            d=await G("(()=>{const v=VEH.wl,c=TRUCKS.find(t=>t.id==='tr');return (c.TRK.x-v.x).toFixed(2)})()");print(' yaklaşma (kamyon-yükleyici)',d)
            if raise_:
                await G("window.__g0=(()=>{const c=TRUCKS.find(t=>t.id==='tr');let v=0;for(let i=-30;i<=30;i++)for(let j=-30;j<=30;j++){const k=T.near(c.TRK.x+i*0.35,c.TRK.z+j*0.35);if(k>=0)v+=T.h[k]}return v*DX*DX})()");await G("keys.ArrowRight=true");await R(3);await G("keys.ArrowRight=false");await R(6)
                print(' zemine dökülen',await G("((()=>{const c=TRUCKS.find(t=>t.id==='tr');let v=0;for(let i=-30;i<=30;i++)for(let j=-30;j<=30;j++){const k=T.near(c.TRK.x+i*0.35,c.TRK.z+j*0.35);if(k>=0)v+=T.h[k]}return v*DX*DX})()-window.__g0).toFixed(2)"),'DEM',await G("DM.n"));print(' yükleyici yük',await G("VEH.wl.load.toFixed(2)"),'kamyon kasası',await G("(()=>{const c=TRUCKS.find(t=>t.id==='tr');useTruck(c);let s=0;for(let k=0;k<Bed.h.length;k++)s+=Math.max(0,Bed.h[k]-Bed.b[k]);return (s*Bed.dx*Bed.dx).toFixed(2)})()"))
            await pg.wait_for_timeout(800);await pg.screenshot(path=f'/tmp/wlt_{int(raise_)}.png')
        print('errs',errs[:4]);await b.close()
asyncio.run(main())
