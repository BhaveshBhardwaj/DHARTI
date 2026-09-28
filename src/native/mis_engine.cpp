#include "dharti/services/mis_engine.hpp"

namespace dharti {
namespace services {

MISAggregateReport MISEngine::aggregate(const std::vector<MISParcelData>& parcels) {
    MISAggregateReport rep;
    rep.total_parcels = static_cast<int>(parcels.size());

    for (const auto& p : parcels) {
        rep.total_sanctioned_inr += p.sanctioned_amount_inr;
        rep.total_disbursed_inr += p.disbursed_amount_inr;
        rep.total_polygon_area_sqm += p.polygon_area_sqm;

        if (p.is_construction_ready) {
            rep.ready_parcels++;
        } else {
            rep.blocked_parcels++;
        }

        if (p.has_court_stay) {
            rep.court_stay_count++;
        }
        if (p.has_title_dispute) {
            rep.title_dispute_count++;
        }
    }

    rep.pending_liability_inr = rep.total_sanctioned_inr - rep.total_disbursed_inr;
    if (rep.pending_liability_inr < 0.0) rep.pending_liability_inr = 0.0;

    rep.total_area_hectares = rep.total_polygon_area_sqm / 10000.0;

    if (rep.total_sanctioned_inr > 0.0) {
        rep.disbursement_velocity_percent = (rep.total_disbursed_inr / rep.total_sanctioned_inr) * 100.0;
    }

    if (rep.total_parcels > 0) {
        rep.handover_completion_percent = (static_cast<double>(rep.ready_parcels) / static_cast<double>(rep.total_parcels)) * 100.0;
    }

    return rep;
}

} // namespace services
} // namespace dharti
