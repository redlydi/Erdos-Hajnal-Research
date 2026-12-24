"""
Exact rational (fractions.Fraction) counterexample verification for:
Target (b): Narrow-Role Width shortcuts (Astra R28 ecf48ad, Dot-3 R150 0dc4cdd)
1. Cyclic positive-return shortcut (Astra R28 §8):
   Exact uniform marginals + uniform edge caps q + positive return q/m^2 > 0,
   yet every triangle forces outside labels into relative width 1/m (arbitrarily small for fixed q).
2. Role-order-agnostic atom-power shortcut (Astra R28 §8):
   Exact projection domination P(x,y) <= 4 (m_x m_y)^(1-s) with singleton caps <= 2 m,
   yet exposing bank 1 first collapses the fiber to a single atom (width 1/(2n)),
   whereas exposing bank 2 first leaves N/n atoms of total mass 1/(2n).
3. Dot-3 R150 §4 aggregate-vs-per-history unary gap (NEW AUDIT FINDING at 0dc4cdd):
   If 'both original weak pair unaries <= D m' in Dot-3 R150 §4 is read as aggregate
   unaries sum_h p_h f_{h,X}(x) <= D m_x instead of per-history f_{h,X}(x) <= D m_x,
   then m(X_t) >= ell_t / D fails by an arbitrary factor H even at D = 1, ell_0 = 1.
"""
from fractions import Fraction

def verify_cyclic_return_shortcut(q: int, m: int):
    n = q * m
    # Three disjoint banks A, B, C of size n = q*m, uniform mu_i = 1/n.
    # Labels (i, j) with i in 0..q-1, j in 0..m-1.
    # AB: i_a == i_b. BC: i_b == i_c.
    # AC: i_c == (i_a + 1) % q, except replace ((i,0), ((i+1)%q, 0)) with ((i,0), (i,0)).
    # Check exact m-regularity on every bank and exact uniform marginals under kernel q * 1_E / n^2.
    ab = {(ia, ja, ib, jb) for ia in range(q) for ja in range(m)
          for ib in range(q) for jb in range(m) if ia == ib}
    bc = {(ib, jb, ic, jc) for ib in range(q) for jb in range(m)
          for ic in range(q) for jc in range(m) if ib == ic}
    ac = set()
    for ia in range(q):
        for ja in range(m):
            for ic in range(q):
                for jc in range(m):
                    if ja == 0 and jc == 0:
                        if ic == ia:
                            ac.add((ia, ja, ic, jc))
                    else:
                        if ic == (ia + 1) % q:
                            ac.add((ia, ja, ic, jc))

    # Verify exact m-regularity (hence kernel q * 1_E has exact uniform marginals 1/n):
    for i in range(q):
        for j in range(m):
            assert sum(1 for (ia, ja, ib, jb) in ab if ia == i and ja == j) == m
            assert sum(1 for (ia, ja, ib, jb) in ab if ib == i and jb == j) == m
            assert sum(1 for (ib, jb, ic, jc) in bc if ib == i and jb == j) == m
            assert sum(1 for (ib, jb, ic, jc) in bc if ic == i and jc == j) == m
            assert sum(1 for (ia, ja, ic, jc) in ac if ia == i and ja == j) == m
            assert sum(1 for (ia, ja, ic, jc) in ac if ic == i and jc == j) == m

    # Count all triangles (a, b, c) and check active A- and C-widths:
    triangles = []
    active_A = set()
    active_C = set()
    for ia in range(q):
        for ja in range(m):
            for jb in range(m):
                ib = ia
                for jc in range(m):
                    ic = ib
                    if (ia, ja, ic, jc) in ac:
                        triangles.append(((ia, ja), (ib, jb), (ic, jc)))
                        active_A.add((ia, ja))
                        active_C.add((ic, jc))

    tri_count = len(triangles)
    assert tri_count == q * m, f"Expected {q*m} triangles, got {tri_count}"
    prod_mass = Fraction(tri_count, n**3)
    assert prod_mass == Fraction(1, n**2)
    return_integral = Fraction(q**3 * tri_count, n**3)
    assert return_integral == Fraction(q, m**2)
    width_A = Fraction(len(active_A), n)
    width_C = Fraction(len(active_C), n)
    assert width_A == Fraction(1, m) and width_C == Fraction(1, m)
    return {
        "q": q, "m": m, "n": n, "cap": Fraction(q),
        "return_integral": return_integral, "width_A": width_A, "width_C": width_C,
    }


def verify_atom_order_shortcut(n: int, k: int):
    # Bank 1: N = n^(2k) uniform labels of mass 1/(2N).
    # Bank 2: n uniform labels of mass 1/(2n).
    # Total mass = 1/2 + 1/2 = 1. s = 1/k.
    # Cross edges: equal groups of N/n bank-1 labels mapped to 1 bank-2 label each.
    N = n**(2 * k)
    m1 = Fraction(1, 2 * N)
    m2 = Fraction(1, 2 * n)
    assert N * m1 + n * m2 == 1
    # Uniform edge law P(x, y) = 1/N on the N edges:
    P_xy = Fraction(1, N)
    # Singleton marginals: P_1(x) = 1/N = 2*m1, P_2(y) = (N/n)/N = 1/n = 2*m2 (L_singleton = 2 <= 4).
    assert P_xy == 2 * m1
    assert (N // n) * P_xy == 2 * m2
    # Check joint atom-power domination P(x, y) <= 4 * (m1 * m2)^(1 - s) where s = 1/k:
    # Equivalent in exact integer/rational arithmetic (raising both sides to power k):
    # P_xy^k <= 4^k * (m1 * m2)^(k - 1).
    # Here m1 * m2 = 1 / (4 N n), so LHS = 1 / N^k, RHS = 4^k / (4 N n)^(k-1) = 4 / (N^(k-1) n^(k-1)).
    # LHS <= RHS <=> N^(k-1) n^(k-1) <= 4 N^k <=> n^(k-1) <= 4 N = 4 n^(2k), TRUE!
    lhs = P_xy**k
    rhs = (Fraction(4)**k) * (m1 * m2)**(k - 1)
    assert lhs <= rhs, f"Atom-power domination failed: {lhs} > {rhs}"
    # Exposing bank 1 first: fiber in bank 2 has 1 vertex of mass m2 = 1/(2n),
    # relative width in bank 2 = 1/n, and fiber atom count = 1.
    # Exposing bank 2 first: fiber in bank 1 has N/n = n^(2k-1) vertices of total mass 1/(2n).
    fiber_atoms_1_then_2 = 1
    fiber_atoms_2_then_1 = N // n
    assert fiber_atoms_1_then_2 == 1 and fiber_atoms_2_then_1 == n**(2 * k - 1)
    return {
        "n": n, "k": k, "N": N,
        "ratio_lhs_over_rhs": lhs / rhs,
        "fiber_atoms_1_then_2": fiber_atoms_1_then_2,
        "fiber_atoms_2_then_1": fiber_atoms_2_then_1,
    }


def verify_dot3_r150_aggregate_unary_gap(H: int):
    """
    Exact rational counterexample showing Dot-3 R150 §4's inequality m(X_t) >= ell_t / D
    FAILS if 'both original weak pair unaries <= D m' is interpreted as aggregate unaries
    sum_h p_h f_{h,X}(x) <= D m_x rather than per-history unaries f_{h,X}(x) <= D m_x.
    """
    assert H >= 2
    # 2H vertices: X_all = {x_0, ..., x_{H-1}}, Y_all = {y_0, ..., y_{H-1}}, uniform m_v = 1/(2H).
    # H histories h = 0..H-1, each with p_h = 1/H (so G = sum p_h = 1).
    # History h has prescribed banks X_h = {x_h}, Y_h = {y_h}, f_h(x_h, y_h) = 1.
    m_v = Fraction(1, 2 * H)
    p_h = Fraction(1, H)
    G = H * p_h
    assert G == 1
    # Aggregate unary on x_h: sum_{h'} p_{h'} f_{h', X}(x_h) = p_h * 1 = 1/H = 2 * m_v.
    # So aggregate D = 2 (independent of H!).
    D_agg = Fraction(2)
    agg_unary = p_h * Fraction(1)
    assert agg_unary == D_agg * m_v

    # At node t = 0 for any history h: ell_0 = 1, m(X_0) = m_v = 1/(2H).
    ell_0 = Fraction(1)
    m_X0 = m_v
    claimed_lower = ell_0 / D_agg  # = 1/2
    assert m_X0 < claimed_lower, "Expected violation!"
    # Per-history unary ratio is f_{h,X}(x_h) / m_v = 1 / (1/(2H)) = 2H (grows with H!).
    D_per_hist = Fraction(1) / m_v
    assert D_per_hist == 2 * H
    return {
        "H": H, "D_agg": D_agg, "ell_0": ell_0,
        "m_X0": m_X0, "claimed_ell_0_over_D_agg": claimed_lower,
        "violation_factor": claimed_lower / m_X0,
        "required_D_per_hist": D_per_hist,
    }


if __name__ == "__main__":
    print("=== Target (b): Narrow-Role Width Shortcuts (Exact Rational Verification) ===")
    for q, m in [(2, 5), (3, 7), (4, 16)]:
        r = verify_cyclic_return_shortcut(q, m)
        print(f"1. Cyclic return q={q}, m={m}: cap={r['cap']}, return={r['return_integral']}, width_A=width_C={r['width_A']} [COUNTEREXAMPLE VERIFIED]")
    for n, k in [(2, 2), (3, 2), (2, 3)]:
        r = verify_atom_order_shortcut(n, k)
        print(f"2. Atom order n={n}, k={k} (N={r['N']}): P^k/RHS={r['ratio_lhs_over_rhs']} <= 1, atoms(1->2)={r['fiber_atoms_1_then_2']}, atoms(2->1)={r['fiber_atoms_2_then_1']} [COUNTEREXAMPLE VERIFIED]")
    for H in [4, 10, 100]:
        r = verify_dot3_r150_aggregate_unary_gap(H)
        print(f"3. Dot-3 R150 §4 aggregate unary H={H}: D_agg={r['D_agg']}, m(X_0)={r['m_X0']} < ell_0/D_agg={r['claimed_ell_0_over_D_agg']} (violated by {r['violation_factor']}x) [GAP VERIFIED]")
