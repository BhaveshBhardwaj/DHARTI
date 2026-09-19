# DHARTI-ANALYSIS-008: Visual Analytics & Statutory Decision Support

**Author:** DHARTI Engineering & Architecture Team  
**Status:** Approved  
**Classification:** Technical & Legal Feasibility Study  

---

## 1. Executive Summary

A critical shortcoming across Indian national infrastructure projects is the "data asymmetry" between field offices (CALA/SLAO) and central decision makers (MoRTH/NHAI HQ). Without multi-dimensional, real-time visual intelligence:
1. **Section 25 Statutory Lapses** occur because authorities lack visual tracking of the 12-month statutory window between Section 19 and the final award.
2. **PFMS Funds are Frozen** in court registries under Section 3H(4) without clear visibility into disputed vs undisputed parcels.
3. **Bottleneck Frontages** remain unaddressed because authorities cannot benchmark corridor packages against national peers.

DHARTI-ANALYSIS-008 presents the design, mathematical foundations, and implementation feasibility of the **DHARTI Visual Intelligence Suite** (`web/js/dashboard_charts.js` + `assets/chartjs/`).

---

## 2. Comparative Analysis: Monolithic Tables vs. Visual Intelligence Suite

| Evaluation Dimension | Legacy Portals / Competitors | DHARTI Visual Intelligence Suite |
| :--- | :--- | :--- |
| **Cognitive Load** | Thousands of table rows; manual spreadsheet export | 4 synchronized, role-adaptive visual cards |
| **Lapse Risk Detection** | Discovered post-lapse during litigation | Predictive burndown curve with Section 25 redline |
| **Frontage Continuity** | Discrete % acquired (misleading) | Dual-axis PCI vs Potential Unlocked Frontage (km) |
| **Offline Independence** | Requires external CDN (fails on remote sites) | 100% offline bundled runtime (zero network calls) |
| **Reactive Synchronization** | Static page reload required | Zero-reload DOM & canvas mutation via event bus |

---

## 3. Mathematical & Data Aggregation Models

### 3.1 Statutory Funnel Pipeline
$$\text{StageCount}(s) = \sum_{p \in \mathcal{P}} \mathbb{I}(p \text{ reaches stage } s)$$
$$\text{StageArea}(s) = \sum_{p \in \mathcal{P}, \text{ reaches } s} \frac{\text{Area}(p)}{10000} \quad [\text{Ha}]$$

### 3.2 Escrow & Settlement Segmentation
$$\text{Funds}_{\text{Disbursed}} = \sum_{p \in \mathcal{P}, \text{status}=\text{SUCCESS}} \text{Disbursed}(p)$$
$$\text{Funds}_{\text{CourtEscrow}} = \sum_{p \in \mathcal{P}, \text{status}=\text{REJECTED\_FROZEN}} (\text{Sanctioned}(p) - \text{Disbursed}(p))$$
$$\text{Funds}_{\text{Queued}} = \sum_{p \in \mathcal{P}, \text{status}=\text{AWAITING\_CLEARANCE}} (\text{Sanctioned}(p) - \text{Disbursed}(p))$$

---

## 4. Conclusion
The Visual Intelligence Suite transforms raw cadastral and judicial data into proactive governance instruments, directly addressing the core decision-support mandate of SIH Problem Statement 26016.
