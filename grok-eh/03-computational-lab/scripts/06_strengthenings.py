#!/usr/bin/env python3
"""Census of candidate intermediate strengthenings.

Each claim is classified from executed checks in this lab:
  FALSE     — explicit finite counterexample to the intermediate claim
  SURVIVES  — exhaustive / adversarial search found no counterexample
  OPEN      — finite tests inconclusive for the asymptotic gate

FALSE here never means a counterexample to General Erdős–Hajnal.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from lib.io import OUTPUTS, write_json


def load(name: str) -> dict:
    return json.loads((OUTPUTS / name).read_text())


def main() -> None:
    astra = load("02_astra_r40.json")
    dot2 = load("03_dot2_r67.json")
    dot1 = load("04_dot1_r82.json")
    dot3 = load("05_dot3_r150.json")
    orig = load("01_original_optimizer.json")

    claims = []

    # 1. Two unit edge receipts + rebuild ⇒ paid triple
    hist = astra["history_ceiling"][2]  # n=4
    claims.append(
        {
            "id": "S1",
            "claim": "Two unit incident native laws plus permission to rebuild imply a paid triple of comparable mass",
            "status": "FALSE",
            "evidence": {
                "history_ceiling_L": hist["history_mass_L"],
                "price_ratio": hist["price_ratio_40_11"],
                "triple_factor_matches_audit": hist["triple_factor_matches_audit"],
            },
            "scope": "Intermediate lifting step of Astra R40. Not an EH counterexample; audit hosts fail the full positive comparison.",
        }
    )

    # 2. Triple ceiling alone
    trip = astra["triple_ceiling"][2]
    claims.append(
        {
            "id": "S2",
            "claim": "Unit incident laws that fit native caps automatically fit the full triple cap",
            "status": "FALSE",
            "evidence": {"L": trip["L"], "n_uz": trip["n_uz"], "native_unit_laws_fit": trip["native_unit_laws_fit"]},
            "scope": "Astra R40 audit second example. Intermediate only.",
        }
    )

    # 3. Proper-face caps ⇒ full motif density
    geo = [g for g in astra and dot2["geometric_kr"] if not g.get("skipped")]
    injective = [g for g in geo if g.get("every_proper_r_minus_1_face_injective")]
    claims.append(
        {
            "id": "S3",
            "claim": "Polynomially paid proper faces of a weak motif law force polynomial full-motif density",
            "status": "FALSE" if injective else "OPEN",
            "evidence": injective[:3],
            "scope": "Dot-2 R67 §4 reduced fixed-H diagnostic. Hosts have large independent parts and fail the hard rank floor.",
        }
    )

    # 4. Triangle L^{-4}
    tri = dot2["triangle_panels"]
    tri_tested = [t for t in tri if t["triangle_bound_holds"] is not None]
    tri_fail = [t for t in tri_tested if t["triangle_bound_holds"] is False]
    claims.append(
        {
            "id": "S4",
            "claim": "R67 triangle flip: t+u ≥ 1/(24 L^4) on panels with paid proper pair faces",
            "status": "SURVIVES" if tri_tested and not tri_fail else ("FALSE" if tri_fail else "OPEN"),
            "evidence": {
                "panels_tested": len(tri_tested),
                "failures": len(tri_fail),
                "min_t_plus_u": min((t["t_plus_u"] for t in tri_tested), default=None),
            },
            "scope": "Finite check of a proved inequality; survival is consistency, not a new proof.",
        }
    )

    # 5. Automatic C4 flip
    c4x = dot2["exhaustive_c4_parts2"]
    claims.append(
        {
            "id": "S5",
            "claim": "A positive 4-cycle role law automatically yields a positive flipped 4-cycle law",
            "status": "FALSE" if c4x["full_positive_flip_zero"] > 0 else "SURVIVES",
            "evidence": {
                "checked": c4x["checked_cycle_edge_graphs"],
                "full_positive_flip_zero": c4x["full_positive_flip_zero"],
                "minimal_examples": c4x["minimal_flip_fail_examples"][:3],
            },
            "scope": "Intermediate cycle-flip strengthening. R67 leaves cycles ≥4 open. Not EH.",
        }
    )

    # 6. C5 automatic flip from complete blowup vs matching
    c5 = dot2["c5_panels"]
    c5_full_no_flip = [r for r in c5 if r["full_cycle_count"] > 0 and r["flipped_cycle_count"] == 0]
    claims.append(
        {
            "id": "S6",
            "claim": "A positive 5-cycle role law automatically yields a flipped 5-cycle",
            "status": "FALSE" if c5_full_no_flip else "SURVIVES",
            "evidence": {
                "panels_full_no_flip": [
                    {"kind": r["kind"], "n": r["n"], "full": r["full_cycle_count"], "flip": r["flipped_cycle_count"], "t": r["t_full"]}
                    for r in c5_full_no_flip[:6]
                ],
                "cold_c4_flip_zero": c4x.get("cold_t_le_1_4_and_flip_zero"),
                "cold_c4_flip_positive": c4x.get("cold_t_le_1_4_and_flip_positive"),
            },
            "scope": "Explicit C5 panels, plus cold C4 exhaustive counts. Intermediate only.",
        }
    )

    # 7. Named-bank direction
    rev = dot1["fixed_bank_direction_reversal"]
    claims.append(
        {
            "id": "S7",
            "claim": "A prescribed-direction splitter for a positive edge can always be taken in an arbitrary fixed named bank",
            "status": "FALSE" if rev["direction_reversed_on_named_bank"] or rev["named_plus_r_minus_s"] == [] else "SURVIVES",
            "evidence": rev,
            "scope": "Dot-1 R82/R83: splitter existence is not named-bank placement.",
        }
    )

    # 8. Splitter tautology
    sp = dot1["r83_splitter_census_n5"]
    claims.append(
        {
            "id": "S8",
            "claim": "Every positive edge in every finite graph has a prescribed-direction splitter",
            "status": "FALSE" if sp["without_splitter"] > 0 else "SURVIVES",
            "evidence": {"without_splitter": sp["without_splitter"], "examples": sp["examples_without"]},
            "scope": "R83 needs hard-owner native caps; the pure graph statement is false.",
        }
    )

    # 9. Domination preorder
    pre = dot1["domination_preorder"]
    claims.append(
        {
            "id": "S9",
            "claim": "R82 opposite-price trial w^-_s = max_{r≼s} w_r is feasible on T=V\\Z",
            "status": "SURVIVES" if pre["holds"] else "FALSE",
            "evidence": pre,
            "scope": "Finite census on n=4. Survival is consistency with the proved trial.",
        }
    )

    # 10. Width-credit dichotomy
    claims.append(
        {
            "id": "S10",
            "claim": "R150 width-credit dichotomy (150.1)–(150.2) on finite rational priors",
            "status": "SURVIVES" if dot3["width_credit_all_dichotomy_ok"] else "FALSE",
            "evidence": {"all_ok": dot3["width_credit_all_dichotomy_ok"], "n_priors": len(dot3["width_credit"])},
            "scope": "Finite check of a proved dichotomy.",
        }
    )

    # 11. Foreign tester is a prescribed-bank native return
    fixtures = {f["kind"]: f for f in dot3["fixtures"]}
    fw = fixtures["foreign_warm"]
    claims.append(
        {
            "id": "S11",
            "claim": "Exterior warmth on a repair context is the same as native warmth on the prescribed banks X,Y",
            "status": "FALSE" if (fw["exterior_warm"] and not fw["native_warm"]) else "OPEN",
            "evidence": fw,
            "scope": "Dot-3 R150 remaining foreign-warm branch. Not EH.",
        }
    )

    # 12. R150 transfers to R35
    transfers = dot3["transfer_to_original_R35"]
    any_hard = any(r.get("positive_full_score") or (isinstance(r.get("original_R35_score"), float) and r.get("original_R35_score", 0) > 0) for r in transfers)
    claims.append(
        {
            "id": "S12",
            "claim": "The R150 native-or-foreign alternative on the logcard owner transfers verbatim to the original R35 entropy optimizer",
            "status": "OPEN",
            "evidence": {
                "hosts": [
                    {
                        "name": r.get("name") or r.get("kind"),
                        "score": r.get("original_R35_score"),
                    }
                    for r in transfers
                ],
                "any_positive_full_score_on_tested_hosts": any_hard,
            },
            "scope": "Tested hosts are not hard R35 owners (scores ≤ 0). Transfer remains an unpaid implication.",
        }
    )

    # 13. Two-cofiber (pD)^{-C}
    cof = astra["two_cofiber_scaling"]
    orig_fail = [
        r
        for r in cof
        if not (
            r["flat_beats_target"]
            and r["conc_complete_beats_target"]
            and r["matching_original_beats_flat_target"]
            and r["matching_conc_beats_conc_target"]
        )
    ]
    unit_fail = [r for r in cof if not r["matching_unit_beats_flat_target"]]
    claims.append(
        {
            "id": "S13",
            "claim": "Native two-cofiber maxflow at the original stable prices is always at least (pD)^{-C} for a fixed C, uniformly in D",
            "status": "FALSE" if orig_fail else "SURVIVES",
            "evidence": {
                "original_price_failing_rows": orig_fail,
                "n_rows": len(cof),
                "sample_n6_C1": next(r for r in cof if r["n"] == 6 and r["C"] == 1),
            },
            "scope": (
                "Original K_{n,n} prices u=1/n. Survival on these panels is not a proof of "
                "the asymptotic two-cofiber gate. Not an EH counterexample."
            ),
        }
    )
    claims.append(
        {
            "id": "S13b",
            "claim": "The same (pD)^{-C} lower bound holds for native matching panels at unit prices w=1",
            "status": "FALSE" if unit_fail else "SURVIVES",
            "evidence": {
                "unit_price_failing_rows": [
                    {
                        "n": r["n"],
                        "C": r["C"],
                        "Gamma": r["Gamma_matching_unit_prices"],
                        "target": r["target_flat_(pD)^{-C}"],
                    }
                    for r in unit_fail
                ]
            },
            "scope": (
                "Unit prices are feasible but are not the original log-optimal prices. "
                "This tests a simplified price model and is recorded separately from S13."
            ),
        }
    )
    claims.append(
        {
            "id": "S17",
            "claim": "The displayed R150 temperature S=1/100 satisfies every written temperature line in R150 §2",
            "status": "FALSE" if not dot3["r150_constants"]["S_displayed_satisfies_all_written_temperature_lines"] else "SURVIVES",
            "evidence": dot3["r150_constants"],
            "scope": "Constant-arithmetic audit of R150 §2 under natural logarithms. Not an EH obstruction.",
        }
    )

    # 14. Simultaneous matching array with small shore homogeneous numbers
    arrays = astra["matching_arrays"]
    claims.append(
        {
            "id": "S14",
            "claim": "The explicit P3 matching array already realizes the R40 forced pattern with shore homogeneous numbers ≤ 2p^2+2",
            "status": "FALSE",
            "evidence": arrays,
            "scope": "Independent shores have α=n. The R40 array is forced only together with small shore hom numbers on a hard owner.",
        }
    )

    # 15. Packing LP feasibility
    packs = astra["packing_lp_40_2"]
    claims.append(
        {
            "id": "S15",
            "claim": "Exact packing LP (40.2) is feasible and returns a finite L on the tested boards",
            "status": "SURVIVES" if all(p.get("primal_feasible") for p in packs if p.get("legal_triples", 0) > 0) else "FALSE",
            "evidence": packs,
            "scope": "Algebra of the R40 test LP.",
        }
    )

    # 16. Original objective positive on small graphs
    c5_scan = orig["c5_parameter_scan"]
    c5_positive_large_params = [r for r in c5_scan if r["score"] > 0]
    claims.append(
        {
            "id": "S16",
            "claim": "A positive original full-graph score on a finite graph certifies a hard R35 owner",
            "status": "FALSE",
            "evidence": {
                "n5_positive_full_score_at_s_xi_0_05": orig["census_n5"]["positive_full_score"],
                "n5_max": orig["census_n5"]["max_score"]["score"],
                "named_C5_score_at_0_05": next(x["score"] for x in orig["named"] if x["name"] == "C5"),
                "C5_positive_when_s_xi_not_small": c5_positive_large_params,
                "C5_proper_conditional_max": next(x["proper_conditional"]["max_conditional_score"] for x in orig["named"] if x["name"] == "C5"),
            },
            "scope": (
                "At the small parameters s=ξ=0.05 every labelled n≤5 graph has negative full score. "
                "C5 becomes positive when s,ξ are order-one, while p=5/2 stays tiny. Hard owners "
                "need p→∞, s,ξ→0, and proper-support comparisons for all priors and prices."
            ),
        }
    )

    summary = {
        "FALSE": [c["id"] for c in claims if c["status"] == "FALSE"],
        "SURVIVES": [c["id"] for c in claims if c["status"] == "SURVIVES"],
        "OPEN": [c["id"] for c in claims if c["status"] == "OPEN"],
    }
    payload = {
        "claims": claims,
        "summary": summary,
        "general_EH": "OPEN",
        "strict_overlap": "OPEN",
        "discipline": (
            "No claim in this census is a counterexample to General Erdős–Hajnal. "
            "FALSE means the stated intermediate strengthening has an explicit finite witness."
        ),
    }
    path = write_json("06_strengthenings.json", payload)
    print("wrote", path)
    print(summary)


if __name__ == "__main__":
    main()
