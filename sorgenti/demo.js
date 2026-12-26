const fs=require('fs');for(const cento of[false,true]){let s=fs.readFileSync('src.html','utf8');if(cento)s=s.replace('const CENTO=false','const CENTO=true');
const css=s.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/#app\{/,'.app{').replace(/body\.host #app\{[^}]*\}/,'').replace(/@media\(min-width:820px\)\{\.grid\{[^}]*\}\}/,'').replace('100dvh','100%').replace('body{margin:0;','body{color-scheme:light;margin:0;');
let js=s.match(/<script>\n\{\n([\s\S]*)\n\}\n<\/script>/)[1];
const qr=fs.readFileSync('node_modules/qrcode-generator/qrcode.js','utf8');
const out=`<title>${cento?'Demo di Cento noi':'Demo del Quizzone'}</title>
<meta name="claude:search" content="${cento?'Demo giocabile di Cento noi: un sondaggio anonimo, poi si indovina la risposta più votata dal tavolo, da soli o in coppia. A sinistra la regia, a destra il telefono di un giocatore. Quattro iscritti finti rispondono da soli.':'Demo giocabile di un quiz a coppie per Capodanno: a sinistra la regia del conduttore con risposte giuste e classifica, a destra il telefono di un giocatore. Quattro coppie finte rispondono da sole. Grafica rossa e gialla da game show.'}">
<meta name="claude:viewport-fit-sides" content="cover">
<link href="https://fonts.googleapis.com/css2?family=Bowlby+One&family=Rubik:wght@400;500;700&display=swap" rel="stylesheet">
<style>${css}
.wrap{max-width:1000px;margin:auto}.intro{margin-bottom:16px}
.tabs{display:none;gap:8px;margin-bottom:14px;position:sticky;top:env(safe-area-inset-top,0px);z-index:2;background:var(--red);padding-block:8px}.tabs button{flex:1;background:var(--dark)}.tabs [aria-pressed=true]{background:var(--yel);color:var(--ink)}
.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:start}.pane{background:var(--red);border:6px solid var(--ink);border-radius:26px;padding:18px}
.who{font-weight:700;margin-bottom:8px}
@media(max-width:699px){.tabs{display:flex}.two{display:block}.two[data-v=h] #P,.two[data-v=p] #H,.who{display:none}.pane{border:0;padding:0}}
</style>
<div class="wrap"><p class="intro">${cento?'<strong>Demo:</strong> iscriviti, da solo o in coppia, poi dalla regia inizia il gioco e lancia la domanda. Gli altri quattro iscritti sono finti e rispondono da soli. Il QR qui non funziona.':'<strong>Demo:</strong> iscriviti come giocatore, poi dalla regia scegli una manche e lancia la domanda. Le altre quattro coppie sono finte e rispondono da sole. Il QR qui non funziona.'}</p>
<div class="tabs"><button id="th" aria-pressed="true">Regia (tu)</button><button id="tp" aria-pressed="false">Giocatore</button></div>
<div class="two" id="two" data-v="h"><div><p class="who">La tua regia</p><div class="pane" id="H"><div id="off" hidden></div><div id="app" class="app"></div></div></div><div><p class="who">Il telefono di un giocatore</p><div class="pane" id="P"><div id="off" hidden></div><div id="app" class="app"></div></div></div></div></div>
<script>${qr}</script>
<script>{
const kept={},cl=new Set();
const pub=(t,b,o)=>{if(o?.retain){if(b)kept[t]=b;else delete kept[t]}if(b)for(const c of cl)if(c.s.some(x=>x===t||(x.endsWith('/+')&&t.startsWith(x.slice(0,-1)))))setTimeout(()=>c.h.message?.(t,b),15)};
const bus={connect(){const c={h:{},s:[],connected:false,on(e,f){c.h[e]=f},subscribe(a,o,cb){c.s=a;cb?.();for(const t of a)if(kept[t])setTimeout(()=>c.h.message(t,kept[t]),15)},publish:pub,reconnect(){}};cl.add(c);setTimeout(()=>{c.connected=true;c.h.connect?.()},30);return c}};
function boot(root,hash,seed){const m={...seed},real=window.document;
const document={hidden:false,querySelector:q=>root.querySelector(q),addEventListener(){},createElement:t=>real.createElement(t),get activeElement(){return real.activeElement},body:{classList:{add(){}},append:x=>real.body.append(x)}};
const localStorage={getItem:k=>m[k]??null,setItem:(k,v)=>{m[k]=v},removeItem:k=>{delete m[k]}};
const location={hash,search:'',hostname:'demo',origin:'https://cponza-a11y.github.io',pathname:'/quizzone/',reload(){window.location.reload()}};
const mqtt=bus,addEventListener=()=>{},scrollTo=()=>{};
${js}
}
const el=i=>document.getElementById(i),show=v=>{el('two').dataset.v=v;el('th').setAttribute('aria-pressed',v==='h');el('tp').setAttribute('aria-pressed',v==='p')};
el('th').onclick=()=>show('h');el('tp').onclick=()=>show('p');
boot(el('H'),'#conduttore',{qz_pin:'"5150"'});
const wait=setInterval(()=>{const k=Object.keys(kept)[0];if(!k)return;clearInterval(wait);const base=k.replace('/state',''),R=n=>Math.floor(Math.random()*n);let id=0,seen='';
[['I Panettoni','Giulia','Marco'],['Cotechino Power','Sara','Paolo'],['Le Lenticchie','Elena','Chiara'],['Zampone Express','Marta','Luca']].forEach(([tn,name,mate],i)=>{const say=m=>pub(base+'/in/bot'+i,JSON.stringify({id:'b'+(++id),...m}));say(${cento}&&i%2?{k:'join',name,solo:1}:{k:'join',name,mate,tn});for(let j=0;j<2;j++)say({k:'sv',a:Array.from({length:30},()=>Math.min(R(4),R(4)))})});
const w=bus.connect();w.on('connect',()=>w.subscribe([base+'/state']));w.on('message',(t,b)=>{const S=JSON.parse(b);if(S.p==='q'&&S.qid!==seen){seen=S.qid;const f=S.mult!==null?3000:0;if(S.teams.some(t=>t.m.some(x=>!x.p.startsWith('bot')&&x.p)))show('p');for(let i=0;i<4;i++){const ms=2500+R(7000);setTimeout(()=>pub(base+'/in/bot'+i,JSON.stringify({id:'b'+(++id),k:'ans',qid:S.qid,c:R(S.o.length),ms})),f+ms)}}});
boot(el('P'),'#s-'+base.split('/').pop(),{});},50);
}</script>`;
fs.writeFileSync(cento?'demo-centonoi.html':'demo.html',out)}
