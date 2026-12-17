'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'../rendu jalon1/jalon-1.html'),'utf8');
const engine=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
vm.runInNewContext(engine + `
  const a=['rouge','bleu','vert','jaune'];
  assert.equal(JSON.stringify(score(a,['rouge','vert','bleu','orange'])),JSON.stringify({wellPlaced:1,misplaced:2}));
  assert.equal(JSON.stringify(score(['rouge','rouge','bleu','vert'],Array(4).fill('rouge'))),JSON.stringify({wellPlaced:2,misplaced:0}));
  const g=createGame(()=>0);g.startGame();assert.equal(g.revealForUI(),null);
  for(const invalid of [[],['rouge'],['rouge','','rouge','rouge'],['rouge','noir','rouge','rouge'],Array(4)]) {
    assert.ok(g.submitGuess(invalid).lastError);assert.equal(g.getState().history.length,0);
  }
  for(let i=0;i<9;i++)assert.equal(g.submitGuess(Array(4).fill('bleu')).status,'playing');
  assert.equal(g.submitGuess(Array(4).fill('rouge')).status,'won');
  assert.equal(g.getState().history.length,10);assert.ok(g.submitGuess(Array(4).fill('bleu')).lastError);assert.equal(g.getState().history.length,10);
  const lost=createGame(()=>0);lost.startGame();
  for(let i=0;i<10;i++)lost.submitGuess(Array(4).fill('bleu'));
  assert.equal(lost.getState().status,'lost');assert.ok(lost.submitGuess(Array(4).fill('rouge')).lastError);assert.equal(lost.getState().history.length,10);
  const fresh=createGame(()=>.99);fresh.startGame();assert.equal(fresh.getState().history.length,0);assert.equal(fresh.submitGuess(Array(4).fill('violet')).status,'won');
  const codes=Array.from({length:81},(_,n)=>Array.from({length:4},(_,i)=>PALETTE[Math.floor(n/3**i)%3]));
  for(const secret of codes)for(const guess of codes){
    const exact=secret.filter((c,i)=>c===guess[i]).length;
    const total=PALETTE.reduce((sum,c)=>sum+Math.min(secret.filter(x=>x===c).length,guess.filter(x=>x===c).length),0);
    const result=score(secret,guess);assert.equal(result.wellPlaced,exact);assert.equal(result.misplaced,total-exact);
  }
`,{assert});
console.log('OK : exemples, refus, victoire au dixième essai, défaite, blocage, nouvelle partie et 6561 comparaisons indépendantes des indices.');
