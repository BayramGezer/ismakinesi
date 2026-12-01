# Ham görüntülere başlık bandı ekler → store/<dil>/NN_ad.png (2868×1320, App Store 6.9" yatay)
import asyncio,os,sys
from playwright.async_api import async_playwright
H=os.path.dirname(os.path.abspath(__file__));F=os.path.join(os.path.dirname(H),'app','fonts')
CAP={'en':[('home','REAL SOIL. REAL MACHINES.','A heavy equipment simulator where every bucket changes the ground.'),
  ('dozer','GRADE TO THE STAKES','Red: cut. Blue: fill. Green: done.'),('road','BUILD A ROAD THROUGH THE HILLS','Clear, cut, fill and grade it section by section.'),
  ('excavator','DIG, LOAD, HAUL','ISO controls and a truck bed that really fills up.'),('mine','RUN A GOLD MINE','Drill, blast and load with a 540 t face shovel.'),
  ('blueprint','ENGINEER VIEW','See every cut and fill like a technical drawing.'),('jobs','ENDLESS JOBS','Ranks, stars and a double-pay job of the day.'),('garage','16 MACHINES','From a 17 t grader to a 540 t face shovel.')],
 'tr':[('home','GERÇEK TOPRAK. GERÇEK MAKİNELER.','Her kovanın zemini değiştirdiği iş makinesi simülatörü.'),
  ('dozer','KAZIKLARA GÖRE TESVİYE','Kırmızı kes, mavi doldur, yeşil tamam.'),('road','TEPELERDEN YOL GEÇİR','Kesim kesim temizle, kaz, doldur, tesviye et.'),
  ('excavator','KAZ, YÜKLE, TAŞI','ISO kumanda ve gerçekten dolan kamyon kasası.'),('mine','ALTIN MADENİ İŞLET','Del, patlat, 540 tonluk shovel ile yükle.'),
  ('blueprint','MÜHENDİS GÖRÜNÜMÜ','Her kazıyı ve dolguyu teknik çizim gibi gör.'),('jobs','BİTMEYEN İŞLER','Rütbeler, yıldızlar ve çift ödüllü günün işi.'),('garage','16 MAKİNE','17 tonluk greyderden 540 tonluk shovel’a.')]}
CSS=f"""@font-face{{font-family:BC;font-weight:700;src:url('file://{F}/barlow-condensed-latin-700-normal.woff2'),url('file://{F}/barlow-condensed-latin-ext-700-normal.woff2')}}
@font-face{{font-family:BC;font-weight:700;unicode-range:U+0100-024F;src:url('file://{F}/barlow-condensed-latin-ext-700-normal.woff2')}}
@font-face{{font-family:B;font-weight:400;src:url('file://{F}/barlow-latin-400-normal.woff2')}}@font-face{{font-family:B;font-weight:400;unicode-range:U+0100-024F;src:url('file://{F}/barlow-latin-ext-400-normal.woff2')}}
html,body{{margin:0;width:956px;height:440px;overflow:hidden;background:#0b1d2e}}
body{{background:linear-gradient(rgba(95,176,255,.10) 1px,transparent 1px) 0 0/22px 22px,linear-gradient(90deg,rgba(95,176,255,.10) 1px,transparent 1px) 0 0/22px 22px,#0b1d2e}}
.cap{{position:absolute;left:34px;right:34px;top:16px;height:74px;display:flex;flex-direction:column;justify-content:center}}
.haz{{position:absolute;left:0;right:0;top:0;height:7px;background:repeating-linear-gradient(-45deg,#f5b800 0 10px,#121417 10px 20px)}}
h1{{margin:0;font:700 40px/1 BC;letter-spacing:.04em;color:#fff}}h1 b{{color:#f5b800}}p{{margin:6px 0 0;font:400 17px B;color:#b9cde0}}
.shot{{position:absolute;left:50%;top:100px;transform:translateX(-50%);height:328px;border:3px solid #f5b800;box-shadow:0 10px 30px rgba(0,0,0,.55);clip-path:polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,0 100%)}}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':956,'height':440},device_scale_factor=3)
        for L,items in CAP.items():
            os.makedirs(os.path.join(H,L),exist_ok=True)
            for i,(k,t,s) in enumerate(items):
                w=t.split(' ');t2=' '.join(w[:-1])+(' ' if len(w)>1 else '')+'<b>'+w[-1]+'</b>'
                html=f"<!DOCTYPE html><html><head><meta charset=utf-8><style>{CSS}</style></head><body><div class=haz></div><div class=cap><h1>{t2}</h1><p>{s}</p></div><img class=shot src='file://{H}/raw/{L}_{k}.png'></body></html>"
                fn=f'/tmp/cmp_{L}_{k}.html';open(fn,'w').write(html);await pg.goto('file://'+fn);await pg.wait_for_timeout(500)
                await pg.screenshot(path=os.path.join(H,L,f'{i+1:02d}_{k}.png'));print(L,i+1,k)
        await b.close()
asyncio.run(main())
