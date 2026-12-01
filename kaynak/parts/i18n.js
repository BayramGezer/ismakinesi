// Dil katmanı: arayüz metinlerini (parts/i18n.json) çeviri tablosuna bağlar.
// JS'teki metin sabitleri L(n) çağrısına dönüşür; HTML'deki sabit metinler açılışta çevrilir.
// Kullanım: node i18n.js index.html i18n.json [aday.json]  (aday.json: çevrilmemiş aday metinler yazılır)
const fs=require('fs'),path=require('path');
const T=process.env.ACORN_DIR||'/home/claude/tools/node_modules/';
const acorn=require(T+'acorn'),walk=require(T+'acorn-walk');
const [,,P,D,CAND]=process.argv;let h=fs.readFileSync(P,'utf8');const dict=JSON.parse(fs.readFileSync(D,'utf8'));
const keys=Object.keys(dict),IDX=new Map(keys.map((k,i)=>[k,i]));
// en büyük satır içi betik = oyun
const re=/<script>([\s\S]*?)<\/script>/g;let m,best=null;while((m=re.exec(h)))if(!best||m[1].length>best[1].length)best=[m.index+8,m[1]];
const [off,js]=best;const ast=acorn.parse(js,{ecmaVersion:2022,sourceType:'script'});
const reps=[],cand=new Set(),used=new Set();
const UI=s=>/[ÇĞİÖŞÜçğıöşü]/.test(s)||(/[A-Za-z]{3,} [A-Za-z]{2,}/.test(s)&&!/[{};=]/.test(s));
walk.ancestor(ast,{Literal(n,anc){if(typeof n.value!=='string')return;const p=anc[anc.length-2];
  if(p&&p.type==='Property'&&p.key===n)return;if(p&&p.type==='BinaryExpression'&&/^[=!]==?$/.test(p.operator))return;
  if(p&&p.type==='SwitchCase')return;if(p&&p.type==='MemberExpression'&&p.property===n)return;
  const i=IDX.get(n.value);if(i===undefined){if(UI(n.value))cand.add(n.value);return}reps.push([n.start,n.end,'__L18('+i+')']);used.add(i)}});
let out=js;reps.sort((a,b)=>b[0]-a[0]);for(const[a,b,r]of reps)out=out.slice(0,a)+r+out.slice(b);
const LTR=keys,LTX={en:[],de:[],es:[]};keys.forEach(k=>{const v=dict[k];LTX.en.push(v[0]||'');LTX.de.push(v[1]||'');LTX.es.push(v[2]||'')});
const head=`var LANG=(function(){try{var l=localStorage.getItem('ism_lang');if(l&&/^(tr|en|de|es)$/.test(l))return l}catch(e){}var n=navigator.languages||[navigator.language||'en'];for(var i=0;i<n.length;i++){var c=String(n[i]).slice(0,2).toLowerCase();if(/^(tr|en|de|es)$/.test(c))return c}return 'en'})();
var LTR=${JSON.stringify(LTR)},LTX=${JSON.stringify(LTX)};
function __L18(i){var t=LTX[LANG];return (t&&t[i])||LTR[i]}
function __L18s(s){var i=LTR.indexOf(s);return i<0?s:__L18(i)}
document.documentElement.lang=LANG;
(function(){if(LANG==='tr')return;var M=new Map();LTR.forEach(function(s,i){M.set(s.replace(/\\s+/g,' ').trim(),i)});var X=LTX[LANG];
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){var t=n.nodeValue,k=t.replace(/\\s+/g,' ').trim();if(!k)continue;var i=M.get(k);if(i!==undefined&&X[i])n.nodeValue=t.match(/^\\s*/)[0]+X[i]+t.match(/\\s*$/)[0]}
 document.querySelectorAll('[title],[placeholder],[aria-label]').forEach(function(e){['title','placeholder','aria-label'].forEach(function(a){var v=e.getAttribute(a);if(v){var i=M.get(v.trim());if(i!==undefined&&X[i])e.setAttribute(a,X[i])}})});
 var i=M.get(document.title.trim());if(i!==undefined&&X[i])document.title=X[i]})();
`;
h=h.slice(0,off)+head+out+h.slice(off+js.length);fs.writeFileSync(P,h);
if(CAND)fs.writeFileSync(CAND,JSON.stringify([...cand].sort(),null,0));
console.log('i18n:',keys.length,'metin,',reps.length,'yer değişti,',cand.size,'çevrilmemiş aday');
