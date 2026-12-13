self.addEventListener('install', function (event) {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  // Network-first passthrough agar data Apps Script selalu real-time
  event.respondWith(fetch(event.request));
});
