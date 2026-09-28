#ifndef DHARTI_SERVICES_PROPOSAL_ENGINE_HPP
#define DHARTI_SERVICES_PROPOSAL_ENGINE_HPP

#include <string>
#include <vector>

namespace dharti {
namespace services {

enum class GateStatus {
    PENDING = 0,
    IN_PROGRESS = 1,
    APPROVED = 2,
    REJECTED = 3
};

struct GateRecord {
    int gate_index{1}; // 1 to 5
    std::string gate_name;
    GateStatus status{GateStatus::PENDING};
    std::string officer_name;
    std::string timestamp;
    std::string remarks;
};

struct ProposalRequisition {
    std::string docket_id;
    std::string project_name;
    std::string requiring_body;
    std::string sponsoring_ministry;
    std::string highway_no;
    std::string state;
    std::string districts;
    double alignment_length_km{0.0};
    double target_area_ha{0.0};
    double budget_cr{0.0};
    std::string purpose;
    int current_gate{1}; // 1 to 5
    std::string status_code;
    std::vector<GateRecord> gates;
    std::string sha256_hash;
    std::string submitted_date;
};

struct ScrutinyActionInput {
    std::string docket_id;
    int gate_to_advance{1}; // 1 to 5
    std::string officer_name;
    std::string remarks;
    bool approve{true};
};

struct ScrutinyActionResult {
    bool success{false};
    int error_code{0}; // 0 = SUCCESS, 1 = INVALID_GATE, 2 = PREREQUISITE_GATE_UNMET, 3 = REJECTED, 4 = UNKNOWN_ERROR
    std::string error_message;
    int new_current_gate{1};
    std::string new_status_code;
    std::string updated_docket_sha256;
    std::string audit_event_hash;
};

class ProposalEngine {
public:
    static ProposalRequisition create_proposal(
        const std::string& project_name,
        const std::string& requiring_body,
        const std::string& sponsoring_ministry,
        const std::string& highway_no,
        const std::string& state,
        const std::string& districts,
        double alignment_length_km,
        double target_area_ha,
        double budget_cr,
        const std::string& purpose,
        const std::string& submission_date
    );

    static ScrutinyActionResult advance_gate(
        ProposalRequisition& proposal,
        const ScrutinyActionInput& action,
        const std::string& current_timestamp
    );

    static std::string compute_docket_sha256(const ProposalRequisition& proposal);
};

} // namespace services
} // namespace dharti

#endif // DHARTI_SERVICES_PROPOSAL_ENGINE_HPP
