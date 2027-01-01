// Cento noi con 30 giocatori (29 simulati, 1 telefono vero) e il conduttore che gioca: tutte e quattro le manche
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),ws=require('ws'),aedes=require('aedes'),mqtt=require('mqtt');
(async()=>{const b=aedes(),s=http.createServer();new ws.Server({server:s}).on('connection',c=>b.handle(ws.createWebSocketStream(c)));s.listen(8831);
http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync('dist/index.html'))}).listen(8830);
const br=await chromium.launch(),errs=[],pg=async()=>{const p=await(await br.newContext({viewport:{width:390,height:844}})).newPage();p.setDefaultTimeout(10000);p.on('pageerror',e=>errs.push(e.message));return p};
const ok=(n,x)=>{console.log(x?'ok':'ERRORE',n);if(!x)process.exitCode=1};
const H=await pg();await H.goto('http://localhost:8830/?broker=ws://localhost:8831#centonoi');await H.fill('#pin','024');await H.click('.go');
const link=await H.textContent('.link'),base='quizzone-capodanno/'+link.split('#c-')[1];
await H.fill('#hn','Regia');await H.click('[data-a=gioco]');
const bot=i=>{const c=mqtt.connect('ws://localhost:8831'),pid='bot'+i;let q='';c.on('connect',()=>{c.subscribe(base+'/state');c.publish(base+'/in/'+pid,JSON.stringify({id:'j'+i,k:'join',name:'Giocatore '+i,solo:1}))});
 c.on('message',(t,m)=>{if(!m.length)return;m=JSON.parse(m);if(m.p==='q'&&m.qid!==q){q=m.qid;c.publish(base+'/in/'+pid,JSON.stringify({id:q+i,k:'ans',qid:q,c:Math.floor(Math.random()*4),ms:900}))}})};
for(let i=1;i<30;i++)bot(i);
const P=await pg();await P.goto(link);await P.fill('#n','Anna');await P.click('#solo');await P.waitForSelector('text=Sei dentro');
await H.waitForSelector('text=31 in gioco');ok('30 iscritti più il conduttore',true);await H.screenshot({path:'m_lobby.png',fullPage:true});
bot(99);await H.waitForTimeout(600);ok('il trentunesimo non entra',await H.locator('text=31 in gioco').count()===1);
const viste=new Set();
for(let r=0;r<4;r++){await H.click(`[data-a=round][data-i="${r}"]`);
 for(let i=0;i<30;i++){await H.click('[data-a=launch]');await P.waitForSelector('[data-c]');viste.add(await P.textContent('h2'));
  if(!r&&i===1){await H.waitForSelector('text=29 su 31');await H.screenshot({path:'m_q.png',fullPage:true})}
  await P.click(`[data-c="${i%4}"]`);await H.click(`[data-a=mia][data-i="${i%4}"]`);await H.waitForSelector('[data-a=next]');
  await P.waitForSelector('.res');if(!r&&i===1){await P.waitForTimeout(1000);await P.screenshot({path:'m_rev.png',fullPage:true})}await H.click('[data-a=next]')}
 await P.waitForSelector(`text=su ${30*(r+1)}`);if(!r){await H.screenshot({path:'m_fine.png',fullPage:true});await H.reload();await H.waitForSelector('text=Manche finita');ok('ricaricando la regia non si perde nulla',await H.locator('text=31 in gioco').count()===1)}
 console.log('manche',r+1,await P.textContent('h1'))}
ok('120 domande diverse',viste.size===120);ok('gioco finito',await H.locator('text=Gioco finito').count()===1);
ok('nessun errore '+errs,!errs.length);process.exit()})().catch(e=>{console.error(e);process.exit(1)});
