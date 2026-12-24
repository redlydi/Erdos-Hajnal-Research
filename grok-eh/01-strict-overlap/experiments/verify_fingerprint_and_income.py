#!/usr/bin/env python3
"""Fingerprint scale and original-income arithmetic for the R40 stocks.

Dot-3 R62 defines
    w = (D n^3)^{-1},
    q = (e p)^{-1} w^lambda,
    R = ceil(q^{-1} log(1/w)) + 1.
The factor e p is mandatory. Dropping it produces a false O(log p) list size.
"""

from fractions import Fraction
import math


def fingerprint_R(p, D, n, lam):
    w = 1.0 / (D * n**3)
    q = (1.0 / (math.e * p)) * (w**lam)
    R = math.ceil((1.0 / q) * math.log(1.0 / w)) + 1
    return w, q, R


def check_ep_factor():
    p = 10**6
    k = 4
    Cstar = 6
    n = int(p**k)
    D = p**Cstar
    lam = 0.0
    w, q, R = fingerprint_R(p, D, n, lam)
    # With lambda = 0, q = 1/(e p), so R is on the order of e p log(1/w),
    # not on the order of log(1/w).
    assert R > p
    assert R < p**2
    # A false formula omitting e p would give about log(1/w) << p.
    false_R = math.ceil(math.log(1.0 / w)) + 1
    assert false_R < p
    return {"R": R, "false_R_without_ep": false_R, "p2": p**2}


def check_R_le_p2_for_small_lambda():
    rows = []
    for p, lam in ((10**4, 0.02), (10**5, 0.01), (10**6, 0.005)):
        k = 4
        Cstar = 5
        n = int(round(p**k))
        D = p**Cstar
        w, q, R = fingerprint_R(p, D, n, lam)
        rows.append({"p": p, "lam": lam, "R": R, "p2": p**2, "R_le_p2": R <= p**2})
        assert R <= p**2
    return rows


def check_income_exponents():
    """Under (40.15) and s/xi -> 0, the preparation cost t L s log p -> 0.

    Use exact Fraction proxies for a finite stand-in of the limit statement:
    if t * xi * logp <= log 2 and s/xi <= eps, then
    t * L * s * logp <= L * eps * (t * xi * logp) * (t/xi) wait.
    Directly: t * s * log p = (t/xi) * (s/xi) * (xi^2 log p).
    Since t ~ xi and xi^2 log p ~ t xi log p, the product carries a factor s/xi.
    """
    L = Fraction(12)
    # Stand-in: t/xi = 11/10, s/xi = 1/20, t xi log p = 2/3 < log 2 ~ 0.693.
    t_over_xi = Fraction(11, 10)
    s_over_xi = Fraction(1, 20)
    t_xi_logp = Fraction(2, 3)
    # xi^2 log p = (t xi log p) / (t/xi)
    xi2_logp = t_xi_logp / t_over_xi
    t_s_logp = t_over_xi * s_over_xi * xi2_logp
    prep = L * t_s_logp
    assert prep == L * s_over_xi * t_xi_logp
    assert prep < 1  # far below log 2 on this stand-in
    return {"prep_cost": str(prep), "identity": "L*(s/xi)*(t*xi*log p)"}


def check_general_eh_lower_bound_vs_encoding():
    """exp(c sqrt(log n)) does not exceed 2 p^2 + 2 for n = p^k, large p."""
    rows = []
    c = 1.0
    k = 4
    for p in (10**6, 10**12, 10**20):
        n_log = k * math.log(p)
        lower = math.exp(c * math.sqrt(n_log))
        upper = 2 * p**2 + 2
        rows.append({"p": p, "eh_lower": lower, "encoding_upper": upper, "lower_smaller": lower < upper})
        assert lower < upper
    return rows


def check_moderate_range_not_xi_log_p():
    # (40.15) is t xi log p < log 2, which is weaker than xi log p < log 2
    # once xi -> 0. Record a rational witness.
    # xi = 1/10, log p proxy = 20, t = xi, then t xi logp = 20/100 = 1/5 < 1/2 < log 2
    # while xi log p = 2 > log 2.
    xi = Fraction(1, 10)
    logp = 20
    t = xi
    assert t * xi * logp < Fraction(1, 2)
    assert xi * logp > 1
    return True


def main():
    print("ep_factor:", check_ep_factor())
    for row in check_R_le_p2_for_small_lambda():
        print("fingerprint:", row)
    print("income:", check_income_exponents())
    for row in check_general_eh_lower_bound_vs_encoding():
        print("eh_vs_encoding:", row)
    print("moderate_range_witness:", check_moderate_range_not_xi_log_p())
    print("PASS")


if __name__ == "__main__":
    main()
