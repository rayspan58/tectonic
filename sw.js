const CACHE_NAME = 'tectonic-v1';
const FILES_TO_CACHE = [
  './',
  './index.html',
  './header.js',
  './jquery-3.6.1.js',
  './diff1.js',
  './diff2.js',
  './diff3.js',
  './diff4.js',
  './diff5.js',
  './diff6.js',
  './common.js',
  ',/suguru.js',
  './algorithm.js',
  './cookies.js',
  './long-press-event.js',   
  './suguru.dark.css', 
  './favicon.jpg',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
