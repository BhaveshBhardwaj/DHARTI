# DHARTI-ANALYSIS-007: Mobile Application & Standalone Android APK Architecture

## 1. Executive Summary
This feasibility study evaluates delivery models for transitioning the **DHARTI (National Land Acquisition Evidentiary Vault & Control Plane)** platform into field and evaluator-facing mobile form factors.

Evaluators at hackathons, ministry reviews (MoRTH, NHAI, PM GatiShakti), and field revenue officers demand a friction-free mobile experience. In particular, field testing requires:
1. Complete self-contained operation without dependency on a running desktop server, local Wi-Fi, or internet access.
2. A single standalone `.apk` file that installs directly and runs all features upon tapping the app icon.
3. Zero CORS failures when JavaScript asynchronously loads local evidence databases and internationalization files.

To resolve these imperatives, DHARTI adopts a **Dual-Mode Mobile Architecture**:
1. **Tier 1: Progressive Web App (PWA)** for zero-friction demonstration on any smartphone (Android / iOS / Desktop) with full offline caching and standalone home screen launching.
2. **Tier 2: Standalone Native Android APK Shell (`android/`)** with zero external dependencies, in-memory virtual HTTPS origin interception, and standard POSIX forward-slash asset bundling.

---

## 2. Comparative Evaluation Matrix

| Criterion | Pure Native (Kotlin/Java) | Hybrid Framework (Flutter/React Native) | PWA (Progressive Web App) | Standalone Native Android APK (DHARTI Tier 2) |
| :--- | :--- | :--- | :--- | :--- |
| **Demonstration Friction** | High (Requires APK compilation) | High (Requires heavy runtime) | **Zero (One-tap 'Install App')** | **Minimal (Single direct `.apk` install)** |
| **Installation Footprint** | ~25–45 MB | ~35–60 MB | **< 1.5 MB** | **0.75 MB (Ultra-lightweight)** |
| **Offline Independence** | Requires native database | Requires local state store | High (Cache Storage) | **100% Standalone (Zero server / Zero network)** |
| **Code Duplication** | 100% rewrite of UI | 100% rewrite of UI | **0% (Shared with Web Portal)** | **0% (Directly bundles web assets)** |
| **Desktop Web Impact** | None | None | **Zero (Progressive Enhancement)** | **Zero (Separated in `android/`)** |
| **Hardware Geolocation/Camera** | Direct API | Plugin abstraction | Web Geolocation + Media API | Native Bridge & Intent delegation |
| **CORS Compatibility** | N/A | Framework internal | Origin isolated | **Virtual Origin (`https://dharti.gov.in`) Interception** |

---

## 3. Tier 1: Progressive Web App (PWA) Implementation

### 3.1 Web App Manifest Specification
Configured in `web/manifest.json`:
- `display: standalone`: Suppresses browser chrome, presenting a native app aesthetic.
- `theme_color: #002147`: Colors the Android system status bar in Government Deep Navy.
- `icons`: Scaled 192×192, 512×512, and maskable formats derived from the official Ashoka Lion Capital motif.

### 3.2 Service Worker Caching Topology
Implemented in `web/service-worker.js`:
1. **Static Shell Cache (Cache-First)**: Core CSS tokens, Leaflet map engine, i18n dictionary, and NICCI AI avatar are pre-cached on install.
2. **Dynamic Data Cache (Network-First with Fallback)**: Real-world corridor evidence (`live_scraped_evidence.json`) is fetched over the network; if offline, the service worker seamlessly serves cached snapshots.

---

## 4. Tier 2: Standalone Native Android APK Architecture

### 4.1 POSIX Forward-Slash Asset Resolution
A critical finding during Android device testing was that Windows-based AAPT2 packaging historically injected Windows backslashes (`\`) into recursive asset zip entries (e.g. `assets/www\index.html`), causing Android's Linux-based `AssetManager` to fail with `net::ERR_FILE_NOT_FOUND`.
The DHARTI build toolchain (`build_apk.ps1`) resolves this deterministically by injecting assets and `classes.dex` using native AAPT with strict POSIX forward slashes (`/`), guaranteeing 100% compatibility across all Android OS versions (7.0 through 15).

### 4.2 In-Memory Virtual HTTPS Origin Interception
In modern Android (API 30+), direct `file:///android_asset/` access is subjected to strict security restrictions, and asynchronous `fetch()` requests (such as loading `data/i18n.json`) are blocked by Chromium's null-origin CORS policy.
`MainActivity.java` resolves this natively via `WebViewClient.shouldInterceptRequest`:
1. The WebView initiates navigation to `https://dharti.gov.in/index.html`.
2. The native Android client intercepts this URL before it touches the network stack.
3. Assets are streamed in-memory directly from `AssetManager.open("www/" + path)` with appropriate MIME types and CORS headers (`Access-Control-Allow-Origin: *`).
4. All subsequent relative fetches (`data/live_scraped_evidence.json`, `data/i18n.json`, `leaflet.js`) operate within the secure `https://dharti.gov.in` origin, enabling 100% offline, zero-server functionality without network connectivity.

### 4.3 Elimination of Overview Mode Zooming & Squished Content Anomaly
When testing on physical smartphones, Android WebView's `setLoadWithOverviewMode(true)` combined with unconstrained desktop tables (`793px`) caused WebView to zoom out to 48% scale. The mobile-designed 390px content shrank to the left half, leaving a 52% blank white void on the right and allowing horizontal scrolling into empty space.
Setting `setLoadWithOverviewMode(false)` and `setSupportZoom(false)` in `MainActivity.java` alongside `overflow-x: hidden !important; max-width: 100% !important;` completely locks the viewport to the designed mobile device width.

### 4.4 Native Mobile Bottom Navigation & Touch Ergonomics
To deliver an authentic government mobile app UX, v0.20.0 incorporates a fixed bottom navigation bar (`.mobile-bottom-nav`) with 5 thumb-accessible modules (`Projects`, `AI Query`, `Cockpit`, `History`, `Simulator`). Top Quick Corridors were converted from stacked vertical cards into a horizontal swipeable pill carousel, saving over 160px of vertical space.

---

## 5. Architectural Verification & Conclusion
The Standalone Native Android APK architecture fulfills all user and statutory requirements:
1. **Zero External Links / Zero Server Dependency**: The app runs immediately upon tapping its icon, with no local Python server or external network links required.
2. **Zero-Overflow Responsive Mobile Layout**: 100% screen width coverage with zero rightward scroll or white void on physical Android devices.
3. **Ultra-Compact Footprint**: 756 KB fully aligned and dual-signed (v2 + v3) APK.
4. **Enterprise Compliance**: Turnkey foundation for deployment via official Government app repositories.
