// prova di Cento noi: due da soli, una coppia con due telefoni, una coppia con un telefono
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),ws=require('ws'),aedes=require('aedes');
(async()=>{const b=aedes(),s=http.createServer();new ws.Server({server:s}).on('connection',c=>b.handle(ws.createWebSocketStream(c)));s.listen(8811);
http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync('dist/index.html'))}).listen(8810);
const br=await chromium.launch(),errs=[],pg=async()=>{const p=await(await br.newContext({viewport:{width:390,height:844}})).newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errs.push(e.message));return p};
const H=await pg();await H.goto('http://localhost:8810/?broker=ws://localhost:8811');await H.screenshot({path:'c_home.png',fullPage:true});await H.click('[data-h=centonoi]');await H.fill('#pin','024');await H.click('.go');const link=await H.textContent('.link');
const P=[];const add=async(n,f)=>{const p=await pg();await p.goto(link);await p.waitForSelector('#n');await p.fill('#n',n);await f(p);await p.waitForSelector('text=/Se[i] dentro|Siete dentro/');P.push(p);return p};
const solo=p=>p.click('#solo');
await add('Anna',async p=>{await p.screenshot({path:'c_join.png',fullPage:true});await solo(p)});await add('Bea',solo);
await add('Carla',async p=>{if(await p.locator('[data-t]').count())errs.push('chi gioca da solo appare come coppia libera');await p.fill('#tn','Le Carle');await p.click('#join button.go:not(#solo)')});
await add('Dario',p=>p.click('[data-t]'));
await add('Elsa',async p=>{await p.fill('#tn','Duo');await p.fill('#mate','Fede');await p.click('#join button.go:not(#solo)')});
await H.waitForSelector('text=4 in gioco');await H.screenshot({path:'c_lobby.png',fullPage:true});await H.click('[data-a=round]');
// scelte per domanda: Anna, Bea, Le Carle, Duo. Attese: Anna 4, Bea 1, Le Carle 4, Duo 2 su 5 (alla quarta tutti diversi)
const C=[[1,1,1,2],[0,3,0,0],[2,0,2,2],[0,1,2,3],[1,2,1,0]],K=[0,1,2,4];
for(const[i,q]of C.entries()){await H.click('[data-a=launch]');for(const[j,k]of K.entries()){await P[k].click(`[data-c="${q[j]}"]`);if(!i&&j==1){await P[0].waitForSelector('text=2');await P[0].screenshot({path:'c_wait.png'});await H.waitForSelector('text=2 su 4 hanno risposto');await H.screenshot({path:'c_live.png',fullPage:true})}}
await H.waitForSelector('[data-a=next]');await P[3].waitForSelector('.res');if(!i){await P[4].waitForTimeout(1200);await P[0].screenshot({path:'c_rev.png',fullPage:true});await P[4].screenshot({path:'c_rev2.png',fullPage:true})}if(i==3)console.log('tutti diversi:',await P[0].textContent('h1'));if(i<4)await H.click('[data-a=next]')}
await H.click('[data-a=close]');await H.click('[data-a=close]');await P[0].waitForSelector('text=Chi la pensa');await P[0].screenshot({path:'c_final.png',fullPage:true});console.log(await P[0].textContent('h1'),await P[0].locator('.rank li').allTextContents(),await P[0].locator('.card').last().innerText(),'errori:',errs);process.exit()})().catch(e=>{console.error(e);process.exit(1)});
