const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
let pw;try{pw=require('playwright');}catch{pw=require(path.resolve(path.dirname(process.execPath),'../node_modules/playwright'));}
const colors=[['Rouge','rgb(213, 60, 80)'],['Bleu','rgb(39, 117, 213)'],['Vert','rgb(34, 133, 82)'],['Jaune','rgb(243, 206, 75)'],['Orange','rgb(235, 136, 53)'],['Violet','rgb(149, 86, 216)']];
const luminance=s=>s.match(/\d+/g).slice(0,3).map(n=>{n=+n/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4;}).reduce((sum,n,i)=>sum+n*[.2126,.7152,.0722][i],0);
const contrast=(a,b)=>{const x=luminance(a),y=luminance(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
(async()=>{
 const out=process.env.MASTERMIND_REPORT_DIR||'output/mastermind-couleurs-persistantes-2026-12-16';await fs.mkdir(out,{recursive:true});
 const browser=await pw.chromium.launch({headless:true,channel:'msedge'});const page=await browser.newPage({viewport:{width:1440,height:1000}});
 const report={date:new Date().toISOString(),url:process.env.MASTERMIND_BASE_URL||'http://127.0.0.1:8765/',browser:browser.version(),headless:true,tests:[]};await page.goto(report.url);
 const served=await page.request.get(page.url());assert.equal(served.status(),200);report.sha256=crypto.createHash('sha256').update(await served.body()).digest('hex');
 const reset=()=>page.locator('#new-game').click();const pos=()=>page.locator('#choices button').first();
 async function style(button){return button.evaluate(e=>({background:getComputedStyle(e).backgroundColor,text:getComputedStyle(e.lastElementChild).color,opacity:getComputedStyle(e).opacity,filter:getComputedStyle(e).filter}));}
 async function test(name,method,expected,fn){const t={name,conditions:'Playwright headless, souris/clavier selon méthode, écran et styles calculés',method,expected};try{t.observed=await fn()||'Conforme';t.status='réussi';}catch(e){t.status='échoué';t.observed=e.message;}report.tests.push(t);console.log(t.status+' | '+name);}
 for(const [name,bg]of colors)await test('Couleur persistante : '+name,'Comparer la touche au pion ; choisir la couleur ; sélectionner, survoler, focaliser puis désélectionner la position. Mesurer le contraste du nom.','Même fond nommé dans la touche, le pion et la position, y compris active ; texte au moins 4,5:1.',async()=>{
  await reset();const button=page.getByRole('button',{name:'Choisir '+name,exact:true});let s=await style(button);assert.equal(s.background,bg);assert.ok(contrast(s.text,s.background)>=4.5);
  await button.click();const samples=[];
  for(const action of [async()=>{},async()=>pos().click(),async()=>pos().hover(),async()=>pos().focus(),async()=>page.locator('#choices button').nth(1).click()]){
   await action();s=await style(pos());assert.equal(s.background,bg);assert.equal(s.filter,'none');assert.equal(s.opacity,'1');const ratio=contrast(s.text,s.background);assert.ok(ratio>=4.5,ratio.toFixed(2));samples.push(ratio);
   assert.equal(await pos().locator('.peg').evaluate(e=>getComputedStyle(e).backgroundColor),bg);
  }
  return name+' : fond exact conservé ; contraste '+Math.min(...samples).toFixed(2)+':1.';
 });
 await test('Choix au clavier et conservation après validation','Nouvelle partie, Tab jusqu’à rouge, Espace quatre fois puis Valider.','Quatre positions rouges ; la couleur reste après la proposition.',async()=>{await reset();for(let i=0;i<4;i++)await page.keyboard.press('Tab');for(let i=0;i<4;i++)await page.keyboard.press('Space');for(const b of await page.locator('#choices button').all())assert.equal((await style(b)).background,colors[0][1]);await page.locator('#submit').click();for(const b of await page.locator('#choices button').all())assert.equal((await style(b)).background,colors[0][1]);});
 for(const width of [375,320])await test('Couleurs sur petit écran '+width+' px','Régler la largeur puis saisir quatre couleurs différentes et capturer le rendu.','Fonds exacts conservés, absence de débordement horizontal.',async()=>{await page.setViewportSize({width,height:1000});await reset();for(const [name]of colors.slice(0,4))await page.getByRole('button',{name:'Choisir '+name,exact:true}).click();for(let i=0;i<4;i++)assert.equal((await style(page.locator('#choices button').nth(i))).background,colors[i][1]);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.screenshot({path:path.join(out,'couleurs-'+width+'.png'),fullPage:true});});
 await test('Fin de partie et remise à zéro','Valider dix propositions rouges reconnues fausses, vérifier les couleurs des commandes désactivées puis recommencer.','Les couleurs restent visibles à la fin ; nouvelle partie vide les positions.',async()=>{
  for(let n=0;n<3;n++){await reset();for(let i=0;i<4;i++)await page.getByRole('button',{name:'Choisir Rouge',exact:true}).click();await page.locator('#submit').click();if(await page.locator('#submit').isEnabled())break;}
  assert.ok(await page.locator('#submit').isEnabled());for(let i=1;i<10;i++)await page.locator('#submit').click();
  for(const b of await page.locator('#choices button').all()){const s=await style(b);assert.equal(s.background,colors[0][1]);assert.equal(s.opacity,'1');assert.ok(await b.isDisabled());}
  for(const [name,bg]of colors)assert.equal((await style(page.getByRole('button',{name:'Choisir '+name,exact:true}))).background,bg);
  await reset();for(const b of await page.locator('#choices button').all())assert.equal(await b.getAttribute('data-color'),'');
 });
 report.total=report.tests.length;report.passed=report.tests.filter(t=>t.status==='réussi').length;report.failed=report.total-report.passed;
 await fs.writeFile(process.env.MASTERMIND_COLORS_RESULT||'mastermind/api/couleurs-persistantes-2026-12-16.json',JSON.stringify(report,null,2));await browser.close();console.log(JSON.stringify({total:report.total,passed:report.passed,failed:report.failed}));if(report.failed)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
