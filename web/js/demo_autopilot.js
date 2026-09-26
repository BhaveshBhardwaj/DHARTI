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
        isWide: true,
        tag: "OFFICIAL DECISION FLOWCHART",
        title: "Statutory Process Flowchart",
        desc: "Interactive 5-Stage Lifecycle Journey, Parallel Evidence Rails & Cross-Agency Clearances",
        icon: "🔄",
        themeColor: "#4f46e5",
        badgeBg: "#eef2ff",
        badgeColor: "#4338ca",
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
        desc: "Sub-Meter WGS84 Revenue Polygons, Mutation Boundaries & 6 Corridors",
        icon: "🗺️",
        themeColor: "#0284c7",
        badgeBg: "#f0f9ff",
        badgeColor: "#0369a1",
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
        desc: "Live PFMS Particle Physics: Capex Allocation to Escrow & Landowner DBT",
        icon: "💸",
        themeColor: "#d97706",
        badgeBg: "#fffbeb",
        badgeColor: "#b45309",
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
        desc: "Print-Ready Government Dossier, Acquisition Summaries & Status Briefing",
        icon: "📋",
        themeColor: "#002147",
        badgeBg: "#f1f5f9",
        badgeColor: "#002147",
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
        desc: "15 Portals, Google Drive Vault, Neon PostGIS & Custom API Endpoint Ingestion",
        icon: "⚙️",
        themeColor: "#0d9488",
        badgeBg: "#f0fdfa",
        badgeColor: "#0f766e",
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
        id: "feat-citizen-corner",
        section: "citizen",
        isWide: true,
        tag: "3-IN-1 CITIZEN HUB",
        title: "Citizen Self-Service Corner",
        desc: "Direct Compensation Status, CALA Grievance Desk (15-Day Statutory SLA) & WhatsApp Bot",
        icon: "👤",
        themeColor: "#2563eb",
        badgeBg: "#eff6ff",
        badgeColor: "#1d4ed8",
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
        id: "feat-kisan-portal",
        section: "citizen",
        tag: "FARMER LANDOWNER",
        title: "किसान सेवा केंद्र",
        desc: "Survey Lookup, Hissa-Phani Residual Land Certificate & Grievance Docket",
        icon: "🌾",
        themeColor: "#16a34a",
        badgeBg: "#f0fdf4",
        badgeColor: "#15803d",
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
        id: "feat-nicci",
        section: "citizen",
        tag: "MULTILINGUAL VOICE AI",
        title: "NICCI Legal Assistant",
        desc: "Instant Voice AI Statutory Precedent Advisory in 6 Indian Languages",
        icon: "🤖",
        themeColor: "#7c3aed",
        badgeBg: "#faf5ff",
        badgeColor: "#6d28d9",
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

  /* ── Authentic Government of India Vector SVGs ── */
  getGovSvg(id) {
    switch (id) {
      case "feat-proposals":
        // Administrative Columned Legislative Façade
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M3 10h18M5 10v11M19 10v11M9 10v11M15 10v11M12 3l9 7H3l9-7z"/></svg>`;
      case "feat-calc":
        // Award Calculator & Solatium Matrix
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="10" y2="10"/><line x1="14" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="10" y2="14"/><line x1="14" y1="14" x2="16" y2="14"/><line x1="8" y1="18" x2="16" y2="18"/></svg>`;
      case "feat-flowchart":
        // Decision Flowchart Nodes
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M6 9v3a3 3 0 0 0 3 3h3m6-6v3a3 3 0 0 1-3 3"/></svg>`;
      case "feat-gis":
        // Cadastral Spatial Boundary Map
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`;
      case "feat-money-flow":
        // Rupee Treasury Escrow Conduit
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12M6 8h12M6 13l8.5 8M6 8a5 5 0 0 0 5 5h1a4 4 0 0 0 0-8"/></svg>`;
      case "feat-mis-report":
        // Official State Audit Dossier & Seal
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`;
      case "feat-live-connect":
        // Database & Cloud Ingestion Hub
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`;
      case "feat-kisan-portal":
        // Farmer Welfare & Agricultural Passbook
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v8M8 12h8"/></svg>`;
      case "feat-citizen-corner":
        // Citizen Grievance & Public Rights Shield
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
      case "feat-nicci":
        // Legal Precedent & Statutory AI Gavel
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 13l-7.5 7.5a2.12 2.12 0 1 1-3-3L11 10"/><path d="M16 16l6-6-3-3-6 6 3 3z"/><path d="M8 8l2-2"/><path d="M9 3l4 4"/></svg>`;
      default:
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>`;
    }
  }

  /* ── Interactive Evaluator Presentation Modal (Popup) ── */
  openModal() {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    const existing = document.getElementById("demo-autopilot-modal");
    if (existing) existing.remove();
    this.buildModal();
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
    if (existing) existing.remove();

    const modal = document.createElement("div");
    modal.id = "demo-autopilot-modal";
    modal.className = "calc-modal-overlay hidden";
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("role", "dialog");
    modal.onclick = (e) => {
      if (e.target === modal) this.closeModal();
    };

    modal.innerHTML = `
      <div class="calc-modal-dialog">
        <!-- Tricolor Accent Ribbon -->
        <div class="gov-modal-tricolor-bar"></div>

        <!-- Official Government Header (Clean White / Pure GoI Styling) -->
        <div class="gov-modal-header">
          <div class="gov-modal-hdr-left">
            <div class="gov-modal-emblem-row">
              <span class="gov-emblem-badge">🇮🇳 भारत सरकार · GOVERNMENT OF INDIA</span>
              <span class="gov-emblem-sep">•</span>
              <span class="gov-emblem-sub">ग्रामीण विकास मंत्रालय | MINISTRY OF RURAL DEVELOPMENT</span>
            </div>
            <h3 class="gov-modal-title">
              <span>राष्ट्रीय भूमि अधिग्रहण नियंत्रण प्रणाली · त्वरित नेविगेटर</span>
              <span class="gov-modal-title-en">DHARTI National Platform · Priority Feature Navigator</span>
            </h3>
            <p class="gov-modal-desc">
              Direct executive fast-track across RFCTLARR 2013 statutory gateways, cadastral GIS demarcation, public financial conduits, and citizen touchpoints.
            </p>
          </div>
          <div class="gov-modal-hdr-right">
            <button class="gov-modal-close-btn" onclick="window.closeDemoAutopilotModal()" title="Close Navigator">✕</button>
          </div>
        </div>

        <!-- Modal Body (Zero Horizontal Scroll!) -->
        <div class="calc-modal-body">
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
                    <div class="demo-chapter-card ${f.isWide ? 'demo-card-wide' : ''}" style="border-left: 4px solid ${f.themeColor};" onclick="window.demoAutopilot.executeFeatureById('${f.id}')" title="Click to open ${f.title}">
                      <div class="demo-card-icon-box" style="color: ${f.themeColor}; background: ${f.badgeBg}; border: 1.5px solid ${f.themeColor}33;">
                        ${this.getGovSvg(f.id)}
                      </div>
                      <div class="demo-card-content">
                        <div class="demo-card-meta-row">
                          <span class="demo-chapter-num" style="color: ${f.badgeColor}; background: ${f.badgeBg}; border: 1px solid ${f.themeColor}33;">
                            ${f.tag}
                          </span>
                          ${f.isWide ? '<span class="gov-flagship-pill">⭐ APEX WORKFLOW</span>' : ''}
                        </div>
                        <div class="demo-chapter-title">${f.title}</div>
                        <div class="demo-chapter-desc">${f.desc}</div>
                      </div>
                      <div class="demo-chapter-action" style="border: 1.5px solid ${f.themeColor}; color: ${f.themeColor}; background: #ffffff;">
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
        <div class="calc-modal-footer" style="display: flex; justify-content: space-between; align-items: center; padding: 12px 22px; background: #ffffff; border-top: 1.5px solid #cbd5e1; flex-shrink: 0;">
          <div style="font-size: 0.74rem; color: #64748b; display: flex; align-items: center; gap: 8px;">
            <span style="font-weight: 700; color: #002147;">DHARTI Control Plane</span>
            <span>•</span>
            <span>C++17 Engine &amp; PostGIS Vectors</span>
          </div>
          <button type="button" class="btn-action btn-secondary" onclick="window.closeDemoAutopilotModal()" style="padding: 6px 18px; font-size: 0.8rem; font-weight: 700; border-radius: 4px; border: 1.5px solid #cbd5e1; background: #f8fafc; color: #002147; cursor: pointer;">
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
    const existing = document.getElementById("statutory-flowchart-modal");
    if (existing) existing.remove();

    const modal = document.createElement("div");
    modal.id = "statutory-flowchart-modal";
    modal.className = "calc-modal-overlay";
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("role", "dialog");
    modal.onclick = (e) => {
      if (e.target === modal) this.closeFlowchartModal();
    };

    modal.innerHTML = `
      <div class="calc-modal-dialog">
        <!-- Tricolor Accent Ribbon -->
        <div class="gov-modal-tricolor-bar"></div>

        <!-- Official Government Header -->
        <div class="gov-modal-header">
          <div class="gov-modal-hdr-left">
            <div class="gov-modal-emblem-row">
              <span class="gov-emblem-badge">🇮🇳 RFCTLARR ACT 2013 &amp; NH ACT 1956</span>
              <span class="gov-emblem-sep">•</span>
              <span class="gov-emblem-sub">STATUTORY DECISION FLOWCHART · PARALLEL EVIDENCE GATES</span>
            </div>
            <h3 class="gov-modal-title">
              <span>भूमि अधिग्रहण सांविधिक प्रक्रिया प्रवाह एवं साक्ष्य गेट्स</span>
              <span class="gov-modal-title-en">End-to-End Statutory Acquisition Workflow &amp; Regulatory Gateways</span>
            </h3>
            <p class="gov-modal-desc">
              Parallel Track Progression: Project agency, revenue collector, judiciary, and citizen R&amp;R (Problem Statement 26016 Core)
            </p>
          </div>
          <div class="gov-modal-hdr-right">
            <button class="gov-modal-close-btn" onclick="window.closeStatutoryFlowchartModal()" title="Close Flowchart">✕</button>
          </div>
        </div>

        <!-- Modal Body (Zero Horizontal Scroll!) -->
        <div class="calc-modal-body" style="padding: 16px 20px; overflow-y: auto; overflow-x: hidden; background: #f8fafc; flex: 1;">
          <!-- Flowchart Pipeline (5 Milestones) -->
          <div class="flowchart-pipeline-container">
            <div class="flowchart-step-card" style="border-top: 3.5px solid #ea580c;">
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

            <div class="flowchart-step-card" style="border-top: 3.5px solid #0284c7;">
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

            <div class="flowchart-step-card" style="border-top: 3.5px solid #16a34a;">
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

            <div class="flowchart-step-card" style="border-top: 3.5px solid #e11d48;">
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

            <div class="flowchart-step-card" style="border-top: 3.5px solid #d97706;">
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
          <div class="flowchart-evidence-rails" style="margin-top: 14px; background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 6px; padding: 12px 16px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
              <div style="font-size: 0.80rem; font-weight: 800; color: #002147; display: flex; align-items: center; gap: 6px;">
                <span>⚖️</span> PARALLEL CROSS-AGENCY EVIDENCE GATES &amp; AUDIT RAILS
              </div>
              <span style="font-size: 0.70rem; color: #15803d; font-weight: 700; background: #dcfce7; padding: 2px 7px; border-radius: 3px; border: 1px solid #86efac;">
                ● 100% EVIDENCE GATED
              </span>
            </div>
            <div class="evidence-rails-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 8px;">
              <div class="rail-item" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 5px; padding: 7px 10px;">
                <div style="font-size: 0.74rem; font-weight: 800; color: #0f766e;">🌿 MoEFCC Parivesh</div>
                <div style="font-size: 0.68rem; color: #64748b; margin-top: 2px;">Environmental &amp; Forest Clearances</div>
              </div>
              <div class="rail-item" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 5px; padding: 7px 10px;">
                <div style="font-size: 0.74rem; font-weight: 800; color: #1e40af;">📜 State Bhoomi / RoR</div>
                <div style="font-size: 0.68rem; color: #64748b; margin-top: 2px;">Title &amp; Mutation Concordance</div>
              </div>
              <div class="rail-item" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 5px; padding: 7px 10px;">
                <div style="font-size: 0.74rem; font-weight: 800; color: #b91c1c;">⚖️ e-Courts National Grid</div>
                <div style="font-size: 0.68rem; color: #64748b; margin-top: 2px;">Stay Orders &amp; WP 4021 Hold Check</div>
              </div>
              <div class="rail-item" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 5px; padding: 7px 10px;">
                <div style="font-size: 0.74rem; font-weight: 800; color: #c2410c;">💳 PFMS Treasury Conduit</div>
                <div style="font-size: 0.68rem; color: #64748b; margin-top: 2px;">Aadhaar DBT &amp; 3H(4) Court Deposits</div>
              </div>
              <div class="rail-item" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 5px; padding: 7px 10px;">
                <div style="font-size: 0.74rem; font-weight: 800; color: #0284c7;">🛰️ PostGIS Spatial Vault</div>
                <div style="font-size: 0.68rem; color: #64748b; margin-top: 2px;">DGPS Boundary &amp; Frontage PCI</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Modal Footer -->
        <div class="calc-modal-footer" style="display: flex; justify-content: space-between; align-items: center; padding: 12px 22px; background: #ffffff; border-top: 1.5px solid #cbd5e1; flex-shrink: 0;">
          <button type="button" class="btn-action btn-primary" onclick="window.closeStatutoryFlowchartModal(); if(window.app) window.app.switchTab('cockpit'); setTimeout(() => { const st = document.querySelector('.lifecycle-stepper-section'); if(st) { st.scrollIntoView({behavior:'smooth', block:'center'}); st.classList.add('section-highlight-pulse'); setTimeout(() => st.classList.remove('section-highlight-pulse'), 3000); } }, 150);" style="background: #002147; color: #ffffff; padding: 6px 16px; font-size: 0.80rem; font-weight: 800; border-radius: 4px; border: 1.5px solid #002147; cursor: pointer;">
            🚀 Inspect Live Stepper on Cockpit ↗
          </button>
          <button type="button" class="btn-action btn-secondary" onclick="window.closeStatutoryFlowchartModal()" style="padding: 6px 18px; font-size: 0.8rem; font-weight: 700; border-radius: 4px; border: 1.5px solid #cbd5e1; background: #f8fafc; color: #002147; cursor: pointer;">
            Close ✕
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    this.flowchartModalElement = modal;
  }

  closeFlowchartModal() {
    const modal = document.getElementById("statutory-flowchart-modal");
    if (modal) {
      modal.remove();
      this.flowchartModalElement = null;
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
