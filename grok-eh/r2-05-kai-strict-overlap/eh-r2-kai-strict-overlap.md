# Round 2 Independent Research Report: General Erdős–Hajnal Strict Overlap on the Exact Original R35 Global Optimizer

**Overall Status:** `PARTIAL` — **Regime 2 (PR #2 light-bank obstruction) CLOSED BY UNCONDITIONAL REFUTATION**; **R151 Near-Full Nonconvertible Hall & Automatic Fixed-Type Physical Witnesses TRANSFERRED UNCONDITIONALLY TO EXACT ORIGINAL R35 (all ranges)**; **Regime 1 (ultra-cold moderate range) and Regime 3 (outside widened moderate range) remain OPEN**; **Strict Overlap OPEN**, **General Erdős–Hajnal OPEN**.
**Date:** December 24, 2026
**Repository:** `/workspace/erdos-hajnal-research` (strictly read-only; zero modifications).
**Verification Scripts:** `/workspace/eh-r2-kai-work/` (all passing with exit code 0).

## Synchronized Branch HEADs Inspected (Read-Only)
| Branch | Commit | Role / Key Results |
|---|---|---|
| `origin/research/dot1-general-eh` | `e9a2c04` | **R84:** simultaneous $k$-bank tree native-or-tester descent on exact original R35 (+ **R83** `db5682b`, `e25b6da`) |
| `origin/research/dot2-general-eh` | `c55babb` | R67: significant actual splitters, Kraft $q$-bank extension, localization barrier |
| `origin/research/dot3-general-eh` | `b57c2b6` | **R151:** near-full nonconvertible Hall and fixed-type physical witnesses (on power-Gibbs R150) |
| `origin/research/astra-general-eh` | `ecf48ad` | R40: universal positivity gate (40.2)–(40.18), simultaneous induced matchings (40.19) |
| `origin/research/grok-general-eh` | `b3ec4a4` | Round 1 Master Synthesis `grok-eh/00-MASTER-SYNTHESIS.md`, PR #2 `01-strict-overlap/MANUSCRIPT.md`, Kai Round 1 `05-kai-strict-overlap/eh-kai-strict-overlap.md` |

All results below work **directly on the exact original R35 global optimizer** $(\mu, u, v)$ maximizing
$$\mathcal{L}(C, \rho; a', b') = s H(\rho) + \mathbb{E}_\rho \log(a' b') - \xi \log y_C(\rho)$$
with $\mathcal{L}(V, \mu; u, v) = \eta > 0$ and $\mathcal{L}(C, \rho; a', b') \le 0$ for every proper nonempty $C \subsetneq V$, in the hard limit $p = 1/y_V(\mu) \to \infty$, $s, \xi, \lambda = s/\xi \to 0$, $t = s + \xi$, $K = e^{-\xi} p^{-\xi}$, $M = \max_i m_i \le p^{-(1-o(1))/s}$. Neither LOGCARD-only nor fixed-reference power-Gibbs is substituted at any step.

---

## 1. PROVEN UNCONDITIONALLY

### Theorem R2-1 (Exact Singleton-Floor Upper Bound on Shore Mass & Unconditional Refutation of the PR #2 Light-Bank Route at All Sample Sizes $n$)
Let $(\mu, u, v)$ be **any** exact original R35 global optimizer on $V$, with $K = e^{-\xi} p^{-\xi}$. Then for **every** nonempty vertex subset $S \subseteq V$ of cardinality $n = |S|$:
$$K \mu(S)^s \le \left(\sum_{z \in S} u_z^{1/s}\right)^s \le n^s \max_{z \in S} u_z, \tag{R2-1.1}$$
and symmetrically using both price vectors simultaneously:
$$K \mu(S)^s \le \left(\sum_{z \in S} (u_z v_z)^{1/s}\right)^s \le n^s \max_{z \in S} (u_z v_z) \le n^s \Big(\max_{z \in S} u_z\Big)\Big(\max_{z \in S} v_z\Big). \tag{R2-1.2}$$

#### Proof
By the exact R35 singleton rank floor (R35 (1)/(3) applied to $T = \{z\}$), every vertex $z \in V$ satisfies $u_z v_z \ge K m_z^s$. Since $v_z \le 1$ (clique budget on $\{z\}$), $u_z \ge u_z v_z \ge K m_z^s$, hence
$$m_z \le \left(\frac{u_z v_z}{K}\right)^{1/s} \le \left(\frac{u_z}{K}\right)^{1/s} \qquad \forall z \in S.$$
Summing over $z \in S$, raising to the $s$-th power, and multiplying by $K$ yields both (R2-1.1) and (R2-1.2). $\square$

#### Corollary R2-1.1 (Vacuity of PR #2 Corollary G2 and Impossibility of $\mu(S) \ge \mu_*(p)$)
In `b3ec4a4:grok-eh/01-strict-overlap/MANUSCRIPT.md` §§5–6, let $k \ge 1$ be fixed, $J_0 = 8(k+1)$, $n = \lceil p^k \rceil$, and $\mu_*(p) = p^{(4 - 2J_0)/s}$. Then for **every** subset $S \subseteq V$ of size $n$ obeying $\max_{z \in S} u_z \le p^{-2J_0}$,
$$\mu(S) \le \lceil p^k \rceil \left(\frac{p^{-2J_0}}{K}\right)^{1/s} = \mu_*(p) \cdot \lceil p^k \rceil \exp\!\left(\frac{\xi + (\xi - 4)\log p}{s}\right) \le p^{-3/s} \mu_*(p) \ll \mu_*(p)$$
for all sufficiently large $p$ (since $s, \xi \to 0$ and $k$ is fixed). Consequently:
1. Hypothesis (G3) of Theorem G1 ($K\mu(S)^s > (2p^2+2)\max_S u_z$) **never holds** for any shore of size $n = \lceil p^k \rceil$ (since $n^s = p^{ks+o(1)} \to 1 < 2p^2+2$).
2. Proving $\mu(S) \ge \mu_*(p)$ on a fixed-$k$ shore of the R40 array (40.19) is **mathematically impossible**. The apparent "light-bank obstruction" of PR #2 §6 was an artifact of bounding $\mu(S) \le n \max_i m_i$ via the global atom ceiling $p^{-(1-o(1))/s}$ rather than the price-coupled singleton ceiling $m_z \le (u_z/K)^{1/s}$.

#### Corollary R2-1.2 (Impossibility of Rescuing Theorem G1 at ANY Sample Size $n \ge 1$ Under the Dot-3 R62 §1 Fingerprint Bound)
For **any** sample size $n \ge 1$ and **any** fixed stopping exponent $\gamma > 0$ (in Astra R40 §5.2 / Dot-3 R62 §1, $\gamma = 3$ and $w = p^{-C_*} n^{-\gamma}$), the fingerprint homogeneous-number upper bound is $\alpha_{\mathrm{num}}^{\mathrm{fp}}(n) = 2R(n) + 2$, where
$$R(n) = \left\lceil e p w^{-s/\xi} \log(1/w) \right\rceil + 1 > p \cdot (n^\gamma)^{s/\xi} = p \cdot (n^s)^{\gamma/\xi}.$$
For all sufficiently large $p$ (specifically, as soon as $\xi \le \gamma$), $(n^s)^{\gamma/\xi} \ge n^s$ for every $n \ge 1$, so by (R2-1.1):
$$K \mu(S)^s \le n^s \max_{z \in S} u_z < \frac{1}{2p} (2 R(n) + 2) \max_{z \in S} u_z \qquad \forall n \ge 1.$$
Thus **no choice of sample size $n \ge 1$** (polynomial, subexponential, or superexponential) can trigger Theorem G1 against the R62 fingerprint bound. **Regime 2 is unconditionally closed by refutation.**

---

### Lemma R2-2 (Independent Verification of R84 Fixed-Prior LOG Repair LP & Hereditary Clamping Redundancy)
On the exact original R35 global optimizer $(\mu, u, v)$, let $w \in \{u, v\}$ and $C \subseteq V$ satisfy $\operatorname{rank}_w(C) < \frac{3}{4} U$ (where $U = \operatorname{rank}_w(B) \le 1$). Define raw perturbed prices $a_i = \frac{9}{8} w_i$ for $i \in C$ and $a_i = w_i$ for $i \notin C$. Consider the unclipped primal LP
$$P := \min_{\ell \ge 0} \sum_{i \in V} \frac{m_i}{w_i} \ell_i \qquad \text{subject to} \qquad \sum_{i \in J} \ell_i \ge [a(J) - 1]_+ \quad \forall\, w\text{-compatible } J \subseteq V. \tag{R2-2.0}$$
Then:
1. **(Hereditary clamping redundancy):** For every feasible $\ell \ge 0$, the clamped vector $\tilde{\ell}_i := \min(\ell_i, a_i)$ remains feasible for (R2-2.0) with no larger objective value. Indeed, for any $w$-compatible $J$, partitioning $J = J_1 \sqcup J_2$ with $J_1 = \{i \in J : \ell_i \ge a_i\}$ and noting that $J_2 \subseteq J$ is also $w$-compatible gives
   $$\sum_{i \in J} \tilde{\ell}_i = a(J_1) + \sum_{i \in J_2} \ell_i \ge a(J_1) + (a(J_2) - 1) = a(J) - 1.$$
   Therefore adding $\ell_i \le a_i$ does not change the optimal value, and the exact dual LP has **no** negative slack term:
   $$P = \max_{\alpha_J \ge 0} \sum_{J : a(J) > 1} \alpha_J (a(J) - 1) \qquad \text{subject to} \qquad \sum_{J \ni i} \alpha_J \le \frac{m_i}{w_i} \quad \forall i \in V.$$
2. **(Exact blending lower bound on original R35):** Setting $w^{\mathrm{rep}} = a - \tilde{\ell}^*$ (feasible since $0 \le w^{\mathrm{rep}}_i$ and $w^{\mathrm{rep}}(J) \le 1$) and $w^{\mathrm{blend}} = \frac{1}{2} w + \frac{1}{2} w^{\mathrm{rep}}$ (feasible by convexity), we have $w^{\mathrm{blend}}_i / w_i = \frac{17}{16} - x_i \in [\frac{1}{2}, \frac{17}{16}]$ on $C$ and $1 - x_i \in [\frac{1}{2}, 1]$ outside $C$, where $x_i = \tilde{\ell}^*_i / (2 w_i)$. Since $\frac{d}{dt} \log t = \frac{1}{t} \le 2$ on $[\frac{1}{2}, \frac{17}{16}]$, $\log(\frac{17}{16} - x_i) \ge \log(\frac{17}{16}) - 2x_i$ and $\log(1 - x_i) \ge -2x_i$. Fixing $\mu$ and the complementary price vector in $\mathcal{L}(V, \mu; u, v)$ gives
   $$0 \ge \sum_{i \in V} m_i \log\frac{w^{\mathrm{blend}}_i}{w_i} \ge m(C) \log\frac{17}{16} - P \implies P \ge m(C) \log\frac{17}{16} > \frac{m(C)}{20}.$$
3. **(Exterior weight & dual mass):** For every $J$ with $a(J) > 1$, $a(J) - 1 \le \frac{1}{8} w(J \cap C) < \frac{3}{32} U < \rho U$ ($\rho = \frac{27}{32}$), so $L := \sum_J \alpha_J \ge \frac{P}{\rho U} \ge \frac{m(C)}{20}$, and $K_J := J \setminus C$ satisfies $w(K_J) = a(J) - \frac{9}{8} w(J \cap C) > 1 - \frac{27}{32} U = 1 - \rho U$.

(All remaining steps of R84 §§2–5 — deterministic potential $\Phi = \ell/(R W^\beta)$, highset width floor $m(B_i) \ge a_0(D)$, nearfull tree maxflow mincut with $\frac{21}{32} + \frac{21}{32} - \frac{1}{64} = \frac{83}{64} > 1$, polar rank contraction $(1 - \Delta + \Delta^2/128)/(1 - \Delta/4) < 1 - \Delta/2$, potential increase $(1-\Delta/4)/(1-\Delta/2) > 1$, and strict cardinality drop — were audited line-by-line and verified numerically with zero gaps.)

---

### Theorem R2-2 (Unconditional Transfer of R151 Near-Full Nonconvertible Hall & Automatic Fixed-Type Physical Witnesses to Exact Original R35 Across ALL Ranges)
Let $(\mu, u, v)$ be the **exact original R35 global optimizer** on $V$ (**no** power-Gibbs assumption, **no** LOGCARD assumption, and **no** moderate-range assumption $\limsup t\xi\log p < \log 2$). Let $X, Y \subset V$ be disjoint actual stocks, $f$ a normalized weak record on $(X, Y, \mathrm{meta})$ for a fixed history with per-history conditional unaries $\sigma, \tau \le D \mu$ ($D \ge 1$), $w \in \{u, v\}$ the price opposite to the required cross-sign $e$, and $\Gamma$ the exact native maxflow on $(X, Y)$ with rows $\sigma$, cols $\tau$, and arcs $\sigma_x \tau_y / \max(w_x, w_y)$.

Set $\beta = \frac{1}{8}$, $\nu = s + \frac{1}{4} < 1$, $\eta_0 = \frac{1}{100}$, $L_{\mathrm{cap}} = 12800$, $L_0 = 64 L_{\mathrm{cap}}^2$, $\Delta = \frac{5}{32}$, $c_2 = 200^{-8}$, and for $D' \ge 1$:
$$\ell_0(D') := \left(K (D')^{-\nu}\right)^{1/(1-\nu)}, \qquad a_0(D') := \frac{\ell_0(D')}{D'},$$
$$A_{\mathrm{orig}}(D') := \frac{0.99}{L_0} \ell_0(D'), \qquad B_{\mathrm{orig}}(D') := \frac{\Delta^2 K a_0(D')^s}{256} \ell_0(D') \min\!\left(1, \frac{c_2 a_0(D')}{20}\right).$$
Assume $2 (D/\varepsilon) K^{-1} M^{1-s} / \ell_0(D/\varepsilon) \le \Delta/8$ (automatic whenever $D/\varepsilon = p^{O(1)}$ since $M \le p^{-(1-o(1))/s}$). Fix $\varepsilon \in (0, 1)$, $\theta \in (0, 1]$, $R_{\mathrm{price}} \ge 1$, and set $A_* := A_{\mathrm{orig}}(D/\varepsilon)$, $B_* := B_{\mathrm{orig}}(D/\varepsilon)$, $C := \frac{2}{\varepsilon B_*}$. If
$$\Gamma < \min\!\left(\varepsilon^2 A_*,\; \frac{\theta \varepsilon B_*}{8 R_{\mathrm{price}}}\right), \tag{R2-2.1}$$
then:
1. **(Near-Full Nonconvertible Hall Law on Exact Original R35):** There exists a genuine sublaw $Q(r, i, v)$ supported entirely on $(\theta, R_{\mathrm{price}})$-nonconvertible records $(r, i, v)$ (as defined in Dot-3 R151 §2, with $x_i \sim_e v$, $v \ne x_i$) satisfying
   $$\sum_{r, i, v} Q(r, i, v) \ge 1 - \varepsilon, \quad \sum_{i, v} Q(r, i, v) \le f(r), \quad \sum_{r, i} Q(r, i, v) \le C m_v, \quad Q(r, i, v) \le \frac{C f(r) m_v}{\max(w_{x_i}, w_v)}. \tag{R2-2.2}$$
2. **(Automatic Fixed-Type Physical Witnesses for Every EH-Good $F$):** Whenever $D = p^{O(1)}$, $\varepsilon = p^{-O(1)}$, and $r$ has $k = O(1)$ root labels, for **every** fixed graph $F$ satisfying the Erdős–Hajnal property with exponent $\delta_F > 0$ (in particular, every proper induced subgraph of a minimal bad $H$), let $q = q(F, c_F, \delta_F) > 1/\delta_F$ be the fixed moment exponent of R151 (151.4) and $\Lambda = 8 J = 48 \cdot 2^k$. Then **both** the root-collision bound $2 C K^{-1} k M^{1-s} \le \frac{1}{4}$ and the R151 atom inequality
   $$\Lambda C K^{-(q+1)} M^{1 - s(q+1)} \le 1, \qquad s(q+1) < 1 \tag{R2-2.3}$$
   hold **automatically** for all sufficiently large $p$ (uniformly both inside and outside the moderate range, because $s, \xi \to 0 \implies K = p^{-o(1)}, C = p^{O(1)}$, while $M \le p^{-(1-o(1))/s}$ is superpolynomially tiny). Consequently, for $\varepsilon < 1/2$, there exists a genuine rooted induced-$F$ sublaw of total mass $\ge (1 - 2\varepsilon)/(8 J k_F)$ lying inside a single nonconvertible guard-word cell per tag, with all new labels distinct from the roots and every $i$-face bounded by $\Lambda^{i-1}(C K^{-(q+1)})^i \prod_{j=1}^i m_{v_j}^{1 - s(q+1)}$.
3. **($k$-Bank Tree Generalization):** The same subcut-Hall construction using R84 for any fixed $k$-bank tree $\mathcal{T}$ ($k \ge 2$) yields a near-full ($1 - \varepsilon$) tester Hall law whenever the maximum native $\mathcal{T}$-tree sublaw mass satisfies $\Gamma_{\mathcal{T}} < \varepsilon^2 A_{\mathrm{orig}, k}(D/\varepsilon)$, with convertibility deletion over any subset of tree edges whose pairwise native maxflows are below $\frac{\theta \varepsilon B_{\mathrm{orig}, k}(D/\varepsilon)}{8 k^2 R_{\mathrm{price}}}$.

#### Proof Sketch (Complete Chain)
For any subcut $T$ of old records with mass $h = f(T) \ge \varepsilon$, apply R84 ($k = 2$, audited in Lemma R2-2) to $f_T := f|_T / h$, whose conditional unaries are $\le (D/h)\mu$.
- **Direct branch:** R84 §5 outputs a native flow $F_T$ on $(X, Y)$ of mass $\ge 0.99 \ell_0(D/h)$ with row/col caps $\le \sigma/h, \tau/h$ and arc cap $\le (L_0/h^2) \sigma_x \tau_y / \max(w_x, w_y)$. Multiplying by $h^2/L_0$ fits original $\sigma, \tau$ and uninflated arcs, giving $\Gamma \ge h^2 A_{\mathrm{orig}}(D/h) \ge \varepsilon^2 A_*$, contradicting (R2-2.1).
- **Tester branch:** R84 §4 outputs a tester law $Q_T(r, i, v)$ of mass $\ge B_{\mathrm{orig}}(D/h) \ge B_*$, row $\le f_T(r)$, col $\le m_v$, and arc cap $\le f_T(r) m_v / \max(w_{x_i}, w_v)$ (after scaling by $\min(1, L_*)$ since $L_* \le L$). Multiplying by $h$ gives mass $\ge h B_*$, row $\le f|_T(r)$, col $\le h m_v \le m_v$, and arc cap $\le f|_T(r) m_v / \max(w_{x_i}, w_v)$.
- Deleting convertible records costs $\le 4 R_{\mathrm{price}} \Gamma / \theta < \varepsilon B_* / 2 \le h B_* / 2$ by R151 (151.1), leaving mass $\ge h B_* / 2$ on nonconvertible records for EVERY subcut $T$ of mass $\ge \varepsilon$. The finite bipartite maxflow-mincut Hall argument of R151 §3 then produces (R2-2.2) with $C = 2/(\varepsilon B_*)$.
- Part (2) follows verbatim from R151 §4 once we note that $d = s \to 0$, $K = e^{-\xi} p^{-\xi} = p^{-o(1)}$, $C = p^{O(1)}$, and $M^{1 - s(q+1)} \le p^{-(1 - o(1))/s}$ dominates every fixed polynomial in $p$. Part (3) replaces $k = 2$ by general $k$ in R84 §§2–5. $\square$

---

### Proposition R2-3 (Exact Structural Consequences Inside the Widened Moderate Range)
In Regime 1 (inside the widened moderate range (T2.4), assuming polynomial joint success fails), on the transported cut $(A, Z, X)$ of Astra R40 Theorem 40.3:
1. **No empty biclique of measure $> e^{-\Omega(1/t)}$:** Let $\delta_{\mathrm{gap}} := \liminf((1-t)(\beta_Z + \beta_X) - 1) > 0$. For every pair $(Z', X') \subseteq Z \times X$ with **zero** positive edges between $Z'$ and $X'$, Round 1 Theorem 2 (T2.2) forces
   $$\min(\rho(Z'), \nu(X')) \le \left(1 - \frac{\delta_{\mathrm{gap}}}{2}\right)^{1/t} = e^{-\Omega(1/t)},$$
   and symmetrically for $(A, Z)$ (despite cross-degree $b_z, c_z \le p^{-2J_0}$ on $1 - o(1)$ of $Z$).
2. **Macroscopic cross-neighborhoods:** For every good donor $z \in Z$ ($1 - o(1)$ of $Z$), $D_A(z), D_X(z) \ge d = p^{-o(1)}$ and $\max(u_a, u_z) \ge u_z$ force
   $$\mu(B_z) \ge \mu(A) d u_z = p^{-o(1)} u_z, \qquad \mu(C_z) \ge \mu(X) d u_z = p^{-o(1)} u_z,$$
   hence $\alpha_u(B_z)\omega_v(B_z) \ge K \mu(B_z)^s = p^{-o(1)} u_z^s \gg u_z$ (and similarly for $C_z$).
3. **Why R84 does not bypass the $(a, x)$ history cap in Regime 1:** Inside the widened moderate range, the two-bank native maxflows on $(A, Z)$ and $(Z, X)$ are already $\Omega(1)$ (Astra R40 (40.13) / Theorem 2), so R84 ($k = 3$) terminates in its direct tree branch on $A - Z - X$, which enforces only the two incident edge caps and does **not** enforce the non-tree history cap $\sum_z J(a, z, x) \le \tau_a \nu_x$ of (40.2).

---

## 2. BORROWED (Exact Citations)
- **Astra R35–R40 (`ecf48ad`):** Original global optimizer $\mathcal{L}$, singleton & subset rank floor $\alpha_u(T)\omega_v(T) \ge K \mu(T)^s$, radius floor R35 (20), R36 preparation, transported triple LP (40.2)–(40.3), Theorem 40.3, (40.13)–(40.19).
- **Dot-3 R62 §1 (cited in Astra R40 §5.2):** Distinct-label fingerprint encoding with $R(n) = \lceil e p w^{-s/\xi} \log(1/w) \rceil + 1$.
- **Dot-1 R84 (`e9a2c04`, `proofs/dot1-round84-simultaneous-tree-native-or-tester-descent.md` §§1–5):** Simultaneous $k$-bank tree native-or-tester descent on exact original R35 (independently audited and verified in Lemma R2-2 above).
- **Dot-3 R151 (`b57c2b6`, `proofs/dot3-round151-cold-cut-nearfull-ineligible-hall-and-fixed-type-witness.md` §§2–4):** Convertible deletion bound (151.1), finite bipartite maxflow-mincut Hall argument (§3), and EH-good moment/hypermatching packing (§4, (151.4)–(151.5)); transferred from power-Gibbs R150 to exact original R35 in Theorem R2-2 above.
- **Kai Round 1 (`b3ec4a4:grok-eh/05-kai-strict-overlap/eh-kai-strict-overlap.md`):** Theorems 1–3 and Corollary 1.1 (universal ultra-cold price forcing on all three shores, widened moderate range (T2.4), and matching-cut-free $H$ barrier for sampled matching $M_3$).

---

## 3. REFUTED

1. **PR #2 Light-Bank Closure Route ($\mu(S) \ge \mu_*(p) = p^{(4-2J_0)/s}$ on an array shore of size $n = \lceil p^k \rceil$, and all sample-size rescalings of Theorem G1 under R62 fingerprints):** **Unconditionally refuted** by Theorem R2-1 and Corollaries R2-1.1–R2-1.2.
2. **Closing Regime 1 using R35 optimality + bipartite interfaces $(A, Z), (Z, X)$ WITHOUT using $H$-freeness on the cross-edges:** **Refuted by Barrier Model 1** (verified in `verify_models_r1_r3.py`): take 3 copies $A, Z, X$ of a hypothetical EH-counterexample $G_0$ on $N = \exp(L_N)$ vertices with $\alpha(G_0) = \exp(\sqrt{L_N})$, $\log p = L_N^{1/3}$, $\xi = (\log p)^{-0.6}$, $s = \xi/100$, connected by random bipartite graphs of density $q = 10 L_N / \alpha(G_0)$. This satisfies the moderate-range condition $t\xi\log p < \log 2$, the exact R35 singleton floor $u \ge K(3N)^{-s}$, the proper-block R35 score drop $\mathcal{L}(A) - \mathcal{L}(V) = -(s+\xi)\log 3 < 0$, ultra-cold prices $u \ll p^{-C_0}$, native degrees $D_A(z), D_X(z) = 10 L_N \gg 1$, Subcase (I) $b_z c_z = q^2 \ll p^{-2J_0} u$, and transported triple LP cost $h \le q \ll p^{-D_*}$ — violating ONLY $H$-freeness on the cross-edges.
3. **Obtaining $q \ge 3$ mutually cold stocks or bounding $p y_S(\mu_S) \ll 1/\mu(S)$ from R84 / R151 alone outside the moderate range:** **Refuted by Barrier Model 2** (verified in `verify_models_r1_r3.py`): two anticomplete stocks $Z, X$ of mass $\mu(Z) = \mu(X) = p^{-\xi}$ with $\alpha_u(Z) = \alpha_u(X) = 1/2$, $\omega_v(Z) = \omega_v(X) = 1$, internal radius $p y_Z(\mu_Z) = p y_X(\mu_X) = p^\xi$, connected to $R = V \setminus (Z \cup X)$ at density $q \ll 1/p$. Whenever $t\xi\log p \ge \log 2$, this satisfies $\mathcal{L}(Z) \le 0$, $\mathcal{L}(X) \le 0$, and $\mathcal{L}(Z \cup X) \le 0$, has no $q \ge 3$ mutually cold stocks, and forces both R84 and Theorem R2-2 into the **nonconvertible self-bank tester branch** ($v \in X$ for $x \in X$).

---

## 4. OPEN OBSTRUCTION (Exact Minimal Remaining Gaps)

With **Regime 2 eliminated**, Strict Overlap on the exact original R35 global optimizer is reduced to **two sharp open obstructions**:

1. **Regime 1 (Ultra-cold moderate range, inside (T2.4)):**
   Prove that for an arbitrary forbidden $H$ (with $\delta(H) \ge 2$ and matching-cut-free, since $\delta(H) \le 1$ is closed by Miya Theorem 2 and pure-$M_3$ is insufficient by Kai Round 1 Theorem 3), **$H$-freeness on the full cross-bipartite interfaces $(A, Z)$ and $(Z, X)$** — where $A, Z, X$ have internal density $1/p$, ultra-cold prices $u \le p^{-C_0}$, cross-density $b_z, c_z \le p^{-2J_0}$, native degrees $D_A, D_X \ge p^{-o(1)}$, and no empty biclique of measure $> e^{-\Omega(1/t)}$ — yields a contradiction (either via a pure-pair / empty-biclique theorem for ultra-sparse cuts between dense $H$-free stocks, or via a new $H$-forced cycle/history coupling that breaks the $(a, x) \in E$ and $b_z c_z \le p^{-2J_0} u_z$ dichotomy).

2. **Regime 3 (Outside the widened moderate range, $\limsup(s\xi\log p + \xi\log(p y_S(\mu_S)) + \log\omega(S)) \ge \log 2$):**
   By Theorem R2-2, any cold cut $\Gamma < \min(\varepsilon^2 A_*, \theta\varepsilon B_*/(8 R_{\mathrm{price}}))$ on the exact original R35 optimizer already produces a near-full ($1 - \varepsilon$) **nonconvertible Hall tester law** with **automatic fixed-type physical witnesses** for every proper induced subgraph $F$ of $H$ inside a single wrong/ineligible guard-word cell per tag. The exact minimal missing step is to prove that under arbitrary forbidden $H$ and full R35 optimality, this nonconvertible self-bank / exterior fixed-type witness population cannot persist without either forcing a literal native edge on the prescribed target bank pair or strictly improving the original R35 global score $\mathcal{L}$ (alternatively, constructing $q \ge 3$ mutually cold stocks or proving $p y_S(\mu_S) \ll 1/\mu(S)$ on the R36 stocks via a mechanism beyond R84/R151).

---

## 5. Numerical Verification Summary
All scripts in `/workspace/eh-r2-kai-work/` ran cleanly with `PYTHONDONTWRITEBYTECODE=1 python3` (exit code 0):
- `verify_regime2_impossibility.py`: 500 random trials of (R2-1.1)–(R2-1.2) + asymptotic sweeps across $n \in [1, 10^{10^8}]$ confirming Corollaries R2-1.1 and R2-1.2.
- `verify_r84_r151_transfer.py`: 200 random-graph tests of hereditary clamping redundancy (Lemma R2-2), exact verification of all R84 §§3–4 constants, and verification of automatic satisfaction of (R2-2.3) / (151.5) across both moderate and outside-moderate parameter regimes.
- `verify_models_r1_r3.py`: Verification of all R35 score, singleton-floor, and Astra R40 inequalities for Barrier Models 1 and 2.
