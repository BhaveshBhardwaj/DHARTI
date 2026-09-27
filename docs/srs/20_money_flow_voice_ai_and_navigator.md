# SRS Chapter 20: PFMS Public Money Flow, Indic Voice AI & Priority Navigator
**Requirement Specifications:** FR-FIN-01 to FR-FIN-04, FR-VOICE-01 to FR-VOICE-04, & FR-NAV-01 to FR-NAV-03  
**Status:** Approved Specification  

---

## 1. PFMS Public Money Flow Simulation (FR-FIN-01)
Tracks central capital outlays through the statutory escrow and disbursement conduit using an interactive particle-physics Canvas visualization.

### 1.1 Multi-Stage Conduit Tracking
- **Stage 1 (MoRTH Central Treasury Capex)**: Tracks budgetary allocation for linear infrastructure corridors.
- **Stage 2 (CALA Escrow Account)**: Manages statutory escrow deposits under Section 3H of the National Highways Act 1956.
- **Stage 3 (Landowner Direct Benefit Transfer)**: Verifies electronic fund transfers into Aadhaar-linked bank accounts.

### 1.2 Interactive Escrow Dissolution
- Simulates capital freezing during active High Court injunction stays (e.g. ₹4.50 Cr frozen for Parcel P-118).
- Single-click action simulates Section 3H escrow dissolution, simultaneously unlocking funds for disbursement and releasing linear highway frontage.

---

## 2. NICCI Multilingual Indic Voice AI Assistant (FR-VOICE-01)
Provides an accessible voice interface for revenue officers, auditors, and citizens across multiple regional languages.

### 2.1 Multilingual Parity & Phonetic Normalization
- Supports 6 Indian languages: Hindi (`hi-IN`), Indian English (`en-IN`), Punjabi (`pa-IN`), Tamil (`ta-IN`), Telugu (`te-IN`), and Marathi (`mr-IN`).
- Implements specialized phonetic normalization rules for legal acronyms (RFCTLARR, DGPS, CALA, NHAI, PFMS, ULPIN).
- Implements Gurmukhi Bindi phonetic Romanization to ensure authentic Punjabi audio synthesis across standard browser speech engines.
- Strict female voice priority selecting official civil service voices (`Microsoft Neerja`, `Microsoft Swara`, `Google हिन्दी`).

### 2.2 Kisan Seva Kendra Voice Calling
- Features live telephone call simulation (`📞`) enabling rural farmers to query survey numbers and compensation statuses verbally.

---

## 3. Quick Go-Through Priority Navigator (FR-NAV-01)
Consolidates the platform's primary capabilities into a clean, distraction-free Government of India modal:
- 10 direct module action cards with official vector SVG emblems.
- Two-column responsive layout with zero horizontal overflow and strict text truncation.
- Direct deep routing to Cadastral GIS, Money Flow, Award Calculator, e-Adhigrahan Gateway, and Statutory Flowcharts.
