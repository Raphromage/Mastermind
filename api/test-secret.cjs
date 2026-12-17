'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const html=fs.readFileSync(path.join(__dirname,'../rendu jalon1/jalon-1.html'));
const source=html.toString('utf8').match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const context={};vm.createContext(context);vm.runInContext(source+'\nthis.make=createGame;',context);
const secret=['rouge','rouge','bleu','vert'];
const vectors=[['rouge','rouge','rouge','rouge',2,0],['bleu','vert','rouge','rouge',0,4],['rouge','bleu','rouge','vert',2,2],['rouge','rouge','bleu','bleu',3,0],['jaune','orange','violet','jaune',0,0],['rouge','rouge','bleu','vert',4,0]];
const results=[];
for(const vector of vectors){
  const guess=vector.slice(0,4),game=context.make();game.startGame({secret});const state=game.submitGuess(guess);
  assert.equal(state.lastResult.wellPlaced,vector[4]);assert.equal(state.lastResult.misplaced,vector[5]);assert.equal(state.attempts,1);
  assert.equal(state.status,vector[4]===4?'won':'playing');results.push({proposition:guess.join('–'),bien:state.lastResult.wellPlaced,mal:state.lastResult.misplaced,statut:'réussi'});
}
const game=context.make();game.startGame({secret});for(let i=0;i<9;i++)game.submitGuess(['jaune','jaune','jaune','jaune']);
assert.equal(game.submitGuess(secret).status,'won');assert.equal(game.submitGuess(secret).lastError.code,'game-finished');assert.equal(game.getState().attempts,10);
console.table(results);console.log('7/7 scénarios réussis (six propositions et victoire au dixième suivie du blocage).');
console.log('Version SHA-256 du jeu : '+crypto.createHash('sha256').update(html).digest('hex'));
console.log('Les résultats de cette commande sont à consigner dans Tests réalisés.md avec leur date réelle.');
