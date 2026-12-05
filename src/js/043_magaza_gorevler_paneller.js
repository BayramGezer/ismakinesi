/* ---------- Mağaza, görevler, paneller ---------- */
const MPRICE={tk:5000,fl:3500,ex2:65000,ex3:120000,lb:12000,wl:14000,hv:10000,ex:12000,tr:6000,dz:12000,gd:9000,dr:9000,ch:4000,pv:8000,rl:4000,pk:3000,mt:40000,sh:90000};
const MDESC={fl:'Dizel forklift, 3.5 t: palet, varil, boru, blok taşır ve istifler',tk:'110 hp 4x4 traktör + 3 gövdeli pulluk: tarla sürer',ex3:'120 t maden ekskavatörü, ~6 m³ kova: kamyon yükler, kovayla kendini kaldırır',ex2:'70 t sınıfı, ~3.5 m³ kova: 20 t ekskavatörün 1.5 katı',lb:'Çekici + rampalı alçak römork: makineleri taşır',wl:'Belden kırma ön yükleyici, 4.2 m³ kova',hv:'Ağaç keser, tomruklar (vinç 10 m)',ex:'20 t paletli ekskavatör',tr:'6x6 arazi damperi, ~12 m³',dz:'49 t paletli dozer, ripper',gd:'Yol ve şev tesviyesi',dr:'Arama sondajı + patlatma deliği',ch:'Patlatma deliklerini doldurur',pv:'Toprak yolu asfaltlar',rl:'Asfaltı ve dolguyu sıkıştırır',pk:'Hızlı ulaşım, tava',mt:'230 t yük, rijit şasi',sh:'540 t, 29 m³ kova'};
const PNL={cur:null};
function pnlOpen(id,html){PNL.cur=id;$('pnlB').innerHTML=html;$('pnl').classList.add('on')}
function pnlClose(){PNL.cur=null;$('pnl').classList.remove('on');cv.focus()}
function pnlShop(){let h='<h2>Mağaza</h2><p class="mut">Bakiye: <b>'+fmt$(ECO.money)+'</b> · altın fiyatı '+fmt$(ECO.price)+'/g</p><h3>Makineler</h3>';
  for(const k of MORD){const own=ACT[k];h+='<div class="row"><div><b>'+MNAME[k]+'</b><br><small>'+(MDESC[k]||'')+'</small></div>'+(own?'<span class="own">Sahada</span>':'<button data-buy="m:'+k+'"'+(ECO.money<MPRICE[k]?' disabled':'')+'>'+fmt$(MPRICE[k])+'</button>')+'</div>'}
  h+='<h3>Tesis</h3>';for(const p of PARTS){const own=PL.built[p.id]&&p.id!=='pump',lock=p.req&&!PL.built[p.req];h+='<div class="row"><div><b>'+p.name+'</b><br><small>'+p.d+(lock?' · önce: '+PARTS.find(q=>q.id===p.req).name:'')+'</small></div>'+(own?'<span class="own">Kuruldu</span>':'<button data-buy="p:'+p.id+'"'+(lock||ECO.money<p.p?' disabled':'')+'>'+fmt$(p.p)+'</button>')+'</div>'}
  h+='<p class="mut">Sarf: arama sondajı analizi 150 $, patlatma deliği şarjı 40 $, asfalt ~4.7 $/m², yakıt çalışırken.</p>';pnlOpen('shop',h)}
function buy(s){const[t,id]=s.split(':');
  if(t==='m'){if(ACT[id])return;if(!pay(MPRICE[id],MNAME[id]))return;activate(id);toast(MNAME[id]+' sahaya geldi');setMach(id)}
  else{const p=PARTS.find(q=>q.id===id);if(PL.built[id]&&id!=='pump')return;if(p.req&&!PL.built[p.req])return;if(id==='sluice'){let m=curM(),bi=0,bd=1e9;SLOTS.forEach((s,i)=>{const d=Math.hypot(s.x-m.x,s.z-m.z);if(d<bd){bd=d;bi=i}});PL.slot=bi}
    if(!pay(p.p,p.name))return;buildPart(id,true);toast(p.name+' kuruldu'+(id==='sluice'?' (nehir kıyısı, x '+Math.round(SLOTS[PL.slot].x)+')':''))}
  saveSoon();if(PNL.cur==='shop')pnlShop()}
const TASKS=[
  {t:'Nehirde tava çalkala',d:'Pikabı nehir kıyısına sür (kuzeyde, haritada mavi), suyun kenarında dur ve Tava (P). Nehrin kıvrımlarında altın daha bol.',ok:()=>ECO.pans>=3,r:100},
  {t:'İlk 2 gram altın',d:'Farklı noktalarda tava çalkala. Aynı nokta tükenir.',ok:()=>ECO.prod>=2,r:150},
  {t:'Altını sat',d:'"Altın sat" düğmesiyle altını paraya çevir.',ok:()=>ECO.sold>0,r:0},
  {t:'Yıkama tesisi kur',d:'Mağaza → Tesis → Yıkama tesisi. En yakın nehir noktasına kurulur.',ok:()=>PL.built.sluice,r:200},
  {t:'Çakıl yıka: 15 g altın',d:'Ekskavatörle nehir kıyısındaki çakılı kaz (1-3 m derin en zengin), tesisin bunkerine dök.',ok:()=>ECO.sluiceG>=15,r:500},
  {t:'Kamyon al',d:'Daha uzaktaki zengin çakılı taşımak ve cevher için 6x6 kamyon.',ok:()=>ACT.tr,r:300},
  {t:'Sondaj makinesi al, 3 arama sondajı',d:'Doğudaki gri kaya platoya git. T ile "Arama sondajı" seç, direği R ile dik, Space ile del. Her analiz 150 $.',ok:()=>ECO.assays>=3,r:1500},
  {t:'Cevheri bul (≥ 1 g/t)',d:'Sondaj sonuçlarına bak. Turuncu/kırmızı direkler zengin. Cevher platonun altında, 2-15 m derinde.',ok:()=>ECO.best>=1,r:2000},
  {t:'İlk patlatma',d:'Şarj aracı al. Cevherin üstüne patlatma delikleri del (T: Patlatma deliği), şarj aracıyla Space ile doldur, makineleri uzaklaştır, X ile patlat.',ok:()=>ECO.blasts>=1,r:1500},
  {t:'Cevher sat: 40 t',d:'Gevşeyen cevheri kamyona yükle, tesis sahasındaki bunkere dök (güneyde, ikinci taşıma yolu). Kırıcı kurulana kadar alıcı %45 öder.',ok:()=>ECO.oreT>=40,r:2500},
  {t:'Birincil kırıcıyı kur',d:'Mağaza → Tesis. Artık bunkere dökülen cevher işlenir.',ok:()=>PL.built.cr1,r:2000},
  {t:'Kırma ve topaklama hattı',d:'Konveyörler, ikincil kırıcı, aglomeratör ve saha konveyörü. Eksik kalan yerde stok yığını oluşur.',ok:()=>PL.built.cv3,r:4000},
  {t:'Liç sahası ve ADR',d:'Yığındaki altın çözülür, ADR külçeye çevirir.',ok:()=>PL.built.adr,r:5000},
  {t:'Orman: harvester ile 5 ağaç kes',d:'Mağazadan harvester al, batıdaki ormana git. Ağacın yanında dur, Space: keser ve tomruklar (+$60/ağaç).',ok:()=>(ECO.wood||0)>=5,r:1000},
  {t:'3 kütüğü kökünden sök',d:'Kalan kütüklere ekskavatör kovasıyla ya da dozer bıçağıyla yüklen. Kök topu yerinden çıkar.',ok:()=>(ECO.stumps||0)>=3,r:800},
  {t:'Yolu asfaltla: 150 m²',d:'Kamyonlar toprak yolda yavaş. Asfalt finişeri al, F/↓ ile tablayı indir ve yavaşça sür. Ardından silindirle sıkıştır.',ok:()=>ECO.paved>=150,r:3000},
  {t:'Bataklığı kurut',d:'Köyün batısında nehrin yanındaki bataklıktan nehre doğru ekskavatörle hendek kaz. Su akıp gidince bataklık kurur. Kamyon bataklıkta saplanırsa yaya in (Enter), H ile zincirle dozere bağla ve çek.',ok:()=>ECO.swamp>=1,r:1500},
  {t:'Liçten 100 g altın',d:'Cevheri sürekli besle.',ok:()=>ECO.padG>=100,r:8000},
  {t:'1 kg altın üret',d:'Toplam üretim 1 kg. Maden patronu oldun!',ok:()=>ECO.prod>=1000,r:25000}];
function taskTick(){if(!CAREER())return;for(let i=0;i<TASKS.length;i++){if(ECO.tasks[i])continue;if(TASKS[i].ok()){ECO.tasks[i]=1;earn(TASKS[i].r);toast('Görev tamam: '+TASKS[i].t+(TASKS[i].r?' · ödül '+fmt$(TASKS[i].r):''));saveSoon();if(PNL.cur==='tasks')pnlTasks()}break}}
function curTask(){for(let i=0;i<TASKS.length;i++)if(!ECO.tasks[i])return TASKS[i];return null}
function pnlTasks(){let h='<h2>Görevler</h2><p class="mut">Hikâye: kasabanın kuzeyindeki nehirde altın parlıyor. Tava ile başla, kazandıkça makine ve tesis al. Doğudaki kaya platonun altında asıl cevher var: sondajla bul, patlat, kır, liçle ve külçe dök.</p>';
  TASKS.forEach((t,i)=>{const d=ECO.tasks[i],c=!d&&curTask()===t;h+='<div class="task'+(d?' done':'')+(c?' cur':'')+'"><b>'+(d?'✓ ':c?'▶ ':'')+t.t+'</b>'+(t.r?' <small>ödül '+fmt$(t.r)+'</small>':'')+(c||!d?'<br><small>'+t.d+'</small>':'')+'</div>'});pnlOpen('tasks',h)}
function pnlHoles(){const ex=HOLES.filter(h=>h.t==='ex'),bl=HOLES.filter(h=>h.t==='bl');let h='<h2>Sondaj sonuçları</h2><p class="mut">'+bl.length+' patlatma deliği ('+bl.filter(q=>q.charged).length+' dolu) · '+ex.length+' arama sondajı. Renk: gri &lt;0.2 · yeşil &lt;0.6 · sarı &lt;1.5 · turuncu &lt;3 · kırmızı ≥3 g/t</p>';
  ex.forEach((q,i)=>{h+='<div class="row hole"><div><b>S-'+(i+1)+'</b> <small>x '+q.x.toFixed(0)+', z '+q.z.toFixed(0)+'</small><br>';
    if(q.res){h+='<div class="log">'+q.res.map((g,d)=>'<i title="'+(d*2)+'-'+(d*2+2)+' m: '+g+' g/t" style="background:'+GRC(g)+'"></i>').join('')+'</div><small>en yüksek '+q.max.toFixed(2)+' g/t · '+q.res.reduce((a,g,d)=>g>=1?a+'<br>'+(d*2)+'-'+(d*2+2)+' m: '+g+' g/t':a,'')+'</small>'}
    else h+=q.pend?'<small>analiz bekleniyor…</small>':'<button data-assay="'+HOLES.indexOf(q)+'">Analiz iste (150 $)</button>';h+='</div></div>'});
  if(!ex.length)h+='<p>Henüz arama sondajı yok. Sondaj makinesinde T ile "Arama sondajı" seç.</p>';pnlOpen('holes',h)}
function pnlPlant(){const B=PL.built,f=n=>B[n]?'✓':'—';let h='<h2>Tesis</h2>';
  h+='<div class="row"><div>Yıkama tesisi '+f('sluice')+'<br><small>bunkerde '+PL.sl.v.toFixed(1)+' m³ · üretilen '+fmtG(ECO.sluiceG)+'</small></div></div>';
  h+='<div class="row"><div>Bunker / kırıcı '+f('cr1')+'<br><small>'+(B.cr1?'bekleyen '+PL.feed.t.toFixed(1)+' t ('+(PL.feed.t>0?(PL.feed.g/PL.feed.t).toFixed(2):'0')+' g/t)':'cevher alım noktası: %45 değer')+' · toplam '+ECO.oreT.toFixed(0)+' t</small></div></div>';
  h+='<div class="row"><div>Hat: konveyör 1 '+f('cv1')+' · ikincil kırıcı '+f('cr2')+' · konveyör 2 '+f('cv2')+' · aglomeratör '+f('ag')+' · stacker '+f('cv3')+'<br><small>bantta '+PL.parcels.reduce((a,p)=>a+p.t,0).toFixed(1)+' t</small></div></div>';
  h+='<div class="row"><div>Liç sahası '+f('pad')+' · ADR '+f('adr')+'<br><small>yığın '+PL.pad.t.toFixed(0)+' t · yığında çözülecek '+fmtG(PL.pad.rem)+' · çözeltide '+fmtG(PL.pond)+' · liçten üretilen '+fmtG(ECO.padG)+'</small></div></div>';
  h+='<p class="mut">Toplam üretim '+fmtG(ECO.prod)+' · satılan '+fmtG(ECO.sold)+' · asfalt '+ECO.paved.toFixed(0)+' m² · patlatma '+ECO.blasts+'</p>';pnlOpen('plant',h)}
function sellGold(){if(ECO.gold<0.005){toast('Satacak altın yok');return}const v=ECO.gold*ECO.price;ECO.money+=v;ECO.sold+=ECO.gold;toast(fmtG(ECO.gold)+' altın satıldı: +'+fmt$(v));ECO.gold=0;saveSoon()}

