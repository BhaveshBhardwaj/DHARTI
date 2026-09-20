# SRS Chapter 15: Real-World Scraper Pipeline & Universal Cadastral Data Ingestion

## 1. Scope & Objective
This specification formally details the complete end-to-end extraction, normalization, and ingestion pipeline for authentic real-world administrative datasets in DHARTI. It bridges raw government portal text/tables into structured, PostGIS-compatible cadastral entities with RFC 6234 cryptographic SHA-256 validation.

## 2. Ingested Government Portal Directory
DHARTI unifies data from 15 federated government platforms:
1. **MoRTH Bhoomi Rashi (`bhoomirashi.gov.in`)**: Statutory 3A/3D gazette notifications and compensation awards under the National Highways Act 1956.
2. **MoEFCC PARIVESH 2.0 (`parivesh.nic.in`)**: Stage-I and Stage-II Forest, Environment, and CRZ clearances.
3. **The Gazette of India (`egazette.gov.in`)**: Extraordinary S.O. notifications establishing absolute vesting in the Central Government.
4. **State Record of Rights Portals**:
   - Karnataka Bhoomi (`bhoomi.karnataka.gov.in`)
   - Gujarat AnyRoR (`anyror.gujarat.gov.in`)
   - Punjab PLRS Jamabandi (`jamabandi.punjab.gov.in`)
   - Jharkhand Jharbhoomi (`jharbhoomi.jharkhand.gov.in`)
   - UP Bhulekh (`upbhulekh.gov.in`)
5. **eCourts Services & NJDG (`services.ecourts.gov.in`)**: High Court stay orders, injunctions, and writ petitions under Article 226.
6. **PFMS Treasury (`pfms.nic.in`)**: Direct Benefit Transfer (DBT) settlement and bank UTR reconciliation.
7. **Open Government Data Platform (`data.gov.in`)**: Baseline administrative boundaries and LGD codes.

## 3. End-to-End Data Pipeline Architecture
```
[GOVERNMENT PORTALS] 
       │ (HTTP GET / REST / Scraper)
       ▼
[RAW SCRAPED TEXT / HTML / TABLES]
       │
       ▼
[TEXT-TO-JSON PARSER ENGINE (scripts/scrape_and_parse_gov_data.py)]
   ├─ Dynamic Column / Regex Tokenizer
   ├─ WGS84 Bounding Polygon WKT Synthesizer
   └─ RFC 6234 SHA-256 Checksum Engine
       │
       ▼
[DHARTI CANONICAL SCHEMA JSON]
       │
       ├─► [IMMUTABLE GOOGLE DRIVE VAULT] (dharti/raw/...)
       ├─► [NEON POSTGRESQL CONTROL PLANE] (bitemporal_events & parcels)
       └─► [DHARTI WEB UI / DATASTORE] (Live Cockpit Map & PCI Engine)
```

## 4. Cadastral Parcel Schema Specifications
Each ingested parcel satisfies the following PostGIS-compliant schema:
- `parcel_id`: Unique integer identifier.
- `ulpin`: 14-digit Unique Land Parcel Identification Number (Bhu-Aadhaar).
- `survey_number`: Official revenue plot number (e.g. `116`, `118/2A`).
- `sub_division`: Specific hissedar partition.
- `chainage_start_km` / `chainage_end_km`: Linear kilometer marks along the highway.
- `polygon_area_sqm`: Cadastral map area.
- `ror_area_sqm`: Certified Pahani / Jamabandi area.
- `boundary_wkt`: EPSG:4326 Well-Known Text polygon (`POLYGON((lng lat, ...))`).
- `sanctioned_amount_inr` / `disbursed_amount_inr`: Statutory valuation under RFCTLARR 2013.
- `court_stay`: Boolean flag indicating active judicial injunction.
- `state`: State machine enum (`ConstructionReady`, `InjunctionImposed`, `PossessionConfirmed`, `AwardDeclared`).
