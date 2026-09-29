# SRS Chapter 13: Statutory Award Calculator & Citizen Landowner Transparency Portal

**Document Version:** 1.0.0  
**Status:** Approved  
**Related Requirements:** SIH 26016 - RFCTLARR 2013 Statutory Compliance & Citizen Engagement  

---

## 1. Functional Scope & Objectives

To eliminate compensation calculation disputes and provide end-to-end transparency to citizen landowners (farmers/khatedars), the DHARTI platform incorporates:
1. **RFCTLARR Section 23/3G Statutory Award & Solatium Calculator**: An authoritative computational engine applying First Schedule legal formulas.
2. **Kisan Seva & Citizen Landowner Portal**: A bilingual self-service desk providing parcel status, Hissa-Phani residual land certificates, and statutory grievance lodging.
3. **5-Stage Statutory Lifecycle Stepper**: A structured journey navigator in the Executive Cockpit.

---

## 2. Functional Requirements

### FR-AWARD-01: First Schedule Mathematical Determinism
The system MUST compute statutory compensation using the exact RFCTLARR First Schedule formula:
- $\text{Base Land Value} = \text{Circle Rate} \times \text{Acquired Area}$
- $\text{Multiplied Value} = \text{Base Value} \times \text{Rural Factor } (1.0 \text{ to } 2.0)$
- $\text{Asset Valuation} = \text{Trees} + \text{Borewells} + \text{Structures (Section 29)}$
- $\text{Sub-Total} = \text{Multiplied Value} + \text{Asset Valuation}$
- $\text{Solatium} = 100\% \text{ of Sub-Total (Section 30(1))}$
- $\text{Additional Interest} = 12\% \text{ per annum from Section 11 notice to award date (Section 30(3))}$
- $\text{Total Award} = \text{Sub-Total} + \text{Solatium} + \text{Additional Interest}$

### FR-AWARD-02: PFMS Batch Mandate Dispatch
The calculator MUST provide direct dispatch integration to push calculated award amounts into the live DataStore and PFMS DBT Mandate Batch queue.

### FR-KISAN-01: Citizen Survey Lookup & Bilingual Transparency
Affected landowners MUST be able to query their land parcel using Survey Number or 14-digit ULPIN and receive an unencumbered, plain-language summary of statutory progression in Hindi and English.

### FR-KISAN-02: Hissa-Phani Residual Land Certification
The system MUST automatically calculate residual land retained by the farmer ($\text{Original Area} - \text{Acquired Area}$) and certify it as 100% lien-free for Kisan Credit Card (KCC) loans per Section 94.

### FR-KISAN-03: Statutory Grievance Docketing
The citizen portal MUST provide online grievance submission with automated tracking docket IDs (`GRV-YYYY-XXXX`) and enforce a 15-working-day quasi-judicial resolution SLA.

### FR-STEP-01: 5-Stage Lifecycle Stepper
The Executive Cockpit MUST render an interactive 5-stage stepper (Requisition &rarr; Cadastral JMS &rarr; SIA R&R &rarr; Award &rarr; PFMS Handover) linked to regulatory tools.

### FR-NYAYA-01: NyayaBot AI Legal Document & Petition Drafting Workspace
The system MUST provide the NyayaBot legal document automation workspace to convert raw parcel facts, survey records, and dispute grounds into structured statutory documents (Section 15(1) objection petitions, compensation dispute applications, stay vacation rejoinders, affidavits, and RTI notices) with verified statutory citations and versioned export rather than requiring manual formatting from scratch.

### FR-KISAN-04: WhatsApp Kisan Grievance Bot & Real Voice NLP Intelligence
The system MUST provide a simulated WhatsApp Kisan Grievance Bot (`WhatsAppKisanBot`) with:
1. **Dynamic Multi-Corridor Parcel Search**: Real-time statutory lookup across all 5 national corridors for survey numbers (e.g. 116/1, 118/2A, 187/2, 88/1, 412/1) retrieving authentic landowner identity, sanctioned compensation, PFMS DBT status, bank UTR, court stays, and residual land hectarage.
2. **Conversational Intent NLP**: Authentic handling of farmer queries for greetings, compensation rules and statutory timelines, Sections 3A/3D/3H explanations, 100% Solatium calculations, court stay escrow protections, and Section 3G(5) arbitration objections.
3. **Inline Voice Input & Echo-Free Voice Call**: Dedicated inline microphone button with real-time interim speech recognition and visual feedback, paired with acoustic feedback cancellation that automatically pauses speech recognition while the bot synthesizes audio responses.
