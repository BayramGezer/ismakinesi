#!/usr/bin/env python3
"""Oyunun web sürümünden (../index.html) App Store paketini üretir → app/www/
   - three.js ve yazı tipleri pakete gömülür (internetsiz çalışır)
   - yorumlar temizlenir (marka/kaynak notları dışarı çıkmaz), prototip etiketi ve web'e özel QR/site metni kalkar
   - yasaklı kelime denetimi: bulunursa derleme durur"""
import re,json,os,shutil,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H);W=os.path.join(H,'www')
cfg=json.load(open(os.path.join(H,'app.json'),encoding='utf8'));NAME=cfg['name']
s=open(os.path.join(R,'index.html'),encoding='utf8').read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(a[:80],n)
    s=s.replace(a,b)
rep('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>','<script src="three.min.js"></script><script src="native.js"></script>')
s=re.sub(r'<link rel="preconnect"[^>]*>\s*<link href="https://fonts.googleapis.com[^>]*>','<link rel="stylesheet" href="fonts/fonts.css">',s);assert 'googleapis' not in s
s=re.sub(r'<link rel="manifest"[^>]*>|<link rel="apple-touch-icon"[^>]*>|<meta name="(apple-mobile-web-app[^"]*|mobile-web-app-capable)"[^>]*>','',s)
s=re.sub(r'<title>.*?</title>','<title>'+NAME+'</title>',s);s=s.replace('Ekskavatör Prototip',NAME)
s=re.sub(r'<span class="tag">prototip (v[\d.]+)</span>',r'<span class="tag">\1</span>',s)
s=re.sub(r'<h1>[^<]*</h1>','<h1>'+NAME+'</h1>',s,count=1)
s=re.sub(r'<h2>İş Makinesi Simülatörü</h2>','<h2>'+NAME+'</h2>',s)
# web'e özel: QR / "telefonda aç" (site adresi içerir)
s=re.sub(r'(<div class="qrbox" id="qrbox">).*?(</div></div>)',r'\1<div></div>\2',s,flags=re.S)
s=s.replace('</style>','#bQR,#qrbox{display:none!important}\n</style>',1)
s=re.sub(r'<!--.*?-->','',s,flags=re.S)
# betikleri yorumsuz küçült (isimler korunur)
TERSER=os.environ.get('TERSER','terser')
def mini(m):
    js=m.group(2)
    if len(js)<200:return m.group(0)
    p=subprocess.run([TERSER,'--compress','passes=1','--format','comments=false,ascii_only=false','--ecma','2020'],input=js.encode(),capture_output=True)
    if p.returncode:sys.exit('terser: '+p.stderr.decode()[:500])
    return m.group(1)+p.stdout.decode()+'</script>'
s=re.sub(r'(<script>)(.*?)<\/script>',mini,s,flags=re.S)
s=re.sub(r'/\*.*?\*/','',s.split('<style>',1)[0])+'<style>'+re.sub(r'/\*.*?\*/','',s.split('<style>',1)[1].split('</style>',1)[0],flags=re.S)+'</style>'+s.split('</style>',1)[1]
# denetim: marka, kopya, web adresi, prototip izi kalmasın
BAD=['caterpillar','komatsu','volvo','liebherr','hitachi','kobelco','doosan','hidromek','john deere','bobcat','jcb','dirt town','github.io','prototip','beta sürüm','cdnjs','googleapis',' cat 7',' cat 9',' cat 3',' cat 1']
low=s.lower();hit=[b for b in BAD if b in low]+re.findall(r'\b(?:d9t?|ex5600|pc1250|cat ?793|cat ?d9)\b',low)
if hit:sys.exit('YASAKLI: '+', '.join(hit))
if os.path.isdir(W):shutil.rmtree(W)
os.makedirs(W)
open(os.path.join(W,'index.html'),'w',encoding='utf8').write(s)
shutil.copy(os.path.join(H,'native.js'),W);shutil.copytree(os.path.join(R,'snd'),os.path.join(W,'snd'));shutil.copytree(os.path.join(H,'fonts'),os.path.join(W,'fonts'))
T=os.environ.get('THREE_JS') or os.path.join(H,'node_modules','three','build','three.min.js')
shutil.copy(T,os.path.join(W,'three.min.js'))
print('www hazır:',NAME,round(len(s)/1024),'KB')
