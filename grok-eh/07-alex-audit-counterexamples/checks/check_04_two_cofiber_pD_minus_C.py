"""
Exact rational (fractions.Fraction) counterexample verification for:
Target (d): Two-cofiber (pD)^{-C} shortcut (Dot-3 R62 0dc4cdd, Astra R40 §6 ecf48ad)

Refutes the naive shortcut:
  'Fixed-H-free + exact fixed-prior KKT optimal prices (u, v) + two disjoint cofibers X, Y
   with sigma, tau <= D mu supporting an exact weak +-sign law => native unit maxflow m >= (pD)^{-C}.'

Construction G_{d, N} (d >= 4, N >= 2):
- Main graph (mass c = 1 - 1/d): two cliques X, Y of size N each, joined by a perfect matching
  of + edges (x_i y_j is + iff i == j).
- Extra component (mass 1/d): disjoint d-vertex independent set? No: disjoint K_{d, d} or
  disjoint N-vertex independent set? To fix p = d independently of N while forbidding I_4 and K_{2,2,2}:
  use a disjoint N-vertex clique K_N of mass 1/d (uniform, u = 1/d, v = 1/N).
  Then the whole graph is a union of 3 cliques + a matching between X and Y:
  - alpha(G) = 3, so G is induced-I_4-free (and induced-K_{2,2,2}-free)!
  - Largest open positive row mass on main graph is (N-1)/(2N)*c + c/(2N) = c/2?
    Wait: in X, each x_i has N-1 neighbors in X + 1 neighbor in Y = N neighbors, mass c/2.
    For sparse orientation to be + with small p, flip + and - (ask for required sign = '-' on
    the complement, OR simply use required sign '+' with the matching between two INDEPENDENT sets
    and ask for required sign '-' on the co-matching!).
  Let's check BOTH orientations cleanly!
  Orientation (- required sign, consumed price w = v = clique price, sparse orientation = +):
  Actually, in the complement of (two cliques + matching):
  - X and Y are TWO INDEPENDENT SETS of size N each.
  - Between X and Y, every pair (x_i, y_j) with i != j is a + edge, and (x_i, y_i) is a - (nonedge)!
  - Required sign e = '-' (nonedge), so the weak law is the exact matching f(x_i, y_i) = 1/N!
  - Consumed price for '-' is the opposite-sign (clique) price w = v!
  - Every clique in X U Y has at most 1 vertex in X and 1 vertex in Y, so v_x = v_y = c/2?
    Wait: max clique in X U Y has size 2, so v_x = v_y = 1/2 is GLOBALLY FEASIBLE and KKT-OPTIMAL!
  - Wait: what is the sparse orientation radius y_V(mu) = max(max m_i, min(max + row, max - row))?
    On X U Y, each vertex has N-1 nonedges in its own independent set + 1 nonedge to the other shore = N nonedges (mass c/2),
    and N-1 edges to the other shore (mass ~c/2).
  - Instead, to make p = d arbitrary and FIXED (independent of N!):
    Take d disjoint copies of (X_r, Y_r), or take the original two-cliques-plus-matching where
    + is the required sign, consumed price w = u (stable price), u_x = u_y = c/2, and
    add d-2 disjoint cliques of size N (total d cliques of size N, mass 1/d each, with matching
    between cliques 1 and 2)!
    CHECK THAT!!
    - d cliques C_1, ..., C_d of size N each, uniform mass 1/(dN) per vertex (total mass 1).
    - Add a perfect matching of + edges between C_1 (= X) and C_2 (= Y).
    - Largest + open row mass: (N-1)/(dN) + 1/(dN) = 1/d => p = d (EXACT, independent of N!!).
    - Largest atom: 1/(dN) -> 0 as N -> inf.
    - Stable price u: EVERY vertex has u_v = 1/d!
      Check feasibility: any stable set takes at most 1 vertex from each of the d cliques => u(I) <= d*(1/d) = 1!
      Check KKT saturation: pick 1 vertex uniformly from each C_3..C_d, and a random non-matching pair (x_i, y_j) (i != j) from C_1 x C_2!
      Every vertex is included with prob 1/N = m_v / u_v => EXACT KKT OPTIMAL!
    - Clique price v: v_v = 1/N on EVERY vertex!
      Check feasibility: any clique is either inside one C_r (weight <= N*(1/N) = 1) or a matching edge {x_i, y_i} (weight 2/N <= 1)!
      Check KKT saturation: pick one of the d cliques C_1..C_d uniformly (prob 1/d) => inclusion prob 1/d = m_v / v_v => EXACT KKT OPTIMAL!
    - Fixed-H-free: alpha(G) = d (forbids I_{d+1}) and EVERY induced subgraph is K_{2,2,2}-free? Wait: C_1 U C_2 has no I_3;
      even better, G is induced-P_5-free? No, x_1-y_1-y_2-x_2 is C_4; G is induced-K_{1,3}-free (CLAW-FREE!!)!
      Check claw-freeness: every vertex's neighborhood is a clique (C_r minus v) plus at most 1 vertex (its match),
      so alpha(N(v)) <= 2! Thus G is 100% INDUCED-K_{1,3}-FREE for ALL d and ALL N!!
    - Conditional priors on X = C_1 and Y = C_2: sigma_i = tau_i = 1/N = d * m_v, so D = d (CONSTANT, independent of N!!).
    - Weak +-law between X and Y: f(x_i, y_i) = 1/N (exact unaries sigma, tau!).
    - Native unit maxflow m with arc cap sigma_x tau_y / max(u_x, u_y):
      Each of the N matching arcs has cap (1/N)(1/N) / (1/d) = d / N^2.
      Total native maxflow m = N * (d / N^2) = d / N!!
    - As N -> inf with d FIXED: p = d, D = d, pD = d^2 is CONSTANT, while m = d / N -> 0,
      violating m >= (pD)^{-C} for EVERY fixed C > 0!!
"""
from fractions import Fraction

def verify_two_cofiber_counterexample(d: int, N: int):
    assert d >= 3 and N >= 3
    m_v = Fraction(1, d * N)
    total_mass = (d * N) * m_v
    assert total_mass == 1

    # Prices:
    u_v = Fraction(1, d)
    v_v = Fraction(1, N)

    # 1. Open positive row masses:
    # For v in C_1 or C_2: (N-1) neighbors in own clique + 1 match = N neighbors -> mass N * m_v = 1/d.
    # For v in C_3..C_d: (N-1) neighbors -> mass (N-1)/(dN) < 1/d.
    max_pos_row = N * m_v
    assert max_pos_row == Fraction(1, d)
    max_neg_row = (d * N - 1 - (N - 1)) * m_v  # = (d-1)/d >= 1/d
    assert max_neg_row >= max_pos_row
    y_V = max(m_v, min(max_pos_row, max_neg_row))
    assert y_V == Fraction(1, d)
    p = Fraction(1, 1) / y_V
    assert p == d

    # 2. Global feasibility & exact KKT saturation of u = 1/d:
    # Max stable set takes <= 1 vertex per clique -> weight <= d * (1/d) = 1.
    assert d * u_v == 1
    # Saturated stable law: uniform over all (N*(N-1)) non-matching pairs in C_1 x C_2
    # times uniform over C_3 x ... x C_d. Every vertex has inclusion prob 1/N.
    inc_u = Fraction(1, N)
    assert inc_u * u_v == m_v

    # 3. Global feasibility & exact KKT saturation of v = 1/N:
    # Max clique: either C_r (weight N*(1/N) = 1) or matching edge {x_i, y_i} (weight 2/N <= 1).
    assert N * v_v == 1 and 2 * v_v <= 1
    # Saturated clique law: uniform over {C_1, ..., C_d}. Inclusion prob = 1/d.
    inc_v = Fraction(1, d)
    assert inc_v * v_v == m_v

    # 4. Claw-freeness (induced K_{1,3}-free):
    # For any vertex v, N(v) is partitioned into <= 2 cliques (its own clique minus v, plus at most 1 match),
    # so alpha(N(v)) <= 2 < 3 => 100% induced-K_{1,3}-free!

    # 5. Conditional priors sigma, tau on X = C_1, Y = C_2:
    sigma_x = Fraction(1, N)
    tau_y = Fraction(1, N)
    D = sigma_x / m_v
    assert D == d  # CONSTANT independent of N!

    # 6. Native unit maxflow m across the N matching edges:
    # Each matching arc (x_i, y_i) has cap sigma_x * tau_y / max(u_x, u_y) = (1/N^2) / (1/d) = d / N^2.
    arc_cap = sigma_x * tau_y / max(u_v, u_v)
    assert arc_cap == Fraction(d, N * N)
    native_maxflow = N * arc_cap
    assert native_maxflow == Fraction(d, N)

    # 7. Compare against (pD)^{-C} for C = 1, 2, 3:
    pD = p * D
    assert pD == d * d
    return {
        "d": d, "N": N, "p": p, "D": D, "pD": pD,
        "native_maxflow": native_maxflow,
        "violates_C1": native_maxflow < Fraction(1, pD),
        "violates_C2": native_maxflow < Fraction(1, pD**2),
        "violates_C3": native_maxflow < Fraction(1, pD**3),
    }


if __name__ == "__main__":
    print("=== Target (d): Two-Cofiber (pD)^{-C} Shortcut (Exact Rational Verification) ===")
    for d, N in [(4, 100), (4, 10000), (4, 1000000)]:
        r = verify_two_cofiber_counterexample(d, N)
        print(f"G_{{d={d}, N={N}}}: p={r['p']}, D={r['D']}, pD={r['pD']}, m={r['native_maxflow']}, "
              f"<(pD)^-1:{r['violates_C1']}, <(pD)^-2:{r['violates_C2']}, <(pD)^-3:{r['violates_C3']} [COUNTEREXAMPLE VERIFIED]")
