# v0.36c: shovel kovası Bayram'ın KEPCEMONTAJ çiziminden (üçgenimsi, arka çene sabit, ön çene açılır); teknik çizim modu → "Mühendis görünümü", zemin ayrıntıları belirgin
P='/home/claude/ekskavator/parts/';p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(a[:90],n)
    s=s.replace(a,b)
a=s.index("// v0.36b ön kepçe kovası");b=s.index("// silindirler (kendi rengiyle)")
s=s[:a]+open(P+'v36.js').read()+"\n"+s[b:]
# fizik noktaları yeni dış zarfa göre
import json
d=json.load(open('/tmp/dxf/bk.json'))
A=d['all'];pts=[A[i] for i in range(0,len(A),5)]+[d['tip']]
a=s.index("const SHPTS=[");b=s.index(".flatMap(",a)
s=s[:a]+"const SHPTS="+json.dumps([[round(x,2),round(y,2)] for x,y in pts])+s[b:]
rep("for(const[x,y]of[[3.3,0],[3.5,0.7],[3.55,1.3],[3.45,2.2]])SHPLOW.push","for(const[x,y]of"+json.dumps([[round(x,2),y] for x,y in d['floor']])+")SHPLOW.push")
# kovadaki yük topakları: ön çene içinde, arka duvarın dışında
rep("for(let i=0;i<n;i++)L.push({x:0.45+R()*2.6,y:0.35+R()*2.25,z:-1.95+R()*3.9,r:0.42+R()*0.32,a:R()*6,b:R()*6});",
    "{const B=shBK();let g=0;while(L.length<n&&g++<5000){const x=-0.6+R()*3.6,y=-0.1+R()*3.4,z=-1.95+R()*3.9,r=0.42+R()*0.32,a=R()*6,b=R()*6;if(shInPoly(B.front,x,y)&&!shInPoly(B.rear,x,y)&&shInPoly(B.front,x+0.35,y)&&shInPoly(B.front,x,y-0.35))L.push({x,y,z,r,a,b})}}")
# kova silindiri yeni bağlantı pimine, çene silindirleri arka duvardan ön çene kulağına
rep("_sb.set(-0.55,1.7,s*0.6);shBk.localToWorld(_sb)","_sb.set(-0.5,1.13,s*0.6);shBk.localToWorld(_sb)")
rep("_sa.set(-0.5,0.75,s*1.7);shBk.localToWorld(_sa);_sb.set(-0.3,0.4,s*1.7);shClam.localToWorld(_sb);placeCyl(SHCYL.clam[i],_sa,_sb,0.45)",
    "_sa.set(-1.0,1.6,s*1.9);shBk.localToWorld(_sa);_sb.set(0.55,0.15,s*1.9);shClam.localToWorld(_sb);placeCyl(SHCYL.clam[i],_sa,_sb,0.6)")
rep("shClam.rotation.z=0.5*SH.clam","shClam.rotation.z=0.45*SH.clam")
# mod adı: teknik çizim → mühendis görünümü
s=s.replace("📐 Teknik çizim modu (F7)","📐 Mühendis görünümü (F7)")
s=s.replace("📐 Teknik çizim: AÇIK (F7)","📐 Mühendis görünümü: AÇIK (F7)")
rep("Bu cihazda teknik çizim modu desteklenmiyor","Bu cihazda mühendis görünümü desteklenmiyor")
# mühendis görünümünde zemin: eğime göre gölgeleme, 0.5 m eş yükselti (2.5 m kalın), daha parlak çizgiler, 5 m ızgara
rep("if(ter){col=BG*1.08;","if(ter){col=BG*1.0+vec3(.06,.075,.1)*clamp(c.g*0.9+0.35,0.,1.)+vec3(.03,.035,.045)*clamp(-c.r*0.8,0.,1.);")
rep("float h0=floor(c.a),h1=floor(R.a),h2=floor(U.a);if(h0!=h1||h0!=h2)lc=(1.-clamp((d-40.)/120.,0.,.7))*mod(h0+1.,5.)<.5||mod(max(h1,h2)+1.,5.)<.5?1.:.55;",
    "float h0=floor(c.a*2.),h1=floor(R.a*2.),h2=floor(U.a*2.);if(h0!=h1||h0!=h2)lc=(1.-clamp((d-50.)/150.,0.,.6))*(mod(max(h0,max(h1,h2)),5.)<.5?1.:.6);")
rep("vec2 q0=floor(p.xz/10.),q1=floor(pr.xz/10.),q2=floor(pu.xz/10.);","vec2 q0=floor(p.xz/5.),q1=floor(pr.xz/5.),q2=floor(pu.xz/5.);")
rep("col=mix(col,vec3(.17,.21,.28),lg*.6*(1.-fd));col=mix(col,vec3(.3,.37,.47),lc*.7*(1.-fd*.8));","col=mix(col,vec3(.2,.25,.33),lg*.55*(1.-fd));col=mix(col,vec3(.45,.56,.7),lc*.85*(1.-fd*.7));")
rep(">prototip v0.36<",">prototip v0.37<")
open(p,'w').write(s);print('p41 ok')
