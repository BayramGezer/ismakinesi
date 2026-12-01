# App Store ekran görüntüleri (6.9": 2868×1320 yatay). Ham sahne görüntüleri store/raw/ altına.
import asyncio,json,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
LANG=sys.argv[1] if len(sys.argv)>1 else 'en';ONLY=sys.argv[2].split(',') if len(sys.argv)>2 else None
OUT='/home/claude/ismakinesi/store/raw/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        ctx=await b.new_context(viewport={'width':956,'height':440},device_scale_factor=3,is_mobile=True,has_touch=True,user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148')
        await ctx.add_init_script(f"try{{localStorage.setItem('ism_lang','{LANG}');localStorage.setItem('ism_gfx','hi');localStorage.setItem('ism_prof',JSON.stringify({{xp:620,cash:18450,done:23,stars:57,tut:{{dz:1,gd:1}},daily:''}}))}}catch(e){{}}")
        pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        G=lambda e:pg.evaluate("__get("+json.dumps(e)+")")
        async def load(q=''):
            await pg.goto('file:///tmp/test_cur.html'+q);await pg.wait_for_function("window.__dbg",timeout=120000);await pg.wait_for_timeout(800)
        async def shot(n,wait=1800):
            await pg.wait_for_timeout(wait);await pg.screenshot(path=f'{OUT}{LANG}_{n}.png');print('ok',n)
        clean="document.querySelectorAll('.toast,#toast').forEach(e=>e.style.display='none');const mm=document.getElementById('mmap');if(mm)mm.style.visibility='hidden'"
        S=lambda n:ONLY is None or n in ONLY
        # 1 garaj
        if S('garage'):
            await load();await G("feGo('garage')");await shot('garage',5000)
        # 2 dozer işi: kes/doldur haritası + kazıklar
        if S('dozer'):
            await load();await G("document.querySelectorAll('.msel input[type=checkbox]').forEach(c=>c.checked=true);startMode('free')");await pg.wait_for_timeout(1200)
            await G("(()=>{setMach('dz');DZ.eng=2;const Z=zoneMake(DZ.x+Math.cos(DZ.yaw)*9,DZ.z-Math.sin(DZ.yaw)*9,DZ.yaw,6,4.5);jobBegin({title:'x',steps:[{k:'grade',Z,tgt:()=>Z.mean-0.35,tol:0.1,frac:0.8,fix:true,txt:__L18s('Platform tesviyesi'),hint:__L18s('Kırmızı: kes · mavi: doldur · yeşil: tamam. Kazıklar proje kotunu gösterir; G ile otomatik bıçak kazıklara göre düzler.')}],xp:1,cash:1});DZ.x=Z.cx-Math.cos(Z.yaw)*(Z.ha-1.5);DZ.z=Z.cz+Math.sin(Z.yaw)*(Z.ha-1.5);DZ.bl=-0.05;dzPose()})()")
            await pg.wait_for_timeout(600)
            await G("(()=>{const st=JOB.cur.step,Z=st.Z;for(let q=0;q<Z.cells.length;q++){const a=Z.la[q];if(a<-Z.ha*0.25){const k=Z.cells[q];T.h[k]=st.tgt(a,Z.lb[q])+0.03;T.c[k]=0;T.touch(k)}}for(let t=0;t<14;t++){const[x,z]=zoneW(Z,-Z.ha*0.25+2.4+Math.random()*0.8,(Math.random()-0.5)*4);T.deposit(x,z,0.35,0)}T.dirty=true;visUpd();window.__CAMO=[DZ.x-Math.cos(DZ.yaw)*8+Math.sin(DZ.yaw)*9,T.sample(DZ.x,DZ.z)+6.5,DZ.z+Math.sin(DZ.yaw)*8+Math.cos(DZ.yaw)*9,DZ.x+Math.cos(DZ.yaw)*5,T.sample(DZ.x,DZ.z)+0.5,DZ.z-Math.sin(DZ.yaw)*5]})()")
            await G(clean);await shot('dozer',2500)
        # 3 yol şantiyesi: greyder, bitmiş yol ve dağlar
        if S('road'):
            await load();await G("localStorage.setItem('ism_road',JSON.stringify({seg:4,stage:2}))");await G("roadPlay(false)");await pg.wait_for_timeout(2500)
            await G("(()=>{const G_=roadGeom();const s=4*24+6,[x,z]=G_.P[s],[x2,z2]=G_.P[s+4];GD.x=x;GD.z=z;GD.yaw=Math.atan2(-(z2-z),x2-x);GD.eng=2;GD.bl=0.05;GD.ang=0.5;gdPose();const[cx,cz]=G_.P[2*24];const[mx,mz]=G_.P[3*24];window.__CAMO=[x+Math.sin(GD.yaw)*14+Math.cos(GD.yaw)*6,T.sample(x,z)+17,z+Math.cos(GD.yaw)*14-Math.sin(GD.yaw)*6,mx,T.sample(mx,mz),mz]})()")
            await G(clean+";JOB.vis&&JOB.vis.objs.forEach(o=>o.visible=false)");await shot('road',3000)
        # 4 ekskavatör + kamyon kazı
        if S('excavator'):
            await load();await G("document.querySelectorAll('.msel input[type=checkbox]').forEach(c=>c.checked=true);startMode('free')");await pg.wait_for_timeout(1500)
            await G("(()=>{setMach('ex');ex.eng=2;ex.boom=0.25;ex.arm=-1.2;ex.bucket=-0.9;pose();const c=Math.cos(ex.yaw),s=Math.sin(ex.yaw);for(let t=-3;t<=3;t+=0.35)for(let w=-1.1;w<=1.1;w+=0.35){const x=ex.x+c*(6+t*0.3)+s*(w+t),z=ex.z-s*(6+t*0.3)+c*(w+t),k=T.near(x,z);if(k>=0){T.h[k]-=1.3*(1-Math.abs(w)/1.6);T.c[k]=1;T.touch(k)}}T.dirty=true;window.__CAMO=[ex.x+s*11-c*6,T.sample(ex.x,ex.z)+7,ex.z+c*11+s*6,ex.x+c*4,T.sample(ex.x,ex.z)+1,ex.z-s*4]})()")
            await G(clean);await shot('excavator',3000)
        # 5 maden: shovel ve maden kamyonu
        if S('mine'):
            await load();await G("document.querySelectorAll('.msel input[type=checkbox]').forEach(c=>c.checked=true);startMode('free')");await pg.wait_for_timeout(1500)
            await G("(()=>{setMach('sh');SH.eng=2;const c=Math.cos(SH.yaw),s=Math.sin(SH.yaw);window.__CAMO=[SH.x-c*26+s*30,T.sample(SH.x,SH.z)+20,SH.z+s*26+c*30,SH.x+c*6,T.sample(SH.x,SH.z)+5,SH.z-s*6]})()")
            await G(clean);await shot('mine',3500)
        # 6 mühendis görünümü
        if S('blueprint'):
            await load();await G("document.querySelectorAll('.msel input[type=checkbox]').forEach(c=>c.checked=true);startMode('free')");await pg.wait_for_timeout(1500)
            await G("(()=>{setMach('dz');bpSet(true);window.__CAMO=[DZ.x+18,T.sample(DZ.x,DZ.z)+12,DZ.z+16,DZ.x-4,T.sample(DZ.x,DZ.z),DZ.z-6]})()")
            await G(clean);await shot('blueprint',3500)
        # 7 ilan panosu
        if S('jobs'):
            await load();await G("document.querySelectorAll('.msel input[type=checkbox]').forEach(c=>c.checked=true);startMode('free')");await pg.wait_for_timeout(1500);await G("jobBoard()");await shot('jobs',5000)
        # 8 ana menü
        if S('home'):
            await load();await G("bpSet(false)");await shot('home',4500)
        print('errs',errs[:4]);await b.close()
asyncio.run(main())
