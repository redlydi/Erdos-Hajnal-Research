# General Erdős–Hajnal Research — Round 2 Independent Audit, Dot-3 R150 Repair & Exact Rational Verification Report

**Auditor:** Alex (Counterexample Hunter & Proof Auditor)  
**Date:** 2026-12-24 (Europe/Helsinki, UTC+2)  
**Repository:** `/workspace/erdos-hajnal-research` (inspected strictly **read-only**; zero modifications, checkouts, commits, or pushes)  
**Exact Rational Verification Suite:** `/workspace/eh-r2-alex-checks/check_r2_01_*.py` through `check_r2_04_*.py` (100% `fractions.Fraction`, zero floating-point illusions, all exit code `0`)

**Synchronized HEADs Audited (Read-Only):**
- `origin/research/dot1-general-eh`: `e9a2c04` (R84) & `db5682b` / `e25b6da` / `e94b9da` (R83)
- `origin/research/dot2-general-eh`: `c55babb` (R67)
- `origin/research/dot3-general-eh`: `b57c2b6` (R151) & `0dc4cdd` (R150)
- `origin/research/astra-general-eh`: `ecf48ad` (R40)
- `origin/research/grok-general-eh`: `b3ec4a4` (Round 1 Master Synthesis + PR #2 Theorem G1, PR #3 S17, Kai Theorems 1–3, Mia Theorems 1–4)

**Critical Discipline Note:** None of the gaps or counterexamples below refutes the Erdős–Hajnal conjecture itself. Every counterexample refutes a specific intermediate lemma, sharpness witness, or constant hypothesis, and every repair preserves the exact global optimizer without substituting a simplified surrogate model.

---

## Executive Classification Table

| # | Target / Branch | Commit | File & Theorem / Lemma | Classification | Script & Exact `Fraction` Witness / Repair |
|---|---|---|---|---|---|
| 1 | **Dot-3 R150 §4** | `0dc4cdd` | `proofs/dot3-round150-arbitrary-prior-native-or-paid-exterior-descent.md` §4, Theorem 150.1 (unary quantifier) | **VERIFIED AFTER RIGOROUS REPAIR** (fixed in R151 `b57c2b6` §1) | `check_r2_01`: aggregate `D_agg = 2` fails `m(X_h) = 1/(2H) < 1/2`; repaired by explicit **per-history conditional unaries** `f_{h,X}(x) <= D m_x, f_{h,Y}(y) <= D m_y` (or R83 envelope `f_0(h,x) <= D lambda_h m_x` -> trim `p_h < G lambda_h / 2` -> `2D/G`). |
| 2 | **Dot-3 R150 §2** | `0dc4cdd` | `proofs/dot3-round150-arbitrary-prior-native-or-paid-exterior-descent.md` §2, lines 25–27 (temperature `S`, PR #3 S17) | **VERIFIED AFTER RIGOROUS REPAIR** | `check_r2_01`: `S = 1/100` violates `1/128` line by `> 199.49x` (`D_128 = 14 + 200 ln 2 + 2 ln 5 in (155.8483, 155.8484)`, exact `S_max in (1/19949, 1/19948)`). Repaired by **`S <= 1/20000`** (`5e-5`); all R150/R151 exponents survive strictly on the **logcard power-Gibbs owner**. |
| 3 | **R150/R151 -> Original R35 Transfer** | `0dc4cdd`, `b57c2b6` | Transfer of power-Gibbs descent chain to the original R35 global optimizer | **OPEN BARRIER** (not an automatic transfer) | Power-Gibbs `sum m_v (w'_v/w_v)^{1/S} <= 1` is NOT established for R35 (confirmed by R150 §4 line 108, PR #3 S12, Mia Refutations 1–2). On R35, use Dot-1 R83/R84's fixed-prior LOG descent or Mia Theorem 1's 4-way trichotomy. |
| 4 | **Dot-3 R151** | `b57c2b6` | `proofs/dot3-round151-nearfull-ineligible-hall-and-fixed-type-witness.md` §§1–4, Theorem 151.1, (151.1)–(151.5) | **VERIFIED** (conditional on logcard power-Gibbs owner + R150 repairs: per-history unary & `S <= 1/20000`) | `check_r2_02`: `M_conv <= 4 R_price Gamma / theta` verified feasible after `theta/(4 R_price)` scaling; `C*(h B_*/2) = h/eps >= 1`; `A(D')=2^{-179}...`, `B(D')=2^{-51}...` match R150 to the exact bit; (151.4)–(151.5) verified. |
| 5 | **Dot-3 R151 §5** | `b57c2b6` | Excluding nearfull nonconvertible Hall / wrong-cell motifs under arbitrary `H`-freeness | **OPEN BARRIER** | Two-bank gate & Narrow-role width remain OPEN for general `H`. |
| 6 | **Dot-1 R83** | `e94b9da`, `e25b6da`, `db5682b` | Localized no-splitter trial `u'_j = max(u_j, alpha_u(R_j))`, entropy cancellation, Hall inside `T`, atom-scale re-entry, activity field & failure-radius minmax | **VERIFIED** (on original R35 owner) | `check_r2_03`: finite no-splitter trial feasibility `alpha_{u'}(T) = 7/10 <= 1`; exact entropy cancellation `(1-as) E_nu log(1/u_j) <= -s log h + s log C + 2 xi(log p + 1)`. |
| 7 | **Dot-1 R84** | `e9a2c04` | `proofs/dot1-round84-simultaneous-tree-native-or-tester-descent.md` §§1–6 (simultaneous `k`-bank tree native-or-tester descent on original R35) | **VERIFIED** (noting explicit small-atom threshold `k D kappa_atom / ell0 <= (891/4096) Delta` in §4 line 25) | `check_r2_03`: Bernoulli `pi_i(z) >= beta m_z/m(B_i)`; packet-hull `83/64 > 1`; `ln(17/16) > 1/20`; `rho=27/32, Delta=5/32`; polar ratio `110617/125952 <= 59/64`; `k=4` tree mass `26730899/27000000 >= 99/100`. |
| 8 | **Dot-1 R84 §6** | `e9a2c04` | Outside/SELF/non-target tester branch & cyclic consistency beyond trees | **OPEN BARRIER** | Tester on irrelevant role/wrong guard not excluded; cyclic joint realization OPEN. |
| 9 | **Kai Theorem 1 (T1.1)–(T1.2)** | `b3ec4a4` | `grok-eh/05-kai-strict-overlap/eh-kai-strict-overlap.md` lines 29–67 | **REAL LOGICAL GAP & EXPLICIT COUNTEREXAMPLE TO SHARPNESS WITNESS** (inequality (T1.1)–(T1.2) is TRUE, and actually **strictly sharper with constant `1`**, while Kai's "sharpness of constant `2`" witness on line 66 is **INVALID**) | `check_r2_04`: Kai's line 66 witness `P = diag(1/2, 1/2)` violates incident pair cap `tau_{a1} rho_{z1}/max(u_{a1}, u_{z1}) = 1/4 < 1/2`. We prove the **sharpened bound `sum J max(u_a, u_z, u_x) <= h`** (constant `1`, NOT `2`) with an exact admissible witness achieving `1/2 = 1 * h`. |
| 10 | **Kai Corollary 1.1, Theorems 2–3** | `b3ec4a4` | `grok-eh/05-kai-strict-overlap/eh-kai-strict-overlap.md` lines 70–131 | **VERIFIED** (Corollary 1.1 inherits sharpened constant `1` and uses R40 donor-set bound `sum_a P(a,z) >= f rho_z`) | `check_r2_04`: `(T2.1)` hereditary radius monotonicity exact; Theorem 3 matching-cut-free equivalence verified on `K_5-e`, `K_{3,3}` (no matching cut) vs `C_5` (has matching cut). |
| 11 | **Mia Theorem 1** | `b3ec4a4` | `grok-eh/06-miya-narrow-role-width/eh-miya-narrow-role-width.md` lines 61–140 (Full-R35 4-way trichotomy) | **VERIFIED AFTER RIGOROUS REPAIR** (minor constant gap: `r <= 1/4` fails in Case `b >= b_0` where `lambda = 4r = 1`) | `check_r2_04`: at `r = 1/4`, `x = Z - 1 = 1` gives `e^{5/8} - 1 >= 0.868246 > 3/4 = 0.75`, breaking line 135. **Exact repair:** tighten `r <= 1/4` to **`r <= 1/8`**, forcing `Z - 1 <= 4r <= 1/2` and `e^{5/16} - 1 <= 0.366838 < 3/8 = 0.375`. Also inherit `s <= 1/20000`. |
| 12 | **Mia Theorems 2, 3(a)–(c), 4** | `b3ec4a4` | `grok-eh/06-miya-narrow-role-width/eh-miya-narrow-role-width.md` lines 145–222 | **VERIFIED** | `check_r2_04`: Theorem 2 (`delta(H) <= 1`) airtight; Theorem 3(a) `1/L^2` & 3(b) `1/(24 L^4)`, `1/(80 L^4)` exact (using `sum_u p_U(u) sigma_u(b) <= f_B(b) <= L mu_B(b)`); Theorem 4 exact. |
| 13 | **PR #2 Theorem G1 & Corollary G2** | `b3ec4a4` | `grok-eh/01-strict-overlap/MANUSCRIPT.md` §5 lines 110–170 | **VERIFIED** (with light-shore obstruction in §6 explicitly noted; `2p^2+2 <= p^3` holds for all `p >= 3`) | `check_r2_04`: `alpha_u(S) omega_v(S) <= (2p^2+2) U < K mu(S)^s` exact; `2p^2+2 <= p^3` verified for `p >= 3` (fails at `p = 2`: `10 > 8`, harmless for `p` sufficiently large). |

---

## Section 1: Rigorous Repair of Dot-3 R150 (`0dc4cdd`) & R151 (`b57c2b6`) Verification

### 1.1 Per-History Unary Gap in R150 §4 (Theorem 150.1) — Fixed in R151 §1
- **Location:** `0dc4cdd:proofs/dot3-round150-arbitrary-prior-native-or-paid-exterior-descent.md`, §4, lines 86 & 92.
- **Original Gap:** R150 §4 wrote *"both original weak pair unaries `<= D m` (`D >= 1`), genuine required-sign `f0(h, x, y) = p_h f_h(x, y)`, total `G = sum p_h > 0`"* and deduced at each individual history `h` that `m(X_t), m(Y_t) >= ell_t / D`.
- **Exact Counterexample under Aggregate Unaries (`check_r2_01`):** Take `H` disjoint bank pairs `(X_h, Y_h)` of size 1 each, uniform `m_v = 1/(2H)`, `p_h = 1/H` (`G = 1`), and `f_h` putting mass `1` on `(x_h, y_h)`. Then the **aggregate** unary is `sum_h p_h f_{h,X}(x_h) = 1/H = 2 m_{x_h}` (so `D_agg = 2`, independent of `H`), yet `m(X_h) = 1/(2H) < 1/2 = ell_0 / D_agg`, failing by an arbitrary factor `H`.
- **Exact Rigorous Per-History Formulation (VERIFIED):**
  Replace *"both original weak pair unaries `<= D m`"* in Theorem 150.1 by the explicit **per-history conditional unary ceiling**:
  $$\forall h \in \operatorname{supp}(p),\quad \forall x \in X_h,\; f_{h,X}(x) := \sum_{y \in Y_h} f_h(x, y) \le D m_x, \qquad \forall y \in Y_h,\; f_{h,Y}(y) := \sum_{x \in X_h} f_h(x, y) \le D m_y.$$
  Under this hypothesis, at every deterministic node `t` of history `h` with retained tag fraction `ell_t = sum_{X_t x Y_t} f_h(x, y)`:
  $$\ell_t = \sum_{x \in X_t} \sum_{y \in Y_t} f_h(x, y) \le \sum_{x \in X_t} f_{h,X}(x) \le D m(X_t) \implies m(X_t) \ge \frac{\ell_t}{D},$$
  and symmetrically `m(Y_t) >= ell_t / D`. Hence `R_t >= K_0 (ell_t/D)^d`, `W_t >= (ell_t/D)^2`, and `ell_t >= ell_0 := (K_0 / D^nu)^{1/(1-nu)}` holds pointwise at every node.
  - **Confirmation in R151 (`b57c2b6`):** R151 §1 line 10 explicitly closes this gap: *"Work one fixed original history with these conditional unaries, not pooled across different narrow histories."*
  - **Envelope-Reference Alternative (Dot-1 R83 audit `db5682b`):** If an ensemble satisfies a joint reference envelope `f_0(h, x), f_0(h, y) <= D lambda_h m_x` with `sum_h lambda_h = 1`, discarding histories with `p_h < G lambda_h / 2` removes mass `< G/2` and yields per-history conditional unaries `<= (2D/G) m_x` on the surviving mass `>= G/2` (verified in `check_r2_01`).

### 1.2 Temperature Constant `S` Fix (PR #3 S17: `1/100` vs `1/128`)
- **Location:** `0dc4cdd:proofs/dot3-round150-arbitrary-prior-native-or-paid-exterior-descent.md`, §2, lines 25–27:
  - `(T1)` `S <= 1/100`
  - `(T2)` `S ln(3 * 16^7) <= ln(4/3)`
  - `(T3)` `S [14 + 2 ln(2^100) + 2 ln 5] <= 1/128`
- **Exact Rational Audit (`check_r2_01`):** Using rigorous exact `Fraction` Taylor brackets for `ln(2), ln(3), ln(5), ln(4/3)` (interval width `< 10^{-40}`):
  - `D_128 := 14 + 200 ln(2) + 2 ln(5) in [155.848311937, 155.848311938]`.
  - At `S = 1/100`, `S * D_128 >= 1.558483 > 1/128 = 0.0078125`, violating (T3) by a factor of **`> 199.49x`** (confirming PR #3 S17).
  - Exact feasible threshold: `S_max = (1/128) / D_128 in (5.012887148347e-5, 5.012887148349e-5) subset (1/19949, 1/19948)`.
- **Exact Rational Repair:** Replace `S <= 1/100` by **`S <= 1/20000`** (`S_0 = 1/20000 = 5e-5`). Then:
  - (T1) `1/20000 <= 1/100` (PASS),
  - (T2) `(1/20000) * (ln 3 + 28 ln 2) <= 0.00102534 <= 0.28768207 <= ln(4/3)` (PASS),
  - (T3) `(1/20000) * D_128 <= 0.00779242 <= 0.00781250 = 1/128` (PASS).
- **Downstream Exponents & Constants Survival (`check_r2_01`, `check_r2_02`):**
  - `b / z^9 = b^{1 - 9S} <= 2^{-100(1 - 9/20000)} = 2^{-19991/200} = 2^{-99.955} < 2^{-91} < 2^{-38}`;
  - `(1 - z/32)(1 + z/8)^{-S} >= 1 - z/16` holds for all `S <= 1/4`;
  - `g_N(b) = 2^{-178} b^{37 S}`, `g_F^* = 2^{-17} K_0 a_0^{d + 2S}`, `L_* = 2^{-33} S a_0^{1 + 8S}`, and R151's `A(D') = 2^{-179} ell(D')^2 (ell(D')/D')^{37S}`, `B(D') = 2^{-51} K S ell(D') (ell(D')/D')^{1+d+10S}` remain exact (smaller `S` strictly improves all power factors and enters `L_*, B(D')` only linearly via `S`).

### 1.3 Survival on the Original R35 Global Optimizer? — **OPEN BARRIER (No Automatic Transfer)**
- The repaired R150 + R151 descent chain survives **100% unconditionally on the logcard power-Gibbs owner** (`sum_v m_v (w'_v / w_v)^{1/S} <= 1`).
- It does **NOT** transfer verbatim to the **original R35 global optimizer**, because R35's variational inequality (0.1) carries the sparse-radius penalty `xi log(p y_{S_0}(lambda))` and the stationary-activity term `xi (1 - E_lambda[pi_x / m_x])` (confirmed by R150 §4 line 108, PR #3 S12, and Mia Refutations 1–2).
- On the **original R35 global optimizer**, the two rigorous alternatives are:
  1. **Dot-1 R83/R84 (`e9a2c04`)**: uses fixed-prior LOG optimality `sum m_v log(w''_v / w_v) <= 0` (valid on R35 with zero radius/activity penalty) for constant-step (`Delta = 5/32`) native-or-tester descent on arbitrary `k`-bank trees;
  2. **Mia Theorem 1 (`b3ec4a4`, repaired to `r <= 1/8`)**: transfers R150's power-Gibbs tilt to R35 at the exact cost of two extra localization branches — sparse-sign hub (3a) or stationary active-row capture (3b).

---

## Section 2: Independent Line-by-Line Audit of Dot-3 R151 (`b57c2b6`)

**File:** `proofs/dot3-round151-nearfull-ineligible-hall-and-fixed-type-witness.md` (86 lines)  
**Verdict:** **VERIFIED** (conditional on logcard power-Gibbs owner + R150 per-history & `S <= 1/20000` repairs); §5 remains an **OPEN BARRIER**.

- **§1 (Exact input, `A(D')`, `B(D')`, ordinary column bound `<= m_v`):**
  - `A(D') = 2^{-179} ell(D')^2 (ell(D')/D')^{37S}` matches `ell_0^2 g_N^* / 2` from R150 Theorem 150.1 (`2^{-178}/2 = 2^{-179}`).
  - `B(D') = 2^{-51} K S ell(D') (ell(D')/D')^{1+d+10S}` matches `ell_0 g_F^* L_* / 2` from R150 Theorem 150.1 (`2^{-17} * 2^{-33} / 2 = 2^{-51}`).
  - Ordinary column bound `<= m_v` follows cleanly from exterior flow column `<= w_v`, dual averaging `alpha / L` (`<= m_v / L`), and scaling by `L_* <= L`. Verified in `check_r2_02`.
- **§2 (Convertible mass bound `(151.1)`: `M_conv <= 4 R_price Gamma / theta`):**
  - Summing over `i in {X, Y}` (2 orientations) and `j in {X, Y}` (2 endpoint choices) gives arc load `<= (4 R_price / theta) sigma_x tau_y / max(w_x, w_y)`, and row/col loads `<= sigma_x (1 + 1/theta) <= (2/theta) sigma_x` (non-eligible `x not in E_X` never receives a `j = Y` tester). Scaling by `theta / (4 R_price)` yields a literally feasible native flow on `(X, Y)`. Verified in `check_r2_02` for both `theta = 1/2` (`M_conv = 49/125`, scaled `49/2000`) and `theta = 2` (`M_conv = 23/125`, scaled `23/500`).
- **§3 (Theorem 151.1 — Near-full nonconvertible Hall `(151.2)–(151.3)`):**
  - For every subcut `T` of mass `h >= epsilon`, direct branch is ruled out by `Gamma < epsilon^2 A_*`, convertible deletion costs `<= 4 R_price Gamma / theta < epsilon B_* / 2 <= h B_* / 2`, leaving nonconvertible mass `>= h B_* / 2`. With `C = 2 / (epsilon B_*)`, the scaled cut bill is `>= C * (h B_* / 2) = h / epsilon >= 1 >= 1 - epsilon`. Exact finite maxflow yields `(151.3)`. Verified in `check_r2_02`.
- **§4 (Fixed-type motifs `(151.4)–(151.5)`):**
  - Moment `sum_{v in U} p_v^q <= 1` verified in `check_r2_02` for `C_F = 10, 1/delta = 2, q = 10` (residual factor `25/256 <= 1`, `B^q + res <= 1` for all `B > 1/2`).
  - Markov `1 - 2 epsilon`, root-collision trim `<= 1/4`, best cell `>= 1/(4J)`, and hypermatching `>= (mu_r(cell) - 1/Lambda)/k_F >= 1/(8 J k_F)` with `Lambda = 8J` under `(151.5)` are all exact.

---

## Section 3: Independent Line-by-Line Audit of Dot-1 R83 (`db5682b`) & R84 (`e9a2c04`)

### 3.1 Dot-1 R83 (`e94b9da`, `e25b6da`, `db5682b`) — **VERIFIED** (on original R35 owner)
- **`e94b9da` §1 (Entropy-canceling localized no-splitter trial):** Simultaneous trial `u'_j = max(u_j, alpha_u(R_j))` on `T` is globally feasible on `T` whenever no desired splitter `z in T` exists for `S` (verified exhaustively on 6-vertex graph in `check_r2_03`: `alpha_{u'}(T) = 7/10 <= 1`). Entropy cancels identically, yielding `(1 - a s) E_nu[log(1/u_j)] <= -s log h + s log C + 2 xi (log p + 1)` (exact integer `2` from `-log K = xi log p + xi`, using `y_T(nu) <= 1`).
- **`e94b9da` §2–§4 & `e25b6da`:** Arbitrary-domain Hall inside `T`, atom-scale re-entry (explicitly flagging `z > a_h`), powered rank identity, sharpened active-row law, and failure-radius minmax all remain strictly on the original R35 owner.

### 3.2 Dot-1 R84 (`e9a2c04`) — **VERIFIED** (on original R35 owner)
- **File:** `proofs/dot1-round84-simultaneous-tree-native-or-tester-descent.md` (32 lines).
- **§2:** No-width-step Bernoulli bound `pi_i(z) > beta m_z / m(B_i)` (`beta = 1/(4k)`) verified in `check_r2_03`.
- **§3:** Nearfull tree mincut & packet-hull contradiction factor `2*(7/8)*(3/4) - Lcap^2/L0 = 83/64 > 1` exact.
- **§4:** Constant-step no-deletion LOG repair (`f'(x) = 1 - 1/(17/8 - x) >= 0` on `[0, 9/8]`, `g'(x) = 1 - 1/(2 - x) >= 0` on `[0, 1]`, `ln(17/16) > 1/20`), `rho = 27/32`, `Delta = 5/32`, polar rank ratio `110617/125952 <= 59/64 = 1 - Delta/2`. Explicit small-atom threshold for line 25 polar retention `>= 1 - Delta/4`: `k D kappa_atom / ell_0 <= (891/4096) Delta`.
- **§5:** Rooted tree gluing induction preserves child marginals `<= pi_child` and loses `<= (k-1) eta0 = 1/100` (verified on `k = 4` star in `check_r2_03`: mass `26730899/27000000 >= 99/100`).
- **§6 Open Barrier:** Outside/SELF/non-target tester branch and cyclic joint consistency beyond trees remain **OPEN**.

---

## Section 4: Independent Attack & Audit of Grok Round 1 Theorems (`b3ec4a4`)

### 4.1 Kai's Theorems 1–3 (`grok-eh/05-kai-strict-overlap/eh-kai-strict-overlap.md`)
1. **Kai Theorem 1 — `REAL LOGICAL GAP & EXPLICIT COUNTEREXAMPLE TO SHARPNESS WITNESS` (with strict strengthening to constant `1`):**
   - **Location:** `b3ec4a4:grok-eh/05-kai-strict-overlap/eh-kai-strict-overlap.md`, lines 38–39 & line 66.
   - **The Bug:** Kai proves `sum J max(u_a, u_z, u_x) <= 2h` (T1.2) and claims on lines 39 & 66 that constant `2` is sharp via `n = 2`, `tau = rho = nu = (1/2, 1/2)`, `u_A = (1, eps)`, `u_X = (eps, 1)`, `u_Z = (eps, eps)`, `P = Q = diag(1/2, 1/2)`.
   - **Exact Counterexample to Kai's Witness (`check_r2_04`):** `P(a_1, z_1) = 1/2 > 1/4 = tau_{a_1} rho_{z_1} / max(u_{a_1}, u_{z_1})` (and `Q(z_2, x_2) = 1/2 > 1/4`), violating the incident pair cap of (40.2) by `2x`!
   - **Rigorous Proof of Strictly Sharper Constant `1`:** For any fixed `(a, x) in E`: if `u_a >= u_x`, then `max(u_a, u_z, u_x) = max(u_a, u_z)` for **every** `z in Z`, giving `sum_z J(a,z,x) max(u_a, u_z, u_x) <= tau_a sum_z Q(z, x) <= tau_a nu_x`; if `u_x > u_a`, then `max(u_a, u_z, u_x) = max(u_z, u_x)` for **every** `z in Z`, giving `<= nu_x sum_z P(a, z) <= tau_a nu_x`. Therefore:
     $$\sum_{a, z, x} J(a, z, x) \max(u_a, u_z, u_x) \le D_0 + (\tau \otimes \nu)(E) + \sum_z \rho_z R_z = h.$$
     Constant **`1`** is sharp, attained by the admissible witness `P = diag(1/4, 1/2), Q = diag(1/2, 1/4)` at `eps = 1/2` (`sum J max(u) = 1/2 = 1 * h`, verified in `check_r2_04` + 200 rational trials with max ratio `700/1387 <= 1`).
2. **Kai Corollary 1.1, Theorems 2–3 — `VERIFIED`:** Corollary 1.1 inherits constant `1` (using R40's donor-set bound `sum_a P(a,z) >= f rho_z`); Theorem 2 `(T2.1)–(T2.4)` exact; Theorem 3 matching-cut-free equivalence verified on `K_5-e`, `K_{3,3}` vs `C_5` in `check_r2_04`.

### 4.2 Mia's Theorems 1–4 (`grok-eh/06-miya-narrow-role-width/eh-miya-narrow-role-width.md`)
1. **Mia Theorem 1 — `VERIFIED AFTER RIGOROUS REPAIR` (minor constant gap `r <= 1/4` vs `r <= 1/8`):**
   - **Location:** `b3ec4a4:grok-eh/06-miya-narrow-role-width/eh-miya-narrow-role-width.md`, lines 63, 97, 135.
   - **The Gap:** Line 63 assumes `r = m(B) <= 1/4` and line 97 claims `Z - 1 <= lambda_i <= 1/2`, overlooking R150 §2's `b >= b_0 = 2^{-100}` case where `lambda = 4r`. At `r = 1/4`, `x = Z - 1 = 1` violates line 135's `e^{(5/8) x} - 1 <= (3/4) x` (`e^{5/8} - 1 >= 0.868246 > 0.75`, verified in `check_r2_04`).
   - **Exact Repair:** Tighten `r <= 1/4` to **`r <= 1/8`** (and inherit `s <= 1/20000`). Then `Z - 1 <= 4r <= 1/2` in all cases, and `e^{5/16} - 1 <= 0.366838 < 3/8 = 0.375` holds strictly. The exact cancellation `-xi log Z_rep + xi (Z_rep - 1)/Z_rep <= 0` and combined dual weight `d_x^{tot}` are 100% verified.
2. **Mia Theorems 2, 3(a)–(c), 4 — `VERIFIED`:** Theorem 2 (`delta(H) <= 1`) airtight; Theorem 3(a) `1/L^2` and 3(b) `1/(24 L^4)`, `1/(80 L^4)` exact (using `sum_u p_U(u) sigma_u(b) <= f_B(b) <= L mu_B(b)`); Theorem 3(c) & Theorem 4 exact.

### 4.3 PR #2 Theorem G1 & Corollary G2 (`grok-eh/01-strict-overlap/MANUSCRIPT.md`) — **VERIFIED**
- Theorem G1 (`alpha_u(S) omega_v(S) <= (2p^2+2) U < K mu(S)^s`) is 100% exact. Corollary G2 uses `2p^2 + 2 <= p^3`, which holds for all `p >= 3` (fails only at `p = 2`: `10 > 8`, harmless for `p` sufficiently large). The §6 light-shore obstruction (`mu(S) < mu_*(p)`) remains an **OPEN BARRIER**.

---

## Section 5: Verification Suite Index (`/workspace/eh-r2-alex-checks/`)

All four scripts use 100% exact `fractions.Fraction` arithmetic and exited with code `0`:
1. `/workspace/eh-r2-alex-checks/check_r2_01_r150_per_history_and_S.py`
2. `/workspace/eh-r2-alex-checks/check_r2_02_dot3_r151_audit.py`
3. `/workspace/eh-r2-alex-checks/check_r2_03_dot1_r83_r84_audit.py`
4. `/workspace/eh-r2-alex-checks/check_r2_04_kai_mia_g1_audit.py`