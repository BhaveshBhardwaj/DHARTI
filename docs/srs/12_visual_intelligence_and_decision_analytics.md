# SRS Chapter 12: Visual Intelligence & Decision Analytics Suite

**Document Version:** 1.0.0  
**Status:** Approved  
**Related Requirements:** SIH 26016 - Decision Support & Real-Time Monitoring  

---

## 1. Requirement Scope & Functional Objectives

Statutory authorities (CALA, State Revenue Departments, MoRTH, NHAI PIU, and CAG Auditors) require interactive, multi-dimensional visual intelligence to transition from reactive dispute firefighting to proactive statutory monitoring.

### Functional Requirements

- **FR-VI-01: Statutory Funnel Visualization**:
  The system MUST render a real-time, dual-axis stage funnel tracking parcel counts and cadastral area (Ha) across Section 3A, 3D, 3G, 3H (PFMS DBT), and Construction Handover Ready.
- **FR-VI-02: Financial Settlement & Escrow Breakdown**:
  The system MUST visualize the PFMS financial status via a doughnut chart categorizing funds into Disbursed DBT, Section 3H(4) High Court Escrow, Treasury Batch Queued, and Stay-Frozen allocations.
- **FR-VI-03: National Cross-Corridor Benchmarking**:
  The system MUST dynamically benchmark the active corridor against national expressway packages (KA NE-7, GJ NE-4, PB NE-5, JH NH-319B, UP NE-2) comparing Continuous Frontage PCI (Current vs Potential post-unlock) and Forest Clearance compliance.
- **FR-VI-04: Section 25 Statutory SLA Velocity**:
  The system MUST plot physical handover velocity against statutory countdown milestones to proactively flag risk of acquisition lapsing under Section 25 of the RFCTLARR Act (12-month limit).
- **FR-VI-05: 100% Offline Standalone Operation**:
  All charts MUST render without external CDN dependencies using bundled Chart.js runtime in both Desktop browser and offline Android APK environments.
- **FR-VI-06: Reactive DataStore Binding**:
  Any mutation to parcel state, payment status, or court stay in the testing sandbox or live ingestion MUST immediately reflect across all chart canvases without page reload.
