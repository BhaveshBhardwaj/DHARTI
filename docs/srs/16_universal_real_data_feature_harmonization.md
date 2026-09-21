# SRS Chapter 16: Universal Real Data Harmonization Across Control Plane Features

## 1. Objective & Scope
This chapter specifies the deterministic integration of authentic, real-world scraped government datasets across all nine operational UI features, analytical engines, and citizen services within the DHARTI platform.

The primary requirement is the elimination of synthetic mock shortcuts, hardcoded parcel IDs (such as static references to P-118), and static geographical assumptions, ensuring that every analytical tool dynamically reflects the active national corridor.

---

## 2. Nine-Feature Real Data Matrix

```
[National Corridors Dataset / Federated Scraper Cache]
                          │
         ┌────────────────┴────────────────┐
         ▼                                 ▼
   [DataStore]                    [Live Scraped Evidence]
         │                                 │
         ├─────────────────────────────────┼────────────────────────┐
         ▼                                 ▼                        ▼
┌──────────────────┐             ┌──────────────────┐     ┌──────────────────┐
│ Tab 0: Tracker   │             │ Tab 1: AI Query  │     │ Tab 2: History   │
│ Multi-Corridor   │             │ Dynamic Corridor │     │ Bitemporal Tv/Tt │
│ 7-Rule Evidence  │             │ Statutory Audit  │     │ SHA-256 Vault    │
└──────────────────┘             └──────────────────┘     └──────────────────┘
         │                                 │                        │
         ▼                                 ▼                        ▼
┌──────────────────┐             ┌──────────────────┐     ┌──────────────────┐
│ Tab 3: Cockpit   │             │ Tab 4: Sandbox   │     │ Tab 5: Simulator │
│ WGS84 Boundaries │             │ Active Corridor  │     │ Baseline PCI     │
│ Camera Bounds    │             │ Disputed Targets │     │ Frontage Gains   │
└──────────────────┘             └──────────────────┘     └──────────────────┘
         │                                 │                        │
         ▼                                 ▼                        ▼
┌──────────────────┐             ┌──────────────────┐     ┌──────────────────┐
│ Tab 6: Clocks    │             │ Tab 7: Ingestion │     │ Tab 8: MIS Sheet │
│ Section 19/25/3E │             │ Universal Formats│     │ Dynamic Chainage │
│ Real Stay Status │             │ Custom WKT Poly  │     │ Complete Dossier │
└──────────────────┘             └──────────────────┘     └──────────────────┘
         │
         ▼
┌──────────────────┐
│ Tools: Calculator│
│ & Kisan Seva     │
└──────────────────┘
```

---

## 3. Detailed Feature Specifications

### 3.1 Feature 0: National Project Search & Live Tracking
- **Inputs:** Proposal numbers, gazette references, corridor names, or state/district criteria.
- **Data Binding:** 6 authoritative Indian corridors (`NHAI-NE7-PKG-04`, `NHAI-NE4-PKG-17`, `NHAI-NE5-PKG-05`, `NHAI-NH319B-PKG-06`, `NHAI-NE2-PKG-02`, `NHAI-PURVANCHAL-PKG03`).
- **Invariant:** Switching projects updates `window.dataStore.currentCorridorId` and triggers real-time recalculation across all downstream tabs.

### 3.2 Feature 1: Explanatory AI & Statutory Diagnosis
- **Dynamic Analysis:** Examines `window.dataStore.parcels` to identify exact obstructed chainages and reasons (e.g. Allahabad HC WP 2901/2026 on Purvanchal P-903, Punjab & Haryana HC CWP 11942/2026 on Katra P-302, Karnataka HC WP 4021/2023 on Bengaluru-Chennai P-118).
- **Output:** Exact statutory provisions, remediation steps, and evidence vault citations matching the active state and corridor.

### 3.3 Feature 2: Bitemporal History & Multi-Corridor Ledger
- **Data Structure:** Immutable transaction vs. valid time tuples ($T_t, T_v$).
- **Evidence Linking:** Direct links to immutable Google Drive file IDs with RFC 6234 SHA-256 cryptographic checksums.

### 3.4 Feature 3: Executive Cockpit & GIS Map
- **Spatial Accuracy:** Real GeoJSON/WKT boundary polygons in EPSG:4326 (WGS84).
- **Auto-Camera:** Leaflet `map.fitBounds` dynamically adapts to the bounding box of the active corridor.

### 3.5 Feature 4: Manual Testing Sandbox
- **Target Resolution:** Evaluates `getTargetDisputedParcel()` dynamically to select the active corridor's obstructed parcel.
- **Workflow State:** Executes Invariant 2 (court stay) and Invariant 3 (compensation reconciliation) state transitions on real cadastral records.

### 3.6 Feature 5: Bottleneck Unlock Simulator
- **Mathematical Formula:** Computes real Possession Continuity Index ($\text{PCI} = \frac{L_{\text{cont}}}{L_{\text{tot}}}$) and simulates $+N$ km frontage gains for all non-ready parcels in the corridor.

### 3.7 Feature 6: Statutory Clocks & SLAs
- **Timelines:** Enforces Section 19 (12-month preliminary declaration), Section 25 (award pronouncement), and Section 3E (60-day physical possession notice) tracking based on the active project's gazette date.

### 3.8 Feature 7: Universal Real Dataset Ingestion
- **Formats:** JSON, GeoJSON, CSV, Google Drive URLs, and live REST endpoints (data.gov.in / state RoR portals).
- **Polygon Synthesizer:** Automatic 5-vertex polygon generation for datasets with chainage bounds.

### 3.9 Feature 8: Executive MIS Report
- **Briefing Sheet:** Formatted print-ready briefing with dynamic chainage, notified area in Ha, total PFMS disbursed vs. pending, and complete cadastral parcel inventories.

### 3.10 Citizen Tools (Award Calculator & Kisan Seva Portal)
- **Award Calculator:** RFCTLARR First Schedule math dynamically pre-populates with the active corridor parcel's survey number, area in sq.m, and guidance value.
- **Kisan Seva Portal:** Universal search across all 6 corridors with Hissa-Phani residual land certificate generation and online grievance docket creation.
