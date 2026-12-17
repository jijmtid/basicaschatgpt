const prefix = 'calculadora-viajes:' + self.registration.scope + '|';
const version = prefix + 'v1';
const files = ['./','index.html','app.js','style.css','landscape.svg',
  'manifest.webmanifest','180.png','192.png','512.png'];
const urls = files.map(file => new URL(file,self.registration.scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(
    urls.map(url => new Request(url,{cache:'reload'}))
  )));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== version) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  url.search = '';
  if (event.request.method !== 'GET' || !urls.includes(url.href)) return;
  event.respondWith(caches.open(version).then(async cache =>
    (await cache.match(url.href)) || fetch(event.request)));
});
