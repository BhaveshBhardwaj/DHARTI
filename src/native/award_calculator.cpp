#include "dharti/services/award_calculator.hpp"

namespace dharti {
namespace services {

AwardResult AwardCalculator::calculate(const AwardInput& input) {
    AwardResult res;

    // 1. Base Market Value = Circle Rate (Guidance Value) * Area
    res.base_land_value = input.circle_rate_sqm * input.area_sqm;

    // 2. Multiplied Land Value per First Schedule (Factor 1.0 to 2.0 based on distance)
    double factor = input.rural_factor;
    if (factor < 1.0) factor = 1.0;
    if (factor > 2.0) factor = 2.0;
    res.multiplied_land_value = res.base_land_value * factor;

    // 3. Section 29 Standing Assets (Fruit/Timber Trees, Borewells, Structures)
    res.mango_trees_value = static_cast<double>(input.mango_trees) * input.mango_rate;
    res.teak_trees_value = static_cast<double>(input.teak_trees) * input.teak_rate;
    res.borewells_value = static_cast<double>(input.borewells) * input.borewell_rate;
    res.total_assets_value = res.mango_trees_value + res.teak_trees_value + res.borewells_value + input.structure_value;

    // 4. Market Sub-Total
    res.sub_total_market_value = res.multiplied_land_value + res.total_assets_value;

    // 5. 100% Compulsory Solatium per Section 30(1)
    res.solatium_amount = res.sub_total_market_value * 1.0;

    // 6. 12% per annum Additional Interest per Section 30(3)
    double rate = input.annual_interest_rate;
    if (rate <= 0.0) rate = 0.12;
    res.additional_interest = res.sub_total_market_value * rate * (static_cast<double>(input.interest_months) / 12.0);

    // 7. Total Statutory Sanctioned Award
    res.total_statutory_award = res.sub_total_market_value + res.solatium_amount + res.additional_interest;
    res.total_crores = res.total_statutory_award / 10000000.0;

    return res;
}

} // namespace services
} // namespace dharti
