'use strict';
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const crypto=require('node:crypto');
const run=require('./api-contract-checks.js');
const bytes=fs.readFileSync(path.join(__dirname,'../rendu jalon1/jalon-1.html'));
const source=bytes.toString('utf8').match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const context={}; vm.createContext(context); vm.runInContext(source+'\nthis.create=createGame;',context);
const game=context.create();
const api={version:'0.2',getConfig:()=>game.getConfig(),getState:()=>game.getState(),async startGame(options){return game.startGame(options);},async submitGuess(guess){return game.submitGuess(guess);}};
(async()=>{
  const results=await run(api);
  const summary={date:new Date().toISOString(),type:'automatisé Node.js — moteur',file:'rendu jalon1/jalon-1.html',sha256:crypto.createHash('sha256').update(bytes).digest('hex'),passed:results.filter(r=>r.status==='réussi').length,failed:results.filter(r=>r.status!=='réussi').length,total:results.length,results};
  for(const result of results) console.log(result.status+' | '+result.name+(result.message?' | '+result.message:''));
  console.log('BILAN : '+summary.passed+'/'+summary.total+' réussis');
  console.log('RESULTATS_JSON='+JSON.stringify(summary));
  if(summary.failed) process.exitCode=1;
})().catch(error=>{console.error(error);process.exitCode=1;});
