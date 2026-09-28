#include "dharti/services/nyayabot_engine.hpp"
#include "dharti/utils/sha256.hpp"
#include <cmath>
#include <sstream>
#include <iomanip>

namespace dharti {
namespace services {

LegalComplianceResult NyayaBotEngine::audit_legal_compliance(const LegalComplianceInput& in) {
    LegalComplianceResult res;
    double score = 100.0;

    // 1. Statutory Limitation Period Checking
    if (in.template_type == 1) { // Section 15(1) Objection
        constexpr int LIMITATION_DAYS = 60; // 60 days under Section 15(1)
        res.limitation_days_remaining = LIMITATION_DAYS - in.days_since_notification;
        if (res.limitation_days_remaining < 0) {
            res.limitation_compliant = false;
            score -= 35.0;
        } else {
            res.limitation_compliant = true;
        }
        res.primary_statutory_citation = "RFCTLARR Act, 2013: Section 15(1) & (2)";
        res.primary_grounds_summary = "Statutory challenge to preliminary notification on public purpose necessity, multi-crop preservation, and alternative alignment feasibility.";
    } else if (in.template_type == 2) { // Section 64 Reference
        constexpr int LIMITATION_DAYS = 42; // 6 weeks under Section 64(2)
        res.limitation_days_remaining = LIMITATION_DAYS - in.days_since_award;
        if (res.limitation_days_remaining < 0) {
            res.limitation_compliant = false;
            score -= 35.0;
        } else {
            res.limitation_compliant = true;
        }
        res.primary_statutory_citation = "RFCTLARR Act, 2013: Section 64 read with Section 26, 29 & 30";
        res.primary_grounds_summary = "Statutory reference to LARRA for market valuation enhancement, unassessed standing assets, and 100% solatium recalculation.";
    } else if (in.template_type == 3) { // Article 226 High Court Writ
        res.limitation_compliant = true;
        res.limitation_days_remaining = 999;
        res.primary_statutory_citation = "Constitution of India: Article 226 & 300A read with RFCTLARR Act 2013 Section 38";
        res.primary_grounds_summary = "Constitutional writ seeking interim injunction against physical dispossession without statutory compensation escrow deposit.";
    } else { // Section 76 Apportionment Reference
        res.limitation_compliant = true;
        res.limitation_days_remaining = 999;
        res.primary_statutory_citation = "RFCTLARR Act, 2013: Section 76 & Section 77(2)";
        res.primary_grounds_summary = "Reference to Principal Civil Court on co-sharer title dispute and apportionment of awarded compensation.";
    }

    // 2. Solatium Integrity Check (Section 30(1) mandates exactly 100%)
    if (in.awarded_solatium_percent < 99.99) {
        res.solatium_compliant = false;
        res.solatium_deficit_percent = 100.0 - in.awarded_solatium_percent;
        score -= 25.0;
    } else {
        res.solatium_compliant = true;
        res.solatium_deficit_percent = 0.0;
    }

    // 3. Statutory Interest Check (Section 30(3) mandates 12% p.a.)
    if (in.awarded_interest_percent < 11.99) {
        res.interest_compliant = false;
        res.interest_deficit_percent = 12.0 - in.awarded_interest_percent;
        score -= 15.0;
    } else {
        res.interest_compliant = true;
        res.interest_deficit_percent = 0.0;
    }

    // 4. Section 10 Multi-Crop Irrigated Agricultural Land Bar
    if (in.is_multi_crop_irrigated) {
        res.sec10_multi_crop_bar_active = true;
    }

    // 5. Section 38 Mandatory Compensation Deposit Check
    if (!in.compensation_fully_deposited) {
        res.sec38_possession_embargo_active = true;
    }

    res.statutory_compliance_score = std::max(0.0, score);

    // Cryptographic audit proof
    std::stringstream ss;
    ss << in.template_type << "|"
       << in.days_since_notification << "|"
       << in.days_since_award << "|"
       << std::fixed << std::setprecision(2) << in.circle_rate << "|"
       << in.claimed_market_rate << "|"
       << (res.limitation_compliant ? "LIMITATION_OK" : "LIMITATION_BARRED") << "|"
       << (res.solatium_compliant ? "SOLATIUM_OK" : "SOLATIUM_DEFICIT") << "|"
       << std::fixed << std::setprecision(1) << res.statutory_compliance_score;

    res.audit_digest = utils::SHA256::hash_string(ss.str());

    return res;
}

} // namespace services
} // namespace dharti
