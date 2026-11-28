const CACHE_NAME = 'arpose-v2.0.0';
const IMAGE_CACHE = 'arpose-images-v2.0.0';

const PRECACHE_ASSETS = [
  '/',
  '/explore',
  '/camera',
  '/saved',
  '/tips',
  '/assistant',
  '/profile',
  '/manifest.json',
  '/icons/icon-192.svg',
  '/icons/icon-512.svg'
];

const OFFLINE_SVG_PLACEHOLDER = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 533" width="400" height="533">
  <rect width="400" height="533" fill="#141414"/>
  <circle cx="200" cy="240" r="44" stroke="#444444" stroke-width="1.5" fill="none"/>
  <circle cx="200" cy="240" r="14" stroke="#666666" stroke-width="1.5" fill="none"/>
  <text x="200" y="320" font-family="monospace" font-size="11" fill="#777777" text-anchor="middle" letter-spacing="2">ARPOSE. OFFLINE</text>
</svg>`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        PRECACHE_ASSETS.map((url) =>
          cache.add(url).catch((err) => {
            console.warn('Pre-cache skipped for', url, err);
          })
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const validCaches = new Set([CACHE_NAME, IMAGE_CACHE]);
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (!validCaches.has(key)) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Never cache external AI endpoints, internal API routes, or non-GET requests
  if (
    url.pathname.startsWith('/api/') ||
    url.hostname.includes('api.groq.com') ||
    url.hostname.includes('api.openai.com') ||
    url.hostname.includes('generativelanguage.googleapis.com') ||
    event.request.method !== 'GET'
  ) {
    return;
  }

  // Cache-first with background refresh (stale-while-revalidate) for images & static icons
  if (
    url.hostname.includes('images.unsplash.com') ||
    url.pathname.startsWith('/icons/') ||
    event.request.destination === 'image'
  ) {
    event.respondWith(
      caches.open(IMAGE_CACHE).then(async (cache) => {
        const cached = await cache.match(event.request);
        if (cached) return cached;
        try {
          const networkResponse = await fetch(event.request);
          if (networkResponse && networkResponse.status === 200) {
            cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        } catch {
          return new Response(OFFLINE_SVG_PLACEHOLDER, {
            headers: { 'Content-Type': 'image/svg+xml' },
          });
        }
      })
    );
    return;
  }

  // Cache-first for Next.js hashed immutable chunks
  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
          }
          return res;
        });
      })
    );
    return;
  }

  // Network-first with cache fallback for HTML pages
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(event.request);
        if (cached) return cached;
        if (event.request.mode === 'navigate') {
          return caches.match('/');
        }
        return new Response('', { status: 504 });
      })
  );
});
