#ifndef DHARTI_SERVICES_FINANCIAL_FLOW_ENGINE_HPP
#define DHARTI_SERVICES_FINANCIAL_FLOW_ENGINE_HPP

#include <string>

namespace dharti {
namespace services {

struct FinancialFlowMetrics {
    double allocated_cr{800.0};
    double sanctioned_cr{540.0};
    double unallocated_cr{260.0};
    double disbursed_cr{420.0};
    double pending_release_cr{120.0};
    double reached_landowners_cr{380.0};
    double stuck_litigation_cr{40.0};
};

struct FinancialAuditResult {
    bool conservation_of_capital_valid{false};
    double tier1_allocated_cr{0.0};
    double tier2_sum_cr{0.0};
    double tier3_sum_cr{0.0};
    double tier4_sum_cr{0.0};
    double disbursement_velocity_percent{0.0};
    double direct_delivery_percent{0.0};
    double escrow_quarantine_percent{0.0};
    double simulated_stay_vacated_delivery_cr{0.0};
    double simulated_stay_vacated_percent{0.0};
    double unlocked_capital_gain_cr{0.0};
    std::string audit_hash;
    bool audit_passed{false};
};

class FinancialFlowEngine {
public:
    static FinancialAuditResult audit_flow(const FinancialFlowMetrics& metrics);
    static FinancialAuditResult simulate_stay_vacation(const FinancialFlowMetrics& metrics);
};

} // namespace services
} // namespace dharti

#endif // DHARTI_SERVICES_FINANCIAL_FLOW_ENGINE_HPP
