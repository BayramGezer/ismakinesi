#!/usr/bin/env python3
"""Heavy Ground derleme: src/ → index.html
   python3 tools/build.py [--test]   (--test: kancalı test sayfası /tmp/test_cur.html ve /home/claude/ekskavator/test.html)
   Sıra: src/page.html iskeleti + src/style.css + src/js/ORDER.txt sırasıyla js dosyaları → dil katmanı (tools/i18n.js) → sözdizimi denetimi."""
import os,sys,subprocess,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));S=os.path.join(R,'src')
page=open(os.path.join(S,'page.html'),encoding='utf8').read()
css=open(os.path.join(S,'style.css'),encoding='utf8').read()
order=[l.strip() for l in open(os.path.join(S,'js','ORDER.txt'),encoding='utf8') if l.strip() and not l.startswith('#')]
js=''.join(open(os.path.join(S,'js',f),encoding='utf8').read() for f in order)
out=page.replace('/*@CSS@*/',css,1).replace('/*@JS@*/',js,1)
O=os.path.join(R,'index.html');open(O,'w',encoding='utf8').write(out)
open('/tmp/pre_i18n_cur.html','w',encoding='utf8').write(out)
r=subprocess.run(['node',os.path.join(R,'tools','i18n.js'),O,os.path.join(R,'tools','i18n.json'),'/tmp/cand.json'],capture_output=True,text=True)
if r.returncode:print(r.stdout,r.stderr);sys.exit('i18n HATA')
s=open(O,encoding='utf8').read();m=max(re.findall(r'<script>(.*?)</script>',s,re.S),key=len);open('/tmp/main.js','w').write(m)
r=subprocess.run(['node','--check','/tmp/main.js'],capture_output=True,text=True)
if r.returncode:print(r.stderr[:2000]);sys.exit('SÖZDİZİMİ HATA')
import json
try:c=json.load(open('/tmp/cand.json'));extra=[x for x in c if any(ch in x for ch in 'çğıöşüÇĞİÖŞÜ')]
except Exception:extra=[]
print('index.html',round(len(s)/1024),'KB','| çevrilmemiş TR aday:',len(extra),extra[:8])
if '--test' in sys.argv:
    os.makedirs('/home/claude/ekskavator',exist_ok=True);open('/home/claude/ekskavator/index.html','w',encoding='utf8').write(s)
    r=subprocess.run(['bash',os.path.join(R,'tools','hook.sh')],capture_output=True,text=True)
    if r.returncode:print(r.stderr);sys.exit('hook HATA')
    import shutil;shutil.copy('/home/claude/ekskavator/test.html','/tmp/test_cur.html');print('test: /tmp/test_cur.html')
