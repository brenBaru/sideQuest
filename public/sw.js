/* ============================================================
   SIDEQUEST - Service worker
   Deja abrir la app sin conexión (inicio, estilos, tipografías
   e íconos). Jugar sigue necesitando internet: Firebase no se
   toca. Para forzar que todos bajen una versión nueva, cambiá
   VERSION.
   ============================================================ */
const VERSION = 'v1';
const SHELL = `sidequest-shell-${VERSION}`;
const RUNTIME = `sidequest-runtime-${VERSION}`;
const PRECACHE = [
  '/',
  '/manifest.webmanifest',
  '/favicon.svg',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/fonts/Silkscreen-Regular.woff',
  '/fonts/PixelifySans-Medium.woff',
  '/fonts/CrimsonPro-Regular.woff',
  '/fonts/CrimsonPro-Italic.woff',
  '/fonts/CrimsonPro-Bold.woff',
  '/fonts/Italiana-Regular.woff',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL)
      .then((cache) => Promise.all(PRECACHE.map((u) => cache.add(u).catch(() => undefined))))
      // También se guardan los archivos de la app (/assets/...) que nombra la página de inicio.
      .then(async () => {
        try {
          const html = await (await fetch('/', { cache: 'no-cache' })).text();
          const files = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1]);
          const runtime = await caches.open(RUNTIME);
          await Promise.all(files.map((f) => runtime.add(f).catch(() => undefined)));
        } catch {
          /* sin conexión durante la instalación: se guardan después, a medida que se usan */
        }
      })
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => ![SHELL, RUNTIME].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const cacheFirst = async (request) => {
  const hit = await caches.match(request);
  if (hit) return hit;
  const fresh = await fetch(request);
  if (fresh.ok) (await caches.open(RUNTIME)).put(request, fresh.clone());
  return fresh;
};

const staleWhileRevalidate = async (request) => {
  const cache = await caches.open(RUNTIME);
  const hit = await cache.match(request);
  const update = fetch(request)
    .then((res) => {
      if (res.ok) cache.put(request, res.clone());
      return res;
    })
    .catch(() => hit);
  return hit || update;
};

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  // Firebase y cualquier otro sitio: no se tocan.
  if (url.origin !== self.location.origin) return;

  // Abrir la app: primero la red (así llega la versión nueva); sin conexión, la última guardada.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(SHELL).then((c) => c.put('/', copy));
          }
          return res;
        })
        .catch(() => caches.match('/').then((hit) => hit || Response.error())),
    );
    return;
  }

  // Archivos con huella en el nombre, tipografías e íconos: no cambian, va la copia guardada.
  if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/fonts/') || url.pathname.startsWith('/icons/')) {
    event.respondWith(cacheFirst(request));
    return;
  }

  event.respondWith(staleWhileRevalidate(request));
});
