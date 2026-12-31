/* escape room: enigmi sempre risolvibili e partita intera con telefoni simulati */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),ws=require('ws'),aedes=require('aedes');
(async()=>{
const b=aedes(),s=http.createServer();new ws.Server({server:s}).on('connection',c=>b.handle(ws.createWebSocketStream(c)));s.listen(8841);
http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync('dist/torre.html'))}).listen(8840);
const br=await chromium.launch(),U='http://localhost:8840/?broker=ws://localhost:8841',errs=[],SH=process.env.SHOTS;
const pg=async()=>{const p=await(await br.newContext({viewport:{width:390,height:844}})).newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>errs.push(e.message));return p};
const ok=(n,x)=>{console.log(x?'ok':'ERRORE',n);if(!x)process.exitCode=1},shot=(p,n)=>SH&&p.screenshot({path:SH+'/'+n+'.png',fullPage:true});
const A=(p,a,i)=>p.click(`[data-a="${a}"]:not(:disabled)${i==null?'':`[data-i="${i}"]`}`);
const h=await pg();await h.goto(U);await shot(h,'home');
const res=await h.evaluate(()=>{const bad=[],inv=__PERM.map(p=>{const o=[];p.forEach((x,i)=>o[x]=i);return o});let ex=[];
 for(let t=0;t<2600;t++){const n=4+t%13,c=[...Array(16).keys()].sort(()=>Math.random()-.5).slice(0,n).sort((a,b)=>a-b),g=__rooms(t*7919+13,c),e=x=>bad.push(n+' '+x);
  g.forEach((o,k)=>{if(o.hand.length!=n||o.hand.some(x=>!x.length||x.join('').includes('undefined')||x.join('').includes('NaN')))e('mano '+k);if(o.h.join().includes('undefined'))e('aiuto '+k)});
  if(!g[0].ok(g[0].w.toLowerCase()))e('parola');if(g[0].times.some((x,i)=>i&&x<=g[0].times[i-1]))e('ore');
  const s=inv.filter(p=>g[1].tests.every(f=>f(p)));if(s.length!=1||s[0].join()!=g[1].me.join()||!g[1].ok(g[1].ans))e('leve '+s.length);
  if(!g[2].ok(g[2].D.join('')))e('cifre');
  if(g[3].S.some(x=>x<=0)||!g[3].ok(g[3].S.map(String)))e('pesi '+g[3].S);
  const d=[...Array(16).keys()].filter(d=>g[4].tests.filter(f=>!f(d)).length==1);if(d.length!=1||d[0]!=g[4].key||g[4].tests[g[4].lie](d[0]))e('automi');
  if(g[5].st.length!=n||g[5].st.some(x=>x[1]<1||x[1]>400)||!g[5].ok(g[5].sol))e('catena');
  if(t==11||t==2)ex.push(g.map(o=>[o.t,o.sol,o.h,o.hand.map(x=>x.join('').replace(/<svg.*?<\/svg>/g,'[disegno]').replace(/<[^>]+>/g,' '))]))}
 return{bad,ex}});
ok('2600 partite generate, 4-16 giocatori, una sola soluzione: '+res.bad.length+' problemi '+res.bad.slice(0,8).join('; '),!res.bad.length);
if(SH)fs.writeFileSync(SH+'/esempi.json',JSON.stringify(res.ex,null,1));
for(let i=0;i<9;i++)await A(h,'meno');await A(h,'crea');const code=(await h.textContent('.cod')).trim();await h.waitForTimeout(1800);
const link=U+'#'+code,P=[];for(let i=0;i<4;i++){const p=await pg();await p.goto(link);await p.waitForSelector('.gal');P.push(p)}
const pick=async(p,i,n)=>{await A(p,'pick',i);await p.fill('#no',n);await p.click('#nf button')};
await shot(P[0],'scelta');await pick(P[0],3,'Pia');await pick(P[1],4,'Ugo');await pick(P[2],14,'<b>Lia');await pick(P[3],15,'Ivo');
await h.waitForSelector('text=4 su 6 hanno scelto');await A(h,'scelgo');await pick(h,1,'Cris');await A(h,'altro');await pick(h,2,'Nonna');await h.waitForSelector('text=6 su 6');await shot(h,'regia');
await A(h,'inizia');await A(h,'inizia');for(const p of P)await p.waitForSelector('text=La storia');await shot(h,'storia');await A(h,'via');
for(const p of P)await p.waitForSelector('text=Stanza 1 di 6');
const sol=await h.evaluate(()=>{const g=__rooms(__R().st.seed,__R().st.cast);return{w:g[0].w,lv:g[1].ans,D:g[2].D.join(''),S:g[3].S,k:g[4].key,l:g[4].lie,f:g[5].sol}});
await shot(P[0],'s1');await P[0].fill('#a0','sbagliata');await P[0].click('#af .go');await P[0].waitForSelector('text=la porta non si muove');await h.waitForFunction(()=>__R().er[3]?.c==1);ok('errore visto da tutti',true);
await A(P[1],'aiuto',0);await A(P[1],'aiuto',0);await P[2].waitForSelector('text=Aiuto 1.');ok('aiuto visto da tutti',true);
const tm=await h.textContent('#tm');ok('tempo con penalità: '+tm,/^57:/.test(tm));
await P[3].fill('#a0','sto scrivendo');await P[0].fill('#a0',sol.w.toLowerCase());await P[0].click('#af .go');for(const p of [...P,h])await p.waitForSelector('text=Stanza 2 di 6');ok('porta 1 aperta su tutti, anche chi scriveva',true);
await shot(P[1],'s2');for(const i of sol.lv)await A(P[1],'leva',i);await shot(P[1],'s2b');await P[1].click('#af .go');for(const p of [...P,h])await p.waitForSelector('text=Stanza 3 di 6');
for(let i=0;i<4;i++)SH&&await P[i].locator('.strip').screenshot({path:SH+'/strip'+i+'.png'});await shot(P[2],'s3');
await A(h,'passa',2).catch(async()=>{await h.click('#rg summary');await A(h,'passa',2)});await A(h,'sonoio');await h.waitForSelector('text=Solo per Nonna');await A(h,'chiudi');ok('indizio per chi non ha il telefono',true);
await P[0].context().setOffline(true);await P[2].fill('#a0',sol.D);await P[2].click('#af .go');await P[1].waitForSelector('text=Stanza 4 di 6');await P[0].context().setOffline(false);await P[0].reload();await P[0].waitForSelector('text=Stanza 4 di 6');ok('rientra dopo la caduta',true);
await h.waitForSelector('text=Stanza 4 di 6');if(!await h.locator('[data-a=pausa]').isVisible())await h.click('#rg summary');await A(h,'pausa');await P[1].waitForSelector('text=Il tempo è fermo');ok('pausa copre gli indizi',await P[1].locator('.clue').count()==0);await A(h,'pausa');await P[1].waitForSelector('.clue');
await shot(P[1],'s4');for(let i=0;i<3;i++)await P[1].fill('#a'+i,String(sol.S[i]));await P[1].click('#af .go');for(const p of P)await p.waitForSelector('text=Stanza 5 di 6');
await A(P[3],'cass',sol.k);await P[3].selectOption('#li',String(sol.l));await shot(P[3],'s5');await P[3].click('#af .go');for(const p of P)await p.waitForSelector('text=Stanza 6 di 6');
await shot(P[2],'s6');await P[2].fill('#a0',sol.f);await P[2].click('#af .go');for(const p of [...P,h])await p.waitForSelector('text=La campana suona');await shot(h,'fine');ok('uscita su tutti i telefoni',true);
const d=await pg();await d.goto(U);await A(d,'demo');await A(d,'scelgo');await pick(d,4,'Cristian');await A(d,'inizia');await A(d,'inizia');await A(d,'via');
for(let r=0;r<6;r++){await d.waitForSelector(`text=Stanza ${r+1} di 6`);if(r==2)await shot(d,'e3');ok('niente scorrimento laterale '+(r+1),await d.evaluate(()=>document.documentElement.scrollWidth<=390));for(const l of [0,1,2]){await A(d,'aiuto',l);await A(d,'aiuto',l)}
 if(r==1){await d.evaluate(()=>{__R().st.rem=1});await d.waitForSelector('text=È scoccata la mezzanotte');await shot(d,'tardi');await A(d,'piu10')}
 const t=await d.evaluate(r=>{const g=__rooms(__R().st.seed,__R().st.cast);return[g[0].w,g[1].ans,g[2].D.join(''),g[3].S,[g[4].key,g[4].lie],g[5].sol][r]},r);
 if(r==1)for(const i of t)await A(d,'leva',i);else if(r==3)for(let i=0;i<3;i++)await d.fill('#a'+i,String(t[i]));else if(r==4){await A(d,'cass',t[0]);await d.selectOption('#li',String(t[1]))}else await d.fill('#a0',String(t));await d.click('#af .go')}
await d.waitForSelector('text=La campana suona');ok('esempio da 15 completo',true);
const c=await pg();await c.goto(U);await A(c,'cond',1);await A(c,'crea');for(let i=0;i<6;i++){await A(c,'altro');await pick(c,i,'G'+i)}await A(c,'inizia');await A(c,'inizia');await A(c,'via');await c.waitForSelector('text=Solo per chi conduce');await shot(c,'conduce');await c.click('#rg summary');await A(c,'apri');await c.waitForSelector('text=Stanza 2 di 6');await c.click('#rg summary');await A(c,'resa');await A(c,'resa');await c.waitForSelector('text=ricomincia');ok('conduttore e resa',true);
console.log('errori:',errs);process.exit(errs.length?1:process.exitCode||0)})().catch(e=>{console.error(e);process.exit(1)});
