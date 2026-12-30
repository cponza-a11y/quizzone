/* cena con delitto: tavolo intero con telefoni veri simulati, scelta contesa, atti, voti e soluzione */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),ws=require('ws'),aedes=require('aedes');
(async()=>{
const b=aedes(),s=http.createServer();new ws.Server({server:s}).on('connection',c=>b.handle(ws.createWebSocketStream(c)));s.listen(8831);
http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync('dist/delitto.html'))}).listen(8830);
const br=await chromium.launch(),U='http://localhost:8830/?broker=ws://localhost:8831',errs=[],SH=process.env.SHOTS;
const pg=async()=>{const p=await(await br.newContext({viewport:{width:390,height:844}})).newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>errs.push(e.message));return p};
const ok=(n,x)=>{console.log(x?'ok':'ERRORE',n);if(!x)process.exitCode=1},shot=(p,n)=>SH&&p.screenshot({path:SH+'/'+n+'.png',fullPage:true});
const A=(p,a,i)=>p.click(`[data-a="${a}"]:not(:disabled)${i==null?'':`[data-i="${i}"]`}`);
const h=await pg();await h.goto(U);await shot(h,'home');
ok('un solo colpevole',await h.evaluate(()=>{for(let t=0;t<6000;t++){const n=4+t%13,c=[...Array(16).keys()].sort(()=>Math.random()-.5).slice(0,n),B=__build(t*7919,c);if(c.filter(i=>B.f(i).every((v,k)=>v==B.ans[k])).length!=1||!c.includes(B.kill)||c.some(i=>[0,1,2].some(k=>B.see(i,k)==i||!c.includes(B.see(i,k)))||B.gos(i)==i))return false}return true}));
for(let i=0;i<8;i++)await A(h,'meno');await A(h,'crea');const code=(await h.textContent('.cod')).trim();await h.waitForTimeout(1800);
const link=U+'#'+code,P=[];
for(let i=0;i<4;i++){const p=await pg();if(i==1){await p.goto(U);await p.fill('#cod',code.toLowerCase());await p.click('#f button')}else await p.goto(link);await p.waitForSelector('.gal');P.push(p)}
const pick=async(p,i,n)=>{await A(p,'pick',i);await p.fill('#no',n);await p.click('#nf button')};
await A(P[0],'pick',2);await A(P[1],'pick',2);await P[0].fill('#no','Pia');await P[1].fill('#no','Ugo');
await P[0].click('#nf button');await P[1].waitForSelector('text=Qualcuno ha appena preso');ok('personaggio conteso: lo tiene il primo',true);await shot(P[1],'scelta');
await pick(P[1],3,'Ugo');await pick(P[2],8,'<b>Lia');await pick(P[3],15,'Ivo');
await h.waitForSelector('text=4 su 6 hanno scelto');ok('non si parte senza chi organizza',await h.locator('[data-a=inizia]').isDisabled());
await A(h,'scelgo');await pick(h,1,'Cris');await A(h,'altro');await pick(h,4,'Nonna');await h.waitForSelector('text=6 su 6');await shot(h,'regia');
const late=await pg();await late.goto(link);await late.waitForSelector('.gal');ok('posti finiti',await late.locator('.pg:not(:disabled)').count()==0);
await A(P[3],'cambia');ok('cambio personaggio',await P[3].locator('.pg:not(:disabled)').count()==0);await A(P[3],'chiudi');
await P[2].reload();await P[2].waitForSelector('text=Madame Solange');await shot(P[2],'dentro');
ok('segreti chiusi prima dell\'inizio',!/Hai ucciso|Sei innocente/.test(await P[2].textContent('#app')));
await A(h,'inizia');await A(h,'inizia');for(const p of P)await p.waitForSelector('text=Il tuo segreto');
let killers=0;for(const p of P)killers+=await p.locator('text=Hai ucciso tu il conte').count();
await A(h,'mia');killers+=await h.locator('text=Hai ucciso tu il conte').count();await A(h,'chiudi');
await A(h,'passa',4);await A(h,'sonoio');killers+=await h.locator('text=Hai ucciso tu il conte').count();await A(h,'chiudi');ok('un colpevole a tavola: '+killers,killers==1);
await A(h,'vai',2);for(const p of P)await p.waitForSelector('h3:text-is("Atto primo")');ok('atto primo su tutti',true);await shot(P[0],'scheda');await shot(h,'atto');
await P[0].context().setOffline(true);await A(h,'vai',3);await P[1].waitForSelector('h3:text-is("Atto secondo")');await P[0].context().setOffline(false);await P[0].reload();await P[0].waitForSelector('h3:text-is("Atto secondo")');ok('rientra dopo la caduta',true);
await A(h,'vai',4);await A(h,'vai',5);
for(const [p,v] of [[P[0],3],[P[1],2],[P[2],3],[P[3],3]]){await p.waitForSelector('#vo');await p.selectOption('#vo',String(v))}
await h.waitForSelector('text=4 su 6 hanno votato');await h.selectOption('#vt1','3');await h.selectOption('#vt4','3');await h.waitForSelector('text=6 su 6');await shot(h,'voto');
await A(h,'svela');await A(h,'svela');for(const p of [...P,h])await p.waitForSelector('text=Il colpevole è');await shot(P[2],'fine');ok('voti sul finale',/Ambrogio \(Ugo\): 5/.test(await P[2].textContent('#app')));
await late.waitForSelector('text=già iniziata');
const d=await pg();await d.goto(U);await A(d,'demo');await shot(d,'esempio');await A(d,'scelgo');await shot(d,'es-scelta');await pick(d,0,'Cristian');await d.waitForSelector('text=14 su 14');await shot(d,'es-pieno');await A(d,'inizia');await A(d,'inizia');for(let i=2;i<6;i++)await A(d,'vai',i);await A(d,'mia');await d.selectOption('#vo','3');await A(d,'chiudi');await d.waitForSelector('text=14 su 14 hanno votato');await A(d,'svela');await A(d,'svela');await d.waitForSelector('text=Il colpevole è');ok('esempio da 14 completo',true);
ok('nessuno scorrimento laterale',await d.evaluate(()=>document.documentElement.scrollWidth<=390)&&await h.evaluate(()=>document.documentElement.scrollWidth<=390));
console.log('errori:',errs);process.exit()})().catch(e=>{console.error(e);process.exit(1)});
