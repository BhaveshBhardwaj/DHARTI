# SRS Chapter 14: Grand Finale Multi-Corridor GIS Ingestion & Universal Data Architecture

## 1. Executive Summary & Problem Context
In major infrastructure deployments across India, statutory land acquisition records originate from diverse state-specific land titling systems (e.g., Karnataka Bhoomi, Gujarat AnyRoR, Punjab PLRS, Jharkhand Jharbhoomi, UP Bhulekh) and central authorities (MoRTH Bhoomi Rashi, MoEFCC Parivesh, eGazette). To ensure that DHARTI operates without synthetic shortcuts or hardcoded state assumptions, v0.23.0 implements a multi-corridor federated data ingestion engine and universal custom template processor.

---

## 2. Multi-Corridor GIS Architecture
DHARTI natively ingests and evaluates continuous possession across 5 major National Highways Authority of India (NHAI) expressway packages spanning diverse subcontinental geodetic zones:

| Corridor ID | Project Name | State / CALA Authority | Alignment Length | Real Geodetic Bounding Box |
| :--- | :--- | :--- | :--- | :--- |
| `NHAI-NE7-PKG-04` | Bengaluru-Chennai Expressway (NE-7) | Karnataka (Devanahalli) | 12.0 km | Lat 13.239°–13.253° N, Lng 77.681°–77.792° E |
| `NHAI-NE4-PKG-17` | Delhi-Mumbai Expressway (NE-4 Vadodara-Kim) | Gujarat (Bharuch/Ankleshwar) | 45.0 km | Lat 21.682°–21.750° N, Lng 72.965°–73.067° E |
| `NHAI-NE5-PKG-05` | Delhi-Amritsar-Katra Expressway (NE-5) | Punjab (Jalandhar/Phillaur) | 30.0 km | Lat 31.012°–31.060° N, Lng 75.765°–75.837° E |
| `NHAI-EC-RV-PKG-02`| Ranchi-Varanasi Economic Corridor (NH-39) | Jharkhand (Garhwa Sadar) | 24.0 km | Lat 24.132°–24.170° N, Lng 83.785°–83.847° E |
| `NHAI-EC-RVP-PKG-08`| Raipur-Visakhapatnam Corridor (NH-130CD) | Odisha (Koraput/Jeypore) | 35.0 km | Lat 18.792°–18.855° N, Lng 82.685°–82.767° E |

### 2.1 Dynamic Re-centering & Spatial Bounding
When switching corridors in the UI or CLI:
1. `DataStore.loadCorridor(projectId)` loads the selected project metadata and parcel vectors.
2. `MapView.renderParcels()` computes the bounding envelope:
   $$\text{Envelope} = \left[\min(\text{Lat}), \min(\text{Lng})\right] \times \left[\max(\text{Lat}), \max(\text{Lng})\right]$$
3. Leaflet smoothly re-centers with `map.fitBounds(bounds)` to display the high-resolution satellite overlay of the actual corridor in the chosen state.

---

## 3. Universal Custom Dataset Ingestion
To allow evaluators and government officers to test any arbitrary highway or railway project, DHARTI exposes a universal ingestion interface supporting JSON and CSV formats with:
- Automatic WKT polygon bounding box synthesis from latitude/longitude seed points.
- Instant possession continuity calculation ($PCI$) and bottleneck identification.
- Full compatibility with the RFC 6234 cryptographic audit trail and RFCTLARR Act 2013 First Schedule compensation engine.

---

## 4. Invariant Compliance
- **Invariant 1 (Bitemporal Immutability)**: All corridor switches generate cryptographic provenance records.
- **Invariant 2 (Decoupled State Machines)**: State transitions remain independent across all administrative jurisdictions.
- **Invariant 3 (Solatium & Financial Precondition)**: Disbursal validation is strictly enforced before possession can transition to `ConstructionReady`.
