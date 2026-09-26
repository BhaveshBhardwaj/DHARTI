/**
 * DHARTI - Service Worker for Mobile PWA & Offline Evidentiary Demonstration
 * Version: 0.32.17
 *
 * Strategies:
 * 1. Network-first with cache fallback for all HTML, CSS, JS, and live data.
 *    Ensures fresh, updated code is served immediately when connected.
 * 2. Offline fallback to cache when disconnected.
 */

const CACHE_NAME = 'dharti-vault-v0.32.17';

const PRECACHE_URLS = [
  './',
  './index.html',
  './css/styles.css',
  './js/app.js',
  './js/award_calculator.js',
  './js/kisan_portal.js',
  './js/dashboard_charts.js',
  './js/project_tracker.js',
  './js/role_dashboard.js',
  './js/map_view.js',
  './js/explanatory_engine.js',
  './js/document_proof_modal.js',
  './js/dharini_assistant.js',
  './js/i18n.js',
  './js/pwa_installer.js',
  './data/i18n.json',
  './data/live_scraped_evidence.json',
  './assets/chartjs/chart.umd.min.js',
  './assets/leaflet/leaflet.js',
  './assets/leaflet/leaflet.css',
  './assets/emblem_of_india.svg',
  './assets/nicci_avatar.jpg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './manifest.json'
];

// Install Event: Pre-cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[DHARTI SW] Pre-caching offline application shell...');
      return cache.addAll(PRECACHE_URLS);
    }).then(() => self.skipWaiting())
  );
});

// Activate Event: Clean up stale caches & claim clients immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('[DHARTI SW] Removing obsolete cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: Network-first for everything to eliminate stale cache regressions
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Ignore non-GET requests or external extensions
  if (event.request.method !== 'GET' || !url.protocol.startsWith('http')) {
    return;
  }

  // Network-first with cache fallback
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
        }
        return networkResponse;
      })
      .catch(() => {
        console.warn('[DHARTI SW] Serving cached fallback for:', url.pathname);
        return caches.match(event.request);
      })
  );
});
