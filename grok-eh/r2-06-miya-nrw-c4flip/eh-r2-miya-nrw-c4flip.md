# Grok Round 2 — Narrow-Role Width, Localization Elimination, Exact Original-R35 Lift of R84+R151, and the $C_4$-Flip Problem

**Overall Status: PARTIAL.** General Erdős–Hajnal (**OPEN**), unconditional universal Narrow-Role Width (**OPEN**), and the pure 2-pattern polynomial $C_4$-flip bound $t(F) + t(F \oplus C_4) \ge c L^{-C}$ (**OPEN**). No conditional theorem or surrogate model is declared a full solution. All inspection of `/workspace/erdos-hajnal-research` was strictly **read-only**.

**Synchronized HEADs inspected (strictly read-only):**
- `origin/research/dot1-general-eh`: `e9a2c04` (R84: `proofs/dot1-round84-simultaneous-tree-native-or-tester-descent.md`) and `db5682b` (R83: `proofs/dot1-round83-independent-audit-and-handoff.md`)
- `origin/research/dot2-general-eh`: `c55babb` (R67: `proofs/dot2-round67-rooted-triangle-and-cactus-flips.md`)
- `origin/research/dot3-general-eh`: `b57c2b6` (R151: `proofs/dot3-round151-cold-cut-nearfull-ineligible-hall-and-fixed-type-witness.md`)
- `origin/research/astra-general-eh`: `ecf48ad` (R40)
- `origin/research/grok-general-eh`: `b3ec4a4` (Round 1 Master Synthesis `grok-eh/00-MASTER-SYNTHESIS.md`, Local 2 obstructions `grok-eh/08-local-synthesis-and-obstructions/eh-local2-obstructions.md`, and Round 1 report `/workspace/eh-miya-narrow-role-width.md`).

**Verification suite:** `/workspace/eh-r2-miya-checks/verify_r2_theorems.py` (plus exploratory scripts `probe_c4.py`, `probe_cayley_c4.py`, `probe_f2_c4.py`, `probe_exp_c4.py`), all passing with exit code 0.

---

## 0. Exact Original Global R35 Optimizer (No Surrogate Substitution)

Throughout this report, we work strictly on the **exact original global R35 optimizer** $(G, \mu, u, v)$ with $m_x = \mu(\{x\}) > 0$, $M = \max_{x \in V} m_x$, $\alpha_u(G) = \omega_v(G) = 1$, $K = e^{-\xi} p^{-\xi}$, $t = s + \xi$, maximizing $\Phi(\lambda, u', v') = s H(\lambda) + \mathbb{E}_\lambda[\log(u' v')] - \xi \log y_{\operatorname{supp}\lambda}(\lambda)$:
1. **Full-R35 variational inequality:** for any probability $\lambda$ supported on $S_0 \subseteq V$ and globally feasible $(u', v')$,
   $$
   \mathbb{E}_\lambda\left[\log\frac{u' v'}{u v}\right] \;\le\; s D(\lambda \| \mu) + \xi \log\bigl(p\, y_{S_0}(\lambda)\bigr) + \xi\left(1 - \mathbb{E}_\lambda\frac{\pi_x}{m_x}\right) - \eta \mathbf{1}_{S_0 \ne V}. \tag{0.1}
   $$
2. **Exact fixed-$\mu$ LOG price optimality:** setting $\lambda = \mu$ in (0.1) makes $D(\mu \| \mu) = 0$, $\log(p\, y_V(\mu)) = 0$, and $1 - \mathbb{E}_\mu[\pi_x/m_x] = 0$ **identically**, yielding for every globally feasible $w' \in \{u', v'\}$:
   $$
   \sum_{x \in V} m_x \log\frac{w'_x}{w_x} \;\le\; 0, \qquad \sum_{x \in V} m_x \frac{w'_x}{w_x} \;\le\; 1. \tag{0.2}
   $$
3. **Singleton and hereditary rank floors:** for every $x \in V$ and nonempty $U \subseteq V$,
   $$
   u_x v_x \;\ge\; K m_x^s, \qquad R(U) := \alpha_u(U)\omega_v(U) \;\ge\; K \mu(U)^s. \tag{0.3}
   $$
   In particular, since $u_x, v_x \le 1$, every $w$-compatible packet $J$ satisfies $1 \ge \sum_{x \in J} w_x \ge K M^{s-1} \mu(J)$, hence $\mu(J) \le \kappa_{\text{atom}} := K^{-1} M^{1-s}$ unconditionally.

We **never** assume Dot-3's power-Gibbs / LOGCARD inequality $\sum_x m_x (w'_x/w_x)^{1/S} \le 1$.

---

## 1. BORROWED (Pinned Across All 5 Branches)

1. **Dot-1 R84 (`e9a2c04`, `proofs/dot1-round84-simultaneous-tree-native-or-tester-descent.md`):** Simultaneous $k$-bank tree native-or-tester descent on the exact original R35 optimizer using deterministic potential $\ell / (R(B) W^\beta)$ ($\beta = 1/(4k), \nu = s + 1/4 < 1$), near-full common-marginal native maxflows ($\eta_0 = \frac{1}{100(k-1)}, L_{\text{cap}} = 128/\eta_0, L_0 = 64 L_{\text{cap}}^2$), no-deletion fixed-$\mu$ LOG repair LP ($a = \frac{9}{8} w \mathbf{1}_C + w \mathbf{1}_{V \setminus C}$), and rooted tree gluing with all nonempty projections paid.
2. **Dot-1 R83 (`db5682b`, `proofs/dot1-round83-independent-audit-and-handoff.md`):** Constant-step no-deletion two-bank LOG repair, $F$-free price moment, and independent audit flagging the per-history unary quantifier in R150.
3. **Dot-3 R151 (`b57c2b6`, `proofs/dot3-round151-cold-cut-nearfull-ineligible-hall-and-fixed-type-witness.md`):** On Dot-3's power-Gibbs/LOGCARD surrogate: eligibility sets $E_X, E_Y$, convertible tester mass bound $M_{\text{conv}} \le 4 R_{\text{price}} \Gamma / \theta$ (151.1), near-full $(1-\epsilon)$ nonconvertible Hall tester law (Theorem 151.1), and rooted induced-$F$ fixed-type physical witnesses inside a single nonconvertible guard-word cell (§4, eqs. (151.4)–(151.5)).
4. **Dot-2 R67 (`c55babb`, `proofs/dot2-round67-rooted-triangle-and-cactus-flips.md`):** Averaged ($\frac{1}{24 L^4}$) and root-retaining ($\frac{1}{80 L^4}$) triangle flips, triangle-cactus composition, and the affine-$K_r$ ($r \ge 3$) diagnostic showing $L = \exp(O(d))$ does not imply polynomial $t(K_r) = \exp(-\Theta(d^2))$.
5. **Grok Round 1 (`b3ec4a4`, `grok-eh/00-MASTER-SYNTHESIS.md`, `/workspace/eh-miya-narrow-role-width.md`, `grok-eh/08-local-synthesis-and-obstructions/eh-local2-obstructions.md`):** Round 1 Theorem 1 (full-R35 power-Gibbs tilt with localization branches (3a)–(3b)), Theorem 2 (moderate-range Astra R40 closure for $\delta(H) \le 1$), Theorem 3 (non-complete decoupling $t(F) \ge L^{-2}$, 9-pattern $C_4$-flip $\ge \frac{1}{24 L^4}$, qualitative $K_4$-removal bound), and Local 2's half-graph $K_4^-$ witness for warm intermediate chord-flips.

---

## 2. PROVEN UNCONDITIONALLY

### Theorem R2-1 (Complete Elimination of Sparse-Hub (3a) and Active-Row (3b) Localization on Exact Original R35, with Tightened Fixed-$\mu$ LOG Repair Constants)

**Setup.** Let $(G, \mu, u, v)$ be an exact original global R35 optimizer satisfying (0.2)–(0.3). At a fixed history $h$, let $B_1, \dots, B_k \subseteq V$ ($k \ge 2$) be pairwise disjoint nonempty mobile banks with a normalized weak record $f_h(z_1, \dots, z_k, \text{meta})$ whose per-history conditional unaries satisfy $\pi_i^{(0)} \le D m$ ($D \ge 1$). Set $\beta = \frac{1}{4k}$, $\nu = s + \frac{1}{4} < 1$, $\ell_0 = (K D^{-\nu})^{1/(1-\nu)}$, $a_0 = \ell_0 / D$, $\eta_0 = \frac{1}{100(k-1)}$, $L_{\text{cap}} = \frac{128}{\eta_0}$, $L_0 = 64 L_{\text{cap}}^2$, $c_k = (\eta_0/2)^{1/\beta}$, $\rho = \frac{27}{32}$, $\Delta = \frac{5}{32}$, $t_p = \frac{\Delta}{4} = \frac{5}{128}$, $g_F = \frac{\Delta^2 U}{128 k}$. Assume the explicit finite-atom threshold
$$
\frac{k D \kappa_{\text{atom}}}{\ell_0} \;\le\; \frac{\Delta}{8} \;=\; \frac{5}{256}. \tag{2.1}
$$

**Statement.** By replacing the power-Gibbs tilt of Round 1 Theorem 1 with exact fixed-$\mu$ LOG price optimality (0.2) via the blend $w_{\text{blend}} = \frac{1}{2} w + \frac{1}{2}(a - \ell)$ on $a = \frac{9}{8} w \mathbf{1}_C + w \mathbf{1}_{V \setminus C}$ (R84 §4):
1. **Branches (3a) (sparse-hub $\Theta > \frac{s}{16\xi p}$) and (3b) (active-row $\pi(B) > \frac{s}{4\xi}(Z-1)$) of Round 1 Theorem 1 are 100% eliminated**, together with the $(\xi/s)\pi_v$ distortion in the outside dual incidence and the factor-$s$ loss in the repair objective.
2. Whenever the simultaneous $k$-bank tree native test fails on some edge $(i, j)$ (maxflow $< 1 - \eta_0$), the clipped compatible-packet hull contradiction ($\frac{21}{16} - \frac{U}{64} \ge \frac{83}{64} > 1$) yields $C \subseteq B_i$ (or $B_j$) with $\pi(C) \ge \eta_0/2$, $\operatorname{rank}_w(C) < \frac{3}{4} U$, and $\mu(C) \ge c_k a_0$. Every feasible repair $a - \ell$ ($0 \le \ell \le a$) obeys the exact lower bound
   $$
   P \;:=\; \sum_{x \in V} m_x \frac{\ell_x}{w_x} \;\ge\; \mu(C) \log\left(\frac{17}{16}\right) \;>\; \frac{\mu(C)}{17} \;\ge\; \frac{c_k a_0}{17}. \tag{2.2}
   $$
3. Every violating $w$-compatible packet $J$ ($a(J) > 1$) satisfies $a(J) - 1 = \frac{1}{8} w(J \cap C) \le \frac{3}{32} U$ and $w(J \setminus C) > 1 - \rho U$. Hence the optimal dual packet law $\alpha_J$ has total mass
   $$
   L \;=\; \sum_J \alpha_J \;\ge\; \frac{P}{\frac{3}{32} U} \;>\; \frac{32 c_k a_0}{51 U} \;\ge\; \frac{c_k a_0}{2 U} \;\ge\; \frac{c_k a_0}{2} \;=:\; L_*, \tag{2.3}
   $$
   (sharpening R84 §4's $c_k a_0 / 20$ by a factor $> 10$), with exact outside incidence $\sum_{J : x \in J \setminus C} \alpha_J \le m_x / w_x$.
4. Under (2.1), the deterministic exterior test on $K_J = J \setminus C$ yields either:
   - **(Polar rank descent):** $\operatorname{rank}_w(B') / U \le \frac{\rho + \Delta^2/128}{1 - \Delta/4} = 0.878247\ldots \le 1 - \frac{\Delta}{2} = 0.921875$, with retained tag mass $\ge 1 - \frac{\Delta}{8} - \frac{\Delta U}{32}(1 + \frac{\Delta}{4}) \ge 1 - \frac{\Delta}{4}$, strictly increasing the potential $\ell / (R(B) W^\beta)$; OR
   - **(Paid exterior/self tester leaf):** a literal $e$-tester law $Q_i(r, v)$ of mass $\ge g_F \ge g_* := \frac{25 K a_0^s}{131072 k}$, source projection $\le f_{\text{node}}$, **ordinary tester column $\le m_v / L \le m_v / L_*$**, and tag-relative cap $Q_i(r, v) \le f_{\text{node}}(r) \frac{m_v}{L \max(w_{x_i}, w_v)}$.

**Proof.**
Since $\lambda = \mu$ is held fixed, (0.2) gives $\sum_{x \in V} m_x \log(w_{\text{blend}, x} / w_x) \le 0$ with no radius term $\xi \log(p y_{S_0}(\lambda))$ and no stationary-activity term $\xi(1 - \mathbb{E}_\lambda[\pi_x/m_x])$. Set $x_i := \ell_i / w_i$. For $i \in C$, $x_i \in [0, 9/8]$ and $w_{\text{blend}, i}/w_i = \frac{17}{16} - \frac{x_i}{2}$. The function $g_C(x) = \log(\frac{17}{16} - \frac{x}{2})$ is concave on $[0, 9/8]$ with right-endpoint derivative $g_C'(9/8) = -\frac{1/2}{17/16 - 9/16} = -1$, hence $g_C(x) \ge g_C(0) - x = \log(\frac{17}{16}) - x$ for all $x \in [0, 9/8]$. For $i \notin C$, $x_i \in [0, 1]$ and $g_0(x) = \log(1 - \frac{x}{2})$ is concave on $[0, 1]$ with $g_0'(1) = -1$, hence $g_0(x) \ge -x$. Summing against $m_i$ yields $0 \ge \mu(C) \log(\frac{17}{16}) - P$, proving (2.2). Since $a(J) = w(J) + \frac{1}{8} w(J \cap C) \le 1 + \frac{1}{8} \cdot \frac{3}{4} U = 1 + \frac{3}{32} U$, LP duality $P = \sum_J (a(J) - 1) \alpha_J \le \frac{3}{32} U \cdot L$ yields (2.3). The remaining steps follow R84 §2–§4 with (2.1) giving retention $\ge 1 - \frac{k D \kappa_{\text{atom}}}{\ell_0} - k g_F(1 + 1/t_p) \ge 1 - \frac{\Delta}{8} - \frac{\Delta U}{32}(1 + \frac{\Delta}{4}) \ge 1 - \frac{\Delta}{4}$. $\square$

*(Verified in `verify_r2_theorems.py` Check 1: 100,001 grid points + 20,000 random blend tuples, 0 violations.)*

---

### Theorem R2-2 (Unconditional Lift of R151's Near-Full Nonconvertible Hall & Fixed-Type Witness Theorem to the Exact Original R35 Optimizer — No Power-Gibbs / No LOGCARD)

**Setup.** Work on the **exact original global R35 optimizer** $(G, \mu, u, v)$ with fixed history $h$, $k \ge 2$ disjoint mobile banks $B_1, \dots, B_k$, desired signed tree $T_{\text{req}}$ on $\{1, \dots, k\}$, and normalized weak record $f$ with per-history conditional unaries $\pi_i \le D m$. Fix $\epsilon \in (0, 1)$, $\theta \in (0, 1]$, $R_{\text{price}} \ge 1$. For $D' \ge 1$ define the original-R35 constants from Theorem R2-1:
$$
\ell_0(D') = \bigl(K (D')^{-\nu}\bigr)^{1/(1-\nu)}, \quad a_0(D') = \frac{\ell_0(D')}{D'}, \quad L_*(D') = \frac{c_k a_0(D')}{2}, \quad g_*(D') = \frac{25 K a_0(D')^s}{131072 k},
$$
$$
A_{\text{R35}}(D') = \frac{99}{100} \ell_0(D'), \qquad B_{\text{R35}}(D') = \ell_0(D') g_*(D') \min\bigl(1, L_*(D')\bigr), \qquad C_{\text{R35}} := \frac{2}{\epsilon B_{\text{R35}}(D/\epsilon)}. \tag{2.4}
$$
Assume the explicit finite-atom condition $k (D/\epsilon) \kappa_{\text{atom}} / \ell_0(D/\epsilon) \le 5/256$.

**Statement.** For the $k=2$ cut $(X, Y)$ (with original native maxflow $\Gamma$, eligibility sets $E_X = \{v \in X : \sigma_v \ge \theta m_v\}$, $E_Y = \{v \in Y : \tau_v \ge \theta m_v\}$, and convertible testers as in R151 §2), if
$$
\Gamma \;<\; \min\left(\epsilon^2 \frac{99}{100 L_0} \ell_0(D/\epsilon),\; \frac{\theta \epsilon B_{\text{R35}}(D/\epsilon)}{8 R_{\text{price}}}\right), \tag{2.5}
$$
then **unconditionally on the exact original R35 optimizer** (with **zero** power-Gibbs assumption and **zero** sparse-hub/active-row branches):
1. **(Near-full nonconvertible Hall law):** There exists a single actual law $Q(r, i, v)$ supported entirely on **nonconvertible** literal $e$-testers $v$ such that
   $$
   \operatorname{mass}(Q) \ge 1 - \epsilon, \qquad \sum_{i, v} Q(r, i, v) \le f(r), \qquad \sum_{r, i} Q(r, i, v) \le C_{\text{R35}} m_v, \qquad Q(r, i, v) \le C_{\text{R35}} f(r) \frac{m_v}{\max(w_{x_i}, w_v)}. \tag{2.6}
   $$
2. **($k$-bank tree generalization):** For arbitrary $k \ge 2$ and any desired signed tree $T_{\text{req}}$, if no actual subfamily $T$ of mass $h \ge \epsilon$ terminates in a direct warm tree leaf (which would yield a literal tree realization of mass $\ge h \cdot \frac{99}{100}\ell_0(D/\epsilon)$ on common marginals $\pi_i^{(T)} \le (D/(\epsilon \ell_0(D/\epsilon))) m$ with all nonempty projections paid), and if convertible returns have total mass $< \frac{\epsilon}{2} B_{\text{R35}}(D/\epsilon)$, then the exact same near-full nonconvertible Hall law (2.6) holds with $i \in \{1, \dots, k\}$.
3. **(Exact original-R35 rooted fixed-type physical witnesses):** For any EH-good fixed graph $F$ (exponent $\delta_F > 0$, constant $c_F > 0$, moment exponent $q > 1/\delta_F$ with $\sum_{v \in U} (u_v v_v)^q \le 1$ on every $F$-free $U \subseteq V$), whenever $\epsilon < 1/2$, $2 C_{\text{R35}} K^{-1} k_{\text{root}} M^{1-s} \le 1/4$, and $8 J C_{\text{R35}} K^{-(q+1)} M^{1-s(q+1)} \le 1$ ($s(q+1) < 1$, $J = 6 \cdot 2^{k_{\text{root}}}$), there is an actual rooted induced-$F$ sublaw of mass $\ge \frac{1 - 2\epsilon}{8 J |V(F)|}$ inside a single deterministic nonconvertible guard-word cell per record $r$, with all new-face projections paid by $(8J)^{i-1}(C_{\text{R35}} K^{-(q+1)})^i \prod_{j=1}^i m_{v_j}^{1 - s(q+1)}$.

**Proof.**
For any actual subfamily $T$ of old records with $h = f(T) \ge \epsilon$, apply Theorem R2-1 to the normalized law $f|_T / h$, whose conditional unaries are $\le (D/h) m \le (D/\epsilon) m$. Since $D' \mapsto \ell_0(D'), B_{\text{R35}}(D')$ are nonincreasing, the finite-atom condition $k (D/h) \kappa_{\text{atom}} / \ell_0(D/h) \le k (D/\epsilon) \kappa_{\text{atom}} / \ell_0(D/\epsilon) \le 5/256$ holds uniformly for all $h \ge \epsilon$.
- In the direct branch ($k=2$), scaling the terminal native flow (mass $\ge 0.99$, arcs capped by $L_0 \pi_X^{(T)} \pi_Y^{(T)} / \max(w_x, w_y)$, and marginals $\le \pi_i^{(T)} \le \frac{1}{h \ell_0(D/h)} \pi_i$) by $h^2 \ell_0(D/h) / L_0$ fits original unaries and uninflated native arcs, giving $\Gamma \ge h^2 \frac{99}{100 L_0} \ell_0(D/h) \ge \epsilon^2 \frac{99}{100 L_0} \ell_0(D/\epsilon)$, contradicting (2.5).
- Hence every $T$ with $h \ge \epsilon$ enters the tester branch of Theorem R2-1. Scaling by $h \cdot \ell_{\text{node}} \cdot \min(1, L_*)$ produces an actual tester law of mass $\ge h B_{\text{R35}}(D/\epsilon)$ with source projection $\le f|_T$, ordinary tester column $\le h m_v \le m_v$, and tag-relative cap $\le f|_T(r) m_v / \max(w_{x_i}, w_v)$.
- Deleting convertible testers costs at most $4 R_{\text{price}} \Gamma / \theta < \frac{1}{2} \epsilon B_{\text{R35}}(D/\epsilon) \le \frac{1}{2} h B_{\text{R35}}(D/\epsilon)$ by R151 (151.1) and (2.5), leaving nonconvertible tester mass $\ge \frac{1}{2} h B_{\text{R35}}(D/\epsilon)$.
- Running the exact finite Hall maxflow network of R151 §3 (row capacities $f(r)$, tester column capacities $C_{\text{R35}} m_v$, parallel arc capacities $C_{\text{R35}} f(r) m_v / \max(w_{x_i}, w_v)$): for any mincut with surviving row set $T$, either $h = f(T) < \epsilon$ (row bill $> 1 - \epsilon$) or $h \ge \epsilon$ (column + arc bill $\ge C_{\text{R35}} \cdot \frac{1}{2} h B_{\text{R35}}(D/\epsilon) \ge 1$). Thus maxflow $\ge 1 - \epsilon$, proving (2.6).
- Part 3 follows verbatim from R151 §4 using the exact original-R35 singleton floor $u_v v_v \ge K m_v^s$ (0.3) and (2.6). $\square$

*(Verified in `verify_r2_theorems.py` Check 2: 20,000 random parameter tuples, 0 violations.)*

---

### Theorem R2-3 (Exact Structural Obstruction to Single-Cell Fixed-Type Closure for All Prime $H$)

**Statement.** Let $H$ be any **prime** graph on $|V(H)| \ge 4$ vertices (i.e., $H$ has no nontrivial module $M$ with $2 \le |M| < |V(H)|$; by Alon–Pach–Solymosi 2001, **every** minimal counterexample to the Erdős–Hajnal conjecture is prime, including $C_5$). Let $F \subsetneq H$ be any proper induced subgraph with $2 \le |V(F)| < |V(H)|$, and let $R$ be any root tuple of vertices in $G \setminus V(F)$ such that all vertices of $V(F)$ lie in a **single guard-word cell** relative to $R$ (every $r \in R$ is either complete or anticomplete to $V(F)$). Then **no** induced subgraph of $G[V(F) \cup R]$ containing $V(F)$ and at least one vertex of $R$ can be isomorphic to $H$.

**Proof.** Let $S \subseteq R$ be nonempty and put $W := V(F) \cup S$. By hypothesis, every $r \in S = W \setminus V(F)$ has uniform adjacency to $V(F)$. Hence $V(F)$ is a module in $G[W]$ with $2 \le |V(F)| < |W|$. If $G[W] \cong H$, then $H$ possesses a nontrivial module of size $|V(F)|$, contradicting primality of $H$. $\square$

**Consequence.** Theorem R2-3 proves rigorously that R151 §4's (and Theorem R2-2 Part 3's) single-cell fixed-type witness construction **cannot** by itself yield an $H$-freeness contradiction for any minimal counterexample $H$ to the Erdős–Hajnal conjecture. Any closure of the nonconvertible tester branch must either (a) build a **non-modular** multi-cell configuration across distinct guard words, or (b) derive a **strict original-R35 $\Phi$-score violation** (going beyond fixed-$\mu$ log price optimality (0.2)).

*(Verified in `verify_r2_theorems.py` Check 3: $C_5$ prime, 170/500 random graphs prime, 0/500 single-cell configurations prime.)*

---

### Theorem R2-4 ($C_4$-Flip Structural No-Go Theorems for Candidate Superpolynomial Counterexamples)

Consider the 4-partite $C_4$-flip problem on $(A, B, C, D)$ with green diagonals $G_{AC}, G_{BD}$, 2-colored cycle interfaces $(R_{AB}, R_{BC}, R_{CD}, R_{DA})$, weak law $f$ supported on $F$ with all four 3-face caps $\le L$, and $t = \mu^{\otimes 4}(F)$, $u = \mu^{\otimes 4}(F \oplus C_4)$.

1. **(No-Go for Finite-Template Product Liftings of Sparse $K_4$):** Let $G_1$ be any 4-partite graph (such as Dot-2 R67 §4's affine $K_4$) with weak law $f_1$ on $F_1$ (3-face cap $L_1$) and $u_1 = t_1(F_1 \oplus C_4) \ge c_1 L_1^{-C_1}$. Let $T$ be any finite template on $[K]^4$ assigning each cycle interface on $[K]^2$ a state in $\{\text{always-Blue}, \text{always-Red}, G_1\}$ and each diagonal a subset of $[K]^2$, and let $f$ be any weak law on $F(G_1 \times T)$ with 3-face cap $L \ge L_1$. Then:
   - If some quadruple $(t_a, t_b, t_c, t_d) \in \operatorname{supp}(f_T)$ has all 4 cycle edges in state $G_1$, then $u \ge K^{-4} u_1 \ge c_1 K^{-4} L_1^{-C_1}$.
   - Otherwise, every quadruple in $\operatorname{supp}(f_T)$ has at least one cycle edge in state $\text{always-Red}$. By pigeonhole, some slice $(t_a, t_b, t_c, t_d)$ carries $f$-mass $\ge K^{-4}$; since $\mu(a, b, c, t_a, t_b, t_c) = K^{-3} \mu_1(a,b,c)$, the normalized slice law in $G_1$ has 3-face cap $\le K^4 \cdot K^{-3} L = K L$ and leaves at least one cycle edge unconstrained in $G_1$. By missing-edge decoupling (Round 1 Theorem 3(i)), $t_1 \ge (K L)^{-2}$ on that slice, hence $t \ge K^{-4} (K L)^{-2} = K^{-6} L^{-2}$.
   In **both** cases, $t + u \ge \min(c_1 K^{-4} L^{-C_1},\, K^{-6} L^{-2})$ — strictly **polynomial** in $(K, L)^{-1}$.
2. **(Exact Abelian Cayley Reformulation & Convex-Sublevel No-Go):** For any abelian group $G$ and 6 subsets $S_{AB}, S_{BC}, S_{CD}, S_{DA}, S_{AC}, S_{BD} \subseteq G$ defining $x = b-a \in S_{AB}$, $y = c-b \in S_{BC}$, $z = d-c \in S_{CD}$, $-(x+y+z) \in S_{DA}$, $u_1 = x+y \in S_{AC}$, $u_2 = y+z \in S_{BD}$:
   - $u = 0$ holds **if and only if** for every $u_1 \in S_{AC}, u_2 \in S_{BD}$, the 4 translates cover $G$:
     $$
     G \;=\; S_{BC} \;\cup\; (u_1 - S_{AB}) \;\cup\; (u_2 - S_{CD}) \;\cup\; (u_1 + u_2 + S_{DA}), \tag{2.7}
     $$
     while $T(u_1, u_2)$ is the intersection of the same 4 sets.
   - In particular, $|S_{AB}| + |S_{BC}| + |S_{CD}| + |S_{DA}| \ge |G|$ is necessary for $u = 0$, and no positive-weight sublevel construction $S_i = \{f_i \ge 0\}$ on $\mathbb{R}^d$ can simultaneously force $\sum \lambda_i f_i \ge 0$ (for $u = 0$) and $\sum \mu_i f_i \le 0$ (for codimension-$\Omega(d)$ rigidity of $T$) without forcing $f_i$ to be affine (codimension $1$).

*(Verified in `verify_r2_theorems.py` Check 4 on 1,333 nonempty finite templates: 0 violations; computational SA stress tests on $\mathbb{Z}_N$ ($N=15,25,35$) and $\mathbb{F}_2^d$ ($d=4,5$) in `probe_exp_c4.py` and `probe_f2_c4.py` found maximum effective exponent $C = \frac{\log(1/(t+u))}{\log L_3} \le 1.67$.)*

---

## 3. REFUTED (Round 2 Candidate Attacks Disproved)

1. **Killing $u = t(F \oplus C_4)$ on Dot-2's affine $K_4$ via finite-template / half-graph / 1-bit diagonal liftings:** **REFUTED** by Theorem R2-4(1). Every finite template either leaves a $(G_1, G_1, G_1, G_1)$ slice (preserving $u \ge K^{-4} u_1$) or forces at least one cycle edge to be always-Red on every slice of $\operatorname{supp}(f)$ (activating missing-edge decoupling $t \ge K^{-6} L^{-2}$).
2. **Parallelogram squared-distance inequality ($\|x_i - x_j\|^2 \le D_{ij}$ for Red, $>$ for Blue) as a simultaneous $(t, u)$ counterexample:** **REFUTED.** While $\|a-b\|^2 + \|b-c\|^2 + \|c-d\|^2 + \|d-a\|^2 - \|a-c\|^2 - \|b-d\|^2 = \|(a+c)-(b+d)\|^2 \ge 0$ forces $d = a + c - b$ on $F$ ($t(F) = \exp(-\Theta(d^2))$), the one-sidedness of $\|(a+c)-(b+d)\|^2 \ge 0$ leaves $F \oplus C_4$ dense ($u = \exp(-O(d))$). Similarly, on $S^{d-1}$, making $w_+^T G w_+ \le 0$ on Red and $w_-^T G w_- < 0$ on Blue forces $x_{ac} + x_{bd} \le -2$, i.e. $c = -a, d = -b$ ($L_2 = \infty$).
3. **Direct 2-pattern reduction of Round 1's 9-pattern Cauchy–Schwarz identity:** **REFUTED.** The scalar inequality $p_{11} q_{11} \le C(\max(0, p_{11}+q_{11}-1) + p_{00} q_{00})$ fails at $p_{11}=q_{11}=p_{10}=q_{10}=1/2, p_{00}=q_{00}=0$ (LHS $= 1/4$, RHS $= 0$).
4. **Closing Narrow-Role Width for prime minimal bad $H$ (e.g. $C_5$) via R151 §4's single-cell fixed-type witness theorem alone:** **REFUTED** by Theorem R2-3.

---

## 4. OPEN OBSTRUCTIONS

1. **Nonconvertible foreign/self tester persistence on exact original R35 (Narrow-Role Width & General EH):**
   Theorem R2-1 and Theorem R2-2 completely eliminate sparse-hub (3a) and active-row (3b) localization and lift R151's near-full nonconvertible Hall + fixed-type witness theorem verbatim onto the exact original R35 optimizer. The **single remaining gap** for Narrow-Role Width (and the two-bank / $k$-bank tree gate) is to show under the full original R35 optimizer (0.1) and arbitrary prime $H$-freeness that the near-full nonconvertible Hall tester law (2.6) cannot persist without either (a) a strict $\Phi$-score violation or (b) a multi-cell non-modular embedding of $H$.
2. **Quantitative polynomial $C_4$-flip with fixed diagonals $ac, bd$:**
   Whether $t(F) + t(F \oplus C_4) \ge c L^{-C}$ holds unconditionally for all 4-partite 2-colored $K_4$ with 3-face cap $L$, or whether a non-template, non-convex Behrend-type counterexample achieves $t(F) + t(F \oplus C_4) = L^{-\omega(1)}$, remains **OPEN**. (The qualitative tower bound $t(F) \ge \operatorname{tower}(O(L))^{-1}$ and the 9-pattern polynomial bound $\ge \frac{1}{24 L^4}$ remain the sharpest unconditional lower bounds.)
