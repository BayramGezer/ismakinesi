import asyncio,sys
from playwright.async_api import async_playwright
THREE='/home/claude/tools/node_modules/three/build/three.min.js'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
        for mob in [True,False]:
          for k in ['old','eco','bal','hi']:
            ctx=await b.new_context(viewport={'width':844,'height':390},has_touch=mob,is_mobile=mob,device_scale_factor=3 if mob else 1)
            await ctx.add_init_script(f"try{{localStorage.setItem('ism_gfx','{k}')}}catch(e){{}}")
            pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
            async def route(r):
                u=r.request.url
                if 'three.min.js' in u: await r.fulfill(path=THREE,content_type='application/javascript')
                elif u.startswith('file:'): await r.continue_()
                else: await r.abort()
            await pg.route('**/*',route)
            await pg.goto('file:///tmp/test_v038.html' if k!='old' else 'file:///tmp/test_v037.html');await pg.wait_for_function("window.__dbg",timeout=120000)
            await pg.evaluate("__startMode('career')");await pg.wait_for_timeout(3000)
            r=await pg.evaluate("""(async()=>{const R=__get('renderer'),S=__get('scene'),o=R.render.bind(R);let n=0,tri=0,cl=0;R.render=function(sc,c){o(sc,c);if(sc===S){n++;tri+=R.info.render.triangles;cl+=R.info.render.calls}};const t0=performance.now();await new Promise(r=>setTimeout(r,5000));R.render=o;
              return JSON.stringify({fps:(n/((performance.now()-t0)/1000)).toFixed(1),trisPerFrame:Math.round(tri/n),callsPerFrame:Math.round(cl/n),pr:R.getPixelRatio()})})()""")
            print('mobile' if mob else 'desk',k,r,errs[:2]);await ctx.close()
        await b.close()
asyncio.run(main())
