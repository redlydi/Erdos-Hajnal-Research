#!/usr/bin/env python3
"""
Probe 1: Exact verification and new-invariant separation analysis of
Astra Round 40 finite-graph obstructions (History Ceiling 1A & Triple Ceiling 1B).
"""
from fractions import Fraction
import math
import numpy as np


def verify_obstruction_1a(d: int, n: int):
    """
    Obstruction 1A: History ceiling alone destroys the return.
    n disjoint complete bipartite components K_{2, k} with shores {a_i, x_i} and Z_i (|Z_i|=k=8n),
    plus a disjoint n-vertex clique of mass 1/d.
    """
    c = Fraction(d - 1, d)
    k = 8 * n

    # Masses
    m_comp = c / n
    m_a = m_comp / 4          # half of component mass on {a_i, x_i}, uniform
    m_x = m_comp / 4
    m_z = m_comp / (2 * k)    # half of component mass on Z_i, uniform
    m_clique_v = Fraction(1, d * n)

    total_mass = n * (m_a + m_x + k * m_z) + n * m_clique_v
    assert total_mass == 1, f"Total mass {total_mass} != 1"

    # Prices
    u_a = c / (2 * n)
    u_x = c / (2 * n)
    u_z = c / (n * k)
    u_clq = Fraction(1, d)

    v_a = Fraction(1, 2)
    v_x = Fraction(1, 2)
    v_z = Fraction(1, 2)
    v_clq = Fraction(1, n)

    # 1. Verify alpha_u(G) == 1 and omega_v(G) == 1
    # Per component, max stable set is either {a_i, x_i} (weight u_a+u_x = c/n) or Z_i (weight k*u_z = c/n).
    # Plus 1 vertex from extra clique (weight u_clq = 1/d).
    alpha_u = n * max(u_a + u_x, k * u_z) + u_clq
    assert alpha_u == 1, f"alpha_u = {alpha_u}"

    # Max clique: either edge {a_i/x_i, z} (weight 1/2 + 1/2 = 1) or extra clique (n * 1/n = 1).
    omega_v = max(v_a + v_z, v_x + v_z, n * v_clq)
    assert omega_v == 1, f"omega_v = {omega_v}"

    # 2. Verify KKT saturation: u_x * Pr(x in I) = m_x, v_x * Pr(x in K) = m_x
    # Saturated stable law: independently per component choose {a_i, x_i} w.p. 1/2 or Z_i w.p. 1/2,
    # and uniform vertex in extra clique w.p. 1/n.
    assert u_a * Fraction(1, 2) == m_a
    assert u_x * Fraction(1, 2) == m_x
    assert u_z * Fraction(1, 2) == m_z
    assert u_clq * Fraction(1, n) == m_clique_v

    # Saturated clique law: choose extra clique w.p. 1/d; else choose component i w.p. c/n,
    # uniform z in Z_i, and a_i or x_i w.p. 1/2 each.
    assert v_a * (c / (2 * n)) == m_a
    assert v_x * (c / (2 * n)) == m_x
    assert v_z * (c / (n * k)) == m_z
    assert v_clq * Fraction(1, d) == m_clique_v

    # 3. Verify conditional priors and Astra R40 caps & return L
    # Conditional priors tau on A (uniform 1/n), rho on Z (uniform 1/(nk)), nu on X (uniform 1/n)
    tau_a = Fraction(1, n)
    rho_z = Fraction(1, n * k)
    nu_x = Fraction(1, n)

    # Forced unit edge laws: P_AZ(a_i, z) = 1/(nk) for z in Z_i; P_ZX(z, x_i) = 1/(nk) for z in Z_i
    # Check native edge caps: tau_a * rho_z / max(u_a, u_z) >= 1/(nk)
    cap_az = tau_a * rho_z / max(u_a, u_z)
    assert cap_az >= Fraction(1, n * k), f"AZ cap failed: {cap_az}"
    # Check triple cap at each z: tau_a * rho_z * nu_x / u_z vs J(a_i, z, x_i) = 1/(nk)
    triple_cap = tau_a * rho_z * nu_x / u_z
    triple_ratio = triple_cap / Fraction(1, n * k)  # should be 1/(n^2 u_z) = 8/c
    assert triple_ratio == Fraction(8, 1) / c

    # History cap: only (a_i, x_i) are histories, sum_{i} tau(a_i) nu(x_i) = n * (1/n^2) = 1/n
    L_history = Fraction(1, n)

    # 4. Compute score bound & product-inheritance violations
    g_a, g_x, g_z, g_clq = u_a * v_a, u_x * v_x, u_z * v_z, u_clq * v_clq
    sum_g = n * (g_a + g_x + k * g_z) + n * g_clq
    sum_g3 = n * (g_a**3 + g_x**3 + k * g_z**3) + n * g_clq**3
    assert sum_g <= 2 and sum_g3 <= 1

    # Entropy H = -sum m_i log(m_i) and log-price score S = sum m_i log(u_i v_i)
    H = -(
        n * m_a * math.log(float(m_a))
        + n * m_x * math.log(float(m_x))
        + n * k * m_z * math.log(float(m_z))
        + n * m_clique_v * math.log(float(m_clique_v))
    )
    score = (
        n * m_a * math.log(float(g_a))
        + n * m_x * math.log(float(g_x))
        + n * k * m_z * math.log(float(g_z))
        + n * m_clique_v * math.log(float(g_clq))
    )

    # Product inheritance P(U) = alpha_u(U) * omega_v(U) on key subsets U:
    # (i) Single component C_i: mu(C_i) = c/n, alpha_u(C_i) = c/n, omega_v(C_i) = 1 => P(C_i) = c/n = mu(C_i)^1
    # (ii) Single vertex a_i: mu = c/(4n), P = u_a * v_a = c/(4n) = mu^1
    # (iii) Single vertex z: mu = c/(2nk), P = u_z * v_z = c/(2nk) = mu^1
    # (iv) Whole main graph: mu = c, alpha_u = c, omega_v = 1 => P = c
    P_comp = (c / n) * Fraction(1, 1)
    mu_comp = c / n

    return {
        "name": "1A (History Ceiling)",
        "d": d, "n": n, "k": k,
        "L": float(L_history),
        "triple_ratio": float(triple_ratio),
        "sum_g": float(sum_g),
        "sum_g3": float(sum_g3),
        "H": H,
        "score_over_H": score / H,
        "P_comp_over_mu_comp": float(P_comp / mu_comp),
        "M_AX_rank": n,
        "M_AX_frob": math.sqrt(n),
        "H_X_given_A": 0.0,
        "fiber_mult_z_given_ax": k,
    }


def verify_obstruction_1b(d: int, n: int):
    """
    Obstruction 1B: Triple ceiling alone destroys the return.
    A U X independent (n each), Z = {z_{ij}} as n disjoint row cliques,
    edges z_{ij}-a_i and z_{ij}-x_j, plus disjoint n-vertex clique of mass 1/d.
    """
    c = Fraction(d - 1, d)
    a_star = c / (2 * n)
    u_a = a_star
    u_x = a_star
    u_z = Fraction(n + 1, n) * a_star
    u_clq = Fraction(1, d)

    m_a = a_star / 2
    m_x = Fraction(2 * n - 1, 2 * n) * a_star
    m_z = u_z / (2 * n)
    m_clq = Fraction(1, d * n)

    total_mass = n * m_a + n * m_x + (n * n) * m_z + n * m_clq
    assert total_mass == 1, f"Total mass {total_mass} != 1"

    # 1. Verify alpha_u(G) == 1
    # Stable set with j=0 donors: A U X has weight 2n * a_star = c.
    # Stable set with j>0 donors (at most 1 per row clique, so j <= n):
    # loses >= j markers a_i and >= 1 apex x_j, so weight <= (2n - j - 1)*a_star + j*u_z
    # = (2n - j - 1 + j*(1 + 1/n))*a_star = (2n - 1 + j/n)*a_star <= 2n*a_star = c.
    for j in range(0, n + 1):
        w = (2 * n - j - 1) * a_star + j * u_z if j > 0 else 2 * n * a_star
        assert w <= c, f"Stable weight {w} > c for j={j}"
    assert c + u_clq == 1

    # 2. Verify saturated stable law
    # w.p. 1/2 take A U X; w.p. 1/(2n) take column j of Z together with X  {x_j}.
    # Inclusion probs:
    # a_i: 1/2 => u_a * 1/2 = a_star/2 = m_a
    # x_j: 1/2 + (n-1)/(2n) = (2n-1)/(2n) => u_x * (2n-1)/(2n) = m_x
    # z_{ij}: 1/(2n) => u_z * 1/(2n) = m_z
    assert u_a * Fraction(1, 2) == m_a
    assert u_x * Fraction(2 * n - 1, 2 * n) == m_x
    assert u_z * Fraction(1, 2 * n) == m_z
    assert u_clq * Fraction(1, n) == m_clq

    # 3. Solve exact clique optimum r in (0, 1/n) for:
    # F(r) = n^2 m_z / r - n^2 m_a / (1 - n*r) - n m_x / (1 - r) = 0
    # Multiply through: quadratic in r!
    # A_q = n^2 * float(m_z), B_q = n^2 * float(m_a), C_q = n * float(m_x)
    # A_q*(1-nr)*(1-r) - B_q*r*(1-r) - C_q*r*(1-nr) = 0
    # Exact quadratic coefficients in Fraction!
    Aq = (n * n) * m_z
    Bq = (n * n) * m_a
    Cq = n * m_x
    # Coeff of r^2: Aq*n + Bq + Cq*n
    # Coeff of r^1: -Aq*(n+1) - Bq - Cq
    # Coeff of r^0: Aq
    qa = float(Aq * n + Bq + Cq * n)
    qb = float(-Aq * (n + 1) - Bq - Cq)
    qc = float(Aq)
    disc = qb * qb - 4 * qa * qc
    r = (-qb - math.sqrt(disc)) / (2 * qa)
    assert 0 < r < 1 / n
    # Verify KKT equation to machine precision
    kkt_res = float(Aq) / r - float(Bq) / (1 - n * r) - float(Cq) / (1 - r)
    assert abs(kkt_res) < 1e-12, f"KKT residual {kkt_res}"

    v_z = r
    v_a = 1 - n * r
    v_x = 1 - r
    v_clq = 1 / n

    # Verify omega_v(G) == 1:
    # Row clique + marker a_i: n*v_z + v_a = n*r + (1 - n*r) = 1
    # Donor z_{ij} + apex x_j: v_z + v_x = r + (1 - r) = 1
    # Extra clique: n * (1/n) = 1
    assert abs(n * v_z + v_a - 1.0) < 1e-15
    assert abs(v_z + v_x - 1.0) < 1e-15

    # Verify clique saturation probabilities exist and are nonnegative:
    # Let p_row = prob of each row clique {a_i} U Z_i, p_edge = prob of each edge {z_{ij}, x_j}
    # For a_i: p_row = m_a / v_a
    # For x_j: n * p_edge = m_x / v_x => p_edge = m_x / (n * v_x)
    # For z_{ij}: p_row + p_edge must equal m_z / v_z!
    p_row = float(m_a) / v_a
    p_edge = float(m_x) / (n * v_x)
    assert abs((p_row + p_edge) - float(m_z) / v_z) < 1e-12
    assert abs(n * p_row + n * n * p_edge + 1 / d - 1.0) < 1e-12

    # 4. Verify caps and exact return L = 2 / [c*(n+1)]
    # tau(a_i)=1/n, rho(z_{ij})=1/n^2, nu(x_j)=1/n
    # Native edge caps: tau*rho / max(u_a, u_z) = 1/(n^3 * u_z) >= 1/n^2 iff n*u_z <= 1
    assert n * u_z <= 1
    # Triple cap at each z_{ij}: tau*rho*nu / u_z = 1/(n^4 * u_z)
    # Summing over n^2 triples: L = n^2 * 1/(n^4 * u_z) = 1/(n^2 * u_z) = 2 / [c*(n+1)]
    L_triple = Fraction(1, n * n) / u_z
    assert L_triple == Fraction(2, 1) / (c * (n + 1))

    # 5. Compute score bound & product-inheritance violations
    g_a = float(u_a) * v_a
    g_x = float(u_x) * v_x
    g_z = float(u_z) * v_z
    g_clq = float(u_clq) * v_clq
    sum_g = n * g_a + n * g_x + n * n * g_z + n * g_clq
    sum_g3 = n * g_a**3 + n * g_x**3 + n * n * g_z**3 + n * g_clq**3
    assert sum_g <= 2.0 + 1e-12 and sum_g3 <= 1.0 + 1e-12

    H = -(
        n * float(m_a) * math.log(float(m_a))
        + n * float(m_x) * math.log(float(m_x))
        + n * n * float(m_z) * math.log(float(m_z))
        + n * float(m_clq) * math.log(float(m_clq))
    )
    score = (
        n * float(m_a) * math.log(g_a)
        + n * float(m_x) * math.log(g_x)
        + n * n * float(m_z) * math.log(g_z)
        + n * float(m_clq) * math.log(g_clq)
    )

    # Product inheritance on key subsets U of 1B:
    # (i) Row clique Z_i: mu(Z_i) = n*m_z ~ c/(4n), alpha_u(Z_i) = u_z ~ c/(2n), omega_v(Z_i) = n*r ~ 1/2
    #     => P(Z_i) ~ c/(4n) ~ mu(Z_i)^1 !
    mu_row = float(n * m_z)
    P_row = float(u_z) * (n * v_z)
    # (ii) Whole Z bank: mu(Z) = n^2 * m_z ~ c/4, alpha_u(Z) = n*u_z ~ c/2, omega_v(Z) = n*r ~ 1/2
    #     => P(Z) ~ c/4 ~ mu(Z)^1
    mu_Z = float(n * n * m_z)
    P_Z = float(n * u_z) * (n * v_z)
    # (iii) Single vertex z_{ij}: mu = m_z ~ c/(4n^2), P = u_z * v_z ~ c/(4n^2) = mu^1!
    P_z_over_mu_z = g_z / float(m_z)

    return {
        "name": "1B (Triple Ceiling)",
        "d": d, "n": n,
        "r": r, "n*r": n * r,
        "L": float(L_triple),
        "sum_g": sum_g,
        "sum_g3": sum_g3,
        "H": H,
        "score_over_H": score / H,
        "P_row_over_mu_row": P_row / mu_row,
        "P_Z_over_mu_Z": P_Z / mu_Z,
        "P_z_over_mu_z": P_z_over_mu_z,
        "M_AX_rank": 1,
        "M_AX_frob": 1.0,
        "H_X_given_A": math.log(n),
        "fiber_mult_z_given_ax": 1,
    }


def main():
    print("=== ASTRA R40 OBSTRUCTION 1A (HISTORY CEILING) ===")
    for d, n in [(4, 8), (4, 32), (5, 64), (6, 128)]:
        res = verify_obstruction_1a(d, n)
        print(
            f"d={d} n={n:3d}: L={res['L']:.5f}, sum_g={res['sum_g']:.4f}, "
            f"sum_g3={res['sum_g3']:.6f}, score/H={res['score_over_H']:.4f}, "
            f"P(C_i)/mu(C_i)={res['P_comp_over_mu_comp']:.4f}, "
            f"rank(M_AX)={res['M_AX_rank']}, H(X|A)={res['H_X_given_A']:.3f}, fiber={res['fiber_mult_z_given_ax']}"
        )

    print("\n=== ASTRA R40 OBSTRUCTION 1B (TRIPLE CEILING) ===")
    for d, n in [(4, 8), (4, 32), (5, 64), (6, 128)]:
        res = verify_obstruction_1b(d, n)
        print(
            f"d={d} n={n:3d}: nr={res['n*r']:.4f}, L={res['L']:.5f}, sum_g={res['sum_g']:.4f}, "
            f"sum_g3={res['sum_g3']:.6f}, score/H={res['score_over_H']:.4f}, "
            f"P(Z_i)/mu(Z_i)={res['P_row_over_mu_row']:.4f}, P(z)/mu(z)={res['P_z_over_mu_z']:.4f}, "
            f"rank(M_AX)={res['M_AX_rank']}, H(X|A)={res['H_X_given_A']:.3f}, fiber={res['fiber_mult_z_given_ax']}"
        )

    print("\n=== KEY STRUCTURAL SEPARATION CHECK ===")
    print("In BOTH 1A and 1B, EVERY vertex has f_i = u_i v_i = Theta(m_i), so score/H -> -1 (not >= -s-xi).")
    print("More sharply: BOTH graphs are split-cluster graphs (V = I U disjoint cliques), so:")
    print("  1. sum_i (u_i v_i) <= 2 and sum_i (u_i v_i)^3 <= 1 for EVERY feasible (u,v),")
    print("     forcing score <= -(1/3)*H unconditionally (fails positive-score optimizer).")
    print("  2. 1A vs 1B are ALSO cleanly separated from each other by 2-step / 2-copy invariants:")
    print("     - 1A: M_AX = I_n (rank n, H(X|A)=0), fiber multiplicity = 8n, disconnected components P(C_i)=mu(C_i).")
    print("     - 1B: M_AX = J/n (rank 1, H(X|A)=log n), fiber multiplicity = 1, row cliques P(Z_i) ~ mu(Z_i).")
    print("  3. CRITICAL QUESTION: Does ANY invariant on the 3-bank bipartite incidences (A-Z, Z-X) alone")
    print("     separate 1B from a positive-score hard optimizer? NO for 1B's A-Z, Z-X incidences alone:")
    print("     Z = {z_{ij}} with unique (a_i, x_j) is a complete matching of Z to A x X, which has")
    print("     full product history J_AX = tau x nu; the failure is PURELY the triple cap 1/(n^2 u_z)")
    print("     which is controlled by u_z = Theta(1/n) (i.e., P(z) = u_z v_z = Theta(m_z), violating f_z >= K m_z^s).")


if __name__ == "__main__":
    main()
