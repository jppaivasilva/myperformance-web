// Cache do aplicativo. Os dados de saúde ficam no armazenamento da sessão autorizada.
const ROOT = self.registration.scope;
const PREFIX = `myperformance:${ROOT}:`;
const VERSION = new URL(self.location.href).searchParams.get('v') || 'current';
const CACHE = `${PREFIX}${VERSION}`;
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'favicon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const manifest = await fetch(new URL('offline-assets.json', ROOT), { cache: 'no-store' });
    if (!manifest.ok) throw new Error('Lista de arquivos offline indisponível');
    const files = [...CORE, ...await manifest.json()].map((path) => new URL(path, ROOT).href);
    await cache.addAll([...new Set(files)]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith(PREFIX) && key !== CACHE).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(ROOT)) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(CACHE);
      return await cache.match(new URL('index.html', ROOT)) ?? Response.error();
    }));
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return await cache.match(request) ?? fetch(request);
  })());
});
