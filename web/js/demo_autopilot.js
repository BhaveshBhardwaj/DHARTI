/**
 * DHARTI - One-Click "Demo Mode" Grand Finale Presentation Auto-Pilot
 * SIH Problem Statement ID: 26016
 * 
 * Automates the complete 4-minute winning pitch for jury & evaluators:
 * 1. National Executive Cockpit & Persona Switching
 * 2. Cadastral GIS & All-India Spatial Beacons
 * 3. The Broken Highway Ribbon & 1-Click Paving Unlock (41.7% -> 100%)
 * 4. Animated Money Flow (Canvas Sankey & Escrow Dissolution)
 * 5. RFCTLARR Sec 23/3G Statutory Award & Solatium Calculator
 * 6. e-Adhigrahan 5-Gate Requisition & Scrutiny Gateway
 * 7. Bitemporal Audit Integrity & RFC 6234 SHA-256 Provenance
 */

class DemoAutopilotManager {
  constructor() {
    this.currentStep = 0;
    this.isPlaying = false;
    this.timer = null;
    this.hudElement = null;
    this.modalElement = null;
    this.ttsEnabled = true;
    this.totalSteps = 7;
    this.stepDuration = 18000; // ~18s per step for a clean ~2.2 min voice walkthrough

    this.steps = [
      {
        id: "step-1",
        title: "National Executive Cockpit & 6 Priority Corridors",
        subtitle: "Multi-persona governance across Central Ministry, CALA, State Revenue & NHAI PIU",
        narration: "Welcome to DHARTI, India's National Land Acquisition and Infrastructure Control Plane. We provide real-time bitemporal governance across six priority national expressways, unifying requiring bodies, revenue collectors, and the judiciary.",
        action: () => {
          if (window.app) window.app.switchTab("cockpit");
          window.scrollTo({ top: 0, behavior: "smooth" });
          if (window.roleDashboardManager) window.roleDashboardManager.setRole("PIU");
        }
      },
      {
        id: "step-2",
        title: "Leaflet Cadastral GIS Alignment Map",
        subtitle: "Sub-meter WGS84 polygon boundaries & dynamic macro zoom beacons",
        narration: "Our interactive Cadastral GIS overlays authoritative revenue plots directly onto high-resolution satellite imagery. It tracks land mutation boundaries and displays instant spatial beacons across Gujarat, Punjab, and Karnataka.",
        action: () => {
          const mapEl = document.getElementById("map-canvas");
          if (mapEl) mapEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      },
      {
        id: "step-3",
        title: "\"The Broken Highway\" PCI Bottleneck Ribbon",
        subtitle: "Km 5.0 Severance Gap (P-118 WP 4021/2023) & 1-Click Paving Unlock",
        narration: "Here is our core innovation: Physical Continuity Index. A single High Court injunction on Parcel P-118 severs the entire Bengaluru-Chennai corridor, collapsing continuous paving frontage to 41.7 percent. Watch our one-click multi-agency resolution unlock the full ten kilometers.",
        action: () => {
          const ribbon = document.getElementById("corridor-highway-ribbon-card");
          if (ribbon) ribbon.scrollIntoView({ behavior: "smooth", block: "center" });
          setTimeout(() => {
            if (typeof window.toggleRibbonSimulation === "function") {
              const btn = document.getElementById("btn-ribbon-simulate");
              if (btn && btn.textContent.includes("Simulate")) {
                window.toggleRibbonSimulation();
              }
            }
          }, 2000);
        }
      },
      {
        id: "step-4",
        title: "Animated Money Flow (\"Where Did ₹800 Cr Go?\")",
        subtitle: "Canvas particle physics tracking funds from Capex to Landowners & Litigation Escrow",
        narration: "Addressing Public Finance transparency: our animated particle engine tracks the journey of eight hundred crore rupees from central allocation through Public Financial Management System, isolating disputed funds in Section 3H(4) Court Escrow.",
        action: () => {
          const mfSection = document.getElementById("animated-money-flow-section");
          if (mfSection) mfSection.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      },
      {
        id: "step-5",
        title: "RFCTLARR Sec 23/3G Statutory Award Calculator",
        subtitle: "Authoritative First Schedule: Rural Multiplier, Sec 29 Assets, 100% Solatium & 12% Interest",
        narration: "Under the RFCTLARR First Schedule and National Highways Act, our statutory calculator automates market value assessment, standing asset valuations, one hundred percent compulsory solatium, and twelve percent interest.",
        action: () => {
          if (typeof window.openAwardCalculator === "function") {
            window.openAwardCalculator("101");
          }
        }
      },
      {
        id: "step-6",
        title: "e-Adhigrahan Proposal Requisition & 5-Gate Scrutiny",
        subtitle: "PS 26016 Core: Online requisition submission & multi-gate clearance workflow",
        narration: "Fulfilling Requirement One of Problem Statement 26016: Requiring bodies submit digital land requisitions that advance through five strict statutory scrutiny gates, from Parivesh environmental clearance to physical possession.",
        action: () => {
          if (typeof window.closeAwardCalculator === "function") window.closeAwardCalculator();
          if (typeof window.openProposalGateway === "function") {
            window.openProposalGateway("scrutiny");
          }
        }
      },
      {
        id: "step-7",
        title: "Bitemporal Audit Integrity & SHA-256 Provenance",
        subtitle: "RFC 6234 Cryptographic Hashes & 100% Unbroken Evidentiary Ledger",
        narration: "Every executive decision, court order, and bank transfer is sealed with RFC 6234 SHA-256 cryptographic provenance, guaranteeing an incorruptible bitemporal audit trail for the Comptroller and Auditor General.",
        action: () => {
          if (typeof window.closeProposalGateway === "function") window.closeProposalGateway();
          if (window.app) window.app.switchTab("history-timeline");
          window.scrollTo({ top: 300, behavior: "smooth" });
        }
      }
    ];

    // Pre-warm Speech Synthesis on user interaction
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = () => {
        this.getIndianVoice();
      };
    }
  }

  /* ── Phonetic Normalizer for Natural Indian Pronunciation ── */
  phoneticNormalize(text) {
    if (!text) return "";
    let clean = text
      .replace(/[*_#`[\]()]/g, " ")
      .replace(/\bDHARTI\b/gi, "Dhar-tee")
      .replace(/\bNICCI\b/gi, "Nick-ee")
      .replace(/\bRFCTLARR\b/gi, "R. F. C. T. L. A. R. R. Act")
      .replace(/\bPCI\b/gi, "P. C. I.")
      .replace(/\bDGPS\b/gi, "D. G. P. S.")
      .replace(/\bCALA\b/gi, "C-A-L-A")
      .replace(/\bNHAI\b/gi, "N-H-A-I")
      .replace(/\bMoRTH\b/gi, "Ministry of Road Transport and Highways")
      .replace(/\bPFMS\b/gi, "P. F. M. S.")
      .replace(/\bDBT\b/gi, "D. B. T.")
      .replace(/\bWP\s*(\d+)\/(\d+)/gi, "Writ Petition $1 of $2")
      .replace(/\bP-118\b/gi, "Parcel P one eighteen")
      .replace(/\bP-101\b/gi, "Parcel P one zero one")
      .replace(/\bP-(\d+)\b/gi, "Parcel P $1")
      .replace(/₹\s*([\d.]+)\s*(Cr|crore)?/gi, "$1 Crore Rupees")
      .replace(/₹/g, "Rupees ")
      .replace(/\bHa\b/gi, "hectares")
      .replace(/\bkm\b/gi, "kilometers")
      .replace(/\s+/g, " ")
      .trim();
    return clean;
  }

  /* ── Priority Indian Voice Selection (en-IN / hi-IN) ── */
  getIndianVoice() {
    if (typeof window === "undefined" || !window.speechSynthesis) return null;

    // 1. If NICCI has an active selected voice, inherit it directly
    if (window.dhariniAssistant && window.dhariniAssistant.selectedVoice) {
      return window.dhariniAssistant.selectedVoice;
    }

    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return null;

    const matchers = [
      // Primary: Indian English natural/neural voices (Microsoft Neerja, Heera, Ravi, Google English India)
      v => (v.lang === "en-IN" || v.lang === "en_IN") && /natural|neerja|heera|veena|raveena|google/i.test(v.name),
      v => (v.lang === "en-IN" || v.lang === "en_IN"),
      v => v.lang.startsWith("en") && /india|neerja|heera|ravi|veena|raveena/i.test(v.name),
      // Fallback: Hindi natural voice
      v => (v.lang === "hi-IN" || v.lang === "hi_IN") && /natural|google|swara|kalpana/i.test(v.name),
      v => (v.lang === "hi-IN" || v.lang === "hi_IN" || v.lang === "hi"),
      // Fallback: British English female (close phonetic cadence to Indian English)
      v => (v.lang === "en-GB" || v.lang === "en_GB") && /female|natural|sonia|hazel/i.test(v.name),
      v => (v.lang === "en-GB" || v.lang === "en_GB"),
    ];

    for (const test of matchers) {
      const found = voices.find(test);
      if (found) return found;
    }
    return voices[0] || null;
  }

  /* ── Speech Synthesis Output ── */
  speak(text) {
    if (!this.ttsEnabled || typeof window === "undefined" || !text) return;

    // Delegate to NICCI assistant if initialized to keep avatar & waves unified
    if (window.dhariniAssistant && typeof window.dhariniAssistant.speak === "function") {
      window.dhariniAssistant.speak(text);
      return;
    }

    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const clean = this.phoneticNormalize(text);
      const utt = new SpeechSynthesisUtterance(clean);
      utt.lang = "en-IN";
      utt.rate = 0.94; // Measured, authoritative civil service cadence
      utt.pitch = 1.04;

      const voice = this.getIndianVoice();
      if (voice) {
        utt.voice = voice;
        if (voice.lang) utt.lang = voice.lang;
      }

      window.speechSynthesis.speak(utt);
    }
  }

  /* ── Auto-Pilot Execution Controls ── */
  start(startStep = 0, withVoice = true) {
    this.closeModal();
    this.ttsEnabled = withVoice;
    this.currentStep = Math.max(0, Math.min(startStep, this.totalSteps - 1));
    this.isPlaying = true;
    this.createHud();
    this.executeStep(this.currentStep);
  }

  pause() {
    this.isPlaying = false;
    if (this.timer) clearTimeout(this.timer);
    this.updateHud();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (window.dhariniAssistant && typeof window.dhariniAssistant.setSpeakingState === "function") {
      window.dhariniAssistant.setSpeakingState(false);
    }
  }

  resume() {
    this.isPlaying = true;
    this.executeStep(this.currentStep);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) clearTimeout(this.timer);
    if (this.hudElement) {
      this.hudElement.remove();
      this.hudElement = null;
    }
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (window.dhariniAssistant && typeof window.dhariniAssistant.setSpeakingState === "function") {
      window.dhariniAssistant.setSpeakingState(false);
    }
    if (typeof window.closeProposalGateway === "function") window.closeProposalGateway();
    if (typeof window.closeAwardCalculator === "function") window.closeAwardCalculator();
  }

  next() {
    if (this.currentStep < this.totalSteps - 1) {
      this.executeStep(this.currentStep + 1);
    } else {
      this.stop();
      if (window.app && window.app.showNotification) {
        window.app.showNotification("Grand Finale Auto-Pilot Completed Successfully! 100% Alignment Demonstrated.", "success");
      }
    }
  }

  prev() {
    if (this.currentStep > 0) {
      this.executeStep(this.currentStep - 1);
    }
  }

  jumpToStep(index) {
    this.closeModal();
    this.isPlaying = true;
    this.createHud();
    this.executeStep(index);
  }

  toggleVoice() {
    this.ttsEnabled = !this.ttsEnabled;
    if (!this.ttsEnabled) {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      if (window.dhariniAssistant && typeof window.dhariniAssistant.setSpeakingState === "function") {
        window.dhariniAssistant.setSpeakingState(false);
      }
    } else {
      const step = this.steps[this.currentStep];
      if (step) this.speak(step.narration);
    }
    this.updateHud();
  }

  executeStep(stepIndex) {
    if (!this.isPlaying) return;
    this.currentStep = stepIndex;
    const step = this.steps[stepIndex];
    if (!step) return;

    this.updateHud();

    // Execute UI actions
    try {
      step.action();
    } catch (e) {
      console.warn("[Autopilot] Step action failed:", e);
    }

    // Speak narration in Indian Voice
    if (this.ttsEnabled) {
      this.speak(step.narration);
    }

    // Schedule next step
    if (this.timer) clearTimeout(this.timer);
    if (stepIndex < this.totalSteps - 1) {
      this.timer = setTimeout(() => {
        if (this.isPlaying) this.next();
      }, this.stepDuration);
    } else {
      this.timer = setTimeout(() => {
        if (this.isPlaying) this.stop();
      }, this.stepDuration);
    }
  }

  /* ── Interactive Evaluator Presentation Modal (Popup) ── */
  openModal() {
    if (!this.modalElement) {
      this.buildModal();
    }
    this.modalElement.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  closeModal() {
    if (this.modalElement) {
      this.modalElement.classList.add("hidden");
      document.body.style.overflow = "";
    }
  }

  buildModal() {
    const existing = document.getElementById("demo-autopilot-modal");
    if (existing) {
      this.modalElement = existing;
      return;
    }

    const modal = document.createElement("div");
    modal.id = "demo-autopilot-modal";
    modal.className = "calc-modal-overlay hidden";
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("role", "dialog");
    modal.onclick = (e) => {
      if (e.target === modal) this.closeModal();
    };

    modal.innerHTML = `
      <div class="calc-modal-dialog" style="max-width: 920px; width: 95%;">
        <!-- Modal Header -->
        <div class="calc-modal-header" style="background: linear-gradient(135deg, #002147 0%, #003366 100%); color: #ffffff; border-bottom: 3px solid #ff9933; padding: 18px 24px;">
          <div class="calc-hdr-left">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
              <span class="proof-badge-official" style="background: rgba(255,153,51,0.22); color: #fed7aa; border: 1px solid rgba(255,153,51,0.45); font-weight: 800; font-size: 0.72rem;">
                🇮🇳 SIH GRAND FINALE · PROBLEM STATEMENT ID 26016
              </span>
              <span style="font-size: 0.72rem; color: #94a3b8; font-weight: 700;">4-MINUTE AUTONOMOUS JURY PITCH</span>
            </div>
            <h3 class="calc-title" style="color: #ffffff; font-size: 1.25rem; font-weight: 800; margin: 0;">
              🎬 Grand Finale Evaluation Tour &amp; Auto-Pilot
            </h3>
            <span class="calc-subtitle" style="color: #cbd5e1; font-size: 0.82rem; margin-top: 4px; display: block;">
              Autonomous voice-guided walkthrough showcasing DHARTI's 7 architectural pillars from multi-persona cockpit to cryptographic audit integrity.
            </span>
          </div>
          <div class="calc-hdr-right" style="display: flex; align-items: center; gap: 8px;">
            <button class="proof-btn-close" onclick="window.closeDemoAutopilotModal()" style="color: #ffffff; font-size: 1.5rem; background: none; border: none; cursor: pointer; padding: 4px 8px;">&times;</button>
          </div>
        </div>

        <!-- Modal Body -->
        <div class="calc-modal-body" style="padding: 20px 24px; max-height: calc(85vh - 140px); overflow-y: auto;">
          <!-- Launch Bar -->
          <div style="background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%); border: 1.5px solid #cbd5e1; border-radius: 10px; padding: 16px 20px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
            <div>
              <div style="font-size: 0.95rem; font-weight: 800; color: #002147; display: flex; align-items: center; gap: 8px;">
                <span>🎙️ NICCI Indian Voice Narration</span>
                <span style="background: #dcfce7; color: #166534; font-size: 0.70rem; font-weight: 800; padding: 2px 8px; border-radius: 12px; border: 1px solid #bbf7d0;">AI VOICE READY</span>
              </div>
              <div style="font-size: 0.76rem; color: #475569; margin-top: 3px;">
                Runs through all 7 statutory stages automatically with live Leaflet pan, ribbon simulation, and modal clearances.
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <button type="button" onclick="window.demoAutopilot.start(0, true)" style="background: linear-gradient(135deg, #ff9933 0%, #ea580c 100%); color: #002147; font-weight: 800; font-size: 0.88rem; padding: 9px 20px; border-radius: 6px; border: 1.5px solid #002147; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; box-shadow: 0 4px 12px rgba(234, 88, 12, 0.35);">
                <span>▶ Start 4-Min Walkthrough</span>
              </button>
              <button type="button" onclick="window.demoAutopilot.start(0, false)" style="background: #ffffff; color: #002147; font-weight: 700; font-size: 0.82rem; padding: 8px 16px; border-radius: 6px; border: 1.5px solid #cbd5e1; cursor: pointer;">
                <span>⚡ Silent Tour</span>
              </button>
            </div>
          </div>

          <!-- Section Label -->
          <div style="margin-top: 20px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 0.78rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; color: #002147;">
              Or Jump Directly to Any Feature (Jury Quick-Select):
            </span>
            <span style="font-size: 0.72rem; color: #64748b; font-weight: 600;">7 Architectural Demonstrations</span>
          </div>

          <!-- 7-Chapter Grid -->
          <div class="demo-modal-grid">
            ${this.steps.map((st, idx) => `
              <div class="demo-chapter-card" onclick="window.demoAutopilot.jumpToStep(${idx})">
                <div>
                  <div class="demo-chapter-num">CHAPTER ${idx + 1} OF 7</div>
                  <div class="demo-chapter-title">${st.title}</div>
                  <div class="demo-chapter-desc">${st.subtitle}</div>
                </div>
                <div class="demo-chapter-action">
                  <span>Explore Chapter</span>
                  <span>→</span>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Modal Footer -->
        <div class="calc-modal-footer" style="display: flex; justify-content: space-between; align-items: center; padding: 12px 24px; background: #f8fafc; border-top: 1px solid #e2e8f0;">
          <div style="font-size: 0.76rem; color: #64748b;">
            National Land Acquisition &amp; Infrastructure Control Plane · Powered by C++17 Core
          </div>
          <button type="button" class="btn-action btn-secondary" onclick="window.closeDemoAutopilotModal()" style="padding: 6px 16px; font-size: 0.8rem; font-weight: 700;">
            Close ✕
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    this.modalElement = modal;
  }

  /* ── Bottom Executive HUD ── */
  createHud() {
    if (this.hudElement) this.hudElement.remove();

    const hud = document.createElement("div");
    hud.id = "demo-autopilot-hud";
    hud.style.cssText = `
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, #002147 0%, #003366 100%);
      border: 1.5px solid #cbd5e1;
      border-top: 4px solid #ff9933;
      border-radius: 8px;
      box-shadow: 0 10px 30px rgba(0, 33, 71, 0.35);
      color: #ffffff;
      padding: 12px 20px;
      z-index: 999999;
      display: flex;
      align-items: center;
      gap: 16px;
      max-width: 860px;
      width: 92%;
      font-family: var(--font-main, sans-serif);
      animation: slideUpHud 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    `;

    document.body.appendChild(hud);
    this.hudElement = hud;
    this.updateHud();
  }

  updateHud() {
    if (!this.hudElement) return;
    const step = this.steps[this.currentStep];
    const pct = Math.round(((this.currentStep + 1) / this.totalSteps) * 100);

    this.hudElement.innerHTML = `
      <div style="width: 40px; height: 40px; border-radius: 6px; background: rgba(255,255,255,0.12); border: 1.5px solid rgba(255,255,255,0.25); display: flex; align-items: center; justify-content: center; font-size: 1.25rem; flex-shrink: 0;">
        🎬
      </div>
      <div style="flex: 1; min-width: 0;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
          <span style="font-size: 0.70rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #fbbf24;">
            DHARTI Auto-Pilot Presentation • Step ${this.currentStep + 1} of ${this.totalSteps} (${pct}%)
          </span>
          <span style="font-size: 0.70rem; color: #cbd5e1; font-family: var(--font-mono); display: flex; align-items: center; gap: 6px;">
            <span>${this.isPlaying ? "● PLAYING" : "❚❚ PAUSED"}</span>
            <span>•</span>
            <span style="color: ${this.ttsEnabled ? '#4ade80' : '#94a3b8'};">${this.ttsEnabled ? '🎙️ VOICE ON' : '🔇 MUTED'}</span>
          </span>
        </div>
        <div style="font-size: 0.90rem; font-weight: 700; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
          ${step.title}
        </div>
        <div style="font-size: 0.74rem; color: #e2e8f0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
          ${step.subtitle}
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">
        <button type="button" onclick="window.demoAutopilot.toggleVoice()" style="padding: 5px 9px; border-radius: 4px; background: ${this.ttsEnabled ? 'rgba(74, 222, 128, 0.2)' : 'rgba(255,255,255,0.1)'}; color: #ffffff; border: 1px solid ${this.ttsEnabled ? '#4ade80' : 'rgba(255,255,255,0.3)'}; cursor: pointer; font-size: 0.74rem;" title="Toggle NICCI Voice Narration">${this.ttsEnabled ? '🎙️' : '🔇'}</button>
        <button type="button" onclick="window.demoAutopilot.prev()" style="padding: 5px 9px; border-radius: 4px; background: rgba(255,255,255,0.15); color: #ffffff; border: 1px solid rgba(255,255,255,0.3); cursor: pointer; font-size: 0.74rem; font-weight: 700;" title="Previous Step">◀</button>
        ${
          this.isPlaying
            ? `<button type="button" onclick="window.demoAutopilot.pause()" style="padding: 5px 12px; border-radius: 4px; background: #fbbf24; color: #002147; border: 1px solid #f59e0b; cursor: pointer; font-size: 0.74rem; font-weight: 800;" title="Pause Auto-Pilot">❚❚ Pause</button>`
            : `<button type="button" onclick="window.demoAutopilot.resume()" style="padding: 5px 12px; border-radius: 4px; background: #22c55e; color: #ffffff; border: 1px solid #16a34a; cursor: pointer; font-size: 0.74rem; font-weight: 800;" title="Resume Auto-Pilot">▶ Resume</button>`
        }
        <button type="button" onclick="window.demoAutopilot.next()" style="padding: 5px 9px; border-radius: 4px; background: rgba(255,255,255,0.15); color: #ffffff; border: 1px solid rgba(255,255,255,0.3); cursor: pointer; font-size: 0.74rem; font-weight: 700;" title="Next Step">▶</button>
        <button type="button" onclick="window.openDemoAutopilotModal()" style="padding: 5px 9px; border-radius: 4px; background: rgba(255,255,255,0.15); color: #ffffff; border: 1px solid rgba(255,255,255,0.3); cursor: pointer; font-size: 0.74rem;" title="View Chapter Menu">☰</button>
        <button type="button" onclick="window.demoAutopilot.stop()" style="padding: 5px 10px; border-radius: 4px; background: #ef4444; color: #ffffff; border: 1px solid #dc2626; cursor: pointer; font-size: 0.74rem; font-weight: 800;" title="Exit Auto-Pilot">✕</button>
      </div>
    `;
  }
}

// Global Registration
if (typeof window !== "undefined") {
  window.demoAutopilot = new DemoAutopilotManager();
  window.startDemoAutopilot = (step = 0, voice = true) => window.demoAutopilot.start(step, voice);
  window.stopDemoAutopilot = () => window.demoAutopilot.stop();
  window.openDemoAutopilotModal = () => window.demoAutopilot.openModal();
  window.closeDemoAutopilotModal = () => window.demoAutopilot.closeModal();
}
