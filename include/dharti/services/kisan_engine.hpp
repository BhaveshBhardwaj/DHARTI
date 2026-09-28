#ifndef DHARTI_SERVICES_KISAN_ENGINE_HPP
#define DHARTI_SERVICES_KISAN_ENGINE_HPP

#include <string>

namespace dharti {
namespace services {

struct KisanParcelInput {
    std::string survey_no;
    std::string ulpin;
    double total_area_sqm{0.0};
    double acquired_area_sqm{0.0};
    double circle_rate_sqm{0.0};
    double sanctioned_amount_inr{0.0};
    double disbursed_amount_inr{0.0};
    bool has_court_stay{false};
    bool is_irrigated{true};
    double district_scale_of_finance_per_ha{125000.0}; // NABARD KCC scale of finance
};

struct KisanAuditResult {
    double residual_area_sqm{0.0};
    double residual_area_ha{0.0};
    double acquired_area_ha{0.0};
    double severance_ratio{0.0};
    bool severe_fragmentation{false}; // True if residual < 0.2 Ha or severance > 70%
    double statutory_severance_allowance_inr{0.0}; // RFCTLARR Sec 23(1) Thirdly (additional 20% on severed loss)
    double kcc_loan_limit_inr{0.0}; // Post-acquisition Kisan Credit Card loan eligibility
    bool is_kcc_eligible{true};
    double compensation_pending_inr{0.0};
    bool is_fully_settled{false};
    int grievance_urgency_score{0}; // 0 to 100 based on stay, pending funds, and fragmentation
    std::string plain_language_stage;
    std::string audit_digest;
};

class KisanEngine {
public:
    static KisanAuditResult evaluate_farmer_holding(const KisanParcelInput& input);
};

} // namespace services
} // namespace dharti

#endif // DHARTI_SERVICES_KISAN_ENGINE_HPP
