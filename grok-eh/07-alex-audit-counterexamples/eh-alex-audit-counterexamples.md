# Erdős–Hajnal General Conjecture Research — Independent Line-by-Line Audit & Exact Rational Counterexample Report

**Auditor:** Alex (Counterexample Hunter & Proof Auditor)  
**Date:** 2026-12-24 (Europe/Moscow, UTC+3)  
**Repository:** `/workspace/erdos-hajnal-research` (inspected strictly read-only)  
**Exact Rational Verification Suite:** `/workspace/eh-alex-checks/check_01_*.py` through `check_05_*.py` (100% `fractions.Fraction`, zero floating-point arithmetic, all exit code 0)

---

## Executive Classification Summary

**Critical Discipline Note:** None of the counterexamples or gaps below refutes the Erdős–Hajnal conjecture itself. Every counterexample refutes a **specific intermediate lemma or shortcut** (e.g., lifting two unit-mass native edge laws to a paid triple without full hard-optimizer positivity, inferring narrow-role width from pair/return caps alone, extending triangle sign-flipping to even cycles `C_{2m}` or shared-chord `F XOR C_4`, or deriving the two-cofiber `(pD)^{-C}` gate from fixed-prior KKT + fixed-`H`-freeness alone).

| # | Branch / Target | Commit | File & Lemma | Classification | Script & Key Exact Rational Witness |
|---|---|---|---|---|---|
| 1 | **Dot-1 R82** | `72b9660` | `proofs/dot1-round82-closing-audit-addendum.md` §1 (warm-price closure), §2 (tiny rank reserve), §3 (Twin-SCC contraction & Hamming constant `E[d_A]E[d_B] <= 2 E[d_A d_B]`) | **VERIFIED** | `check_05`: grid max `1521/800 <= 2`, sharp limit `3996001/2000000` at `eps=1/1000` |
| 2 | **Dot-1 R82** | `72b9660` | `proofs/dot1-round82-final-original-rank-synthesis.md` §1–§3 (one obscure bank, domination preorder `w^-, v^+`, failure-pattern entropy `B^* > 1+d`, `C_6` blowup) | **VERIFIED** | `check_05`: `w^-` & `U(K)` verified on 5-vertex preorder; `C_6` exact `B^* = 3/2` |
| 3 | **Dot-1 R82** | `72b9660` | `notes/dot1-round82-independent-audit-and-handoff.md` (direct private return on same apex in the single obscure bank / unbounded-age `S_eta > 0`) | **OPEN BARRIER** | Unpaid implication remains open; no hard-optimizer countermodel |
| 4 | **Dot-2 R67** | `c55babb` | `proofs/dot2-round67-fractional-overlap-original-group-hall.md` (overlap-safe group Hall) | **VERIFIED** | `check_05`: `E[m(O)]=3/256 <= 3/128`, `E[sum m(B_i cap O)]=3/128 <= 3/64` |
| 5 | **Dot-2 R67** | `c55babb` | `proofs/dot2-round67-sharp-relative-two-bank-gap.md` (`log 2 - K_theta - 2 delta` gap) & `notes/dot2-round67-handoff.md` (Kraft `q`-bank extension) | **VERIFIED** | Analytic proof checked line-by-line; exact downward-hull dual + cross-conflict deletion |
| 6 | **Dot-2 R67** | `c55babb` | `proofs/dot2-round67-rooted-triangle-and-cactus-flips.md` §§1–3 (`C_3` flips `1/(24 L^4)`, rooted `1/(80 L^4)`, triangle-cactus) | **VERIFIED** | `check_03`: `N=3` exact `t=1/3, u=0, L=2, t+u=1/3 >= 1/384` |
| 7 | **Dot-2 R67** | `c55babb` | **Target (c):** Sign-flipping on cycles of length `>= 4` (even-cycle `C_{2m}` parity obstruction & shared-chord `F XOR C_4` obstruction) | **EXPLICIT COUNTEREXAMPLE TO INTERMEDIATE LEMMA** (for naive `C_{2m}` / double-triangle shortcuts) & **OPEN BARRIER** (for full `C_4` flip under all-proper-face caps) | `check_03`: `C_4, C_6, C_8` exact `interface_red=1/2, t=0, u=0`; `F XOR C_4` exact `t=1/(8N), u=0` |
| 8 | **Dot-3 R150** | `0dc4cdd` | `proofs/dot3-round150-arbitrary-prior-native-or-paid-exterior-descent.md` §§1–3 (width-credit dichotomy, `g_N(b) = 2^{-178} b^{37S}`, deterministic polar descent or foreign tester) | **VERIFIED** | `check_05`: exact exponents `-178, 37`; Case A polar ratio verified on 100 exact rationals |
| 9 | **Dot-3 R150** | `0dc4cdd` | `proofs/dot3-round150-arbitrary-prior-native-or-paid-exterior-descent.md` §4 Theorem 150.1 ("both original weak pair unaries `<= D m`" -> `m(X_t) >= ell_t / D`) | **REAL LOGICAL GAP** (missing per-history quantifier) | `check_02`: under aggregate unary `D_agg=2`, `m(X_0)=1/(2H) < ell_0/D_agg=1/2` (violated by `H x`) |
| 10 | **Dot-3 R150** | `0dc4cdd` | `proofs/dot3-round150-arbitrary-prior-native-or-paid-exterior-descent.md` §5 (foreign-warm exterior tester localization to prescribed banks) | **OPEN BARRIER** | Foreign receipt `(150.5)` is outside terminal `B`; no direct same-bank native force |
| 11 | **Dot-3 R62** | `0dc4cdd` | **Target (d):** Two-cofiber `(pD)^{-C}` gate `G(C)` — shortcut from fixed-prior KKT + fixed-`H`-free (`K_{1,3}`-free) | **EXPLICIT COUNTEREXAMPLE TO INTERMEDIATE LEMMA** (shortcut) & **OPEN BARRIER** (full hard-optimizer `G(C)`) | `check_04`: `G_{d=4, N=10^6}`, `K_{1,3}`-free, exact KKT, `p=4, D=4, pD=16`, `m=1/250000 < 16^{-3}` |
| 12 | **Astra R40** | `ecf48ad` | `proofs/astra-round40-universal-positivity-gate.md` §§2–5 (Prop 40.1 `7L`, Thm 40.2 `(40.8)`, `(40.11)`, Thm 40.3, §5.2 simultaneous induced matchings `(40.19)`) | **VERIFIED** | `check_05`: Prop 40.1 exact check; line-by-line audit of `(40.8)`, `(40.11)`, `(40.18)`, `(40.19)` |
| 13 | **Astra R40** | `ecf48ad` | **Target (a):** Universal positivity / Strict Overlap two-edge-to-triple lifting shortcut (`notes/astra-round40-independent-audit.md` §1 Examples 1 & 2) | **EXPLICIT COUNTEREXAMPLE TO INTERMEDIATE LEMMA** (shortcut) & **OPEN BARRIER** (full hard-optimizer gate) | `check_01`: Ex1 `P=Q=1, L=1/n, R=1/(2c)`; Ex2 `P=Q=1, J_{AX}=tau*nu, L=2/(c(n+1))` |
| 14 | **Astra R28** | `ecf48ad` | **Target (b):** Narrow-Role Width shortcuts (`proofs/astra-round28-narrow-role-width.md` §8: cyclic positive return & role-order-agnostic atom-power) | **EXPLICIT COUNTEREXAMPLE TO INTERMEDIATE LEMMA** | `check_02`: cyclic `q=4, m=16 => return=1/64, width=1/16`; atom-order `n=2, k=3 => 1 vs 32 atoms` |

---

## Part 1: Line-by-Line Branch Audits

### 1.1 Dot-1 R82 (`research/dot1-general-eh` @ `72b9660`)

**Files audited:**
- `proofs/dot1-round82-closing-audit-addendum.md`
- `proofs/dot1-round82-final-original-rank-synthesis.md`
- `notes/dot1-round82-independent-audit-and-handoff.md`
- `proofs/dot1-round82-original-repaired-failure-contexts.md`

**Audit findings:**
1. **Closing Addendum §1 (Calibrated warm-price closure) — `VERIFIED` (conditional on stated premises):**
   - The native maxflow argument on the shared prior `nu = mu_X` with arc multiplier `L rho_i(y) nu(x) / max(u_y, u_x)` properly uses the original prices and removes `ax+, bx+` *after* multiplying by `u_x`, avoiding division by tiny `u_x`.
   - Importantly, Dot-1 explicitly states that the measured near-unit density bound `(1-t) e^{-xi} (eta/D_j)^t > 0.8` and trimmed bottom-quantile price mean `S_eta` are *premises*, not unconditionally derived from the global optimizer. No hidden substitution detected.
2. **Closing Addendum §2 (Tiny true rank reserve on failed physical `E`) — `VERIFIED`:**
   - Every compatible packet `P` satisfies `m(P) <= K^{-1} M^{1-s} = kappa_atom`; deleting only `P` and boosting `(1+b)u` on `E` pays a superpolynomially small proper tariff `<= t kappa_atom (1 + log(1/kappa_atom))`. The prepaid Fubini union `F` of `n = ceil(log(1/eps)/(16z))` packets works cleanly and explicitly disclaims that `F` is itself stable or uniformly connected.
3. **Closing Addendum §3 (Twin-SCC exact contraction & sharp Hamming constant) — `VERIFIED`:**
   - **Domination preorder & Twin-SCC contraction:** On `T = V \ Z`, `r <= s` means `N_e[r] cap T subseteq N_e[s] cap T`. Each SCC is an `e`-clique of literal `e`-closed twins on `T`. Collapsing blocks `B` (`W_B <= 1/p`) to a random representative with `w^-(r_B) = max_{i in B} w_i` and `v^+(r_B) = sum_{i in B} v_i` preserves global feasibility of both prices, does not increase open row mass in either sign (for `r_B`, `B \ {i}` was inside `N_e(i)` and collapses into `r_B`; in the opposite sign `B` has no internal opposite edges), and keeps the largest atom `<= 1/(p(1-z))`.
   - **Activity cancellation:** Applying `B(m_Z) >= 0` gives `xi pi(Z) <= z [xi + t log(1/z) - eta]`, which plugs into `(1-z) B(m_T)` to give `(1-s) sum W_B H(m|B) <= t h_2(z) - eta`. Checked exact.
   - **Greedy-bin bound `W_C - max m_i <= 3 sum_B W_B H(m|B)`:** For `M <= 1/(4p)`, closed bins have `W_B >= 3/(4p)` so `max_i (m_i/W_B) <= 1/3 => H(m|B) >= ln 3 > 1`; even with a worst-case residual bin of mass `< 1/p`, closed bins occupy `>= (3/4)/(3/4 + 1) = 3/7` of `W_C`, and `3 * (3/7) * ln 3 > 1.41 > 1`. For small SCCs (`W_C <= 1/p`), `1 - p_max <= 3 H(p)` holds for all discrete distributions.
   - **Sharp Hamming product constant `E[d_A] E[d_B] <= 2 E[d_A d_B]`:** Verified in exact rational arithmetic (`check_05_branch_lemmas_exact_audit.py`): for `(a,b,c)` on a `20 x 20` rational grid, max ratio is `1521/800 < 2`, and at `a = b = 1 - 1/1000, c = 1 - 2/1000` the ratio is `3996001/2000000 = 1.9980005 -> 2`.
4. **Final Synthesis §2 (Deterministic all-splitter cut) & §3 (Failure-pattern entropy & `C_6` blowup) — `VERIFIED`:**
   - Preorder feasibility of `w^-` on opposite packets and successor-union `U(K)` on `e`-cliques verified analytically and on a 5-vertex graph with nontrivial SCC in `check_05`.
   - Failure-pattern bound `B^* > 1 + d => exists i, j, R, S: m(E_i cap G_j cap (R \ S)) >= d/(k^2 p)` holds (in fact `d/(kp)`).
   - `C_6` blowup exact check (`check_05`): `p = 3, m_v = 1/6, B^* = 3/2`.
5. **Remaining Gate — `OPEN BARRIER`:**
   - Forcing polynomial direct private return in the single globally obscure named bank on the *same* apex carrying the other private and common arms, or proving `S_eta > 0` under unbounded age, remains open.

---

### 1.2 Dot-2 R67 (`research/dot2-general-eh` @ `c55babb`)

**Files audited:**
- `notes/dot2-round67-handoff.md`
- `notes/dot2-round67-independent-audit.md`
- `proofs/dot2-round67-fractional-overlap-original-group-hall.md`
- `proofs/dot2-round67-sharp-relative-two-bank-gap.md`
- `proofs/dot2-round67-rooted-triangle-and-cactus-flips.md`

**Audit findings:**
1. **Fractional Overlap Original Group Hall (`de3f7b4`) — `VERIFIED`:**
   - Key inequality `t_z 1_{t_z >= 2} <= t_z (t_z - 1)` holds for all integers `t_z >= 0`. Because `D_i` is strictly exterior to `B_i`, the events `i marked` and `j marked` factorize whenever `z in B_i cap D_j`. Exact enumeration over all `2^3 = 8` marking states on a 3-group overlapping system (`check_05`) confirms `E[m(O)] = 3/256 <= 3/128` and `E[sum m(B_i cap O)] = 3/128 <= 3/64`.
2. **Sharp `log 2` Local Gap & Kraft `q`-Bank Extension — `VERIFIED`:**
   - Downward packet-hull dual with cap `L sigma` gives expected weighted incidence `>= (1-delta) r`, independent sampling with cheaper-endpoint cross-conflict deletion gives `2(1-delta) r <= 1 + L^2 g`, yielding `G >= log 2 - K_theta - 2 delta`. Kraft's `q`-bank extension correctly sums all `binom(q, 2)` pair conflicts and keeps the `q L (q-1) g` mincut-intersection loss.
3. **Rooted Triangle & Cactus Flips (`dot2-round67-rooted-triangle-and-cactus-flips.md`) — `VERIFIED` for `C_3` / cacti; `OPEN BARRIER` + `EXPLICIT COUNTEREXAMPLE TO INTERMEDIATE LEMMA` for cycles `>= 4`:**
   - §1 (`t + u >= 1/(24 L^4)`) and §2 (rooted `t + u >= 1/(80 L^4)`) checked line-by-line and verified on an exact finite 3-partite graph in `check_03` (`t = 1/3, u = 0, L = 2, 1/(24 L^4) = 1/384`).
   - §3 explicitly acknowledges that cycles `>= 4` and overlapping triangle blocks are NOT solved. See Part 2 Target (c) below for our exact rational counterexamples to naive `C_{2m}` and double-triangle-flip shortcuts.
4. **Remaining Gate — `OPEN BARRIER`:**
   - Localization of significant mixed group splitters to the *same* marked weak pair and eligible cofiber remains open.

---

### 1.3 Dot-3 R150 (`research/dot3-general-eh` @ `0dc4cdd`)

**Files audited:**
- `proofs/dot3-round150-arbitrary-prior-native-or-paid-exterior-descent.md`
- `proofs/dot3-round62-density-uniform-gate-and-grade-free-lifting.md`

**Audit findings:**
1. **§1 (Exact width-credit dichotomy) — `VERIFIED`:**
   - If `pi(C) < mu(C)^{1/8}` for all proper nonempty `C`, then `E = {Q > T}` satisfies `pi(E) < (pi(E)/T)^{1/8} => pi(E) <= T^{-1/7}`, `D_KL(pi || mu) <= 7`, and `pi(C) >= 1 - delta => mu(C) >= (1 - delta)^8 >= 1 - 8 delta`. Exact.
2. **§2 (Arbitrary-imbalance cold source repair) — `VERIFIED`:**
   - Exact exponent bookkeeping verified in `check_05`: `delta = 2^{-41} z^9`, `L_cap = 16 / delta^2 = 2^{86} z^{-18}`, `z / (64 L_cap^2) = 2^{-178} z^{37} = g_N(b)`.
   - Downward packet-hull dual: if objective `< U`, then `pi_i(E_i \ H) < 4 / (L_cap delta) = delta / 4`, so `pi_i(H) >= 1 - Gamma - delta/4 >= 1 - delta`. Exact.
   - Gibbs tangent partition sum `Z - 1 = m(C) + lambda_i pi_i'(C) - r` is exact.
3. **§3 (Deterministic polar descent OR tag-relative foreign tester) — `VERIFIED`:**
   - Case A cheaper-conflict deletion gives `(1-t) w(P) <= 1 - w(K') <= rho U + 2 g_F`, and `(1 - Delta + Delta^2/64)/(1 - Delta/4) <= 1 - Delta/2` verified for all `Delta = 1/100 .. 100/100` in `check_05`.
   - Case B cancels `w_v` against the outside dual incidence `sum_{J: v in K_J} alpha_J <= m_v / w_v` cleanly.
4. **§4 Theorem 150.1 — `REAL LOGICAL GAP` (missing per-history quantifier on unary hypothesis):**
   - **Location:** `proofs/dot3-round150-arbitrary-prior-native-or-paid-exterior-descent.md`, §4, paragraph 1 & paragraph 3.
   - **Text:** *"both original weak pair unaries `<= D m` (`D >= 1`), genuine required-sign `f0(h, x, y) = p_h f_h(x, y)`, total `G = sum p_h > 0` ... BOTH original unary ceilings give `m(X_t), m(Y_t) >= ell_t / D`."*
   - **The Gap:** In a history ensemble `f0(h, x, y) = p_h f_h(x, y)`, "both original weak pair unaries `<= D m`" is ambiguous between:
     - **Aggregate unaries:** `sum_h p_h f_{h,X}(x) <= D m_x` (standard in history-ensemble weak laws), vs.
     - **Per-history conditional unaries:** `f_{h,X}(x) <= D m_x` for every individual history `h`.
   - The deduction `m(X_t) >= ell_t / D` (where `ell_t = sum_{X_t x Y_t} f_h(x, y)`) **FAILS** under aggregate unaries! In `check_02_narrow_role_width_shortcuts.py`, we construct an explicit finite family with `H` histories, `p_h = 1/H`, `G = 1`, `D_agg = 2` (constant independent of `H`), where `ell_0 = 1` yet `m(X_0) = 1/(2H)`, violating `m(X_0) >= ell_0 / D_agg = 1/2` by an arbitrary factor `H`.
   - **Fix required:** Theorem 150.1 must explicitly state **per-history** unary ceilings `f_{h,X}(x) <= D m_x, f_{h,Y}(y) <= D m_y` (which is much stronger than aggregate `D m` when there are many histories), OR restrict to a single history / absorb `1/p_h` into `D`.
5. **§5 Remaining Gate — `OPEN BARRIER`:**
   - The foreign tester in `(150.5)` lies outside terminal `B`, not in the prescribed banks; forcing a same-bank native law or a strict original-score contradiction remains open.

---

### 1.4 Astra R40 (`research/astra-general-eh` @ `ecf48ad`)

**Files audited:**
- `proofs/astra-round40-universal-positivity-gate.md`
- `notes/astra-round40-independent-audit.md`
- `notes/astra-round40-handoff.md`

**Audit findings:**
1. **Proposition 40.1 (`L <= min C <= 7 L`) — `VERIFIED`:**
   - Dual rounding at threshold `1/7` and greedy maximal packing both yield `min C <= 7 L` cleanly. Checked in `check_05`.
2. **Theorem 40.2 (`(40.8)` & `(40.11)`) — `VERIFIED`:**
   - Quantile rearrangement `E[l] = int_0^1 l^*(q) dq <= M / (1-t)` gives the exact factor `(1-t) e^{-xi} mu(S)^t`.
   - Product law `J(a, z, x) = P(a, z) Q(z, x) / rho_z` obeys all 5 unary/pair ceilings of `(40.2)`, and `(40.11)` holds uniformly over all rebuilt native laws `P, Q`.
3. **§5.2 Simultaneous Induced Matchings `(40.19)` — `VERIFIED`:**
   - Diagonal `ax+` projection `G(a, x) <= tau_a nu_x / max(u_a, u_x)` holds by applying the `az` cap + `x` unary, then the `zx` cap + `a` unary.
   - Internal option array `G(a, z) nu_x 1_{zx+}` obeys all 7 ceilings of `(40.2)` with priors `(tau, nu, nu)`.
   - Crossed-triple error `<= h / (g')^2` holds by independence of `z_i, x_j` on deleted edges and `(a_i, z_i), x_j` on surviving edges outside `E`.
4. **Audit of Astra R40's Independent Audit (`notes/astra-round40-independent-audit.md`) — `VERIFIED` (with explicit self-audit caveat):**
   - Astra transparently notes that its audit was a separate pass by the *same researcher* (no second agent).
   - We independently verified BOTH fixed-prior KKT examples in §1 in 100% exact `fractions.Fraction` arithmetic (`check_01_universal_positivity_shortcuts.py`): every mass sum, stable-set budget, saturated stable law, clique KKT equation, native cap, triple cap, and `sum g_i^3 <= 1` holds identically.
   - **Note on Astra's SciPy script (§3):** Uses floating-point `scipy.optimize.linprog` with `1e-7 / 1e-8` tolerances; our `check_01` and `check_05` replace this with exact rational verification.
5. **Remaining Gate — `OPEN BARRIER`:**
   - In moderate range `(40.15)`, excluding the simultaneous induced-matching array `(40.19)` (or forcing a polynomial homogeneous set on one of its three shores for arbitrary fixed `H`) remains open; outside `(40.15)`, `(40.8)` can lack stable income.

---

## Part 2: Explicit Finite Counterexamples to Intermediate Lemmas (Exact `fractions.Fraction`)

### Target (a): Strict Overlap / Universal Positivity Two-Edge-to-Triple Lifting Shortcut
- **Status:** `EXPLICIT COUNTEREXAMPLE TO INTERMEDIATE LEMMA`
- **Script:** `/workspace/eh-alex-checks/check_01_universal_positivity_shortcuts.py`
- **Refuted Shortcut:** *"On a fixed-`K_{2,2,2}`-free graph with exact fixed-prior KKT optimal prices `(u, v)` and every proper-support nonpositivity test satisfied (`sum g_i^3 <= 1`), having two unit-mass native edge laws `P(a, z)` and `Q(z, x)` (with full permission to rebuild both laws) implies a polynomial paid triple law `L` in `(40.2)`."*
- **Exact Verified Witnesses (Astra R40 Audit §1, independently verified in exact `Fraction`):**
  1. **History-ceiling collapse (Example 1):** `n` disjoint `K_{2, 8n}` components + extra `K_n` of mass `1/d`. Exact `P = Q = 1`, full triple cap slack by `8/c > 1`, price ratio `R = 1/(2c) < 1`, yet `L = 1/n` (`d=10, n=50 => L = 1/50, R = 5/9, sum g_i^3 = 0.000010 <= 1`).
  2. **Triple-ceiling collapse (Example 2):** Independent `A U X` + `n` disjoint row cliques `z_{ij}` + extra `K_n`. Exact `P = Q = 1`, **history marginal `J_{AX} = tau otimes nu` exactly** (history ceiling 100% slack!), yet `L = 2 / (c (n + 1))` (`d=10, n=50 => L = 20/459`).
- **Why not an EH counterexample:** Both graphs fail the hard optimizer's positive score `eta > 0` / hereditary rank floor (they contain linear-mass independent sets and cliques).

### Target (b): Narrow-Role Width Shortcuts
- **Status:** `EXPLICIT COUNTEREXAMPLE TO INTERMEDIATE LEMMA` (plus `REAL LOGICAL GAP` in Dot-3 R150 §4)
- **Script:** `/workspace/eh-alex-checks/check_02_narrow_role_width_shortcuts.py`
- **Exact Verified Witnesses:**
  1. **Cyclic positive-return shortcut (Astra R28 §8):** On `3` disjoint banks of size `n = q m`, exact `m`-regular bipartite graphs give exact uniform marginals and uniform edge cap `q`, with positive return integral `q / m^2 > 0`, yet every triangle forces both outside labels into relative width `1/m` (`q=4, m=16 => cap=4, return=1/64, width_A=width_C=1/16`; taking `m = q^{q^2}` breaks every inverse power of `q`).
  2. **Role-order-agnostic atom-power shortcut (Astra R28 §8):** Bank 1 of size `N = n^{2k}`, Bank 2 of size `n`, `s = 1/k`. Exact `P(x, y)^k <= 4^k (m_1 m_2)^{k-1}` (`n=2, k=3, N=64 => ratio = 1/64 <= 1`) and singleton caps `<= 2 m`, yet exposing Bank 1 first yields a **1-atom** fiber in Bank 2 while exposing Bank 2 first yields a **32-atom** fiber in Bank 1.
  3. **Dot-3 R150 §4 aggregate-unary gap (NEW):** `H` histories with `p_h = 1/H, G = 1, D_agg = 2`, yet `m(X_0) = 1/(2H) < ell_0 / D_agg = 1/2` (`H = 100 => 1/200 < 1/2`, 100x violation).

### Target (c): Sign-Flipping on Cycles of Length `>= 4`
- **Status:** `EXPLICIT COUNTEREXAMPLE TO INTERMEDIATE LEMMA` (naive `C_{2m}` & double-triangle shortcuts) + `OPEN BARRIER` (general `C_4` flip under all-proper-face caps)
- **Script:** `/workspace/eh-alex-checks/check_03_sign_flipping_cycles_ge4.py`
- **Exact Verified Witnesses:**
  1. **Even-cycle parity obstruction (`C_{2m}, 2m >= 4`):** On `2m` banks `V_i = {0, 1}` (`mu_i = 1/2`), red iff `x_i == x_{i+1}` for `i < 2m-1` and `x_{2m-1} != x_0`. Every cycle interface has **exact red density `1/2` and exact blue density `1/2`**, yet `t(all-red C_{2m}) = 0` AND `u(all-blue C_{2m}) = 0` simultaneously (verified for `C_4, C_6, C_8`). Structurally impossible on odd cycles like `C_3`, where flipping all edges reverses parity.
  2. **Shared-chord `F XOR C_4` obstruction:** On 4 banks of size `M = 2N` (`{0, 1} x [N]`), with `F = K_4` (all 6 red) and `F XOR C_4` (4 cycle edges blue, diagonals `AC, BD` red), setting `DA` red iff `(d_bit != a_bit) or (d_idx == a_idx)` yields exact `t(F) = 1/(8N)` (`N=4 => 1/32`) and exact `u(F XOR C_4) = 0` (zero copies of `F XOR C_4` in the entire graph).

### Target (d): Two-Cofiber `(pD)^{-C}` Shortcut (Dot-3 R62 `G(C)`)
- **Status:** `EXPLICIT COUNTEREXAMPLE TO INTERMEDIATE LEMMA` (fixed-prior KKT + fixed-`H`-free shortcut) + `OPEN BARRIER` (hard-optimizer `G(C)`)
- **Script:** `/workspace/eh-alex-checks/check_04_two_cofiber_pD_minus_C.py`
- **Refuted Shortcut:** *"Fixed-`H`-free (`K_{1,3}`-free) + exact fixed-prior KKT optimal prices `(u, v)` + two disjoint cofibers `X, Y` with `sigma, tau <= D mu` supporting an exact weak `+`-law implies native unit maxflow `m >= (pD)^{-C}`."*
- **Exact Verified Witness (`G_{d, N}`):** `d` cliques `C_1, ..., C_d` of size `N` each (`m_v = 1/(dN)`) plus a perfect matching of `+` edges between `X = C_1` and `Y = C_2`.
  - **Induced-`K_{1,3}`-free (claw-free):** For every vertex `v`, `N(v)` is covered by at most 2 cliques (`alpha(N(v)) <= 2`).
  - **Exact KKT optimal prices:** `u_v = 1/d` (saturated by uniform non-matching pairs in `C_1 x C_2` times `C_3 x ... x C_d`, inclusion prob `1/N = m_v/u_v`) and `v_v = 1/N` (saturated by uniform `C_r`, inclusion prob `1/d = m_v/v_v`).
  - **Constant `p, D`:** `p = d`, `D = d`, so `pD = d^2` is **independent of `N`**.
  - **Collapsing native maxflow:** `m = N * (1/N^2) / (1/d) = d / N`. At `d = 4, N = 1,000,000`: `p = 4, D = 4, pD = 16`, while `m = 1/250000 < 16^{-3} = 1/4096` (violates `(pD)^{-C}` for every fixed `C` as `N -> infinity`).
- **Why not an EH counterexample:** The cliques `C_r` of size `N` violate the hard optimizer's positive score `eta > 0` and hereditary radius floor `(62.1)`.
