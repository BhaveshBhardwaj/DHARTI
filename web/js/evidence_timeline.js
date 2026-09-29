/**
 * DHARTI - Evidence Timeline ("Cinematic Temporal Walk")
 * Horizontal film-reel timeline that plays the entire evidentiary history of a corridor parcel.
 * Includes dramatic court stay obstruction with 🔒 padlock animation, screen shake,
 * and an interactive "What-If" alternate history engine saving ₹47 Cr in delay costs.
 */

class EvidenceTimelineEngine {
  constructor() {
    this.currentStep = 0;
    this.isPlaying = false;
    this.timer = null;
    this.stepDuration = 2400; // ms per milestone
    this.isWhatIfMode = false;

    this.milestones = [
      {
        id: "step-1",
        stage: "Section 3A Intention",
        date: "12 Jan 2025",
        authority: "MoRTH Gazette Notification",
        summary: "Statutory intention to acquire corridor land published in Gazette of India. Right-of-Way boundaries demarcated across 48.75 Ha.",
        badge: "✓ 3A NOTIFIED",
        badgeClass: "badge-blue",
        icon: "📜",
        shake: false
      },
      {
        id: "step-2",
        stage: "Objection Hearing (Sec 3C)",
        date: "28 Feb 2025",
        authority: "CALA / SLAO Devanahalli",
        summary: "Public hearing convened under Section 3C. 42 representation objections filed, inspected by revenue officers, and formally disposed with speaking orders.",
        badge: "✓ 3C CLEARED",
        badgeClass: "badge-blue",
        icon: "⚖️",
        shake: false
      },
      {
        id: "step-3",
        stage: "3G Award Published",
        date: "15 May 2025",
        authority: "Competent Authority (CALA)",
        summary: "Statutory compensation award determined under Section 3G & RFCTLARR First Schedule. ₹45,00,000 computed including 100% Solatium & 12% interest.",
        badge: "✓ 3G AWARD DECLARED",
        badgeClass: "badge-green",
        icon: "💰",
        shake: false
      },
      {
        id: "step-4",
        stage: "PFMS Treasury Credit",
        date: "02 Jun 2025",
        authority: "Public Financial Management System",
        summary: "Ministry of Road Transport & Highways sanctions compensation tranche. Funds credited directly to District CALA Escrow Account for DBT disbursement.",
        badge: "✓ PFMS SETTLED",
        badgeClass: "badge-green",
        icon: "🏦",
        shake: false
      },
      {
        id: "step-5",
        stage: "Court Injunction Imposed! ⚠️",
        date: "18 Jul 2025",
        authority: "High Court of Karnataka",
        summary: "Co-heir title succession dispute triggered in Writ Petition WP 4021/2023. Ex-parte interim injunction granted stopping physical works on Parcel 118/2A!",
        summaryWhatIf: "Section 3H(4) Court Escrow Deposited promptly! High Court dissolves ex-parte interim injunction in 14 days without stopping highway works.",
        badge: "⚠️ BLOCKED BY STAY",
        badgeWhatIf: "✓ INJUNCTION VACATED",
        badgeClass: "badge-danger",
        badgeClassWhatIf: "badge-success",
        icon: "🔒",
        iconWhatIf: "🔓",
        shake: true
      },
      {
        id: "step-6",
        stage: "Possession Handover (PCI)",
        date: "Current Baseline",
        authority: "NHAI Project Implementation Unit",
        summary: "Severance at Km 5.0 halts continuous frontage. Heavy pavers isolated on both sides. ₹18.4 Cr monthly contractor idling liability accumulates.",
        summaryWhatIf: "Continuous possession verified across entire 12.0 Km! 100% Contiguous Frontage unlocked. 6 Months Construction Headstart & ₹47.2 Cr Saved!",
        badge: "🚫 PCI STRANDED (41.7%)",
        badgeWhatIf: "🎉 100% PCI UNLOCKED",
        badgeClass: "badge-danger",
        badgeClassWhatIf: "badge-success",
        icon: "🚧",
        iconWhatIf: "🛣️",
        shake: false
      }
    ];
  }

  init() {
    this.renderTimeline();
    this.bindControls();
  }

  renderTimeline() {
    const track = document.getElementById("evidence-timeline-track");
    if (!track) return;

    track.innerHTML = this.milestones.map((m, idx) => {
      const isPast = idx < this.currentStep;
      const isCurrent = idx === this.currentStep;
      const isBlocked = idx === 4 && !this.isWhatIfMode;
      const isSuccessAlt = (idx === 4 || idx === 5) && this.isWhatIfMode;

      let cardClass = "timeline-node-card";
      if (isCurrent) cardClass += " node-active";
      if (isPast) cardClass += " node-completed";
      if (isBlocked && (isCurrent || isPast)) cardClass += " node-blocked";
      if (isSuccessAlt && (isCurrent || isPast)) cardClass += " node-unlocked";

      const badgeText = this.isWhatIfMode && m.badgeWhatIf ? m.badgeWhatIf : m.badge;
      const badgeStyle = this.isWhatIfMode && m.badgeClassWhatIf ? m.badgeClassWhatIf : m.badgeClass;
      const summaryText = this.isWhatIfMode && m.summaryWhatIf ? m.summaryWhatIf : m.summary;
      const icon = this.isWhatIfMode && m.iconWhatIf ? m.iconWhatIf : m.icon;

      return `
        <div class="${cardClass}" id="time-node-${idx}" onclick="window.evidenceTimeline.jumpToStep(${idx})">
          <div class="node-step-number">${idx + 1}</div>
          <div class="node-header">
            <span class="node-icon">${icon}</span>
            <div class="node-titles">
              <span class="node-stage-name">${m.stage}</span>
              <span class="node-date">📅 ${m.date}</span>
            </div>
            <span class="node-badge ${badgeStyle}">${badgeText}</span>
          </div>
          <div class="node-authority">🏛️ ${m.authority}</div>
          <p class="node-summary">${summaryText}</p>
          ${isBlocked && (isCurrent || isPast) ? '<div class="node-padlock-stamp">🔒 STAY LOCKED</div>' : ''}
          ${isSuccessAlt && (isCurrent || isPast) ? '<div class="node-stamp-success">✓ ROAD UNLOCKED</div>' : ''}
        </div>
      `;
    }).join("");

    this.updateScrubber();
  }

  bindControls() {
    const btnPlay = document.getElementById("btn-timeline-play");
    const btnPause = document.getElementById("btn-timeline-pause");
    const btnRestart = document.getElementById("btn-timeline-restart");
    const btnWhatIf = document.getElementById("btn-timeline-whatif");

    if (btnPlay) btnPlay.addEventListener("click", () => this.play());
    if (btnPause) btnPause.addEventListener("click", () => this.pause());
    if (btnRestart) btnRestart.addEventListener("click", () => this.restart());
    if (btnWhatIf) btnWhatIf.addEventListener("click", () => this.toggleWhatIf());
  }

  play() {
    if (this.isPlaying) return;
    this.isPlaying = true;

    const playBtn = document.getElementById("btn-timeline-play");
    if (playBtn) playBtn.classList.add("is-playing");

    if (this.currentStep >= this.milestones.length - 1) {
      this.currentStep = 0;
    }

    this.tick();
  }

  pause() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    const playBtn = document.getElementById("btn-timeline-play");
    if (playBtn) playBtn.classList.remove("is-playing");
  }

  restart() {
    this.pause();
    this.currentStep = 0;
    this.renderTimeline();
    this.updateStatusBanner();
  }

  jumpToStep(stepIndex) {
    this.pause();
    this.currentStep = Math.max(0, Math.min(stepIndex, this.milestones.length - 1));
    this.renderTimeline();
    this.triggerStepEffects(this.currentStep);
    this.updateStatusBanner();
  }

  tick() {
    if (!this.isPlaying) return;

    this.renderTimeline();
    this.triggerStepEffects(this.currentStep);
    this.updateStatusBanner();

    if (this.currentStep < this.milestones.length - 1) {
      this.currentStep++;
      this.timer = setTimeout(() => this.tick(), this.stepDuration);
    } else {
      this.pause();
    }
  }

  triggerStepEffects(stepIdx) {
    const nodeEl = document.getElementById(`time-node-${stepIdx}`);
    if (nodeEl) {
      nodeEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }

    // Step 5: High Court Stay Injunction
    if (stepIdx === 4 && !this.isWhatIfMode) {
      const container = document.getElementById("evidence-timeline-container");
      if (container) {
        container.classList.add("shake-screen");
        setTimeout(() => container.classList.remove("shake-screen"), 800);
      }
      if (window.app && window.app.showNotification) {
        window.app.showNotification("⚠️ WP 4021/2023 Injunction Active! Heavy Pavers Halted at Km 5.0.", "danger");
      }
    }

    // Step 6: What-If Success Final
    if (stepIdx === 5 && this.isWhatIfMode) {
      if (window.app && window.app.showNotification) {
        window.app.showNotification("🎉 What-If Scenario Complete: ₹47.2 Crore Saved & Continuous PCI Achieved!", "success");
      }
    }
  }

  toggleWhatIf() {
    this.isWhatIfMode = !this.isWhatIfMode;
    const btn = document.getElementById("btn-timeline-whatif");
    if (btn) {
      btn.classList.toggle("active-whatif", this.isWhatIfMode);
      btn.innerHTML = this.isWhatIfMode 
        ? "🔄 Return to Actual Court Stay Baseline" 
        : "⚡ Simulate 'What If Stay Vacated 6 Months Ago?'";
    }

    this.restart();
    this.play();
  }

  updateScrubber() {
    const progressBar = document.getElementById("timeline-progress-fill");
    if (progressBar) {
      const pct = (this.currentStep / (this.milestones.length - 1)) * 100;
      progressBar.style.width = `${pct}%`;
    }
  }

  updateStatusBanner() {
    const banner = document.getElementById("timeline-status-ticker");
    if (!banner) return;

    const m = this.milestones[this.currentStep];
    if (!m) return;

    if (this.currentStep === 4 && !this.isWhatIfMode) {
      banner.className = "timeline-status-ticker ticker-danger";
      banner.innerHTML = `
        <span class="ticker-icon">🚨</span>
        <strong>CINEMATIC HALT: HIGH COURT WRIT 4021/2023 INJUNCTION IMPOSED</strong>
        <span>All machinery locked. ₹4.50 Cr compensation deposited in Escrow. Continuous Frontage severed at Km 5.0.</span>
      `;
    } else if (this.currentStep === 5 && this.isWhatIfMode) {
      banner.className = "timeline-status-ticker ticker-success";
      banner.innerHTML = `
        <span class="ticker-icon">🏆</span>
        <strong>WHAT-IF DELAY SAVINGS VERIFIED: ₹47.2 CRORE PRESERVED</strong>
        <span>By invoking Section 3H(4) escrow on day 14, 6 months of contractor claims were eliminated and full 12 km handed over.</span>
      `;
    } else {
      banner.className = "timeline-status-ticker ticker-normal";
      banner.innerHTML = `
        <span class="ticker-icon">🎬</span>
        <strong>Stage ${this.currentStep + 1} of 6: ${m.stage}</strong>
        <span>(${m.date}) - ${m.authority}</span>
      `;
    }
  }
}

// Global instance
window.evidenceTimeline = new EvidenceTimelineEngine();
