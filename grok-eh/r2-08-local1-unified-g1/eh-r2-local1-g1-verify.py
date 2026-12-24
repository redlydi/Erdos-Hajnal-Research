#!/usr/bin/env python3
"""
Exact verification suite for Round 2 Stage 2 — Direct Mathematical Attack on Glue Lemma G1.
Checks:
  1. Exact clipping lemma: log E[min(r, R)] >= -G*(1 + 4/(e*R)) for E[r] <= 1, G = -E[log r], R >= 4.
  2. Theorem G1-1 (Robust 3-Block Rank-Product Sub-Additivity) in exact fractions.Fraction arithmetic
     for both s_Y = e and s_Y = -e (5,000 trials each), plus sharpness at 1/3.
  3. Theorem G1-3 (Case A Obstructions):
     - C5-free split-blowup with 50/50 splitter x' and cross-density ~1/2 (50 trials, 0 C5s).
     - House-free twin-edge blowup with 50/50 splitter x' and cross-density ~1/2 (50 trials, 0 Houses).
"""
import math
import random
from fractions import Fraction
from itertools import combinations

rng = random.Random(20261224)

# --- Check 1: Clipping Lemma ---
clip_violations = 0
for _ in range(10000):
    k = rng.randint(2, 10)
    weights = [rng.random() + 0.01 for _ in range(k)]
    sw = sum(weights)
    probs = [w / sw for w in weights]
    raw_r = [math.exp(rng.uniform(-4.0, 4.0)) for _ in range(k)]
    mean_r = sum(p * r for p, r in zip(probs, raw_r))
    scale = rng.uniform(0.5, 1.0) / mean_r
    r_vals = [r * scale for r in raw_r]  # E[r] <= 1
    G = -sum(p * math.log(r) for p, r in zip(probs, r_vals))
    R = rng.uniform(4.0, 50.0)
    mean_rbar = sum(p * min(r, R) for p, r in zip(probs, r_vals))
    lhs = math.log(mean_rbar)
    rhs = -G * (1.0 + 4.0 / (math.e * R))
    if lhs < rhs - 1e-12:
        clip_violations += 1
print(f"[Check 1] Clipping lemma (10,000 trials): violations={clip_violations}")

# --- Check 2: Theorem G1-1 (Exact Fraction Arithmetic) ---
def rand_frac(num_max=100, den=1000):
    return Fraction(rng.randint(0, num_max), den)

g11_same_violations = 0
for _ in range(5000):
    e1, e2, e3 = rand_frac(200, 1000), rand_frac(200, 1000), rand_frac(200, 1000)
    a1 = Fraction(rng.randint(0, 1000), 1000) * (1 + e1)
    a2 = (1 + e1) - a1
    a3 = Fraction(rng.randint(0, 1000), 1000)
    w3 = Fraction(rng.randint(0, 1000), 1000)
    w1 = max(Fraction(0), 1 + e2 - w3)
    w2 = max(Fraction(0), 1 + e3 - w3)
    lhs = a1 * w1 + a2 * w2 + a3 * w3
    rhs = (1 + e1) * (1 + max(e2, e3))
    if lhs > rhs:
        g11_same_violations += 1

g11_opp_violations = 0
for _ in range(5000):
    e1, e2, e3 = rand_frac(200, 1000), rand_frac(200, 1000), rand_frac(200, 1000)
    a2 = Fraction(rng.randint(0, 1000), 1000)
    a1 = max(Fraction(0), 1 + e1 - a2)
    a3 = max(Fraction(0), 1 + e3 - a2)
    w1 = Fraction(rng.randint(0, 1000), 1000) * (1 + e2)
    w3 = (1 + e2) - w1
    w2 = Fraction(rng.randint(0, 1000), 1000)
    lhs = a1 * w1 + a2 * w2 + a3 * w3
    rhs = (1 + max(e1, e3)) * (1 + e2)
    if lhs > rhs:
        g11_opp_violations += 1

# Sharpness witness at e1=e2=e3=0:
sharp_val = Fraction(1,2)*Fraction(2,3) + Fraction(1,2)*Fraction(2,3) + Fraction(1)*Fraction(1,3)
assert sharp_val == Fraction(1, 1)
print(f"[Check 2] Theorem G1-1 exact Fraction (5,000 + 5,000 trials): s_Y=e violations={g11_same_violations}, s_Y=-e violations={g11_opp_violations}, sharpness=1/3+1/3+1/3={sharp_val}")

# --- Check 3: Case A Obstructions (C5 and House) ---
def has_induced_C5(adj, n):
    for comb in combinations(range(n), 5):
        degs = [0]*5
        edges = 0
        for i in range(5):
            for j in range(i+1, 5):
                if adj[comb[i]][comb[j]]:
                    degs[i] += 1; degs[j] += 1; edges += 1
        if edges == 5 and all(d == 2 for d in degs):
            return True
    return False

def has_induced_house(adj, n):
    for comb in combinations(range(n), 5):
        degs = [0]*5
        edges = 0
        for i in range(5):
            for j in range(i+1, 5):
                if adj[comb[i]][comb[j]]:
                    degs[i] += 1; degs[j] += 1; edges += 1
        if edges == 6 and sorted(degs) == [2, 2, 2, 3, 3]:
            d3 = [comb[i] for i in range(5) if degs[i] == 3]
            if adj[d3[0]][d3[1]]:
                return True
    return False

c5_v, house_v = 0, 0
c5_d, house_d = [], []
for _ in range(50):
    kA, kB = 4, 4
    n = 1 + 2*kA + 2*kB
    adj = [[0]*n for _ in range(n)]
    for u in range(1, 1 + 2*kA):
        adj[0][u] = adj[u][0] = 1
    for a1 in range(kA):
        for a2 in range(a1+1, kA):
            for u in (1+2*a1, 2+2*a1):
                for v in (1+2*a2, 2+2*a2):
                    adj[u][v] = adj[v][u] = 1
    baseB = 1 + 2*kA
    for b in range(kB):
        adj[baseB+2*b][baseB+2*b+1] = adj[baseB+2*b+1][baseB+2*b] = 1
    ce = 0
    for a in range(kA):
        for b in range(kB):
            if rng.random() < 0.5:
                ce += 4
                for u in (1+2*a, 2+2*a):
                    for v in (baseB+2*b, baseB+2*b+1):
                        adj[u][v] = adj[v][u] = 1
    c5_d.append(ce / (4*kA*kB))
    if has_induced_C5(adj, n):
        c5_v += 1

for _ in range(50):
    kA, kB = 4, 4
    n = 1 + 2*kA + 2*kB
    adj = [[0]*n for _ in range(n)]
    for u in range(1, 1 + 2*kA):
        adj[0][u] = adj[u][0] = 1
    for a in range(kA):
        adj[1+2*a][2+2*a] = adj[2+2*a][1+2*a] = 1
    baseB = 1 + 2*kA
    for b in range(kB):
        adj[baseB+2*b][baseB+2*b+1] = adj[baseB+2*b+1][baseB+2*b] = 1
    ce = 0
    for a in range(kA):
        for b in range(kB):
            if rng.random() < 0.5:
                ce += 4
                for u in (1+2*a, 2+2*a):
                    for v in (baseB+2*b, baseB+2*b+1):
                        adj[u][v] = adj[v][u] = 1
    house_d.append(ce / (4*kA*kB))
    if has_induced_house(adj, n):
        house_v += 1

print(f"[Check 3a] C5-free split-blowup (50 trials): violations={c5_v}, avg_cross_density={sum(c5_d)/len(c5_d):.3f}")
print(f"[Check 3b] House-free twin-edge blowup (50 trials): violations={house_v}, avg_cross_density={sum(house_d)/len(house_d):.3f}")
assert clip_violations == 0 and g11_same_violations == 0 and g11_opp_violations == 0 and c5_v == 0 and house_v == 0
print("ALL CHECKS PASSED.")
