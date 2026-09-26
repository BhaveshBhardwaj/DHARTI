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

    // Operational Domain Pillars
    this.sections = [
      {
        id: "statutory",
        title: "Statutory Governance & Regulatory Clearance",
        badge: "🏛️ STATUTORY REGULATION",
        badgeClass: "badge-pillar-statutory"
      },
      {
        id: "spatial",
        title: "Spatial, Financial & Audit Projections",
        badge: "🗺️ SPATIAL & TREASURY",
        badgeClass: "badge-pillar-spatial"
      },
      {
        id: "citizen",
        title: "Citizen Transparency, Farmer Welfare & AI",
        badge: "🌾 CITIZEN TRANSPARENCY",
        badgeClass: "badge-pillar-citizen"
      }
    ];

    // 10 Flagship Priority Features with distinct visual themes and operational actions
    this.features = [
      // 1. Statutory Regulatory Workflows & Decision Portals
      {
        id: "feat-proposals",
        section: "statutory",
        tag: "STATUTORY REQUISITION",
        title: "e-Adhigrahan Portal",
        desc: "5-Gate Digital Scrutiny, Parivesh & RoR Clearance",
        icon: "🏛️",
        themeColor: "#ea580c",
        badgeBg: "#fff7ed",
        badgeColor: "#c2410c",
        iconBg: "linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)",
        btnText: "Open Portal ↗",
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
        id: "feat-calc",
        section: "statutory",
        tag: "COMPENSATION MATH",
        title: "Award Calculator",
        desc: "RFCTLARR Sec 26–30 First Schedule, 100% Solatium & 12% Interest",
        icon: "🧮",
        themeColor: "#e11d48",
        badgeBg: "#fff1f2",
        badgeColor: "#be123c",
        iconBg: "linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)",
        btnText: "Launch Math ↗",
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
        id: "feat-flowchart",
        section: "statutory",
        tag: "⭐ OFFICIAL FLOWCHART",
        title: "Statutory Process Flowchart",
        desc: "End-to-End 5-Stage / 8-Gate Decision Workflow & Evidence Rails",
        icon: "🔄",
        themeColor: "#4f46e5",
        badgeBg: "#eef2ff",
        badgeColor: "#4338ca",
        iconBg: "linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)",
        btnText: "Inspect Flowchart ↗",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (typeof window.openStatutoryFlowchartModal === "function") {
              window.openStatutoryFlowchartModal();
            }
          }, 120);
        }
      },

      // 2. Spatial, Financial & Audit Projections
      {
        id: "feat-gis",
        section: "spatial",
        tag: "SPATIAL & REVENUE PLOTS",
        title: "Cadastral GIS Map",
        desc: "Sub-Meter WGS84 Revenue Polygons & 6 Corridors",
        icon: "🗺️",
        themeColor: "#0284c7",
        badgeBg: "#f0f9ff",
        badgeColor: "#0369a1",
        iconBg: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)",
        btnText: "Explore Map ↗",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (window.app) window.app.switchTab("cockpit");
            const mapCanvas = document.getElementById("map-canvas");
            if (mapCanvas) {
              mapCanvas.scrollIntoView({ behavior: "smooth", block: "center" });
              if (typeof window.navigateToGisMap === "function") {
                window.navigateToGisMap(118);
              }
            }
          }, 120);
        }
      },
      {
        id: "feat-money-flow",
        section: "spatial",
        tag: "PUBLIC FINANCE PIPELINE",
        title: "Where Did ₹800 Cr Go?",
        desc: "Live PFMS Particle Physics: Capex to Escrow & DBT",
        icon: "💸",
        themeColor: "#d97706",
        badgeBg: "#fffbeb",
        badgeColor: "#b45309",
        iconBg: "linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)",
        btnText: "Trace Flow ↗",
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
        id: "feat-mis-report",
        section: "spatial",
        tag: "STATUTORY AUDIT DOSSIER",
        title: "Final MIS Executive Report",
        desc: "Print-Ready Government Dossier & Status Briefing",
        icon: "📋",
        themeColor: "#002147",
        badgeBg: "#f1f5f9",
        badgeColor: "#002147",
        iconBg: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
        btnText: "View Dossier ↗",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (window.app) {
              window.app.switchTab("mis");
              if (typeof window.app.renderMISReport === "function") {
                window.app.renderMISReport();
              }
            }
            const misSheet = document.getElementById("mis-report-view") || document.getElementById("panel-mis");
            if (misSheet) misSheet.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 120);
        }
      },
      {
        id: "feat-live-connect",
        section: "spatial",
        tag: "FEDERATED INGESTION",
        title: "Custom Data & Live Connect",
        desc: "15 Portals, Google Drive Vault, Neon PostGIS & Custom API",
        icon: "⚙️",
        themeColor: "#0d9488",
        badgeBg: "#f0fdfa",
        badgeColor: "#0f766e",
        iconBg: "linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)",
        btnText: "Configure Ingest ↗",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (typeof window.openLiveConnectModal === "function") {
              window.openLiveConnectModal();
            } else if (window.app && typeof window.app.openLiveConnectModal === "function") {
              window.app.openLiveConnectModal();
            }
          }, 120);
        }
      },

      // 3. Citizen Transparency, Farmer Welfare & AI
      {
        id: "feat-kisan-portal",
        section: "citizen",
        tag: "FARMER LANDOWNER",
        title: "किसान सेवा केंद्र",
        desc: "Survey Lookup, Hissa-Phani Residual Land & Grievance Docket",
        icon: "🌾",
        themeColor: "#16a34a",
        badgeBg: "#f0fdf4",
        badgeColor: "#15803d",
        iconBg: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
        btnText: "Open Kendra ↗",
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
        id: "feat-citizen-corner",
        section: "citizen",
        tag: "3-IN-1 PUBLIC HUB",
        title: "Citizen Self-Service Corner",
        desc: "Compensation Status, CALA Grievance Desk (15-Day SLA) & WhatsApp Bot",
        icon: "👤",
        themeColor: "#2563eb",
        badgeBg: "#eff6ff",
        badgeColor: "#1d4ed8",
        iconBg: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
        btnText: "Citizen Hub ↗",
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
        id: "feat-nicci",
        section: "citizen",
        tag: "MULTILINGUAL VOICE AI",
        title: "NICCI Legal Assistant",
        desc: "Instant Voice AI Statutory Advisory in 6 Indian Languages",
        icon: "🤖",
        themeColor: "#7c3aed",
        badgeBg: "#faf5ff",
        badgeColor: "#6d28d9",
        iconBg: "linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)",
        btnText: "Consult AI ↗",
        action: () => {
          this.closeModal();
          setTimeout(() => {
            if (window.dhariniAssistant) {
              window.dhariniAssistant.toggleChat(true);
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

  executeFeatureById(id) {
    const f = this.features.find((item) => item.id === id);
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
      <div class="calc-modal-dialog" style="max-width: 960px; width: 96%; max-height: 90vh; display: flex; flex-direction: column;">
        <!-- Modal Header -->
        <div class="calc-modal-header" style="background: linear-gradient(135deg, #002147 0%, #003366 100%) !important; color: #ffffff !important; border-bottom: 3.5px solid #ff9933; padding: 16px 24px; flex-shrink: 0;">
          <div class="calc-hdr-left">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
              <span class="proof-badge-official" style="background: rgba(255,153,51,0.22); color: #fed7aa; border: 1px solid rgba(255,153,51,0.45); font-weight: 800; font-size: 0.72rem;">
                🇮🇳 NATIONAL LAND ACQUISITION CONTROL PLANE
              </span>
              <span style="font-size: 0.72rem; color: #cbd5e1; font-weight: 700;">EXECUTIVE FEATURE NAVIGATOR</span>
            </div>
            <h3 class="calc-title" style="color: #ffffff !important; font-size: 1.25rem; font-weight: 800; margin: 0; display: flex; align-items: center; gap: 8px; text-shadow: 0 1px 3px rgba(0,0,0,0.5);">
              <span>⚡ DHARTI Priority Features &amp; Direct Navigator</span>
            </h3>
            <span class="calc-subtitle" style="color: #f1f5f9 !important; font-size: 0.82rem; margin-top: 3px; display: block;">
              Direct fast-track across DHARTI's statutory regulatory engines, spatial &amp; financial intelligence, and citizen touchpoints.
            </span>
          </div>
          <div class="calc-hdr-right" style="display: flex; align-items: center; gap: 8px;">
            <button class="proof-btn-close" onclick="window.closeDemoAutopilotModal()" style="color: #ffffff; font-size: 1.5rem; background: none; border: none; cursor: pointer; padding: 4px 8px;" title="Close">&times;</button>
          </div>
        </div>

        <!-- Modal Body -->
        <div class="calc-modal-body" style="padding: 16px 22px; overflow-y: auto; background: #f8fafc; flex: 1;">
          ${this.sections.map((sec) => {
            const secFeatures = this.features.filter((f) => f.section === sec.id);
            return `
              <div class="navigator-section-group">
                <div class="navigator-section-hdr">
                  <span class="navigator-section-badge ${sec.badgeClass}">${sec.badge}</span>
                  <span class="navigator-section-title">${sec.title}</span>
                  <span class="navigator-section-count">${secFeatures.length} Modules</span>
                </div>
                <div class="demo-modal-grid">
                  ${secFeatures.map((f) => `
                    <div class="demo-chapter-card" style="border-left: 4.5px solid ${f.themeColor};" onclick="window.demoAutopilot.executeFeatureById('${f.id}')" title="Click to open ${f.title}">
                      <div class="demo-card-icon-box" style="background: ${f.iconBg}; border: 1.5px solid ${f.themeColor}33; color: ${f.themeColor};">
                        ${f.icon}
                      </div>
                      <div class="demo-card-content">
                        <div class="demo-chapter-num" style="color: ${f.badgeColor}; background: ${f.badgeBg}; padding: 1px 6px; border-radius: 4px; display: inline-block; width: fit-content; font-size: 0.65rem; border: 1px solid ${f.themeColor}25;">
                          ${f.tag}
                        </div>
                        <div class="demo-chapter-title">${f.title}</div>
                        <div class="demo-chapter-desc">${f.desc}</div>
                      </div>
                      <div class="demo-chapter-action" style="background: ${f.badgeBg}; color: ${f.themeColor}; border: 1px solid ${f.themeColor}44;">
                        <span>${f.btnText}</span>
                      </div>
                    </div>
                  `).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <!-- Modal Footer -->
        <div class="calc-modal-footer" style="display: flex; justify-content: space-between; align-items: center; padding: 12px 24px; background: #ffffff; border-top: 1.5px solid #cbd5e1; flex-shrink: 0;">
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

  /* ── Statutory Process Flowchart Modal ── */
  openFlowchartModal() {
    let modal = document.getElementById("statutory-flowchart-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "statutory-flowchart-modal";
      modal.className = "calc-modal-overlay";
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("role", "dialog");
      modal.onclick = (e) => {
        if (e.target === modal) this.closeFlowchartModal();
      };

      modal.innerHTML = `
        <div class="calc-modal-dialog" style="max-width: 980px; width: 96%; max-height: 90vh; display: flex; flex-direction: column;">
          <!-- Modal Header -->
          <div class="calc-modal-header" style="background: linear-gradient(135deg, #002147 0%, #003366 100%) !important; color: #ffffff !important; border-bottom: 3.5px solid #ff9933; padding: 16px 24px; flex-shrink: 0;">
            <div class="calc-hdr-left">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                <span class="proof-badge-official" style="background: rgba(255,153,51,0.25); color: #fed7aa; border: 1px solid rgba(255,153,51,0.5); font-weight: 800; font-size: 0.72rem;">
                  🇮🇳 RFCTLARR ACT 2013 &amp; NH ACT 1956
                </span>
                <span style="font-size: 0.72rem; color: #cbd5e1; font-weight: 700;">STATUTORY DECISION FLOWCHART</span>
              </div>
              <h3 class="calc-title" style="color: #ffffff !important; font-size: 1.25rem; font-weight: 800; margin: 0; text-shadow: 0 1px 3px rgba(0,0,0,0.5);">
                End-to-End Land Acquisition Workflow &amp; Evidence Gates
              </h3>
              <span class="calc-subtitle" style="color: #f1f5f9 !important; font-size: 0.82rem; margin-top: 3px; display: block;">
                Parallel Track Progression: Project agency, revenue collector, judiciary, and citizen R&amp;R (PS 26016 Core)
              </span>
            </div>
            <div class="calc-hdr-right" style="display: flex; align-items: center; gap: 8px;">
              <button class="proof-btn-close" onclick="window.closeStatutoryFlowchartModal()" style="color: #ffffff; font-size: 1.5rem; background: none; border: none; cursor: pointer; padding: 4px 8px;" title="Close">&times;</button>
            </div>
          </div>

          <!-- Modal Body -->
          <div class="calc-modal-body" style="padding: 20px 24px; overflow-y: auto; background: #f8fafc; flex: 1;">
            <!-- Flowchart Pipeline (5 Milestones) -->
            <div class="flowchart-pipeline-container">
              <div class="flowchart-step-card" style="border-top: 4px solid #ea580c;">
                <div class="flowchart-step-badge" style="background: #fff7ed; color: #c2410c; border: 1px solid #fed7aa;">STAGE 1</div>
                <div class="flowchart-step-title">Requisition &amp; DPR</div>
                <div class="flowchart-step-desc">Alignment Freezing, Purpose, Initial Budget &amp; Scrutiny</div>
                <div class="flowchart-step-meta">
                  <span>🏛️ e-Adhigrahan Portal</span>
                  <span>🌿 Parivesh MoEFCC</span>
                </div>
                <button type="button" class="flowchart-step-btn" onclick="window.closeStatutoryFlowchartModal(); if(window.openProposalGateway) window.openProposalGateway('scrutiny');">
                  Requisition Gateway ➔
                </button>
              </div>

              <div class="flowchart-arrow">➔</div>

              <div class="flowchart-step-card" style="border-top: 4px solid #0284c7;">
                <div class="flowchart-step-badge" style="background: #f0f9ff; color: #0369a1; border: 1px solid #bae6fd;">STAGE 2</div>
                <div class="flowchart-step-title">Cadastral Survey &amp; JMS</div>
                <div class="flowchart-step-desc">Joint Measurement, DGPS Demarcation &amp; Area Concordance</div>
                <div class="flowchart-step-meta">
                  <span>🗺️ Cadastral GIS (PostGIS)</span>
                  <span>🛰️ Survey of India</span>
                </div>
                <button type="button" class="flowchart-step-btn" onclick="window.closeStatutoryFlowchartModal(); if(window.app) window.app.switchTab('cockpit');">
                  Explore GIS Map ➔
                </button>
              </div>

              <div class="flowchart-arrow">➔</div>

              <div class="flowchart-step-card" style="border-top: 4px solid #16a34a;">
                <div class="flowchart-step-badge" style="background: #f0fdf4; color: #15803d; border: 1px solid #bbf7d0;">STAGE 3</div>
                <div class="flowchart-step-title">SIA &amp; Citizen R&amp;R</div>
                <div class="flowchart-step-desc">Section 15 Objections, Speaking Orders &amp; Family Welfare</div>
                <div class="flowchart-step-meta">
                  <span>🌾 Kisan Seva Portal</span>
                  <span>👤 Citizen Grievance (15d SLA)</span>
                </div>
                <button type="button" class="flowchart-step-btn" onclick="window.closeStatutoryFlowchartModal(); if(window.kisanPortal) window.kisanPortal.open();">
                  Kisan Seva Portal ➔
                </button>
              </div>

              <div class="flowchart-arrow">➔</div>

              <div class="flowchart-step-card" style="border-top: 4px solid #e11d48;">
                <div class="flowchart-step-badge" style="background: #fff1f2; color: #be123c; border: 1px solid #fecdd3;">STAGE 4</div>
                <div class="flowchart-step-title">Award Determination</div>
                <div class="flowchart-step-desc">Sec 26–30: Circle Rate × Multiplier, 100% Solatium &amp; 12% Interest</div>
                <div class="flowchart-step-meta">
                  <span>🧮 RFCTLARR Calculator</span>
                  <span>📜 State RoR / Circle Rate</span>
                </div>
                <button type="button" class="flowchart-step-btn" onclick="window.closeStatutoryFlowchartModal(); if(window.awardCalculator) window.awardCalculator.open();">
                  Award Calculator ➔
                </button>
              </div>

              <div class="flowchart-arrow">➔</div>

              <div class="flowchart-step-card" style="border-top: 4px solid #d97706;">
                <div class="flowchart-step-badge" style="background: #fffbeb; color: #b45309; border: 1px solid #fde68a;">STAGE 5</div>
                <div class="flowchart-step-title">PFMS Settlement &amp; PCI</div>
                <div class="flowchart-step-desc">Direct DBT, Disputed Escrow (WP 4021) &amp; Frontage Handover</div>
                <div class="flowchart-step-meta">
                  <span>💸 PFMS ₹800 Cr Conduit</span>
                  <span>🛣️ Physical Continuity (PCI)</span>
                </div>
                <button type="button" class="flowchart-step-btn" onclick="window.closeStatutoryFlowchartModal(); if(window.app) window.app.switchTab('cockpit'); setTimeout(() => { const mf = document.getElementById('animated-money-flow-section'); if(mf) mf.scrollIntoView({behavior:'smooth'}); }, 150);">
                  PFMS Money Flow ➔
                </button>
              </div>
            </div>

            <!-- Parallel Evidence Rails -->
            <div class="flowchart-evidence-rails" style="margin-top: 20px; background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 8px; padding: 14px 18px;">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
                <div style="font-size: 0.82rem; font-weight: 800; color: #002147; display: flex; align-items: center; gap: 6px;">
                  <span>⚖️</span> PARALLEL CROSS-AGENCY EVIDENCE GATES &amp; AUDIT RAILS
                </div>
                <span style="font-size: 0.72rem; color: #16a34a; font-weight: 700; background: #dcfce7; padding: 2px 8px; border-radius: 4px; border: 1px solid #86efac;">
                  ● 100% EVIDENCE GATED
                </span>
              </div>
              <div class="evidence-rails-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px;">
                <div class="rail-item" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px 12px;">
                  <div style="font-size: 0.76rem; font-weight: 800; color: #0f766e;">🌿 MoEFCC Parivesh</div>
                  <div style="font-size: 0.70rem; color: #64748b; margin-top: 2px;">Environmental &amp; Forest Stage-I/II Clearances</div>
                </div>
                <div class="rail-item" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px 12px;">
                  <div style="font-size: 0.76rem; font-weight: 800; color: #1e40af;">📜 State Land Records (Bhoomi)</div>
                  <div style="font-size: 0.70rem; color: #64748b; margin-top: 2px;">RoR Title, Mutation Concordance &amp; Encumbrances</div>
                </div>
                <div class="rail-item" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px 12px;">
                  <div style="font-size: 0.76rem; font-weight: 800; color: #b91c1c;">⚖️ e-Courts National Grid</div>
                  <div style="font-size: 0.70rem; color: #64748b; margin-top: 2px;">Injunctions, Stay Orders &amp; WP 4021 Hold Verification</div>
                </div>
                <div class="rail-item" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px 12px;">
                  <div style="font-size: 0.76rem; font-weight: 800; color: #c2410c;">💳 PFMS Treasury Conduit</div>
                  <div style="font-size: 0.70rem; color: #64748b; margin-top: 2px;">Aadhaar DBT, Escrow Waterfall &amp; 3H(4) Court Deposits</div>
                </div>
                <div class="rail-item" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px 12px;">
                  <div style="font-size: 0.76rem; font-weight: 800; color: #0284c7;">🛰️ PostGIS Spatial Vault</div>
                  <div style="font-size: 0.70rem; color: #64748b; margin-top: 2px;">Sub-Centimeter WGS84 Geo-Fencing &amp; Frontage PCI</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Modal Footer -->
          <div class="calc-modal-footer" style="display: flex; justify-content: space-between; align-items: center; padding: 14px 24px; background: #ffffff; border-top: 1.5px solid #cbd5e1; flex-shrink: 0;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <button type="button" class="btn-action btn-primary" onclick="window.closeStatutoryFlowchartModal(); if(window.app) window.app.switchTab('cockpit'); setTimeout(() => { const st = document.querySelector('.lifecycle-stepper-section'); if(st) { st.scrollIntoView({behavior:'smooth', block:'center'}); st.classList.add('section-highlight-pulse'); setTimeout(() => st.classList.remove('section-highlight-pulse'), 3000); } }, 150);" style="background: #002147; color: #ffffff; padding: 7px 16px; font-size: 0.82rem; font-weight: 800; border-radius: 6px; border: 1.5px solid #002147;">
                🚀 Inspect Live Stepper on Cockpit ↗
              </button>
              <span style="font-size: 0.76rem; color: #64748b;">Click any stage card above to open its statutory tool directly.</span>
            </div>
            <button type="button" class="btn-action btn-secondary" onclick="window.closeStatutoryFlowchartModal()" style="padding: 6px 16px; font-size: 0.8rem; font-weight: 700;">
              Close ✕
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  closeFlowchartModal() {
    const modal = document.getElementById("statutory-flowchart-modal");
    if (modal) {
      modal.classList.add("hidden");
      document.body.style.overflow = "";
    }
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
  window.openStatutoryFlowchartModal = () => window.demoAutopilot.openFlowchartModal();
  window.closeStatutoryFlowchartModal = () => window.demoAutopilot.closeFlowchartModal();
}
