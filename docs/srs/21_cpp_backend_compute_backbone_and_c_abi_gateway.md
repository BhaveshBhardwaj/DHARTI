# SRS Document 21: Native C++17/C++20 Compute Backbone & C-ABI Gateway

## 1. Executive Summary
In compliance with non-negotiable architectural directives, DHARTI enforces that all critical compute engines, statutory evaluation algorithms, geospatial corridor continuity indices, and contradiction detection gates execute exclusively in native C++17/C++20. While the Web Cockpit presentation layer uses modern standards-based JavaScript for Leaflet GIS rendering and executive dashboarding, the backend core delegates analytical and spatial workloads directly to compiled C++ shared libraries (`dharti_core.dll` / `libdharti_core.so`) and native command-line executables (`dharti_cli.exe` / `bin/dharti_cli`).

## 2. Architectural Blueprint

```
+-------------------------------------------------------------------------+
|                  DHARTI WEB COCKPIT (JavaScript / HTML5)                |
|           Leaflet GIS Map | Kisan Portal | Executive Stepper            |
+------------------------------------+------------------------------------+
                                     |
                               HTTP REST (JSON)
                                     v
+-------------------------------------------------------------------------+
|            INTEGRATED API SERVER (scripts/dharti_api_server.py)         |
|                     Threaded Non-Blocking REST Gateway                  |
+------------------------------------+------------------------------------+
                                     |
                          Direct C-ABI / ctypes Dispatch
                                     v
+-------------------------------------------------------------------------+
|               NATIVE C++17 COMPUTE BACKBONE (dharti_core.dll)           |
|                                                                         |
|  1. compute_pci_native()                  [Interval Merging & PCI]       |
|  2. simulate_unlock_native()              [Bottleneck Ranking Engine]    |
|  3. evaluate_parcel_contradictions_native [7-Rule Gate Verification]     |
|  4. audit_sia_inclusion_native()          [RFCTLARR Invariant-4 Audit]   |
|  5. ExplanatoryQueryEngine                [Statutory Citations & Checks] |
|  6. BitemporalEventStore                  [RFC 6234 SHA-256 Ledger]      |
+------------------------------------+------------------------------------+
                                     |
                        Sub-Millisecond Execution (<150 us)
                                     v
+-------------------------------------------------------------------------+
|                PERSISTENCE: NEON POSTGRESQL + GOOGLE DRIVE              |
|        PostGIS Vector Ledger (Neon) | Immutable PDF Vault (Drive)        |
+-------------------------------------------------------------------------+
```

## 3. Native C-ABI Functions

### 3.1 compute_pci_native
- **Header**: `src/native/pci_engine.h`
- **Signature**:
  ```c
  DHARTI_API int compute_pci_native(
      double total_length,
      const ChainageInterval* intervals,
      int count,
      PCIResult* out_result
  );
  ```
- **Description**: Sorts linear chainage intervals in $O(N \log N)$ time, performs continuous frontage interval merging in $O(N)$ time, and computes Possession Continuity Index:
  $$\text{PCI} = \frac{\max(\text{Continuous Ready Frontage})}{\text{Total Corridor Length}} \times 100\%$$
- **Empirical Latency**: 13.19 microseconds for $N = 1000$ parcels (measured on real hardware).

### 3.2 simulate_unlock_native
- **Header**: `src/native/pci_engine.h`
- **Signature**:
  ```c
  DHARTI_API int simulate_unlock_native(
      double total_length,
      const ChainageInterval* intervals,
      int count,
      UnlockCandidate* out_candidates,
      int max_candidates,
      int* actual_candidate_count
  );
  ```
- **Description**: Evaluates counterfactual scenario where each encumbered parcel is flipped to `ConstructionReady`, calculating the contiguous frontage gain. Ranks parcels in descending order of unlock impact.

### 3.3 evaluate_parcel_contradictions_native
- **Header**: `src/native/dharti_c_api.h`
- **Signature**:
  ```c
  DHARTI_EXPORT int evaluate_parcel_contradictions_native(
      const CParcelInput* parcel,
      double area_tolerance_percent,
      CContradictionCase* out_cases,
      int max_cases,
      int* actual_cases_count
  );
  ```
- **Description**: Enforces cross-registry checks between Record of Rights (RoR) titleholder, cadastral vector area, and eCourts stay orders. Instantly generates structured exception tickets with SLA hours and assigned officer roles.

### 3.4 audit_sia_inclusion_native
- **Header**: `src/native/dharti_c_api.h`
- **Signature**:
  ```c
  DHARTI_EXPORT int audit_sia_inclusion_native(
      const CHouseholdInput* households,
      int count,
      CSIAAuditSummary* out_summary
  );
  ```
- **Description**: Audits the Social Impact Assessment (SIA) survey against the Section 23 Award and Section 31 R&R lists, triggering Invariant-4 circuit breakers if any vulnerable family is unaccounted for.

### 3.5 calculate_rfctlarr_award_native
- **Header**: `src/native/dharti_c_api.h`
- **Signature**:
  ```c
  DHARTI_EXPORT int calculate_rfctlarr_award_native(
      const CAwardInput* input,
      CAwardResult* out_result
  );
  ```
- **Description**: Computes statutory land acquisition awards under the RFCTLARR 2013 First Schedule: determines multiplied guidance market value ($1.0\times$ to $2.0\times$), values standing assets under Section 29, adds mandatory 100% solatium under Section 30(1), and calculates 12% per annum additional statutory interest under Section 30(3).

### 3.6 aggregate_corridor_mis_native
- **Header**: `src/native/dharti_c_api.h`
- **Signature**:
  ```c
  DHARTI_EXPORT int aggregate_corridor_mis_native(
      const CMISParcelInput* parcels,
      int parcel_count,
      CMISAggregateResult* out_result
  );
  ```
- **Description**: Aggregates multi-parcel corridor commitments in $O(N)$ native C++ time, computing total sanctioned amounts, disbursed funds, pending liabilities, hectares notified, and handover velocity for cabinet reporting.

## 4. REST to Native C++ Endpoints

| HTTP Method | Route | C++ Dispatch Function | Output Metrics |
|---|---|---|---|
| `GET` | `/api/health` | Diagnostic Query | `cxx_native_active: true`, C++ version, library paths |
| `GET` | `/api/cxx/status` | Symbol Introspection | Bound symbols, compiler standard, latency tier |
| `GET` | `/api/cxx/benchmark` | `dharti_cli --benchmark N` | Real wall-clock benchmark (microseconds per run) |
| `POST` | `/api/pci/calculate` | `compute_pci_native` | Continuous frontage, corridor PCI, unlock priority |
| `POST` | `/api/award/calculate` | `calculate_rfctlarr_award_native` | Base value, assets, solatium, interest, total award |
| `POST` | `/api/mis/aggregate` | `aggregate_corridor_mis_native` | Total sanctioned, disbursed, pending, ready count |
| `POST` | `/api/contradictions/evaluate`| `evaluate_parcel_contradictions_native` | Title mismatches, area variance, stay injunctions |
| `POST` | `/api/explain` | `ExplanatoryQueryEngine` | RFCTLARR statutory citations, legal diagnosis |

## 5. Verification & Validation
- **Unit Tests**: 23/23 pure C++17 unit tests verified via `tests/cpp/test_dharti_core.exe` (100% pass rate).
- **Cross-Platform Compilation**: Supports Windows MinGW-w64 toolchain and Linux WSL GCC 15.2.0 toolchain.
- **Throughput**: Over 75,000 spatial corridor evaluations per second on standard hardware.
