#include "dharti/services/proposal_engine.hpp"
#include "dharti/utils/sha256.hpp"
#include <sstream>
#include <iomanip>

namespace dharti {
namespace services {

static const char* GATE_NAMES[] = {
    "Requisition Scrutiny & Parivesh Eco-Check",
    "SIA Exemption & Sec 11/3A Preliminary Notice",
    "Joint Measurement Survey (JMS) & Concordance",
    "Section 19/3D Declaration & Section 23 Award",
    "Direct PFMS Compensation & Field Possession"
};

std::string ProposalEngine::compute_docket_sha256(const ProposalRequisition& proposal) {
    std::stringstream ss;
    ss << proposal.docket_id << "|"
       << proposal.project_name << "|"
       << proposal.requiring_body << "|"
       << proposal.sponsoring_ministry << "|"
       << proposal.highway_no << "|"
       << proposal.state << "|"
       << proposal.districts << "|"
       << std::fixed << std::setprecision(2) << proposal.alignment_length_km << "|"
       << std::fixed << std::setprecision(2) << proposal.target_area_ha << "|"
       << std::fixed << std::setprecision(2) << proposal.budget_cr << "|"
       << proposal.current_gate << "|"
       << proposal.status_code;

    for (const auto& g : proposal.gates) {
        ss << "|" << g.gate_index << ":" << static_cast<int>(g.status) << ":" << g.officer_name;
    }

    return utils::SHA256::hash_string(ss.str());
}

ProposalRequisition ProposalEngine::create_proposal(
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
) {
    ProposalRequisition prop;
    prop.project_name = project_name;
    prop.requiring_body = requiring_body;
    prop.sponsoring_ministry = sponsoring_ministry;
    prop.highway_no = highway_no;
    prop.state = state;
    prop.districts = districts;
    prop.alignment_length_km = alignment_length_km;
    prop.target_area_ha = target_area_ha;
    prop.budget_cr = budget_cr;
    prop.purpose = purpose;
    prop.current_gate = 1;
    prop.status_code = "GATE_1_PARIVESH_SCRUTINY";
    prop.submitted_date = submission_date;

    // Generate deterministic docket id
    std::string seed = project_name + requiring_body + highway_no;
    std::string h = utils::SHA256::hash_string(seed);
    prop.docket_id = "REQ-2026-" + highway_no.substr(0, 4) + "-" + h.substr(0, 4);

    // Initialize 5 gates
    for (int i = 1; i <= 5; ++i) {
        GateRecord rec;
        rec.gate_index = i;
        rec.gate_name = GATE_NAMES[i - 1];
        if (i == 1) {
            rec.status = GateStatus::IN_PROGRESS;
            rec.officer_name = "DoLR Scrutiny Cell";
            rec.timestamp = submission_date;
            rec.remarks = "Initial submission under statutory review";
        } else {
            rec.status = GateStatus::PENDING;
            rec.officer_name = "";
            rec.timestamp = "";
            rec.remarks = "";
        }
        prop.gates.push_back(rec);
    }

    prop.sha256_hash = compute_docket_sha256(prop);
    return prop;
}

ScrutinyActionResult ProposalEngine::advance_gate(
    ProposalRequisition& proposal,
    const ScrutinyActionInput& action,
    const std::string& current_timestamp
) {
    ScrutinyActionResult result;
    int gate = action.gate_to_advance;

    if (gate < 1 || gate > 5) {
        result.success = false;
        result.error_code = 1;
        result.error_message = "Invalid gate index. Statutory pipeline accepts Gates 1 through 5.";
        return result;
    }

    // Invariant check: All prior gates (1 to gate-1) must be APPROVED
    for (int i = 1; i < gate; ++i) {
        if (i <= static_cast<int>(proposal.gates.size())) {
            if (proposal.gates[i - 1].status != GateStatus::APPROVED) {
                result.success = false;
                result.error_code = 2;
                result.error_message = "Prerequisite Gate " + std::to_string(i) + " (" +
                    proposal.gates[i - 1].gate_name + ") must be APPROVED prior to advancing Gate " + std::to_string(gate) + ".";
                return result;
            }
        }
    }

    GateRecord& target = proposal.gates[gate - 1];
    std::string prev_docket_hash = proposal.sha256_hash;

    if (action.approve) {
        target.status = GateStatus::APPROVED;
        target.officer_name = action.officer_name.empty() ? "Statutory Competent Authority" : action.officer_name;
        target.timestamp = current_timestamp;
        target.remarks = action.remarks.empty() ? "Statutory clearance confirmed." : action.remarks;

        if (gate < 5) {
            proposal.current_gate = gate + 1;
            proposal.gates[gate].status = GateStatus::IN_PROGRESS;
            proposal.gates[gate].timestamp = current_timestamp;
            proposal.status_code = "GATE_" + std::to_string(gate + 1) + "_IN_PROGRESS";
        } else {
            proposal.current_gate = 5;
            proposal.status_code = "ALL_GATES_CLEARED_POSSESSION_GRANTED";
        }
        result.success = true;
        result.error_code = 0;
        result.error_message = "Gate " + std::to_string(gate) + " cleared successfully.";
    } else {
        target.status = GateStatus::REJECTED;
        target.officer_name = action.officer_name;
        target.timestamp = current_timestamp;
        target.remarks = action.remarks.empty() ? "Statutory deficiency flagged. Requisition rejected." : action.remarks;
        proposal.status_code = "GATE_" + std::to_string(gate) + "_REJECTED";

        result.success = false;
        result.error_code = 3;
        result.error_message = "Gate " + std::to_string(gate) + " was rejected by statutory reviewer.";
    }

    proposal.sha256_hash = compute_docket_sha256(proposal);

    // Cryptographic audit chaining
    std::string audit_payload = prev_docket_hash + "|" + proposal.docket_id + "|" +
                                std::to_string(gate) + "|" + target.officer_name + "|" +
                                current_timestamp + "|" + proposal.sha256_hash;
    result.audit_event_hash = utils::SHA256::hash_string(audit_payload);
    result.new_current_gate = proposal.current_gate;
    result.new_status_code = proposal.status_code;
    result.updated_docket_sha256 = proposal.sha256_hash;

    return result;
}

} // namespace services
} // namespace dharti
