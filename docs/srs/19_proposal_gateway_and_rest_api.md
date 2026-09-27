# SRS Chapter 19: e-Adhigrahan Proposal Gateway & Threaded REST API Architecture
**Requirement Specifications:** FR-PROP-01 to FR-PROP-05 & FR-API-01 to FR-API-04  
**Problem Statement ID:** SIH 26016 Core Requirements 1 & 2  
**Status:** Approved Specification  

---

## 1. Functional Scope: e-Adhigrahan Proposal Gateway
The e-Adhigrahan subsystem digitizes the statutory requisition, scrutiny, and clearance pipeline under RFCTLARR Act 2013 and National Highways Act 1956.

### 1.1 Five-Gate Quasi-Judicial Clearance Pipeline (FR-PROP-01)
1. **Gate 1: Requisition Scrutiny & Eco-Check**:
   - Requiring body submits detailed project report (DPR) alignment polygon coordinates.
   - Cross-checks forest and wildlife boundaries against PARIVESH MoEFCC database.
2. **Gate 2: SIA Exemption & Section 3A / 11 Notification**:
   - Evaluates linear infrastructure exemption under RFCTLARR Section 10A / Section 4.
   - Publishes draft preliminary notification docket with ULPIN boundaries.
3. **Gate 3: Joint Measurement Survey (JMS) & Concordance**:
   - Synchronizes field DGPS survey measurements with State Revenue Record of Rights (RoR).
   - Generates boundary concordance verification certificate.
4. **Gate 4: Section 3D / 19 Declaration & Section 23 Award**:
   - Publishes final acquisition declaration.
   - Triggers automated First Schedule solatium compensation calculation.
5. **Gate 5: Direct Compensation Disbursement & Possession Handover**:
   - Connects to PFMS for Direct Benefit Transfer (DBT) into verified farmer bank accounts.
   - Issues formal possession certificate (Section 38/3E) to Project Director.

---

## 2. High-Concurrency Threaded REST API Gateway (FR-API-01)
A multithreaded asynchronous HTTP service (`scripts/dharti_api_server.py`) operates as the communication bridge between the C++17 core engine and the client presentation layer.

### 2.1 API Endpoint Specification
- **`GET /api/health`**: Returns system health status, active database connections, and C++ engine diagnostics.
- **`GET /api/projects`**: Returns real-time corridor geometries, continuous frontage percentages, and bottleneck parcels.
- **`GET /api/parcels?project_id={id}`**: Returns individual parcel land tenure, compensation status, and court injunction dockets.
- **`POST /api/pci/calculate`**: Invokes the native C++ CLI (`bin/dharti_cli.exe`) via stdin/stdout pipe for sub-millisecond PCI recalculation.
- **`GET /api/proposals`**: Fetches all active e-Adhigrahan requisitions and gate clearance statuses.
- **`POST /api/proposals/submit`**: Submits a new infrastructure acquisition proposal with SHA-256 digital signature.
- **`POST /api/proposals/scrutiny`**: Advances an authorized docket through statutory scrutiny gates.
