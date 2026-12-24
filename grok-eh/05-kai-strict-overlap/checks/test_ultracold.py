
import numpy as np
from itertools import product

rng = np.random.default_rng(42)

# Test 1: Universal Ultra-Cold Price Forcing on 2000 random + adversarial instances of (40.2)-(40.3)
max_ratio_a = 0.0
max_ratio_z = 0.0
max_ratio_x = 0.0
max_ratio_m = 0.0

for trial in range(2000):
    na = rng.integers(2, 6)
    nz = rng.integers(2, 6)
    nx = rng.integers(2, 6)
    tau = rng.dirichlet(np.ones(na))
    rho = rng.dirichlet(np.ones(nz))
    nu = rng.dirichlet(np.ones(nx))
    # Wide-range prices in (0, 1]
    ua = np.exp(-rng.uniform(0, 8, size=na))
    uz = np.exp(-rng.uniform(0, 8, size=nz))
    ux = np.exp(-rng.uniform(0, 8, size=nx))

    # Random bipartite edges AZ and ZX
    eAZ = rng.random((na, nz)) < rng.uniform(0.2, 0.9)
    eZX = rng.random((nz, nx)) < rng.uniform(0.2, 0.9)

    # Random admissible P and Q obeying (40.2)
    capAZ = np.where(eAZ, tau[:, None] * rho[None, :] / np.maximum(ua[:, None], uz[None, :]), 0.0)
    capZX = np.where(eZX, rho[:, None] * nu[None, :] / np.maximum(uz[:, None], ux[None, :]), 0.0)

    P = capAZ * rng.uniform(0, 1, size=(na, nz))
    # Scale rows/cols of P to obey unary caps tau, rho
    for _ in range(5):
        rs = P.sum(axis=1)
        P *= np.where(rs > tau, tau / np.maximum(rs, 1e-30), 1.0)[:, None]
        cs = P.sum(axis=0)
        P *= np.where(cs > rho, rho / np.maximum(cs, 1e-30), 1.0)[None, :]

    Q = capZX * rng.uniform(0, 1, size=(nz, nx))
    for _ in range(5):
        rs = Q.sum(axis=1)
        Q *= np.where(rs > rho, rho / np.maximum(rs, 1e-30), 1.0)[:, None]
        cs = Q.sum(axis=0)
        Q *= np.where(cs > nu, nu / np.maximum(cs, 1e-30), 1.0)[None, :]

    # Random cut (A0, Z0, X0, Pdel, Qdel, E)
    A0 = rng.random(na) < 0.2
    Z0 = rng.random(nz) < 0.2
    X0 = rng.random(nx) < 0.2
    Pdel = eAZ & (rng.random((na, nz)) < 0.2)
    Qdel = eZX & (rng.random((nz, nx)) < 0.2)
    E = rng.random((na, nx)) < 0.3

    D0 = (tau[A0].sum() + rho[Z0].sum() + nu[X0].sum()
          + capAZ[Pdel].sum() + capZX[Qdel].sum())
    survAZ = eAZ & (~A0[:, None]) & (~Z0[None, :]) & (~Pdel)
    survZX = eZX & (~Z0[:, None]) & (~X0[None, :]) & (~Qdel)

    # Compute R_z
    Rz = np.zeros(nz)
    for z in range(nz):
        if Z0[z]:
            continue
        Bz = survAZ[:, z]
        Cz = survZX[z, :]
        mask = np.outer(Bz, Cz) & (~E)
        Rz[z] = np.outer(tau, nu)[mask].sum() / uz[z]

    C_cost = D0 + np.outer(tau, nu)[E].sum() + (rho * Rz).sum()
    if C_cost < 1e-12:
        continue

    # J(a,z,x) = P(a,z) Q(z,x) / rho[z]
    J = (P[:, :, None] * Q[None, :, :]) / rho[None, :, None]
    sum_ua = (J * ua[:, None, None]).sum()
    sum_uz = (J * uz[None, :, None]).sum()
    sum_ux = (J * ux[None, None, :]).sum()
    umax = np.maximum(np.maximum(ua[:, None, None], uz[None, :, None]), ux[None, None, :])
    sum_umax = (J * umax).sum()

    max_ratio_a = max(max_ratio_a, sum_ua / C_cost)
    max_ratio_z = max(max_ratio_z, sum_uz / C_cost)
    max_ratio_x = max(max_ratio_x, sum_ux / C_cost)
    max_ratio_m = max(max_ratio_m, sum_umax / C_cost)

print(f"Max ratios over 2000 random trials:")
print(f"  sum(J*ua)/C   <= {max_ratio_a:.6f} (bound 1.0)")
print(f"  sum(J*uz)/C   <= {max_ratio_z:.6f} (bound 1.0)")
print(f"  sum(J*ux)/C   <= {max_ratio_x:.6f} (bound 1.0)")
print(f"  sum(J*umax)/C <= {max_ratio_m:.6f} (bound 2.0)")
assert max_ratio_a <= 1.0 + 1e-9
assert max_ratio_z <= 1.0 + 1e-9
assert max_ratio_x <= 1.0 + 1e-9
assert max_ratio_m <= 2.0 + 1e-9

# Check if sum(J*umax)/C can exceed 1.0 (sharpness of constant 2):
# Take na=nx=2, nz=1, E = all pairs, P, Q saturated, ua=[1, 0.01], ux=[0.01, 1], uz=[0.01]
tau = np.array([0.5, 0.5]); nu = np.array([0.5, 0.5]); rho = np.array([1.0])
ua = np.array([1.0, 1e-4]); ux = np.array([1e-4, 1.0]); uz = np.array([1e-4])
# P(a,z) <= tau_a rho_z / max(ua, uz): P(0,0)=0.5, P(1,0)=0.5
P = np.array([[0.5], [0.5]])
# Q(z,x) <= rho_z nu_x / max(uz, ux): Q(0,0)=0.5, Q(0,1)=0.5
Q = np.array([[0.5, 0.5]])
E = np.array([[True, True], [True, True]])
C_cost = np.outer(tau, nu)[E].sum() # = 1.0
J = (P[:, :, None] * Q[None, :, :]) / rho[None, :, None]
umax = np.maximum(np.maximum(ua[:, None, None], uz[None, :, None]), ux[None, None, :])
print(f"Adversarial E-only test: sum(J*umax)/C = {(J*umax).sum()/C_cost:.6f}")

# Even better: make E only {(0,0), (1,1)} with ua=[1, 1e-4], ux=[1e-4, 1], uz=[1e-4],
# and P(0,0)=0.5, P(1,0)=0.5, Q(0,0)=0.5, Q(0,1)=0.5, wait on (0,1) and (1,0) not in E we need Rz.
# If na=nx=2, nz=2, z=0 connects a=0 to x=0 (ua=1, ux=1e-4, uz=1e-4), z=1 connects a=1 to x=1 (ua=1e-4, ux=1, uz=1e-4):
tau = np.array([0.5, 0.5]); nu = np.array([0.5, 0.5]); rho = np.array([0.5, 0.5])
ua = np.array([1.0, 1e-4]); ux = np.array([1e-4, 1.0]); uz = np.array([1e-4, 1e-4])
P = np.array([[0.5, 0.0], [0.0, 0.5]])
Q = np.array([[0.5, 0.0], [0.0, 0.5]])
E = np.array([[True, False], [False, True]])
C_cost = np.outer(tau, nu)[E].sum() # = 0.5
J = (P[:, :, None] * Q[None, :, :]) / rho[None, :, None]
umax = np.maximum(np.maximum(ua[:, None, None], uz[None, :, None]), ux[None, None, :])
print(f"Sharpness test (disjoint z0,z1): sum(J*umax)/C = {(J*umax).sum()/C_cost:.6f} (approaches 2.0!)")
