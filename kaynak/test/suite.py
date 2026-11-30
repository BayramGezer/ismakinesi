# v0.28 kova temas/gömülme test takımı. Kullanım: python3 suite.py [seed]
import asyncio,sys,json
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
SEED=int(sys.argv[1]) if len(sys.argv)>1 else 12345
HTML=sys.argv[2] if len(sys.argv)>2 else '/home/claude/ekskavator/test.html'
LIB=r"""(()=>{const ex=__ex,T=__T2,N=__N,DX=__DX,TIP=__get('TIP');const ci=v=>Math.round((v+160)/DX);const w=new THREE.Vector3();
 const PC=__get('plowClear'),LG=__get('massLedger');
 window.S={};
 S.tip=()=>{w.copy(TIP);__bk.localToWorld(w);return w.clone()};
 S.setup=(X,Z,o)=>{__setMach('ex');ex.eng=2;ex.rpm=1850;ex.x=X;ex.z=Z;ex.yaw=0;ex.swing=0;ex.lift=0;ex.lv=0;ex.tip=0;ex.load=0;__set('CUTACC',0);
   ex.boom=0.6;ex.arm=o.arm??-1.2;
   // kova tabanı yataya (diş yönü BK_TD yatay)
   let best=1e9,bb=0;const td=new THREE.Vector3();for(let b=-2.2;b<=1.0;b+=0.01){ex.bucket=b;__pose();td.set(0.596,-0.803,0).transformDirection(__bk.matrixWorld);const e=Math.abs(td.y-(o.tdy??0))+(td.x*Math.cos(0)<0?0:0);if(e<best){best=e;bb=b}}
   if(o.mouthUp){let bm=-1e9;const nv=new THREE.Vector3();for(let b=-2.2;b<=1.0;b+=0.01){ex.bucket=b;__pose();nv.copy(__get('NOPEN')).transformDirection(__bk.matrixWorld);if(nv.y>bm){bm=nv.y;bb=b}}}
   ex.bucket=o.mouthUp?bb:(o.bucket??bb);
   // bomu en alçak kabuk noktası zeminden gap kadar yukarıda kalacak kadar indir
   for(let it=0;it<400;it++){__pose();const c=PC();if(c<(o.gap??0.03))break;ex.boom-=0.004}
   for(let i=0;i<20;i++)__step(1/120);
   if(o.load){__set('CUTACC',o.load);__set('CUTMF',0);__set('CUTW',o.load);__set('CUTZ',0)}
   S.k0=[];const t=S.tip();for(let j=ci(t.z)-5;j<=ci(t.z)+5;j++)for(let i=ci(t.x)-5;i<=ci(t.x)+5;i++){const k=j*N+i;S.k0.push([k,T.h[k]])}
   S.m0=LG().total;S.t0=t;S.y0=T.h[T.near(t.x,t.z)];return {bucket:+ex.bucket.toFixed(2),boom:+ex.boom.toFixed(2),clr:+PC().toFixed(3)}};
 S.bury=(dh,loose)=>{if(loose==='L1'){const t=S.tip();const LI=__LIA(),LD=__LDA();for(let j=ci(t.z)-30;j<=ci(t.z)+30;j++)for(let i=ci(t.x)-30;i<=ci(t.x)+30;i++){const k=j*N+i;const it=__itopL(k);LI[k]=it-1.0;T.c[k]=0;LD[k]=1;T.h[k]=it+0.25;T.touch(k)}for(let q=0;q<6;q++)T.relax(4,ci(t.x)-40,ci(t.x)+40,ci(t.z)-40,ci(t.z)+40);S.k0=[];for(let j=ci(t.z)-5;j<=ci(t.z)+5;j++)for(let i=ci(t.x)-5;i<=ci(t.x)+5;i++){const k=j*N+i;S.k0.push([k,T.h[k]])}return}const t=S.tip();const LI=__LIA(),LD=__LDA();for(let j=ci(t.z)-12;j<=ci(t.z)+12;j++)for(let i=ci(t.x)-12;i<=ci(t.x)+12;i++){const k=j*N+i;
     if(loose){LI[k]=__itopL(k);T.c[k]=0;LD[k]=1;T.h[k]+=dh}else{T.h[k]+=dh;T.h0[k]+=dh;T.c[k]=1;LI[k]=-1e9}T.touch(k)}
   S.k0=[];for(let j=ci(t.z)-5;j<=ci(t.z)+5;j++)for(let i=ci(t.x)-5;i<=ci(t.x)+5;i++){const k=j*N+i;S.k0.push([k,T.h[k]])}S.m0=LG().total};
 S.run=(seq)=>{let modes={},pj={},minClr=1e9,maxLift=0;for(const[keys,tt]of seq){for(const k of keys)__dbg.keys[k]=true;const n=Math.round(tt*120);
     for(let i=0;i<n;i++){__get('CONT').mode=-9;__step(1/120);const m=__get('CONT').mode;if(m!==-9)modes[m]=(modes[m]||0)+1;let p='';try{p=__get('PENJ')}catch(e){}if(p){pj[p]=(pj[p]||0)+1;__set('PENJ','')}
       minClr=Math.min(minClr,PC());maxLift=Math.max(maxLift,ex.lift);if(i%4==0){__frameFns();const t=S.tip();T.relax(2,ci(t.x)-40,ci(t.x)+40,ci(t.z)-40,ci(t.z)+40)}}
     for(const k of keys)__dbg.keys[k]=false}
   let dep='';try{dep=JSON.stringify(__get('DEPY'))+' TCUT'+__get('TCUT')}catch(e){}
  let dmin=0;for(const[k,h]of S.k0)dmin=Math.min(dmin,T.h[k]-h);const t=S.tip();
   return {dep,dGround:+dmin.toFixed(3),tipRise:+(t.y-S.t0.y).toFixed(2),tipVsGround:+(t.y-S.y0).toFixed(2),load:+ex.load.toFixed(2),minClr:+minClr.toFixed(3),lift:+(maxLift*57.3).toFixed(1),modes,pj}};
 return 1})()"""
import os
ONLY=os.environ.get('ONLY')
TESTS=[
 # ad, X, setup, bury, seq, kriter
 ('S1 yüklü kova tabanı bastırma (bom aşağı)',30,{'load':1.4},None,[[["ArrowUp"],2.5]], lambda r: r['dGround']>-0.10 and r['load']>=1.2 and r['minClr']>-0.12),
 ('S2 boş kova tabanı bastırma',40,{},None,[[["ArrowUp"],2.5]], lambda r: r['dGround']>-0.10 and r['minClr']>-0.12),
 ('S3 yüklü kova taban sürtme (kol dışarı, topuk önde)',50,{'load':1.4,'gap':0.0},None,[[["KeyW","ArrowUp"],0.4],[["KeyW"],3]], lambda r: r['dGround']>-0.10 and r['minClr']>-0.12),
 ('S4 yüklü kova bom bırakılıp yerde bekleme',60,{'load':1.6,'gap':0.0},None,[[[],4]], lambda r: r['dGround']>-0.05),
 ('S5 gevşek toprağa gömülü: bom yukarı',70,{'load':1.0},(1.5,True),[[["ArrowDown"],4]], lambda r: r['tipRise']>1.0),
 ('S6 gevşek toprağa gömülü: bom yukarı + kova kapat',80,{'load':1.0},(1.5,True),[[["ArrowDown","ArrowLeft"],4]], lambda r: r['tipRise']>1.0),
 ('S7 gevşek toprağa gömülü: kol dışarı + bom yukarı',90,{'load':1.0},(1.5,True),[[["KeyW","ArrowDown"],4]], lambda r: r['tipRise']>0.8),
 ('S8 sağlam zemine gömülü (1 m): bom yukarı',100,{'load':1.0},(1.0,False),[[["ArrowDown"],5]], lambda r: r['tipRise']>0.8),
 ('S9 sağlam zemine gömülü (1 m): bom yukarı + kova kapat',110,{'load':1.0},(1.0,False),[[["ArrowDown","ArrowLeft"],5]], lambda r: r['tipRise']>0.8),
 ('S10 normal kazı döngüsü dolum',120,{'bucket':-0.6,'gap':0.3},None,[[["ArrowUp"],1.6],[["KeyS","ArrowUp"],2],[["KeyS","ArrowLeft"],2],[["ArrowLeft"],0.8],[["ArrowDown"],2]], lambda r: r['load']>=0.9),
 ('S11 dişler dik, bom aşağı dalma sınırlı',130,{'bucket':-0.4,'arm':-1.9,'gap':0.4},None,[[["ArrowUp"],5]], lambda r: r['tipVsGround']>-1.7),

 ('S12 kova kapalı, sırtla sağlam zemine bastırma (bom aşağı)',140,{'mouthUp':1,'arm':-1.6,'gap':0.03},None,[[["ArrowUp"],3]], lambda r: r['dGround']>-0.15 and r['lift']>1.0),
 ('S13 kova kapalı, sırtla gevşek toprağa bastırma',150,{'mouthUp':1,'arm':-1.6,'gap':0.03},(0.0,'L1'),[[["ArrowUp"],3]], lambda r: r['lift']>1.0 and r['load']<0.2),
 ('S14 yüklü kova sırtla bastırma + kol içeri',45,{'mouthUp':1,'arm':-1.6,'gap':0.03,'load':1.3},None,[[["ArrowUp","KeyS"],3]], lambda r: r['dGround']>-0.12),
]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        out=[];allok=True
        for nm,X,o,bury,seq,ok in [t for t in TESTS if not ONLY or t[0].split()[0] in ONLY.split(',')]:
            pg=await b.new_page(viewport={'width':640,'height':400});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
            async def route(r):
                u=r.request.url
                if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
                elif u.startswith('file:'): await r.continue_()
                else: await r.abort()
            await pg.route('**/*',route)
            await pg.add_init_script("(()=>{let s=%d;Math.random=()=>{s=(s*16807)%%2147483647;return (s-1)/2147483646}})()"%SEED)
            await pg.goto('file://'+HTML);await pg.wait_for_function("window.__dbg",timeout=120000)
            await pg.evaluate("__startMode('free')");await pg.wait_for_timeout(200);await pg.evaluate(LIB)
            st=await pg.evaluate("S.setup(%d,-95,%s)"%(X,json.dumps(o)))
            if bury: await pg.evaluate("S.bury(%s,%s)"%(bury[0],json.dumps(bury[1]) if isinstance(bury[1],str) else ('true' if bury[1] else 'false')))
            r=await pg.evaluate("S.run(%s)"%json.dumps(seq))
            good=ok(r) and not errs;allok&=good
            print(('GEÇTİ ' if good else 'KALDI ')+nm,'|',st,'|',r,errs[:1],flush=True);await pg.close()
        print('SONUÇ:', 'HEPSİ GEÇTİ' if allok else 'BAŞARISIZ VAR');await b.close()
asyncio.run(main())
