#!/usr/bin/env python3
"""
Exact fractions.Fraction verification for:
1. Dot-3 R150 §4 (Theorem 150.1) aggregate-vs-per-history unary gap and rigorous repair.
2. Dot-3 R150 §2 temperature constant S (PR #3 S17: 1/100 fails 1/128; exact repair S <= 1/20000).
3. Survival of all downstream R150 & R151 exponents under S = 1/20000 (logcard power-Gibbs owner).
"""
from fractions import Fraction

def ln_bounds(q: Fraction, terms: int = 35):
    """Rigorous exact Fraction lower/upper bounds for ln(q) for q > 1 via
    ln(q) = 2 * sum_{k=0}^inf x^{2k+1}/(2k+1) where x = (q-1)/(q+1) in (0, 1).
    Remainder after k=0..terms-1 is bounded above by:
    2 * x^{2*terms+1} / ((2*terms+1) * (1 - x^2)).
    """
    assert q > 1
    x = (q - 1) / (q + 1)
    x2 = x * x
    s = Fraction(0)
    xp = x
    for k in range(terms):
        s += xp / (2 * k + 1)
        xp *= x2
    lo = 2 * s
    rem = 2 * xp / ((2 * terms + 1) * (1 - x2))
    hi = lo + rem
    return lo, hi

# 1. Exact ln bounds
ln2_lo, ln2_hi = ln_bounds(Fraction(2), 40)
ln3_lo, ln3_hi = ln_bounds(Fraction(3), 40)
ln5_lo, ln5_hi = ln_bounds(Fraction(5), 50)
ln43_lo, ln43_hi = ln_bounds(Fraction(4, 3), 25)

print("=== 1. EXACT RATIONAL LOG BOUNDS ===")
print(f"ln(2) in [{float(ln2_lo):.15f}, {float(ln2_hi):.15f}] (width {float(ln2_hi - ln2_lo):.2e})")
print(f"ln(3) in [{float(ln3_lo):.15f}, {float(ln3_hi):.15f}]")
print(f"ln(5) in [{float(ln5_lo):.15f}, {float(ln5_hi):.15f}]")
print(f"ln(4/3) in [{float(ln43_lo):.15f}, {float(ln43_hi):.15f}]")

# R150 §2 temperature lines:
# (T1) S <= 1/100
# (T2) S * ln(3 * 16^7) <= ln(4/3)
# (T3) S * [14 + 2*ln(2^100) + 2*ln(5)] <= 1/128
# Note ln(3 * 16^7) = ln(3) + 28 * ln(2), and 2*ln(2^100) = 200*ln(2).

L_T2_lo = ln3_lo + 28 * ln2_lo
L_T2_hi = ln3_hi + 28 * ln2_hi

D_128_lo = Fraction(14) + 200 * ln2_lo + 2 * ln5_lo
D_128_hi = Fraction(14) + 200 * ln2_hi + 2 * ln5_hi

S_display = Fraction(1, 100)
assert S_display * D_128_lo > Fraction(1, 128), "S=1/100 must violate (T3)!"
violation_factor_lo = (S_display * D_128_lo) / Fraction(1, 128)

S_max_lo = Fraction(1, 128) / D_128_hi
S_max_hi = Fraction(1, 128) / D_128_lo
assert Fraction(1, 19949) < S_max_lo and S_max_hi < Fraction(1, 19948)

# Proposed exact rational repair: S_fix = 1/20000
S_fix = Fraction(1, 20000)
assert S_fix <= Fraction(1, 100), "T1 failed"
assert S_fix * L_T2_hi <= ln43_lo, "T2 failed"
assert S_fix * D_128_hi <= Fraction(1, 128), "T3 failed"

# Also check R150 §2 line 58: b/z^9 = b^{1 - 9S} <= 2^{-38} for b < b0 = 2^{-100}
# Since 1 - 9*S_fix = 1 - 9/20000 = 19991/20000, 100*(1 - 9*S_fix) = 19991/200 = 99.955 > 91 > 38!
exp_b_over_z9 = Fraction(100) * (1 - 9 * S_fix)
assert exp_b_over_z9 == Fraction(19991, 200)
assert exp_b_over_z9 > Fraction(91) > Fraction(38)

# Check R150 §2 line 49: (1 - z/32) * (1 + z/8)^{-S} >= 1 - z/16 for z in (0, 1]
# Since (1 + z/8)^S <= 1 + S*z/8 (by Bernoulli for 0 < S < 1),
# sufficient: (1 - z/32) >= (1 - z/16)(1 + S*z/8) = 1 - (1/16 - S/8)z - (S/128)z^2
# i.e. (1/32 - S/8) z + (S/128) z^2 >= 0, which holds for ALL S <= 1/4!
assert S_fix <= Fraction(1, 4)

# Check R150 §2 line 50-51: 1 >= (1 - delta/4)(r_s^* + r_l^*) - L_cap^2 U Gamma
# With r_s^* >= 3z/8, r_l^* >= 1 - z/16 => r_s^* + r_l^* >= 1 + 5z/16.
# delta = 2^{-41} z^9, L_cap = 16 / delta^2 = 2^{86} z^{-18},
# g_N(b) = z / (64 L_cap^2) = 2^{-178} z^{37}.
# Verify exact exponent algebra:
assert Fraction(1, 64) * Fraction(1, 16)**2 * Fraction(1, 2**41)**4 == Fraction(1, 2**178)
# Verify (1 - delta/4)(1 + 5z/16) - z/64 > 1 for z = 1 (worst case for delta/z = 2^{-41} z^8):
for z_pow in [0, 1, 5, 20]:
    z = Fraction(1, 2**z_pow)
    delta = Fraction(1, 2**41) * (z ** 9)
    lhs = (1 - delta / 4) * (1 + Fraction(5, 16) * z) - z / 64
    assert lhs > 1

print("\n=== 2. R150 TEMPERATURE CONSTANT S AUDIT & REPAIR ===")
print(f"D_128 = 14 + 200 ln 2 + 2 ln 5 in [{float(D_128_lo):.9f}, {float(D_128_hi):.9f}]")
print(f"At S = 1/100: S*D_128 >= {float(S_display * D_128_lo):.6f} > 1/128 = {float(Fraction(1,128)):.7f} (violates by > {float(violation_factor_lo):.2f}x)")
print(f"Exact S_max = (1/128)/D_128 in ({float(S_max_lo):.12e}, {float(S_max_hi):.12e}) subset (1/19949, 1/19948)")
print(f"REPAIR S_fix = 1/20000 = 5e-5:")
print(f"  (T1) S_fix <= 1/100: PASS")
print(f"  (T2) S_fix * ln(3*16^7) <= {float(S_fix * L_T2_hi):.8f} <= ln(4/3) >= {float(ln43_lo):.8f}: PASS")
print(f"  (T3) S_fix * D_128 <= {float(S_fix * D_128_hi):.8f} <= 1/128 = {float(Fraction(1,128)):.8f}: PASS")
print(f"  b/z^9 exponent at b=2^-100: 100*(1 - 9*S_fix) = {exp_b_over_z9} = {float(exp_b_over_z9):.3f} > 91 > 38: PASS")

# 3. R150 §4 Per-History Unary Gap & Exact Repair
print("\n=== 3. R150 §4 PER-HISTORY UNARY GAP & REPAIR ===")
for H in [2, 10, 100]:
    # Disjoint banks X_h, Y_h of size 1 each, uniform m_v = 1/(2H), p_h = 1/H, G = 1
    m_v = Fraction(1, 2 * H)
    p_h = Fraction(1, H)
    # In history h, f_h puts mass 1 on (x_h, y_h).
    # Aggregate unary at x_h: p_h * 1 = 1/H = 2 * m_v => D_agg = 2 (constant!).
    D_agg = (p_h * 1) / m_v
    assert D_agg == Fraction(2)
    # Per-history conditional unary at x_h: f_{h,X}(x_h) = 1 = (2H) * m_v => D_per_hist = 2H!
    D_per_hist = Fraction(1) / m_v
    assert D_per_hist == Fraction(2 * H)
    # R150 §4 claims m(X_t) >= ell_t / D at ell_0 = 1:
    # Under D_agg = 2: m(X_h) = 1/(2H) < 1/2 = 1/D_agg (FAILS by factor H!)
    assert m_v < Fraction(1) / D_agg
    # Under D_per_hist = 2H: m(X_h) = 1/(2H) >= 1/D_per_hist (HOLDS!)
    assert m_v >= Fraction(1) / D_per_hist

print("Aggregate unary counterexample verified for H=2, 10, 100: D_agg=2, m(X_h)=1/(2H) < 1/D_agg = 1/2.")
print("Per-history unary repair f_{h,X}(x) <= D m_x verified: m(X_t) >= ell_t / D holds pointwise.")

# 4. Verify R83 audit envelope-reference repair:
# If f_0(h, x) <= D * lambda_h * m_x (with sum_h lambda_h = 1) and G = sum_h p_h > 0,
# discard histories with p_h < G * lambda_h / 2.
# Total discarded mass: sum_{bad} p_h < (G/2) sum_{bad} lambda_h <= G/2.
# Remaining histories have total mass >= G/2 and f_{h,X}(x) = f_0(h,x)/p_h <= (D lambda_h / (G lambda_h / 2)) m_x = (2D/G) m_x!
D_env = Fraction(7)
G_val = Fraction(1, 5)
lambdas = [Fraction(1, 10), Fraction(3, 10), Fraction(6, 10)]
ps = [Fraction(1, 200), Fraction(9, 100), Fraction(21, 200)]  # sum = 1/5 = G
assert sum(lambdas) == 1 and sum(ps) == G_val
kept = [(p, lam) for p, lam in zip(ps, lambdas) if p >= G_val * lam / 2]
discarded_mass = sum(p for p, lam in zip(ps, lambdas) if p < G_val * lam / 2)
assert discarded_mass <= G_val / 2
for p, lam in kept:
    assert (D_env * lam) / p <= (2 * D_env) / G_val
print(f"Envelope reference repair verified: discarded_mass={discarded_mass} <= G/2={G_val/2}, kept conditional cap <= 2D/G={2*D_env/G_val}.")
print("ALL CHECKS IN check_r2_01 PASSED (EXIT 0).")
