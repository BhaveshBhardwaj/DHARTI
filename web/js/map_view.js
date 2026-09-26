/**
 * DHARTI - Leaflet GIS Map Visualization Service
 * Parses WKT geometries, renders parcel boundaries, binds interactive inspectors,
 * and dynamically adapts polygon styles, popups, and legends based on the active role:
 * CALA, MoRTH Ministry, State Revenue (Bhoomi), NHAI PIU, or CAG Auditor.
 */

const ROLE_MAP_CONFIGS = {
  cala: {
    title: "🏛️ CALA Office (Devanahalli)",
    subtitle: "Section 3G Awards & Sec 3H Court Stays",
    badgeClass: "badge-cala",
    badgeColor: "#1d4ed8",
    badgeBg: "#eff6ff",
    items: [
      { color: "#dc2626", label: "Injunction / Sec 3H Dispute (P-118)", dashed: true },
      { color: "#d97706", label: "Sec 3G Award Determined", dashed: false },
      { color: "#2563eb", label: "Sec 3E Possession Notice Issued", dashed: false },
      { color: "#059669", label: "Compensation Disbursed (Title Clear)", dashed: false }
    ]
  },
  ministry: {
    title: "🇮🇳 MoRTH Central Ministry",
    subtitle: "Macro Corridor & Statutory Clearances",
    badgeClass: "badge-ministry",
    badgeColor: "#7c3aed",
    badgeBg: "#faf5ff",
    items: [
      { color: "#7c3aed", label: "Stage-I/II Forest Clearance Pending", dashed: true },
      { color: "#0284c7", label: "Gazetted Sec 3D National Alignment", dashed: false },
      { color: "#059669", label: "100% Cleared & Central Sanctioned", dashed: false }
    ]
  },
  state: {
    title: "🌾 State Revenue (Bhoomi Karnataka)",
    subtitle: "Bhoomi Cadastral Area & RoR Reconciliation",
    badgeClass: "badge-state",
    badgeColor: "#ea580c",
    badgeBg: "#fff7ed",
    items: [
      { color: "#ea580c", label: "Cadastral Area Mismatch (>350 sqm)", dashed: true },
      { color: "#d97706", label: "Khata Mutation in Process", dashed: false },
      { color: "#059669", label: "Bhoomi RTC Verified & Mutated", dashed: false }
    ]
  },
  piu: {
    title: "🛣️ NHAI PIU (Project Directorate)",
    subtitle: "Continuous Frontage (PCI) & Civil Handover",
    badgeClass: "badge-piu",
    badgeColor: "#059669",
    badgeBg: "#f0fdf4",
    items: [
      { color: "#e11d48", label: "Critical Bottleneck (0m PCI Barrier)", dashed: true },
      { color: "#2563eb", label: "Site Panchnama Certified", dashed: false },
      { color: "#16a34a", label: "Unbroken Continuous Frontage", dashed: false }
    ]
  },
  auditor: {
    title: "⚖️ CAG / Statutory Auditor",
    subtitle: "PFMS Bank Reconciliation & Invariants",
    badgeClass: "badge-auditor",
    badgeColor: "#b91c1c",
    badgeBg: "#fef2f2",
    items: [
      { color: "#b91c1c", label: "Missing UTR / Invariant-3 Violation", dashed: true },
      { color: "#ca8a04", label: "Treasury Payment In-Transit", dashed: false },
      { color: "#15803d", label: "PFMS Reconciled & SHA-256 Verified", dashed: false }
    ]
  }
};

class MapView {
  constructor(mapContainerId) {
    this.mapContainerId = mapContainerId;
    this.map = null;
    this.parcelLayers = {};
    this.alignmentLine = null;
    this.currentRole = "piu";
    this.legendControl = null;
  }

  init() {
    if (this.map) return;

    // Centered around Devanahalli, Bengaluru Rural corridor (13.245° N, 77.735° E)
    this.map = L.map(this.mapContainerId, {
      center: [13.245, 77.737],
      zoom: 13,
      zoomControl: true,
      scrollWheelZoom: false // Prevents mouse wheel hijack when scrolling down the page
    });

    // Keyless, high-performance OpenStreetMap & Esri GIS basemap layers
    const osmStreet = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Government of India GIS',
      maxZoom: 19
    });

    const esriSatellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri &mdash; High-Resolution Satellite Imagery',
      maxZoom: 19
    });

    const esriTopo = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri &mdash; Topographic GIS',
      maxZoom: 19
    });

    osmStreet.addTo(this.map);

    // Interactive Base Map Selector
    const baseLayers = {
      "🗺️ Clean Street Map (OSM)": osmStreet,
      "🛰️ Satellite Imagery (Esri)": esriSatellite,
      "🏔️ Topographic GIS (Esri)": esriTopo
    };
    L.control.layers(baseLayers, null, { position: 'topright' }).addTo(this.map);

    // Create and attach Dynamic Role-Aware Legend Control
    this.createLegendControl();

    // Render Parcels
    this.renderParcels();
  }

  createLegendControl() {
    this.legendControl = L.control({ position: 'bottomright' });
    this.legendControl.onAdd = () => {
      const div = L.DomUtil.create('div', 'map-role-legend');
      div.id = 'map-role-legend-box';
      return div;
    };
    this.legendControl.addTo(this.map);
    this.updateLegend(this.currentRole);
  }

  setRole(roleId) {
    if (!ROLE_MAP_CONFIGS[roleId]) return;
    this.currentRole = roleId;
    this.updateLegend(roleId);
    this.renderParcels();
  }

  updateLegend(roleId) {
    const box = document.getElementById('map-role-legend-box');
    if (!box) return;

    const conf = ROLE_MAP_CONFIGS[roleId] || ROLE_MAP_CONFIGS.cala;
    const project = window.dataStore && window.dataStore.project ? window.dataStore.project : null;
    const districtTitle = project && project.district ? `CALA Office (${project.district})` : conf.title;
    const headerTitle = roleId === "cala" ? `🏛️ ${districtTitle}` : conf.title;

    box.innerHTML = `
      <div class="role-legend-header">
        <div class="role-legend-title">
          <span>${headerTitle}</span>
        </div>
        <span class="role-legend-badge" style="background: ${conf.badgeBg}; color: ${conf.badgeColor}; border: 1px solid ${conf.badgeColor}40;">
          ${roleId.toUpperCase()}
        </span>
      </div>
      <div style="font-size: 0.68rem; color: #64748b; margin-bottom: 6px;">
        ${conf.subtitle}
      </div>
      <div class="role-legend-items">
        ${conf.items.map(item => `
          <div class="role-legend-item">
            <span class="role-legend-swatch ${item.dashed ? 'dashed' : ''}" style="background: ${item.color}; border-color: ${item.color};"></span>
            <span>${item.label}</span>
          </div>
        `).join('')}
      </div>
      <div class="role-legend-footer">
        <span>CRS: EPSG:4326</span>
        <span>${window.dataStore.parcels.length} Cadastral Polygons</span>
      </div>
    `;
  }

  parseWKT(wktString) {
    const coordsMatch = wktString.match(/\(\((.*?)\)\)/);
    if (!coordsMatch || !coordsMatch[1]) return [];

    const coordPairs = coordsMatch[1].split(",");
    const latLngs = [];

    for (const pair of coordPairs) {
      const parts = pair.trim().split(/\s+/);
      if (parts.length >= 2) {
        const lon = parseFloat(parts[0]);
        const lat = parseFloat(parts[1]);
        if (!isNaN(lat) && !isNaN(lon)) {
          latLngs.push([lat, lon]);
        }
      }
    }
    return latLngs;
  }

  getStyleForRole(p, roleId) {
    const isStay = p.court_stay || p.state === "InjunctionImposed";

    switch (roleId) {
      case "ministry":
        if (p.parcel_id === 118 || isStay) {
          return { color: "#7c3aed", fillColor: "#a855f7", weight: 3, fillOpacity: 0.65, dashArray: "6, 4" };
        }
        if (p.state === "ConstructionReady") {
          return { color: "#059669", fillColor: "#10b981", weight: 2, fillOpacity: 0.55 };
        }
        return { color: "#0284c7", fillColor: "#38bdf8", weight: 2, fillOpacity: 0.45 };

      case "state":
        // Highlight cadastral discrepancy (P-118 has 11,200 sqm polygon vs 10,850 sqm RoR)
        if (p.parcel_id === 118 || Math.abs(p.polygon_area_sqm - p.ror_area_sqm) > 200) {
          return { color: "#ea580c", fillColor: "#f97316", weight: 3, fillOpacity: 0.65, dashArray: "6, 4" };
        }
        if (p.state === "ConstructionReady") {
          return { color: "#059669", fillColor: "#10b981", weight: 2, fillOpacity: 0.55 };
        }
        return { color: "#d97706", fillColor: "#f59e0b", weight: 2, fillOpacity: 0.45 };

      case "piu":
        // Highlight PCI bottleneck barrier (P-118 breaks the corridor run)
        if (p.parcel_id === 118 || isStay) {
          return { color: "#e11d48", fillColor: "#f43f5e", weight: 4, fillOpacity: 0.70, dashArray: "4, 4" };
        }
        if (p.state === "ConstructionReady") {
          return { color: "#16a34a", fillColor: "#22c55e", weight: 2, fillOpacity: 0.60 };
        }
        return { color: "#2563eb", fillColor: "#3b82f6", weight: 2, fillOpacity: 0.50 };

      case "auditor":
        // Highlight missing UTR or audit invariant violations
        if (p.parcel_id === 118 || !p.bank_utr || isStay) {
          return { color: "#b91c1c", fillColor: "#ef4444", weight: 3, fillOpacity: 0.65, dashArray: "6, 3" };
        }
        if (p.state === "ConstructionReady" && p.bank_utr) {
          return { color: "#15803d", fillColor: "#22c55e", weight: 2, fillOpacity: 0.55 };
        }
        return { color: "#ca8a04", fillColor: "#facc15", weight: 2, fillOpacity: 0.45 };

      case "cala":
      default:
        if (isStay) {
          return { color: "#dc2626", fillColor: "#ef4444", weight: 3, fillOpacity: 0.60, dashArray: "6, 4" };
        }
        if (p.state === "ConstructionReady") {
          return { color: "#059669", fillColor: "#10b981", weight: 2, fillOpacity: 0.55 };
        }
        if (p.state === "PossessionConfirmed") {
          return { color: "#2563eb", fillColor: "#3b82f6", weight: 2, fillOpacity: 0.50 };
        }
        if (p.state === "AwardDeclared") {
          return { color: "#d97706", fillColor: "#f59e0b", weight: 2, fillOpacity: 0.45 };
        }
        return { color: "#475569", fillColor: "#94a3b8", weight: 2, fillOpacity: 0.40 };
    }
  }

  getPopupForRole(p, roleId) {
    const areaDelta = p.polygon_area_sqm - p.ror_area_sqm;
    const isDelta = Math.abs(areaDelta) > 100;

    let roleBody = "";
    if (roleId === "cala") {
      roleBody = `
        <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 6px; padding: 6px 8px; margin: 8px 0; font-size: 0.73rem;">
          <div style="font-weight: 700; color: #1e40af; margin-bottom: 2px;">🏛️ CALA Statutory Hearing Details</div>
          <div><b>Sec 3G Determination:</b> ${p.parcel_id === 118 ? 'Contested Dispute' : 'Award Published'}</div>
          <div><b>Award Sanctioned:</b> ₹${(p.sanctioned_amount_inr / 1e7).toFixed(2)} Cr (100% Solatium Included)</div>
          <div><b>Sec 3H Reference:</b> ${p.court_stay ? '<span class="text-danger">Escrow Court Deposit Required</span>' : 'Cleared for Release'}</div>
        </div>
      `;
    } else if (roleId === "ministry") {
      roleBody = `
        <div style="background: #faf5ff; border: 1px solid #e9d5ff; border-radius: 6px; padding: 6px 8px; margin: 8px 0; font-size: 0.73rem;">
          <div style="font-weight: 700; color: #6b21a8; margin-bottom: 2px;">🇮🇳 MoRTH National Corridor Status</div>
          <div><b>Corridor S.O. Notification:</b> S.O. 3842(E) Gazetted</div>
          <div><b>Forest Stage-II:</b> ${p.parcel_id === 118 ? '<span class="text-danger">PARIVESH Stage-II Pending</span>' : '<span class="text-success">Forest Clear (Stage-II Granted)</span>'}</div>
          <div><b>Central Budget Allocation:</b> ₹${(p.sanctioned_amount_inr / 1e7).toFixed(2)} Cr</div>
        </div>
      `;
    } else if (roleId === "state") {
      roleBody = `
        <div style="background: #fff7ed; border: 1px solid #fed7aa; border-radius: 6px; padding: 6px 8px; margin: 8px 0; font-size: 0.73rem;">
          <div style="font-weight: 700; color: #9a3412; margin-bottom: 2px;">🌾 Bhoomi Land Records Reconciliation</div>
          <div><b>Cadastral Polygon Area:</b> ${p.polygon_area_sqm.toLocaleString()} sqm</div>
          <div><b>Bhoomi RoR / Pahani Area:</b> ${p.ror_area_sqm.toLocaleString()} sqm</div>
          <div><b>Area Discrepancy:</b> ${isDelta ? `<span class="text-danger font-bold">${areaDelta > 0 ? '+' : ''}${areaDelta} sqm (Cadastral Overlap)</span>` : '<span class="text-success">Exact Match (0 delta)</span>'}</div>
          <div><b>Mutation Status:</b> ${p.parcel_id === 118 ? 'Stayed by Revenue Inspector' : 'Mutated to NHAI'}</div>
        </div>
      `;
    } else if (roleId === "piu") {
      roleBody = `
        <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; padding: 6px 8px; margin: 8px 0; font-size: 0.73rem;">
          <div style="font-weight: 700; color: #166534; margin-bottom: 2px;">🛣️ NHAI PIU Civil Works Status</div>
          <div><b>Chainage Window:</b> KM ${p.chainage_start_km} &rarr; KM ${p.chainage_end_km} (${(p.chainage_end_km - p.chainage_start_km).toFixed(1)} km)</div>
          <div><b>Continuous Frontage:</b> ${p.parcel_id === 118 ? '<span class="text-danger font-bold">⛔ Bottleneck Breaks PCI Run</span>' : '<span class="text-success font-bold">✅ Continuous Run Unlocked</span>'}</div>
          <div><b>Civil Contractor Access:</b> ${p.state === "ConstructionReady" ? 'Handed Over to EPC Agency' : 'Access Restricted'}</div>
        </div>
      `;
    } else if (roleId === "auditor") {
      roleBody = `
        <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 6px; padding: 6px 8px; margin: 8px 0; font-size: 0.73rem;">
          <div style="font-weight: 700; color: #991b1b; margin-bottom: 2px;">⚖️ CAG Statutory Audit Trail</div>
          <div><b>PFMS Bank UTR:</b> ${p.bank_utr ? `<code>${p.bank_utr}</code>` : '<span class="text-danger">None / Unreconciled</span>'}</div>
          <div><b>Invariant-3 (Premature Handover):</b> ${p.bank_utr ? '<span class="text-success">PASS</span>' : '<span class="text-danger">BLOCKED</span>'}</div>
          <div><b>Invariant-4 (SIA Vulnerable Census):</b> ${p.parcel_id === 118 ? '<span class="text-danger">4 Families Omitted</span>' : '<span class="text-success">100% Surveyed</span>'}</div>
        </div>
      `;
    }

    return `
      <div class="map-popup-card">
        <div class="popup-header">
          <span class="popup-title">Parcel P-${p.parcel_id} (Sy ${p.survey_number})</span>
          <span class="popup-badge badge-${p.state}">${p.state}</span>
        </div>
        <div class="popup-body">
          <p><b>ULPIN:</b> <code>${p.ulpin}</code></p>
          <p><b>Owner:</b> ${p.owner_name}</p>
          <p><b>Chainage:</b> KM ${p.chainage_start_km} &rarr; KM ${p.chainage_end_km}</p>
          <p><b>Disbursement:</b> ₹${(p.disbursed_amount_inr / 1e7).toFixed(2)} Cr / ₹${(p.sanctioned_amount_inr / 1e7).toFixed(2)} Cr</p>
          ${roleBody}
          ${p.court_stay ? `<div class="popup-alert-danger"><b>High Court Stay Active:</b> ${p.stay_details}</div>` : ""}
        </div>
        <button class="popup-action-btn" onclick="window.app.selectParcel(${p.parcel_id})">Inspect in Sandbox</button>
      </div>
    `;
  }

  renderParcels() {
    if (!this.map) return;

    // Clear existing
    Object.values(this.parcelLayers).forEach(layer => this.map.removeLayer(layer));
    this.parcelLayers = {};
    if (this.alignmentLine) this.map.removeLayer(this.alignmentLine);

    const parcels = window.dataStore.parcels;
    const bounds = L.latLngBounds([]);
    const alignmentPoints = [];

    parcels.forEach(p => {
      const latLngs = this.parseWKT(p.boundary_wkt);
      if (latLngs.length > 0) {
        latLngs.forEach(pt => bounds.extend(pt));
        alignmentPoints.push(latLngs[0]);

        const style = this.getStyleForRole(p, this.currentRole);
        const polygon = L.polygon(latLngs, style).addTo(this.map);

        // Interactive Callout Tooltip tailored to role and dispute status
        const isStay = p.parcel_id === 118 || p.court_stay;
        if (isStay) {
          const calloutHtml = `
            <div class="gis-parcel-callout-pill" onclick="if(window.openParcelPopup){ window.openParcelPopup(${p.parcel_id}, event); }">
              <div class="callout-pill-row">
                <span class="callout-pulse-dot"></span>
                <span>Parcel P-${p.parcel_id} (Sy ${p.survey_number}/${p.sub_division})</span>
                <span class="callout-stay-badge">Stay Active</span>
              </div>
              <div class="callout-click-prompt">
                <span>👆 Click here to view parcel information &rarr;</span>
              </div>
            </div>
          `;
          polygon.bindTooltip(calloutHtml, {
            permanent: true,
            direction: "top",
            className: "gis-parcel-interactive-callout",
            interactive: true,
            offset: [0, -10]
          });
        } else {
          const calloutHtml = `
            <div class="gis-parcel-callout-pill regular-parcel-pill" onclick="if(window.openParcelPopup){ window.openParcelPopup(${p.parcel_id}, event); }">
              <div class="callout-pill-row">
                <span>Parcel ${p.parcel_id} (Sy ${p.survey_number})</span>
                <span class="callout-state-badge">${p.state}</span>
              </div>
              <div class="callout-click-prompt">
                <span>👆 Click to view information &rarr;</span>
              </div>
            </div>
          `;
          polygon.bindTooltip(calloutHtml, {
            sticky: true,
            direction: "top",
            className: "custom-map-tooltip",
            interactive: true,
            offset: [0, -10]
          });
        }

        polygon.bindPopup(this.getPopupForRole(p, this.currentRole));

        polygon.on('click', (e) => {
          if (e && e.originalEvent) {
            L.DomEvent.stopPropagation(e.originalEvent);
          }
          if (window.openParcelPopup) {
            window.openParcelPopup(p.parcel_id, e ? e.originalEvent : null);
          }
        });

        polygon.on('popupopen', () => {
          if (polygon.getTooltip()) {
            polygon.closeTooltip();
          }
        });

        polygon.on('popupclose', () => {
          if (isStay && polygon.getTooltip()) {
            polygon.openTooltip();
          }
        });

        this.parcelLayers[p.parcel_id] = polygon;
      }
    });

    if (alignmentPoints.length > 1) {
      this.alignmentLine = L.polyline(alignmentPoints, {
        color: "#002147",
        weight: 3.5,
        dashArray: "8, 6",
        opacity: 0.8
      }).addTo(this.map);
    }

    this.fitCorridorBounds();
  }

  fitCorridorBounds() {
    if (!this.map) return;
    const parcels = window.dataStore.parcels;
    const bounds = L.latLngBounds([]);
    parcels.forEach(p => {
      const latLngs = this.parseWKT(p.boundary_wkt);
      latLngs.forEach(pt => bounds.extend(pt));
    });
    if (bounds.isValid()) {
      this.map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
    } else {
      this.map.setView([13.245, 77.737], 13);
    }
  }

  highlightParcel(parcelId, openPopup = false) {
    Object.keys(this.parcelLayers).forEach(id => {
      const layer = this.parcelLayers[id];
      const p = window.dataStore.parcels.find(x => x.parcel_id === parseInt(id));
      if (parseInt(id) === parcelId) {
        layer.setStyle({
          weight: 4,
          color: "#002147",
          fillOpacity: 0.85
        });
        if (openPopup) {
          layer.openPopup();
        }
      } else if (p) {
        layer.setStyle(this.getStyleForRole(p, this.currentRole));
        layer.closePopup();
      }
    });
  }

  openParcelPopup(parcelId) {
    const layer = this.parcelLayers[parcelId];
    if (layer) {
      if (window.app) {
        window.app.selectParcel(parcelId, false);
      }
      setTimeout(() => {
        layer.openPopup();
      }, 30);
    }
  }
}

// Global handler so clicks anywhere in tooltips or callouts reliably open parcel info and drawer
window.openParcelPopup = function(parcelId, evt) {
  if (evt) {
    if (typeof evt.stopPropagation === 'function') evt.stopPropagation();
    if (typeof evt.preventDefault === 'function') evt.preventDefault();
  }
  if (window.app && window.app.mapView) {
    window.app.mapView.openParcelPopup(parcelId);
  } else if (window.app) {
    window.app.selectParcel(parcelId, true);
  }
};

window.MapView = MapView;
