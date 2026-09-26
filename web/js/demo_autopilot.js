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
    this.ttsEnabled = false; // Voice narration disabled by default
    this.totalSteps = 7;
    this.stepDuration = 18000;

    // 12 Core Flagship Features for Quick Go-Through & Direct Redirection
    this.features = [
      {
        id: "feat-proposals",
        tag: "01 · Statutory Requisition",
        title: "e-Adhigrahan Portal",
        desc: "Online Requisition & 5-Gate Scrutiny",
        icon: "🏛️",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (typeof window.openProposalGateway === "function") {
              window.openProposalGateway("scrutiny");
            }
          }, 120);
        }
      },
      {
        id: "feat-gis",
        tag: "02 · National Corridor GIS",
        title: "Cadastral GIS Map",
        desc: "Sub-Meter Plots & 6 Priority Corridors",
        icon: "🗺️",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (window.app) window.app.switchTab("cockpit");
            const mapCanvas = document.getElementById("map-canvas");
            if (mapCanvas) mapCanvas.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 120);
        }
      },
      {
        id: "feat-ribbon",
        tag: "03 · Physical Continuity",
        title: "\"The Broken Highway\" Ribbon",
        desc: "PCI 61.7% Severance Gap & 1-Click Unlock",
        icon: "🚧",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (window.app) window.app.switchTab("cockpit");
            const ribbon = document.getElementById("corridor-highway-ribbon-card");
            if (ribbon) {
              ribbon.scrollIntoView({ behavior: "smooth", block: "center" });
              ribbon.classList.add("section-highlight-pulse");
              setTimeout(() => ribbon.classList.remove("section-highlight-pulse"), 2500);
            }
          }, 120);
        }
      },
      {
        id: "feat-money-flow",
        tag: "04 · Public Finance",
        title: "Where Did ₹800 Cr Go?",
        desc: "Live PFMS Capex to Escrow & DBT Flow",
        icon: "💸",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (window.app) window.app.switchTab("cockpit");
            const mf = document.getElementById("animated-money-flow-section");
            if (mf) {
              mf.scrollIntoView({ behavior: "smooth", block: "center" });
              mf.classList.add("section-highlight-pulse");
              setTimeout(() => mf.classList.remove("section-highlight-pulse"), 2500);
            }
          }, 120);
        }
      },
      {
        id: "feat-calc",
        tag: "05 · Statutory Compensation",
        title: "Award Calculator",
        desc: "RFCTLARR Sec 23/3G Math & Solatium",
        icon: "🧮",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (typeof window.openAwardCalculator === "function") {
              window.openAwardCalculator("101");
            } else if (window.awardCalculator) {
              window.awardCalculator.open("101");
            }
          }, 120);
        }
      },
      {
        id: "feat-nicci",
        tag: "06 · Multilingual Voice AI",
        title: "NICCI Legal Assistant",
        desc: "Voice AI Statutory Advisory in 6 Languages",
        icon: "🤖",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (window.dhariniAssistant) {
              window.dhariniAssistant.toggleChat(true);
            }
          }, 120);
        }
      },
      {
        id: "feat-citizen-corner",
        tag: "07 · Citizen Empowerment",
        title: "Citizen Corner Portal",
        desc: "Unified Self-Service Claims & Docket",
        icon: "👤",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (typeof window.openCitizenCorner === "function") {
              window.openCitizenCorner();
            }
          }, 120);
        }
      },
      {
        id: "feat-kisan-portal",
        tag: "08 · Landowner Transparency",
        title: "किसान सेवा केंद्र",
        desc: "Survey Lookup & Hissa-Phani Passbook",
        icon: "🌾",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (typeof window.openKisanPortal === "function") {
              window.openKisanPortal();
            } else if (window.kisanPortal) {
              window.kisanPortal.open();
            }
          }, 120);
        }
      },
      {
        id: "feat-whatsapp",
        tag: "09 · Mobile Simulator",
        title: "WhatsApp Kisan Bot",
        desc: "Conversational Grievance & Voice Status",
        icon: "💬",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (window.whatsappKisanBot) {
              window.whatsappKisanBot.toggleModal();
            }
          }, 120);
        }
      },
      {
        id: "feat-live-connect",
        tag: "10 · Cloud Ingestion",
        title: "Live Connect & Vault",
        desc: "Federated Portals, Drive & PostGIS Sync",
        icon: "⚙️",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (typeof window.openLiveConnectModal === "function") {
              window.openLiveConnectModal();
            } else if (window.app && window.app.openLiveConnectModal) {
              window.app.openLiveConnectModal();
            }
          }, 120);
        }
      },
      {
        id: "feat-audit",
        tag: "11 · CAG Forensic Audit",
        title: "Bitemporal Audit Ledger",
        desc: "RFC 6234 SHA-256 Cryptographic Hashes",
        icon: "⏱️",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (window.app) window.app.switchTab("history-timeline");
            const timeline = document.getElementById("history-timeline-view-container") || document.getElementById("panel-history");
            if (timeline) timeline.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 120);
        }
      },
      {
        id: "feat-charts",
        tag: "12 · Executive Intelligence",
        title: "Visual Analytics Suite",
        desc: "State Progress & Compensation Charts",
        icon: "📊",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (window.app) window.app.switchTab("cockpit");
            if (typeof window.scrollToDashboardSection === "function") {
              window.scrollToDashboardSection("dashboard-charts-section");
            } else {
              const charts = document.getElementById("dashboard-charts-section");
              if (charts) charts.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          }, 120);
        }
      }
    ];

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
        subtitle: "Online Requisition Submission & 5-Gate Statutory Clearance Workflow",
        narration: "For statutory land acquisition management: Requiring bodies submit digital land requisitions that advance through five strict statutory scrutiny gates, from Parivesh environmental clearance to physical possession.",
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

    const isFemale = v => /\b(female|neerja|heera|veena|raveena|swara|kalpana|shruti|pallavi|aarohi|harpreet|raavi|kavya|zira|hazel|sonia|aria|jenny)\b/i.test(v.name);
    const isMale = v => /\b(male|ravi|mohan|valluvar|hemant|madhur|manohar|prabhat|david|mark|george|guy)\b/i.test(v.name);

    const matchers = [
      // Primary: Indian English female voices (Microsoft Neerja, Heera, Veena, Raveena)
      v => (v.lang === "en-IN" || v.lang === "en_IN") && isFemale(v),
      v => (v.lang === "en-IN" || v.lang === "en_IN") && !isMale(v),
      // Fallback: Hindi female voice (Swara, Kalpana)
      v => (v.lang === "hi-IN" || v.lang === "hi_IN") && isFemale(v),
      // Fallback: British/US English female (close phonetic cadence, natural female)
      v => (v.lang === "en-GB" || v.lang === "en_GB" || v.lang === "en-US") && isFemale(v),
      v => isFemale(v),
      v => !isMale(v),
    ];

    for (const test of matchers) {
      const found = voices.find(test);
      if (found) return found;
    }
    return voices.find(isFemale) || voices.find(v => !isMale(v)) || voices[0] || null;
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

  executeFeature(index) {
    const f = this.features[index];
    if (f && typeof f.action === "function") {
      f.action();
    }
  }

  /* ── Interactive Evaluator Presentation Modal (Popup) ── */
  openModal() {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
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
      <div class="calc-modal-dialog" style="max-width: 960px; width: 95%;">
        <!-- Modal Header -->
        <div class="calc-modal-header" style="background: linear-gradient(135deg, #002147 0%, #003366 100%); color: #ffffff; border-bottom: 3px solid #ff9933; padding: 16px 24px;">
          <div class="calc-hdr-left">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
              <span class="proof-badge-official" style="background: rgba(255,153,51,0.22); color: #fed7aa; border: 1px solid rgba(255,153,51,0.45); font-weight: 800; font-size: 0.72rem;">
                🇮🇳 NATIONAL LAND ACQUISITION CONTROL PLANE
              </span>
              <span style="font-size: 0.72rem; color: #94a3b8; font-weight: 700;">INTERACTIVE FEATURE NAVIGATOR</span>
            </div>
            <h3 class="calc-title" style="color: #ffffff; font-size: 1.25rem; font-weight: 800; margin: 0; display: flex; align-items: center; gap: 8px;">
              <span>⚡ Platform Quick Go-Through &amp; Feature Hub</span>
            </h3>
            <span class="calc-subtitle" style="color: #cbd5e1; font-size: 0.82rem; margin-top: 3px; display: block;">
              Select any core engine, statutory clearance portal, AI assistant, or citizen interface to navigate directly.
            </span>
          </div>
          <div class="calc-hdr-right" style="display: flex; align-items: center; gap: 8px;">
            <button class="proof-btn-close" onclick="window.closeDemoAutopilotModal()" style="color: #ffffff; font-size: 1.5rem; background: none; border: none; cursor: pointer; padding: 4px 8px;" title="Close">&times;</button>
          </div>
        </div>

        <!-- Modal Body -->
        <div class="calc-modal-body" style="padding: 16px 20px; max-height: calc(85vh - 120px); overflow-y: auto;">
          <!-- 12-Feature Grid -->
          <div class="demo-modal-grid">
            ${this.features.map((f, idx) => `
              <div class="demo-chapter-card" onclick="window.demoAutopilot.executeFeature(${idx})" title="Click to open ${f.title}">
                <div class="demo-card-icon-box">${f.icon}</div>
                <div class="demo-card-content">
                  <div class="demo-chapter-num">${f.tag}</div>
                  <div class="demo-chapter-title">${f.title}</div>
                  <div class="demo-chapter-desc">${f.desc}</div>
                </div>
                <div class="demo-chapter-action">➔</div>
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
