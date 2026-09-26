# SRS Chapter 17: Physical Corridor Continuity (PCI) Ribbon & Officer-First Interface

## 1. Feature Identifier & Metadata
- **Requirement IDs:** `FR-UI-PCI-01`, `FR-UI-PCI-02`, `FR-UI-ROLE-01`, `FR-AI-NICCI-02`
- **Module:** Web Client Presentation & Interactive Decision Support (`web/index.html`, `web/js/project_tracker.js`, `web/js/dharini_assistant.js`, `web/css/styles.css`)
- **Version:** v0.28.0
- **Status:** Production Verified

---

## 2. Business Context & Problem Statement
Prior to v0.28.0, the Project Physical Contiguity Index (PCI) was represented solely through numeric badges, progress bars, and abstract charts. While technically accurate ($PCI = \frac{L_{\text{contig\_max}}}{L_{\text{total}}} \times 100$), government decision-makers (CALA, MoRTH Secretary, Project Directors) could not instantly perceive the physical impact of a single contested parcel fracturing an entire national expressway.

Furthermore, user testing identified two operational frictions:
1. In the Officer Role Switcher modal, excessive descriptive text and secondary badges cluttered the dialog, forcing high-level officials to scroll.
2. The NICCI AI Assistant synthesized speech on initial page load, which could interrupt executive presentations unless explicitly opened.

---

## 3. Functional Requirements

### 3.1 FR-UI-PCI-01: Physical Asphalt Highway Ribbon & Fracture Diagnostics
- **R1.1 Tarmac Carriageway Visualizer:** Directly underneath the National Corridor quick-pills, render a high-fidelity 124px asphalt carriageway featuring concrete shoulder barriers, continuous yellow curbs, dual white divider lines, and directional traffic flow indicators.
- **R1.2 Segmented Contiguity Representation:**
  - *Paved Continuously (Left Section):* Green-glowing asphalt reflecting contiguous construction-ready parcels with physical chainage (e.g., `Ch 0+000` to `Ch 29+500`).
  - *Critical Fracture Gap (Center Blockade):* Distinct jagged asphalt breach styled with high-contrast hazard striping, flashing warning beacons, barricades, and court stay tags (`P-118: WP 4021/2023 | ₹4.5 Cr Escrow`).
  - *Isolated Right Carriageway:* Isolated paved stretch that remains unusable due to lack of frontage connection (`Ch 30+700` to `Ch 71+000`).
- **R1.3 Live Telemetry HUD:** Four real-time monitoring cards displaying:
  1. *Corridor Chainage:* Total surveyed length in kilometers.
  2. *Active Bottleneck:* Identification of the critical stay order or forest hurdle.
  3. *Escrow Locked:* Value of compensation funds deposited in court escrow.
  4. *Physical Contiguity Index (PCI):* Live calculated contiguity percentage.

### 3.2 FR-UI-PCI-02: 1-Click Live Paving & Frontage Unlock Simulator
- **R2.1 Instant Simulation Execution:** Clicking `"⚡ Simulate Paving Unlock"` animates the removal of hazard barricades, bridges the fractured tarmac with fresh paved asphalt, and connects the isolated corridor segment in real time.
- **R2.2 Continuous Mathematical Count-Up:** The PCI metric card dynamically counts up from current contiguity (e.g., 41.7%) to 100.0% with green visual confirmation.
- **R2.3 Reversible State:** The operator can toggle back to inspect the original fractured state at any time without page reload.
- **R2.4 Multi-Corridor Synchronization:** Fully synchronized across all 6 national corridors (Bengaluru-Chennai, Delhi-Mumbai, Delhi-Amritsar-Katra, Varanasi-Ranchi-Kolkata, Eastern Peripheral, Purvanchal).

### 3.3 FR-UI-ROLE-01: Officer-First Role Switcher Modal
- **R3.1 Executive Presentation:** Role modal cards present prominent, bold headings (1.18rem, 900-weight) for each officer persona (Competent Authority CALA, MoRTH Secretary, State Revenue Dept, NHAI Project Director, CAG Performance Auditor).
- **R3.2 Zero Clutter:** Sub-descriptions and auxiliary tag pills are suppressed to enable immediate, decisive role selection without cognitive overload.

### 3.4 FR-AI-NICCI-02: Multi-Language & Controlled Voice Synthesis
- **R4.1 Indian-English Default & Vernacular Selector:** Accurate TTS synthesis utilizing Indian-accented English (`en-IN`) voices (Heera, Neerja, Veena) alongside 5 vernacular languages (हिन्दी, ਪੰਜਾਬੀ, தமிழ், मराठी, తెలుగు) with automatic voice-matching.
- **R4.2 Non-Intrusive Speech Trigger:** Audio greeting is strictly suppressed on application boot and only executes when the officer explicitly opens the NICCI drawer (`isOpen === true`).
- **R4.3 Compact Floating Pill:** Streamlined floating callout pill with non-disruptive padding and high-contrast typography.

---

## 4. Verification & Invariant Adherence
- **Invariant 1 (Real Data Consistency):** Ribbon metrics strictly reflect parcel geometries and legal statuses from `live_scraped_evidence.js` and `data_store.js`.
- **Invariant 2 (Bitemporal Non-Destruction):** Simulation state is purely client-side and does not alter canonical immutable event logs.
