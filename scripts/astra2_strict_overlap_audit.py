"""Finite audit of the Astra2 CP01-03 arguments. Requires NumPy and SciPy.

These checks concern identities and the reduced diagnostic, not existence
of any R35 optimizer or the general Strict Overlap conclusion.
"""
from fractions import Fraction as F
from itertools import product
from random import Random

import numpy as np
from scipy.optimize import linprog


def positive(rng, n):
    return F(rng.randint(1, n), n)


def prior(rng, n):
    nums = [rng.randint(1, 17) for _ in range(n)]
    return [F(i, sum(nums)) for i in nums]


def kernel(rng, source, target, weights, scale):
    output = []
    for c in source:
        row = [rng.randint(0, 1) * positive(rng, 5) * w / (scale * max(c, d))
               for d, w in zip(target, weights)]
        output.append([a / max(1, sum(row)) for a in row])
    return output


def check_costs(rng):
    # CP02 (7), with the flat transport envelope enlarged to b_W = 1.
    nx, ny, na = 4, 5, 4
    ref_x, ref_y, tau = [prior(rng, n) for n in (nx, ny, na)]
    w, ell = positive(rng, 5), positive(rng, 6)
    u, v, z = [[positive(rng, 16) for _ in range(n)] for n in (nx, ny, na)]
    edge = kernel(rng, u, v, ref_y, F(1))
    marker = kernel(rng, v, z, tau, ell)
    for j in range(na):
        total = sum(ref_y[l] * marker[l][j] for l in range(ny))
        for l in range(ny):
            marker[l][j] /= max(1, total * ell * w / tau[j])

    for i, j in product(range(nx), range(na)):
        entries = [edge[i][l] * marker[l][j] for l in range(ny)]
        norm = sum(entries)
        upper = 1 / (ell * w * max(u[i], z[j]))
        assert norm <= tau[j] * upper
        mass, inventory = F(), F()
        for l, value in enumerate(entries):
            if value:
                allowance = w * ref_y[l] / v[l]
                cost = max(1, norm / tau[j], value / (allowance * tau[j]))
                assert cost <= upper
                mass += value / cost
                inventory += allowance
        assert mass <= tau[j] * min(1, inventory)
    assert sum(ref_x) == 1
    return nx * na


def check_blocker(rng):
    # CP02 (6). Optimize mixture and paid mass, then the dual history field.
    h, n = 7, 9
    cap = np.array([float(i) for i in prior(rng, h)]) * 1.35
    trials = np.array([[float(rng.randint(0, 1) * i) for i in prior(rng, h)]
                       for _ in range(n)])
    inequalities = np.vstack([np.column_stack([-trials.T, np.eye(h)]),
                              np.column_stack([np.zeros((h, n)), np.eye(h)])])
    primal = linprog(np.r_[np.zeros(n), -np.ones(h)], A_ub=inequalities,
                     b_ub=np.r_[np.zeros(h), cap],
                     A_eq=[np.r_[np.ones(n), np.zeros(h)]], b_eq=[1],
                     method="highs")
    dual = linprog(np.r_[cap, 1], A_ub=np.column_stack([-trials, -np.ones(n)]),
                   b_ub=-trials.sum(axis=1), bounds=[(0, 1)] * h + [(0, None)],
                   method="highs")
    assert primal.success and dual.success
    gap = abs(primal.fun + dual.fun)
    assert gap < 1e-8
    blocked = dual.x[:h] >= 0.5
    assert cap[blocked].sum() <= 2 * dual.fun + 1e-8
    assert np.all(trials[:, ~blocked].sum(axis=1) <= 2 * dual.fun + 1e-8)
    return gap


def word(label, a, b):
    if label[0] == "Q":
        return 3
    if label[0] == "X":
        return 0
    return 2 * int(label[2] == a) + int(label[3] == b)


def check_centers(p, n):
    # CP03. Include the same fiber in the row, allowing internal neighbors.
    # Such labels have the same marker word and cannot add a private word.
    rows = {}
    for l, i, j in product(range(p), range(n), range(n)):
        x, y = ("X", l, i, j), ("Y", l, i, j)
        rows[x] = {x, ("Q", l), ("Y", l, i, (j+1) % n), ("Y", l, (i+1) % n, j)}
        rows[y] = {y, ("X", l, (i-1) % n, j), ("X", l, i, (j-1) % n)}
    for a, b in product(range(n), repeat=2):
        centers = {x for x, row in rows.items()
                   if not word(x, a, b) and {1, 2, 3} <= {word(t, a, b) for t in row}}
        expected = {("X", l, (a-r) % n, (b-r) % n)
                    for l in range(p) for r in range(2)}
        assert centers == expected
    return n*n


if __name__ == "__main__":
    rng = Random(13981)
    print("Exact arm checks", sum(check_costs(rng) for _ in range(500)))
    print("Largest dual gap in 200 LPs", max(check_blocker(rng) for _ in range(200)))
    sizes = [(2, 4), (4, 8), (8, 16)]
    print("Ordered marker classes", sum(check_centers(p, n) for p, n in sizes))
