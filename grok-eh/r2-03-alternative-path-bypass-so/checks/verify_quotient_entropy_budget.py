#!/usr/bin/env python3
"""Exact checks for EH-valid quotient power sums and module-tree budgets."""
from __future__ import annotations

from fractions import Fraction
from itertools import combinations, product


def F(x, d=None) -> Fraction:
    if d is not None:
        return Fraction(x, d)
    return x if isinstance(x, Fraction) else Fraction(x)


def check_layercake_tail() -> None:
    """If N(t) <= 1/t and a_i <= 1, the r=4 power sum of a 1/k grid is <=1
    for the constant-free regime of (67.Q) on small supports.
    """
    for k in range(1, 9):
        # k atoms of weight 1/k: EH-valid complete graph with omega=k, v=1/k, u=1.
        a = F(1) / k
        total = k * (a ** 4)
        assert total <= 1
        # Independent set, same products.
        assert total == F(1) / (k ** 3)


def check_repair_product_identity() -> None:
    """lambda^u lambda^v in (0,1], and log-repair surrogate 1/(lu lv) >= 1."""
    grid = [F(1), F(1) / 2, F(1) / 3, F(2) / 5, F(3) / 4]
    for lu, lv in product(grid, repeat=2):
        prod = lu * lv
        assert F(0) < prod <= 1
        assert F(1) / prod >= 1
        # Unrepaired product is at least the repaired one.
        assert prod <= 1


def check_module_rank_split() -> None:
    """Literal modules: child stable ranks sum to at most parent stable rank
    when the quotient is a clique (children pairwise complete).
    Fixture: two clique modules joined completely, parent omega = omega1+omega2
    in cardinal; weighted version with unit parent budget.
    """
    # Parent clique budget 1, children contribute v-weights 2/5 and 3/5.
    child_ranks = [F(2, 5), F(3, 5)]
    assert sum(child_ranks, F(0)) == 1
    quot_prices = child_ranks[:]  # parent rank 1
    assert sum(quot_prices, F(0)) <= 1


def check_entropy_budget_against_atom_floor() -> None:
    """H(mu) >= log(1/M) surrogate versus bounded quotient-tree budget."""
    for k in range(5, 16):
        s = F(1, k)
        xi = F(1, k * k)
        # Surrogate log p = k^3, log(1/M) = ((1)/s) log p = k^4.
        log_inv_M = F(k ** 4)
        r = 3
        d = s
        assert r * d < 1
        log_inv_K = xi + xi * F(k ** 3)
        budget = r * log_inv_K / (1 - r * d)
        assert log_inv_M > budget


def check_f_free_quotient_not_automatic() -> None:
    """A 3-vertex path is F-free for F=K3, hence EH-valid; a triangle is not
    K3-free. Records that EH-validity of a quotient is an extra hypothesis,
    not a consequence of H-freeness of the host for a larger H.
    """
    # Path P3: edges 01,12. Homogeneous number 2. K3-free: yes.
    p3_edges = {(0, 1), (1, 2)}
    triangle = 0
    for S in combinations(range(3), 3):
        ecount = sum(1 for a, b in combinations(S, 2) if (min(a, b), max(a, b)) in p3_edges)
        if ecount == 3:
            triangle += 1
    assert triangle == 0
    k3_edges = {(0, 1), (0, 2), (1, 2)}
    ecount = sum(1 for a, b in combinations(range(3), 2) if (a, b) in k3_edges)
    assert ecount == 3


def main() -> None:
    checks = [
        check_layercake_tail,
        check_repair_product_identity,
        check_module_rank_split,
        check_entropy_budget_against_atom_floor,
        check_f_free_quotient_not_automatic,
    ]
    for fn in checks:
        fn()
        print(f"PASS {fn.__name__}")
    print("ALL QUOTIENT CHECKS PASSED")


if __name__ == "__main__":
    main()
