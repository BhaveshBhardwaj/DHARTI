# DHARTI (धरती)
### Digital Hybrid Architecture for Real-Time Infrastructure & Land Acquisition Control Plane
**Smart India Hackathon (SIH) · Problem Statement ID: 26016**  
*Ministry of Rural Development (MoRD) · Department of Land Resources (DoLR) · Ministry of Road Transport & Highways (MoRTH) · National Highways Authority of India (NHAI)*

---

[![GitHub Repo - BhaveshBhardwaj/DHARTI](https://img.shields.io/badge/GitHub-BhaveshBhardwaj%2FDHARTI-002147.svg?style=flat&logo=github)](https://github.com/BhaveshBhardwaj/DHARTI)
[![GitHub Fork - ShubhiDixit09/DHARTI](https://img.shields.io/badge/Fork-ShubhiDixit09%2FDHARTI-1e3a8a.svg?style=flat&logo=github)](https://github.com/ShubhiDixit09/DHARTI)
[![Core Engine](https://img.shields.io/badge/Core%20Engine-C%2B%2B17%20%2F%20C%2B%2B20-ea580c.svg?style=flat&logo=c%2B%2B)](include/dharti/)
[![Control Plane DB](https://img.shields.io/badge/Control%20Plane-Neon%20PostgreSQL%20%2B%20PostGIS-0284c7.svg?style=flat&logo=postgresql)](scripts/init_neon_db.py)
[![Evidence Vault](https://img.shields.io/badge/Evidence%20Vault-Google%20Drive%20API%20v3-059669.svg?style=flat&logo=googledrive)](scripts/gdrive_client.py)
[![PWA & Android APK](https://img.shields.io/badge/Mobile-PWA%20%2B%20Native%20APK-16a34a.svg?style=flat&logo=android)](web/manifest.json)
[![Compliance](https://img.shields.io/badge/Statutory-RFCTLARR%202013%20%7C%20NH%20Act%201956-d97706.svg?style=flat)](docs/srs/)
[![Test Suite](https://img.shields.io/badge/Verification-100%25%20Deterministic%20Pass-10b981.svg?style=flat)](tests/cpp/)

---

## 🏛️ Executive Summary

Linear infrastructure mega-projects (Expressways, High-Speed Rail, Freight Corridors) in India frequently suffer from multi-year delays and multi-thousand-crore cost escalations due to **fragmented, non-continuous land acquisition**. A corridor might be 95% acquired by area, yet rendered **0% usable** because critical 100-meter parcels remain contested in High Court litigation, stalled in environmental clearance, or held back by unmapped Social Impact Assessment (SIA) claims.

**DHARTI (धरती)** is India's first **Evidence-Backed National Land Acquisition Evidentiary Vault & Control Plane**. It re-engineers statutory land acquisition from an opaque paper bureaucracy into an **automated, high-performance mathematical control system** powered by a native **C++17 Engine**, a **Neon PostGIS Control Plane Database**, an immutable **Google Drive Evidence Vault**, and an authoritative **Government of India Executive Cockpit**.

---

## ⚡ The Five Non-Negotiable Invariants

| # | Invariant | Statutory & Engineering Guarantee |
|---|---|---|
| **INV-1** | **Cryptographic Provenance** | Every gazette notification, revenue sketch, and bank advice is hashed with **RFC 6234 SHA-256** upon receipt. No record enters the control plane without immutable evidence. |
| **INV-2** | **Bitemporal History** | Full separation of **Valid Time** (when a legal event occurred in the real world) and **Transaction Time** (when it was recorded). Eliminates retroactive record manipulation. |
| **INV-3** | **Physical Continuity Invariant (PCI)** | Land is mathematically measured as a **continuous frontage chainage $[K_{\text{start}}, K_{\text{end}}]$**. Paving tenders cannot be awarded unless continuous unsevered possession exceeds the statutory threshold. |
| **INV-4** | **No-Family-Invisible SIA Protection** | RFCTLARR Section 16(1) circuit breaker: Award declarations (Sec 23/3G) are **hard-blocked** if any vulnerable or landless tenant family identified in the SIA census remains unmapped. |
| **INV-5** | **15-Day Statutory Grievance SLA** | Time-locked statutory clocks for CALA quasi-judicial hearings under Section 15(2) and Section 3C with automated escalation alerts to District Magistrates. |

---

## 🏗️ High-Level System Architecture

```mermaid
flowchart TD
    subgraph SOURCES["FEDERATED AUTHORITATIVE DATA SOURCES (15 Portals)"]
        S1["Bhoomi Rashi (MoRTH)"]
        S2["PARIVESH (MoEFCC)"]
        S3["e-Courts High Court Injunctions"]
        S4["PFMS Treasury Compensation"]
        S5["State Land Records (Bhoomi / RoR)"]
        S6["Survey of India CORS DGPS"]
    end

    subgraph INGESTION["C++ FEDERATED COLLECTOR & EVENT ENVELOPE"]
        C1["C++ Multi-Threaded Adapter"]
        C2["Canonical Event Envelope Generator"]
        C3["SHA-256 Cryptographic Hasher"]
    end

    subgraph STORAGE["DUAL-TIER HYBRID STORAGE PLANE"]
        DB["Neon PostgreSQL + PostGIS\n• Parcel Polygons & Chainage\n• Bitemporal Event Store\n• Source Health & Audit Index"]
        VAULT["Google Drive Immutable Vault\n• Signed Gazette PDFs\n• DGPS Survey Sketches\n• Payment Advice Receipts"]
    end

    subgraph GATE["7-RULE QUASI-JUDICIAL EVIDENCE GATE"]
        G1{"Rule Evaluator"}
        G_OK["ACCEPT\nCommitted to Ledger"]
        G_BAD["QUARANTINE\nFlagged to CALA / Legal"]
    end

    subgraph ENGINES["HIGH-PERFORMANCE C++ COMPUTATION ENGINES"]
        E1["PCI Engine: Interval Merging & Frontage Gain Simulation"]
        E2["Contradiction Detection Engine: 4 Conflict Severities"]
        E3["SIA Safeguards Engine: RFCTLARR Section 16/23 Hard Interlock"]
    end

    subgraph INTERFACES["NATIONAL EXECUTIVE PRESENTATION PLANE"]
        UI1["Executive Cockpit & Sub-Meter Cadastral GIS"]
        UI2["The Broken Highway PCI Chainage Ribbon"]
        UI3["PFMS ₹800 Cr Animated Money Flow"]
        UI4["RFCTLARR Award & Solatium Calculator"]
        UI5["e-Adhigrahan 5-Gate Requisition Gateway"]
        UI6["NICCI Multilingual Voice AI Legal Assistant"]
        UI7["WhatsApp Kisan Seva Kendra & Citizen Corner"]
    end

    SOURCES --> INGESTION
    INGESTION --> STORAGE
    STORAGE --> GATE
    GATE -->|Pass| G_OK --> ENGINES
    GATE -->|Fail| G_BAD
    ENGINES --> INTERFACES
```

---

## 🌟 Comprehensive 16-Flagship Feature Matrix

DHARTI unifies all aspects of linear land acquisition across statutory bodies, revenue collectors, project directors, and citizens:

### 1. 🏛️ National Executive Cockpit & Persona Switching
- Multi-persona governance supporting 5 official roles:
  1. **Project Director (NHAI PIU)**: Linear construction frontage, contractor idling risks, continuous chainage.
  2. **CALA / Competent Authority**: Statutory inquiry clocks, section 3G award approvals, hearing dockets.
  3. **Central Ministry / MoRD (DoLR)**: Macro national KPIs, capital outlay deployment, inter-state monitoring.
  4. **State Revenue Department**: Cadastral mutation tracking, RoR concordance, joint survey verification.
  5. **CAG / Statutory Auditor**: Cryptographic ledger integrity, PFMS escrow audits, payment trace.
- Zero-reload instantaneous role synchronization across all cards and map layers.

### 2. 🗺️ Cadastral GIS & All-India Spatial Demarcation
- High-performance Leaflet cadastral GIS rendering sub-meter WGS84 revenue plot boundaries.
- Live geographic coverage across **6 Priority National Expressways**:
  - Bengaluru-Chennai Expressway (NE-7) Package IV (Primary Demonstration Corridor)
  - Delhi-Mumbai Expressway (NE-4) Pkg-12
  - Delhi-Amritsar-Katra (NE-5) Pkg-08
  - Varanasi-Ranchi-Kolkata (NH-319B)
  - Eastern Peripheral Expressway (NE-2)
  - Purvanchal Expressway Corridor
- Dynamic spatial beacons highlighting stay-order injunction zones, title mismatches, and severed frontage.

### 3. 🛣️ "The Broken Highway" PCI Visual Ribbon & 1-Click Paving Unlock
- Real-time chainage ribbon mapping every linear meter from Km 0.0 to Km 12.0.
- Color-coded possession statuses: Evidence-Ready (Green), Inactive / Quarantined (Amber), High Court Stay Severed (Red).
- Interactive **1-Click Paving Unlock Simulator**: Simulates resolving Parcel P-118 High Court stay, demonstrating immediate continuous frontage surge from **41.7% to 100.0%**.

### 4. 🌊 Animated Public Money Flow (PFMS Particle Physics)
- High-fidelity interactive HTML5 Canvas Sankey visualization.
- Tracks **₹800 Crore Central Infrastructure Capital Outlay** through 3 statutory stages:
  1. `MoRTH Treasury Capex`
  2. `CALA Devanahalli Escrow Account`
  3. `Direct Benefit Transfer (DBT) to Verified Landowners`
- Real-time particle animation showing capital lockup (₹4.50 Cr frozen under injunction) and instant escrow dissolution.

### 5. 🧮 RFCTLARR 2013 Statutory Award & Solatium Calculator
- Automated computation engine strictly implementing **First Schedule (Sections 26–30)**:
  - Base Market Value determined via registered circle rates and stamp duty precedents.
  - Rural Multiplication Factor ($1.0\times$ to $2.0\times$ based on distance from urban limits).
  - **100% Solatium** mandate under Section 30(1).
  - **12% Additional Market Value Interest** under Section 30(3) calculated from Section 4/11 notification date.
- Instant generation of printable official **Form-VII Statutory Award Notice**.

### 6. 📝 e-Adhigrahan National Proposal Gateway
- Digital scrutiny portal implementing PS 26016 Core Requirements 1 & 2.
- 5-Gate Quasi-Judicial Clearance Pipeline:
  - *Gate 1*: Alignment DPR & PARIVESH Eco-Check
  - *Gate 2*: SIA Exemption & Section 3A / Section 11 Notification
  - *Gate 3*: Joint Measurement Survey (JMS) & Concordance
  - *Gate 4*: Section 3D / Section 19 Declaration & Section 23 Award
  - *Gate 5*: PFMS Compensation Disbursement & Land Possession Handover

### 7. 🔀 Interactive Statutory Process Flowchart Modal
- Visual end-to-end statutory decision network covering 5 milestones and 8 regulatory gates.
- Displays parallel institutional rails (Project Authority, Revenue Administration, Judiciary, Landowner Welfare).
- 1-click deep routing to relevant statutory tools directly from workflow steps.

### 8. 🤖 NICCI Multilingual Indic Voice AI Legal Assistant
- Dual-mode Voice AI assistant with authoritative Indian Legal Phonetic Normalization.
- Understands and speaks in **6 Indian Languages**: Hindi, English, Punjabi, Tamil, Marathi, and Telugu.
- Strict female voice priority (`en-IN`, `hi-IN`, `Microsoft Neerja`, `Microsoft Swara`, `Google हिन्दी`).
- Answers complex queries on Land Acquisition Act precedents, stay orders, compensation formulas, and RoR mismatches.

### 9. 🌾 Kisan Seva Kendra & WhatsApp Kisan Bot
- Direct farmer touchpoint for rural landowners.
- Live telephone Voice Call Assistance (`📞`) with automatic Hindi speech recognition.
- Instant Survey Lookup, RTC / Hissa-Phani Residual Land Certificate verification.
- Time-stamped grievance docket generation with statutory 15-day SLA tracker.

### 10. 👤 Citizen Self-Service Corner
- 3-in-1 public transparency portal:
  - Claim Status & Bank Account Verification Lookup.
  - Section 15(2) Hearing Request Filing.
  - Multi-lingual chatbot guidance.

### 11. 📋 Final MIS Executive Audit Report
- Print-ready Government briefing dossier.
- Aggregates corridor metrics, financial disbursement summaries, bottleneck analyses, and CAG compliance declarations into an executive document with 1-click browser printing (`Ctrl+P`).

### 12. ☁️ Custom Dataset Ingestion & Live Connect Hub
- Interactive federated connectivity testing suite covering:
  1. Open Government Data (OGD India API)
  2. Google Drive Evidence Vault
  3. Neon PostgreSQL + PostGIS DB
  4. Custom REST Ingestion Gateways
- Real-time ping latency measurement and JSON payload validator.

### 13. 🧪 Statutory Sandbox & Bottleneck Simulator
- Interactive 6-step testing sandbox for evaluators.
- Allows injecting synthetic High Court stay orders, missing RoR records, or environmental disputes to test the 7-Rule Evidence Gate quarantine mechanics.

### 14. ⏱️ Bitemporal Audit Timeline & RFC 6234 SHA-256 Ledger
- Visual state timeline showing record evolution across Valid Time and Transaction Time.
- Monospace delta blocks displaying exact property mutations with unbroken cryptographic hash links.

### 15. 📱 PWA & Native Android APK
- Progressive Web App with offline service worker caching for field revenue officers.
- Standalone Android APK download package directly accessible from the top government bar.

### 16. ⚡ Quick Go-Through Priority Navigator
- Executive launcher consolidating the top 10 flagship tools into a distraction-free, 2-column GoI portal modal with zero horizontal scroll and instant 1-click module redirection.

---

## 💻 Tech Stack & Engineering Specifications

| Layer | Technology | Purpose |
|---|---|---|
| **Core Computation Engine** | C++17 / C++20 | PCI Interval Merging, 7-Rule Evidence Gate, SIA Hard Checks, SHA-256 Hashing |
| **Control Plane Database** | Neon PostgreSQL (Serverless) + PostGIS | Geospatial Polygons, ULPIN Indexes, Bitemporal Event Store, Source Health |
| **Immutable Evidence Vault** | Google Drive API v3 | Gazette PDFs, Geotagged DGPS Photos, Revenue Sketches, Bank Receipts |
| **Backend REST API** | Python 3.10+ (`scripts/dharti_api_server.py`) | High-concurrency async REST endpoints bridging C++ CLI binaries with frontend |
| **GIS & Geospatial Visualization** | Leaflet.js + GeoJSON + CartoDB Satellite Tiles | Sub-meter Cadastral Polygons, Macro Zoom Beacons, Highway Buffer Overlays |
| **User Interface** | Modern Vanilla ES6+ & CSS3 Custom Properties | Inter & Noto Sans Devanagari typography, GIGW 3.0 Government Design System |
| **Speech & Audio AI** | Web Speech Synthesis & Recognition API | Indian Legal Phonetic Normalization across 6 Indic languages |
| **Mobile & Offline** | PWA Service Workers + CacheStorage API | Offline survey caching and standalone Android APK distribution |

---

## 🚀 Quick Start Guide

### Prerequisites
- Python 3.9 or higher
- Modern Web Browser (Chrome, Edge, Firefox, Brave)
- *Optional (for C++ compilation)*: MinGW-w64 or GCC 11+ with C++17 support

### 1. Clone the Repository
```bash
git clone https://github.com/BhaveshBhardwaj/DHARTI.git
cd DHARTI
```

### 2. Launch the Integrated System
Run the unified launcher to start the REST API server and open the Web Cockpit:
```powershell
# On Windows PowerShell
python scripts/dharti_api_server.py 8080
```
Then navigate to: **`http://localhost:8080`**

### 3. Run the Native C++ CLI
Execute the pre-compiled C++ core engine directly against real data assets:
```powershell
.\bin\dharti_cli.exe
```

---

## 🌐 Production Deployment Guide

Deploying DHARTI to production ensures that all evaluators and judges can access the complete platform online with zero configuration:

### Option A: Static Frontend on Vercel / Netlify / GitHub Pages

The frontend operates with complete self-contained data fallbacks, ensuring all 16 features (Cadastral GIS, Money Flow, Award Calculator, NICCI AI, Flowcharts, etc.) function 100% identically even without a live backend:

1. **Deploying on Vercel**:
   - Push repository to GitHub.
   - Import project into [Vercel](https://vercel.com).
   - Set **Root Directory** to `web`.
   - Leave build command blank; output directory is `.`.
   - Click **Deploy**.

2. **Deploying on GitHub Pages**:
   - In GitHub Repository Settings -> **Pages**.
   - Source: Deploy from a branch -> `main` branch -> `/web` folder.
   - Click **Save**. The portal will be live in 60 seconds at `https://<username>.github.io/<repo>/`.

### Option B: Full-Stack Deployment (Frontend + Python-C++ REST API) on Render / Railway

For full API server operation with live `/api/projects`, `/api/pci/calculate`, and `/api/proposals`:

1. **Create `Dockerfile` in root**:
   ```dockerfile
   FROM python:3.11-slim
   WORKDIR /app
   COPY . .
   EXPOSE 8080
   CMD ["python", "scripts/dharti_api_server.py", "8080"]
   ```
2. **Deploy on Render**:
   - Create a new **Web Service** pointing to your repo.
   - Environment: `Python 3`.
   - Start Command: `python scripts/dharti_api_server.py $PORT`.
   - Add environment variables from `.env.example` if connecting to live Neon PostgreSQL or Google Drive.

---

## 📁 Repository Directory Structure

```
DHARTI/
├── bin/                                       # Compiled native binaries
│   └── dharti_cli.exe                         # High-performance C++ CLI executable
├── changelogs/                                # Comprehensive chronological change history
│   ├── index.md                               # Catalog index of all 53 version iterations
│   └── v0.32.53_...md                         # Detailed incremental changelogs
├── data/                                      # Real-world authoritative JSON datasets
│   ├── cadastral/                             # Bhoomi revenue parcel boundaries
│   ├── ecourts/                               # High Court injunction stay dockets
│   ├── pfms/                                  # Treasury payment and compensation records
│   ├── projects/                              # 6 Priority National Highway alignments
│   ├── proposals/                             # e-Adhigrahan digital proposal records
│   ├── ror/                                   # Record of Rights & RTC land titles
│   └── sia/                                   # Social Impact Assessment family census
├── docs/                                      # Living project documentation
│   ├── analysis/                              # 12 Side-by-side technical feasibility analyses
│   ├── resources/                             # Architecture posters and specifications
│   ├── srs/                                   # 18 Modular Software Requirements Specification files
│   └── ARCHITECTURE.md                        # C++ architecture and design patterns
├── include/                                   # C++ Public Header Directory
│   └── dharti/                                # Public API headers
├── scripts/                                   # Automation, ingestion, and server scripts
│   ├── dharti_api_server.py                   # Integrated C++ REST API server
│   ├── gdrive_client.py                       # Google Drive Immutable Vault client
│   ├── init_neon_db.py                        # Neon PostgreSQL + PostGIS schema initializer
│   └── scrape_and_parse_gov_data.py           # Federated portal data scraper
├── src/                                       # C++ Engine implementation
│   ├── config/                                # Environment settings
│   ├── native/                                # Core PCI and contradiction algorithms
│   ├── services/                              # Business logic services
│   └── utils/                                 # High-throughput C++ logging utilities
├── tests/                                     # Automated test suites
│   └── cpp/                                   # C++ core unit tests
└── web/                                       # National Executive Control Plane Web Portal
    ├── css/styles.css                         # GIGW 3.0 Government Design System
    ├── js/                                    # 25 Modular JavaScript applications
    │   ├── app.js                             # Master application orchestration
    │   ├── cadastral_gis.js                   # Sub-meter Leaflet GIS engine
    │   ├── demo_autopilot.js                  # Grand Finale Quick Navigator & Flowcharts
    │   ├── dharini_assistant.js               # NICCI Voice AI Legal Assistant
    │   ├── explanatory_engine.js              # Multilingual intent matcher
    │   ├── kisan_portal.js                    # Kisan Seva Kendra & WhatsApp Bot
    │   ├── money_flow_sankey.js               # PFMS ₹800 Cr Canvas particle flow
    │   ├── proposal_gateway.js                # e-Adhigrahan 5-Gate Requisition Portal
    │   ├── statutory_award_calculator.js      # RFCTLARR First Schedule math engine
    │   └── ...                                # Specialized modules
    └── index.html                             # Single Page Executive Control Plane Portal
```

---

## 🇮🇳 GIGW 3.0 & Digital India Compliance

- **Typography**: Official Inter font hierarchy for English and Noto Sans Devanagari for Indic scripts.
- **Bilingual Accessibility**: 100% parity across English and Hindi interfaces with zero Unicode mojibake (strictly 1,408 Devanagari characters preserved).
- **Accessibility Tools**: Integrated font resizing (`A-`, `A`, `A+`), high-contrast slate borders, skip-to-main-content navigational anchors, and screen-reader accessibility labels.
- **National Colors**: Authentic Ashoka Navy (`#002147`), Indian Saffron (`#ff9933`), and India Green (`#138808`) palette per Department of Land Resources standards.

---

## 👥 Authors & Core Team

**DHARTI Project Core Engineering Team**  
Smart India Hackathon (SIH) 2026 · Grand Finale Team  
Main Repository: [BhaveshBhardwaj/DHARTI](https://github.com/BhaveshBhardwaj/DHARTI)  
Fork Repository: [ShubhiDixit09/DHARTI](https://github.com/ShubhiDixit09/DHARTI)

---
*Developed under the guidance of Ministry of Rural Development (DoLR) and National Infrastructure Requiring Bodies.*
