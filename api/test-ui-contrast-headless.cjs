const path=require('node:path'),fs=require('node:fs/promises');
let playwrightModule;
try { playwrightModule=require.resolve('playwright'); }
catch { playwrightModule=path.resolve(path.dirname(process.execPath),'../node_modules/playwright'); }
const {chromium}=require(playwrightModule);
const OUT=path.resolve(process.env.MASTERMIND_REPORT_DIR || 'output/mastermind-headless-2026-12-09');
const BASE=process.env.MASTERMIND_BASE_URL || 'https://raphromage.github.io/Mastermind/';
const names=['Rouge','Bleu','Vert','Jaune','Orange','Violet'];
const rgb=s=>s.match(/[\d.]+/g).slice(0,3).map(Number);
const lum=c=>c.map(v=>{v/=255;return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4;}).reduce((s,v,i)=>s+v*[0.2126,0.7152,0.0722][i],0);
const ratio=(a,b)=>{const x=lum(rgb(a)),y=lum(rgb(b));return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);};
(async()=>{
 const browser=await chromium.launch({headless:true,channel:'msedge'});
 const page=await browser.newPage({viewport:{width:1440,height:1100}});
 await fs.mkdir(OUT,{recursive:true});
 const samples=[];await page.goto(BASE);
 for(const name of names){
  await page.getByRole('button',{name:'Nouvelle partie',exact:true}).click();
  await page.getByRole('button',{name:'Choisir '+name,exact:true}).click();
  // Auto-advance makes position 1 non-active: this is a normal, enabled state.
  const sample=await page.locator('#choices button').first().evaluate(button=>{
   const label=button.lastElementChild,style=getComputedStyle(label),parent=getComputedStyle(button);
   return {color:button.dataset.color,text:label.textContent,foreground:style.color,background:parent.backgroundColor,fontSize:style.fontSize,fontWeight:style.fontWeight,disabled:button.disabled};
  });
  sample.contrast=ratio(sample.foreground,sample.background);sample.expectedMinimum=4.5;sample.passed=sample.contrast>=4.5;samples.push(sample);
 }
 await page.getByRole('button',{name:'Nouvelle partie',exact:true}).click();
 for(const name of ['Rouge','Bleu','Vert','Violet'])await page.getByRole('button',{name:'Choisir '+name,exact:true}).click();
 await page.screenshot({path:path.join(OUT,'10-contraste-positions.png'),fullPage:true});
 const result={date:new Date().toISOString(),headless:true,browser:'Edge / Chromium '+browser.version(),name:'Contraste du nom des couleurs dans les positions remplies non actives',expected:'Au moins 4,5:1 pour les petits libellés des commandes actives (WCAG 2.2, 1.4.3).',status:samples.every(s=>s.passed)?'réussi':'échoué',samples,scope:'Contrôle ciblé des couleurs CSS calculées, fonds opaques, boutons actifs ; pas un audit intégral d’accessibilité.'};
 await fs.writeFile(path.join(OUT,'contrast.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));await browser.close();
 if(result.status==='échoué')process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
