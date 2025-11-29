const CACHE_NAME = 'avicultura-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
];

// Install event - cache assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch(() => {
        // Ignore errors if assets don't exist yet
      });
    })
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response;
      }

      return fetch(event.request)
        .then((response) => {
          // Don't cache non-successful responses
          if (!response || response.status !== 200 || response.type === 'error') {
            return response;
          }

          // Clone the response
          const responseToCache = response.clone();

          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });

          return response;
        })
        .catch(() => {
          // Return a custom offline page if available
          return caches.match('/index.html');
        });
    })
  );
});

// Lógica de Notificação Push
self.addEventListener('push', (event) => {
  const data = event.data.json();
  const title = data.title || 'Codornas do Sertão';
  const options = {
    body: data.body || 'Você tem uma nova notificação.',
    icon: '/icon-192.png', // Ícone do app
    badge: '/icon-192.png',
    data: {
      url: data.url || '/', // URL para onde o usuário será redirecionado ao clicar
    },
    actions: [
      { action: 'open', title: 'Abrir App' },
      { action: 'launch_production', title: 'Lançar Produção' }, // Exemplo de ação acionável
    ]
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Lógica de clique na Notificação
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  const urlToOpen = event.notification.data.url || '/';

  event.waitUntil(
    clients.openWindow(urlToOpen)
  );
});
