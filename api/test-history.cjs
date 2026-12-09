'use strict';
// Runs the real renderer with a small DOM simulation; this is not a browser/layout test.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(path.join(__dirname, '../jalon-1.html'), 'utf8');
class Element {
  constructor(tag) { this.tagName = tag; this.children = []; this.attributes = {}; this.dataset = {}; this.className = ''; this.textContent = ''; }
  append(...items) { this.children.push(...items); }
  replaceChildren(...items) { this.children = [...items]; }
  setAttribute(name, value) { this.attributes[name] = value; }
}
const elements = new Map();
const $ = selector => {
  if (!elements.has(selector)) elements.set(selector, new Element('div'));
  return elements.get(selector);
};
const context = vm.createContext({
  document: { createElement: tag => new Element(tag) }, $, selects: Array.from({length:4}, () => ({})),
  peg: color => { const peg = new Element('span'); peg.dataset.color = color; return peg; }
});
const engine = html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const renderer = html.slice(html.indexOf('  function render(state) {'), html.indexOf('  function startGame(options)', html.indexOf('  function render(state) {')));
vm.runInContext(engine + '\nconst game = createGame();\n' + renderer + '\nglobalThis.testGame = game; globalThis.testRender = render;', context);
function verify(state, filled) {
  context.testRender(state);
  const rows = $('#history').children;
  assert.equal(rows.length, 10);
  assert.equal(rows.filter(row => row.className === 'submitted').length, filled);
  assert.equal(rows.filter(row => row.className === 'pending').length, 10 - filled);
  rows.forEach((row, index) => {
    assert.equal(row.children[0].textContent, '#' + (index + 1));
    assert.equal(row.children[1].children.length, 4);
    if (index < filled) {
      assert.deepEqual(row.children[1].children.map(p => p.dataset.color), Array.from(state.history[index].guess));
      assert.ok(row.children[2].children[0].textContent.startsWith(String(state.history[index].result.wellPlaced) + ' '));
    } else {
      assert.equal(row.children[2].textContent, 'Non utilisée');
      assert.ok(row.children[1].children.every(slot => slot.className === 'placeholder'));
    }
  });
}
const game = context.testGame;
const secret = ['rouge','rouge','bleu','vert'];
verify(game.getState(), 0);
verify(game.startGame({secret}), 0);
verify(game.submitGuess(['','','','']), 0);
for (let attempt = 1; attempt <= 10; attempt++) verify(game.submitGuess(['jaune','jaune','jaune','jaune']), attempt);
assert.equal(game.getState().status, 'lost');
verify(game.submitGuess(secret), 10);
verify(game.startGame({secret}), 0);
verify(game.submitGuess(secret), 1);
assert.equal(game.getState().status, 'won');
verify(game.submitGuess(secret), 1);
verify(game.startGame({secret}), 0);
console.log('Réussi : dix lignes au chargement, refus sans remplissage, dix essais, défaite, victoire anticipée, blocage et nouvelle partie (DOM simulé).');
