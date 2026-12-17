'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'), reports=[];
async function test(name,fn){try{await fn();reports.push({name,status:'réussi'});}catch(error){reports.push({name,status:'échoué',message:error.message});}}
(async()=>{
  const manifest=JSON.parse(fs.readFileSync(path.join(root,'pwa/manifest.webmanifest'),'utf8'));
  const base='https://raphromage.github.io/Mastermind/';
  const manifestURL=new URL('pwa/manifest.webmanifest',base);
  await test('Manifeste : identité, affichage autonome et chemins du dépôt',()=>{
    assert.equal(manifest.name,'Mastermind Couleurs');assert.equal(manifest.short_name,'Mastermind');assert.equal(manifest.display,'standalone');
    assert.equal(new URL(manifest.id,new URL(base).origin).href,base);assert.equal(new URL(manifest.scope,manifestURL).href,base);
    assert.equal(new URL(manifest.start_url,manifestURL).href,base+'?source=pwa');
  });
  await test('Icônes PNG 192, 512 et maskable présentes aux bonnes dimensions',()=>{
    for(const icon of manifest.icons){const b=fs.readFileSync(path.join(root,'pwa',icon.src));const [w,h]=icon.sizes.split('x').map(Number);assert.equal(b.readUInt32BE(16),w);assert.equal(b.readUInt32BE(20),h);}
    assert.ok(manifest.icons.some(icon=>icon.sizes==='192x192'&&icon.purpose==='any'));
    assert.ok(manifest.icons.some(icon=>icon.sizes==='512x512'&&icon.purpose==='any'));
    assert.ok(manifest.icons.some(icon=>icon.purpose==='maskable'));
    const apple=fs.readFileSync(path.join(root,'pwa/icons/apple-touch-icon.png'));assert.equal(apple.readUInt32BE(16),180);
  });
  await test('QR généré et décodé par deux bibliothèques distinctes',()=>{
    const qr=JSON.parse(fs.readFileSync(path.join(root,'pwa/qr-verification.json'),'utf8'));
    assert.equal(qr.verified,true);assert.equal(qr.decoded,base+'?installer=1');assert.equal(qr.url,qr.decoded);
    assert.ok(fs.statSync(path.join(root,'pwa/qr-mastermind.png')).size>100);assert.ok(fs.statSync(path.join(root,'pwa/qr-mastermind.svg')).size>100);
  });
  await test('Jeu : manifeste, icône Apple, guide et script PWA',()=>{
    const html=fs.readFileSync(path.join(root,'rendu jalon1/jalon-1.html'),'utf8');
    for(const marker of ['<base href="../">','rel="manifest"','apple-touch-icon','id="install-guide"','id="install-app"','qr-mastermind.png','src="./pwa/pwa.js"'])assert.ok(html.includes(marker),marker);
    assert.ok(html.includes('iPhone et iPad'));assert.ok(html.includes('Android'));assert.ok(html.includes('Ordinateur'));
  });
  const handlers={}, stores=new Map();let online=true;const networkCalls=[];
  const caches={
    async open(name){if(!stores.has(name))stores.set(name,new Map());const entries=stores.get(name);return {
      async addAll(urls){for(const url of urls){const response=await net(new Request(url));if(!response.ok)throw Error('Précache absent '+url);entries.set(url,response.clone());}},
      async put(key,response){entries.set(typeof key==='string'?key:key.url,response.clone());},
      async match(key){return entries.get(typeof key==='string'?key:key.url)?.clone();}
    };},
    async keys(){return [...stores.keys()];},async delete(name){return stores.delete(name);}
  };
  async function net(request){networkCalls.push({url:request.url,cache:request.cache});if(!online)throw new TypeError('Réseau indisponible simulé');const url=new URL(request.url);const rel=decodeURIComponent(url.pathname.slice('/Mastermind/'.length))||'index.html';const file=path.join(root,rel);return fs.existsSync(file)?new Response(fs.readFileSync(file),{status:200}):new Response('Absent',{status:404});}
  let skipped=false,claimed=false;
  vm.runInNewContext(fs.readFileSync(path.join(root,'pwa/sw.js'),'utf8'),{URL,Request,Response,Set,Promise,caches,fetch:net,self:{location:{href:base+'sw.js'},addEventListener(name,fn){handlers[name]=fn;},async skipWaiting(){skipped=true;},clients:{async claim(){claimed=true;}}}});
  async function lifecycle(name){let promise;handlers[name]({waitUntil(value){promise=value;}});await promise;}
  async function request(url,method='GET'){let response;handlers.fetch({request:new Request(url,{method}),respondWith(value){response=value;}});return response?await response:null;}
  await test('Service worker : précache complet avant activation',async()=>{
    await lifecycle('install');assert.equal(skipped,true);
    const key=(await caches.keys())[0];assert.ok(key.startsWith('mastermind-couleurs:/Mastermind/:'));
    assert.equal(stores.get(key).size,11);
  });
  await test('Activation : nettoyage limité aux anciennes versions de cette application',async()=>{
    stores.set('mastermind-couleurs:/Mastermind/:obsolete',new Map());stores.set('autre-application',new Map());
    await lifecycle('activate');assert.equal(claimed,true);assert.equal(stores.has('mastermind-couleurs:/Mastermind/:obsolete'),false);assert.equal(stores.has('autre-application'),true);
  });
  await test('Jeu et icônes disponibles depuis le cache après coupure réseau',async()=>{
    online=false;
    for(const rel of ['?source=pwa','rendu%20jalon1/jalon-1.html?source=pwa','index.html?installer=1','pwa/pwa.js','pwa/manifest.webmanifest','pwa/icons/icon-192.png','pwa/qr-mastermind.png']){
      const response=await request(base+rel);assert.equal(response.status,200,rel);assert.ok((await response.arrayBuffer()).byteLength>0,rel);
    }
  });
  await test('API test=1 : échec réseau sans repli vers une ancienne page cachée',async()=>{
    await assert.rejects(()=>request(base+'rendu%20jalon1/jalon-1.html?test=1'),/Réseau indisponible/);
    assert.equal(networkCalls.at(-1).cache,'no-store');
  });
  await test('Ressources des tests : aucun cache hors ligne',async()=>{
    for(const file of ['api/tests-api.html','api/api-contract-checks.js'])await assert.rejects(()=>request(base+file),/Réseau indisponible/);
  });
  await test('Réseau revenu : version actuelle reçue et requêtes hors périmètre ignorées',async()=>{
    online=true;const response=await request(base+'rendu%20jalon1/jalon-1.html?test=1');assert.equal(response.status,200);assert.equal(networkCalls.at(-1).cache,'no-store');
    assert.equal(await request('https://example.org/autre'),null);assert.equal(await request('https://raphromage.github.io/autre-site/index.html'),null);assert.equal(await request(base+'rendu%20jalon1/jalon-1.html','POST'),null);
  });
  const summary={date:new Date().toISOString(),type:'automatisé Node.js — manifeste, actifs et service worker en réseau simulé',passed:reports.filter(r=>r.status==='réussi').length,failed:reports.filter(r=>r.status!=='réussi').length,total:reports.length,results:reports};
  for(const r of reports)console.log(r.status+' | '+r.name+(r.message?' | '+r.message:''));
  console.log('BILAN PWA : '+summary.passed+'/'+summary.total);console.log('RESULTATS_JSON='+JSON.stringify(summary));if(summary.failed)process.exitCode=1;
})().catch(error=>{console.error(error);process.exitCode=1;});
