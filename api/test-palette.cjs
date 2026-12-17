'use strict';
// Integration of the real engine + interface with DOM events simulated in Node.
// This does not verify browser layout or native keyboard activation.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(path.join(__dirname, '../rendu jalon1/jalon-1.html'), 'utf8');
class Element {
  constructor(tag) { this.tagName=tag; this.children=[]; this.attributes={}; this.dataset={}; this.listeners={}; this.disabled=false; this.textContent=''; }
  append(...items) { this.children.push(...items); }
  replaceChildren(...items) { this.children=[...items]; }
  setAttribute(key,value) { this.attributes[key]=value; }
  addEventListener(type,fn) { (this.listeners[type] ||= []).push(fn); }
  dispatchEvent(event) { for(const fn of this.listeners[event.type] || []) fn(event); }
  click() { if(!this.disabled) this.dispatchEvent({type:'click'}); }
  focus() { this.focused=true; }
}
const elements=new Map();
const $=selector=>{if(!elements.has(selector)) elements.set(selector,new Element('div')); return elements.get(selector);};
const window={location:{search:'?test=1'}};
const context=vm.createContext({window,URLSearchParams,document:{querySelector:$,createElement:tag=>new Element(tag)}});
for(const id of ['engine','interface']) vm.runInContext(html.match(new RegExp('<script id="'+id+'">([\\s\\S]*?)<\\/script>'))[1],context);
const api=window.codeSecretTest;
const positions=$('#choices').children;
const palette=$('#palette').children;
const values=()=>positions.map(button=>button.dataset.color);
const active=()=>positions.findIndex(button=>button.attributes['aria-pressed']==='true');
const pick=color=>palette.find(button=>button.dataset.color===color).click();
const submit=()=>$('#guess-form').dispatchEvent({type:'submit',preventDefault(){}});
const controls=()=>[...positions,...palette];
const secret=['rouge','rouge','bleu','vert'];
let passed=0;
async function test(name,fn){await fn();passed++;console.log('réussi | '+name);}
(async()=>{
  await test('Quatre positions, six couleurs ordonnées et commandes bloquées avant démarrage',()=>{
    assert.equal(positions.length,4);assert.equal(palette.length,6);
    assert.deepEqual(palette.map(button=>button.dataset.color),['rouge','bleu','vert','jaune','orange','violet']);
    assert.ok(controls().every(button=>button.disabled));pick('rouge');assert.deepEqual(values(),['','','','']);
  });
  await api.startGame({secret});
  await test('Démarrage : choix vides, première position active et libellés accessibles',()=>{
    assert.deepEqual(values(),['','','','']);assert.equal(active(),0);assert.ok(controls().every(button=>!button.disabled));
    assert.equal(palette[0].attributes['aria-label'],'Choisir Rouge');assert.ok(positions[0].attributes['aria-label'].includes('Position 1 : Vide'));
  });
  await test('Proposition vide refusée sans essai ni ligne remplie',()=>{
    submit();assert.equal(api.getState().attempts,0);assert.equal($('#history').children.filter(row=>row.className==='submitted').length,0);
    assert.ok($('#status').textContent.includes('quatre positions'));
  });
  await test('Quatre clics avec répétitions remplissent les positions sans valider automatiquement',()=>{
    ['rouge','rouge','bleu','vert'].forEach(pick);assert.deepEqual(values(),secret);assert.equal(active(),0);assert.equal(api.getState().attempts,0);
  });
  await test('Modification ciblée : seule la position sélectionnée change',()=>{
    positions[1].click();assert.equal(active(),1);pick('jaune');assert.deepEqual(values(),['rouge','jaune','bleu','vert']);
    positions[1].click();pick('rouge');assert.deepEqual(values(),secret);
  });
  await test('Validation : même partie que l’API et dix lignes conservées',()=>{
    submit();assert.equal(api.getState().status,'won');assert.equal(api.getState().attempts,1);
    assert.equal(api.getState().lastResult.wellPlaced,4);assert.equal($('#history').children.length,10);
    assert.equal($('#history').children.filter(row=>row.className==='submitted').length,1);
  });
  await test('Après victoire : couleurs et positions désactivées',()=>{
    assert.ok(controls().every(button=>button.disabled));const before=values();pick('orange');positions[0].click();assert.deepEqual(values(),before);
  });
  await test('Nouvelle partie : saisie et historique remis à zéro',()=>{
    $('#new-game').click();assert.deepEqual(values(),['','','','']);assert.equal(active(),0);assert.ok(positions[0].focused);
    assert.equal(api.getState().attempts,0);assert.equal($('#history').children.filter(row=>row.className==='pending').length,10);
  });
  await test('Proposition partielle refusée puis complétée sans perdre le choix existant',()=>{
    pick('orange');submit();assert.equal(api.getState().attempts,0);assert.deepEqual(values(),['orange','','','']);
    ['jaune','violet','bleu'].forEach(pick);submit();assert.equal(api.getState().attempts,1);
    assert.deepEqual(Array.from(api.getState().lastGuess),['orange','jaune','violet','bleu']);
  });
  await test('Défaite au dixième : blocage puis réactivation au redémarrage',async()=>{
    await api.startGame({secret});['jaune','jaune','jaune','jaune'].forEach(pick);
    for(let i=0;i<10;i++)submit();assert.equal(api.getState().status,'lost');assert.ok(controls().every(button=>button.disabled));
    await api.startGame({secret});assert.ok(controls().every(button=>!button.disabled));assert.deepEqual(values(),['','','','']);
  });
  console.log(`BILAN PALETTE : ${passed}/10 réussis (DOM simulé)`);
})().catch(error=>{console.error(error);process.exitCode=1;});
