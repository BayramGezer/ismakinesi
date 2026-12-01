import asyncio,json,base64
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':800,'height':600})
        async def route(r):
            u=r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/test_cur.html');await pg.wait_for_function("window.__dbg",timeout=120000)
        d=await pg.evaluate("""__get(`(()=>{const S=320,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),im=x.createImageData(S,S);
          for(let j=0;j<S;j++)for(let i=0;i<S;i++){const X=-160+i+0.5,Z=-160+j+0.5,k=T.near(X,Z);let r=0,g=0,bb=0;if(k<0){continue}const h=T.h[k];const s=Math.max(0,Math.min(1,(h+3)/14));r=60+s*120;g=110+s*90;bb=50+s*60;
            if(T.w[k]>0.45&&T.h0[k]<-0.5){r=40;g=90;bb=200}if(ROADK[k]||AS[k]){r=g=bb=200}if(PADK[k]){r=180;g=150;bb=90}if(FIELDK[k]){r=150;g=110;bb=60}if(forestBad(X,Z)&&!(ROADK[k]||AS[k]||PADK[k])){r=r*0.75+60;g=g*0.75;bb=bb*0.75+40}
            const o=(j*S+i)*4;im.data[o]=r;im.data[o+1]=g;im.data[o+2]=bb;im.data[o+3]=255}
          x.putImageData(im,0,0);x.fillStyle='#063';for(let i=0;i<TRE.n;i++){x.fillRect(TRE.x[i]+160-0.5,TRE.z[i]+160-0.5,1.2,1.2)}
          x.fillStyle='#f00';for(const b of BLD){if(b&&b.x!=null)x.fillRect(b.x+158,b.z+158,4,4)}
          x.strokeStyle='#000';x.font='9px sans-serif';x.fillStyle='#000';for(let g=-150;g<=150;g+=50){x.fillText(String(g),g+160,8);x.fillText(String(g),0,g+163)}
          return c.toDataURL()})()`)""")
        open('/tmp/world.png','wb').write(base64.b64decode(d.split(',')[1]));await b.close()
asyncio.run(main())
