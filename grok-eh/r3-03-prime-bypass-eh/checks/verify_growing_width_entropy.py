#!/usr/bin/env python3
"""Exact entropy-budget checks for slowly growing modular width.

Hard-limit surrogates keep s/xi -> 0:
    s = 1/kap^2,  xi = 1/kap,  log p = kap^3.
Width k = 2^kap then has delta = 1/kap and r = 2 kap, so r s = 2/kap -> 0.
"""
from __future__ import annotations

from exact_graphs import F, r67_r_min_for_power_of_two_width


def hard_limit_surrogate(kap: int) -> tuple[Fraction, Fraction, Fraction]:
    s = F(1, kap * kap)
    xi = F(1, kap)
    logp = F(kap ** 3)
    assert s / xi == F(1, kap)
    assert s / xi < 1
    return s, xi, logp


def leaf_budget(r: int, s: Fraction, xi: Fraction, logp: Fraction, repair: Fraction = F(0)) -> Fraction:
    rs = r * s
    if rs >= 1:
        raise ValueError("R67 requires r s < 1")
    log_inv_K = xi + xi * logp
    return r * (log_inv_K + repair) / (1 - rs)


def entropy_floor(s: Fraction, logp: Fraction) -> Fraction:
    return ((1 - s) / s) * logp


def check_fixed_width_recovers_round2_exclusion() -> None:
    """Fixed r=8, correct hard-limit surrogate s/xi -> 0."""
    r = 8
    for kap in range(9, 20):
        s, xi, logp = hard_limit_surrogate(kap)
        assert r * s < 1
        H = entropy_floor(s, logp)
        budget = leaf_budget(r, s, xi, logp)
        assert H > budget, (kap, H, budget)


def check_slowly_growing_width_entropy_contradiction() -> None:
    """k = 2^kap, r = 2 kap, s = 1/kap^2, rs = 2/kap < 1 for kap >= 3."""
    for kap in range(6, 18):
        s, xi, logp = hard_limit_surrogate(kap)
        r = r67_r_min_for_power_of_two_width(kap)
        assert r == 2 * kap
        rs = r * s
        assert rs == F(2, kap)
        assert rs < 1
        # Overlap form needs 2 r s < 1, i.e. kap > 4.
        assert 2 * rs < 1
        H = entropy_floor(s, logp)
        budget = leaf_budget(r, s, xi, logp)
        assert H > budget, (kap, H, budget)
        # Atom-mass form: budget < log(1/M) with log(1/M) >= H.
        assert budget < H


def check_polynomial_in_p_width_can_break_rs() -> None:
    """If s log k stays bounded below away from 0, r s need not drop below 1.

    Surrogate: s = 1/kap, k = 2^kap, r = 2 kap, rs = 2. R67 does not apply.
    This is a limitation of the entropy machine, not a hard-optimizer model.
    """
    for kap in range(4, 12):
        s = F(1, kap)
        r = r67_r_min_for_power_of_two_width(kap)
        assert r * s == 2
        assert r * s >= 1


def check_borderline_width_exp_1_over_s() -> None:
    """k = 2^{kap^2} with s = 1/kap^2 gives log2(k) = 1/s and r s = 2."""
    for kap in range(4, 10):
        s = F(1, kap * kap)
        m = kap * kap  # log2(k)
        r = r67_r_min_for_power_of_two_width(m)
        assert r == 2 * m
        assert r * s == 2
        assert not (r * s < 1)


def check_repair_bill_o_log_p_survives_growing_r() -> None:
    """When r s <= 1/2, a repair surrogate B <= log p still leaves H > budget
    on the hard-limit surrogate, because H / (r log p) ~ kap/2 -> infinity
    while the extra repair term is the same order as the K-term.
    """
    for kap in range(8, 16):
        s, xi, logp = hard_limit_surrogate(kap)
        r = 2 * kap
        assert r * s == F(2, kap)
        assert r * s <= F(1, 2)
        B = logp  # surrogate of a bill of size log p
        H = entropy_floor(s, logp)
        budget = leaf_budget(r, s, xi, logp, repair=B)
        assert H > budget, (kap, H, budget)


def check_repair_bill_of_order_log_inv_M_is_too_large_when_r_grows() -> None:
    """Round-2 asked for bill o(log 1/M). When r ~ 1/s, a bill of size
    log(1/M) ~ (log p)/s produces r B ~ (log p)/s^2, which dominates H.
    The admissible bill is o(log p), not merely o(log 1/M).
    """
    kap = 10
    s, xi, logp = hard_limit_surrogate(kap)
    r = 2 * kap
    H = entropy_floor(s, logp)
    log_inv_M = H
    budget = leaf_budget(r, s, xi, logp, repair=log_inv_M)
    assert budget > H


def check_constant_repair_bill_still_excluded() -> None:
    for kap in range(8, 16):
        s, xi, logp = hard_limit_surrogate(kap)
        r = 2 * kap
        H = entropy_floor(s, logp)
        budget = leaf_budget(r, s, xi, logp, repair=F(4))
        assert H > budget


def check_near_module_lambda_from_mismatch() -> None:
    for theta in (F(0), F(1, 2), F(1), F(3, 2)):
        lam = 1 - theta / 2
        assert lam > 0
        # Surrogate bill 1/lam grows as theta -> 2, but stays finite for theta<=3/2.
        bill = F(1) / lam
        assert bill >= 1
        if theta == F(3, 2):
            assert lam == F(1, 4)
            assert bill == 4


def check_overlap_threshold_stronger_than_literal() -> None:
    """Literal modules need r s < 1; overlapping tags need 2 r s < 1."""
    kap = 6
    s, _, _ = hard_limit_surrogate(kap)
    r = 2 * kap
    assert r * s == F(1, 3)
    assert r * s < 1
    assert 2 * r * s == F(2, 3)
    assert 2 * r * s < 1
    # If r s = 2/3, literal applies but overlap does not.
    s2 = F(1, 3)
    r2 = 2
    assert r2 * s2 == F(2, 3) < 1
    assert 2 * r2 * s2 == F(4, 3) > 1


def check_whole_graph_weak_exponent_makes_rs_large() -> None:
    """Applying delta = log 2 / log n to the whole host of order n with
    log2(n) >= (log p)/s gives r >= 2 (log p)/s and r s >= 2 log p -> infinity.
    """
    for kap in range(6, 12):
        s, _, logp = hard_limit_surrogate(kap)
        # log2(n) surrogate (log p)/s
        log2_n = logp / s
        r = 2 * log2_n
        assert r * s == 2 * logp
        assert r * s > 1
        assert r * s >= 2 * kap ** 3


def main() -> None:
    checks = [
        check_fixed_width_recovers_round2_exclusion,
        check_slowly_growing_width_entropy_contradiction,
        check_polynomial_in_p_width_can_break_rs,
        check_borderline_width_exp_1_over_s,
        check_repair_bill_o_log_p_survives_growing_r,
        check_repair_bill_of_order_log_inv_M_is_too_large_when_r_grows,
        check_constant_repair_bill_still_excluded,
        check_near_module_lambda_from_mismatch,
        check_overlap_threshold_stronger_than_literal,
        check_whole_graph_weak_exponent_makes_rs_large,
    ]
    for fn in checks:
        fn()
        print(f"PASS {fn.__name__}")
    print("ALL GROWING-WIDTH ENTROPY CHECKS PASSED")


if __name__ == "__main__":
    main()
