#!/usr/bin/env python3
"""Dot-3 R150 computational lab.

Targets:
  * width-credit dichotomy (150.1)–(150.2) on exact rational priors
  * native two-bank maxflow vs paid exterior tester
  * BOTH-cold exterior fixtures vs foreign-warm fixtures
  * transfer of the logcard native-or-foreign alternative to the original
    R35 entropy optimizer (must be tested, not assumed)

The original global optimizer is the R35 score, not a Gibbs surrogate.
"""
from __future__ import annotations

import math
import sys
from fractions import Fraction
from itertools import combinations
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from lib.exact import frac_str
from lib.exact_lp import native_maxflow
from lib.graphs import Graph, cycle_graph, complete_bipartite, independence_number, clique_number
from lib.io import write_json
from lib.optimizer import optimize_original, radius_y, uniform_prior, max_proper_support_score


BETA = Fraction(1, 8)


def width_credit_check(pi: list[Fraction], mu: list[Fraction]) -> dict:
    """Exact (150.1)–(150.2) on one shore."""
    n = len(pi)
    assert sum(pi, Fraction(0)) == 1 and sum(mu, Fraction(0)) == 1
    width_step = None
    # enumerate proper nonempty subsets
    for r in range(1, n):
        for comb in combinations(range(n), r):
            piC = sum((pi[i] for i in comb), Fraction(0))
            muC = sum((mu[i] for i in comb), Fraction(0))
            if muC == 0:
                continue
            # pi(C) >= mu(C)^beta. beta=1/8, compare pi^8 >= mu  (since both in (0,1],
            # x >= y^{1/8} iff x^8 >= y for x,y>=0)
            if piC ** 8 >= muC:
                width_step = {
                    "C": list(comb),
                    "piC": frac_str(piC),
                    "muC": frac_str(muC),
                }
                break
        if width_step:
            break
    # likelihood tail
    Q = [pi[i] / mu[i] if mu[i] else None for i in range(n)]
    # KL in float for reporting; tail in exact for rational T
    kl = 0.0
    for i in range(n):
        if pi[i] > 0:
            kl += float(pi[i]) * math.log(float(pi[i] / mu[i]))
    tails = []
    for T in [Fraction(2), Fraction(3), Fraction(4), Fraction(8)]:
        mass = sum((pi[i] for i in range(n) if Q[i] is not None and Q[i] > T), Fraction(0))
        # T^{-1/7}: compare mass^7 <= 1/T ?  mass <= T^{-1/7} iff mass^7 <= 1/T
        holds = mass ** 7 <= Fraction(1, 1) / T
        tails.append({"T": frac_str(T), "pi_tail": frac_str(mass), "tail_bound_holds": holds})
    return {
        "width_step": width_step,
        "no_width_step": width_step is None,
        "KL_nats": kl,
        "KL_le_7": kl <= 7 + 1e-12,
        "tails": tails,
        "dichotomy_ok": (width_step is not None) or (kl <= 7 + 1e-9 and all(t["tail_bound_holds"] for t in tails)),
    }


def prior_family() -> list[dict]:
    rows = []
    # uniform
    for n in (3, 4, 5, 6):
        mu = [Fraction(1, n)] * n
        pi = [Fraction(1, n)] * n
        rec = width_credit_check(pi, mu)
        rec["name"] = f"uniform_n{n}"
        rows.append(rec)
    # concentrated
    for n in (4, 6, 8):
        mu = [Fraction(1, n)] * n
        pi = [Fraction(0)] * n
        pi[0] = Fraction(1)
        rec = width_credit_check(pi, mu)
        rec["name"] = f"dirac_n{n}"
        rows.append(rec)
    # mild tilt
    mu = [Fraction(1, 5)] * 5
    pi = [Fraction(1, 15), Fraction(2, 15), Fraction(3, 15), Fraction(4, 15), Fraction(5, 15)]
    rec = width_credit_check(pi, mu)
    rec["name"] = "mild_tilt_n5"
    rows.append(rec)
    # heavy atom
    mu = [Fraction(1, 6)] * 6
    pi = [Fraction(1, 2), Fraction(1, 10), Fraction(1, 10), Fraction(1, 10), Fraction(1, 10), Fraction(1, 10)]
    rec = width_credit_check(pi, mu)
    rec["name"] = "heavy_atom_n6"
    rows.append(rec)
    return rows


def two_bank_native_vs_exterior(kind: str) -> dict:
    """Explicit X,Y banks plus exterior K.

    kind = both_cold: X-Y complete? wait cold means native flow small.
    For native cold we make X-Y a matching or empty in the required sign.
    Required sign = edge.
    """
    # X = 0,1,2; Y = 3,4,5; exterior K = 6,7,8
    nX = nY = nK = 3
    g = Graph(9)
    if kind == "both_cold":
        # No required-sign edges on X-Y, X-K, or Y-K.
        pass
    elif kind == "foreign_warm":
        # Native X-Y cold (no cross edges); X complete to exterior K.
        for i in range(3):
            for k in range(3):
                g.add_edge(i, 6 + k)
    elif kind == "native_warm":
        for i in range(3):
            for j in range(3):
                g.add_edge(i, 3 + j)
    else:
        raise ValueError(kind)

    piX = [Fraction(1, 3)] * 3
    piY = [Fraction(1, 3)] * 3
    # Original stable prices on the host, required sign = edge.
    from lib.optimizer import log_optimal_prices
    mu_host = uniform_prior(9)
    u_host = log_optimal_prices(g, mu_host, clique=False)
    wX = [Fraction(u_host[i]).limit_denominator(1000) for i in range(3)]
    wY = [Fraction(u_host[3 + i]).limit_denominator(1000) for i in range(3)]
    wK = [Fraction(u_host[6 + i]).limit_denominator(1000) for i in range(3)]
    allowed_xy = [[g.has_edge(i, 3 + j) for j in range(3)] for i in range(3)]
    caps_xy = [
        [piX[i] * piY[j] / max(wX[i], wY[j]) if allowed_xy[i][j] else Fraction(0) for j in range(3)]
        for i in range(3)
    ]
    gamma_xy, _ = native_maxflow(piX, piY, allowed_xy, caps_xy)

    allowed_xk = [[g.has_edge(i, 6 + k) for k in range(3)] for i in range(3)]
    caps_xk = [
        [piX[i] * wK[k] / max(wX[i], wK[k]) if allowed_xk[i][k] else Fraction(0) for k in range(3)]
        for i in range(3)
    ]
    # columns for exterior test are w_v, sum w_K may exceed 1; R150 uses columns w_v on K
    # with sum_{v in K} w_v possibly ≤ 1 if K is a compatible packet. Use columns w.
    gamma_xk, _ = native_maxflow(piX, wK, allowed_xk, caps_xk)

    allowed_yk = [[g.has_edge(3 + j, 6 + k) for k in range(3)] for j in range(3)]
    caps_yk = [
        [piY[j] * wK[k] / max(wY[j], wK[k]) if allowed_yk[j][k] else Fraction(0) for k in range(3)]
        for j in range(3)
    ]
    gamma_yk, _ = native_maxflow(piY, wK, allowed_yk, caps_yk)

    mu = uniform_prior(9)
    opt = optimize_original(g, mu, 0.05, 0.05)
    y = radius_y(g, mu)
    return {
        "kind": kind,
        "Gamma_XY_native": frac_str(gamma_xy),
        "Gamma_X_exterior": frac_str(gamma_xk),
        "Gamma_Y_exterior": frac_str(gamma_yk),
        "native_warm": gamma_xy >= Fraction(1, 8),
        "exterior_warm": (gamma_xk >= Fraction(1, 8)) or (gamma_yk >= Fraction(1, 8)),
        "both_cold": gamma_xy < Fraction(1, 8) and gamma_xk < Fraction(1, 8) and gamma_yk < Fraction(1, 8),
        "original_R35_score": opt["score"],
        "y": str(y),
        "p": float(1 / y),
        "alpha": independence_number(g),
        "omega": clique_number(g),
        "proper_conditional_max": (
            max_proper_support_score(g, mu, 0.05, 0.05, max_n_enum=9)["max_conditional_score"]
            if g.n <= 9
            else None
        ),
        "hard_R35_owner": False,
    }


def transfer_logcard_to_r35() -> list[dict]:
    """Same host graphs scored by the ORIGINAL R35 objective.

    R150 is proved on the logcard / power-Gibbs owner. Transfer is an open gate.
    """
    hosts = {
        "C5": cycle_graph(5),
        "C6": cycle_graph(6),
        "K33": complete_bipartite(3, 3),
        "both_cold_host": None,
        "foreign_warm_host": None,
    }
    # rebuild the 9-vertex hosts
    def host(kind):
        rec = two_bank_native_vs_exterior(kind)
        return rec

    rows = []
    for name, g in hosts.items():
        if g is None:
            kind = "both_cold" if "cold" in name else "foreign_warm"
            rec = host(kind)
            rec["name"] = name
            rows.append(rec)
            continue
        mu = uniform_prior(g.n)
        opt = optimize_original(g, mu, 0.05, 0.05)
        y = radius_y(g, mu)
        rows.append(
            {
                "name": name,
                "n": g.n,
                "original_R35_score": opt["score"],
                "y": str(y),
                "p": float(1 / y),
                "positive_full_score": opt["score"] > 0,
                "proper": max_proper_support_score(g, mu, 0.05, 0.05) if g.n <= 8 else None,
            }
        )
    return rows


def gN_arithmetic() -> dict:
    """Evaluate the explicit R150 temperature inequalities and g_N samples.

    R150 displays S ≤ 1/100 together with two further inequalities. The lab
    checks those three lines as written, using natural logarithms.
    """
    def ineqs(S: float) -> dict:
        return {
            "S_le_1_100": S <= 0.01 + 1e-15,
            "temp_ineq_log": S * math.log(3 * 16 ** 7) <= math.log(4 / 3),
            "temp_ineq_128": S * (14 + 2 * math.log(2 ** 100) + 2 * math.log(5)) <= 1 / 128,
        }

    S_display = 0.01
    # Largest S satisfying the 1/128 line
    denom = 14 + 2 * math.log(2 ** 100) + 2 * math.log(5)
    S_max_128 = (1 / 128) / denom
    S_ok = min(0.01, S_max_128, math.log(4 / 3) / math.log(3 * 16 ** 7))
    rows = []
    for b in [0.5, 1 / 16, 2 ** -20, 2 ** -100]:
        gN = (2 ** -178) * b ** (37 * S_ok)
        rows.append({"b": b, "S": S_ok, "g_N_float": gN})
    return {
        "S_displayed_1_100": ineqs(S_display),
        "S_displayed_satisfies_all_written_temperature_lines": all(ineqs(S_display).values()),
        "S_max_from_1_128_line": S_max_128,
        "S_used_for_gN": S_ok,
        "S_used_ineqs": ineqs(S_ok),
        "gN_samples": rows,
        "note": (
            "If the displayed S=1/100 fails a written temperature line, that is an "
            "audit of the constant arithmetic in R150 §2, not an EH obstruction."
        ),
    }


def main() -> None:
    priors = prior_family()
    payload = {
        "width_credit": priors,
        "width_credit_all_dichotomy_ok": all(r["dichotomy_ok"] for r in priors),
        "fixtures": [two_bank_native_vs_exterior(k) for k in ("both_cold", "foreign_warm", "native_warm")],
        "transfer_to_original_R35": transfer_logcard_to_r35(),
        "r150_constants": gN_arithmetic(),
        "discipline": (
            "R150 proves native-or-paid-exterior on the logcard owner. A foreign-warm "
            "fixture is the remaining localization obstacle, not an EH counterexample. "
            "Original R35 scores on the same hosts test whether the alternative can be "
            "quoted on the entropy optimizer; a negative score means the host is not a "
            "hard R35 owner."
        ),
    }
    path = write_json("05_dot3_r150.json", payload)
    print("wrote", path)
    print("dichotomy", payload["width_credit_all_dichotomy_ok"])
    for f in payload["fixtures"]:
        print(f["kind"], "native", f["Gamma_XY_native"], "ext", f["Gamma_X_exterior"], f["Gamma_Y_exterior"], "score", f["original_R35_score"])


if __name__ == "__main__":
    main()
