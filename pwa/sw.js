'use strict';
// Increment this version when changing the offline application shell.
const CACHE_PREFIX = 'mastermind-couleurs:' + new URL('./', self.location.href).pathname + ':';
const CACHE_NAME = CACHE_PREFIX + 'v14';
const BASE = new URL('./', self.location.href);
const SHELL = [
  './', 'index.html', 'rendu%20jalon1/jalon-1.html', 'pwa/manifest.webmanifest', 'pwa/pwa.js',
  'pwa/icons/mastermind.svg', 'pwa/icons/icon-192.png', 'pwa/icons/icon-512.png',
  'pwa/icons/icon-maskable-512.png', 'pwa/icons/apple-touch-icon.png', 'pwa/qr-mastermind.png'
].map(path => new URL(path, BASE).href);
const GAME_URL = new URL('rendu%20jalon1/jalon-1.html', BASE);
const PREVIOUS_GAME_PATH = new URL('jalon-1.html', BASE).pathname;
const ALLOWED = new Set(SHELL.map(url => new URL(url).pathname));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== BASE.origin || !url.pathname.startsWith(BASE.pathname)) return;
  // Older installations may still launch the previous URL.
  if (request.mode === 'navigate' && url.pathname === PREVIOUS_GAME_PATH) {
    const target = new URL(GAME_URL);
    target.search = url.search;
    target.hash = url.hash;
    event.respondWith(Response.redirect(target.href, 302));
    return;
  }
  const testResource = url.searchParams.get('test') === '1'
    || /\/(tests-api\.html|api-contract-checks\.js)$/.test(url.pathname);
  if (testResource) {
    // Teacher/API checks always use the network and never receive a stale offline page.
    event.respondWith(fetch(new Request(request, { cache: 'no-store' })));
    return;
  }
  if (!ALLOWED.has(url.pathname)) return;
  const canonical = new URL(url.pathname, BASE.origin).href;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(canonical, response.clone());
      return response;
    } catch (error) {
      const cached = await cache.match(canonical);
      if (cached) return cached;
      throw error;
    }
  })());
});
