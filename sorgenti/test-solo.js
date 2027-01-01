/* modalità da solo contro il PC: equilibrio del delitto e una partita intera per gioco */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs');
(async()=>{
http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync('dist/'+(q.url.includes('torre')?'torre':'delitto')+'.html'))}).listen(8850);
const br=await chromium.launch(),errs=[],SH=process.env.SHOTS,ok=(n,x)=>{console.log(x?'ok':'ERRORE',n);if(!x)process.exitCode=1};
const p=await(await br.newContext({viewport:{width:390,height:844}})).newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errs.push(e.message));
const shot=n=>SH&&p.screenshot({path:SH+'/'+n+'.png',fullPage:true}),A=(a,i)=>p.click(`[data-a="${a}"]:not(:disabled)${i==null?'':`[data-i="${i}"]`}`),wide=async n=>ok('larghezza '+n,await p.evaluate(()=>document.documentElement.scrollWidth<=390));
await p.goto('http://localhost:8850/delitto.html');await shot('d0');await A('zsolo');
console.log(JSON.stringify(await p.evaluate(()=>{const S=__solo,o=[];for(let lv=0;lv<3;lv++){let pc=0,tu=0,bad=0,T=1500;for(let t=0;t<T;t++){const z=S.znew(lv,t%16),b=S.zb(z);if(b.kill==z.me||!b.lies.some(x=>x)||b.pc.some(i=>[0,1,2].some(k=>b.see(i,k)==i||b.see(i,k)==z.me)))bad++;
 if(b.pc.filter(i=>b.f(i).every((v,k)=>v==b.ans[k])).length!=1)bad++;pc+=S.rival(z).to==b.kill;
 const log=[];for(let k=0;k<3;k++)[...b.pc].sort(()=>Math.random()-.5).slice(0,S.LIV[lv][2]).forEach(i=>log.push({i,k,s:1}));tu+=S.guess(b,S.know(b,log,3,1),Math.random)==b.kill}
 o.push({livello:S.LIV[lv][0],pc:pc/T,giocatoreAttento:tu/T,bad})}return o})));
await shot('d1');await A('zme',5);await shot('d2');await A('zav');
for(let a=0;a<3;a++){for(let q=0;q<5;q++){const id=await p.locator('.sq').nth(q).getAttribute('data-i');await A('zp',id);await A('zask',a*2+(q<4?1:0));if(a==1&&q==4){await shot('d4');await wide('interrogatorio')}await A('zback')}
 if(a==1){await shot('d3');await p.reload();await p.waitForSelector('text=Riprendi la tua partita');await A('zrip');await p.waitForSelector('text=Atto 2 di 3');ok('delitto ripreso',true)}await wide('atto '+(a+1));await A('zav')}
const k=await p.evaluate(()=>__solo.zb(__solo.Z()).kill);await A('zacc',k);await A('zacc',k);await p.waitForSelector('text=/Hai vinto tu|Pari/');await shot('d5');ok('delitto da solo completo',true);await A('znuova');await A('zesci');
await p.goto('http://localhost:8850/torre.html');await A('zsolo');await shot('t0');await A('zme',4);
for(let r=0;r<6;r++){await p.waitForSelector(`text=Stanza ${r+1} di 6`);await shot('t'+(r+1));await wide('stanza '+(r+1));
 if(r==1){await A('aiuto',0);await A('aiuto',0);await p.waitForSelector('text=Aiuto 1.');await A('pausa');ok('pausa copre indizi',await p.locator('.cr').count()==0);await p.reload();await A('zrip');await p.waitForSelector('text=Il tempo è fermo');await A('pausa')}
 const t=await p.evaluate(r=>{const g=__rooms(__R().st.seed,__R().st.cast);return[g[0].w,g[1].ans,g[2].D.join(''),g[3].S,[g[4].key,g[4].lie],g[5].sol][r]},r);
 if(r==3){const s=await p.$$eval('.cr>div',d=>{const o=[0,0,0];d.forEach(x=>{const t=x.textContent,m=/pugno/.test(t)?0:/bicchiere/.test(t)?1:2,v=+t.match(/Mostra (\d)/)[1];o[m]+=/Scuote/.test(t)?-v:v});return o});ok('gesti = pesi',s.join()==t.join())}
 if(r==2){let w='inizio';for(;;){const b=p.locator('.pz button').filter({has:p.locator(`b:text-is("${w}")`)});const n=await b.count();if(!n)break;let hit=0;for(let i=0;i<n;i++){const x=await b.nth(i).locator('b').allTextContents();if(x[0]==w){w=x[1];await b.nth(i).click();hit=1;break}}if(!hit||w=='fine')break}ok('schegge ricomposte',await p.locator('.pz button').count()==0);await shot('t3b')}
 if(r==1)for(const i of t)await A('leva',i);else if(r==3)for(let i=0;i<3;i++)await p.fill('#a'+i,String(t[i]));else if(r==4){await A('cass',t[0]);await p.selectOption('#li',String(t[1]))}else await p.fill('#a0',String(t));
 await p.click('#af .go')}
await p.waitForSelector('text=Hai battuto il PC');await shot('t7');ok('torre da solo completa',true);
await A('znuova');await A('zme',0);await p.evaluate(()=>{__R().st.rem=1});await p.waitForSelector('text=Il PC è uscito');await p.waitForSelector('text=È scoccata la mezzanotte');await A('resa');await A('resa');await p.waitForSelector('text=Ha vinto il PC');ok('resa',true);await A('esci');await p.waitForSelector('text=Prepara la fuga');
console.log('errori:',errs);process.exit(errs.length?1:process.exitCode||0)})().catch(e=>{console.error(e);process.exit(1)});
