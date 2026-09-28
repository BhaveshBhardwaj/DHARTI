#ifndef DHARTI_SERVICES_CORRIDOR_RISK_ENGINE_HPP
#define DHARTI_SERVICES_CORRIDOR_RISK_ENGINE_HPP

#include <string>

namespace dharti {
namespace services {

struct CorridorRiskInput {
    double total_length_km{12.0};
    double max_continuous_frontage_km{5.0};
    int total_parcels{5};
    int active_court_stays{1};
    double total_sanctioned_inr{190000000.0};
    double total_disbursed_inr{115000000.0};
    int unmapped_vulnerable_households{4};
    int area_variance_parcels{1};
};

struct CorridorRiskResult {
    double fragmentation_risk_score{0.0};
    double litigation_risk_score{0.0};
    double financial_lag_risk_score{0.0};
    double social_vulnerability_risk_score{0.0};
    double cadastral_variance_risk_score{0.0};
    double composite_risk_score{0.0}; // 0.0 to 100.0
    std::string risk_tier; // LOW, MODERATE, HIGH, CRITICAL
    std::string primary_risk_factor;
    std::string recommended_intervention;
    std::string audit_digest;
};

class CorridorRiskEngine {
public:
    static CorridorRiskResult evaluate_corridor_risk(const CorridorRiskInput& input);
};

} // namespace services
} // namespace dharti

#endif // DHARTI_SERVICES_CORRIDOR_RISK_ENGINE_HPP
