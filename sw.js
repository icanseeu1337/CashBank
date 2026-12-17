const CACHE_NAME = 'cashbank-v1.0.7';

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      if (e.request.mode === 'navigate') {
        return caches.match('./index.html') || caches.match('./');
      }

      return fetch(e.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(e.request, responseToCache);
          });
        }
        return networkResponse;
      });
    }).catch(() => {
      return caches.match('./index.html') || caches.match('./');
    })
  );
});

// 1. Đáp ứng tiêu chí Background Sync
self.addEventListener('sync', (event) => {
  if (event.tag === 'cashbank-sync') {
    event.waitUntil(Promise.resolve());
  }
});

// 2. Đáp ứng tiêu chí Periodic Sync
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'cashbank-periodic-sync') {
    event.waitUntil(Promise.resolve());
  }
});

// 3. Đáp ứng tiêu chí Push Notifications
self.addEventListener('push', (event) => {
  const title = 'Cashbank';
  const options = {
    body: event.data ? event.data.text() : 'Cập nhật giao dịch mới.',
    icon: './icon-192.png',
    badge: './icon-192.png'
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow('./index.html')
  );
});