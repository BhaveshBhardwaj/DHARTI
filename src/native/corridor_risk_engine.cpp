#include "dharti/services/corridor_risk_engine.hpp"
#include "dharti/utils/sha256.hpp"
#include <cmath>
#include <sstream>
#include <iomanip>
#include <algorithm>

namespace dharti {
namespace services {

CorridorRiskResult CorridorRiskEngine::evaluate_corridor_risk(const CorridorRiskInput& in) {
    CorridorRiskResult res;

    // 1. Fragmentation Risk (Weight 35%): Measures continuous run vs alignment length
    if (in.total_length_km > 0.0) {
        double ratio = in.max_continuous_frontage_km / in.total_length_km;
        res.fragmentation_risk_score = std::max(0.0, std::min(100.0, (1.0 - ratio) * 100.0));
    } else {
        res.fragmentation_risk_score = 0.0;
    }

    // 2. Litigation Risk (Weight 25%): Measures stay ratio
    if (in.total_parcels > 0) {
        double stay_ratio = static_cast<double>(in.active_court_stays) / in.total_parcels;
        res.litigation_risk_score = std::min(100.0, stay_ratio * 100.0 * 2.0); // Stays are weighted double
    } else {
        res.litigation_risk_score = 0.0;
    }

    // 3. Financial Lag Risk (Weight 20%): Undisbursed sanctioned ratio
    if (in.total_sanctioned_inr > 0.0) {
        double undisbursed = std::max(0.0, in.total_sanctioned_inr - in.total_disbursed_inr);
        res.financial_lag_risk_score = (undisbursed / in.total_sanctioned_inr) * 100.0;
    } else {
        res.financial_lag_risk_score = 0.0;
    }

    // 4. Social & Invariant-4 Risk (Weight 10%): Missing vulnerable households
    if (in.unmapped_vulnerable_households > 0) {
        res.social_vulnerability_risk_score = std::min(100.0, in.unmapped_vulnerable_households * 25.0);
    } else {
        res.social_vulnerability_risk_score = 0.0;
    }

    // 5. Cadastral Variance Risk (Weight 10%):
    if (in.total_parcels > 0) {
        double var_ratio = static_cast<double>(in.area_variance_parcels) / in.total_parcels;
        res.cadastral_variance_risk_score = std::min(100.0, var_ratio * 100.0);
    } else {
        res.cadastral_variance_risk_score = 0.0;
    }

    // Weighted Composite Score
    res.composite_risk_score = (res.fragmentation_risk_score * 0.35) +
                               (res.litigation_risk_score * 0.25) +
                               (res.financial_lag_risk_score * 0.20) +
                               (res.social_vulnerability_risk_score * 0.10) +
                               (res.cadastral_variance_risk_score * 0.10);

    // Tier Classification
    if (res.composite_risk_score >= 75.0) {
        res.risk_tier = "CRITICAL_BOTTLENECK";
    } else if (res.composite_risk_score >= 50.0) {
        res.risk_tier = "HIGH_RISK";
    } else if (res.composite_risk_score >= 25.0) {
        res.risk_tier = "MODERATE_RISK";
    } else {
        res.risk_tier = "LOW_RISK";
    }

    // Primary Risk Factor Identification
    double max_component = res.fragmentation_risk_score * 0.35;
    res.primary_risk_factor = "Corridor Frontage Fragmentation";
    res.recommended_intervention = "Execute targeted parcel unlock on critical bottleneck parcel to join contiguous runs.";

    if ((res.litigation_risk_score * 0.25) > max_component) {
        max_component = res.litigation_risk_score * 0.25;
        res.primary_risk_factor = "Judicial Injunction / High Court Stay";
        res.recommended_intervention = "Deposit disputed compensation into Section 3H(4) court escrow to dissolve injunction.";
    }
    if ((res.financial_lag_risk_score * 0.20) > max_component) {
        max_component = res.financial_lag_risk_score * 0.20;
        res.primary_risk_factor = "Treasury PFMS Disbursement Lag";
        res.recommended_intervention = "Accelerate CALA bank advice sign-off and PFMS DBT mandate settlement.";
    }
    if ((res.social_vulnerability_risk_score * 0.10) > max_component) {
        max_component = res.social_vulnerability_risk_score * 0.10;
        res.primary_risk_factor = "SIA Unmapped Vulnerable Households";
        res.recommended_intervention = "Formulate supplementary Section 31 R&R award schedule for omitted families.";
    }

    // Cryptographic audit digest
    std::stringstream ss;
    ss << std::fixed << std::setprecision(2)
       << in.total_length_km << "|"
       << in.max_continuous_frontage_km << "|"
       << in.total_parcels << "|"
       << in.active_court_stays << "|"
       << res.composite_risk_score << "|"
       << res.risk_tier;
    res.audit_digest = utils::SHA256::hash_string(ss.str());

    return res;
}

} // namespace services
} // namespace dharti
