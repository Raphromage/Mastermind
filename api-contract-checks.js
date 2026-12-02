(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.runCodeSecretContractChecks = factory();
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  const colors = ['rouge','bleu','vert','jaune','orange','violet'];
  const repeated = ['rouge','rouge','bleu','vert'];
  const allRed = ['rouge','rouge','rouge','rouge'];
  const allBlue = ['bleu','bleu','bleu','bleu'];
  const equal = (actual, expected, message) => {
    if (JSON.stringify(actual) !== JSON.stringify(expected)) throw Error(message + ' : obtenu ' + JSON.stringify(actual) + ', attendu ' + JSON.stringify(expected));
  };
  const ok = (value, message) => { if (!value) throw Error(message); };
  const data = state => ({status:state.status,attempts:state.attempts,history:state.history,lastGuess:state.lastGuess,lastResult:state.lastResult});
  return async function run(api, hooks = {}) {
    const reports = [];
    async function test(name, callback) {
      try { await callback(); reports.push({name,status:'réussi'}); }
      catch (error) { reports.push({name,status:'échoué',message:error.message}); }
    }
    function invariants(state) {
      ok(['not-started','playing','won','lost'].includes(state.status),'Statut conforme');
      ok(Number.isInteger(state.attempts) && state.attempts >= 0 && state.attempts <= 10,'Compteur borné');
      equal(state.attempts,state.history.length,'Compteur égal à history.length');
      ok(!Object.prototype.hasOwnProperty.call(state,'secret') && !Object.prototype.hasOwnProperty.call(state,'solution'),'Aucun secret dans State');
      for(const entry of state.history) {
        equal(entry.guess.length,4,'Quatre couleurs dans chaque entrée');
        ok(entry.guess.every(c=>colors.includes(c)),'Identifiants exacts');
        const {wellPlaced,misplaced}=entry.result;
        ok(Number.isInteger(wellPlaced)&&Number.isInteger(misplaced)&&wellPlaced>=0&&misplaced>=0&&wellPlaced+misplaced<=4,'Indices bornés');
      }
      const last=state.history[state.history.length-1];
      equal(state.lastGuess,last?last.guess:null,'Dernière proposition');
      equal(state.lastResult,last?last.result:null,'Derniers indices');
      if(state.lastError) ok(typeof state.lastError.code==='string' && typeof state.lastError.message==='string' && state.lastError.message.trim(),'Refus expliqué');
      JSON.stringify(state);
    }
    async function mutation(method,...args) {
      const pending=api[method](...args);
      ok(pending && typeof pending.then==='function',method+' retourne une promesse');
      const state=await pending; invariants(state);
      equal(state,api.getState(),'Réponse égale à getState après mutation');
      if(hooks.checkUI) await hooks.checkUI(state);
      return state;
    }
    const start = (...args) => mutation('startGame',...args);
    const submit = guess => mutation('submitGuess',guess);
    await test('Chargement : version 0.2 et état not-started',()=>{
      equal(api.version,'0.2','Version');
      equal(api.getState(),{status:'not-started',attempts:0,history:[],lastGuess:null,lastResult:null,lastError:null},'État initial');
      ok(!api.getState().then && !api.getConfig().then,'Getters synchrones');
    });
    await test('Configuration commune exacte et copies indépendantes',()=>{
      const expected={apiVersion:'0.2',rulesVersion:'code-couleurs-1.0',secretLength:4,maxAttempts:10,allowDuplicates:true,colors};
      equal(api.getConfig(),expected,'Configuration');
      const config=api.getConfig(); config.colors[0]='noir'; config.maxAttempts=100;
      equal(api.getConfig(),expected,'Configuration non modifiable par le résultat');
    });
    await test('Priorité game-not-started et lecture sans effets',async()=>{
      const state=await submit(null); equal(state.lastError.code,'game-not-started','Premier refus');
      equal(state.status,'not-started','Aucune partie démarrée');
      const before=JSON.stringify(state); api.getConfig(); api.getState();
      equal(JSON.stringify(api.getState()),before,'Getters sans effets');
    });
    for(const [name,args] of [['sans options',[]],['undefined',[undefined]],['objet vide',[{}]]]) {
      await test('startGame '+name,async()=>{
        const state=await start(...args);
        equal(state,{status:'playing',attempts:0,history:[],lastGuess:null,lastResult:null,lastError:null},'Démarrage propre');
      });
    }
    const vectors=[
      [['rouge','bleu','vert','jaune'],['rouge','vert','bleu','orange'],1,2],
      [['rouge','bleu','vert','jaune'],['orange','violet','rouge','bleu'],0,2],
      [['rouge','bleu','vert','jaune'],['bleu','rouge','jaune','vert'],0,4],
      [['rouge','bleu','vert','jaune'],['rouge','bleu','jaune','vert'],2,2],
      [['rouge','bleu','vert','jaune'],['rouge','bleu','vert','jaune'],4,0],
      [repeated,allRed,2,0], [repeated,['rouge','bleu','rouge','vert'],2,2],
      [repeated,repeated,4,0], [repeated,['rouge','bleu','rouge','rouge'],1,2]
    ];
    for(const [index,[secret,guess,wellPlaced,misplaced]] of vectors.entries()) {
      await test('T'+String(index+1).padStart(2,'0')+' : indices, compteur et historique',async()=>{
        await start({secret}); const state=await submit(guess);
        equal(state.lastResult,{wellPlaced,misplaced},'Indices communs');
        equal(state.attempts,1,'Un seul essai');
        equal(state.history,[{guess,result:{wellPlaced,misplaced}}],'Entrée unique');
        equal(state.lastError,null,'Erreur effacée');
        equal(state.status,wellPlaced===4?'won':'playing','Statut après proposition');
      });
    }
    const badGuesses=[
      ['null',null,'invalid-type'],['objet',{},'invalid-type'],['chaîne','rouge','invalid-type'],
      ['élément null prioritaire',['rouge',null],'invalid-type'],
      ['élément numérique',['rouge','bleu','vert',1],'invalid-type'],
      ['tableau creux',Array(4),'invalid-type'],
      ['cinq éléments dont undefined',['rouge','rouge','bleu','vert',undefined],'invalid-type'],
      ['vide',[],'invalid-length'],['une couleur',['rouge'],'invalid-length'],
      ['trois couleurs',['rouge','rouge','bleu'],'invalid-length'],
      ['cinq chaînes',['rouge','rouge','bleu','vert','jaune'],'invalid-length'],
      ['Violet',['rouge','rouge','bleu','Violet'],'invalid-color'],
      ['violet avec espace',['rouge','rouge','bleu','violet '],'invalid-color'],
      ['purple',['rouge','rouge','bleu','purple'],'invalid-color'],
      ['position vide',['rouge','','bleu','vert'],'invalid-color']
    ];
    for(const [name,guess,code] of badGuesses) {
      await test('submitGuess '+name+' → '+code,async()=>{
        await start({secret:repeated}); await submit(allRed);
        const before=data(api.getState()); const state=await submit(guess);
        equal(state.lastError.code,code,'Priorité du refus');
        equal(data(state),before,'Données de partie préservées');
      });
    }
    const sparse=Array(4); sparse[0]='rouge';
    const badStarts=[
      ['null',null,'invalid-options'],['tableau',[],'invalid-options'],['chaîne','x','invalid-options'],
      ['nombre',1,'invalid-options'],['fonction',()=>{},'invalid-options'],['date',new Date(),'invalid-options'],
      ['clé inconnue prioritaire',{secret:null,extra:true},'invalid-options'],
      ['secret undefined',{secret:undefined},'invalid-type'],['secret null',{secret:null},'invalid-type'],
      ['secret non tableau',{secret:'rouge'},'invalid-type'],['secret creux',{secret:sparse},'invalid-type'],
      ['secret élément invalide',{secret:['rouge',null]},'invalid-type'],
      ['secret trois couleurs',{secret:['rouge','bleu','vert']},'invalid-length'],
      ['secret couleur invalide',{secret:['rouge','rouge','bleu','Violet']},'invalid-color']
    ];
    for(const [name,options,code] of badStarts) {
      await test('startGame '+name+' rejette sans changement',async()=>{
        await start({secret:repeated}); await submit(allRed); await submit(['rouge']);
        const before=api.getState(); const domBefore=hooks.snapshotUI?hooks.snapshotUI():null;
        let caught;
        try { await start(options); } catch(error) { caught=error; }
        ok(caught && caught.name==='Error' && caught.code===code && caught.message.trim(),'Error rejetée avec '+code);
        equal(api.getState(),before,'État intégralement conservé, lastError compris');
        if(hooks.snapshotUI) equal(hooks.snapshotUI(),domBefore,'Interface strictement inchangée');
      });
    }
    await test('Secret, propositions et résultats indépendants des objets fournis ou retournés',async()=>{
      const secret=[...repeated]; await start({secret}); secret.fill('violet');
      const guess=[...allRed]; const pending=api.submitGuess(guess); guess.fill('orange');
      const state=await pending;
      equal(state.lastResult,{wellPlaced:2,misplaced:0},'Arguments copiés lors de l’appel');
      state.history[0].guess[0]='jaune'; state.history[0].result.wellPlaced=99;
      state.lastGuess[0]='orange'; state.lastResult.misplaced=99; state.history.length=0;
      const actual=api.getState(); equal(actual.history,[{guess:allRed,result:{wellPlaced:2,misplaced:0}}],'Résultats sans alias interne');
      const copy=api.getState(); copy.lastGuess[0]='violet'; copy.history[0].guess[1]='vert';
      equal(api.getState(),actual,'Copies profondes de getState');
      await submit(['rouge']); const invalid=api.getState(); invalid.lastError.code='faux';
      equal(api.getState().lastError.code,'invalid-length','Copie de lastError');
    });
    await test('Une proposition valide et un redémarrage effacent lastError',async()=>{
      await start({secret:repeated}); await submit(['rouge']);
      equal((await submit(allRed)).lastError,null,'Valide efface erreur');
      await submit(null); equal((await start({secret:repeated})).lastError,null,'Démarrage efface erreur');
    });
    await test('Violet est autorisé et quatre couleurs identiques sont valides',async()=>{
      await start({secret:['violet','violet','violet','violet']});
      equal((await submit(['violet','violet','violet','violet'])).status,'won','Quatre violets valides');
    });
    await test('Victoire au dixième avec refus à neuf essais',async()=>{
      await start({secret:allRed}); for(let i=0;i<9;i++) await submit(allBlue);
      const before=data(api.getState()); const refused=await submit(['rouge']);
      equal(refused.lastError.code,'invalid-length','Refus au neuvième'); equal(data(refused),before,'Neuf essais conservés');
      const state=await submit(allRed); equal(state.status,'won','Victoire prioritaire sur limite'); equal(state.attempts,10,'Dix essais');
      const ended=data(state); equal((await submit(null)).lastError.code,'game-finished','Fin avant type');
      equal(data(api.getState()),ended,'Victoire non modifiée');
      const reset=await start(); equal(reset.status,'playing','Redémarrage après victoire'); equal(reset.attempts,0,'Compteur réinitialisé');
    });
    await test('Défaite à dix, blocage et redémarrage',async()=>{
      await start({secret:allRed}); for(let i=0;i<10;i++) await submit(allBlue);
      const state=api.getState(); equal(state.status,'lost','Défaite'); equal(state.attempts,10,'Dix essais'); equal(state.lastResult,{wellPlaced:0,misplaced:0},'Derniers indices');
      const ended=data(state); equal((await submit(null)).lastError.code,'game-finished','Priorité après défaite'); equal(data(api.getState()),ended,'Défaite non modifiée');
      const reset=await start({secret:repeated}); equal(reset,{status:'playing',attempts:0,history:[],lastGuess:null,lastResult:null,lastError:null},'Redémarrage complet après défaite');
    });
    await test('Getters sans modification de l’état ou de l’écran',async()=>{
      await start({secret:repeated}); await submit(allRed); await submit(null);
      const before=api.getState(), domBefore=hooks.snapshotUI?hooks.snapshotUI():null;
      api.getState(); api.getConfig(); api.getState();
      equal(api.getState(),before,'Getters conservent lastError');
      if(hooks.snapshotUI) equal(hooks.snapshotUI(),domBefore,'Lecture sans rendu');
    });
    if(hooks.testUserAction) await test('Une action dans l’interface est visible dans getState',()=>hooks.testUserAction({start,submit,api,equal,ok}));
    return reports;
  };
});
