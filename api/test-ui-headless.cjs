'use strict';
// Public UI only: no test API, secret injection, engine access, or mocked responses.
const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
let playwrightModule;
try { playwrightModule = require.resolve('playwright'); }
catch { playwrightModule = require.resolve(path.resolve(path.dirname(process.execPath), '../node_modules/playwright')); }
const playwright = require(playwrightModule);
const BASE = process.env.MASTERMIND_BASE_URL || 'https://raphromage.github.io/Mastermind/';
const COLORS = ['rouge','bleu','vert','jaune','orange','violet'];
const NAMES = ['Rouge','Bleu','Vert','Jaune','Orange','Violet'];
const OUT = path.resolve(process.env.MASTERMIND_REPORT_DIR || 'output/mastermind-headless-2026-12-09');
const result = {startedAt:new Date().toISOString(),url:BASE,headless:true,mode:'Interactions souris, clavier et lecture du DOM visible sur le site public ; aucun accès au secret avant sa révélation normale.',tests:[],games:[],screenshots:[],limitations:[]};
const allCodes = Array.from({length:1296},(_,n)=>[Math.floor(n/216),Math.floor(n/36)%6,Math.floor(n/6)%6,n%6]);
function score(a,b) {
  let exact=0;const left=Array(6).fill(0),right=Array(6).fill(0);
  for(let i=0;i<4;i++){if(a[i]===b[i])exact++;else{left[a[i]]++;right[b[i]]++;}}
  return [exact,left.reduce((sum,count,i)=>sum+Math.min(count,right[i]),0)];
}
const codeKey = code=>code.join('');
function chooseProbe(candidates,avoidWin) {
  if(candidates.length===1)return candidates[0];
  const set=new Set(candidates.map(codeKey));
  let best,minimum=Infinity;
  for(const code of allCodes){
    if(avoidWin&&set.has(codeKey(code)))continue;
    const groups=new Map();let worst=0;
    for(const candidate of candidates){const [a,b]=score(candidate,code),key=a*5+b;const size=(groups.get(key)||0)+1;groups.set(key,size);worst=Math.max(worst,size);if(worst>minimum)break;}
    if(worst<minimum||(worst===minimum&&!avoidWin&&set.has(codeKey(code))&&!set.has(codeKey(best)))){minimum=worst;best=code;}
  }
  assert.ok(best,'Une proposition informative est disponible');return best;
}
let browser,page,context;
const errors=[];
async function shot(name,p=page){const file=name+'.png';await p.screenshot({path:path.join(OUT,file),fullPage:true});result.screenshots.push(file);}
async function check(name,expected,fn){
  const test={name,expected,type:'Automatisé Playwright headless',startedAt:new Date().toISOString()};
  try{test.observed=await fn()||'Conforme';test.status='réussi';}
  catch(error){test.status='échoué';test.observed=error.message;try{await shot('echec-'+String(result.tests.length+1).padStart(2,'0'));}catch{}}
  test.endedAt=new Date().toISOString();result.tests.push(test);
  console.log(test.status+' | '+name+(test.status==='échoué'?' | '+test.observed:''));
  await fs.writeFile(path.join(OUT,'results.json'),JSON.stringify(result,null,2));
}
const positions = p=>p.locator('#choices button');
const palette = p=>p.locator('#palette button');
async function values(p=page){return positions(p).evaluateAll(buttons=>buttons.map(b=>b.dataset.color));}
async function active(p=page){return positions(p).evaluateAll(buttons=>buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true'));}
async function attempts(p=page){return Number((await p.locator('#counter').innerText()).match(/^\d+/)[0]);}
async function history(p=page){return p.locator('#history li.submitted').evaluateAll(rows=>rows.map(row=>({guess:[...row.querySelectorAll('.guess .peg')].map(peg=>peg.dataset.color),feedback:[Number(row.querySelector('.feedback strong').textContent.match(/\d+/)[0]),Number(row.querySelector('.feedback span').textContent.match(/\d+/)[0])]})));}
async function reset(p=page){await p.getByRole('button',{name:'Nouvelle partie',exact:true}).click();assert.equal(await attempts(p),0);}
async function pick(index,p=page){await p.getByRole('button',{name:'Choisir '+NAMES[index],exact:true}).click();}
async function fill(code,p=page){for(let i=0;i<4;i++){await positions(p).nth(i).click();await pick(code[i],p);}}
async function validate(p=page){await p.getByRole('button',{name:'Valider la proposition',exact:true}).click();}
async function assertTen(p=page){assert.equal(await p.locator('#history li').count(),10);assert.equal(await p.locator('#history li.pending').count(),10-await attempts(p));}
async function assertBlocked(p=page){assert.equal(await p.locator('#choices button:enabled, #palette button:enabled, #submit:enabled').count(),0);}
async function revealAndVerify(label,p=page){
  const secret=await p.locator('#secret .peg').evaluateAll(pegs=>pegs.map(peg=>peg.dataset.color));assert.equal(secret.length,4);
  const rows=await history(p);
  for(const row of rows)assert.deepEqual(row.feedback,score(secret.map(c=>COLORS.indexOf(c)),row.guess.map(c=>COLORS.indexOf(c))));
  const game={label,secretRevealedByUI:secret,attempts:rows.length,history:rows,allFeedbackMatchesIndependentScoring:true};result.games.push(game);return game;
}
async function solve(delayUntilTen=false){
  for(let run=0;run<3;run++){
    await reset();let candidates=allCodes;
    for(let turn=0;turn<10;turn++){
      let guess;
      if(turn===0)guess=[0,0,1,1];
      else if(delayUntilTen&&candidates.length===1&&turn<9)guess=allCodes.find(c=>codeKey(c)!==codeKey(candidates[0]));
      else guess=chooseProbe(candidates,delayUntilTen&&candidates.length>1);
      await fill(guess);await validate();
      const rows=await history(),latest=rows.at(-1);
      if(latest.feedback[0]===4){
        if(delayUntilTen&&turn!==9)break;
        const game=await revealAndVerify(delayUntilTen?'Victoire au dixième essai':'Victoire par déduction des indices');
        assert.match(await page.locator('#status').innerText(),/Bravo/);return game;
      }
      candidates=candidates.filter(candidate=>{const s=score(candidate,guess);return s[0]===latest.feedback[0]&&s[1]===latest.feedback[1];});
      assert.ok(candidates.length>0,'Les indices doivent rester compatibles avec un code fixe');
    }
  }
  throw Error('Victoire non obtenue dans les limites de cette campagne');
}
(async()=>{
  await fs.mkdir(OUT,{recursive:true});
  const launch={headless:true};
  if(process.env.PLAYWRIGHT_EXECUTABLE_PATH)launch.executablePath=process.env.PLAYWRIGHT_EXECUTABLE_PATH;
  else if(process.platform==='win32')launch.channel='msedge';
  browser=await playwright.chromium.launch(launch);
  result.browser='Microsoft Edge / Chromium '+browser.version();result.playwrightVersion=require(path.join(path.dirname(playwrightModule),'package.json')).version;
  context=await browser.newContext({viewport:{width:1440,height:1100},serviceWorkers:'allow'});
  await context.tracing.start({screenshots:true,snapshots:true,sources:true});
  page=await context.newPage();page.setDefaultTimeout(8000);
  page.on('pageerror',error=>errors.push(error.message));
  const response=await page.goto(BASE,{waitUntil:'load'});await page.locator('#palette button').first().waitFor();
  const source=await context.request.get(new URL('?verification=headless', page.url()).href);assert.equal(source.status(),200);
  result.gameSha256=crypto.createHash('sha256').update(await source.body()).digest('hex');
  await check('Adresse publique et redirection','Le jeu se charge en HTTPS et affiche Mastermind.',async()=>{assert.equal(response.status(),200);assert.equal(await page.title(),'Mastermind — Code couleurs');assert.ok(page.url().endsWith('/rendu%20jalon1/jalon-1.html'));return page.url();});
  await check('État initial','0/10, quatre positions vides et bouton de validation actif.',async()=>{assert.equal(await attempts(),0);assert.deepEqual(await values(),['','','','']);assert.equal(await page.locator('#submit').isEnabled(),true);});
  await check('Dix lignes numérotées','Dix lignes de #1 à #10 et quarante emplacements vides.',async()=>{await assertTen();assert.deepEqual(await page.locator('#history .number').allTextContents(),Array.from({length:10},(_,i)=>'#'+(i+1)));assert.equal(await page.locator('#history .placeholder').count(),40);await shot('01-desktop-initial');});
  await check('Palette et noms des couleurs','Six boutons dans l’ordre rouge, bleu, vert, jaune, orange, violet, sans liste déroulante.',async()=>{assert.deepEqual(await palette(page).evaluateAll(bs=>bs.map(b=>b.dataset.color)),COLORS);assert.equal(await page.locator('select').count(),0);assert.equal(await positions(page).count(),4);});
  await check('Proposition entièrement vide à la souris','Refus explicite, compteur 0 et historique intact.',async()=>{await validate();assert.match(await page.locator('#status').innerText(),/chacune des quatre positions/);assert.equal(await attempts(),0);await assertTen();assert.equal((await history()).length,0);});
  for(let color=0;color<6;color++)await check('Choisir '+NAMES[color]+' à la souris','Le premier emplacement prend la bonne couleur et la position 2 devient active.',async()=>{await reset();await pick(color);assert.deepEqual(await values(),[COLORS[color],'','','']);assert.equal(await active(),1);assert.equal(await attempts(),0);});
  for(let length=1;length<=3;length++)await check('Refuser une proposition de '+length+' couleur(s)','Aucun essai ni ligne rempli ; sélection conservée.',async()=>{await reset();for(let i=0;i<length;i++)await pick(i);const before=await values();await validate();assert.equal(await attempts(),0);assert.deepEqual(await values(),before);assert.equal((await history()).length,0);assert.match(await page.locator('#status').innerText(),/quatre positions/);});
  await check('Avance automatique et répétitions','Quatre clics sur rouge remplissent les quatre positions sans validation.',async()=>{await reset();for(let i=0;i<4;i++)await pick(0);assert.deepEqual(await values(),Array(4).fill('rouge'));assert.equal(await active(),0);assert.equal(await attempts(),0);});
  await check('Boucle après la quatrième position','Le cinquième choix remplace la première position uniquement.',async()=>{await pick(5);assert.deepEqual(await values(),['violet','rouge','rouge','rouge']);assert.equal(await active(),1);});
  await check('Correction de chacune des quatre positions','Cliquer sur une position puis une couleur ne change que cette position.',async()=>{await reset();await fill([0,1,2,3]);for(let i=0;i<4;i++){const expected=await values();await positions(page).nth(i).click();assert.equal(await active(),i);await pick(4);expected[i]='orange';assert.deepEqual(await values(),expected);}});
  await check('Sélection sans modification','Cliquer sur une position et survoler une couleur ne consomme pas d’essai.',async()=>{const before=await values();await positions(page).nth(1).click();await palette(page).last().hover();assert.deepEqual(await values(),before);assert.equal(await attempts(),0);});
  await check('Validation à la souris','Une proposition complète remplit une seule ligne avec quatre couleurs et deux indices.',async()=>{const expected=await values();await validate();assert.equal(await attempts(),1);assert.deepEqual((await history())[0].guess,expected);assert.equal((await history())[0].feedback.length,2);await assertTen();await shot('02-proposition-validee');});
  await check('Historique conservé pendant la correction','Changer la saisie ne modifie pas une proposition déjà validée.',async()=>{await reset();await fill([0,1,2,3]);await validate();const before=await history();if(await page.locator('#submit').isEnabled()){await positions(page).nth(0).click();await pick(5);}assert.deepEqual(await history(),before);});
  await check('Nouvelle partie depuis une partie entamée','Compteur, dix lignes et choix remis à zéro ; première position active et focalisée.',async()=>{await reset();assert.deepEqual(await values(),['','','','']);assert.equal(await active(),0);assert.equal(await page.locator('#history .pending').count(),10);assert.equal(await positions(page).first().evaluate(e=>e===document.activeElement),true);});
  await check('Navigation Tab et Maj+Tab','Les positions et couleurs sont atteignables dans un ordre cohérent.',async()=>{await page.keyboard.press('Tab');assert.equal(await positions(page).nth(1).evaluate(e=>e===document.activeElement),true);await page.keyboard.press('Shift+Tab');assert.equal(await positions(page).first().evaluate(e=>e===document.activeElement),true);for(let i=0;i<4;i++)await page.keyboard.press('Tab');assert.equal(await palette(page).first().evaluate(e=>e===document.activeElement),true);});
  await check('Focus visible au clavier','La commande focalisée affiche une bordure de focus visible.',async()=>{const outline=await palette(page).first().evaluate(e=>({style:getComputedStyle(e).outlineStyle,width:getComputedStyle(e).outlineWidth}));assert.notEqual(outline.style,'none');assert.ok(parseFloat(outline.width)>=2);return JSON.stringify(outline);});
  await check('Saisie par Espace et Entrée','Le clavier remplit rouge, rouge, bleu, vert sans envoyer la proposition.',async()=>{await page.keyboard.press('Space');await page.keyboard.press('Space');await page.keyboard.press('Tab');await page.keyboard.press('Enter');await page.keyboard.press('Tab');await page.keyboard.press('Space');assert.deepEqual(await values(),['rouge','rouge','bleu','vert']);assert.equal(await attempts(),0);});
  await check('Validation par Entrée','Atteindre Valider avec Tab puis Entrée ajoute un essai.',async()=>{for(let i=0;i<4;i++)await page.keyboard.press('Tab');assert.equal(await page.locator('#submit').evaluate(e=>e===document.activeElement),true);await page.keyboard.press('Enter');assert.equal(await attempts(),1);await assertTen();});
  await check('Sélection de position par Entrée','Entrée sur une position permet de la sélectionner sans soumettre la proposition.',async()=>{await reset();await page.keyboard.press('Tab');await page.keyboard.press('Enter');assert.equal(await active(),1);assert.equal(await attempts(),0);});
  await check('Refus au clavier','Entrée sur Valider refuse les quatre positions vides sans consommer d’essai.',async()=>{await page.locator('#submit').focus();await page.keyboard.press('Enter');assert.equal(await attempts(),0);assert.match(await page.locator('#status').innerText(),/quatre positions/);});
  await check('Règles accessibles à la souris','L’annexe s’ouvre et contient les sept règles et deux exemples.',async()=>{const summary=page.getByText('Annexe — Règles communes',{exact:true});await summary.click();assert.equal(await page.locator('details.card').getAttribute('open'),'');assert.equal(await page.locator('details.card ol li').count(),7);assert.match(await page.locator('details.card').innerText(),/Les deux rouges supplémentaires ne comptent pas/);});
  await check('Règles accessibles au clavier','Entrée ferme puis Espace ouvre l’annexe.',async()=>{const summary=page.locator('details.card summary');await summary.focus();await page.keyboard.press('Enter');assert.equal(await page.locator('details.card').getAttribute('open'),null);await page.keyboard.press('Space');assert.equal(await page.locator('details.card').getAttribute('open'),'');});
  await check('Guide d’installation et QR','Le guide est ouvrable, contient les trois plateformes et un QR lisible.',async()=>{await page.locator('#install-guide summary').click();for(const text of ['Android','iPhone et iPad','Ordinateur'])assert.equal(await page.locator('#install-guide').getByRole('heading',{name:text,exact:true}).isVisible(),true);await page.locator('.install-qr').waitFor();assert.ok(await page.locator('.install-qr').evaluate(e=>e.complete&&e.naturalWidth>0));await shot('03-guide-installation');});
  await check('Téléchargement du QR','Le lien produit un fichier PNG non vide.',async()=>{const pending=page.waitForEvent('download');await page.getByRole('link',{name:'Télécharger le QR code',exact:true}).click();const download=await pending;assert.match(download.suggestedFilename(),/\.png$/);await download.saveAs(path.join(OUT,'qr-telecharge.png'));assert.ok((await fs.stat(path.join(OUT,'qr-telecharge.png'))).size>0);});
  await check('Victoire par déduction','Une partie est gagnée avant dix essais en utilisant seulement les indices visibles.',async()=>{const game=await solve();assert.ok(game.attempts<=10);await assertBlocked();await assertTen();await shot('04-victoire');return game.attempts+' essai(s), indices contrôlés après révélation normale.';});
  await check('Blocage après victoire','Un clic réel sur une couleur désactivée ne modifie ni la saisie ni l’historique.',async()=>{const before={values:await values(),history:await history()};const box=await palette(page).first().boundingBox();await page.mouse.click(box.x+box.width/2,box.y+box.height/2);assert.deepEqual({values:await values(),history:await history()},before);});
  await check('Nouvelle partie après victoire','Le jeu redevient jouable avec dix lignes vides et code caché.',async()=>{await reset();assert.equal(await page.locator('#secret .hidden').count(),4);assert.equal(await page.locator('#choices button:enabled, #palette button:enabled').count(),10);await assertTen();});
  await check('Victoire au dixième essai','Neuf propositions sans victoire puis code déduit au dixième donnent la victoire.',async()=>{const game=await solve(true);assert.equal(game.attempts,10);assert.match(await page.locator('#status').innerText(),/Bravo.*10/);await assertTen();await shot('05-victoire-dixieme');return 'Victoire au dixième ; tous les indices concordent avec le code révélé.';});
  await check('Défaite après dix essais et code fixe','Répéter une proposition reconnue fausse conduit à la défaite au dixième essai.',async()=>{
    for(let retry=0;retry<3;retry++){await reset();await fill([0,0,0,0]);await validate();if((await history())[0].feedback[0]!==4)break;}
    assert.notEqual((await history())[0].feedback[0],4);
    for(let i=1;i<10;i++)await validate();assert.equal(await attempts(),10);assert.match(await page.locator('#status').innerText(),/Partie perdue/);await assertBlocked();await assertTen();const game=await revealAndVerify('Défaite après dix répétitions');assert.ok(game.history.every(row=>JSON.stringify(row.feedback)===JSON.stringify(game.history[0].feedback)));await shot('06-defaite');return 'Défaite à 10/10 ; dix indices identiques et conformes au secret révélé.';
  });
  await check('Blocage après défaite','Une couleur désactivée ne remplit pas une onzième ligne.',async()=>{const before=await history();const box=await palette(page).last().boundingBox();await page.mouse.click(box.x+box.width/2,box.y+box.height/2);assert.deepEqual(await history(),before);assert.equal(await attempts(),10);});
  await check('Nouvelle partie après défaite','La partie et la saisie sont réinitialisées, toutes les couleurs redeviennent utilisables.',async()=>{await reset();assert.deepEqual(await values(),['','','','']);assert.equal(await page.locator('#palette button:enabled').count(),6);assert.equal(await page.locator('#history .placeholder').count(),40);});
  await check('Rechargement de la page','Une nouvelle ouverture démarre une partie neuve, conformément au guide.',async()=>{await fill([0,1,2,3]);await validate();assert.equal(await attempts(),1);await page.reload({waitUntil:'load'});assert.equal(await attempts(),0);assert.deepEqual(await values(),['','','','']);await assertTen();});
  await check('Redirection avec paramètres et ancre','L’adresse d’entrée conserve les paramètres et l’ancre.',async()=>{await page.goto(BASE+'?source=headless#essai');await page.locator('#palette button').first().waitFor();assert.equal(new URL(page.url()).search,'?source=headless');assert.equal(new URL(page.url()).hash,'#essai');assert.equal(await attempts(),0);});
  await check('Erreurs JavaScript pendant les parcours en ligne','Aucune exception JavaScript non interceptée.',async()=>{assert.deepEqual(errors,[]);return '0 erreur JavaScript non interceptée.';});
  for(const width of [320,375,768,1440])await check('Affichage à '+width+' px','Aucun débordement horizontal, dix lignes et boutons suffisamment grands.',async()=>{await page.setViewportSize({width,height:900});await reset();const size=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth,body:document.body.scrollWidth}));assert.ok(size.document<=size.viewport&&size.body<=size.viewport,JSON.stringify(size));await assertTen();for(const button of await page.locator('#choices button, #palette button').all()){const box=await button.boundingBox();assert.ok(box.width>=44&&box.height>=44,JSON.stringify(box));}await shot('07-largeur-'+width);return JSON.stringify(size);});
  await check('Parcours tactile émulé à 375 px','Quatre touches sur les couleurs puis Valider remplissent une ligne.',async()=>{const mobile=await browser.newContext({viewport:{width:375,height:812},isMobile:true,hasTouch:true,deviceScaleFactor:1});const p=await mobile.newPage();await p.goto(BASE);await p.locator('#palette button').first().waitFor();for(const name of ['Rouge','Rouge','Bleu','Vert'])await p.getByRole('button',{name:'Choisir '+name,exact:true}).tap();assert.deepEqual(await values(p),['rouge','rouge','bleu','vert']);await p.getByRole('button',{name:'Valider la proposition',exact:true}).tap();assert.equal(await attempts(p),1);await assertTen(p);await shot('08-mobile-tactile',p);await mobile.close();});
  await check('Préparation hors connexion visible','Le guide indique que le jeu est prêt hors connexion.',async()=>{await page.setViewportSize({width:1440,height:1100});await page.goto(BASE+'?installer=1');await page.locator('#offline-status').filter({hasText:'Jeu prêt hors connexion'}).waitFor({timeout:20000});assert.equal(await page.locator('#install-guide').getAttribute('open'),'');});
  await check('Rechargement et jeu hors connexion','Après préparation, le jeu se recharge sans réseau et accepte une proposition.',async()=>{await context.setOffline(true);try{await page.reload({waitUntil:'load'});await page.locator('#palette button').first().waitFor();await fill([0,0,1,2]);await validate();assert.equal(await attempts(),1);await assertTen();await shot('09-hors-connexion');}finally{await context.setOffline(false);}});
  await check('Retour en ligne','Le jeu se recharge et reste utilisable après rétablissement du réseau.',async()=>{await page.reload({waitUntil:'load'});await page.locator('#palette button').first().waitFor();await reset();assert.equal(await attempts(),0);assert.equal(await page.locator('#palette button:enabled').count(),6);});
  result.limitations=[
    'Edge/Chromium uniquement : Firefox, WebKit/Safari et Chrome distinct ne sont pas installés.',
    'Émulation de formats et du tactile : aucun smartphone physique ni installation PWA par le système.',
    'Les deux exemples exacts de secret du README ne sont pas imposés : le code reste aléatoire et caché pendant chaque partie.',
    'Les indices des parties terminées sont comparés à un calcul indépendant après la révélation normale du secret.',
    'Pas de test exhaustif de toutes les combinaisons possibles ni audit complet de lecteur d’écran/contraste.',
    'Aucun nouveau graphisme appliqué et aucun fichier applicatif modifié pendant cette campagne.'
  ];
  await context.tracing.stop({path:path.join(OUT,'trace.zip')});
})().catch(error=>{result.fatalError=error.stack||String(error);console.error(error);process.exitCode=1;}).finally(async()=>{
  result.endedAt=new Date().toISOString();result.total=result.tests.length;result.passed=result.tests.filter(t=>t.status==='réussi').length;result.failed=result.tests.filter(t=>t.status==='échoué').length;
  await fs.mkdir(OUT,{recursive:true});await fs.writeFile(path.join(OUT,'results.json'),JSON.stringify(result,null,2)+'\n');
  console.log('BILAN HEADLESS : '+result.passed+'/'+result.total+' réussis ; '+result.failed+' échec(s).');
  if(browser)await browser.close();if(result.failed||result.fatalError)process.exitCode=1;
});
