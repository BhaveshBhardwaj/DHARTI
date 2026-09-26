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
    this.totalSteps = 7;
    this.stepDuration = 18000; // ~18-22s per step for a clean ~2.5-3 min walkthrough

    this.steps = [
      {
        id: "step-1",
        title: "National Executive Cockpit & 6 Corridors",
        subtitle: "Multi-persona governance across Central Ministry, CALA, State Revenue & NHAI",
        narration: "Welcome to DHARTI, India's National Land Acquisition and Management Platform monitoring 6 high-priority economic corridors.",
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
        narration: "Our GIS alignment map displays authoritative revenue plots, highlighting active construction stretches and court-stayed boundaries.",
        action: () => {
          const mapEl = document.getElementById("map-canvas");
          if (mapEl) mapEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      },
      {
        id: "step-3",
        title: "\"The Broken Highway\" PCI Bottleneck Ribbon",
        subtitle: "Km 5.0 Severance Gap (P-118 WP 4021/2023) & 1-Click Paving Unlock",
        narration: "Here is the critical bottleneck: a single 1.5 kilometer court stay severs the entire corridor, dropping the Physical Continuity Index to 41.7 percent. Watch the live unlock.",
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
        narration: "DHARTI tracks real-time PFMS treasury flows, visually trapping red litigation particles at the court escrow bottleneck until resolved.",
        action: () => {
          const mfSection = document.getElementById("animated-money-flow-section");
          if (mfSection) mfSection.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      },
      {
        id: "step-5",
        title: "RFCTLARR Sec 23/3G Statutory Award Calculator",
        subtitle: "Authoritative First Schedule: Rural Multiplier, Sec 29 Assets, 100% Solatium & 12% Interest",
        narration: "Under the RFCTLARR First Schedule, our statutory calculator computes market valuation, standing trees and borewells, 100 percent compulsory solatium, and 12 percent interest.",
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
        narration: "Addressing Requirement 1 of Problem Statement 26016: Requiring bodies submit digital proposals passing through 5 statutory gates from Parivesh eco-check to possession.",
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
        narration: "Every statutory decision, compensation voucher, and GIS mutation is permanently sealed with RFC 6234 SHA-256 cryptographic provenance. DHARTI proves compliance.",
        action: () => {
          if (typeof window.closeProposalGateway === "function") window.closeProposalGateway();
          if (window.app) window.app.switchTab("history-timeline");
          window.scrollTo({ top: 300, behavior: "smooth" });
        }
      }
    ];
  }

  start() {
    this.currentStep = 0;
    this.isPlaying = true;
    this.createHud();
    this.executeStep(0);
  }

  pause() {
    this.isPlaying = false;
    if (this.timer) clearTimeout(this.timer);
    this.updateHud();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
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
    if (typeof window.closeProposalGateway === "function") window.closeProposalGateway();
    if (typeof window.closeAwardCalculator === "function") window.closeAwardCalculator();
  }

  next() {
    if (this.currentStep < this.totalSteps - 1) {
      this.executeStep(this.currentStep + 1);
    } else {
      this.stop();
    }
  }

  prev() {
    if (this.currentStep > 0) {
      this.executeStep(this.currentStep - 1);
    }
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

    // Speak narration
    this.speak(step.narration);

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

  speak(text) {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = "en-IN";
      utt.rate = 1.0;
      utt.pitch = 1.0;
      window.speechSynthesis.speak(utt);
    }
  }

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
      padding: 14px 22px;
      z-index: 999999;
      display: flex;
      align-items: center;
      gap: 18px;
      max-width: 820px;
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
      <div style="width: 42px; height: 42px; border-radius: 6px; background: rgba(255,255,255,0.12); border: 1.5px solid rgba(255,255,255,0.25); display: flex; align-items: center; justify-content: center; font-size: 1.3rem; flex-shrink: 0;">
        🎬
      </div>
      <div style="flex: 1; min-width: 0;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
          <span style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #fbbf24;">
            DHARTI Auto-Pilot Presentation • Step ${this.currentStep + 1} of ${this.totalSteps} (${pct}%)
          </span>
          <span style="font-size: 0.72rem; color: #cbd5e1; font-family: var(--font-mono);">
            ${this.isPlaying ? "● PLAYING" : "❚❚ PAUSED"}
          </span>
        </div>
        <div style="font-size: 0.94rem; font-weight: 700; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
          ${step.title}
        </div>
        <div style="font-size: 0.76rem; color: #e2e8f0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
          ${step.subtitle}
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 8px; flex-shrink: 0;">
        <button type="button" onclick="window.demoAutopilot.prev()" style="padding: 6px 10px; border-radius: 4px; background: rgba(255,255,255,0.15); color: #ffffff; border: 1px solid rgba(255,255,255,0.3); cursor: pointer; font-size: 0.76rem; font-weight: 700;" title="Previous Step">◀</button>
        ${
          this.isPlaying
            ? `<button type="button" onclick="window.demoAutopilot.pause()" style="padding: 6px 12px; border-radius: 4px; background: #fbbf24; color: #002147; border: 1px solid #f59e0b; cursor: pointer; font-size: 0.76rem; font-weight: 700;" title="Pause Auto-Pilot">❚❚ Pause</button>`
            : `<button type="button" onclick="window.demoAutopilot.resume()" style="padding: 6px 12px; border-radius: 4px; background: #22c55e; color: #ffffff; border: 1px solid #16a34a; cursor: pointer; font-size: 0.76rem; font-weight: 700;" title="Resume Auto-Pilot">▶ Resume</button>`
        }
        <button type="button" onclick="window.demoAutopilot.next()" style="padding: 6px 10px; border-radius: 4px; background: rgba(255,255,255,0.15); color: #ffffff; border: 1px solid rgba(255,255,255,0.3); cursor: pointer; font-size: 0.76rem; font-weight: 700;" title="Next Step">▶</button>
        <button type="button" onclick="window.demoAutopilot.stop()" style="padding: 6px 10px; border-radius: 4px; background: #ef4444; color: #ffffff; border: 1px solid #dc2626; cursor: pointer; font-size: 0.76rem; font-weight: 700;" title="Exit Auto-Pilot">✕ Exit</button>
      </div>
    `;
  }
}

if (typeof window !== "undefined") {
  window.demoAutopilot = new DemoAutopilotManager();
  window.startDemoAutopilot = () => window.demoAutopilot.start();
  window.stopDemoAutopilot = () => window.demoAutopilot.stop();
}
