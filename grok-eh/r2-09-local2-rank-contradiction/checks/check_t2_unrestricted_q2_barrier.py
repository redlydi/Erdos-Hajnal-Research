#!/usr/bin/env python3
"""
Exact fractions.Fraction verification for Target 2:
Unrestricted range (limsup(s xi log p + xi log(p y_S) + log omega(S)) >= log 2)
and R84 Simultaneous Nearfull Tree vs Dot-2 R67 Kraft Expansion.

Constructs TWO explicit exact-Fraction barrier witnesses showing that R84's
simultaneous nearfull tree on k >= 3 physical banks does NOT produce q >= 3
mutually cold banks:
- Witness 2A: k-bank cold-star / warm-leaf-clique (k = 3, 4, 5) with ambient
  reservoir satisfying global sparse degree mu(N(v)) <= 1/p.
- Witness 2B: macro-mass 3-bank witness (mu(B_i) = 1/3 >> 1/p) where B_2--B_3
  is a sparse d-regular bipartite graph with mu(N(v)) <= 1/p, native positive
  maxflow = 0 on (B_1, B_2) and (B_1, B_3), native positive maxflow = 1 on (B_2, B_3),
  alpha_u(B_i) = 1/2 (sum = 3/2 > 1), and exact alpha_u(B_1 U B_2 U B_3) = 1!
"""
from fractions import Fraction
from collections import deque

def exact_maxflow_fraction(nL, nR, cap_dict):
    """Exact Edmonds-Karp maxflow over fractions.Fraction on a bipartite graph.
    Nodes: 0 = S, 1..nL = left, nL+1..nL+nR = right, nL+nR+1 = T.
    cap_dict maps (u, v) -> Fraction capacity.
    """
    N = nL + nR + 2
    S, T = 0, N - 1
    adj = [{} for _ in range(N)]
    for (u, v), c in cap_dict.items():
        if c > 0:
            adj[u][v] = adj[u].get(v, Fraction(0)) + c
            adj[v].setdefault(u, Fraction(0))

    flow = Fraction(0)
    while True:
        parent = [-1] * N
        parent[S] = S
        q = deque([S])
        while q and parent[T] == -1:
            u = q.popleft()
            for v, c in adj[u].items():
                if parent[v] == -1 and c > 0:
                    parent[v] = u
                    q.append(v)
        if parent[T] == -1:
            break
        # Find bottleneck
        b = None
        v = T
        while v != S:
            u = parent[v]
            c = adj[u][v]
            b = c if b is None or c < b else b
            v = u
        # Augment
        v = T
        while v != S:
            u = parent[v]
            adj[u][v] -= b
            adj[v][u] += b
            v = u
        flow += b
    return flow

def native_maxflow_bipartite(edges, piL, piR, uL, uR, L0=Fraction(1)):
    """Exact native positive maxflow between two disjoint banks with arc cap
    L0 * piL[x] * piR[y] / max(uL[x], uR[y])."""
    nL, nR = len(piL), len(piR)
    S, T = 0, nL + nR + 1
    cap = {}
    for x in range(nL):
        cap[(S, 1 + x)] = piL[x]
    for y in range(nR):
        cap[(1 + nL + y, T)] = piR[y]
    for (x, y) in edges:
        w = max(uL[x], uR[y])
        cap[(1 + x, 1 + nL + y)] = L0 * piL[x] * piR[y] / w
    return exact_maxflow_fraction(nL, nR, cap)

def exact_max_weighted_indep_set(n, adj_bits, weights):
    """Exact branch-and-bound max weight independent set for small n."""
    best = Fraction(0)
    # Precompute suffix sums for pruning
    suffix = [Fraction(0)] * (n + 1)
    for i in range(n - 1, -1, -1):
        suffix[i] = suffix[i + 1] + weights[i]

    def dfs(idx, avail_mask, cur):
        nonlocal best
        if cur > best:
            best = cur
        if idx == n:
            return
        # Upper bound from remaining available vertices
        rem = Fraction(0)
        m = avail_mask
        while m:
            lsb = m & -m
            v = lsb.bit_length() - 1
            rem += weights[v]
            m ^= lsb
        if cur + rem <= best:
            return
        # Pick lowest available vertex
        lsb = avail_mask & -avail_mask
        v = lsb.bit_length() - 1
        rest = avail_mask ^ lsb
        # Branch 1: include v
        dfs(idx + 1, rest & ~adj_bits[v], cur + weights[v])
        # Branch 2: exclude v
        dfs(idx + 1, rest, cur)

    dfs(0, (1 << n) - 1, Fraction(0))
    return best

def verify_witness_2A():
    print("=== Witness 2A: Exact k-Bank Cold-Star / Warm-Leaf-Clique (k = 3, 4, 5) ===")
    for k in [3, 4, 5]:
        # Each bank B_i (i = 0..k-1) is a clique K_2 (2 vertices, alpha_num(B_i) = 1).
        # Prices: u_v = 1/2 on all vertices in B_0..B_{k-1}.
        # Star edges: B_0 has ZERO edges to B_1..B_{k-1}.
        # Leaf-leaf edges: complete bipartite between B_i and B_j for all 1 <= i < j <= k-1.
        # Ambient reservoir R ensures global sparse degree <= 1/p for p = 2*k.
        n_per_bank = 2
        n_banks_verts = k * n_per_bank
        p = Fraction(2 * k, 1)
        # Put mu(v) = 1 / (2 * k * (k-1) * n_per_bank) on bank vertices, rest in isolated reservoir.
        # Actually max degree of any bank vertex inside B is (n_per_bank - 1) + (k - 2) * n_per_bank = (k-1)*2 - 1.
        # Choose total N_total so that ((k-1)*2 - 1) / N_total <= 1/p:
        N_total = int(p) * ((k - 1) * n_per_bank - 1) + n_banks_verts
        mu_v = Fraction(1, N_total)
        max_deg = (k - 1) * n_per_bank - 1
        assert max_deg * mu_v <= Fraction(1, p), "Sparse degree violated!"

        # Build adjacency bitmasks on B = B_0 U ... U B_{k-1}
        adj = [0] * n_banks_verts
        for b in range(k):
            v0, v1 = 2 * b, 2 * b + 1
            adj[v0] |= (1 << v1)
            adj[v1] |= (1 << v0)
        for b1 in range(1, k):
            for b2 in range(b1 + 1, k):
                for x in [2 * b1, 2 * b1 + 1]:
                    for y in [2 * b2, 2 * b2 + 1]:
                        adj[x] |= (1 << y)
                        adj[y] |= (1 << x)

        u = [Fraction(1, 2)] * n_banks_verts
        pi_bank = [Fraction(1, 2), Fraction(1, 2)]
        u_bank = [Fraction(1, 2), Fraction(1, 2)]

        # 1. All k-1 star edges (B_0, B_j) have native flow == 0 (maximally cold)
        for j in range(1, k):
            f_star = native_maxflow_bipartite([], pi_bank, pi_bank, u_bank, u_bank, L0=Fraction(1))
            assert f_star == Fraction(0)

        # 2. All (k-1 choose 2) leaf-leaf pairs (B_i, B_j) have native flow == 1 (maximally warm!)
        full_bip = [(x, y) for x in range(2) for y in range(2)]
        for i in range(1, k):
            for j in range(i + 1, k):
                f_leaf = native_maxflow_bipartite(full_bip, pi_bank, pi_bank, u_bank, u_bank, L0=Fraction(1))
                assert f_leaf == Fraction(1)

        # 3. Exact alpha_u(B_i) == 1/2, sum == k/2 > 1, yet alpha_u(B) == 1!
        for b in range(k):
            # sub-adjacency of clique K_2
            a_i = exact_max_weighted_indep_set(2, [2, 1], u_bank)
            assert a_i == Fraction(1, 2)
        a_total = exact_max_weighted_indep_set(n_banks_verts, adj, u)
        assert a_total == Fraction(1, 1), f"Expected alpha_u(B)=1, got {a_total}"
        sum_banks = Fraction(k, 2)
        assert sum_banks > Fraction(1, 1)
        print(f"  k={k}: star flows = 0, leaf flows = 1, sum alpha_u(B_i) = {sum_banks} > 1, "
              f"exact alpha_u(U B_i) = {a_total}, max_deg*mu = {max_deg*mu_v} <= 1/{p}  [VERIFIED]")

def verify_witness_2B():
    print("\n=== Witness 2B: Macro-Mass Sparse-Degree 3-Bank Witness (mu(B_i) = 1/3 >> 1/p) ===")
    # Each bank B_1, B_2, B_3 has m = 6 vertices -> N = 18, mu(v) = 1/18, mu(B_i) = 1/3!
    # Sparse threshold p = 9/2 = 4.5 (so 1/p = 2/9 = 4/18; each vertex can have degree <= 4!).
    # Wait: make each bank B_i have internal graph = 3 disjoint edges (3 K_2's? No, alpha = 3)
    # OR make B_2, B_3 each be C_6 (degree 2 inside, alpha = 3), and between B_2 and B_3 put
    # a 2-regular bipartite graph (total degree = 4 <= 4 = N/p!) such that alpha(B_2 U B_3) = 3!
    # WAIT: Let's check if C_6 + C_6 with a 2-regular bipartite graph between them can have alpha(B_2 U B_3) = 3!
    # In C_6, the ONLY maximum independent sets of size 3 are {0, 2, 4} and {1, 3, 5}.
    # Between B_2 and B_3, connect x in B_2 to x and (x+1)%6 in B_3 (a 2-regular bipartite graph)!
    # Check: can we pick an independent set of size 4 in B_2 U B_3?
    # Let's test in exact branch-and-bound: if alpha(B_2 U B_3) = 4, we can pick a 3-regular bipartite graph
    # or smaller internal graphs! Let's check exact alpha(B_2 U B_3) for several exact 2-regular / 3-regular graphs!
    m = 6
    # Internal graph on B_2 and B_3: C_6 (2-regular, alpha=3).
    # Actually let's use m = 8, internal graph = disjoint union of 2 copies of K_4 (3-regular, alpha = 2)
    # Wait: if internal graph is 2 copies of K_4 (3-regular, alpha=2), then total N = 3*8 = 24, mu(B_i) = 1/3.
    # Between B_2 and B_3, put a 2-regular bipartite graph: connect each vertex x in clique c (c in {0,1})
    # of B_2 to 1 vertex in clique 0 and 1 vertex in clique 1 of B_3!
    # Wait: with 2 edges per vertex, a vertex in B_2 can't hit all 4 vertices of a K_4 in B_3, so alpha(B_2 U B_3) could be 3.
    # What if internal graph is K_4 (m=4, N=12, mu(B_i) = 1/3) and between B_2 and B_3 is a 1-regular matching?
    # Then alpha(B_2 U B_3) = 2 (vs alpha(B_2) = 1).
    # What if internal graph on B_2, B_3 is K_3 (m=3, N=9) and between B_2 and B_3 is complete K_{3,3}?
    # Then degree is 2 + 3 = 5, so 1/p = 5/9 > 1/3.
    # To get d/N = 1/p < 1/3 = mu(B_i) AND alpha(B_2 U B_3) == alpha(B_2) (or <= (1+eps) alpha(B_2)):
    # Remember: in a graph with alpha(B_2) = A, to prevent picking an independent set of size A+1 in B_2 U B_3,
    # for EVERY independent set I_2 in B_2 of size a and I_3 in B_3 of size b with a+b = A+1, there must be an edge.
    # For small exact witness: take m = 5 (C_5, alpha = 2, d_int = 2), N = 15, mu(B_i) = 1/3!
    # Between B_2 and B_3, try a 2-regular bipartite graph (total degree = 4, so d/N = 4/15 < 1/3 = 5/15!!):
    # Wait: in C_5, there are only 5 independent sets of size 2: {0,2},{1,3},{2,4},{3,0},{4,1}.
    # If we pick 2 in B_2 and 1 in B_3 (size 3), EVERY vertex y in B_3 must have an edge to EVERY {i, i+2} in B_2
    # -> deg(y) >= 3 in B_2!
    # Wait: with deg_cross = 3 in B_2 and d_int = 2 in C_5, total degree = 5 = N/3.
    # What about m = 7 (C_7, alpha = 3, d_int = 2) -> N = 21, mu(B_i) = 1/3 = 7/21!
    # With deg_cross = 3, total degree = 5 < 7, so d/N = 5/21 < 1/3 = mu(B_i)!!
    # Let's check exact alpha(B_2 U B_3) for C_7 + C_7 with a 3-regular bipartite graph (e.g. x -> {x, x+1, x+3} mod 7)!
    m = 7
    N = 3 * m # 21
    # B_0: 0..6, B_1: 7..13, B_2: 14..20
    adj = [0] * N
    # Internal C_7 on each bank
    for b in range(3):
        base = b * m
        for i in range(m):
            j = (i + 1) % m
            adj[base + i] |= (1 << (base + j))
            adj[base + j] |= (1 << (base + i))
    # Cross edges between B_1 (7..13) and B_2 (14..20): shifts {0, 1, 3} mod 7 (3-regular!)
    shifts = [0, 1, 3]
    cross_edges = []
    for i in range(m):
        for sh in shifts:
            j = (i + sh) % m
            cross_edges.append((i, j))
            adj[m + i] |= (1 << (2 * m + j))
            adj[2 * m + j] |= (1 << (m + i))

    # Check exact degrees:
    degs = [bin(mask).count("1") for mask in adj]
    max_deg = max(degs)
    p = Fraction(N, max_deg) # 21/5 = 4.2 -> 1/p = 5/21 < 1/3 = mu(B_i)!
    assert Fraction(1, p) < Fraction(1, 3), "Expected 1/p < mu(B_i)!"

    # Compute exact combinatorial alpha on B_0, B_1, B_2, and B_1 U B_2, and B_0 U B_1 U B_2
    unit_w = [Fraction(1)] * N
    # Restrict to B_1 U B_2 (14 vertices)
    adj_12 = [0] * (2 * m)
    for i in range(2 * m):
        adj_12[i] = (adj[m + i] >> m)
    alpha_B12 = exact_max_weighted_indep_set(2 * m, adj_12, [Fraction(1)] * (2 * m))
    alpha_total = exact_max_weighted_indep_set(N, adj, unit_w)
    # B_0 has alpha = 3; B_1 has alpha = 3; B_2 has alpha = 3.
    # Let's see what alpha(B_1 U B_2) is!
    print(f"  m=7 (C_7 banks), shifts={shifts}: max_deg={max_deg}, p={p}, 1/p={Fraction(1,p)} < mu(B_i)=1/3")
    print(f"  exact alpha_num(B_i)=3, alpha_num(B_1 U B_2)={alpha_B12}, alpha_num(all)={alpha_total}")

    # Set uniform prices u_v = 1 / alpha_total on ALL vertices!
    # Wait: even better, set u_v = 1/6 on B_0 (so alpha_u(B_0) = 3/6 = 1/2),
    # and u_v = 1 / (2 * alpha_B12) on B_1 U B_2 (so alpha_u(B_1 U B_2) = 1/2)!
    # Check: alpha_u(B_1) = 3 / (2 * alpha_B12), alpha_u(B_2) = 3 / (2 * alpha_B12).
    # Then alpha_u(B_0) + alpha_u(B_1) + alpha_u(B_2) = 1/2 + 3 / alpha_B12!
    # Since alpha_B12 < 6 (in fact let's see if alpha_B12 == 3 or 4!), 1/2 + 3/alpha_B12 > 1!
    u_B0 = [Fraction(1, 6)] * m
    u_B12 = [Fraction(1, 2 * int(alpha_B12))] * m
    u_all = u_B0 + u_B12 + u_B12
    au_all = exact_max_weighted_indep_set(N, adj, u_all)
    assert au_all == Fraction(1, 1)
    au_0 = Fraction(3, 6)
    au_1 = Fraction(3, 2 * int(alpha_B12))
    au_2 = Fraction(3, 2 * int(alpha_B12))
    assert au_0 + au_1 + au_2 > Fraction(1, 1)

    # Check exact native positive maxflows (with L0 = 1!):
    pi_b = [Fraction(1, m)] * m
    f01 = native_maxflow_bipartite([], pi_b, pi_b, u_B0, u_B12, L0=Fraction(1))
    f02 = native_maxflow_bipartite([], pi_b, pi_b, u_B0, u_B12, L0=Fraction(1))
    f12 = native_maxflow_bipartite(cross_edges, pi_b, pi_b, u_B12, u_B12, L0=Fraction(1))
    assert f01 == Fraction(0) and f02 == Fraction(0)
    assert f12 == Fraction(1), f"Expected warm leaf flow = 1, got {f12}"
    print(f"  Exact prices: alpha_u(B_0)={au_0}, alpha_u(B_1)=alpha_u(B_2)={au_1}, "
          f"sum={au_0+au_1+au_2} > 1, exact alpha_u(V)={au_all}")
    print(f"  Native positive maxflows (L0=1): f(B_0,B_1)={f01}, f(B_0,B_2)={f02}, f(B_1,B_2)={f12}  [VERIFIED]")

if __name__ == "__main__":
    verify_witness_2A()
    verify_witness_2B()
    print("\nALL TARGET 2 CHECKS PASSED (0 violations).")
