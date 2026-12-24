# General Erdős–Hajnal Research — Round 2 Stage 2 Independent Audit
## Line-by-Line Audit of Theorems U1–U3 & Attack on PR #5 Nonconvertible Hall Twin-Cell Barrier

**Auditor:** Alex (Counterexample Hunter & Proof Auditor)  
**Date:** 2026-12-24 (Europe/Helsinki, UTC+2)  
**Repository:** `/workspace/erdos-hajnal-research` (inspected strictly **read-only**; zero modifications, checkouts, commits, or pushes)  
**Exact Rational Verification Suite (100% `fractions.Fraction`, exit code `0`):**
- `/workspace/eh-r2-alex-checks/check_r2_s2_01_u1_u2_u3_audit.py`
- `/workspace/eh-r2-alex-checks/check_r2_s2_02_pr5_twin_cell_r35.py`

**Sources Audited (Read-Only):**
- `/workspace/eh-r2-local1-unified-chain.md` (§§1–2, Theorems U1, U2, U3)
- `origin/research/dot1-general-eh` @ `e9a2c04` (R83 `proofs/dot1-round83-constant-descent-and-active-row-simulation.md`, R84 `proofs/dot1-round84-simultaneous-tree-native-or-tester-descent.md`)
- `origin/research/dot3-general-eh` @ `b57c2b6` (R151 `proofs/dot3-round151-cold-cut-nearfull-ineligible-hall-and-fixed-type-witness.md`)
- `origin/research/astra-general-eh` @ `ecf48ad` (R35 `proofs/astra-round35-strict-overlap-full-optimization.md`)
- GitHub PR #5 (`redlydi/Erdos-Hajnal-Research#5`, head `9847f1f425fa4057070c31962ec4782d26d5a612`: `grok-eh/r2-02-tester-to-native-r84-r151/stage2-hall-variational-attack.md`, `checks/check_05_variational_tilt.py`, `checks/check_06_word_cell_barrier.py`)

**Critical Discipline Note:** None of the gaps, constant omissions, or finite obstructions below refutes the Erdős–Hajnal conjecture itself. Every audit strictly preserves the **exact original global R35 optimizer** (no LOGCARD or power-Gibbs substitution).

---

## Executive Classification Table

| # | Target | Location | Classification | Key Finding / Exact `Fraction` Witness & Repair |
|---|---|---|---|---|
| 1 | **§1 Objective Sign** | `/workspace/eh-r2-local1-unified-chain.md` §1, line 19 | **REAL LOGICAL GAP** (Sign Typo, harmless to U1–U3) | Prints `+ xi log(p y(mu))`, opposite to Astra R35 §1 `- xi log y_T(rho)` (equivalently `- xi log(p y(mu)) + xi log p`). Does not affect U1–U3 proofs (which use only fixed-prior LOG optimality and `R(T) >= K m(T)^s`), but must be fixed to `- xi log y(mu)`. |
| 2 | **Theorem U1** | `/workspace/eh-r2-local1-unified-chain.md` §2, lines 48–70 | **VERIFIED** | Genuinely transfers R151 near-full nonconvertible Hall onto **exact original R35** via R83 no-deletion fixed-prior LOG repair, bypassing both power-Gibbs and Mia branch (iii). Exact constants `A_R35 = 2^{-68} ell^2`, `B_R35 = (5 / 2^{20}) K ell a_0^{1+s}`, polar shrink `55321/62976 < 59/64`, retention loss `<= 1945/65536 < 5/128`, and per-history unary quantifier all verified to the bit (`check_r2_s2_01`). |
| 3 | **Theorem U2** | `/workspace/eh-r2-local1-unified-chain.md` §2, lines 73–83 | **VERIFIED** (with explicit quantifier precision note) | In Astra's residual window (`s -> 0`, `K = p^{-o(1)}`, `M = p^{-omega(1)}`), `C` grows as `(D/eps)^{8/3 + o(1)} K^{-11/3 - o(1)} = p^{O(1)}` and `1 - s(q+1) -> 1`, so both thresholds in `(U2.1)` hold automatically for fixed `F < H`, `D = p^{O(1)}`, **provided** `k = O(1)` (or `k = o(log(1/M))`) and `eps >= p^{-O(1)}`. Without `k = O(1)`, `Lambda = 48 * 2^k` breaks `(U2.1)` (`check_r2_s2_01`). |
| 4 | **Theorem U3** | `/workspace/eh-r2-local1-unified-chain.md` §2, lines 85–90 | **VERIFIED AFTER RIGOROUS REPAIR** (Real Quantitative Omission in `B_k(D')`) | **Bug 1 (Major):** `B_k(D') = 25 / (2^{17} * 20 k) * K ell a_0^{1+s}` **omits** R84 §3–§4's factor `c_k = (eta_0 / 2)^{1/beta_k} = (200(k-1))^{-4k}` (error factor `200^8 = 2.56e18` at `k=2`, `400^{12} = 1.68e31` at `k=3`). **Bug 2:** `(U2.2)` cell count for `k` banks is `J_k = k(k+1) 2^{k_roots}` (not `6 * 2^k`) and collision trim is `k * k_roots * C_k K^{-1} M^{1-s} <= 1/4`. **Bug 3 (Conservative):** Sharp direct tree mass threshold is `0.99 (eps ell(D/eps))^2` (not exponent `k`). R84 §4 atom cap `4455/131072 = (891/4096) Delta` is strictly implied by U3's `5/512 = 1280/131072`. |
| 5 | **PR #5 Exact Finite Twin-Cell `G_n`** | `redlydi/Erdos-Hajnal-Research#5` §5, `check_06_word_cell_barrier.py` | **VERIFIED** (Exact Finite Barrier **KILLED** by ALL 4 Hard R35 Conditions) | For **every** `n >= 2` and **every** probability measure `mu`: (a) `y_V(mu) >= (n-1)/(2n) >= 1/4` (uniform: `y_V = 2(n-1)/(3n)`, `4/9` at `n=3`); (b) `max(mu(X),mu(Y),mu(Z)) >= 1/3` violates `kappa_atom = p^{-omega(1)}`; (c) `L(2K_1) <= 0 => s+xi <= 1 => L(G_n, unif) <= -xi log(2(n-1)) < 0` (at `n=3`: `<= -xi log 4 < 0`); (d) on multi-shore restriction `X U Z = K_{n,n}`, `y_V / y_{X U Z} = 4/3` **identically for all `n >= 2`**, forcing `L(X U Z) - L(G_n) = (1-s) log(3/2) + xi log(4/3) > 0` for ALL `s in (0,1), xi > 0` (`check_r2_s2_02`). |
| 6 | **Modified / General Polynomial Twin-Cell on Hard R35** | Glue Lemma G1 / PR #5 §7 | **OPEN BARRIER** | Killing finite `G_n` does **NOT** kill the general polynomial-width twin-cell family: replacing independent `Z` by a rich `H`-free internal graph (`M = p^{-omega(1)}`, `kappa_atom = p^{-omega(1)}`) with `m(X) = m(Z) = p^{-3} <= 1/p` satisfies (a)–(c), and on `S = X U Z` with complete positive `X-Z`, `y_S(mu_S) >= 1/2 - o(1)` yields `B_S(mu_S) >= xi log(p/3) - eta > 0` (helping, not violating, proper-support nonpositivity). |

---

## 1. Line-by-Line Audit of Theorem U1 (Exact R35 Port of R151 Theorem 151.1)

**Verdict: VERIFIED.**

1. **No-Deletion Fixed-Prior LOG Repair on Exact R35 (Dot-1 R83 §1):**
   - Holding `m` fixed in Astra R35's objective `L(m, u, v) = s H(m) + E_m log(u v) - xi log y_V(m)` keeps `s H(m) - xi log y_V(m)` constant, so `u` maximizes `sum_i m_i log u_i` over `I(G)` and `v` maximizes `sum_i m_i log v_i` over `C(G)` **unconditionally on exact R35** (zero power-Gibbs assumption, zero change to `m`, zero Mia branch (iii) sparse-hub/active-row dichotomy).
   - With raw boost `a_i = (1 + b_0 1_{i in C}) w_i` (`b_0 = 1/8`), clipping `l_i <- min(l_i, a_i)` preserves LP feasibility by hereditary subset-closure of compatible packets: for any compatible `J = J_1 U J_2` (`l_i <= a_i` on `J_1`, `l_i > a_i` on `J_2`), `sum_{i in J} min(l_i, a_i) = l(J_1) + a(J_2) >= (a(J_1) - 1) + a(J_2) = a(J) - 1`.
   - Blending `w' = (w + w^{rep})/2` gives `w'_i / w_i = (1 + (b_0/2) 1_{i in C}) - l_i / (2 w_i) >= 1/2`. Concavity of `log` on `[1/2, infty)` (`log'(t) <= 2`) yields `log(w'_i / w_i) >= log(1 + (b_0/2) 1_{i in C}) - l_i / w_i`, hence `P >= m(C) log(17/16) > m(C)/17`.
   - At a no-width-step node (`beta = 1/8`, `delta = 2^{-24}`), every `C` with `pi(C) >= 1 - delta` has `m(C)/m(X) >= (1 - 2^{-24})^8 > 1/2`, so `P > m(X)/34 > m(X)/40`.
   - Every active dual packet `J` satisfies `a(J) - 1 = w(J) + (1/8) w(J cap C) - 1 <= (1/8)(3U/4) = (3/32) U < U`, hence `L = sum alpha_J >= P / ((3/32) U) > m(X)/(40 U) >= a_0(D')/40 =: L_*(D')` (since `U <= 1`).

2. **Highset Rank Contradiction, Polar Shrink & Exact Constants:**
   - `L_cap = 128/delta = 2^{31}`, `gamma_N = 1/(64 L_cap^2) = 2^{-68}`.
   - Highset loss `<= gamma_N + 8/L_cap = 2^{-68} + 2^{-28} < 2^{-24} = delta`.
   - Combined clipped-hull mean `>= 2 * (7/8) * (3U/4) = (21/16) U`, cross-conflict invoice `<= L_cap^2 U^2 gamma_N = U^2/64 <= U/64`, net weight `>= (83/64) U > U`. Contradiction.
   - Polar shrink: `rho = 27/32`, `Delta = 5/32`, `t_p = Delta/4 = 5/128`, `g_F = Delta^2 U / 128 = (25/2^{17}) U`.
   - Rank shrink ratio: `(rho + 2 g_F/U)/(1 - t_p) = 55321/62976 < 59/64 = 1 - Delta/2`.
   - Retention under `(U1.1)` (`kappa_atom <= (5/512) a_0(D/eps)`): `2 D' kappa_atom / ell(D') <= 5/256 = Delta/8`, exterior loss `2 g_F (1 + 1/t_p) <= 1330/131072`, total loss `<= 3890/131072 = 1945/65536 < 5120/131072 = Delta/4`.
   - Exact constants:
     - `A_R35(D') = gamma_N ell(D')^2 = 2^{-68} ell(D')^2`,
     - `B_R35(D') = ell(D') * (a_0(D')/40) * (25/2^{17}) K a_0(D')^s = (5/2^{20}) K ell(D') a_0(D')^{1+s}`.

3. **Per-History Quantifiers, Convertibility Removal & Hall Amplification:**
   - Single fixed history `h` with conditional unaries `sigma_x <= D m_x`, `tau_y <= D m_y` (strictly respecting Alex's R150 per-history audit; never pooled).
   - Scaling `Q_i(r, v) := h ell L_*(D') Q_i^{leaf}(r, v)` satisfies: mass `>= h B_*`, row projection `<= L_* f|_T(r) <= f|_T(r)`, ordinary column `<= h ell (L_*/L) m_v <= h m_v <= m_v`, tag-relative cap `<= (L_*/L) f|_T(r) m_v / max(w_{x_i}, w_v) <= f|_T(r) m_v / max(w_{x_i}, w_v)`.
   - Convertibility removal `(151.1)` (`M_conv <= 4 R_price Gamma / theta`) is purely combinatorial (independent of power-Gibbs). For `h >= eps`, remaining nonconvertible mass is `>= h B_* - eps B_*/2 >= h B_*/2`, so multiplying by `C = 2/(eps B_*)` gives column+arc cut bill `>= h/eps >= 1`. Maxflow `>= 1 - eps` yields `(U1.2)`.

---

## 2. Line-by-Line Audit of Theorem U2 (Automatic `(151.5)` in Astra's Residual Window)

**Verdict: VERIFIED (with explicit quantifier precision note on `k` and `eps`).**

1. **Exact Exponent Tracking:**
   - With `nu = s + 1/4`, `ell(D') = K^{1/(1-nu)} (D')^{-nu/(1-nu)}`, `a_0(D') = K^{1/(1-nu)} (D')^{-1/(1-nu)}`, we get:
     $$B_{\mathrm{R35}}(D') = \frac{5}{2^{20}} K^{1 + \frac{2+s}{1-\nu}} (D')^{-\frac{\nu + 1 + s}{1-\nu}}.$$
   - As `s -> 0`, the exponent of `K` in `B_*` tends to `11/3`, and the exponent of `D/eps` in `C = 2/(eps B_*)` tends to `1 + 5/3 = 8/3`.
   - In Astra's residual window (`s -> 0`, `K = p^{-o(1)}`, `M = p^{-omega(1)}`), for any fixed proper `F < H` (hence fixed `c_F, delta_F > 0` and fixed `q = q(F, c_F, delta_F) > 1/delta_F`) and any `D = p^{O(1)}`, `eps >= p^{-O(1)}`, `k = O(1)`:
     - `1 - s(q+1) -> 1 > 0`,
     - `C = p^{O(1)}`, `K^{-(q+1)} = p^{o(1)}`, `Lambda = 48 * 2^k = O(1)`,
     - `M^{1 - s(q+1)} = p^{-omega(1)}`, which beats every polynomial factor in `p`.
   - Thus both inequalities of `(U2.1)` hold automatically for all sufficiently large `p`.

2. **Root-Collision Trim Verification:**
   - Note a subtle point verified cleanly against R151 §4: for each tag `r` with retained mass `ret(r) = sum_{i,v} Q(r,i,v)/f(r) >= 1/2` (holding on `f`-mass `>= 1 - 2 eps`), R151 §4 works with the `f(r)`-normalized submeasure `Q(r, i, v)/f(r)` (without dividing by `ret(r)`). Summing over 2 sides and `k` roots gives collision mass `<= 2 C K^{-1} k M^{1-s} <= 1/4`, leaving mass `>= 1/2 - 1/4 = 1/4` across `J = 6 * 2^k` cells, hence one deterministic cell of mass `>= 1/(4J)` with `mu_r(v) <= C m_v / w_v`. Sampling with probability `Lambda mu_r(v)/c_v <= 1` (`Lambda = 8J`) yields `(U2.2)` exactly.

3. **Explicit Quantifier Precision Note:**
   - Theorem U2 omits an explicit bound on `k` (number of frozen roots) and `eps` in its statement. If `k` grows as `omega(log(1/M))` (verified in `check_r2_s2_01` at `M = 10^{-600}`, `k = 1800`), then `Lambda = 48 * 2^k` violates `(U2.1)`. Theorem U2 requires **`k = O(1)`** (or `k = o(log(1/M))`) and **`eps >= p^{-O(1)}`** (both standard in the EH induction where `k <= |V(H)|`).

---

## 3. Line-by-Line Audit of Theorem U3 (Simultaneous `k`-Bank Tree Near-Full Tester Amplification)

**Verdict: VERIFIED AFTER RIGOROUS REPAIR (Real Quantitative Omission in `B_k(D')`).**

Auditing Theorem U3 line-by-line against Dot-1 R84 (`e9a2c04`, §§2–5) confirms the overall logic is sound, **but exposes three bugs in the stated theorem**:

1. **BUG 1 (MAJOR CONSTANT OMISSION IN `B_k(D')` AND `C_k`):**
   - In R84 §3, a deficient tree edge yields a subset `C` with `pi(C) >= eta_0/2` (`eta_0 = 1/(100(k-1))`) and no-width-step exponent `beta_k = 1/(4k)`, forcing
     $$m(C) \ge \left(\frac{\eta_0}{2}\right)^{1/\beta_k} m(B_i) = \bigl(200(k-1)\bigr)^{-4k} m(B_i) =: c_k m(B_i) \ge c_k a_0(D').$$
   - In R84 §4, `L >= P / (rho U) >= c_k a_0(D') / 20 =: L_*`, and `g_F = Delta^2 U / (128 k) >= (25 / (2^{17} k)) K a_0(D')^s`.
   - Therefore the true tester mass constant is:
     $$B_k^{\mathrm{rep}}(D') = \frac{5\,c_k}{2^{19} k}\,K\,\ell(D')\,a_0(D')^{1+s}, \qquad c_k := \bigl(200(k-1)\bigr)^{-4k}.$$
   - **Theorem U3 completely omitted `c_k`**, overstating `B_k(D')` (and understating `C_k`) by:
     - `k = 2`: `200^8 = 2,560,000,000,000,000,000` (`2.56e18`),
     - `k = 3` (Strict Overlap 3-star): `400^{12} = 16,777,216,000,000,000,000,000,000,000,000` (`1.68e31`),
     - `k = 4`: `600^{16} \approx 2.82 \times 10^{44}`.
   - **Repair:** Replace `B_k(D')` by `B_k^{rep}(D')` above (note also that since there is no convertibility deletion for `k >= 3`, `C_k^{rep} = 1/(eps B_k^{rep}(D/eps))` already suffices, while `2/(eps B_k^{rep})` remains valid).

2. **BUG 2 (`F`-Copy Packing Cell Count and Collision Trim for `k` Banks):**
   - Theorem U3 asserts `(U2.2)` verbatim for `k` banks. With `k` mobile banks and `k_roots` frozen roots, a cell specifies: selected side (`k` choices), bank membership (`k+1` choices: `B_1, ..., B_k` or outside), and adjacency word (`2^{k_roots}` choices). Thus `J` must be updated to `J_k = k(k+1) 2^{k_roots}` (`Lambda_k = 8 J_k`), and the root-collision trim becomes `k * k_roots * C_k^{rep} K^{-1} M^{1-s} <= 1/4`. Both still hold automatically in Astra's residual window for fixed `k, k_roots`.

3. **BUG 3 (Direct Tree Mass Exponent — Conservative, Harmless):**
   - At a direct leaf on a subcut of mass `h >= eps`, R84 §5 glues a tree law of mass `>= 1 - (k-1) eta_0 = 0.99` with unary marginals `<= sigma_i / (h ell)` and tree-edge 2-marginals `<= (L_0 / (h ell)^2) sigma_i sigma_j / max(w_i, w_j)`. Scaling by `(h ell)^2` already meets all original unary and edge caps with mass `>= 0.99 (eps ell(D/eps))^2`. U3's stated threshold `0.99 (eps ell(D/eps))^k` is strictly smaller (for `k >= 3`), hence logically valid as a hypothesis, though `^2` is the sharp exponent.

4. **Verified R84 §3–§4 Thresholds:**
   - R84 §3 highset contradiction: `eta_0 - 8/L_cap = (15/16) eta_0 > eta_0/2`, net weight `(83/64) U > U`.
   - R84 §4 exact small-atom threshold: `k g_F (1 + 1/t_p) <= 665/131072`, so `k D' kappa_atom / ell(D') <= Delta/4 - 665/131072 = 4455/131072 = (891/4096) Delta`. Theorem U3's hypothesis `k D kappa_atom / (eps ell(D/eps)) <= 5/512 = 1280/131072` strictly implies R84's threshold.

---

## 4. Attack & Audit of the PR #5 Nonconvertible Hall Barrier (Polynomial Twin-Cell vs Original R35)

PR #5 (`grok-eh/r2-02-tester-to-native-r84-r151/stage2-hall-variational-attack.md` §5, `check_06_word_cell_barrier.py`) constructs the `C_5`-free family `G_n = (X U Y U Z, E)` (`|X| = |Y| = |Z| = n`, matching `x_i y_i`, complete `X-Z` and `Y-Z`, no internal edges), achieving near-full nonconvertible Hall (`Gamma_{XY} = 1/n`, `C = 3`, `mu(Z) = 1/3`) and first-order indicator KKT at `n = 3` (`u = 1/3, v = 1/3`).

### Part A: Exact Proof that Original R35 Universally KILLS the PR #5 Graph Family `G_n`

Every single one of the four hard R35 conditions kills `G_n` (verified in `check_r2_s2_02_pr5_twin_cell_r35.py`):

1. **(a) Sparse Row Ceiling `1/p = y_V(mu)` — KILLED for ALL `n >= 2` and ALL measures `mu`:**
   - For any probability measure `mu` on `G_n`:
     - Positive open rows: `mu(N(z)) = 1 - mu(Z)` and `mu(N(x)) >= mu(Z)`, so `max_v mu(N(v)) >= max(1 - mu(Z), mu(Z)) >= 1/2`.
     - Negative open rows: picking `x in X` with minimum `mu_x + mu_{y_x} <= (1 - mu(Z))/n` gives `mu(bar N(x)) >= ((n-1)/n)(1 - mu(Z))`; picking `z in Z` with minimum `mu_z <= mu(Z)/n` gives `mu(bar N(z)) >= ((n-1)/n) mu(Z)`. Hence `max_v mu(bar N(v)) >= (n-1)/(2n)`.
   - Therefore `y_V(mu) >= (n-1)/(2n) >= 1/4` for **every** probability measure `mu` on `G_n` (uniform: `y_V = 2(n-1)/(3n)`, giving `4/9` at `n=3`). Any sparse regime `p > 4` is impossible.

2. **(b) Small-Atom / Compatible-Packet Bound — KILLED for ALL `n >= 2` and ALL measures `mu`:**
   - `X, Y, Z` are three independent sets partitioning `V`, so `max(mu(X), mu(Y), mu(Z)) >= 1/3` for every `mu`. On any exact R35 optimizer, every independent set `I` obeys `m(I) <= kappa_atom = K^{-1} M^{1-s} = p^{-omega(1)}`, which fails universally on `G_n`. (At `n = 3`, `M >= 1/9` as well.)

3. **(c) Strict Positivity `eta > 0` — KILLED for ALL `n >= 2` whenever `s + xi <= 1`:**
   - Since `G_n` contains a non-edge `2K_1` as a proper induced subgraph, proper-support nonpositivity `L(2K_1, unif; 1/2, 1) = (s + xi - 1) log 2 <= 0` **forces `s + xi <= 1`** (i.e. `1 - s >= xi`).
   - On `G_n` with uniform `mu = 1/(3n)`, `u = 1/n`, `v = 1/3`, `y_V = 2(n-1)/(3n)`:
     $$\mathcal{L}(G_n) = -(1-s)\log(3n) - \xi\log\frac{2(n-1)}{3n} \le -\xi\log\bigl(3n \cdot \frac{2(n-1)}{3n}\bigr) = -\xi\log\bigl(2(n-1)\bigr) < 0$$
     for **every** `n >= 2` (at `n = 3`: `L(G_3) <= -xi log 4 < 0`).

4. **(d) Multi-Shore Restriction `T = X U Z = B_i U W_{w^*}` — KILLED IDENTICALLY for ALL `n >= 2` and ALL `s in (0,1), xi > 0`:**
   - `T = X U Z` induces `K_{n,n}` (`alpha(T) = n`, `omega(T) = 2`). Taking uniform `rho = 1/(2n)` and feasible prices `a' = 1/n, b' = 1/2` gives `y_T(rho) = (n-1)/(2n)`.
   - Remarkably, the ratio `y_V(mu_unif) / y_T(rho)` equals `(2(n-1)/(3n)) / ((n-1)/(2n)) = 4/3` **identically for every `n >= 2`**!
   - Hence for **every** `n >= 2` and **every** `s in (0, 1), xi > 0` (even without `s + xi <= 1`):
     $$\mathcal{L}(X \cup Z) - \mathcal{L}(G_n) = (1 - s)\log\frac{3}{2} + \xi\log\frac{4}{3} > 0.$$
   - Thus `G_n` can **never** satisfy `eta = L(G_n) > 0 >= L(X U Z)`.

### Part B: Why Killing `G_n` Does NOT Kill the General Polynomial Twin-Cell Family (**OPEN BARRIER**)

An honest audit must distinguish between killing the finite toy `G_n` and ruling out a general polynomial-width twin cell `W_{w^*}` on a hard R35 optimizer. A **modified polynomial twin-cell** inside a large hard R35 host survives all four naive checks (a)–(d) (verified in `check_r2_s2_02_pr5_twin_cell_r35.py`):

1. **(a) Sparse row ceiling survives:** Hall only requires `m(Z) >= (1 - eps)/(J C)` with `C = p^{Omega(1)}`. Setting `m(X) = m(Z) = p^{-3} <= 1/p` obeys `m(N(v)) <= 1/p` even if `X-Z` is **complete** in the sparse edge sign (and in R151 §4, `W_{w^*}(r)` is only a *per-tag* twin cell relative to the `k` roots of `r`, so `Z` need not even be complete to all of `X`).
2. **(b) Small-atom / compatible-packet bounds survive:** Replacing independent `Z` by a rich `H`-free internal graph `G[Z]` (with `M = p^{-omega(1)}`, `kappa_atom = p^{-omega(1)}`, containing induced copies of every proper `F < H` as required by Theorem U2) satisfies (b) while preserving `H`-freeness whenever `H` is prime (no nontrivial modules).
3. **(c) Radius floor / KL cancellation survives:** As PR #5 §2.3 proves, R35 (3) gives `y_W >= (ep)^{-1} w^{s/xi}`, so `s D(mu_W || mu) + xi log(p y_W) >= -xi` identically; the polynomial Hall width `w >= (1-eps)/C` cancels out.
4. **(d) Multi-shore restriction `S = X U Z` survives:** When `X-Z` is complete in the sparse positive sign and `X, Z` are internally sparse, `mu_S` on `S = X U Z` has `y_S(mu_S) >= 1/2 - o(1)`, so `xi log(p y_S(mu_S)) >= xi log(p/3) >> eta`. In R35's comparison budget `B_S(mu_S) = s D(mu_S || mu) + xi log(p y_S(mu_S)) + xi(1 - E_{mu_S} r) - eta`, a *large* `y_S` makes `B_S` **strictly more positive** (verified `B_S >= 9/20 > 0` at `p = 10^6, xi = 1/20, eta = 1/10`), which **helps** `L(S) <= 0` rather than contradicting it.

**Conclusion on PR #5:** The finite witness `G_n` is completely killed by R35 (a)–(d), **but the general polynomial-width twin-cell obstruction on a hard R35 owner (Glue Lemma G1) remains an OPEN BARRIER**. Breaking it requires a genuinely new mechanism (e.g., global variable-`mu` Euler stationarity / active-row simulation from Dot-1 R83 §2 coupled with prime-`H` non-module structure across multiple tags) rather than local Hall width or naive `X U Z` restriction.
