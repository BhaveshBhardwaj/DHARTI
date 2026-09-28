#include "dharti/services/financial_flow_engine.hpp"
#include "dharti/utils/sha256.hpp"
#include <cmath>
#include <sstream>
#include <iomanip>

namespace dharti {
namespace services {

static constexpr double TOLERANCE = 0.001;

FinancialAuditResult FinancialFlowEngine::audit_flow(const FinancialFlowMetrics& m) {
    FinancialAuditResult res;
    res.tier1_allocated_cr = m.allocated_cr;
    res.tier2_sum_cr = m.sanctioned_cr + m.unallocated_cr;
    res.tier3_sum_cr = m.disbursed_cr + m.pending_release_cr;
    res.tier4_sum_cr = m.reached_landowners_cr + m.stuck_litigation_cr;

    bool tier1_2_match = std::fabs(res.tier1_allocated_cr - res.tier2_sum_cr) < TOLERANCE;
    bool tier2_3_match = std::fabs(m.sanctioned_cr - res.tier3_sum_cr) < TOLERANCE;
    bool tier3_4_match = std::fabs(m.disbursed_cr - res.tier4_sum_cr) < TOLERANCE;

    res.conservation_of_capital_valid = tier1_2_match && tier2_3_match && tier3_4_match;

    if (m.sanctioned_cr > 0.0) {
        res.disbursement_velocity_percent = (m.disbursed_cr / m.sanctioned_cr) * 100.0;
    }
    if (m.allocated_cr > 0.0) {
        res.direct_delivery_percent = (m.reached_landowners_cr / m.allocated_cr) * 100.0;
    }
    if (m.disbursed_cr > 0.0) {
        res.escrow_quarantine_percent = (m.stuck_litigation_cr / m.disbursed_cr) * 100.0;
    }

    res.simulated_stay_vacated_delivery_cr = m.reached_landowners_cr + m.stuck_litigation_cr;
    if (m.allocated_cr > 0.0) {
        res.simulated_stay_vacated_percent = (res.simulated_stay_vacated_delivery_cr / m.allocated_cr) * 100.0;
    }
    res.unlocked_capital_gain_cr = m.stuck_litigation_cr;

    res.audit_passed = res.conservation_of_capital_valid && (m.allocated_cr > 0.0);

    // Cryptographic audit proof
    std::stringstream ss;
    ss << std::fixed << std::setprecision(2)
       << m.allocated_cr << "|"
       << m.sanctioned_cr << "|"
       << m.unallocated_cr << "|"
       << m.disbursed_cr << "|"
       << m.pending_release_cr << "|"
       << m.reached_landowners_cr << "|"
       << m.stuck_litigation_cr << "|"
       << (res.audit_passed ? "VALID" : "INVALID");
    res.audit_hash = utils::SHA256::hash_string(ss.str());

    return res;
}

FinancialAuditResult FinancialFlowEngine::simulate_stay_vacation(const FinancialFlowMetrics& original) {
    FinancialFlowMetrics modified = original;
    modified.reached_landowners_cr += original.stuck_litigation_cr;
    modified.stuck_litigation_cr = 0.0;
    auto res = audit_flow(modified);
    res.unlocked_capital_gain_cr = original.stuck_litigation_cr;
    return res;
}

} // namespace services
} // namespace dharti
