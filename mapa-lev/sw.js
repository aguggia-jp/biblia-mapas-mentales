// Service Worker · Levítico
const CACHE_NAME = 'levitico-mapa-v3';
const ASSETS = ['../common.css', 'data.js', 'data-nodes-1.js', 'data-nodes-2.js', 'data-comments.js', 'data-original-texts.js', '../mapa-exo/app.js', './', './index.html', './manifest.json',];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return; e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const copy = res.clone(); caches.open(CACHE_NAME).then(c => c.put(e.request, copy)); return res; }).catch(() => caches.match('./index.html')))); });
