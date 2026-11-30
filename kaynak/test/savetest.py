#!/usr/bin/env python3
# Kayıt testi: oyna → kaydet → sayfayı yeniden aç → yükle → durum aynı mı?
# Kullanım: python3 savetest.py [test.html] [free|career]
import asyncio,sys,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
HTML=sys.argv[1] if len(sys.argv)>1 else '/tmp/test_v032.html'
MODE=sys.argv[2] if len(sys.argv)>2 else 'free'
FP=r"""window.__FP=()=>{const g=n=>__get(n);const T=g('T'),N=g('N'),LI=g('LI'),LD=g('LD'),VB=g('VB'),ex=g('ex'),ACT=g('ACT');
  let hs=0,hw=0,nc=0,li=0,ld=0,vb=0;for(let k=0;k<N*N;k++){const h=T.h[k];hs+=h;hw+=h*((k%977)/977);if(T.c[k]<0.5)nc++;if(LI[k]>-1e8)li+=LI[k];if(LD[k]!==1)ld+=LD[k];if(VB[k]>-1e8)vb++}
  const M=g('MOBJ')(),pos={};for(const k of g('MORD'))if(ACT[k])pos[k]=[+M[k].x.toFixed(2),+M[k].z.toFixed(2),+M[k].yaw.toFixed(3)];
  const TR=g('TRUCKS');const beds={};for(const c of TR)beds[c.id]=+c.Bed.volume().toFixed(3);
  const EXP=g('EXP'),EXP3=g('EXP3'),TRE=g('TRE');
  return{hs:+hs.toFixed(2),hw:+hw.toFixed(2),nc,li:+li.toFixed(1),ld:+ld.toFixed(2),vb,
    ex:[ex.swing,ex.boom,ex.arm,ex.bucket].map(v=>+v.toFixed(3)),load:+(ex.load||0).toFixed(3),tool:ex.tool,EXSC:g('EXSC'),s2:EXP&&EXP.s,s3:EXP3&&EXP3.s,
    name:g('MNAME').ex,MACH:g('MACH'),pos,beds,dz:[+g('DZ').x.toFixed(2),+g('DZ').z.toFixed(2)],night:!!g('NG').on,logs:TRE.logs.length,trl:g('TRL').att,ontr:TRE.logs.filter(l=>l.tr).length,
    money:Math.round(g('ECO').money),mode:g('MODE'),plant:Object.keys(g('PL').built).filter(k=>g('PL').built[k]).length}};
window.__svHook=()=>{window.__FP2=window.__FP()};"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        ctx=await b.new_context(viewport={'width':1100,'height':700})
        pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route);await pg.add_init_script(FP)
        await pg.goto('file://'+HTML);await pg.wait_for_function("window.__dbg",timeout=120000)
        E=pg.evaluate
        await E("__startMode('%s')"%MODE);await pg.wait_for_timeout(500)
        act0=await E("JSON.stringify(Object.keys(__get('ACT')).filter(k=>__get('ACT')[k]))")
        # oyna: kaz, yükle, makineleri değiştir
        await E("""(async()=>{const ex=__get('ex');__setMach('ex');ex.eng=2;ex.rpm=1850;const K=__dbg.keys;
          const run=(keys,s)=>{for(const k of keys)K[k]=true;for(let i=0;i<s*120;i++)__step(1/120);for(const k of keys)K[k]=false};
          run(['ArrowUp'],1.4);run(['KeyS','ArrowUp'],2);run(['KeyS','ArrowLeft'],1.6);run(['ArrowDown'],1.2);run(['KeyA'],0.8);
          const ACT=__get('ACT');if(ACT.dz){const DZ=__get('DZ');DZ.x+=6;__get('dzPose')()}
          for(const c of __get('TRUCKS'))if(ACT[c.id]){const B=c.Bed;for(let k=0;k<B.h.length;k+=3){B.h[k]=B.b[k]+0.6;B.c[k]=0;B.m[k]=2.6}B.dirty=true}
          __get('toggleNight')();if(ACT.lb){__setMach('lb');__get('trlCouple')();const L=__get('TRE').logs;L.push({x:6,z:-46,y:2,a:0,s:1});__get('lgTake')(L[L.length-1]);__setMach('ex')}})()""")
        r=await E("(async()=>{const f=__FP();const ok=await __get('svSave')('1');return JSON.stringify({f,ok})})()")
        r=json.loads(r);f1=r['f'];print('kayıt:',r['ok'])
        # 120 t'ye geçip ikinci kayıt (ölçek + park yuvaları)
        r2=await E("(async()=>{if(__get('ACT').ex3)__setMach('ex3');const f=__FP();const ok=await __get('svSave')('2');return JSON.stringify({f,ok})})()")
        r2=json.loads(r2);f2s=r2['f']
        meta=await E("(async()=>JSON.stringify(await __get('svMeta')('1')))()")
        print('meta:',meta)
        res={}
        for slot,fs in (('1',f1),('2',f2s)):
            await E("sessionStorage.setItem('ism_load','%s')"%slot)
            await pg.reload();await pg.wait_for_function("window.__FP2",timeout=180000)
            fl=json.loads(await E("JSON.stringify(window.__FP2)"))
            diff={k:(fs[k],fl.get(k)) for k in fs if fs[k]!=fl.get(k)}
            res[slot]=diff;print('yuva',slot,'fark:',json.dumps(diff,ensure_ascii=False) if diff else 'YOK')
        # dosyaya aktar → dosyadan yükle (gzip gidiş-dönüş)
        rt=await E("""(async()=>{const o=await __get('svGet')('1');const s=__get('svEnc')(o);const bl=await __get('svGz')(s);const back=__get('svDec')(await __get('svGunz')(bl));
           const same=JSON.stringify(__get('svEnc')(back))===JSON.stringify(s);return JSON.stringify({mb:+(bl.size/1048576).toFixed(2),rawMB:+(s.length/1048576).toFixed(2),same,cells:o.terr.n})})()""")
        print('dosya:',rt)
        # otomatik kayıt → ana menüde "Devam et"
        await E("sessionStorage.setItem('ism_load','1')");await pg.reload();await pg.wait_for_function("window.__FP2",timeout=180000)
        print('oto:',await E("(async()=>{await __get('svAuto')();return JSON.stringify(await __get('svMeta')('auto'))})()"))
        # ana menü düğmeleri
        await pg.reload();await pg.wait_for_function("window.__dbg",timeout=120000);await pg.wait_for_timeout(2500)
        print('menü:',await E("JSON.stringify({devam:document.getElementById('bLoadA').className+' | '+document.getElementById('bLoadA').textContent,saves:!!document.getElementById('bSaves')})"))
        print('aktif başta:',act0,'| hatalar:',errs[:4])
        bad=[k for k,v in res.items() if v]
        print('SONUÇ:', 'GEÇTİ' if not bad and not errs else 'KALDI '+str(bad))
        await b.close()
asyncio.run(main())
