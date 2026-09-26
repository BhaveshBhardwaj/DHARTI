/**
 * DHARTI - i18n Translation & Accessibility Controller
 * Manages English/Hindi localization via JSON dictionaries and
 * dynamic font scaling (A- / A / A+) via CSS custom properties.
 */

const DEFAULT_TRANSLATIONS = {
  en: {
    gov_india: "GOVERNMENT OF INDIA",
    morth_title: "Ministry of Road Transport & Highways",
    nhai_title: "National Highways Authority of India",
    skip_to_main: "Skip to Main Content",
    lang_toggle: "हिन्दी",
    system_title: "DHARTI",
    system_tagline: "National Land Acquisition Evidentiary Vault & Control Plane",
    role_label: "Role / Officer:",
    role_cala: "CALA / Competent Authority (Devanahalli)",
    role_ministry: "Central Ministry / MoRTH",
    role_state: "State Revenue Department (Karnataka)",
    role_piu: "Project Director (NHAI PIU)",
    role_auditor: "CAG / Statutory Auditor",
    tab_tracker: "🏛️ Project Search & Live Tracking (परियोजना खोज)",
    tab_explain: "💡 Explanatory Query & AI Diagnosis",
    tab_history: "⏱️ Bitemporal History & Datasets",
    tab_cockpit: "Executive Cockpit & GIS Map",
    tab_sandbox: "Manual Testing Sandbox",
    tab_pci: "Bottleneck Unlock Simulator",
    tab_clocks: "Statutory Clocks & SLAs",
    tab_custom: "Custom Dataset Ingestion",
    tab_mis: "Executive MIS Report",
    search_title: "Query Project Evidentiary Ledger & Official Portals",
    search_btn: "🔍 Search Ingested Ledger & Evidentiary Vault",
    live_scrape_btn: "⚡ Trigger Real-Time Government Web Scraper",
    simulate_anomaly_btn: "⚠️ Simulate Inconsistent Record (Test 7-Rule Gate)",
    kpi_corridor: "Corridor Length",
    kpi_frontage: "Continuous Frontage (PCI)",
    kpi_area: "Area Notified (Ha)",
    kpi_parcels: "Parcels Handed Over",
    kpi_disbursed: "Compensation Disbursed",
    kpi_stays: "Active Court Stays",
    kpi_households: "Surveyed Households",
    kpi_rnr: "R&R Entitlements",
    map_title: "Interactive Cadastral GIS Alignment Map",
    map_sub: "CRS: EPSG:4326 | Bhoomi Cadastral Vectors",
    inventory_title: "Corridor Parcel Inventory & Title Verification",
    inventory_sub: "Click any parcel to inspect",
    th_pid: "P-ID",
    th_ulpin: "ULPIN",
    th_survey: "Survey No",
    th_chainage: "Chainage",
    th_disburse: "Disbursement",
    th_state: "State Machine",
    th_judicial: "Judicial Status",
    dossier_title: "Parcel Evidence Dossier",
    quick_triggers_title: "Quick Verification Triggers",
    btn_test_handover: "Test Invariant-3 Handover Defense",
    btn_vacate_stay: "Vacate High Court Stay on P-118",
    btn_reconcile_pfms: "Reconcile PFMS Bank Disbursement",
    btn_complete_possession: "Confirm Field Handover → Recalculate PCI",
    footer_managed: "Portal Content Managed by: National Highways Authority of India (NHAI), New Delhi",
    footer_hosting: "Hosting: Neon Cloud PostgreSQL & Google Drive Immutable Vault"
  },
  hi: {
    gov_india: "भारत सरकार",
    morth_title: "सड़क परिवहन एवं राजमार्ग मंत्रालय",
    nhai_title: "भारतीय राष्ट्रीय राजमार्ग प्राधिकरण",
    skip_to_main: "मुख्य सामग्री पर जाएं",
    lang_toggle: "English",
    system_title: "धरती (DHARTI)",
    system_tagline: "राष्ट्रीय भूमि अधिग्रहण साक्ष्य वॉल्ट एवं नियंत्रण कक्ष",
    role_label: "अधिकारी / भूमिका:",
    role_cala: "सक्षम प्राधिकारी / CALA (देवनहल्ली)",
    role_ministry: "केंद्रीय मंत्रालय / MoRTH",
    role_state: "राज्य राजस्व विभाग (कर्नाटक)",
    role_piu: "परियोजना निदेशक (NHAI PIU)",
    role_auditor: "कैग / सांविधिक लेखापरीक्षक",
    tab_tracker: "🏛️ परियोजना खोज एवं लाइव ट्रैकिंग",
    tab_explain: "💡 व्याख्यात्मक प्रश्न एवं AI निदान",
    tab_history: "⏱️ द्वि-कालिक इतिहास एवं डेटासेट",
    tab_cockpit: "कार्यकारी कॉकपिट एवं GIS मानचित्र",
    tab_sandbox: "मैन्युअल परीक्षण सैंडबॉक्स",
    tab_pci: "बॉटलनेक अनलॉक सिम्युलेटर",
    tab_clocks: "सांविधिक घड़ियां एवं SLA",
    tab_custom: "कस्टम डेटासेट अंतर्ग्रहण",
    tab_mis: "कार्यकारी MIS रिपोर्ट",
    search_title: "परियोजना साक्ष्य बही एवं आधिकारिक पोर्टल खोज",
    search_btn: "🔍 अंतर्ग्रहीत बही एवं साक्ष्य वॉल्ट में खोजें",
    live_scrape_btn: "⚡ रीयल-टाइम सरकारी वेब स्क्रैपर चलाएं",
    simulate_anomaly_btn: "⚠️ विसंगति रिकॉर्ड अनुकरण करें (7-नियम गेट परीक्षण)",
    kpi_corridor: "गलियारे की कुल लंबाई",
    kpi_frontage: "सतत अग्रभाग (PCI सूचकांक)",
    kpi_area: "अधिसूचित कुल क्षेत्रफल (हे.)",
    kpi_parcels: "हस्तांतरित पार्सल",
    kpi_disbursed: "संवितरित कुल मुआवजा",
    kpi_stays: "सक्रिय अदालती स्थगन (Stay)",
    kpi_households: "सर्वेक्षित परिवार (SIA)",
    kpi_rnr: "पुनर्वास एवं पुनर्स्थापन (R&R)",
    map_title: "इंटरैक्टिव भूकर GIS संरेखण मानचित्र",
    map_sub: "CRS: EPSG:4326 | भूमि भूकर सदिश",
    inventory_title: "गलियारा पार्सल सूची एवं स्वत्वाधिकार सत्यापन",
    inventory_sub: "निरीक्षण हेतु किसी भी पार्सल पर क्लिक करें",
    th_pid: "पार्सल ID",
    th_ulpin: "ULPIN",
    th_survey: "सर्वेक्षण संख्या",
    th_chainage: "चेनेज (किमी)",
    th_disburse: "मुआवजा संवितरण",
    th_state: "कार्यप्रवाह स्थिति",
    th_judicial: "न्यायिक स्थिति",
    dossier_title: "पार्सल साक्ष्य डोजियर",
    quick_triggers_title: "त्वरित सत्यापन कार्रवाई",
    btn_test_handover: "अपरिपक्व हस्तांतरण निषेध परीक्षण (नियम-3)",
    btn_vacate_stay: "P-118 पर उच्च न्यायालय स्थगन रद्द करें",
    btn_reconcile_pfms: "PFMS बैंक संवितरण समाधान करें",
    btn_complete_possession: "क्षेत्रीय कब्जा प्रमाणित करें एवं PCI पुनर्गणना करें",
    footer_managed: "पोर्टल सामग्री प्रबंधन: भारतीय राष्ट्रीय राजमार्ग प्राधिकरण (NHAI), नई दिल्ली",
    footer_hosting: "मेजबानी: नियॉन क्लाउड पोस्टग्रेएसक्यूएल एवं गूगल ड्राइव अभेद्य वॉल्ट"
  }
};

class I18nManager {
  constructor() {
    this.currentLang = localStorage.getItem("dharti_lang") || "en";
    this.fontScale = parseFloat(localStorage.getItem("dharti_font_scale")) || 1.0;
    this.translations = DEFAULT_TRANSLATIONS;
  }

  async init() {
    // Attempt to load external JSON dictionary if available
    try {
      const res = await fetch("data/i18n.json");
      if (res.ok) {
        const data = await res.json();
        if (data && data.en && data.hi) {
          this.translations = data;
        }
      }
    } catch (e) {
      // Fallback already assigned
    }

    this.bindLanguageToggle();
    this.bindFontSizeControls();
    this.applyFontScale(this.fontScale);
    this.applyLanguage(this.currentLang);
  }

  bindLanguageToggle() {
    const langBtn = document.getElementById("btn-lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        const nextLang = this.currentLang === "en" ? "hi" : "en";
        this.setLanguage(nextLang);
      });
    }
  }

  setLanguage(lang) {
    if (!this.translations[lang]) return;
    this.currentLang = lang;
    localStorage.setItem("dharti_lang", lang);
    this.applyLanguage(lang);

    const msg = lang === "hi" ? "भाषा बदली गई: हिन्दी" : "Language switched to English";
    if (window.app && window.app.showNotification) {
      window.app.showNotification(msg, "info");
    }
  }

  applyLanguage(lang) {
    const dict = this.translations[lang] || this.translations.en;
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle("lang-hi", lang === "hi");
    if (document.body) document.body.classList.toggle("lang-hi", lang === "hi");

    // Update language toggle button label
    const langBtn = document.getElementById("btn-lang-toggle");
    if (langBtn) {
      langBtn.innerHTML = `🌐 ${dict.lang_toggle || (lang === 'en' ? 'हिन्दी' : 'English')}`;
      langBtn.title = lang === "en" ? "Switch language to Hindi" : "Switch language to English";
    }

    // 1. Translate all elements with data-i18n attribute
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // 2. Universal Dynamic UI Text Translator for comprehensive coverage
    this.translateAllVisibleDOM(lang);

    // 3. Translate role select options
    const roleSelect = document.getElementById("user-role-select");
    if (roleSelect) {
      const optCala = roleSelect.querySelector("option[value='cala']");
      const optMinistry = roleSelect.querySelector("option[value='ministry']");
      const optState = roleSelect.querySelector("option[value='state']");
      const optPiu = roleSelect.querySelector("option[value='piu']");
      const optAuditor = roleSelect.querySelector("option[value='auditor']");

      if (optCala) optCala.textContent = dict.role_cala || optCala.textContent;
      if (optMinistry) optMinistry.textContent = dict.role_ministry || optMinistry.textContent;
      if (optState) optState.textContent = dict.role_state || optState.textContent;
      if (optPiu) optPiu.textContent = dict.role_piu || optPiu.textContent;
      if (optAuditor) optAuditor.textContent = dict.role_auditor || optAuditor.textContent;
    }

    // 4. Synchronize NICCI assistant if available
    if (window.nicciAssistant && window.nicciAssistant.currentLang) {
      const targetAssistantLang = lang === 'hi' ? 'hi-IN' : 'en-IN';
      if (window.nicciAssistant.currentLang !== targetAssistantLang) {
        window.nicciAssistant.switchLanguage(targetAssistantLang);
      }
    }

    // 5. Re-render role dashboard if active
    if (window.roleDashboard && window.roleDashboard.applyRoleToDashboard) {
      window.roleDashboard.applyRoleToDashboard();
    }

    // 6. Synchronize NavModeController if available
    if (window.navModeController && window.navModeController.updateLanguage) {
      window.navModeController.updateLanguage(lang);
    }
  }

  translateAllVisibleDOM(lang) {
    const isHi = lang === 'hi';

    // Comprehensive translation dictionary for visible UI elements
    const MAP_EN_TO_HI = [
      // Navigation Tabs
      { sel: '.nav-tab-btn[data-tab="project-tracker"] span', en: '🏛️ Project Search & Live Tracking', hi: '🏛️ परियोजना खोज एवं लाइव ट्रैकिंग' },
      { sel: '.nav-tab-btn[data-tab="explanatory-ai"] span', en: '💡 Explanatory Query & AI Diagnosis', hi: '💡 व्याख्यात्मक प्रश्न एवं AI निदान' },
      { sel: '.nav-tab-btn[data-tab="history-timeline"] span', en: '⏱️ Bitemporal History & Datasets', hi: '⏱️ द्वि-कालिक इतिहास एवं डेटासेट' },
      { sel: '.nav-tab-btn[data-tab="cockpit"] span', en: '📊 Executive Cockpit & GIS Map', hi: '📊 कार्यकारी कॉकपिट एवं GIS मानचित्र' },
      { sel: '.nav-tab-btn[data-tab="sandbox"] span', en: '🧪 Manual Testing Sandbox', hi: '🧪 मैन्युअल परीक्षण सैंडबॉक्स' },
      { sel: '.nav-tab-btn[data-tab="pci"] span', en: '⚡ Bottleneck Unlock Simulator', hi: '⚡ बॉटलनेक अनलॉक सिम्युलेटर' },
      { sel: '.nav-tab-btn[data-tab="clocks"] span', en: '⏳ Statutory Clocks & SLAs', hi: '⏳ सांविधिक घड़ियां एवं SLA' },
      { sel: '.nav-tab-btn[data-tab="custom-data"] span', en: '📁 Custom Dataset Ingestion', hi: '📁 कस्टम डेटासेट अंतर्ग्रहण' },
      { sel: '.nav-tab-btn[data-tab="mis"] span', en: '📑 Executive MIS Report', hi: '📑 कार्यकारी MIS रिपोर्ट' },

      // The Broken Highway Ribbon
      { sel: '.ribbon-card-title span:last-child', en: 'The Broken Highway: Physical Corridor Continuity (PCI) & Bottleneck Diagnostic Ribbon', hi: 'टूटा हुआ राजमार्ग: भौतिक निरंतरता (PCI) एवं बॉटलनेक निदान रिबन' },
      { sel: '.ribbon-metric-card:nth-child(1) .ribbon-metric-label', en: 'Corridor Chainage', hi: 'गलियारा चेनेज' },
      { sel: '.ribbon-metric-card:nth-child(2) .ribbon-metric-label', en: 'Active Bottleneck', hi: 'सक्रिय रुकावट' },
      { sel: '.ribbon-metric-card:nth-child(3) .ribbon-metric-label', en: 'Escrow Locked', hi: 'एस्क्रो में अवरुद्ध' },
      { sel: '.ribbon-metric-card:nth-child(4) .ribbon-metric-label', en: 'Physical Contiguity (PCI)', hi: 'भौतिक निरंतरता (PCI)' },
      { sel: '#btn-ribbon-unlock', en: '⚡ Simulate Paving Unlock', hi: '⚡ पेविंग अनलॉक अनुकरण करें' },
      { sel: '#btn-ribbon-proof', en: '📜 Inspect Certified Stay', hi: '📜 प्रमाणित स्थगन आदेश देखें' },
      { sel: '#btn-ribbon-gis', en: '🗺️ Open GIS Map', hi: '🗺️ GIS मानचित्र खोलें' },

      // Highway segments
      { sel: '.hazard-tag', en: 'HAZARD: COURT INJUNCTION ACTIVE', hi: 'चेतावनी: न्यायालय स्थगन सक्रिय' },
      { sel: '.hazard-blockade-title', en: 'TRAFFIC BLOCKED', hi: 'यातायात अवरुद्ध' },
      { sel: '.hazard-reason', en: 'WP 4021/2023 Stay · ₹4.5 Cr Escrow Locked · 41.5 km Blocked', hi: 'WP 4021/2023 स्थगन · ₹4.5 करोड़ एस्क्रो अवरुद्ध · 41.5 किमी रुका' },
      { sel: '.seg-badge-paved', en: 'PAVED CONTINUOUSLY', hi: 'सतत पक्की सड़क' },
      { sel: '.seg-badge-isolated', en: 'ISOLATED CARRIAGEWAY', hi: 'अलग-थलग कैरिजवे' },
      { sel: '.seg-badge-fracture', en: 'CRITICAL FRACTURE GAP', hi: 'गंभीर दरार / रुकावट' },

      // Quick Corridor Select
      { sel: '.quick-select-label', en: 'त्वरित चयन / Quick Select National Corridors:', hi: 'त्वरित चयन / राष्ट्रीय गलियारे:' },

      // Header tools trigger
      { sel: '#btn-hdr-tools span:nth-child(2)', en: 'Tools', hi: 'उपकरण' },

      // Tools popup
      { sel: '.hdr-tools-menu-title span:last-child', en: 'STATUTORY TOOLS & CITIZEN PORTALS', hi: 'सांविधिक उपकरण एवं नागरिक पोर्टल' },
      { sel: '.hdr-tools-badge-count', en: '3 Modules', hi: '3 मॉड्यूल' },

      // Common actions
      { sel: '#btn-search-ledger', en: '🔍 Search Ingested Ledger & Evidentiary Vault', hi: '🔍 अंतर्ग्रहीत बही एवं साक्ष्य वॉल्ट में खोजें' },
      { sel: '#btn-trigger-scraper', en: '⚡ Trigger Real-Time Government Web Scraper', hi: '⚡ रीयल-टाइम सरकारी वेब स्क्रैपर चलाएं' },
      { sel: '#btn-simulate-anomaly', en: '⚠️ Simulate Inconsistent Record (Test 7-Rule Gate)', hi: '⚠️ विसंगति रिकॉर्ड अनुकरण करें (7-नियम परीक्षण)' },

      // Status pills
      { sel: '.status-drive span:last-child', en: 'Google Drive: dharti/', hi: 'गूगल ड्राइव: dharti/' },
      { sel: '.status-engine span:last-child', en: 'C++17 Engine', hi: 'C++17 निष्पादन इंजन' },

      // Executive Perspectives / Navigation Modes
      { sel: '.nav-mode-text', en: 'Executive Perspective:', hi: 'कार्यकारी परिप्रेक्ष्य:' },
      { sel: '[data-i18n="mode_corridor"]', en: 'National Corridor Lifecycle', hi: 'राष्ट्रीय गलियारा जीवनचक्र' },
      { sel: '[data-i18n="mode_exec"]', en: 'Apex Ministry (MoRTH)', hi: 'शीर्ष मंत्रालय (MoRTH)' },
      { sel: '[data-i18n="mode_legal"]', en: 'CALA Statutory & Land Acquisition', hi: 'सक्षम प्राधिकारी (CALA)' },
      { sel: '[data-i18n="mode_all"]', en: 'Unified Control Plane (All 9 Modules)', hi: 'एकीकृत नियंत्रण कक्ष' },
      { sel: '#btn-tour-prev', en: '◀ Previous', hi: '◀ पिछला' },
      { sel: '#btn-tour-next', en: 'Next Stage ▶', hi: 'अगला चरण ▶' },
      { sel: '#btn-tour-run', en: '📍 View Stage', hi: '📍 चरण देखें' }
    ];

    MAP_EN_TO_HI.forEach(item => {
      const els = document.querySelectorAll(item.sel);
      els.forEach(el => {
        if (!el.hasAttribute('data-en-text')) {
          el.setAttribute('data-en-text', el.textContent.trim());
        }
        el.textContent = isHi ? item.hi : (el.getAttribute('data-en-text') || item.en);
      });
    });
  }

  bindFontSizeControls() {
    const btnDec = document.getElementById("btn-font-dec");
    const btnReset = document.getElementById("btn-font-reset");
    const btnInc = document.getElementById("btn-font-inc");

    if (btnDec) {
      btnDec.addEventListener("click", () => this.adjustFontScale(-0.1));
    }
    if (btnReset) {
      btnReset.addEventListener("click", () => this.applyFontScale(1.0));
    }
    if (btnInc) {
      btnInc.addEventListener("click", () => this.adjustFontScale(0.1));
    }
  }

  adjustFontScale(delta) {
    let newScale = Math.round((this.fontScale + delta) * 100) / 100;
    if (newScale < 0.8) newScale = 0.8;
    if (newScale > 1.3) newScale = 1.3;
    this.applyFontScale(newScale);
  }

  applyFontScale(scale) {
    this.fontScale = scale;
    localStorage.setItem("dharti_font_scale", scale);

    // Set CSS custom properties on document root
    const root = document.documentElement;
    root.style.setProperty("--page-font-scale", scale);
    root.style.setProperty("--page-zoom", scale);
    root.style.setProperty("--base-font-size", `${15 * scale}px`);
    root.style.fontSize = `${15 * scale}px`;

    // Highlight active accessibility button
    const btnDec = document.getElementById("btn-font-dec");
    const btnReset = document.getElementById("btn-font-reset");
    const btnInc = document.getElementById("btn-font-inc");

    if (btnDec) btnDec.classList.toggle("active-acc-btn", scale < 0.95);
    if (btnReset) btnReset.classList.toggle("active-acc-btn", Math.abs(scale - 1.0) < 0.05);
    if (btnInc) btnInc.classList.toggle("active-acc-btn", scale > 1.05);

    // Invalidate map size so Leaflet map canvas smoothly recalculates
    if (window.app && window.app.mapView && window.app.mapView.map) {
      setTimeout(() => window.app.mapView.map.invalidateSize(), 200);
    }
  }
}

window.I18nManager = I18nManager;
window.i18nManager = new I18nManager();
