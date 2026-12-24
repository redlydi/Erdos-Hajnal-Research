#!/usr/bin/env python3
"""Exact rational helpers for original R35 score comparisons.

All comparisons use fractions.Fraction.  Transcendental logarithms appear only
through rigorous rational bounds:

    x/(1+x) < log(1+x) < x                  for x > 0
    log(1-x) > -x/(1-x)                     for x in (0,1)
    log(1-x) < -x                           for x in (0,1)
"""
from __future__ import annotations

from fractions import Fraction
from typing import Iterable, Sequence


F = Fraction


def as_fraction(x) -> Fraction:
    if isinstance(x, Fraction):
        return x
    if isinstance(x, int):
        return Fraction(x)
    if isinstance(x, str):
        return Fraction(x)
    raise TypeError(f"inexact value {x!r}")


def log1p_lower(x: Fraction) -> Fraction:
    """Lower bound x/(1+x) < log(1+x) for x > 0."""
    x = as_fraction(x)
    if x <= 0:
        raise ValueError("log1p_lower requires x > 0")
    return x / (1 + x)


def log1p_upper(x: Fraction) -> Fraction:
    """Upper bound log(1+x) < x for x > 0."""
    x = as_fraction(x)
    if x <= 0:
        raise ValueError("log1p_upper requires x > 0")
    return x


def neg_log_one_minus_lower(x: Fraction) -> Fraction:
    """Lower bound -log(1-x) > x for x in (0,1)."""
    x = as_fraction(x)
    if not (0 < x < 1):
        raise ValueError("need x in (0,1)")
    return x


def neg_log_one_minus_upper(x: Fraction) -> Fraction:
    """Upper bound -log(1-x) < x/(1-x) for x in (0,1)."""
    x = as_fraction(x)
    if not (0 < x < 1):
        raise ValueError("need x in (0,1)")
    return x / (1 - x)


def kl_shore(alpha: Sequence[Fraction], mass: Sequence[Fraction]) -> dict:
    """Return summands of D(alpha || mass) without evaluating logs.

    D = sum alpha_j log(alpha_j / mass_j).  The checker never needs the
    numerical value of D when a quadratic upper surrogate is supplied.
    """
    if len(alpha) != len(mass):
        raise ValueError("length mismatch")
    if sum(alpha, F(0)) != 1 or sum(mass, F(0)) != 1:
        raise ValueError("alpha and mass must be probabilities")
    ratios = []
    for a, w in zip(alpha, mass):
        if a < 0 or w <= 0:
            raise ValueError("invalid shore weights")
        ratios.append(None if a == 0 else a / w)
    return {"alpha": list(alpha), "mass": list(mass), "ratios": ratios}


def two_shore_tilt(w: Fraction, theta: Fraction) -> tuple[Fraction, Fraction]:
    """Full-support tilt of mass theta onto a shore of original mass w.

    alpha_W = (1-theta) w + theta, alpha_out = (1-theta)(1-w).
    """
    w = as_fraction(w)
    theta = as_fraction(theta)
    if not (0 < w < 1 and 0 <= theta <= 1):
        raise ValueError("invalid tilt parameters")
    alpha_w = (1 - theta) * w + theta
    alpha_out = (1 - theta) * (1 - w)
    if alpha_w + alpha_out != 1:
        raise AssertionError("tilt failed to stay a probability")
    return alpha_w, alpha_out


def chi_square_increment(mass: Sequence[Fraction], direction: Sequence[Fraction]) -> Fraction:
    """sum h_i^2 / m_i for a mean-zero direction."""
    if sum(direction, F(0)) != 0:
        raise ValueError("direction must be mean zero")
    total = F(0)
    for m, h in zip(mass, direction):
        if m <= 0:
            raise ValueError("masses must be positive")
        total += (h * h) / m
    return total


def y_sparse(atoms: Sequence[Fraction], pos_rows: Sequence[Fraction], neg_rows: Sequence[Fraction]) -> Fraction:
    """Original R35 radius y = max(max atom, min(max pos row, max neg row))."""
    return max(max(atoms), min(max(pos_rows), max(neg_rows)))


def hall_width_floor(eps: Fraction, C: Fraction) -> Fraction:
    """Ordinary column C m_v and Hall mass >= 1-eps force mu(W) >= (1-eps)/C."""
    eps = as_fraction(eps)
    C = as_fraction(C)
    if not (0 < eps < 1 and C > 0):
        raise ValueError("invalid Hall parameters")
    return (1 - eps) / C


def repaired_ck(k: int) -> Fraction:
    """c_k = (200 (k-1))^{-4k}."""
    if k < 2:
        raise ValueError("k >= 2")
    return F(1, (200 * (k - 1)) ** (4 * k))


def r84_parameters(k: int) -> dict:
    if k < 2:
        raise ValueError("k >= 2")
    eta0 = F(1, 100 * (k - 1))
    beta = F(1, 4 * k)
    # c_k = (eta0/2)^{1/beta} = (eta0/2)^{4k}
    ck = (eta0 / 2) ** (4 * k)
    if ck != repaired_ck(k):
        raise AssertionError("c_k mismatch")
    return {
        "k": k,
        "eta0": eta0,
        "beta": beta,
        "ck": ck,
        "L_cap": F(128) / eta0,
        "L0": 64 * (F(128) / eta0) ** 2,
    }


def miya_dual_lower(ck: Fraction, a0: Fraction, U: Fraction) -> Fraction:
    """L >= 32 c_k a0 / (51 U) >= c_k a0 / (2 U)."""
    return F(32, 51) * ck * a0 / U


def repaired_bk(k: int, ck: Fraction, ell: Fraction, a0: Fraction, s: Fraction, K: Fraction) -> Fraction:
    """Alex repaired tester mass B_k = (5 c_k / (2^{19} k)) K ell a0^{1+s}.

    The factor a0^s is left symbolic unless s is an integer; callers that need
    a fully rational value pass s = 0 as a surrogate lower envelope a0^{1+s} >= a0
    only when a0 <= 1 and s >= 0, which is the conservative direction for a
    LOWER bound on B only if we replace a0^{1+s} by a0.  For an UPPER bound on
    the Hall constant C = 2/(eps B) we instead need a LOWER bound on B, so the
    surrogate a0^{1+s} >= a0^{2} when s <= 1 and a0 <= 1 is available.
    """
    if not (0 <= s <= 1 and 0 < a0 <= 1):
        raise ValueError("need s in [0,1] and a0 in (0,1]")
    # a0^{1+s} >= a0^2 for a0 in (0,1], s in [0,1]
    a0_pow_lower = a0 * a0
    return (F(5) * ck / (F(2) ** 19 * k)) * K * ell * a0_pow_lower
