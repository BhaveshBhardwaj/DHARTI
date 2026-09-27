# DHARTI (धरती)
### Digital Hybrid Architecture for Real-Time Infrastructure & Land Acquisition Control Plane
**Smart India Hackathon (SIH) · Problem Statement ID: 26016**  
*Ministry of Rural Development (MoRD) · Department of Land Resources (DoLR) · Ministry of Road Transport & Highways (MoRTH) · National Highways Authority of India (NHAI)*

---

[![GitHub Repo - ShubhiDixit09/DHARTI.](https://img.shields.io/badge/GitHub-ShubhiDixit09%2FDHARTI.-002147.svg?style=flat&logo=github)](https://github.com/ShubhiDixit09/DHARTI.)
[![Core Engine](https://img.shields.io/badge/Core%20Engine-C%2B%2B17%20%2F%20C%2B%2B20-ea580c.svg?style=flat&logo=c%2B%2B)](include/dharti/)
[![Control Plane DB](https://img.shields.io/badge/Control%20Plane-Neon%20PostgreSQL%20%2B%20PostGIS-0284c7.svg?style=flat&logo=postgresql)](scripts/init_neon_db.py)
[![Evidence Vault](https://img.shields.io/badge/Evidence%20Vault-Google%20Drive%20API%20v3-059669.svg?style=flat&logo=googledrive)](scripts/gdrive_client.py)
[![PWA & Android APK](https://img.shields.io/badge/Mobile-PWA%20%2B%20Native%20APK-16a34a.svg?style=flat&logo=android)](web/manifest.json)
[![Compliance](https://img.shields.io/badge/Statutory-RFCTLARR%202013%20%7C%20NH%20Act%201956-d97706.svg?style=flat)](docs/srs/)
[![Test Suite](https://img.shields.io/badge/Verification-100%25%20Deterministic%20Pass-10b981.svg?style=flat)](tests/cpp/)

---

## ️ Executive Summary

Linear infrastructure mega-projects (Expressways, High-Speed Rail, Freight Corridors) in India frequently suffer from multi-year delays and multi-thousand-crore cost escalations due to **fragmented, non-continuous land acquisition**. A corridor might be 95% acquired by area, yet rendered **0% usable** because critical 100-meter parcels remain contested in High Court litigation, stalled in environmental clearance, or held back by unmapped Social Impact Assessment (SIA) claims.

**DHARTI (धरती)** is India's first **Evidence-Backed National Land Acquisition Evidentiary Vault & Control Plane**. It re-engineers statutory land acquisition from an opaque paper bureaucracy into an **automated, high-performance mathematical control system** powered by a native **C++17 Engine**, a **Neon PostGIS Control Plane Database**, an immutable **Google Drive Evidence Vault**, and an authoritative **Government of India Executive Cockpit**.

---

## The Five Non-Negotiable Invariants

| # | Invariant | Statutory & Engineering Guarantee |
|---|---|---|
| **INV-1** | **Cryptographic Provenance** | Every gazette notification, revenue sketch, and bank advice is hashed with **RFC 6234 SHA-256** upon receipt. No record enters the control plane without immutable evidence. |
| **INV-2** | **Bitemporal History** | Full separation of **Valid Time** (when a legal event occurred in the real world) and **Transaction Time** (when it was recorded). Eliminates retroactive record manipulation. |
| **INV-3** | **Physical Continuity Invariant (PCI)** | Land is mathematically measured as a **continuous frontage chainage $[K_{\text{start}}, K_{\text{end}}]$**. Paving tenders cannot be awarded unless continuous unsevered possession exceeds the statutory threshold. |
| **INV-4** | **No-Family-Invisible SIA Protection** | RFCTLARR Section 16(1) circuit breaker: Award declarations (Sec 23/3G) are **hard-blocked** if any vulnerable or landless tenant family identified in the SIA census remains unmapped. |
| **INV-5** | **15-Day Statutory Grievance SLA** | Time-locked statutory clocks for CALA quasi-judicial hearings under Section 15(2) and Section 3C with automated escalation alerts to District Magistrates. |

---

## ️ High-Level System Architecture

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

## Comprehensive Platform Capabilities & Features

DHARTI unifies all aspects of linear land acquisition across statutory bodies, revenue collectors, project directors, and citizens:

### 1. ️ "The Broken Highway" PCI Visual Ribbon & 1-Click Paving Unlock
- Real-time linear highway ribbon that visually maps every single linear meter of the corridor (Km 0.0 to Km 12.0).
- Color-coded possession statuses: 
  -  **Green**: Acquired, fully possessed, and evidence-ready.
  -  **Amber**: Quarantined by the 7-Rule Evidence Gate (disputed/missing docs).
  -  **Red**: Severe bottleneck / High Court injunction stay order (Parcel P-118, Km 5.0 to 6.5).
- **Interactive 1-Click Paving Unlock**: With a single button click, resolves the stay order via Section 3H Escrow Dissolution; the road ribbon turns green, continuous frontage jumps live from **41.7% to 100.0%**, and a road paving machine animation sweeps through the corridor.

### 2.  Animated Public Money Flow (PFMS ₹800 Cr Particle Physics Sankey)
- Interactive HTML5 Canvas Sankey diagram tracking **₹800 Crore Central Infrastructure Outlay**.
- Visualizes the complete financial journey across 3 statutory stages:
  1. `MoRTH Treasury Capex Allocation`
  2. `CALA Devanahalli Escrow Account`
  3. `Direct Benefit Transfer (DBT) to Verified Landowners`
- **Real-time Particle Flow**: Animated glowing particles flow dynamically through the financial conduit.
- **Escrow Lockup Simulation**: Visually highlights ₹4.50 Crore frozen in escrow due to High Court stay WP 4021/2023.
- **Instant Escrow Dissolution**: A live action button immediately releases the locked escrow funds and dispatches DBT payments to 28 farmer bank accounts in real time.

### 3. ️ Cadastral GIS Alignment Map (Sub-Meter Revenue Polygons)
- High-performance Leaflet GIS engine rendering authoritative sub-meter WGS84 cadastral plots directly over high-resolution satellite imagery.
- **Multi-Corridor Coverage across 6 National Expressways**:
  1. *Bengaluru-Chennai Expressway (NE-7) Package IV* (Main 12.0 Km demonstration corridor)
  2. *Delhi-Mumbai Expressway (NE-4)*
  3. *Delhi-Amritsar-Katra (NE-5)*
  4. *Varanasi-Ranchi-Kolkata (NH-319B)*
  5. *Eastern Peripheral Expressway (NE-2)*
  6. *Purvanchal Expressway Corridor*
- **Interactive Spatial Beacons**: Glowing orange markers pinpoint contested parcels, stay-order injunctions, and severed frontage.
- **Macro Zoom Navigation**: Single-click All-India overview that smoothly zooms directly to village-level cadastral plots.
- **Native Browser Fullscreen Mode**: Dedicated button to expand the GIS map into an immersive full-window operational mode.

### 4.  RFCTLARR 2013 Statutory Award & Solatium Calculator
- Automated statutory compensation calculation strictly implementing **First Schedule (Sections 26 to 30)** of the RFCTLARR Act 2013:
  - **Base Market Value**: Calculated from registered circle rates and registered stamp-duty sale precedents.
  - **Rural Multiplication Factor**: Automatically scales from $1.0\times$ to $2.0\times$ based on radial distance from urban limits.
  - **100% Solatium**: Mandatory statutory solatium under Section 30(1) (doubling the basic compensation).
  - **12% Additional Market Value Interest**: Under Section 30(3), computed from the date of Section 3A/4 notification to the award date.
  - **Asset Valuation**: Breakdown for standing timber, borewells, farm houses, and crop damages.
- **Printable Form-VII Statutory Award Notice**: Single-click generates a clean, official, itemized award certificate ready for printing or court submission.

### 5.  e-Adhigrahan National Proposal Requisition & Scrutiny Gateway (PS 26016 Core)
- Digital requisition portal implementing PS 26016 Core Requirements 1 & 2.
- Automated **5-Gate Quasi-Judicial Clearance Pipeline**:
  - *Gate 1*: Alignment DPR & PARIVESH Eco-Check (cross-referencing MoEFCC wildlife/forest data).
  - *Gate 2*: SIA Exemption & Section 3A / Section 11 Preliminary Notification.
  - *Gate 3*: Joint Measurement Survey (JMS) & Land Title Concordance.
  - *Gate 4*: Section 3D / Section 19 Final Declaration & Section 23 Award Approval.
  - *Gate 5*: Direct PFMS Compensation Disbursement & Field Possession Handover.
- Interactive submission gateway where requiring agencies can draft, validate, and track proposals through digital scrutiny.

### 6.  Interactive Statutory Process Flowchart Modal
- An end-to-end visual workflow modal displaying the entire acquisition lifecycle across **5 major milestones and 8 regulatory gates**.
- Maps out **4 parallel agency tracks**:
  - *Project Requiring Body* (NHAI/MoRTH)
  - *Revenue Administration* (District Collector & CALA)
  - *Judiciary & Dispute Redressal* (High Court / LARR Authority)
  - *Citizen & Landowner Safeguards* (R&R entitlements & DBT)
- Every node in the flowchart contains interactive deep-link action buttons that immediately open the corresponding tool.

### 7.  NICCI Multilingual Indic Voice AI Legal Assistant
- Dual-engine speech assistant equipped with Speech-to-Text (STT) and Text-to-Speech (TTS).
- Operates in **6 Indian Languages**: Hindi (`hi-IN`), Indian English (`en-IN`), Punjabi (`pa-IN`), Tamil (`ta-IN`), Marathi (`mr-IN`), and Telugu (`te-IN`).
- **Indian Legal Phonetic Normalization**: Specifically corrects pronunciations for complex statutory terms like *RFCTLARR, DGPS, CALA, NHAI, PFMS, ULPIN, Solatium, WP 4021/2023, and P-118*.
- Includes Gurmukhi Bindi phonetic Romanization to ensure native-sounding Punjabi speech on all operating systems.
- **Strict Female Voice Priority**: Automatically matches authoritative Indian female neural voices (`Microsoft Neerja`, `Microsoft Swara`, `Google हिन्दी`).
- Answers questions on Land Acquisition law, court stay precedents, compensation formulas, and survey dockets.

### 8.  WhatsApp Kisan Seva Kendra & Kisan Bot
- Direct touchpoint tailored for rural landowners and farmers.
- **Live Telephone Voice Call Mode (``)**: Farmers can speak directly into the bot using continuous Hindi speech recognition and receive spoken responses.
- **Instant Survey Number Lookup**: Entering a survey number (e.g. Survey No. 101/2A) instantly returns total land area, acquired portion, compensation due, and possession status.
- **Hissa-Phani Residual Land Certificate**: Digital verification and generation of certificates for unacquired residual land parcels.
- **15-Day Statutory Grievance SLA Tracker**: Auto-generates a time-stamped grievance docket with a countdown timer to ensure compliance with statutory hearing timelines.

### 9.  Citizen Self-Service Corner & NyayaBot Legal Workspace
- A unified public transparency and automated legal drafting portal:
  - **Claim Status & Bank Verification Desk**: Allows citizens to check whether their Aadhaar/PAN is linked to PFMS escrow for direct compensation.
  - **CALA Grievance Desk**: Direct portal for filing Section 15(2) and Section 3C objections with a guaranteed 15-day statutory resolution SLA.
  - **NyayaBot AI Legal Document & Petition Drafting**: While NICCI provides conversational voice Q&A, **NyayaBot** operates as an intelligent legal drafting workspace powered by a ReAct-style agent. Instead of manual formatting from scratch, it converts raw case facts and land records into structured legal documents including Section 15(1) objection petitions, compensation dispute applications, stay vacation rejoinders, affidavits, and RTI notices with verified citations and reusable templates.

### 10.  Final MIS Executive Audit Report
- Print-ready official Government briefing dossier.
- Automatically compiles:
  - Corridor physical continuity index and chainage completion.
  - Total compensation budget vs. disbursed funds vs. escrow-locked amounts.
  - Active bottleneck parcels and court injunction summaries.
  - CAG statutory compliance declarations.
- Formatted with dedicated print CSS for single-click clean printing (`Ctrl + P`).

### 11. ️ Custom Dataset Ingestion & Live Connect Suite
- Federated interoperability hub testing real-time connectivity across 4 major sources:
  1. *Open Government Data (OGD India API)*
  2. *Google Drive Immutable Evidence Vault*
  3. *Neon Serverless PostgreSQL + PostGIS Database*
  4. *Custom External REST Gateways*
- Displays real-time ping latency and allows evaluators to input custom JSON/GeoJSON files for schema validation.

### 12.  Quick Go-Through Priority Feature Navigator
- Executive distraction-free launcher located on the bottom-left of the screen (` Quick Go-Through`).
- Opens a clean Government of India modal featuring **10 priority feature cards** with official vector SVG emblems.
- Zero horizontal overflow and instant 1-click redirection to all primary platform modules.

### 13. ️ National Executive Cockpit & 5-Role Persona Switching
- Instant role-based synchronization across 5 official personas:
  1. **Project Director (NHAI PIU)**: Focuses on physical continuous frontage, contractor mobilization, and construction risks.
  2. **CALA / Competent Authority**: Focuses on inquiry hearings, section 3G awards, and statutory notice deadlines.
  3. **Central Ministry / MoRD (DoLR)**: Macro national KPIs, capital outlay deployment, and inter-state tracking.
  4. **State Revenue Department**: Cadastral mutations, RoR/RTC title concordance, and survey verifications.
  5. **CAG / Statutory Auditor**: Cryptographic hash ledger, escrow audits, and payment trace integrity.
- Switching roles instantly recalibrates metrics, banner mandates, and map overlays with zero page reloads.

### 14. ️ 7-Rule Quasi-Judicial Evidence Gate (Accept / Quarantine Engine)
- High-performance verification gate that evaluates every land record across 7 statutory rules:
  - *Rule 1*: Cryptographic SHA-256 hash validation.
  - *Rule 2*: Survey number concordance against State Land Records (Bhoomi/RoR).
  - *Rule 3*: High Court stay order check via e-Courts dockets.
  - *Rule 4*: Forest/Eco-sensitive zone check via PARIVESH.
  - *Rule 5*: PFMS escrow account linking & bank validation.
  - *Rule 6*: Cadastral boundary spatial overlap check.
  - *Rule 7*: Social Impact Assessment (SIA) family inclusion match.
- Automatically marks clean parcels as **ACCEPTED** and sends conflicting records to a quasi-judicial **QUARANTINE** ledger.

### 15.  Pure C++17 Physical Continuity Invariant (PCI) Engine
- Low-level native algorithmic core (`pci_engine.cpp`).
- Performs interval merging on corridor chainages $[K_{\text{start}}, K_{\text{end}}]$ in $O(N \log N)$ time.
- Evaluates total ready chainage versus the longest unbroken continuous run.
- Provides **Bottleneck Unlock Simulation**: Mathematically computes and ranks every bottleneck parcel by the exact linear kilometers of continuous frontage gained upon its resolution.

### 16. ⏱️ Bitemporal Audit Timeline & RFC 6234 Cryptographic Ledger
- Dual-timeline state tracking separating **Valid Time** (when the event occurred on the ground) from **Transaction Time** (when the system recorded it).
- Eliminates retroactive backdating or tampering of government records.
- Every state transition is cryptographically chained using SHA-256 hashes, producing an unbroken audit log for CAG statutory inspectors.

### 17.  Interactive Manual Testing Sandbox & Anomaly Simulator
- Step-by-step interactive testing panel built for evaluators and judges.
- Lets users inject synthetic test anomalies:
  - Invalidate a title deed to trigger Rule 2.
  - File a mock High Court stay order to sever corridor continuity.
  - Attempt an award declaration while leaving an SIA family unmapped.
- Displays real-time diagnostic advisories, field verification checklists, and circuit-breaker activations.

### 18. ‍‍‍ "No-Family-Invisible" Social Impact Assessment (SIA) Engine
- Implements RFCTLARR Section 16(1) statutory protection for vulnerable, landless, and tenant families.
- Automatically cross-checks the SIA baseline census against Section 23 compensation awards.
- If any identified tenant or agricultural laborer family is omitted from rehabilitation packages, the system engages a **hard circuit breaker** blocking award finalization.

### 19.  Dual-Tier Hybrid Storage Architecture (Neon PostGIS + Google Drive Vault)
- **Control Plane Database**: Neon Serverless PostgreSQL with PostGIS extension for spatial queries, parcel boundaries, ULPIN indexes, and bitemporal transaction logs.
- **Immutable Evidence Vault**: Google Drive API v3 structured vault (`dharti_vault/projects/{corridor_id}/{date}/`) holding unmodifiable signed Gazette PDFs, DGPS survey dockets, and bank transaction advices.

### 20.  Python-C++ REST API Server (`scripts/dharti_api_server.py`)
- High-concurrency asynchronous API server bridging native C++ binaries with the web presentation layer.
- Serves live endpoints:
  - `/api/health`: System health and component status.
  - `/api/projects`: Corridor geometries, chainages, and bottleneck metrics.
  - `/api/parcels`: Individual plot ownership, compensation, and legal status.
  - `/api/pci/calculate`: Real-time C++ interval merging calculation.
  - `/api/proposals`: Digital requisition submission and multi-gate scrutiny.

### 21.  Progressive Web App (PWA) & Native Android APK
- Service Worker implementation enabling field revenue officers to access cadastral surveys and parcel records completely offline in remote rural areas.
- Direct download access for the standalone native Android APK package (` APK डाउनलोड करें`) directly from the top navigation bar.

### 22.  GIGW 3.0 Government Design System & Bilingual Accessibility
- Official Ashoka Navy (`#002147`), Indian Saffron (`#ff9933`), and India Green (`#138808`) palette.
- Inter font stack for English UI, Noto Sans Devanagari for Indic text, and JetBrains Mono for ULPINs and hashes.
- Full bilingual parity across English and Hindi with **strictly 1,408 Devanagari characters and zero mojibake**.
- Integrated accessibility font scaling controls (`A-`, `A`, `A+`) and skip-to-main-content navigational anchors.

---

## Tech Stack & Engineering Specifications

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

## Quick Start Guide

### Prerequisites
- Python 3.9 or higher
- Modern Web Browser (Chrome, Edge, Firefox, Brave)
- *Optional (for C++ compilation)*: MinGW-w64 or GCC 11+ with C++17 support

### 1. Clone the Repository
```bash
git clone https://github.com/ShubhiDixit09/DHARTI..git
cd DHARTI.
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

## Repository Directory Structure

```
DHARTI/
├── bin/                                       # Compiled native binaries
│   └── dharti_cli.exe                         # High-performance C++ CLI executable
├── changelogs/                                # Comprehensive chronological change history
│   ├── index.md                               # Catalog index of all 54 version iterations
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

## Authors & Core Team

**DHARTI Project Core Engineering Team**  
Lead Developer: [Shubhi Dixit](https://github.com/ShubhiDixit09)  
Repository: [ShubhiDixit09/DHARTI.](https://github.com/ShubhiDixit09/DHARTI.)  
Smart India Hackathon (SIH) 2026 · Grand Finale Team

---
*Developed under the guidance of Ministry of Rural Development (DoLR) and National Infrastructure Requiring Bodies.*
