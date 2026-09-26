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
    let mode = localStorage.getItem('dharti_nav_mode');
    if (!mode || mode === 'sih_pitch') {
      mode = 'corridor_lifecycle';
    }
    this.currentMode = mode;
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
    this.applyMode(this.currentMode);
    this.bindEvents();
  }

  isCorridorMode() {
    return this.currentMode === 'corridor_lifecycle' || this.currentMode === 'sih_pitch';
  }

  renderNavModeBar() {
    if (document.getElementById('dharti-nav-mode-bar')) return;

    const navContainer = document.querySelector('.nav-tab-container');
    if (!navContainer) return;

    const bar = document.createElement('div');
    bar.id = 'dharti-nav-mode-bar';
    bar.className = 'dharti-nav-mode-bar';

    const isHindi = document.documentElement.lang === 'hi';
    const cfg = this.lifecycleStagesConfig[this.currentStage - 1];

    bar.innerHTML = `
      <!-- Navigation Mode Switcher -->
      <div class="nav-mode-selector-wrap">
        <div class="nav-mode-label">
          <span class="nav-mode-icon">🧭</span>
          <span class="nav-mode-text" data-i18n="nav_mode_title">${isHindi ? 'कार्यकारी परिप्रेक्ष्य:' : 'Executive Perspective:'}</span>
        </div>
        <div class="nav-mode-pills" role="radiogroup" aria-label="Executive Perspective">
          <button type="button" class="nav-mode-pill ${this.isCorridorMode() ? 'active' : ''}" data-mode="corridor_lifecycle">
            <span>🛣️</span> <strong data-i18n="mode_corridor">${isHindi ? 'राष्ट्रीय गलियारा जीवनचक्र' : 'National Corridor Lifecycle'}</strong>
          </button>
          <button type="button" class="nav-mode-pill ${this.currentMode === 'executive' ? 'active' : ''}" data-mode="executive">
            <span>🏛️</span> <span data-i18n="mode_exec">${isHindi ? 'शीर्ष मंत्रालय (DoLR / MoRD)' : 'Apex Ministry (DoLR / MoRD)'}</span>
          </button>
          <button type="button" class="nav-mode-pill ${this.currentMode === 'legal' ? 'active' : ''}" data-mode="legal">
            <span>⚖️</span> <span data-i18n="mode_legal">${isHindi ? 'सक्षम प्राधिकारी (CALA)' : 'CALA Statutory & Land Acquisition'}</span>
          </button>
          <button type="button" class="nav-mode-pill ${this.currentMode === 'all_modules' ? 'active' : ''}" data-mode="all_modules">
            <span>🔬</span> <span data-i18n="mode_all">${isHindi ? 'एकीकृत नियंत्रण कक्ष' : 'Unified Control Plane (All 9 Modules)'}</span>
          </button>
        </div>
      </div>

      <!-- Corridor Lifecycle Audit Bar (Visible in corridor_lifecycle mode) -->
      <div id="corridor-lifecycle-strip" class="corridor-lifecycle-strip sih-pitch-tour-strip ${this.isCorridorMode() ? '' : 'hidden'}">
        <div class="tour-strip-left">
          <div class="tour-badge">
            <span class="tour-pulse"></span>
            <span class="tour-step-counter" id="tour-step-counter">${isHindi ? `चरण ${this.currentStage}/${this.totalStages}` : `STAGE ${this.currentStage}/${this.totalStages}`}</span>
          </div>
          <div class="tour-step-info">
            <div class="tour-step-title" id="tour-step-title">${this.currentStage}. ${isHindi ? cfg.titleHi : cfg.title}</div>
            <div class="tour-step-desc" id="tour-step-desc">${isHindi ? cfg.descHi : cfg.desc}</div>
          </div>
        </div>

        <div class="tour-strip-center">
          <div class="tour-steps-nav">
            <button type="button" class="tour-step-btn active" data-step="1" title="Stage 1: Corridor Alignment">1</button>
            <div class="tour-step-line"></div>
            <button type="button" class="tour-step-btn" data-step="2" title="Stage 2: Physical Contiguity (PCI)">2</button>
            <div class="tour-step-line"></div>
            <button type="button" class="tour-step-btn" data-step="3" title="Stage 3: Court Stay Audit">3</button>
            <div class="tour-step-line"></div>
            <button type="button" class="tour-step-btn" data-step="4" title="Stage 4: Frontage Simulation">4</button>
            <div class="tour-step-line"></div>
            <button type="button" class="tour-step-btn" data-step="5" title="Stage 5: Cryptographic Seal">5</button>
          </div>
        </div>

        <div class="tour-strip-right">
          <button type="button" class="btn-tour-nav btn-tour-prev" id="btn-tour-prev" disabled>${isHindi ? '◀ पिछला' : '◀ Previous'}</button>
          <button type="button" class="btn-tour-nav btn-tour-next" id="btn-tour-next">${isHindi ? 'अगला चरण ▶' : 'Next Stage ▶'}</button>
          <button type="button" class="btn-tour-auto" id="btn-tour-run" title="Inspect Current Corridor Stage">${isHindi ? '📍 चरण देखें' : '📍 View Stage'}</button>
        </div>
      </div>
    `;

    navContainer.parentNode.insertBefore(bar, navContainer);
  }

  bindEvents() {
    // Mode Pills Switcher
    document.querySelectorAll('.nav-mode-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-mode');
        this.setMode(mode);
      });
    });

    // Lifecycle Steps navigation
    const prevBtn = document.getElementById('btn-tour-prev');
    const nextBtn = document.getElementById('btn-tour-next');
    const runBtn  = document.getElementById('btn-tour-run');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => this.jumpToStep(this.currentStage - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => this.jumpToStep(this.currentStage + 1));
    }
    if (runBtn) {
      runBtn.addEventListener('click', () => this.executeCurrentStageAction());
    }

    document.querySelectorAll('.tour-step-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = parseInt(btn.getAttribute('data-step'), 10);
        this.jumpToStep(s);
      });
    });
  }

  setMode(mode) {
    this.currentMode = mode;
    localStorage.setItem('dharti_nav_mode', mode);

    document.querySelectorAll('.nav-mode-pill').forEach(b => {
      const bMode = b.getAttribute('data-mode');
      const isActive = (bMode === mode) || (mode === 'corridor_lifecycle' && bMode === 'sih_pitch');
      b.classList.toggle('active', isActive);
    });

    this.applyMode(mode);
  }

  applyMode(mode) {
    const tourStrip = document.getElementById('corridor-lifecycle-strip') || document.getElementById('sih-pitch-tour-strip');
    const allTabBtns = document.querySelectorAll('.nav-tab-btn');

    // Reset visibility of all tabs first
    allTabBtns.forEach(btn => btn.style.display = '');

    if (mode === 'corridor_lifecycle' || mode === 'sih_pitch') {
      if (tourStrip) tourStrip.classList.remove('hidden');
      allTabBtns.forEach(btn => btn.style.display = '');
    } else if (mode === 'executive') {
      if (tourStrip) tourStrip.classList.add('hidden');
      // Filter to Executive tabs only: project-tracker, cockpit, pci, mis
      const allowed = ['project-tracker', 'cockpit', 'pci', 'mis'];
      allTabBtns.forEach(btn => {
        const tab = btn.getAttribute('data-tab');
        btn.style.display = allowed.includes(tab) ? '' : 'none';
      });
      if (window.app && !allowed.includes(window.app.activeTab)) {
        window.app.switchTab('project-tracker');
      }
    } else if (mode === 'legal') {
      if (tourStrip) tourStrip.classList.add('hidden');
      // Filter to Legal tabs: project-tracker, explanatory-ai, clocks, pci
      const allowed = ['project-tracker', 'explanatory-ai', 'clocks', 'pci'];
      allTabBtns.forEach(btn => {
        const tab = btn.getAttribute('data-tab');
        btn.style.display = allowed.includes(tab) ? '' : 'none';
      });
      if (window.app && !allowed.includes(window.app.activeTab)) {
        window.app.switchTab('project-tracker');
      }
    } else {
      // all_modules
      if (tourStrip) tourStrip.classList.add('hidden');
      allTabBtns.forEach(btn => btn.style.display = '');
    }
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
