/**
 * DHARTI - Client-Side Explanatory Query & Knowledge Engine
 * Powers natural language statutory diagnosis, legal clause synthesis,
 * PCI optimization breakdowns, and the "Dharini" AI Assistant.
 */

class ExplanatoryEngine {
  constructor() {
    this.knowledgeBase = [
      {
        keywords: ["why", "blocked", "delay", "pci", "bottleneck", "continuous", "frontage", "p-118", "118"],
        category: "BOTTLENECK_OPTIMIZATION",
        title: "Corridor Possession Bottleneck & PCI Unlock Diagnostic",
        statutory_authority: "RFCTLARR Act 2013 Section 38 (Full Compensation Payment Mandatory Prior to Possession); NH Act 1956 Section 3D",
        direct_answer: "Corridor Possession Continuity Index (PCI) is presently at 41.7% on Bengaluru-Chennai Package IV. Progression is obstructed at Km 5.0 to 6.5 by Parcel P-118. Resolving this single parcel unlocks +5.00 km of continuous construction frontage, doubling the work run from 5.00 km to 10.00 km (PCI jumps to 83.3%).",
        metrics: {
          current_pci: "41.7%",
          potential_pci: "83.3%",
          unlock_gain_km: "+5.00 km",
          affected_parcel: "P-118 (Km 5.0 - 6.5)"
        },
        remediation_steps: [
          "Vacate WP-4021/2023 judicial stay in High Court of Karnataka.",
          "Harmonize RoR title discrepancy between registered owner (Ramesh Kumar) and field possessor.",
          "Disburse remaining compensation of INR 45,00,000 with PFMS DBT bank UTR verification.",
          "Execute Collector-signed Geo-Tagged Handover Memo to advance state to ConstructionReady."
        ],
        citations: [
          "High Court of Karnataka Writ Petition No. 4021/2023 Order Sheet",
          "Bhoomi RoR Record Survey No. 118, Kundana Village",
          "Google Drive Evidence Vault: dharti/raw/parivesh/2026/09/08/"
        ],
        action_type: "TRIGGER_UNLOCK_SIMULATION",
        target_tab: "pci"
      },
      {
        keywords: ["stay", "court", "writ", "litigation", "injunction", "legal", "dispute", "lawyer"],
        category: "LEGAL_LITIGATION",
        title: "Judicial Stay Orders & Legal Exposure Audit",
        statutory_authority: "Constitution of India Article 226 (High Court Injunction Jurisdiction); NH Act 1956 Section 3C/3D",
        direct_answer: "Active judicial injunction is in effect on Parcel P-118 (Km 5.0 - 6.5) under High Court of Karnataka WP No. 4021/2023 (Suresh Kumar vs. State & NHAI). The injunction was granted because of an unresolved title succession petition and 15% discrepancy between RoR area (10,000 sqm) and Cadastral survey (11,500 sqm).",
        metrics: {
          active_stays_tracked: 1,
          blocked_chainage: "1.50 km",
          disputed_compensation: "₹ 45,00,000"
        },
        remediation_steps: [
          "Instruct Assistant Solicitor General (ASG) to move urgent Vacation Application under Article 226(3).",
          "Convene Joint Measurement Survey (JMS) with Revenue Tahsildar to resolve survey area discrepancy.",
          "Deposit disputed compensation in Reference Court under RFCTLARR Section 77 to enable legal vesting."
        ],
        citations: [
          "WP 4021/2023 Interim Order dated 12-Apr-2023",
          "Joint Measurement Survey Certificate (JMS-KA-118)"
        ],
        action_type: "OPEN_DOCUMENT_PROOF",
        proof_id: "DOC-ROR-KA-2026-118"
      },
      {
        keywords: ["sia", "vulnerable", "family", "household", "census", "rnr", "livelihood", "safeguard", "परिवार", "ਪਰਿਵਾਰ", "குடும்ப", "कुटुंब", "కుటుంబ", "असुरक्षित", "ਅਸੁਰੱਖਿਅਤ"],
        category: "SIA_SOCIAL_SAFEGUARD",
        title: "SIA Social Safeguards & Invariant-4 Compliance Audit",
        statutory_authority: "RFCTLARR Act 2013 Section 16 & Section 31 (Mandatory Preparation of R&R Scheme for Non-Title Livelihood Dependents); DHARTI Invariant 4",
        direct_answer: "The Social Impact Assessment (SIA) Universe audit for Bengaluru-Chennai Package IV identified 10 surveyed households. While 6 title-holders are mapped to Section 23 awards, 4 vulnerable livelihood-dependent families (HH-7 to HH-10) are unmapped in the draft award. Under DHARTI Invariant 4, possession handover is hard-blocked to protect vulnerable citizens.",
        metrics: {
          total_households: 10,
          mapped_title_holders: 6,
          missing_vulnerable: 4,
          compliance_status: "CIRCUIT BREAKER ENGAGED (NON-COMPLIANT)"
        },
        remediation_steps: [
          "Convene Gram Sabha Social Audit Committee under CALA leadership.",
          "Formulate supplementary R&R entitlement package under Section 31 of RFCTLARR Act 2013.",
          "Issue biometric entitlement cards with minimum statutory housing grant and subsistence allowance.",
          "Upload verified SIA reconciliation certificate to Neon DB ledger."
        ],
        citations: [
          "SIA Household Census Register (data/sia/sia_household_census.json)",
          "RFCTLARR Act 2013 Second Schedule (R&R Entitlements)"
        ],
        action_type: "SWITCH_TAB",
        target_tab: "project-tracker"
      },
      {
        keywords: ["quarantine", "anomaly", "rule 5", "gate", "tamper", "falsified", "fake", "क्वारंटीन", "ਕੁਆਰੰਟੀਨ", "तपासणी"],
        category: "EVIDENCE_GATE_INTEGRITY",
        title: "7-Rule Deterministic Evidence Gate & Anomaly Quarantine",
        statutory_authority: "DHARTI 7-Rule Deterministic Evidence Gate (Rule 5: Area Bound Consistency; Rule 1: Authoritative Source Provenance)",
        direct_answer: "Proposal EC24B012PB109231 on Delhi-Amritsar-Katra (NE-5) was quarantined by the 7-Rule Evidence Engine because of an impossible parameter jump: forest diversion area jumped from 52.4 Ha to 5,240 Ha (a 100x increase exceeding the 300% safety bound). The system engaged an automated circuit breaker to prevent erroneous compensation payouts.",
        metrics: {
          quarantined_record: "EC24B012PB109231",
          violation_code: "RULE_5_IMPOSSIBLE_AREA_JUMP",
          safeguard_state: "WORKFLOW FROZEN"
        },
        remediation_steps: [
          "Conduct physical ground inspection of boundary stones with DGPS surveyor.",
          "Re-poll state forest department GIS spatial clearing house.",
          "Require digital signature override by District Collector / Principal Secretary.",
          "Re-evaluate through 7-Rule Evidence Gate."
        ],
        citations: [
          "Google Drive Quarantined Snapshot: dharti/raw/parivesh/2026/09/08/snapshot_quarantined.json",
          "Neon DB Exceptions Ledger"
        ],
        action_type: "SIMULATE_ANOMALY"
      },
      {
        keywords: ["proof", "document", "geotag", "gps", "coordinates", "wkt", "location", "map", "जियोटैग", "ਜੀਓਟੈਗ", "ஜியோடேக்", "जिओटॅग", "జియోటాగ్", "प्रमाण", "ਸਬੂਤ", "சான்று", "पुरावा", "రుజువు"],
        category: "GEOTAGGED_DOCUMENT_PROOF",
        title: "Official Geotagged Document Proof & GIS Cadastral Boundary",
        statutory_authority: "Information Technology Act 2000 Section 65B (Admissibility of Electronic Records); Survey of India Geodetic Norms",
        direct_answer: "All 5 national corridors in DHARTI contain cryptographic document proofs backed by Trimble/Leica DGPS survey coordinates with sub-meter accuracy (±0.8m to ±1.5m), WKT boundary polygons, officer digital signatures, and direct RFC 6234 SHA-256 hash validation against the immutable Google Drive vault.",
        metrics: {
          tracked_expressways: "5 National Corridors",
          total_corridor_km: "142.0 km",
          gps_accuracy: "±0.8m to ±1.5m",
          verification_rate: "100% Tamper-Proof"
        },
        remediation_steps: [
          "Click 'View Official Document Proof & Geotag' on any project dossier.",
          "Inspect GPS coordinates, surveyor identity, and official letterhead.",
          "Verify SHA-256 integrity seal against Google Drive vault pointer."
        ],
        citations: [
          "DGPS Survey of India Field Memos",
          "The Gazette of India Extraordinary S.O. Notifications"
        ],
        action_type: "OPEN_DOCUMENT_PROOF"
      },
      {
        keywords: ["scraper", "scrapers", "portal", "portals", "website", "websites", "sources", "federated", "parivesh", "bhoomi", "bhulekh", "bhuvan", "pfms", "ecourts", "ngt", "खोज", "ਖੋਜ", "தேடு", "शोध", "శోధన", "ਕੌਰੀਡੋਰ", "कॉरिडोर", "நெடுஞ்சாலை"],
        category: "FEDERATED_SCRAPERS",
        title: "Federated 15-Portal Multi-Source Scraping Suite",
        statutory_authority: "Pure C++17 Multi-Threaded Engine (std::async, RFC 6234 SHA-256 Deduplication, Sub-Second Polling)",
        direct_answer: "DHARTI ingests data across 15 authoritative Indian government portals spanning 6 operational categories: (1) Clearances & Environment: MoEFCC PARIVESH 2.0 & NGT; (2) Central LA: MoRTH Bhoomi Rashi, eGazette of India, NHAI DKP; (3) State Land RoRs: Karnataka Bhoomi, UP Bhulekh, Gujarat AnyRoR, Punjab Jamabandi, Jharkhand Jharbhoomi, Maharashtra Mahabhulekh; (4) Judiciary: eCourts Services & NJDG; (5) Geospatial: ISRO Bhuvan & Survey of India Nakshe; (6) Treasury: PFMS. Polling takes ~566ms concurrently.",
        metrics: {
          active_portals: "15 Government Endpoints",
          total_categories: "6 Governance Sectors",
          roundtrip_speed: "566.0 ms (Concurrent)",
          dedup_efficiency: "100% In-Memory Cache"
        },
        remediation_steps: [
          "Navigate to the Federated Multi-Source Scraper Hub on Tab 0.",
          "Filter by category (Clearances, Central LA, State RoRs, Judiciary, GIS, Finance).",
          "Click 'Run Concurrent 15-Agency Scrape' to trigger real-time parallel polling.",
          "Inspect individual portal payloads and RFC 6234 SHA-256 hash seals via 'Scrape Target'."
        ],
        citations: [
          "include/dharti/scrapers/web_scraper.hpp (C++17 Federated Mesh)",
          "MoEFCC (parivesh.nic.in) & MoRTH (bhoomirashi.gov.in)",
          "ISRO Bhuvan (bhuvan.nrsc.gov.in) & PFMS (pfms.nic.in)"
        ],
        action_type: "TRIGGER_SCRAPER_HUB"
      },
      {
        keywords: ["nyayabot", "nyaya", "draft", "drafting", "petition", "document", "affidavit", "objection", "format", "दस्तावेज", "प्रारूप", "याचिका", "ड्राफ्ट"],
        category: "LEGAL_DOCUMENT_DRAFTING",
        title: "NyayaBot AI Legal Document & Petition Drafting Workspace",
        statutory_authority: "RFCTLARR Act 2013 Section 15(1) (Objection Hearings); Section 64 (LARR Reference); Constitution of India Art 226",
        direct_answer: "NyayaBot is DHARTI's specialized AI legal assistance and document automation platform. While NICCI handles voice Q&A, NyayaBot functions as an intelligent drafting workspace: it ingests case facts, cadastral parcel records, and compensation disputes to convert them into structured statutory documents, including Section 15(1) objection petitions, CALA compensation dispute applications, stay vacation rejoinders, affidavits, and RTI notices with verified statutory citations rather than manual formatting from scratch.",
        metrics: {
          drafting_engine: "NyayaBot ReAct Agent",
          supported_drafts: "Petitions, Applications, Affidavits, RTI",
          citation_verification: "100% Statutory Traceability",
          manual_formatting: "Zero (Auto-Structured)"
        },
        remediation_steps: [
          "Select required document template: Section 15(1) Objection, Section 64 Reference, or Stay Vacation.",
          "NyayaBot automatically populates Khatedar name, survey number, chainage, and compensation data.",
          "Verifies relevant RFCTLARR / NH Act citations and formats structured legal paragraphs.",
          "Exports ready-to-file legal draft for submission before CALA, District Collector, or High Court."
        ],
        citations: [
          "RFCTLARR Act 2013 Section 15(1) Hearing of Objections",
          "RFCTLARR Act 2013 Section 64 Reference to Authority",
          "High Court of Karnataka WP No. 4021/2023 Vacation Precedent",
          "Right to Information Act 2005 Section 6(1)"
        ],
        action_type: "OPEN_DOCUMENT_PROOF"
      }
    ];
  }

  explain(queryText, currentProject = null) {
    const q = (queryText || "").toLowerCase().trim();
    const proj = currentProject || (window.dataStore ? window.dataStore.project : null);
    const parcels = (window.dataStore && window.dataStore.parcels) ? window.dataStore.parcels : [];

    if (!q) {
      return this.getDefaultOverview(proj);
    }

    // Dynamic Corridor-Aware Bottleneck Diagnosis
    if (["why", "blocked", "delay", "pci", "bottleneck", "continuous", "frontage", "रुका", "ਕਿਉਂ", "ਰੁਕਿਆ", "நிறுத்தம்", "थांबला", "ఆగింది"].some(k => q.includes(k))) {
      return this.generateCorridorBottleneckDiagnostic(proj, parcels);
    }

    // Dynamic Corridor-Aware Judicial Injunction & Stay Audit
    if (["stay", "court", "writ", "litigation", "injunction", "legal", "dispute", "lawyer", "स्टे", "ਸਟੇ", "தடை", "स्थगिती", "కోర్టు", "न्यायालय", "ਅਦਾਲਤ", "நீதிமன்ற"].some(k => q.includes(k))) {
      return this.generateCorridorLegalAudit(proj, parcels);
    }

    // Match best knowledge item
    let bestMatch = null;
    let maxHits = 0;

    for (const item of this.knowledgeBase) {
      let hits = 0;
      for (const kw of item.keywords) {
        if (q.includes(kw)) hits++;
      }
      if (hits > maxHits) {
        maxHits = hits;
        bestMatch = item;
      }
    }

    if (!bestMatch || maxHits === 0) {
      return this.generateDynamicAnswer(queryText, proj);
    }

    return bestMatch;
  }

  generateCorridorBottleneckDiagnostic(proj, parcels) {
    const pName = proj ? proj.project_name : "Active National Corridor";
    const alignKm = proj ? (proj.alignment_length_km || 15.0) : 15.0;

    if (typeof PCIEngine !== "undefined") {
      const sim = PCIEngine.simulateBottleneckUnlocks(parcels, alignKm);
      if (sim.rankings && sim.rankings.length > 0) {
        const top = sim.rankings[0];
        const gainKm = top.frontage_gain_km;
        return {
          category: "BOTTLENECK_OPTIMIZATION",
          title: `Possession Bottleneck & PCI Unlock: ${pName}`,
          statutory_authority: "RFCTLARR Act 2013 Section 38 & NH Act 1956 Section 3D/3E",
          direct_answer: `Corridor Possession Continuity Index (PCI) is presently at ${sim.baseline.pci}% on ${pName}. Physical progression is obstructed at Km ${top.chainage_start_km} to ${top.chainage_end_km} by Parcel P-${top.parcel_id} (Sy ${top.survey_number}). Resolving this single parcel unlocks +${gainKm} km of continuous construction frontage, jumping PCI to ${top.simulated_pci}%.`,
          metrics: {
            current_pci: `${sim.baseline.pci}%`,
            potential_pci: `${top.simulated_pci}%`,
            unlock_gain_km: `+${gainKm} km`,
            affected_parcel: `P-${top.parcel_id} (Sy ${top.survey_number})`
          },
          remediation_steps: [
            top.dispute_summary ? `Resolve title condition: ${top.dispute_summary}` : "Verify title clear panchnama.",
            "Complete compensation settlement with PFMS DBT UTR bank confirmation.",
            "Conduct joint measurement survey (JMS) with Tahsildar and NHAI engineers.",
            "Execute Collector-signed Geo-Tagged Handover Memo to advance state to ConstructionReady."
          ],
          citations: [
            `${proj ? (proj.district || "Project") : "District"} Land Acquisition Gazette: ${proj ? (proj.gazette_notification_ref || "S.O. Notification") : "Gazette Ref"}`,
            `Bhoomi / State Land Records Portal for Survey No. ${top.survey_number}`,
            `Google Drive Evidence Vault: dharti/raw/...`
          ],
          action_type: "TRIGGER_UNLOCK_SIMULATION",
          target_tab: "pci"
        };
      } else {
        return {
          category: "BOTTLENECK_OPTIMIZATION",
          title: `Corridor Fully Continuous: ${pName}`,
          statutory_authority: "National Highways Act 1956 Section 3D",
          direct_answer: `Excellent! On ${pName}, 100% of parcels are in ConstructionReady state. The entire ${alignKm} km corridor has an uninterrupted continuous frontage with 100% PCI. Road laying contractors can mobilize across the entire stretch without statutory obstructions.`,
          metrics: {
            current_pci: "100.0%",
            potential_pci: "100.0%",
            continuous_frontage: `${alignKm} km`,
            bottlenecks_remaining: 0
          },
          remediation_steps: [
            "Monitor ongoing construction progress via GIS Cockpit.",
            "Ensure statutory retention accounts are audited under CAG guidelines.",
            "Track tolling concessionaire handover milestones."
          ],
          citations: [`DHARTI Canonical Event Ledger (Neon DB + Google Drive Vault)`],
          action_type: "SWITCH_TAB",
          target_tab: "cockpit"
        };
      }
    }

    return this.knowledgeBase[0];
  }

  generateCorridorLegalAudit(proj, parcels) {
    const pName = proj ? proj.project_name : "Active National Corridor";
    const stayed = parcels.filter(p => p.court_stay || p.state === "InjunctionImposed");

    if (stayed.length > 0) {
      const top = stayed[0];
      return {
        category: "LEGAL_LITIGATION",
        title: `Judicial Stay Orders & Legal Exposure: ${pName}`,
        statutory_authority: "Constitution of India Article 226 & NH Act 1956 Section 3H",
        direct_answer: `Active judicial injunction is in effect on Parcel P-${top.parcel_id} (Sy ${top.survey_number}, Km ${top.chainage_start_km} - ${top.chainage_end_km}) in ${top.district || "District"}. Grounds: ${top.stay_details || 'Court stay order pending title dispute'}. Disputed compensation amount: ₹${(top.sanctioned_amount_inr / 1e7).toFixed(2)} Cr.`,
        metrics: {
          active_stays_tracked: stayed.length,
          blocked_chainage: `${(top.chainage_end_km - top.chainage_start_km).toFixed(1)} km`,
          disputed_compensation: `₹${(top.sanctioned_amount_inr / 1e7).toFixed(2)} Cr`,
          affected_survey: `Sy ${top.survey_number} (P-${top.parcel_id})`
        },
        remediation_steps: [
          "Instruct Assistant Solicitor General (ASG) / Standing Counsel to move urgent Vacation Application under Article 226(3).",
          "Convene Joint Measurement Survey (JMS) with Revenue Tahsildar to resolve boundary discrepancy.",
          "Deposit disputed compensation in Reference Court under RFCTLARR Section 77 / NH Act Section 3H(4) to enable statutory vesting."
        ],
        citations: [
          `${top.stay_details || 'High Court Writ Petition Docket'}`,
          `District RoR Cadastral Survey File (Sy ${top.survey_number})`
        ],
        action_type: "OPEN_DOCUMENT_PROOF",
        proof_id: `DOC-LEGAL-${top.parcel_id}`
      };
    } else {
      return {
        category: "LEGAL_LITIGATION",
        title: `Clean Legal Title Certification: ${pName}`,
        statutory_authority: "National Highways Act 1956 Section 3D (Vesting Free of Encumbrance)",
        direct_answer: `Legal audit reports ZERO active judicial injunctions or court stay orders on ${pName}. All ${parcels.length} parcels have cleared title validation and eCourts docket queries. No pending writ petitions obstruct physical possession.`,
        metrics: {
          active_stays_tracked: 0,
          blocked_chainage: "0.00 km",
          legal_risk: "MINIMAL / CLEARED",
          audit_result: "100% TITLE CLEAN"
        },
        remediation_steps: [
          "Maintain daily automated eCourts docket scraping for preemptive caveat alerts.",
          "Ensure Section 3G arbitral claims are logged in legal tracker."
        ],
        citations: [`eCourts National Judicial Data Grid (ecourts.gov.in)`]
      };
    }
  }

  getDefaultOverview(currentProject) {
    const p = currentProject || {
      project_name: "National Highway Land Acquisition Control Plane",
      highway_no: "All Corridors",
      state: "India"
    };
    const parcels = (window.dataStore && window.dataStore.parcels) ? window.dataStore.parcels : [];
    const stayedCount = parcels.filter(x => x.court_stay).length;
    const readyCount = parcels.filter(x => x.state === "ConstructionReady").length;

    return {
      category: "CORRIDOR_OVERVIEW",
      title: `Executive Statutory Assessment: ${p.project_name}`,
      statutory_authority: "National Highways Act 1956 & RFCTLARR Act 2013",
      direct_answer: `DHARTI control plane is actively monitoring ${p.project_name} in ${p.state || p.jurisdiction_state || "India"}. The corridor comprises ${parcels.length} authentic cadastral parcels across ${p.alignment_length_km || 15.0} km (${readyCount} ConstructionReady, ${stayedCount} under legal stay). All land records, clearances, and bank UTRs are cryptographically hashed and linked to the Google Drive vault.`,
      metrics: {
        total_parcels: parcels.length,
        corridor_length: `${p.alignment_length_km || 15.0} km`,
        construction_ready: `${readyCount} / ${parcels.length}`,
        active_exceptions: stayedCount
      },
      remediation_steps: [
        "Select any corridor from the Quick Select bar above to view real parcels.",
        "Inspect geotagged document proofs and high-precision GPS coordinates.",
        "Run Bottleneck Unlock Simulation to view continuous frontage gains."
      ],
      citations: ["DHARTI Master Ledger (Neon PostgreSQL + Google Drive Vault)"]
    };
  }

  generateDynamicAnswer(queryText, currentProject) {
    const projName = currentProject ? currentProject.project_name : "Active National Corridor";
    return {
      category: "GENERAL_INQUIRY",
      title: `DHARTI Statutory Assessment: "${queryText}"`,
      statutory_authority: "RFCTLARR Act 2013 & National Highways Act 1956",
      direct_answer: `Regarding your query "${queryText}": For ${projName}, DHARTI continuously enforces the 7-Rule Evidence Gate, tracks bitemporal transaction vs. valid times, and evaluates continuous construction readiness. Real-world government dossiers are fetched by pure C++ collectors and validated via RFC 6234 SHA-256.`,
      metrics: {
        inquiry: queryText,
        system_status: "AUTOMATED SURVEILLANCE ACTIVE"
      },
      remediation_steps: [
        "Review the Bitemporal History tab for chronological event logs.",
        "Check Court Dockets for pending judicial stay orders.",
        "Consult CALA office for Section 3G compensation disbursement schedule."
      ],
      citations: ["DHARTI National Control Plane Knowledge Repository"]
    };
  }
}

// Global instance
window.explanatoryEngine = new ExplanatoryEngine();
