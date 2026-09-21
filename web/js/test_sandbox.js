/**
 * DHARTI - Interactive Manual Testing Sandbox Module
 * Allows operators and auditors to execute state transitions, dispute resolutions, and invariant defenses.
 */

class TestSandbox {
  constructor() {
    this.currentStep = 1;
  }

  getTargetDisputedParcel(preferredId = null) {
    const parcels = (window.dataStore && window.dataStore.parcels) ? window.dataStore.parcels : [];
    if (preferredId) {
      const found = parcels.find(p => p.parcel_id === Number(preferredId));
      if (found) return found;
    }
    return parcels.find(p => p.court_stay || p.state === "InjunctionImposed" || p.payment_status === "FAILED_FROZEN") || parcels[0];
  }

  runMultiAgencyCheck(preferredId = null) {
    const p = this.getTargetDisputedParcel(preferredId);
    if (!p) return { status: "NO_PARCELS", contradictions: [] };

    const contradictions = [];
    const diffPct = Math.abs((p.polygon_area_sqm - p.ror_area_sqm) / (p.ror_area_sqm || 1) * 100).toFixed(1);

    if (diffPct > 1.0) {
      contradictions.push({
        code: "ERR_AREA_DISCREPANCY",
        parcel_id: p.parcel_id,
        message: `Cadastral Spatial Polygon (${p.polygon_area_sqm.toLocaleString()} sqm) differs from RoR Extent (${p.ror_area_sqm.toLocaleString()} sqm) by ${diffPct}% (> 1.0% statutory threshold).`
      });
    }

    if (p.court_stay || p.state === "InjunctionImposed") {
      contradictions.push({
        code: "ERR_JUDICIAL_INJUNCTION",
        parcel_id: p.parcel_id,
        message: `${p.stay_details || 'Active judicial injunction order in force on Survey ' + p.survey_number + '/' + (p.sub_division || '1')}.`
      });
    }

    if (p.payment_status !== "SUCCESS" || !p.bank_utr) {
      contradictions.push({
        code: "ERR_PFMS_REJECTION",
        parcel_id: p.parcel_id,
        message: `PFMS DBT mandate unverified: Bank settlement pending or frozen (Status: ${p.payment_status || 'PENDING'}).`
      });
    }

    window.dataStore.appendAudit("MultiAgencyContradictionCheck", `Detected ${contradictions.length} exceptions on Parcel P-${p.parcel_id} (${p.district || 'District'})`);
    return {
      status: contradictions.length > 0 ? "CONTRADICTIONS_DETECTED" : "ALL_CLEAR",
      contradictions: contradictions,
      targetParcel: p
    };
  }

  attemptPrematureHandover(parcelId = null) {
    const parcel = this.getTargetDisputedParcel(parcelId);
    if (!parcel) return { success: false, reason: "Parcel not found" };

    // Invariant 2 Check: Judicial Injunction
    if (parcel.court_stay || parcel.state === "InjunctionImposed") {
      window.dataStore.appendAudit("InvariantViolationBlocked", `Attempted handover of P-${parcel.parcel_id} blocked: Invariant 2 (Active Court Injunction)`);
      return {
        success: false,
        invariant: "INVARIANT-2",
        title: "INVARIANT-2 VIOLATION: Active Judicial Injunction",
        reason: `Parcel P-${parcel.parcel_id} is subject to judicial stay: "${parcel.stay_details || 'High Court Injunction'}". Construction handover is legally prohibited.`
      };
    }

    // Invariant 3 Check: Financial Compensation Not Disbursed
    if (parcel.disbursed_amount_inr < parcel.sanctioned_amount_inr || !parcel.bank_utr) {
      window.dataStore.appendAudit("InvariantViolationBlocked", `Attempted handover of P-${parcel.parcel_id} blocked: Invariant 3 (Compensation Not Reconciled)`);
      return {
        success: false,
        invariant: "INVARIANT-3",
        title: "INVARIANT-3 VIOLATION: Financial Compensation Unsettled",
        reason: `Statutory compensation of ₹${(parcel.sanctioned_amount_inr / 1e7).toFixed(2)} Cr has not been settled in beneficiary bank account (Status: ${parcel.payment_status}).`
      };
    }

    parcel.state = "ConstructionReady";
    return { success: true, message: `Parcel P-${parcel.parcel_id} handover approved.` };
  }

  runSIAInclusionAudit() {
    const missing = window.dataStore.households.filter(h => h.vulnerable && !h.award);
    const compliant = missing.length === 0;

    window.dataStore.appendAudit("SIAInclusionAuditExecuted", `Audited ${window.dataStore.households.length} households; ${missing.length} unmapped vulnerable families detected.`);

    return {
      totalHouseholds: window.dataStore.households.length,
      mappedCount: window.dataStore.households.filter(h => h.award).length,
      missingVulnerable: missing,
      circuitBreakerEngaged: !compliant,
      ruling: compliant ? "COMPLIANT" : "BLOCKED_BY_INVARIANT_4"
    };
  }

  vacateCourtStay(parcelId = null) {
    const parcel = this.getTargetDisputedParcel(parcelId);
    if (!parcel) return;

    parcel.court_stay = false;
    parcel.stay_details = "Vacated under High Court Order; Section 3H(4) reference court deposit confirmed";
    if (parcel.state === "InjunctionImposed") {
      parcel.state = "AwardDeclared";
    }

    window.dataStore.appendAudit("CourtInjunctionVacated", `Judicial stay vacated for P-${parcel.parcel_id} (Sy ${parcel.survey_number})`);
    return { success: true, parcel: parcel };
  }

  reconcilePFMSPayment(parcelId = null) {
    const parcel = this.getTargetDisputedParcel(parcelId);
    if (!parcel) return;

    parcel.disbursed_amount_inr = parcel.sanctioned_amount_inr;
    parcel.bank_utr = "SBIN" + Date.now().toString().slice(-8) + parcel.parcel_id;
    parcel.payment_status = "SUCCESS";
    if (parcel.state === "AwardDeclared") {
      parcel.state = "PossessionConfirmed";
    }

    window.dataStore.appendAudit("PFMSPaymentReconciled", `Disbursed ₹${(parcel.sanctioned_amount_inr / 1e7).toFixed(2)} Cr to P-${parcel.parcel_id} under Bank UTR ${parcel.bank_utr}`);
    return { success: true, parcel: parcel };
  }

  confirmFieldPossession(parcelId = null) {
    const parcel = this.getTargetDisputedParcel(parcelId);
    if (!parcel) return;

    parcel.state = "ConstructionReady";
    window.dataStore.appendAudit("FieldPossessionCertified", `Geotagged Panchnama certified for P-${parcel.parcel_id}; Parcel is ConstructionReady`);
    return { success: true, parcel: parcel };
  }

  resolveMissingFamilies() {
    window.dataStore.households.forEach(h => {
      if (h.vulnerable && !h.award) {
        h.award = true;
        h.rnr = true;
      }
    });
    window.dataStore.appendAudit("SIAHouseholdsMapped", "Supplementary Section 23 award published mapping vulnerable families to R&R layout");
    return { success: true };
  }
}

window.TestSandbox = TestSandbox;
