# Feasibility Analysis 009: Digital Solatium Computation & Hissa Residual Land Governance

## 1. Context & Operational Problem
In Indian statutory land acquisition:
1. **Solatium Calculation Errors**: CALA offices often perform manual spreadsheet calculations for First Schedule awards, leading to calculation discrepancies, CAG audit objections, and landowner litigation under Section 64.
2. **Kisan Post-Acquisition Credit Freeze**: When only a fraction of a parcel is acquired (e.g. 5,000 sq.m out of 17,250 sq.m), revenue authorities take 3-7 years to complete manual sub-division (*Hissa/Phani*). Consequently, the farmer's residual unencumbered land remains frozen in bank land mortgage registries, preventing Kisan Credit Card (KCC) loans.

---

## 2. Architectural Comparison

| Dimension | Legacy Manual Process | DHARTI Digital Solution (v0.22.0) |
| :--- | :--- | :--- |
| **Compensation Math** | Manual paper calculation prone to solatium/interest errors. | Deterministic RFCTLARR First Schedule computation engine with dynamic rural factors ($1.0\times$ to $2.0\times$), asset valuation, and $12\%$ annual interest. |
| **Farmer Visibility** | Requires repeated in-person visits to Tehsil / CALA office. | Self-service Kisan Seva Portal with bilingual status and instant lookup by Survey Number or ULPIN. |
| **Residual Land (Hissa)**| 3 to 7 years manual revenue sub-division delay. | Instant mathematical residual calculation with certified Lien-Free certificate for banking and credit. |
| **Dispute Redressal** | Unregistered paper petitions with zero SLA accountability. | Automated digital docketing (`GRV-YYYY-XXXX`) enforcing a 15-working-day statutory resolution clock. |

---

## 3. Legal & Regulatory Compliance
- **RFCTLARR Act 2013 Section 26-30**: Full mathematical adherence to First Schedule guidelines.
- **Section 94 (Acquisition of Part of Land)**: Guarantees statutory protection for residual land holdings.
- **GIGW 3.0 / Digital India Guidelines**: High-contrast, bilingual, and accessible citizen transparency portal.
