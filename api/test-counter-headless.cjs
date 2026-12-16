const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
let modulePath;try{modulePath=require.resolve('playwright');}catch{modulePath=path.resolve(path.dirname(process.execPath),'../node_modules/playwright');}
const {chromium}=require(modulePath);
const out=path.resolve(process.env.MASTERMIND_REPORT_DIR || 'output/mastermind-compteur-2026-12-16');
(async()=>{
 await fs.mkdir(out,{recursive:true});
 const browser=await chromium.launch({headless:true,channel:'msedge'});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 const report={date:new Date().toISOString(),url:process.env.MASTERMIND_BASE_URL || 'http://127.0.0.1:8765/jalon-1.html',headless:true,browser:browser.version(),tests:[]};
 async function test(name,conditions,method,expected,fn){const t={name,conditions,method,expected};try{t.observed=await fn()||'Conforme';t.status='réussi';}catch(e){t.observed=e.message;t.status='échoué';}report.tests.push(t);console.log(t.status+' | '+name);}
 const summary=()=>page.locator('.attempt-summary');
 const reset=()=>page.getByRole('button',{name:'Nouvelle partie',exact:true}).click();
 const submit=()=>page.getByRole('button',{name:'Valider la proposition',exact:true}).click();
 async function checkCount(used){assert.equal(await page.locator('#counter').innerText(),`${used} / 10 essais utilisés`);assert.match(await page.locator('#remaining').innerText(),new RegExp('^'+(10-used)+' tentative'));}
 await page.goto(report.url);
 const response=await page.request.get(page.url());assert.equal(response.status(),200);
 report.gameSha256=crypto.createHash('sha256').update(await response.body()).digest('hex');
 for(const width of [1440,375,320])await test('Compteur placé entre aide et proposition à '+width+' px','Écran headless et fenêtre émulée','Fixer la largeur ; comparer les rectangles aide, compteur et positions ; vérifier le débordement et capturer la page.','Un compteur unique, visible, après le texte et avant les quatre positions, sans débordement.',async()=>{
  await page.setViewportSize({width,height:1000});
  const hint=await page.locator('section[aria-labelledby="play-title"] > p.hint').boundingBox();const box=await summary().boundingBox();const choices=await page.locator('#choices').boundingBox();
  assert.ok(box.y>=hint.y+hint.height);assert.ok(box.y+box.height<=choices.y);assert.equal(await page.locator('#counter').count(),1);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.equal(await summary().getAttribute('aria-live'),'polite');
  await page.screenshot({path:path.join(out,'compteur-'+width+'.png'),fullPage:true});return 'Emplacement conforme, sans débordement ; annonces accessibles activées.';
 });
 await test('Compteur initial','Écran (DOM)','Lire les deux nombres en début de partie.','0 essai utilisé et 10 tentatives restantes.',async()=>{await checkCount(0);});
 await test('Refus sans consommation','Souris et écran','Cliquer sur Valider avec quatre positions vides.','Toujours 0 utilisé et 10 restantes.',async()=>{await submit();await checkCount(0);});
 await test('Validation au clavier','Souris, clavier et écran','Choisir quatre rouges puis focaliser Valider et appuyer sur Entrée.','1 essai utilisé et 9 tentatives restantes.',async()=>{
  for(let i=0;i<4;i++)await page.getByRole('button',{name:'Choisir Rouge',exact:true}).click();await page.locator('#submit').focus();await page.keyboard.press('Enter');await checkCount(1);
 });
 await test('Limite et blocage à dix essais','Souris et écran','Démarrer puis répéter une proposition rouge reconnue fausse jusqu’à dix essais ; cliquer le bouton désactivé par coordonnées.','10 essais utilisés, 0 restante ; compteur bloqué après la fin.',async()=>{
  for(let retry=0;retry<3;retry++){await reset();for(let i=0;i<4;i++)await page.getByRole('button',{name:'Choisir Rouge',exact:true}).click();await submit();if(await page.locator('#submit').isEnabled())break;}
  assert.ok(await page.locator('#submit').isEnabled());for(let i=1;i<10;i++)await submit();await checkCount(10);assert.match(await page.locator('#remaining').innerText(),/restante/);
  const box=await page.locator('#submit').boundingBox();await page.mouse.click(box.x+box.width/2,box.y+box.height/2);await checkCount(10);
 });
 await test('Nouvelle partie','Souris et écran','Cliquer sur Nouvelle partie après la défaite.','Retour à 0 utilisé, 10 restantes et dix lignes vides.',async()=>{await reset();await checkCount(0);assert.equal(await page.locator('#history li.pending').count(),10);});
 report.passed=report.tests.filter(t=>t.status==='réussi').length;report.total=report.tests.length;report.failed=report.total-report.passed;
 await fs.writeFile(process.env.MASTERMIND_COUNTER_RESULT || 'mastermind/api/compteur-headless-2026-12-16.json',JSON.stringify(report,null,2));await browser.close();console.log(JSON.stringify({passed:report.passed,total:report.total,failed:report.failed}));if(report.failed)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
