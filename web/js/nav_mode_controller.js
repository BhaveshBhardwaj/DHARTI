/**
 * DHARTI - Navigation View Mode Controller & SIH Evaluator Guided Tour
 * Solves UI cognitive overload by providing 4 distinct Navigation Views:
 * 1. 🏆 SIH Winning Pitch (3-Min Guided Evaluator Tour)
 * 2. 🏛️ Executive MoRTH Ministry (High-Level Overview)
 * 3. ⚖️ Statutory Legal & Land Acquisition (CALA Focus)
 * 4. 🔬 Full Engineering Control Plane (All 9 Modules)
 */

class NavModeController {
  constructor() {
    this.currentMode = localStorage.getItem('dharti_nav_mode') || 'sih_pitch';
    this.currentPitchStep = 1;
    this.totalPitchSteps = 5;
    this.isTourMinimized = false;

    this.pitchStepsConfig = [
      {
        step: 1,
        title: 'Corridor Selection',
        titleHi: 'गलियारा चयन',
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
        step: 2,
        title: 'The Broken Highway',
        titleHi: 'टूटा हुआ राजमार्ग (PCI)',
        desc: 'Physical 124px carriageway showing active contiguity and the critical fracture gap at Ch 29+500.',
        descHi: 'भौतिक 124px कैरिजवे जो सक्रिय निरंतरता और 29+500 किमी पर गंभीर दरार को दर्शाता है।',
        targetTab: 'project-tracker',
        action: () => {
          const el = document.getElementById('corridor-highway-ribbon-card');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      },
      {
        step: 3,
        title: 'Unmask P-118 Legal Stay',
        titleHi: 'P-118 अदालती स्थगन का खुलासा',
        desc: 'High Court WP 4021/2023 stay freezing ₹4.5 Cr compensation and halting 41.5 km frontage.',
        descHi: 'उच्च न्यायालय WP 4021/2023 स्थगन जिसने ₹4.5 करोड़ मुआवजा रोका और 41.5 किमी अग्रभाग अवरुद्ध किया।',
        targetTab: 'project-tracker',
        action: () => {
          const el = document.querySelector('.hazard-fracture-box');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      },
      {
        step: 4,
        title: '1-Click Frontage Unlock',
        titleHi: '1-क्लिक अग्रभाग अनलॉक',
        desc: 'Simulate resolving the injunction: watch the fracture seal and PCI jump from 41.7% to 100.0%.',
        descHi: 'स्थगन समाधान का अनुकरण: दरार भरते हुए देखें और PCI 41.7% से बढ़कर 100.0% हो जाता है।',
        targetTab: 'project-tracker',
        action: () => {
          if (window.toggleRibbonSimulation) window.toggleRibbonSimulation();
          const el = document.getElementById('corridor-highway-ribbon-card');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      },
      {
        step: 5,
        title: 'Tamper-Proof Proof & Seal',
        titleHi: 'छेड़छाड़-मुक्त साक्ष्य एवं सील',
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

  renderNavModeBar() {
    if (document.getElementById('dharti-nav-mode-bar')) return;

    const navContainer = document.querySelector('.nav-tab-container');
    if (!navContainer) return;

    const bar = document.createElement('div');
    bar.id = 'dharti-nav-mode-bar';
    bar.className = 'dharti-nav-mode-bar';

    const isHindi = document.documentElement.lang === 'hi';

    bar.innerHTML = `
      <!-- Navigation Mode Switcher -->
      <div class="nav-mode-selector-wrap">
        <div class="nav-mode-label">
          <span class="nav-mode-icon">🧭</span>
          <span class="nav-mode-text" data-i18n="nav_mode_title">${isHindi ? 'नेविगेशन मोड:' : 'Navigation View Mode:'}</span>
        </div>
        <div class="nav-mode-pills" role="radiogroup" aria-label="Navigation View Mode">
          <button type="button" class="nav-mode-pill ${this.currentMode === 'sih_pitch' ? 'active' : ''}" data-mode="sih_pitch">
            <span>🏆</span> <strong data-i18n="mode_pitch">${isHindi ? 'SIH पिच टूर' : 'SIH Winning Pitch (3-Min Tour)'}</strong>
          </button>
          <button type="button" class="nav-mode-pill ${this.currentMode === 'executive' ? 'active' : ''}" data-mode="executive">
            <span>🏛️</span> <span data-i18n="mode_exec">${isHindi ? 'मंत्रालय कार्यकारी दृश्य' : 'Executive Ministry (MoRTH)'}</span>
          </button>
          <button type="button" class="nav-mode-pill ${this.currentMode === 'legal' ? 'active' : ''}" data-mode="legal">
            <span>⚖️</span> <span data-i18n="mode_legal">${isHindi ? 'सांविधिक एवं भू-अर्जन (CALA)' : 'Statutory & Legal (CALA)'}</span>
          </button>
          <button type="button" class="nav-mode-pill ${this.currentMode === 'all_modules' ? 'active' : ''}" data-mode="all_modules">
            <span>🔬</span> <span data-i18n="mode_all">${isHindi ? 'सभी 9 मॉड्यूल' : 'All 9 Modules (Full Control Plane)'}</span>
          </button>
        </div>
      </div>

      <!-- 3-Minute Winning Pitch Tour Bar (Visible in sih_pitch mode) -->
      <div id="sih-pitch-tour-strip" class="sih-pitch-tour-strip ${this.currentMode === 'sih_pitch' ? '' : 'hidden'}">
        <div class="tour-strip-left">
          <div class="tour-badge">
            <span class="tour-pulse"></span>
            <span class="tour-step-counter" id="tour-step-counter">STEP 1/5</span>
          </div>
          <div class="tour-step-info">
            <div class="tour-step-title" id="tour-step-title">1. Corridor Selection (NE-7)</div>
            <div class="tour-step-desc" id="tour-step-desc">Bengaluru-Chennai Expressway (71.0 km) with multi-source administrative records.</div>
          </div>
        </div>

        <div class="tour-strip-center">
          <div class="tour-steps-nav">
            <button type="button" class="tour-step-btn active" data-step="1" title="Step 1: Corridor Selection">1</button>
            <div class="tour-step-line"></div>
            <button type="button" class="tour-step-btn" data-step="2" title="Step 2: The Broken Highway">2</button>
            <div class="tour-step-line"></div>
            <button type="button" class="tour-step-btn" data-step="3" title="Step 3: Unmask P-118 Stay">3</button>
            <div class="tour-step-line"></div>
            <button type="button" class="tour-step-btn" data-step="4" title="Step 4: 1-Click Unlock">4</button>
            <div class="tour-step-line"></div>
            <button type="button" class="tour-step-btn" data-step="5" title="Step 5: Tamper-Proof Seal">5</button>
          </div>
        </div>

        <div class="tour-strip-right">
          <button type="button" class="btn-tour-nav btn-tour-prev" id="btn-tour-prev" disabled>◀ Previous</button>
          <button type="button" class="btn-tour-nav btn-tour-next" id="btn-tour-next">Next Step ▶</button>
          <button type="button" class="btn-tour-auto" id="btn-tour-run" title="Auto Jump to this Step">⚡ Jump Here</button>
        </div>
      </div>
    `;

    navContainer.parentNode.insertBefore(bar, navContainer);
  }

  bindEvents() {
    // Mode Pills Switcher
    document.querySelectorAll('.nav-mode-pill').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const mode = btn.getAttribute('data-mode');
        this.setMode(mode);
      });
    });

    // Pitch Tour Steps navigation
    const prevBtn = document.getElementById('btn-tour-prev');
    const nextBtn = document.getElementById('btn-tour-next');
    const runBtn  = document.getElementById('btn-tour-run');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => this.jumpToStep(this.currentPitchStep - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => this.jumpToStep(this.currentPitchStep + 1));
    }
    if (runBtn) {
      runBtn.addEventListener('click', () => this.executeCurrentStepAction());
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
      b.classList.toggle('active', b.getAttribute('data-mode') === mode);
    });

    this.applyMode(mode);
  }

  applyMode(mode) {
    const tourStrip = document.getElementById('sih-pitch-tour-strip');
    const allTabBtns = document.querySelectorAll('.nav-tab-btn');

    // Reset visibility of all tabs first
    allTabBtns.forEach(btn => btn.style.display = '');

    if (mode === 'sih_pitch') {
      if (tourStrip) tourStrip.classList.remove('hidden');
      // Show all tabs with active pitch stepper
      allTabBtns.forEach(btn => btn.style.display = '');
    } else if (mode === 'executive') {
      if (tourStrip) tourStrip.classList.add('hidden');
      // Filter to Executive tabs only: project-tracker, cockpit, pci, mis
      const allowed = ['project-tracker', 'cockpit', 'pci', 'mis'];
      allTabBtns.forEach(btn => {
        const tab = btn.getAttribute('data-tab');
        btn.style.display = allowed.includes(tab) ? '' : 'none';
      });
      // If current active tab is hidden, switch to project-tracker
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
    if (stepNum > this.totalPitchSteps) stepNum = this.totalPitchSteps;

    this.currentPitchStep = stepNum;
    const cfg = this.pitchStepsConfig[stepNum - 1];
    const isHindi = document.documentElement.lang === 'hi';

    // Update Step UI
    const counterEl = document.getElementById('tour-step-counter');
    const titleEl   = document.getElementById('tour-step-title');
    const descEl    = document.getElementById('tour-step-desc');
    const prevBtn   = document.getElementById('btn-tour-prev');
    const nextBtn   = document.getElementById('btn-tour-next');

    if (counterEl) counterEl.textContent = `STEP ${stepNum}/5`;
    if (titleEl)   titleEl.textContent = `${stepNum}. ${isHindi ? cfg.titleHi : cfg.title}`;
    if (descEl)    descEl.textContent = isHindi ? cfg.descHi : cfg.desc;

    if (prevBtn) prevBtn.disabled = (stepNum === 1);
    if (nextBtn) nextBtn.disabled = (stepNum === this.totalPitchSteps);

    document.querySelectorAll('.tour-step-btn').forEach(btn => {
      const s = parseInt(btn.getAttribute('data-step'), 10);
      btn.classList.toggle('active', s === stepNum);
      btn.classList.toggle('passed', s < stepNum);
    });

    // Switch to target tab
    if (window.app && window.app.switchTab) {
      window.app.switchTab(cfg.targetTab);
    }

    // Execute step specific scroll & action
    setTimeout(() => {
      if (cfg.action) cfg.action();
    }, 150);
  }

  executeCurrentStepAction() {
    const cfg = this.pitchStepsConfig[this.currentPitchStep - 1];
    if (window.app && window.app.switchTab) {
      window.app.switchTab(cfg.targetTab);
    }
    setTimeout(() => {
      if (cfg.action) cfg.action();
    }, 150);
  }
}

window.NavModeController = NavModeController;
window.navModeController = new NavModeController();
