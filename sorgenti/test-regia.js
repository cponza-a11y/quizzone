// Cento noi: il conduttore gioca dalla regia insieme a un altro telefono
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),ws=require('ws'),aedes=require('aedes');
(async()=>{const b=aedes(),s=http.createServer();new ws.Server({server:s}).on('connection',c=>b.handle(ws.createWebSocketStream(c)));s.listen(8811);
http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync('dist/index.html'))}).listen(8810);
const br=await chromium.launch(),errs=[],pg=async()=>{const p=await(await br.newContext({viewport:{width:390,height:844}})).newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errs.push(e.message));return p};
const H=await pg();await H.goto('http://localhost:8810/?broker=ws://localhost:8811#centonoi');await H.fill('#pin','024');await H.click('.go');const link=await H.textContent('.link');
await H.fill('#hn','Cri');
const P=await pg();await P.goto(link);await P.fill('#n','Anna');await P.click('#solo');await H.waitForSelector('text=1 in gioco');
console.log('nome conservato:',await H.inputValue('#hn'));await H.click('[data-a=gioco]');await H.waitForSelector('text=2 in gioco');
await H.click('[data-a=round]');await H.click('[data-a=launch]');await H.click('[data-a=mia][data-i="1"]');await H.waitForSelector('text=1 su 2 hanno risposto');await H.screenshot({path:'r_q.png',fullPage:true});
await P.click('[data-c="1"]');await H.waitForSelector('.res');await H.screenshot({path:'r_rev.png',fullPage:true});
await H.click('[data-a=next]');await H.click('[data-a=launch]');await P.click('[data-c="0"]');await H.click('[data-a=mia][data-i="2"]');await P.waitForSelector('.res');
console.log(await H.locator('.rank li').allTextContents(),'errori:',errs);process.exit()})().catch(e=>{console.error(e);process.exit(1)});
