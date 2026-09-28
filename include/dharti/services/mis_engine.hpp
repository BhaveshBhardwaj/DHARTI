#ifndef DHARTI_SERVICES_MIS_ENGINE_HPP
#define DHARTI_SERVICES_MIS_ENGINE_HPP

#include <vector>
#include <string>

namespace dharti {
namespace services {

struct MISParcelData {
    int parcel_id{0};
    double sanctioned_amount_inr{0.0};
    double disbursed_amount_inr{0.0};
    double polygon_area_sqm{0.0};
    bool is_construction_ready{false};
    bool has_court_stay{false};
    bool has_title_dispute{false};
};

struct MISAggregateReport {
    double total_sanctioned_inr{0.0};
    double total_disbursed_inr{0.0};
    double pending_liability_inr{0.0};
    double total_polygon_area_sqm{0.0};
    double total_area_hectares{0.0};
    int total_parcels{0};
    int ready_parcels{0};
    int blocked_parcels{0};
    int court_stay_count{0};
    int title_dispute_count{0};
    double disbursement_velocity_percent{0.0};
    double handover_completion_percent{0.0};
};

class MISEngine {
public:
    static MISAggregateReport aggregate(const std::vector<MISParcelData>& parcels);
};

} // namespace services
} // namespace dharti

#endif // DHARTI_SERVICES_MIS_ENGINE_HPP
