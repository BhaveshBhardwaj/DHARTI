# DHARTI Architectural Overview
### Digital Hybrid Architecture for Real-Time Infrastructure & Land Acquisition Control Plane
**Smart India Hackathon (SIH) - Problem Statement ID: 26016**  
*Ministry of Rural Development (DoLR) / Ministry of Road Transport & Highways (MoRTH) / NHAI*

---

## 1. Architectural Style & Core Principles
DHARTI is organized using **Clean Architecture** and **Domain-Driven Design (DDD)** principles to guarantee high modularity, deterministic execution, and statutory compliance:

```
                  +-----------------------------------+
                  |             Interfaces            |
                  |  (Web Cockpit / REST API / CLI)   |
                  +-----------------+-----------------+
                                    |
                                    v
                  +-----------------+-----------------+
                  |       Application Services        |
                  |     (7-Rule Evidence Gate / PCI)  |
                  +-----------------+-----------------+
                                    |
                                    v
                  +-----------------+-----------------+
                  |           Core Domain             |
                  |     (Entities, Models, Invariants)|
                  +-----------------+-----------------+
                                    |
                                    v
                  +-----------------+-----------------+
                  |          Infrastructure           |
                  |  (Neon PostGIS / Drive Vault)     |
                  +-----------------------------------+
```

---

## 2. Directory Structure & Responsibilities

- **`bin/`**: Pre-compiled native high-performance executables (`dharti_cli.exe`).
- **`include/dharti/core/`**: Baseline C++ interfaces (`base.hpp`), health protocols, and the canonical `event_envelope.hpp`.
- **`include/dharti/models/`**: Strongly typed domain models (`parcel.hpp`, `claimant.hpp`, `payment.hpp`, `contradiction.hpp`) and decoupled state machines.
- **`include/dharti/services/`**: C++ domain service headers (`contradiction_engine.hpp`, `sia_inclusion_engine.hpp`, `pci_engine.hpp`).
- **`include/dharti/config/`**: Thread-safe configuration manager (`settings.hpp`).
- **`include/dharti/utils/`**: High-throughput structured logger and utilities (`logger.hpp`).
- **`src/`**: Private C++ implementation source files (`config/settings.cpp`, `utils/logger.cpp`, `services/pci_engine.cpp`).
- **`src/native/`**: Core mathematical algorithms (`pci_engine.cpp`, `contradiction_engine.cpp`, `sia_inclusion_engine.cpp`) and exported C ABI (`dharti_c_api.cpp`).
- **`scripts/`**: Automation, ingestion, and server utilities:
  - `dharti_api_server.py`: High-concurrency threaded Python-C++ REST API server.
  - `gdrive_client.py`: Google Drive API v3 immutable evidence vault manager.
  - `init_neon_db.py`: Neon PostgreSQL + PostGIS schema initializer.
  - `scrape_and_parse_gov_data.py`: Federated portal data extractor.
- **`data/`**: Authoritative real-world administrative datasets (`projects/`, `cadastral/`, `ecourts/`, `pfms/`, `ror/`, `sia/`, `proposals/`).
- **`docs/`**: Living project documentation (`srs/`, `analysis/`, `resources/`).
- **`changelogs/`**: Complete chronological history of all version iterations (`index.md` + incremental logs).
- **`tests/cpp/`**: Automated C++ test suites verifying domain rules.
- **`web/`**: GIGW 3.0 National Executive Control Plane Web Portal (25 integrated JavaScript engines, styles, assets).

---

## 3. High-Performance C++ Core & Deterministic Algorithms

1. **Zero Runtime Overhead**:
   - Zero-overhead data structures (contiguous arrays, stack-allocated intervals, minimal heap allocations).
   - Sub-1.5 millisecond execution latency for corridor-wide interval intersections, continuous frontage calculations, and contradiction evaluations.
2. **Physical Continuity Invariant (PCI) Engine (`pci_engine.cpp`)**:
   - Sorts ready chainages in $O(N \log N)$ time and performs interval merging in a single linear scan $O(N)$.
   - Evaluates total acquired length against longest continuous unsevered possession.
   - Simulates bottleneck priority unlock gains ($\Delta \text{Gain} = \text{Run}_{\text{simulated}} - \text{Run}_{\text{current}}$).
3. **4-Tier Contradiction Detection Engine (`contradiction_engine.cpp`)**:
   - *Severity 1 (Direct Conflict)*: Same survey parcel claimed across conflicting registries.
   - *Severity 2 (Inconsistent Possession)*: Possession date precedes Section 3D declaration.
   - *Severity 3 (Spatial Boundary Overlap)*: PostGIS boundary overlap with eco-sensitive or forest zones.
   - *Severity 4 (Identity/Tenure Mismatch)*: RoR owner name differs from PFMS beneficiary account.
4. **"No-Family-Invisible" SIA Safeguards (`sia_inclusion_engine.cpp`)**:
   - Strictly enforces RFCTLARR Section 16(1) protections for non-titleholders, landless laborers, and tenants.
   - Hard circuit breaker halts Section 23 award generation if any surveyed SIA family is omitted.

---

## 4. Dual-Tier Hybrid Storage Architecture

- **Tier 1: Control Plane Database (Neon Serverless PostgreSQL + PostGIS)**:
  - Stores structured metadata: ULPIN codes, chainage bounds, parcel state enums, and bitemporal transaction logs.
  - PostGIS evaluates sub-meter polygon boundary intersections, spatial buffering, and distance calculations.
  - Scales to zero when idle, ensuring negligible cloud operating cost.
- **Tier 2: Immutable Evidence Vault (Google Drive API v3)**:
  - Serves as an unalterable write-once evidence vault.
  - Holds signed Gazette PDFs, high-resolution DGPS survey dockets, and bank transaction advices.
  - Organized strictly by corridor and date: `dharti_vault/projects/{corridor_id}/{date}/{sha256}.pdf`.

---

## 5. 7-Rule Quasi-Judicial Evidence Gate

Every ingested land record passes through a 7-rule gate before entering the ledger:
1. *Rule 1 (Cryptographic Hash)*: RFC 6234 SHA-256 digest validation.
2. *Rule 2 (Title Concordance)*: State Land Records (Bhoomi / RoR / RTC) ownership cross-check.
3. *Rule 3 (Judicial Stay Orders)*: e-Courts CNR docket and High Court injunction verification.
4. *Rule 4 (Environmental Clearances)*: PARIVESH MoEFCC Stage-I / Stage-II forest compliance.
5. *Rule 5 (Treasury Linking)*: PFMS validated bank account and escrow deposit verification.
6. *Rule 6 (Spatial Integrity)*: Cadastral boundary non-overlap verification.
7. *Rule 7 (SIA Inclusion)*: Social Impact Assessment baseline census matching.

*Passing records are committed to the bitemporal ledger; failing records are quarantined to the legal exception queue with automated notifications to CALA.*

---

## 6. Full Technology Stack Overview

| Layer | System Component | Production Technology | Technical Justification |
| :--- | :--- | :--- | :--- |
| **Presentation / GIS** | Executive Control Plane Cockpit | **HTML5, Vanilla CSS3, Vanilla ES6+ JS, Leaflet.js** | Zero-framework-overhead responsive light theme UI compliant with GIGW 3.0, WKT parcel rendering, and sub-meter cadastral plots across 6 expressways. |
| **Domain Control Plane** | Invariants & State Machines | **Modern C++17 Native Engine (`bin/dharti_cli.exe`)** | Sub-millisecond latency execution, zero memory leaks, decoupled state progression for Parcel, Claimant, Payment, and R&R. |
| **Decision Intelligence** | Corridor PCI & Bottleneck Simulation | **C++17 Introsort & Linear Interval Merging ($O(N \log N)$)** | Sub-1.5ms continuous frontage computation; instantaneous bottleneck ranking and 1-click paving unlock simulation. |
| **Backend API Gateway** | Integrated REST API Server | **High-Concurrency Threaded Python Server (`dharti_api_server.py`)** | Multithreaded TCP socket server with live endpoints (`/api/projects`, `/api/pci/calculate`, `/api/proposals`) bridging C++ CLI binaries. |
| **Financial Engine** | PFMS Public Money Flow | **HTML5 Canvas Particle Physics Sankey** | Real-time particle-stream tracking of ₹800 Cr treasury pipeline (Capex Allocation -> Escrow -> Landowner DBT) with court stay lockup simulation. |
| **Statutory Calculator** | RFCTLARR First Schedule Math | **JavaScript Math Engine + Form-VII Generator** | Deterministic computation of circle rates, rural multiplication factor ($1.0x$ to $2.0x$), 100% Solatium, and 12% additional market interest. |
| **Speech & Multilingual AI**| NICCI Voice AI & WhatsApp Bot | **Web Speech API + Custom Indic Phonetics** | Indian Legal Phonetic Normalization in 6 regional languages (Hindi, English, Punjabi, Tamil, Telugu, Marathi) and WhatsApp voice calling. |
| **Immutable Ledger** | Bitemporal Canonical Event Store | **Append-Only Log with RFC 6234 SHA-256 Hashes** | Preserves dual-axis temporal coordinates ($T_v$ valid time vs $T_t$ transaction time) guaranteeing Invariant 1 and Invariant 2 auditability. |
| **Mobile & Offline** | Offline Field Survey & PWA | **Service Workers + Standalone Android APK** | Zero-network rural field survey resilience with local cadastral map caching and direct APK download support. |
