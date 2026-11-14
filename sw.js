// Minimaler Service Worker, damit Chrome die Startseite als App installieren kann.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('fetch', () => {});
