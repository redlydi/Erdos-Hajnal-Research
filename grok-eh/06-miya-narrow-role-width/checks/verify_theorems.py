
import itertools
import numpy as np

def has_induced_cycle(adj, k):
    n = len(adj)
    for verts in itertools.combinations(range(n), k):
        # check if induced subgraph on verts is C_k (every vertex has degree 2 and connected)
        degs = [sum(adj[u][v] for v in verts if v != u) for u in verts]
        if all(d == 2 for d in degs):
            # check connected
            visited = {verts[0]}
            stack = [verts[0]]
            while stack:
                u = stack.pop()
                for v in verts:
                    if v not in visited and adj[u][v]:
                        visited.add(v)
                        stack.append(v)
            if len(visited) == k:
                return True
    return False

def cartesian_P3(adj):
    n = len(adj)
    # 3 layers: 0..n-1 (A), n..2n-1 (B), 2n..3n-1 (C)
    N = 3 * n
    G = [[0]*N for _ in range(N)]
    for layer in range(3):
        off = layer * n
        for i in range(n):
            for j in range(n):
                G[off+i][off+j] = adj[i][j]
    for i in range(n):
        G[i][n+i] = G[n+i][i] = 1
        G[n+i][2*n+i] = G[2*n+i][n+i] = 1
    return G

# 1. Test C_5-free G_0 (n=5,6): verify G_0 box P_3 is ALWAYS C_5-free!
rng = np.random.default_rng(2026)
c5_tested = 0
c5_violations = 0
for _ in range(200):
    n = 6
    A = [[0]*n for _ in range(n)]
    p = rng.uniform(0.2, 0.8)
    for i in range(n):
        for j in range(i+1, n):
            if rng.random() < p:
                A[i][j] = A[j][i] = 1
    if not has_induced_cycle(A, 5):
        c5_tested += 1
        GP3 = cartesian_P3(A)
        if has_induced_cycle(GP3, 5):
            c5_violations += 1

print(f"C5-free G_0 (n=6) tested: {c5_tested}, violations in G_0 box P_3: {c5_violations}")

# 2. Test C_5 in G_0 => C_7 in G_0 box P_3:
C5 = [[0]*5 for _ in range(5)]
for i in range(5):
    C5[i][(i+1)%5] = C5[(i+1)%5][i] = 1
GP3_C5 = cartesian_P3(C5)
print(f"C5 box P_3 has induced C7: {has_induced_cycle(GP3_C5, 7)}")
print(f"C5 box P_3 has induced C5: {has_induced_cycle(GP3_C5, 5)}")

# 3. Verify Theorem I algebraic inequalities on 10,000 random R35 parameters:
ok = 0
for _ in range(10000):
    s = 10**(-rng.uniform(2.5, 5.0))
    xi = s * rng.uniform(10, 1000) # s/xi -> 0
    p = 10**(rng.uniform(3, 8))
    b = 10**(-rng.uniform(0.5, 30.0))
    r = rng.uniform(1e-6, 0.5)
    z = b**s
    lam = z * r / (16 * (16/z)**7) # larger bank lambda_l
    Z_minus_1 = 0.5 * lam # lower bound on Z - 1
    Theta = rng.uniform(0, 1.0 / (16 * p))
    # Bernoulli bound: (1 + p * lam * Theta)^(xi / (s + xi)) <= 1 + (xi / (s + xi)) * p * lam * Theta
    lhs = (1.0 + p * lam * Theta)**(xi / (s + xi)) - 1.0
    rhs = (xi / (s + xi)) * p * lam * Theta
    assert lhs <= rhs + 1e-15
    assert rhs <= 0.25 * Z_minus_1 + 1e-15
    ok += 1
print(f"Theorem I Bernoulli/excess checks passed: {ok}/10000")
