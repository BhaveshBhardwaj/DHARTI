# SRS Chapter 18: Navigation View Modes, Universal Hindi Localization & Executive Presentation System

## 1. Feature Identifier & Metadata
- **Requirement IDs:** `FR-NAV-MODE-01`, `FR-I18N-UNI-02`, `FR-UI-CARD-01`, `FR-AI-VOICE-03`, `FR-TOOLS-POPUP-01`
- **Modules:** `web/js/nav_mode_controller.js`, `web/js/i18n.js`, `web/js/dharini_assistant.js`, `web/index.html`, `web/css/styles.css`
- **Version:** v0.29.0
- **Status:** Production Verified

---

## 2. Business Context & Evaluator Ergonomics
During competitive SIH evaluations and executive ministry reviews, two major barriers prevent full appreciation of complex government control planes:
1. **Cognitive Saturation:** Showing 9 sprawling tabs with hundreds of data points causes evaluators to lose the winning narrative thread within the tight 3-5 minute presentation window.
2. **Visual Monotony:** Flat white boxes create visual fatigue and obscure the high-stakes evidentiary hierarchy.
3. **Incomplete Localization:** National digital public infrastructure must seamlessly operate in official Indian languages (Schedule 8) without linguistic fragmentation or cluttered script rendering.

---

## 3. Functional Requirements

### 3.1 FR-NAV-MODE-01: Navigation View Modes & SIH Winning Pitch Tour
- **R1.1 Four Operational Perspectives:**
  - `🏆 SIH Winning Pitch (3-Min Guided Tour)`: Features a sequential, 5-step storyboard highlighting the core breakthrough narrative.
  - `🏛️ Executive MoRTH Ministry`: Dynamically filters the tab navigation to high-level strategic modules (`project-tracker`, `cockpit`, `pci`, `mis`), suppressing developer testing tools.
  - `⚖️ Statutory & Legal (CALA)`: Focuses on statutory acquisition workflows, Section 3A/3D/3G notices, and Section 25 lapse clocks.
  - `🔬 All 9 Modules (Full Control Plane)`: Full unfiltered engineering cockpit.
- **R1.2 5-Step Guided Storyboard Navigation:**
  - `Step 1`: Corridor Selection (`NE-7 Bengaluru-Chennai`, 71.0 km alignment).
  - `Step 2`: The Broken Highway (Physical carriageway fracture gap at Ch 29+500).
  - `Step 3`: Unmask P-118 Legal Stay (High Court WP 4021/2023 injunction and ₹4.5 Cr frozen escrow).
  - `Step 4`: 1-Click Paving Unlock (Real-time fracture seal and animated PCI jump from 41.7% to 100.0%).
  - `Step 5`: Tamper-Proof Cryptographic Seal (Sub-meter DGPS Trimble R12 coordinates & SHA-256 seal).
- **R1.3 Navigation Controls:** Dedicated `[◀ Previous]`, `[Next Step ▶]`, and `[⚡ Jump Here]` controls with animated active step rings.

### 3.2 FR-I18N-UNI-02: Universal Dynamic Hindi Translation & Typography
- **R2.1 Universal DOM Translator:** Translates 100% of visible frontend elements including navigation tabs, corridor selectors, The Broken Highway metrics, scraper categories, action buttons, status pills, and tables.
- **R2.2 Lossless Reversibility:** Caches original English text in `data-en-text` attributes to guarantee instant, lossless toggling between English and हिन्दी.
- **R2.3 De-Cluttered Typography:** Enforces `Mukta` and `Noto Sans Devanagari` typography with expanded vertical line-height (`1.55`) and character spacing (`0.15px`) to prevent Devanagari matras from feeling congested.

### 3.3 FR-AI-VOICE-03: NICCI Language-First Splash & Phonetic Speech Normalization
- **R3.1 Language-First Splash Screen:** Step 1 requires language selection via 6 native interactive pills (English, हिन्दी, ਪੰਜਾਬੀ, தமிழ், मराठी, తెలుగు) prior to officer name entry, updating all prompts and placeholders in real time.
- **R3.2 Phonetic Speech Normalizer:** Automatically normalizes Indian technical acronyms and currency figures for natural regional TTS pronunciation:
  - `NE-7` → `एन ई सात एक्सप्रेसवे` (Hindi) / `N. E. 7 expressway` (English)
  - `₹4.5 Cr` → `4.5 करोड़ रुपये` (Hindi) / `4.5 crore rupees` (English)
  - `WP 4021/2023` → `रिट याचिका संख्या 4021 बटा 2023`
  - `RFCTLARR` → `भूमि अधिग्रहण कानून`
  - `PCI` → `पी सी आई भौतिक निरंतरता सूचकांक`
  - `NICCI` → `निक़्क़ी`
- **R3.3 Prominent Floating Widget:** Enlarged callout pill (`8px 18px`, `0.84rem`) and circular avatar FAB (`76px × 76px`).

### 3.4 FR-UI-CARD-01: Executive 100x Elevated Card System Across All 9 Panels
- **R4.1 Elevated Visual Hierarchy:** All card containers across all 9 panels are elevated with deep navy top borders (`3.5px solid #002147`), soft multi-layer drop shadows (`0 4px 18px rgba(0, 33, 71, 0.07)`), and 12px rounded geometry.
- **R4.2 Executive Card Headers:** Structured gradient header strips (`#f8fafc` to `#f1f5f9`) with crisp divider borders and icon badges.
- **R4.3 Readable Alternating Tables:** Alternating shaded rows (`#ffffff` / `#f8fafc`) with 10px 14px cell padding to eliminate table clutter.

### 3.5 FR-TOOLS-POPUP-01: Executive Tools Pop-up Command Menu
- **R5.1 Expanded 440px Panel:** Converts compact header dropdown into a high-visibility pop-up card panel with deep navy header and 3 large interactive cards.
- **R5.2 Module Presentation:** Highlights Award Calculator, Kisan Seva Portal, and Live Connect with custom pastel icon badges, statutory tags, and `"Launch ↗"` action links.

---

## 4. Verification & Invariant Proof
- **Zero Invariant Breakage:** All 7 core architectural invariants remain strictly enforced.
- **Pure JavaScript Interoperability:** All scripts pass zero-warning syntax validation (`node -c`).
