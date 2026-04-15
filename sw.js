// ===========================
// sw.js — Service Worker
// ===========================

const CACHE_NAME = 'mipwa-v1';

// Archivos a cachear para modo offline
const ARCHIVOS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icon-192x192.png',  // también cachear los íconos
  './icon-512x512.png'
];

// Instalación: guarda archivos en caché
self.addEventListener('install', (event) => {
  console.log('[SW] Instalando...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Archivos cacheados');
      return cache.addAll(ARCHIVOS);
    })
  );
});

// Activación: elimina cachés viejas
self.addEventListener('activate', (event) => {
  console.log('[SW] Activado');
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
});

// Fetch: sirve desde caché, con fallback a red
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);
    })
  );
});
