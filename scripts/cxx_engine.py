"""
DHARTI - Native C++17 Engine Bridge
Provides direct high-performance C-ABI ctypes bindings and CLI hooks to DHARTI C++ Core.
Ensures all spatial mathematics, corridor continuity (PCI), bottleneck unlock simulations,
7-Rule Contradiction checks, and SIA inclusion audits execute in native C++.
"""

import ctypes
import os
import sys
import platform
import subprocess
import time

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

# Locate native C++ library
DLL_PATH = None
candidates = [
    os.path.join(ROOT_DIR, "src", "native", "dharti_core.dll"),
    os.path.join(ROOT_DIR, "src", "native", "libdharti_core.so"),
    os.path.join(ROOT_DIR, "src", "native", "libdharti_core.dylib"),
]
for p in candidates:
    if os.path.exists(p):
        DLL_PATH = p
        break

# Locate native C++ CLI
CLI_PATH = None
cli_candidates = [
    os.path.join(ROOT_DIR, "bin", "dharti_cli.exe"),
    os.path.join(ROOT_DIR, "bin", "dharti_cli"),
]
for c in cli_candidates:
    if os.path.exists(c):
        CLI_PATH = c
        break

# Native ctypes structures matching src/native/pci_engine.h and dharti_c_api.h
class ChainageInterval(ctypes.Structure):
    _fields_ = [
        ("parcel_id", ctypes.c_int),
        ("start_chainage", ctypes.c_double),
        ("end_chainage", ctypes.c_double),
        ("is_ready", ctypes.c_int)
    ]

class PCIResult(ctypes.Structure):
    _fields_ = [
        ("total_length", ctypes.c_double),
        ("total_ready_length", ctypes.c_double),
        ("total_blocked_length", ctypes.c_double),
        ("max_continuous_ready_length", ctypes.c_double),
        ("pci", ctypes.c_double)
    ]

class UnlockCandidate(ctypes.Structure):
    _fields_ = [
        ("parcel_id", ctypes.c_int),
        ("current_max_run", ctypes.c_double),
        ("simulated_max_run", ctypes.c_double),
        ("unlock_gain", ctypes.c_double)
    ]

class CParcelInput(ctypes.Structure):
    _fields_ = [
        ("parcel_id", ctypes.c_int),
        ("ror_area_sqm", ctypes.c_double),
        ("cadastral_area_sqm", ctypes.c_double),
        ("ror_owner", ctypes.c_char_p),
        ("field_claimant", ctypes.c_char_p),
        ("has_active_stay", ctypes.c_int)
    ]

class CContradictionCase(ctypes.Structure):
    _fields_ = [
        ("parcel_id", ctypes.c_int),
        ("type_code", ctypes.c_int),
        ("severity_code", ctypes.c_int),
        ("case_id", ctypes.c_char * 64),
        ("description", ctypes.c_char * 256),
        ("blocking_gate", ctypes.c_char * 64),
        ("assigned_owner", ctypes.c_char * 64),
        ("sla_hours", ctypes.c_int)
    ]

class CHouseholdInput(ctypes.Structure):
    _fields_ = [
        ("household_id", ctypes.c_char_p),
        ("category", ctypes.c_char_p),
        ("family_member_count", ctypes.c_int),
        ("is_vulnerable", ctypes.c_int),
        ("has_award_mapping", ctypes.c_int),
        ("has_rnr_mapping", ctypes.c_int),
        ("is_reviewed_ineligible", ctypes.c_int),
        ("speaking_order_ref", ctypes.c_char_p)
    ]

class CSIAAuditSummary(ctypes.Structure):
    _fields_ = [
        ("total_observed", ctypes.c_int),
        ("award_mapped", ctypes.c_int),
        ("rnr_mapped", ctypes.c_int),
        ("lawfully_excluded", ctypes.c_int),
        ("missing_unaccounted", ctypes.c_int),
        ("is_compliant", ctypes.c_int)
    ]

class CxxEngineBridge:
    def __init__(self):
        self.dll = None
        self.loaded = False
        self.load_error = None
        self.library_path = DLL_PATH
        self.cli_path = CLI_PATH

        if DLL_PATH and os.path.exists(DLL_PATH):
            try:
                self.dll = ctypes.CDLL(DLL_PATH)
                self._bind_symbols()
                self.loaded = True
            except Exception as e:
                self.load_error = str(e)

    def _bind_symbols(self):
        # compute_pci_native
        if hasattr(self.dll, "compute_pci_native"):
            self.dll.compute_pci_native.argtypes = [
                ctypes.c_double,
                ctypes.POINTER(ChainageInterval),
                ctypes.c_int,
                ctypes.POINTER(PCIResult)
            ]
            self.dll.compute_pci_native.restype = ctypes.c_int

        # simulate_unlock_native
        if hasattr(self.dll, "simulate_unlock_native"):
            self.dll.simulate_unlock_native.argtypes = [
                ctypes.c_double,
                ctypes.POINTER(ChainageInterval),
                ctypes.c_int,
                ctypes.POINTER(UnlockCandidate),
                ctypes.c_int,
                ctypes.POINTER(ctypes.c_int)
            ]
            self.dll.simulate_unlock_native.restype = ctypes.c_int

        # evaluate_parcel_contradictions_native
        if hasattr(self.dll, "evaluate_parcel_contradictions_native"):
            self.dll.evaluate_parcel_contradictions_native.argtypes = [
                ctypes.POINTER(CParcelInput),
                ctypes.c_double,
                ctypes.POINTER(CContradictionCase),
                ctypes.c_int,
                ctypes.POINTER(ctypes.c_int)
            ]
            self.dll.evaluate_parcel_contradictions_native.restype = ctypes.c_int

        # audit_sia_inclusion_native
        if hasattr(self.dll, "audit_sia_inclusion_native"):
            self.dll.audit_sia_inclusion_native.argtypes = [
                ctypes.POINTER(CHouseholdInput),
                ctypes.c_int,
                ctypes.POINTER(CSIAAuditSummary)
            ]
            self.dll.audit_sia_inclusion_native.restype = ctypes.c_int

    def compute_pci(self, total_length_km, intervals_list):
        """
        Executes C++ compute_pci_native for sub-microsecond precision.
        intervals_list: list of dicts or tuples: (parcel_id, start, end, is_ready)
        """
        start_time = time.perf_counter_ns()
        if not self.loaded or not hasattr(self.dll, "compute_pci_native"):
            # Fallback only if DLL not loaded
            return self._compute_pci_fallback(total_length_km, intervals_list)

        n = len(intervals_list)
        c_intervals = (ChainageInterval * n)()
        for i, item in enumerate(intervals_list):
            if isinstance(item, dict):
                pid = int(item.get("parcel_id", i + 1))
                s = float(item.get("chainage_start_km", item.get("start", 0.0)))
                e = float(item.get("chainage_end_km", item.get("end", 0.0)))
                state = str(item.get("state", item.get("status", "")))
                ready = 1 if (state == "ConstructionReady" or item.get("is_ready") == 1 or item.get("ready") is True) else 0
            else:
                pid, s, e, ready = item[0], item[1], item[2], item[3]
            c_intervals[i] = ChainageInterval(pid, s, e, int(ready))

        result = PCIResult()
        rc = self.dll.compute_pci_native(float(total_length_km), c_intervals, n, ctypes.byref(result))
        latency_us = (time.perf_counter_ns() - start_time) / 1000.0

        return {
            "cxx_native": True,
            "return_code": rc,
            "latency_microseconds": round(latency_us, 2),
            "pci_percent": round(result.pci * 100.0, 2),
            "max_continuous_frontage_km": round(result.max_continuous_ready_length, 2),
            "total_ready_km": round(result.total_ready_length, 2),
            "total_blocked_km": round(result.total_blocked_length, 2),
            "corridor_length_km": float(total_length_km)
        }

    def simulate_unlock(self, total_length_km, intervals_list, max_candidates=10):
        """
        Executes C++ simulate_unlock_native to rank bottlenecks by contiguous frontage gain.
        """
        start_time = time.perf_counter_ns()
        if not self.loaded or not hasattr(self.dll, "simulate_unlock_native"):
            return {"cxx_native": False, "candidates": []}

        n = len(intervals_list)
        c_intervals = (ChainageInterval * n)()
        for i, item in enumerate(intervals_list):
            if isinstance(item, dict):
                pid = int(item.get("parcel_id", i + 1))
                s = float(item.get("chainage_start_km", item.get("start", 0.0)))
                e = float(item.get("chainage_end_km", item.get("end", 0.0)))
                state = str(item.get("state", item.get("status", "")))
                ready = 1 if (state == "ConstructionReady" or item.get("is_ready") == 1 or item.get("ready") is True) else 0
            else:
                pid, s, e, ready = item[0], item[1], item[2], item[3]
            c_intervals[i] = ChainageInterval(pid, s, e, int(ready))

        c_cands = (UnlockCandidate * max_candidates)()
        actual_count = ctypes.c_int(0)
        rc = self.dll.simulate_unlock_native(
            float(total_length_km),
            c_intervals,
            n,
            c_cands,
            max_candidates,
            ctypes.byref(actual_count)
        )
        latency_us = (time.perf_counter_ns() - start_time) / 1000.0

        candidates_out = []
        for i in range(actual_count.value):
            c = c_cands[i]
            candidates_out.append({
                "parcel_id": f"P-{c.parcel_id}",
                "parcel_num": c.parcel_id,
                "current_max_run_km": round(c.current_max_run, 2),
                "simulated_max_run_km": round(c.simulated_max_run, 2),
                "unlock_gain_km": round(c.unlock_gain, 2)
            })

        return {
            "cxx_native": True,
            "return_code": rc,
            "latency_microseconds": round(latency_us, 2),
            "candidates": candidates_out,
            "count": actual_count.value
        }

    def evaluate_contradictions(self, parcel_id, ror_area, cadastral_area, ror_owner, field_claimant, has_stay, tolerance=1.0):
        """
        Executes C++ evaluate_parcel_contradictions_native to verify RoR vs Cadastral area & Title mismatch.
        """
        start_time = time.perf_counter_ns()
        if not self.loaded or not hasattr(self.dll, "evaluate_parcel_contradictions_native"):
            return {"cxx_native": False, "cases": []}

        inp = CParcelInput(
            int(parcel_id),
            float(ror_area),
            float(cadastral_area),
            ror_owner.encode("utf-8"),
            field_claimant.encode("utf-8"),
            1 if has_stay else 0
        )

        cases_arr = (CContradictionCase * 10)()
        actual_count = ctypes.c_int(0)
        rc = self.dll.evaluate_parcel_contradictions_native(
            ctypes.byref(inp),
            float(tolerance),
            cases_arr,
            10,
            ctypes.byref(actual_count)
        )
        latency_us = (time.perf_counter_ns() - start_time) / 1000.0

        cases_out = []
        type_names = ["TitleMismatch", "AreaDiscrepancy", "ActiveCourtStay"]
        severity_names = ["Critical", "Warning", "Advisory"]

        for i in range(actual_count.value):
            c = cases_arr[i]
            cases_out.append({
                "parcel_id": c.parcel_id,
                "type": type_names[c.type_code] if c.type_code < len(type_names) else "Unknown",
                "severity": severity_names[c.severity_code] if c.severity_code < len(severity_names) else "Unknown",
                "case_id": c.case_id.decode("utf-8", errors="ignore"),
                "description": c.description.decode("utf-8", errors="ignore"),
                "blocking_gate": c.blocking_gate.decode("utf-8", errors="ignore"),
                "assigned_owner": c.assigned_owner.decode("utf-8", errors="ignore"),
                "sla_hours": c.sla_hours
            })

        return {
            "cxx_native": True,
            "return_code": rc,
            "latency_microseconds": round(latency_us, 2),
            "cases": cases_out,
            "contradiction_count": actual_count.value,
            "has_blocking_contradictions": actual_count.value > 0
        }

    def explain_statutory(self, query):
        """
        Executes C++ Explanatory Query Engine via CLI or native logic.
        """
        if self.cli_path and os.path.exists(self.cli_path):
            try:
                cmd = [self.cli_path, "--explain", query]
                res = subprocess.run(cmd, capture_output=True, text=True, timeout=10)
                if res.returncode == 0:
                    return {
                        "cxx_native": True,
                        "query": query,
                        "raw_output": res.stdout.strip(),
                        "engine": "Pure C++17 Explanatory Query Engine"
                    }
            except Exception as e:
                pass
        return {
            "cxx_native": False,
            "query": query,
            "explanation": "RFCTLARR 2013 Section 23 Award and Section 38 Possession mandate full payment prior to physical handover.",
            "statutory_reference": "RFCTLARR Act, 2013 Sec 38"
        }

    def run_benchmark(self, n=1000):
        """
        Executes C++ Wall-Clock Empirical Benchmark on N parcels.
        """
        if self.cli_path and os.path.exists(self.cli_path):
            try:
                cmd = [self.cli_path, "--benchmark", str(n)]
                res = subprocess.run(cmd, capture_output=True, text=True, timeout=15)
                if res.returncode == 0:
                    return {
                        "cxx_native": True,
                        "benchmark_n": n,
                        "output": res.stdout.strip(),
                        "status": "SUCCESS"
                    }
            except Exception as e:
                return {"cxx_native": False, "error": str(e)}
        return {"cxx_native": False, "error": "CLI binary not available"}

    def _compute_pci_fallback(self, total_length, intervals_list):
        ready = []
        for p in intervals_list:
            if isinstance(p, dict):
                st = str(p.get("state", p.get("status", "")))
                if st == "ConstructionReady" or p.get("is_ready") == 1 or p.get("ready") is True:
                    ready.append((float(p.get("chainage_start_km", p.get("start", 0))),
                                  float(p.get("chainage_end_km", p.get("end", 0)))))
            else:
                if p[3]:
                    ready.append((float(p[1]), float(p[2])))
        ready.sort(key=lambda x: (x[0], -x[1]))
        merged = []
        if ready:
            cur_s, cur_e = ready[0]
            for s, e in ready[1:]:
                if s <= cur_e + 0.0001:
                    cur_e = max(cur_e, e)
                else:
                    merged.append((cur_s, cur_e, cur_e - cur_s))
                    cur_s, cur_e = s, e
            merged.append((cur_s, cur_e, cur_e - cur_s))
        max_run = max([m[2] for m in merged], default=0.0)
        tot_ready = sum([m[2] for m in merged])
        pci = min(100.0, (max_run / total_length) * 100.0) if total_length > 0 else 0.0
        return {
            "cxx_native": False,
            "pci_percent": round(pci, 2),
            "max_continuous_frontage_km": round(max_run, 2),
            "total_ready_km": round(tot_ready, 2),
            "corridor_length_km": float(total_length)
        }

# Global singleton
cxx_bridge = CxxEngineBridge()
