/* due tavoli giocano insieme allo stesso gioco: iscritti, domande e punti non devono mescolarsi */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),ws=require('ws'),aedes=require('aedes');
(async()=>{
const b=aedes(),s=http.createServer();new ws.Server({server:s}).on('connection',c=>b.handle(ws.createWebSocketStream(c)));s.listen(8821);
http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync('dist/index.html'))}).listen(8820);
const br=await chromium.launch(),U='http://localhost:8820/?broker=ws://localhost:8821',errs=[];
const pg=async()=>{const p=await(await br.newContext({viewport:{width:390,height:844}})).newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errs.push(e.message));return p};
const ok=(n,x)=>{console.log(x?'ok':'ERRORE',n);if(!x)process.exitCode=1};
for(const g of['conduttore','centonoi']){
 const T=[];for(const names of[['Anna','Bea'],['Carla','Dario']]){const h=await pg();await h.goto(U+'#'+g);await h.fill('#pin','024');await h.click('.go');const link=await h.textContent('.link'),P=[];
  for(const n of names){const p=await pg();await p.goto(link);await p.fill('#n',n);await p.click('#solo');await p.waitForSelector('text=Sei dentro');P.push(p)}T.push({h,link,P})}
 ok(g+': QR diversi',T[0].link!==T[1].link);
 const [a,c]=T;ok(g+': iscritti separati',!/Carla|Dario/.test(await a.h.textContent('.rank'))&&!/Anna|Bea/.test(await c.h.textContent('.rank')));
 await a.h.click('[data-a=round]');await a.h.click('[data-a=launch]');await a.P[0].waitForSelector('[data-c]');
 await c.h.waitForTimeout(500);ok(g+': il tavolo 2 resta fermo',await c.P[0].locator('text=Sei dentro').count()===1);
 await c.h.click('[data-a=round]');await c.h.click('[data-a=launch]');
 for(const p of a.P)await p.click('[data-c="0"]');await a.h.waitForSelector('[data-a=next]');
 ok(g+': il tavolo 2 sta ancora rispondendo',await c.h.locator('[data-a=reveal]').count()===1);
 for(const p of c.P)await p.click('[data-c="1"]');await c.h.waitForSelector('[data-a=next]');
}
console.log('errori:',errs);process.exit()})().catch(e=>{console.error(e);process.exit(1)});
