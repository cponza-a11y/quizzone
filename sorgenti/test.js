const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),ws=require('ws'),aedes=require('aedes');
(async()=>{
const b=aedes(),b2=aedes();for(const[x,p]of[[b,8801],[b2,8802]]){const s=http.createServer();new ws.Server({server:s}).on('connection',c=>x.handle(ws.createWebSocketStream(c)));s.listen(p)}
http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync('dist/index.html'))}).listen(8800);
const br=await chromium.launch(),U='http://localhost:8800/?broker=ws://localhost:8801,ws://localhost:8802',errs=[];
const pg=async(w,h)=>{const c=await br.newContext({viewport:{width:w,height:h}});const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errs.push(e.message));return p};
const H=await pg(390,844);await H.goto(U+'#conduttore');await H.fill('#pin','1');await H.click('.go');console.log('pin errato:',await H.textContent('#e'));
await H.fill('#pin','5150');await H.click('.go');const link=await H.textContent('.link');
const names=[['Anna','Luca'],['Bea','Marco'],['Carla','Ivo'],['Dora','Elsa'],['Fede','Gio']],P=[];
for(const[i,[a,m]]of names.entries()){const p=await pg(390,844);await p.goto(link);await p.fill('#n',a);await p.fill('#tn',i?'Coppia '+a:'I <b>Panettoni</b>');if(i)await p.fill('#mate',m);
 if(!i)await p.screenshot({path:'s_join.png'});await p.click('#join .go');await p.waitForSelector('text=Siete dentro');P.push(p)}
const luca=await pg(360,740);await luca.goto(link);await luca.fill('#n','Luca');await luca.click('[data-t]');await luca.waitForSelector('text=Siete dentro');
for(const p of[...P,luca]){await p.click('#sv');for(let i=0;i<15;i++)await p.click(`[data-s="${i%2}"]`);await p.waitForSelector('text=Siete dentro')}
await H.waitForSelector('text=6 risposte');await H.screenshot({path:'s_lobby.png',fullPage:true});
for(let r=0;r<3;r++){await H.click(`[data-a=round][data-i="${r}"]`);
 const n=[30,6,10][r];for(let i=0;i<n;i++){if(r==2&&i==9){await H.click('[data-a=last]');await P[0].waitForSelector('text=Ultima domanda')}await H.click('[data-a=launch]');
  if(r==0&&i==0){await P[0].waitForSelector('[data-c]');await P[0].screenshot({path:'s_q.png'});await P[0].click('[data-c="3"]');await luca.waitForSelector('text=compagno ha già');await H.waitForSelector('text=giusta,');await H.reload();await H.waitForSelector('text=Risposte in diretta');await H.screenshot({path:'s_live.png',fullPage:true});}
  if(r==2&&i==0){await P[1].waitForSelector('.reel');await P[1].waitForTimeout(2200);await P[1].screenshot({path:'s_flip.png'})}
  if(r==0&&i==5){for(const c of Object.values(b.clients))c.close();b.closed=true}
  for(const[k,p]of P.entries()){if(r==0&&i==0&&k==0)continue;if(r==2&&i==9&&k==4)continue;await p.click(`[data-c="${r==2?k%2:(i+k)%4}"]`)}
  if(r==2&&i==9)await H.click('[data-a=reveal]');
  await H.waitForSelector('[data-a=next]');if(r==1&&i==0){await P[0].waitForSelector('text=voti');await P[0].screenshot({path:'s_rev.png',fullPage:true})}
  if(r==2&&i==9)console.log('prima/dopo finale:',await H.locator('.ans').allTextContents());
  if(r==1&&i==n-1){await H.click('[data-a=close]');await H.click('text=Sicuro? Tocca');await H.waitForSelector('text=(giocata)')}else await H.click('[data-a=next]')}}
await P[0].waitForSelector('.rank');await P[0].waitForTimeout(500);await P[0].screenshot({path:'s_final.png'});console.log(await P[0].textContent('h1'),'|',await H.locator('.rank li').allTextContents());
for(const p of[H,...P,luca])if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))console.log('overflow');
await H.click('[data-a=end]');await H.click('[data-a=end]');await P[0].waitForSelector('text=Partita chiusa');
console.log('errori:',errs);process.exit()})().catch(e=>{console.error(e);process.exit(1)});
