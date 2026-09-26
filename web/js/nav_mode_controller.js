/**
 * DHARTI - Executive Perspective & Corridor Lifecycle Audit Controller
 * Provides 4 distinct operational perspectives for reviewing officers:
 * 1. 🛣️ National Corridor Lifecycle (Audit View)
 * 2. 🏛️ Apex Ministry (MoRTH Executive View)
 * 3. ⚖️ CALA Statutory & Land Acquisition (Legal View)
 * 4. 🔬 Unified Control Plane (All 9 Modules)
 */

class NavModeController {
  constructor() {
    this.currentMode = 'all_modules';
    try {
      localStorage.setItem('dharti_nav_mode', 'all_modules');
    } catch (e) {}
    this.currentStage = 1;
    this.totalStages = 5;

    this.lifecycleStagesConfig = [
      {
        stage: 1,
        title: 'Corridor Alignment (NE-7)',
        titleHi: 'गलियारा संरेखण (NE-7)',
        desc: 'Bengaluru-Chennai Expressway (NE-7, 71.0 km) with multi-source administrative records.',
        descHi: 'बेंगलुरु-चेन्नई एक्सप्रेसवे (NE-7, 71.0 किमी) बहु-स्रोत प्रशासनिक अभिलेखों सहित।',
        targetTab: 'project-tracker',
        action: () => {
          if (window.selectQuickCorridor) window.selectQuickCorridor('NHAI-NE7-PKG-04');
          const el = document.querySelector('.quick-select-bar');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      },
      {
        stage: 2,
        title: 'Physical Contiguity (PCI)',
        titleHi: 'भौतिक निरंतरता (PCI)',
        desc: 'Physical 124px carriageway showing active contiguity and the critical fracture gap at Ch 29+500.',
        descHi: 'भौतिक 124px कैरिजवे जो सक्रिय निरंतरता और 29+500 किमी पर गंभीर दरार को दर्शाता है।',
        targetTab: 'project-tracker',
        action: () => {
          const el = document.getElementById('corridor-highway-ribbon-card');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      },
      {
        stage: 3,
        title: 'Injunction & Court Stay Audit',
        titleHi: 'अदालती स्थगन एवं विधिक अंकेक्षण',
        desc: 'High Court WP 4021/2023 stay freezing ₹4.5 Cr compensation and halting 41.5 km frontage.',
        descHi: 'उच्च न्यायालय WP 4021/2023 स्थगन जिसने ₹4.5 करोड़ मुआवजा रोका और 41.5 किमी अग्रभाग अवरुद्ध किया।',
        targetTab: 'project-tracker',
        action: () => {
          const el = document.querySelector('.hazard-fracture-box');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      },
      {
        stage: 4,
        title: 'Frontage Resolution Simulation',
        titleHi: 'अग्रभाग समाधान अनुकरण',
        desc: 'Simulate resolving the injunction: inspect fracture seal and PCI jump from 41.7% to 100.0%.',
        descHi: 'स्थगन समाधान का अनुकरण: दरार भरते हुए देखें और PCI 41.7% से बढ़कर 100.0% हो जाता है।',
        targetTab: 'project-tracker',
        action: () => {
          if (window.toggleRibbonSimulation) window.toggleRibbonSimulation();
          const el = document.getElementById('corridor-highway-ribbon-card');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      },
      {
        stage: 5,
        title: 'Statutory Clearance & Seal',
        titleHi: 'सांविधिक अनापत्ति एवं डिजिटल सील',
        desc: 'Sub-meter DGPS Trimble R12 coordinates & RFC 6234 SHA-256 seal for RFCTLARR Section 38 compliance.',
        descHi: 'सब-मीटर DGPS निर्देशांक एवं RFC 6234 SHA-256 सील (RFCTLARR धारा 38 अनुपालन)।',
        targetTab: 'project-tracker',
        action: () => {
          if (window.openRibbonDocumentProof) {
            window.openRibbonDocumentProof();
          }
        }
      }
    ];
  }

  init() {
    this.renderNavModeBar();
    this.applyMode('all_modules');
  }

  isCorridorMode() {
    return false;
  }

  renderNavModeBar() {
    // Remove Executive Perspective bar from DOM to declutter header per user directive
    const existing = document.getElementById('dharti-nav-mode-bar');
    if (existing) existing.remove();
  }

  bindEvents() {
    // No-op: Executive Perspective bar removed to declutter interface
  }

  setMode(mode) {
    this.currentMode = 'all_modules';
    try {
      localStorage.setItem('dharti_nav_mode', 'all_modules');
    } catch (e) {}
    this.applyMode('all_modules');
  }

  applyMode(mode) {
    const existing = document.getElementById('dharti-nav-mode-bar');
    if (existing) existing.remove();

    // Ensure all 9 tabs are always shown directly and cleanly
    const allTabBtns = document.querySelectorAll('.nav-tab-btn');
    allTabBtns.forEach(btn => btn.style.display = '');
  }

  jumpToStep(stepNum) {
    if (stepNum < 1) stepNum = 1;
    if (stepNum > this.totalStages) stepNum = this.totalStages;

    this.currentStage = stepNum;
    const cfg = this.lifecycleStagesConfig[stepNum - 1];
    const isHindi = document.documentElement.lang === 'hi';

    // Update Stage UI
    const counterEl = document.getElementById('tour-step-counter');
    const titleEl   = document.getElementById('tour-step-title');
    const descEl    = document.getElementById('tour-step-desc');
    const prevBtn   = document.getElementById('btn-tour-prev');
    const nextBtn   = document.getElementById('btn-tour-next');

    if (counterEl) counterEl.textContent = isHindi ? `चरण ${stepNum}/${this.totalStages}` : `STAGE ${stepNum}/${this.totalStages}`;
    if (titleEl)   titleEl.textContent = `${stepNum}. ${isHindi ? cfg.titleHi : cfg.title}`;
    if (descEl)    descEl.textContent = isHindi ? cfg.descHi : cfg.desc;

    if (prevBtn) prevBtn.disabled = (stepNum === 1);
    if (nextBtn) nextBtn.disabled = (stepNum === this.totalStages);

    document.querySelectorAll('.tour-step-btn').forEach(btn => {
      const s = parseInt(btn.getAttribute('data-step'), 10);
      btn.classList.toggle('active', s === stepNum);
      btn.classList.toggle('passed', s < stepNum);
    });

    // Switch to target tab
    if (window.app && window.app.switchTab) {
      window.app.switchTab(cfg.targetTab);
    }

    // Execute stage specific scroll & action
    setTimeout(() => {
      if (cfg.action) cfg.action();
    }, 150);
  }

  executeCurrentStageAction() {
    const cfg = this.lifecycleStagesConfig[this.currentStage - 1];
    if (window.app && window.app.switchTab) {
      window.app.switchTab(cfg.targetTab);
    }
    setTimeout(() => {
      if (cfg.action) cfg.action();
    }, 150);
  }

  updateLanguage(lang) {
    const isHindi = lang === 'hi';
    const cfg = this.lifecycleStagesConfig[this.currentStage - 1];

    const labelEl   = document.querySelector('.nav-mode-text');
    const counterEl = document.getElementById('tour-step-counter');
    const titleEl   = document.getElementById('tour-step-title');
    const descEl    = document.getElementById('tour-step-desc');
    const prevBtn   = document.getElementById('btn-tour-prev');
    const nextBtn   = document.getElementById('btn-tour-next');
    const runBtn    = document.getElementById('btn-tour-run');

    if (labelEl)   labelEl.textContent = isHindi ? 'कार्यकारी परिप्रेक्ष्य:' : 'Executive Perspective:';
    if (counterEl) counterEl.textContent = isHindi ? `चरण ${this.currentStage}/${this.totalStages}` : `STAGE ${this.currentStage}/${this.totalStages}`;
    if (titleEl)   titleEl.textContent = `${this.currentStage}. ${isHindi ? cfg.titleHi : cfg.title}`;
    if (descEl)    descEl.textContent = isHindi ? cfg.descHi : cfg.desc;
    if (prevBtn)   prevBtn.textContent = isHindi ? '◀ पिछला' : '◀ Previous';
    if (nextBtn)   nextBtn.textContent = isHindi ? 'अगला चरण ▶' : 'Next Stage ▶';
    if (runBtn)    runBtn.textContent = isHindi ? '📍 चरण देखें' : '📍 View Stage';

    const corridorPill = document.querySelector('[data-i18n="mode_corridor"]');
    const execPill     = document.querySelector('[data-i18n="mode_exec"]');
    const legalPill    = document.querySelector('[data-i18n="mode_legal"]');
    const allPill      = document.querySelector('[data-i18n="mode_all"]');

    if (corridorPill) corridorPill.textContent = isHindi ? 'राष्ट्रीय गलियारा जीवनचक्र' : 'National Corridor Lifecycle';
    if (execPill)     execPill.textContent = isHindi ? 'शीर्ष मंत्रालय (DoLR / MoRD)' : 'Apex Ministry (DoLR / MoRD)';
    if (legalPill)    legalPill.textContent = isHindi ? 'सक्षम प्राधिकारी (CALA)' : 'CALA Statutory & Land Acquisition';
    if (allPill)      allPill.textContent = isHindi ? 'एकीकृत नियंत्रण कक्ष' : 'Unified Control Plane (All 9 Modules)';
  }
}

window.NavModeController = NavModeController;
window.navModeController = new NavModeController();
