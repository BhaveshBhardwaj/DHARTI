#include "dharti/services/kisan_engine.hpp"
#include "dharti/utils/sha256.hpp"
#include <cmath>
#include <sstream>
#include <iomanip>
#include <algorithm>

namespace dharti {
namespace services {

KisanAuditResult KisanEngine::evaluate_farmer_holding(const KisanParcelInput& input) {
    KisanAuditResult res;

    res.residual_area_sqm = std::max(0.0, input.total_area_sqm - input.acquired_area_sqm);
    res.residual_area_ha = res.residual_area_sqm / 10000.0;
    res.acquired_area_ha = input.acquired_area_sqm / 10000.0;

    if (input.total_area_sqm > 0.0) {
        res.severance_ratio = input.acquired_area_sqm / input.total_area_sqm;
    } else {
        res.severance_ratio = 0.0;
    }

    res.severe_fragmentation = (res.residual_area_ha < 0.2) || (res.severance_ratio > 0.70);

    // Statutory severance damages under Section 23(1) Thirdly (20% allowance for uneconomic residual size)
    if (res.severe_fragmentation && input.circle_rate_sqm > 0.0) {
        res.statutory_severance_allowance_inr = input.acquired_area_sqm * input.circle_rate_sqm * 0.20;
    } else {
        res.statutory_severance_allowance_inr = 0.0;
    }

    // Post-acquisition KCC borrowing limit under NABARD scale of finance
    res.kcc_loan_limit_inr = res.residual_area_ha * input.district_scale_of_finance_per_ha;
    res.is_kcc_eligible = (res.residual_area_ha >= 0.05);

    res.compensation_pending_inr = std::max(0.0, input.sanctioned_amount_inr - input.disbursed_amount_inr);
    res.is_fully_settled = (res.compensation_pending_inr < 1.0) && !input.has_court_stay;

    // Grievance priority score
    int score = 10;
    if (input.has_court_stay) score += 40;
    if (res.compensation_pending_inr > 0.0) score += 30;
    if (res.severe_fragmentation) score += 20;
    res.grievance_urgency_score = std::min(100, score);

    // Stage description
    if (input.has_court_stay) {
        res.plain_language_stage = "Court Injunction Active (Section 3H Reference Court Escrow)";
    } else if (res.is_fully_settled) {
        res.plain_language_stage = "Possession Completed (100% PFMS Compensation Disbursed)";
    } else {
        res.plain_language_stage = "Award Published (Treasury DBT Disbursement In Progress)";
    }

    // Cryptographic audit digest
    std::stringstream ss;
    ss << input.survey_no << "|"
       << input.ulpin << "|"
       << std::fixed << std::setprecision(2) << res.residual_area_sqm << "|"
       << std::fixed << std::setprecision(2) << res.kcc_loan_limit_inr << "|"
       << std::fixed << std::setprecision(2) << res.statutory_severance_allowance_inr << "|"
       << (res.is_fully_settled ? "SETTLED" : "PENDING") << "|"
       << res.grievance_urgency_score;

    res.audit_digest = utils::SHA256::hash_string(ss.str());

    return res;
}

} // namespace services
} // namespace dharti
