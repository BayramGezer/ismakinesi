# traktör + pulluk: indir, sür, toprak gevşer mi, çeki kuvveti, görünüm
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
        R=lambda sec:pg.evaluate("__dbg.run(%s)"%sec)
        await G("(()=>{for(const k of MORD){const e=$(mcbId(k));if(e)e.checked=k==='tk'||k==='dz'}startMode('free');setMach('tk')})()");await pg.wait_for_timeout(1500)
        print('mach',await G("MACH+' '+ACT.tk+' '+VEH.tk.x.toFixed(1)+','+VEH.tk.z.toFixed(1)+' yaw '+VEH.tk.yaw.toFixed(2)"))
        cam="(v=>{const c=Math.cos(v.yaw),s=Math.sin(v.yaw);window.__CAMO=[v.x+s*%s+c*%s,T.sample(v.x,v.z)+%s,v.z+c*%s-s*%s,v.x+c*(-1.5),T.sample(v.x,v.z)+0.8,v.z-s*(-1.5)]})(VEH.tk)"
        await G(cam%(7,2,3,7,2));await pg.wait_for_timeout(900);await pg.screenshot(path='/tmp/tk_0.png')
        await G("(v=>{const c=Math.cos(v.yaw),s=Math.sin(v.yaw);window.__CAMO=[v.x-c*5.5+s*3.2,T.sample(v.x,v.z)+2.0,v.z+s*5.5+c*3.2,v.x-c*3.2,T.sample(v.x,v.z)+0.5,v.z+s*3.2]})(VEH.tk)");await pg.wait_for_timeout(1200);await pg.screenshot(path='/tmp/tk_plow.png')
        await G("(()=>{const v=VEH.tk;let best=null;for(let a=0;a<6.28;a+=0.39){let ok=0;for(let d=3;d<30;d+=1.5){const x=v.x+Math.cos(a)*d,z=v.z-Math.sin(a)*d;const k=T.near(x,z);if(k>=0&&!AS[k]&&!ROADK[k]&&!vehHit(v,x,z,a))ok++;else break}if(!best||ok>best[1])best=[a,ok]}v.yaw=best[0];vPose(v);v.eng=2;v.rpm=1500;return best})()");await G("keys.KeyF=true");await R(2.2);await G("keys.KeyF=false")
        print('pl',await G("(v=>[v.pl.toFixed(2),'dep',(-tkClr(v)).toFixed(2)].join(' '))(VEH.tk)"))
        await G("keys.KeyW=true")
        for t in range(8):
            await R(1.0)
            if t==5:
                await G("(v=>{const c=Math.cos(v.yaw),s=Math.sin(v.yaw);window.__CAMO=[v.x-c*6+s*5,T.sample(v.x,v.z)+2.6,v.z+s*6+c*5,v.x-c*3,T.sample(v.x,v.z)+0.3,v.z+s*3]})(VEH.tk)");await pg.wait_for_timeout(1200);await pg.screenshot(path='/tmp/tk_low.png')
            print('t',t,await G("(v=>[v.v.toFixed(2),'fres kN',(v.fres/1000).toFixed(1),'dep',v.pdep.toFixed(2),'alan',v.plA.toFixed(0),'pow',v.pow.toFixed(2),surf(v.x,v.z).n].join(' '))(VEH.tk)"))
        await G("keys.KeyW=false");await R(1.0)
        await G("keys.KeyR=true");await R(2.0);await G("keys.KeyR=false")
        await G(cam%(6,-7,4,6,-7));await pg.wait_for_timeout(1200);await pg.screenshot(path='/tmp/tk_1.png')
        await G("(v=>{const c=Math.cos(v.yaw),s=Math.sin(v.yaw);window.__CAMO=[v.x-c*10+s*4,T.sample(v.x,v.z)+6,v.z+s*10+c*4,v.x-c*10,T.sample(v.x,v.z),v.z+s*10]})(VEH.tk)");await pg.wait_for_timeout(1200);await pg.screenshot(path='/tmp/tk_2.png')
        print('gevşek hücre',await G("(()=>{let n=0;for(let k=0;k<T.c.length;k++)if(PLT&&PLT[k]>0)n++;return n})()"))
        # iş: tarla sürme ilanı
        print('job',await G("(()=>{const o=jobMake('plow','tk',0,Math.random,false);jobAccept(o);return JOB.cur?JOB.cur.steps.map(s=>s.k).join(','):'yok'})()"))
        print('errs',errs[:4]);await b.close()
asyncio.run(main())
