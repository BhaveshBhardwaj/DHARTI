#ifndef DHARTI_SERVICES_AWARD_CALCULATOR_HPP
#define DHARTI_SERVICES_AWARD_CALCULATOR_HPP

#include <string>

namespace dharti {
namespace services {

struct AwardInput {
    std::string survey_no;
    double circle_rate_sqm{0.0};
    double area_sqm{0.0};
    double rural_factor{1.0}; // 1.0 to 2.0 based on distance from urban center
    int mango_trees{0};
    double mango_rate{0.0};
    int teak_trees{0};
    double teak_rate{0.0};
    int borewells{0};
    double borewell_rate{0.0};
    double structure_value{0.0};
    int interest_months{0}; // months elapsed since Section 11/3A notice
    double annual_interest_rate{0.12}; // 12% p.a. under Section 30(3)
};

struct AwardResult {
    double base_land_value{0.0};
    double multiplied_land_value{0.0};
    double mango_trees_value{0.0};
    double teak_trees_value{0.0};
    double borewells_value{0.0};
    double total_assets_value{0.0};
    double sub_total_market_value{0.0};
    double solatium_amount{0.0};       // 100% under Section 30(1)
    double additional_interest{0.0};   // 12% p.a. under Section 30(3)
    double total_statutory_award{0.0};
    double total_crores{0.0};
};

class AwardCalculator {
public:
    static AwardResult calculate(const AwardInput& input);
};

} // namespace services
} // namespace dharti

#endif // DHARTI_SERVICES_AWARD_CALCULATOR_HPP
