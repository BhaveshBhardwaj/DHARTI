/**
 * DHARTI - Floating GIS Radar & Interactive Parcel Navigator Widget
 * Persistent, floating HUD widget docked on the viewport that remains accessible
 * across all tabs, scrolls, and features. Provides an interactive corridor radar,
 * parcel selector, 1-click stay simulator, voice briefing, and instant navigation to the main GIS map.
 */

class GISRadarWidget {
  constructor() {
    this.isOpen = false;
    this.selectedParcelId = 118;
    this.isStayVacated = false;
    this.speechSynth = window.speechSynthesis || null;

    this.parcels = [
      {
        id: 118,
        survey: "118/2A",
        chainage: "Km 5.0 - 6.5",
        status: "High Court Stay (WP 4021/2023)",
        statusType: "stay",
        amount: "₹ 4.50 Cr Frozen",
        area: "0.45 Ha",
        delayCost: "₹ 18.4 Cr/mo idling",
        summary: "Title succession dispute under Section 3H. Heavy pavers halted at Km 5.0 severance point.",
        vacatedSummary: "Section 3H(4) Escrow deposited. High Court stay dissolved. Frontage unlocked!"
      },
      {
        id: 101,
        survey: "101/1",
        chainage: "Km 0.0 - 2.5",
        status: "Possession Handed Over",
        statusType: "clear",
        amount: "₹ 8.20 Cr Disbursed",
        area: "0.82 Ha",
        delayCost: "₹ 0.00",
        summary: "Section 3G award determined and 100% PFMS DBT cleared to landowners. Paved asphalt."
      },
      {
        id: 102,
        survey: "102/3B",
        chainage: "Km 2.5 - 5.0",
        status: "Site Panchnama Certified",
        statusType: "clear",
        amount: "₹ 7.60 Cr Disbursed",
        area: "0.76 Ha",
        delayCost: "₹ 0.00",
        summary: "Joint measurement complete, revenue mutation mutated in Bhoomi portal, RoW continuous."
      },
      {
        id: 187,
        survey: "187/2",
        chainage: "Km 6.5 - 12.0",
        status: "Isolated Island Stretch",
        statusType: "isolated",
        amount: "₹ 18.42 Cr Pending",
        area: "1.70 Ha",
        delayCost: "Machinery blocked by P-118",
        summary: "Paved stretch isolated from base camp. Civil pavers cannot cross Km 5.0 severance gap."
      }
    ];
  }

  init() {
    this.createFloatingButton();
    this.renderModal();
  }

  createFloatingButton() {
    if (document.getElementById("btn-gis-radar-float")) return;

    const btn = document.createElement("button");
    btn.id = "btn-gis-radar-float";
    btn.className = "gis-radar-float-btn";
    btn.setAttribute("aria-label", "Open Fullscreen Interactive GIS Alignment Map");
    btn.innerHTML = `
      <div class="gis-radar-scan-icon">
        <span class="gis-radar-sweep-beam"></span>
        <span class="gis-radar-icon-emoji">🗺️</span>
      </div>
      <div class="gis-radar-btn-text">
        <div class="gis-radar-btn-title">
          <span class="gis-live-dot-pulse"></span>
          <span>FULLSCREEN GIS MAP</span>
          <span class="gis-radar-badge-stay" id="gis-radar-btn-badge">1 Stay ⚠️</span>
        </div>
        <div class="gis-radar-btn-sub">12.0 Km Alignment &bull; Bhoomi Rashi Cadastral</div>
      </div>
      <span class="gis-radar-btn-chevron">&rarr;</span>
    `;

    // Directly redirect to the main GIS map instead of opening middle modal
    btn.addEventListener("click", () => {
      this.jumpToMainMap();
    });
    document.body.appendChild(btn);
  }

  toggleModal(forceState) {
    this.isOpen = typeof forceState === "boolean" ? forceState : !this.isOpen;
    const modal = document.getElementById("gis-radar-modal");
    if (!modal) return;

    if (this.isOpen) {
      modal.classList.remove("hidden");
      this.updateParcelDetails(this.selectedParcelId);
    } else {
      modal.classList.add("hidden");
    }
  }

  renderModal() {
    if (document.getElementById("gis-radar-modal")) return;

    const overlay = document.createElement("div");
    overlay.id = "gis-radar-modal";
    overlay.className = "gis-radar-modal-overlay hidden";
    overlay.innerHTML = `
      <div class="gis-radar-dialog">
        <!-- Dialog Header -->
        <div class="gis-radar-header">
          <div class="gis-radar-hdr-title-wrap">
            <span class="gis-radar-hdr-icon">🛰️</span>
            <div>
              <div class="gis-radar-hdr-title">Interactive GIS Corridor Radar &bull; HUD</div>
              <div class="gis-radar-hdr-sub">Bengaluru-Chennai Expressway (NE-7) &bull; EPSG:4326 PostGIS</div>
            </div>
          </div>
          <div class="gis-radar-hdr-actions">
            <button class="gis-radar-close-btn" onclick="window.gisRadarWidget.toggleModal(false)" title="Close">&times;</button>
          </div>
        </div>

        <!-- Dialog Body -->
        <div class="gis-radar-body">
          <!-- 12.0 Km Corridor Continuum Radar Track -->
          <div class="gis-hud-corridor-box">
            <div class="gis-hud-label-row">
              <span>Corridor Centerline: 0.0 Km &rarr; 12.0 Km</span>
              <span id="gis-hud-pci-status" class="text-danger font-bold">PCI: 41.7% (Frontage Severed at Km 5.0)</span>
            </div>
            <div class="gis-hud-strip-track">
              <div class="gis-hud-strip-seg seg-paved" style="flex: 41.7;" title="Km 0.0 - 5.0: Paved (41.7%)">
                <span>0 - 5.0 Km ✓</span>
              </div>
              <div id="gis-hud-seg-gap" class="gis-hud-strip-seg seg-stay" style="flex: 12.5;" title="Km 5.0 - 6.5: WP 4021 Injunction">
                <span>🚨 Km 5.0</span>
              </div>
              <div class="gis-hud-strip-seg seg-isolated" style="flex: 45.8;" title="Km 6.5 - 12.0: Isolated Island">
                <span>6.5 - 12.0 Km ⚠️</span>
              </div>
            </div>
          </div>

          <!-- Interactive Parcel Selector Chips -->
          <div class="gis-hud-section-label">SELECT CADASTRAL PARCEL TO INSPECT:</div>
          <div class="gis-hud-parcel-chips">
            ${this.parcels.map(p => `
              <button class="gis-hud-chip ${p.id === this.selectedParcelId ? 'chip-active' : ''} chip-${p.statusType}" 
                      id="gis-hud-chip-${p.id}" 
                      onclick="window.gisRadarWidget.selectParcel(${p.id})">
                <span class="chip-dot"></span>
                <span>P-${p.id} (${p.survey})</span>
              </button>
            `).join("")}
          </div>

          <!-- Dynamic Parcel Inspection Card -->
          <div class="gis-hud-parcel-card" id="gis-hud-parcel-detail">
            <!-- Populated via updateParcelDetails() -->
          </div>
        </div>

        <!-- Dialog Footer Actions -->
        <div class="gis-radar-footer">
          <div class="gis-radar-footer-left">
            <button class="btn-gis-hud-tool" onclick="window.gisRadarWidget.speakBriefing()" title="Listen to voice briefing">
              <span>🔊</span> <span>बोलकर सुनें / Voice</span>
            </button>
            <button class="btn-gis-hud-tool btn-tool-sim" id="btn-hud-vacate" onclick="window.gisRadarWidget.toggleStayVacation()" title="Test vacating stay">
              <span>⚡</span> <span id="txt-hud-vacate">Test 3H(4) Vacation</span>
            </button>
          </div>
          <button class="btn-gis-hud-launch" onclick="window.gisRadarWidget.jumpToMainMap()">
            <span>🚀 Fullscreen GIS Map</span>
            <span>&rarr;</span>
          </button>
        </div>
      </div>
    `;

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) this.toggleModal(false);
    });

    document.body.appendChild(overlay);
  }

  selectParcel(parcelId) {
    this.selectedParcelId = parcelId;

    // Update chip active classes
    document.querySelectorAll(".gis-hud-chip").forEach(c => c.classList.remove("chip-active"));
    const activeChip = document.getElementById(`gis-hud-chip-${parcelId}`);
    if (activeChip) activeChip.classList.add("chip-active");

    this.updateParcelDetails(parcelId);
  }

  updateParcelDetails(parcelId) {
    const detailBox = document.getElementById("gis-hud-parcel-detail");
    if (!detailBox) return;

    const p = this.parcels.find(x => x.id === parcelId) || this.parcels[0];
    const isP118 = p.id === 118;
    const isUnlocked = isP118 && this.isStayVacated;

    const badgeText = isUnlocked ? "✓ Stay Dissolved (100% PCI Handover)" : p.status;
    const badgeClass = isUnlocked ? "badge-success" : (p.statusType === "stay" ? "badge-danger" : (p.statusType === "isolated" ? "badge-warning" : "badge-success"));
    const summaryText = isUnlocked ? p.vacatedSummary : p.summary;

    detailBox.innerHTML = `
      <div class="gis-hud-detail-header">
        <div>
          <h4 class="gis-hud-p-title">Parcel P-${p.id} &bull; Survey No. ${p.survey}</h4>
          <span class="gis-hud-chainage">Chainage: ${p.chainage} &bull; Demarcated Area: ${p.area}</span>
        </div>
        <span class="gis-hud-badge ${badgeClass}">${badgeText}</span>
      </div>

      <p class="gis-hud-summary">${summaryText}</p>

      <div class="gis-hud-metrics-grid">
        <div class="gis-hud-m-box">
          <span class="m-label">Compensation</span>
          <strong class="m-val">${isUnlocked ? "₹ 4.50 Cr Released" : p.amount}</strong>
        </div>
        <div class="gis-hud-m-box">
          <span class="m-label">Delay Liability</span>
          <strong class="m-val ${isUnlocked ? 'text-success' : (p.statusType === 'stay' ? 'text-danger' : '')}">
            ${isUnlocked ? "₹ 0.00 (Saved ₹47.2 Cr)" : p.delayCost}
          </strong>
        </div>
        <div class="gis-hud-m-box">
          <span class="m-label">PostGIS Vector</span>
          <strong class="m-val text-blue">POLYGON ((77.71 13.25...))</strong>
        </div>
      </div>
    `;
  }

  toggleStayVacation() {
    this.isStayVacated = !this.isStayVacated;

    const gapSeg = document.getElementById("gis-hud-seg-gap");
    const pciLabel = document.getElementById("gis-hud-pci-status");
    const btnText = document.getElementById("txt-hud-vacate");
    const floatBadge = document.getElementById("gis-radar-btn-badge");

    if (this.isStayVacated) {
      if (gapSeg) {
        gapSeg.className = "gis-hud-strip-seg seg-paved";
        gapSeg.innerHTML = "<span>Paved ✓</span>";
      }
      if (pciLabel) {
        pciLabel.className = "text-success font-bold";
        pciLabel.innerHTML = "PCI: 100.0% Continuous Frontage Unlocked! 🎉";
      }
      if (btnText) btnText.innerHTML = "Re-impose Injunction";
      if (floatBadge) {
        floatBadge.className = "gis-radar-badge-clear";
        floatBadge.innerHTML = "100% Cleared ✓";
      }
    } else {
      if (gapSeg) {
        gapSeg.className = "gis-hud-strip-seg seg-stay";
        gapSeg.innerHTML = "<span>🚨 Km 5.0</span>";
      }
      if (pciLabel) {
        pciLabel.className = "text-danger font-bold";
        pciLabel.innerHTML = "PCI: 41.7% (Frontage Severed at Km 5.0)";
      }
      if (btnText) btnText.innerHTML = "Test 3H(4) Vacation";
      if (floatBadge) {
        floatBadge.className = "gis-radar-badge-stay";
        floatBadge.innerHTML = "1 Stay ⚠️";
      }
    }

    this.updateParcelDetails(this.selectedParcelId);

    if (window.app && window.app.showNotification) {
      window.app.showNotification(
        this.isStayVacated 
          ? "🎉 3H(4) Escrow Deposited: High Court stay vacated, 12.0 Km unbroken road achieved!"
          : "⚠️ High Court stay re-engaged at Km 5.0 severance gap.",
        this.isStayVacated ? "success" : "warning"
      );
    }
  }

  jumpToMainMap() {
    this.toggleModal(false);
    if (typeof window.navigateToGisMap === "function") {
      window.navigateToGisMap(this.selectedParcelId);
    } else if (window.app) {
      window.app.switchTab("cockpit");
    }
  }

  speakBriefing() {
    if (!this.speechSynth) {
      alert("Speech synthesis is not supported in this browser.");
      return;
    }

    const p = this.parcels.find(x => x.id === this.selectedParcelId) || this.parcels[0];
    const isHi = (document.documentElement.lang || "en").startsWith("hi");

    let speechText = "";
    if (isHi) {
      speechText = `बेंगलुरु-चेन्नई एक्सप्रेसवे पैकेज चार। पार्सल ${p.id}, सर्वे नंबर ${p.survey}। चेनेज ${p.chainage}। स्थिति: ${p.status}। मुआवजा ${p.amount}।`;
    } else {
      speechText = `Bengaluru Chennai Expressway Package 4. Parcel ${p.id}, Survey number ${p.survey}. Chainage ${p.chainage}. Status: ${p.status}. Compensation ${p.amount}.`;
    }

    this.speechSynth.cancel();
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = isHi ? "hi-IN" : "en-IN";
    utterance.rate = 0.95;
    this.speechSynth.speak(utterance);
  }
}

// Global instance
window.gisRadarWidget = new GISRadarWidget();
