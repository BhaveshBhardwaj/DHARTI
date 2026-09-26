/**
 * DHARTI - Service Worker for Mobile PWA & Offline Evidentiary Demonstration
 * Version: 0.32.31
 *
 * Strategies:
 * 1. Localhost / 127.0.0.1: NEVER intercepts or caches requests, ensuring native,
 *    instant, 100% fresh loading without stale screen or unstyled flash.
 * 2. Remote / Production: Network-first with cache fallback.
 */

const CACHE_NAME = 'dharti-vault-v0.32.33';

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

// Install Event: Activate immediately
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

// Activate Event: Purge all obsolete caches and take control
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          console.log('[DHARTI SW] Purging cache:', cacheName);
          return caches.delete(cacheName);
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: On localhost / 127.0.0.1, NEVER intercept or block requests!
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // If on localhost or 127.0.0.1, do not intercept â€” allow direct native browser fetching!
  if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') {
    return;
  }

  // Ignore non-GET requests or external extensions
  if (event.request.method !== 'GET' || !url.protocol.startsWith('http')) {
    return;
  }

  // Network-First with cache fallback for remote / production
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
        return caches.match(event.request, { ignoreSearch: true });
      })
  );
});

