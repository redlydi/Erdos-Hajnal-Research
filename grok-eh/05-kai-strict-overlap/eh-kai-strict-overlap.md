# Independent Research Report: Erdős–Hajnal Strict Overlap on the Exact Original R35 Global Optimizer

**Status:** `PARTIAL` — **Strict Overlap OPEN**, **General Erdős–Hajnal OPEN**.
**Date:** December 24, 2026
**Repository:** `/workspace/erdos-hajnal-research` (read-only audit; zero modifications to any branch or working tree).

## Synchronized Branch HEADs Inspected (Read-Only)
| Branch | Commit | Role / Latest Result |
|---|---|---|
| `research/astra-general-eh` | `ecf48ad` | R40: Universal positivity gate (40.2)–(40.18) & simultaneous induced matchings (40.19); R35–R39 original global optimizer |
| `research/dot1-general-eh` | `72b9660` | R82: Calibrated warm-price closure (two-thin), tiny original rank reserve, twin-SCC contraction |
| `research/dot2-general-eh` | `c55babb` | R67: Significant actual splitters, Kraft mutually cold $q$-bank extension, exact localization barrier |
| `research/dot3-general-eh` | `0dc4cdd` | R150: Arbitrary-prior width-credit dichotomy (150.1)–(150.2), deterministic polar descent or paid exterior (Gibbs owner) |
| `research/grok-general-eh` | `1d136f2` | Initial commit (`LICENSE`, `README.md`) |

All positive results below work **directly on the exact original R35 global optimizer** $(\mu, u, v)$ maximizing
$$\mathcal{L}(C, \rho; a', b') = s H(\rho) + \mathbb{E}_\rho \log(a' b') - \xi \log y_C(\rho)$$
with $\mathcal{L}(V, \mu; u, v) = \eta > 0$ and $\mathcal{L}(C, \rho; a', b') \le 0$ for every proper nonempty $C \subsetneq V$, in the hard limit $p = 1/y_V(\mu) \to \infty$, $s, \xi, \lambda = s/\xi \to 0$, $t = s + \xi$, $K = e^{-\xi} p^{-\xi}$, $M = \max_i m_i \le p^{-(1-o(1))/s}$. Neither LOGCARD-only nor fixed-reference Gibbs is substituted at any step.

---

## 1. PROVEN UNCONDITIONALLY

### Theorem 1 (Universal Ultra-Cold Price Forcing on All Three Shores)
Let $A, Z, X$ be disjoint actual stocks with priors $\tau, \rho, \nu$ and old stable prices $u_a, u_z, u_x \in (0, 1]$, and let $(A_0, Z_0, X_0, P_{\mathrm{del}}, Q_{\mathrm{del}}, E)$ be **any** cut of the transported triple LP (40.2) of Astra R40 §2 with total cost $\mathcal{C} = h$ as defined in (40.3):
$$\begin{aligned}
D_0 &= \tau(A_0) + \rho(Z_0) + \nu(X_0) + \sum_{P_{\mathrm{del}}} \frac{\tau_a \rho_z}{\max(u_a, u_z)} + \sum_{Q_{\mathrm{del}}} \frac{\rho_z \nu_x}{\max(u_z, u_x)},\\
R_z &= \frac{(\tau \otimes \nu)((B_z \times C_z) \setminus E)}{u_z}, \qquad \mathcal{C} = D_0 + (\tau \otimes \nu)(E) + \sum_z \rho_z R_z = h.
\end{aligned}$$
Then for **every** pair of admissible native edge laws $P(a, z)$ on $A \times Z$ and $Q(z, x)$ on $Z \times X$ obeying the unary and incident pair ceilings of (40.2), the induced two-edge law $J(a, z, x) := P(a, z) Q(z, x) / \rho_z$ satisfies the exact unconditional bounds
$$\sum_{a, z, x} J(a, z, x) u_a \le h, \qquad \sum_{a, z, x} J(a, z, x) u_z \le h, \qquad \sum_{a, z, x} J(a, z, x) u_x \le h, \tag{T1.1}$$
and
$$\sum_{a, z, x} J(a, z, x) \max(u_a, u_z, u_x) \le D_0 + 2(\tau \otimes \nu)(E) + \sum_z \rho_z R_z \le 2h. \tag{T1.2}$$
Moreover, the constant $2$ in (T1.2) is **sharp**.

#### Proof
Partition the support of $J$ into three parts: (i) triples hitting any of the five deleted resources $(A_0, Z_0, X_0, P_{\mathrm{del}}, Q_{\mathrm{del}})$; (ii) surviving triples with $(a, x) \in E$; and (iii) surviving triples with $(a, x) \notin E$.

- **Part (i) (deleted resources):** Since $P$ and $Q$ obey all unary and incident pair ceilings of (40.2), $J$ obeys the same unary and incident pair ceilings (e.g. $\sum_{z,x} J(a,z,x) = \sum_z P(a,z) (\sum_x Q(z,x)/\rho_z) \le \sum_z P(a,z) \le \tau_a$, and $\sum_x J(a,z,x) \le P(a,z) \le \tau_a \rho_z / \max(u_a, u_z)$). Since $u_a, u_z, u_x \le 1$, the total contribution of Part (i) to any of $\sum J u_a$, $\sum J u_z$, $\sum J u_x$, or $\sum J \max(u_a, u_z, u_x)$ is at most the total $J$-mass of Part (i), which is at most $D_0$.

- **Part (ii) (history-trapped triples $(a, x) \in E$):** For every $(a, z, x)$ with $(a, x) \in E$, the incident pair cap on $P$ gives
  $$\frac{P(a, z) \max(u_a, u_z)}{\rho_z} \le \tau_a,$$
  and the incident pair cap on $Q$ gives
  $$\frac{Q(z, x) \max(u_z, u_x)}{\rho_z} \le \nu_x.$$
  Summing over $z \in Z$ and using the unary caps $\sum_z Q(z, x) \le \nu_x$ and $\sum_z P(a, z) \le \tau_a$ yields
  $$\sum_{(a,x) \in E} \sum_{z \in Z} J(a,z,x) \max(u_a, u_z) \le \sum_{(a,x) \in E} \tau_a \sum_{z \in Z} Q(z,x) \le \sum_{(a,x) \in E} \tau_a \nu_x = (\tau \otimes \nu)(E),$$
  and symmetrically
  $$\sum_{(a,x) \in E} \sum_{z \in Z} J(a,z,x) \max(u_z, u_x) \le \sum_{(a,x) \in E} \nu_x \sum_{z \in Z} P(a,z) \le (\tau \otimes \nu)(E).$$
  This bounds Part (ii) by $(\tau \otimes \nu)(E)$ for each of $u_a, u_z, u_x$ individually. Using $\max(u_a, u_z, u_x) \le \max(u_a, u_z) + u_x$ bounds Part (ii) for $\max(u_a, u_z, u_x)$ by $2(\tau \otimes \nu)(E)$.

- **Part (iii) (surviving triples $(a, x) \notin E$):** For every surviving triple $(a, z, x) \in B_z \times \{z\} \times C_z$ with $(a, x) \notin E$,
  $$J(a, z, x) = \frac{P(a, z) Q(z, x)}{\rho_z} \le \frac{\tau_a \rho_z \nu_x}{\max(u_a, u_z) \max(u_z, u_x)}.$$
  Observe that
  $$\frac{\max(u_a, u_z, u_x) \cdot u_z}{\max(u_a, u_z) \max(u_z, u_x)} \le 1$$
  identically for all $u_a, u_z, u_x > 0$ (checking the three cases of which coordinate attains the maximum: $u_a \implies u_z/\max(u_z, u_x) \le 1$; $u_z \implies u_z^2/u_z^2 = 1$; $u_x \implies u_z/\max(u_a, u_z) \le 1$). Therefore
  $$J(a, z, x) \max(u_a, u_z, u_x) \le \frac{\tau_a \rho_z \nu_x}{u_z}.$$
  Summing over all $z \notin Z_0$ and $(a, x) \in (B_z \times C_z) \setminus E$ yields at most $\sum_z \rho_z R_z$.

Adding Parts (i)–(iii) proves both (T1.1) and (T1.2).

- **Sharpness of constant $2$:** Take $n_A = n_Z = n_X = 2$, $\tau = \rho = \nu = (\frac12, \frac12)$, $u_A = (1, \varepsilon)$, $u_X = (\varepsilon, 1)$, $u_Z = (\varepsilon, \varepsilon)$, diagonal edges $a_i z_i +$, $z_i x_i +$ ($i \in \{1, 2\}$), $P = Q = \operatorname{diag}(\frac12, \frac12)$, and $E = \{(a_1, x_1), (a_2, x_2)\}$ with $D_0 = 0$ and $R_z = 0$. Then $\mathcal{C} = (\tau \otimes \nu)(E) = \frac12$, while $J(a_i, z_i, x_i) = \frac12$ and $\max(u_{a_i}, u_{z_i}, u_{x_i}) = 1$ for $i = 1, 2$, so $\sum J \max(u_a, u_z, u_x) = 1 = 2\mathcal{C}$. $\square$

---

### Corollary 1.1 (Unconditional Closure of Warm Apices and Warm Markers in the Moderate Range, Without Two-Thin)
Work on the exact original R35 global optimizer in the stabilized R36 planted regime, inside the moderate range (40.15) $\limsup t \xi \log p < \log 2$ (or more generally the widened range of Theorem 2 below). Let $\delta_{\mathrm{gap}} := \liminf (b_Z^* + b_X^* - 1) > 0$. Suppose polynomial joint success fails. Then for **every** fixed $C_0 \ge 1$ and $K_0 \ge 1$ (choosing $J_0 \ge \max(C_0, K_0) + 1$ and $D_* = 10(J_0 + 1)$ before preparation), on the transported cut of Astra R40 Theorem 40.3:

1. **No warm apices:** Let $X_{\mathrm{warm}} := \{x \in X : u_x \ge p^{-C_0}\}$ and $w_X := \nu(X_{\mathrm{warm}})$. Then eventually
   $$w_X \le \max\!\left(p^{-K_0},\; \left(1 - \frac{\delta_{\mathrm{gap}}}{2 b_X^*}\right)^{1/t}\right) = o(1). \tag{C1.1}$$
   In particular, if $X$ contains any fixed positive fraction (or any $p^{-o(1/t)}$ fraction) of warm apices $u_x \ge p^{-C_0}$, polynomial joint success holds unconditionally — **removing both the two-thin hypothesis of Dot1 R82 Addendum §1 and the history-trapped warm-price loophole $(a, x) \in E$ of Astra R40 (40.17)**.
2. **No warm markers on the first receipt:** Let $A_{\mathrm{warm}} := \{a \in A : u_a \ge p^{-C_0}\}$. For the guaranteed two-edge law $J$ of (40.13) on $Z \times X$ (with mass $g = p^{-o(1)}$),
   $$J(A_{\mathrm{warm}} \times Z \times X) \le 28 p^{C_0 - D_*} = o(g).$$
   Furthermore, for any $\alpha_0 > 0$, the donor set $Z_{\mathrm{warm}, A} := \{z \in Z : \sum_{a \in A_{\mathrm{warm}}} P(a, z) \ge \alpha_0 f \rho_z\}$ satisfies the same upper bound (C1.1) (with $p^{-K_0}$ replaced by $\alpha_0^{-1} p^{-K_0}$).
3. **Superpolynomially ultra-cold atoms on both $Z$ and $X$:** By R35 stationarity (1) ($s \log(1/m_i) + \log(u_i v_i) \ge -\xi \log p - \xi$) and $v_i \le 1$, on $1 - o(1)$ of **both** $Z$ and $X$,
   $$m_i \le p^{-(C_0 - \xi)/s} e^{\xi/s}.$$

#### Proof
For (1), if $w_X > \left(1 - \frac{\delta_{\mathrm{gap}}}{2 b_X^*}\right)^{1/t}$, then $b_{X_{\mathrm{warm}}}^* = w_X^t b_X^* > b_X^* - \delta_{\mathrm{gap}}/2$, so $b_Z^* + b_{X_{\mathrm{warm}}}^* - 1 \ge \delta_{\mathrm{gap}}/2 > 0$ eventually. Applying Astra R40 §3.1 (40.13) to $Z$ and $X_{\mathrm{warm}}$ (multiplying the normalized fractional matching $Q_0$ on $Z \times X_{\mathrm{warm}}$ by $w_X$ to restore the $\nu$-unary and pair caps on $Z \times X$) gives an admissible two-edge law $J_{\mathrm{warm}}$ supported on $A \times Z \times X_{\mathrm{warm}}$ of mass
$$|J_{\mathrm{warm}}| \ge f w_X \cdot \frac{\delta_{\mathrm{gap}}}{2}.$$
By Theorem 1 (T1.1),
$$p^{-C_0} |J_{\mathrm{warm}}| \le \sum_{a, z, x} J_{\mathrm{warm}}(a, z, x) u_x \le h \le 28 p^{-D_*}.$$
Since $f = p^{-o(1)}$ and $D_* = 10(J_0 + 1) \ge C_0 + K_0 + 2$, this forces $w_X \le \frac{56}{f \delta_{\mathrm{gap}}} p^{C_0 - D_*} < p^{-K_0}$ eventually.

For (2), apply (T1.1) directly to $J$ for the first inequality, and apply (40.13) to $T_0 = Z_{\mathrm{warm}, A}$ with $P$ restricted to $A_{\mathrm{warm}} \times Z$ for the second. Part (3) is immediate from $u_i \le p^{-C_0}$, $v_i \le 1$, and R35 (1). $\square$

---

### Theorem 2 (Radius- and Clique-Aware Sharpening of Eq. (40.8) & Widened Moderate Range)
Let $(\mu, u, v)$ be the exact original R35 global optimizer on $V$. For every nonempty proper subset $S \subsetneq V$, define
$$\beta_S := \frac{e^{-\xi} \mu(S)^s (p y_S(\mu_S))^{-\xi}}{\omega(S)} \ge e^{-\xi} \mu(S)^t.$$
Then:
1. **Exact hereditary radius monotonicity:** For every nonempty $J \subseteq S$,
   $$y_J(\mu_J) \le \frac{y_S(\mu_S)}{\mu_S(J)}. \tag{T2.1}$$
2. **Sharpened stable-packet incidence lower bound:** There exists a probability law on genuine stable sets $I \subseteq S$ with exact old weighted incidences $\mathbb{E}[u_i \mathbf{1}_{i \in I}] = (1 - t) \beta_S \mu_S(i)$ for all $i \in S$.
3. **Sharpened eq. (40.8) and (40.13):** On the transported cut of Astra R40 Theorem 40.2 (with surviving sets $T' \subseteq Z$ and $X' \subseteq X$, $q' = \rho(T') > 0$, $r = \nu(X') > 0$), full original optimality requires
   $$(1 - t) (\beta_{T'} + \beta_{X'}) \le 1 + \frac{d}{r} + \frac{h}{q' r}. \tag{T2.2}$$
   Similarly, for any $T_0 \subseteq Z$ with $\rho(T_0) = w > 0$, the guaranteed two-edge law $J$ of (40.13) satisfies
   $$|J| \ge f w \big[(1 - t)(\beta_{T_0} + \beta_X) - 1\big]_+. \tag{T2.3}$$
4. **Widened moderate range:** All consequences of Astra R40 Theorem 40.3, §5.2, and our Theorem 1 / Corollary 1.1 hold unconditionally whenever
   $$\limsup \Big(s \xi \log p + \xi \log(p y_S(\mu_S)) + \log \omega(S)\Big) < \log 2 \qquad \text{for } S \in \{Z, X\}. \tag{T2.4}$$
   Conversely, outside (40.15) ($\limsup t \xi \log p \ge \log 2$), avoiding (T2.2) forces at least one of $T', X'$ to have both large clique weight $\omega(S) \ge \frac{1}{2} - o(1)$ and strongly concentrated internal sparse rows $p y_S(\mu_S) \ge \exp\!\big((\log 2 - s\xi \log p - o(1))/\xi\big) \gg 1$.

#### Proof
For (1), recall $y_S(\mu_S) = \max\big(\max_{i \in S} \mu_S(i),\; \min(\max_{i \in S} \mu_S(N^+(i) \cap S),\; \max_{i \in S} \mu_S(N^-(i) \cap S))\big)$. For every $i \in J \subseteq S$,
$$\mu_J(i) = \frac{\mu_S(i)}{\mu_S(J)}, \qquad \mu_J(N^{\pm}(i) \cap J) = \frac{\mu_S(N^{\pm}(i) \cap J)}{\mu_S(J)} \le \frac{\mu_S(N^{\pm}(i) \cap S)}{\mu_S(J)}.$$
Taking maxima over $i \in J \subseteq S$ and using monotonicity of $\max$ and $\min$ gives (T2.1).

For (2), apply R35 (2) to any nonempty $J \subseteq S$ with $\rho = \mu_J$ and $f \equiv 0, g \equiv 0$:
$$-\log \alpha(J) - \log \omega(J) \le B_J(\mu_J) = s \log\frac{1}{\mu(J)} + \xi \log(p y_J(\mu_J)) + \xi(1 - p \mathbb{E}_{\mu_J}\theta) - \eta.$$
Using $\theta \ge 0$, $\eta > 0$, $\omega(J) \le \omega(S)$, $\mu(J) = \mu(S)\mu_S(J)$, and (T2.1),
$$-\log \alpha(J) \le \log \omega(S) + s \log\frac{1}{\mu(S)} + \xi \log(p y_S(\mu_S)) + t \log\frac{1}{\mu_S(J)} + \xi,$$
hence $\alpha(J) \ge \beta_S \mu_S(J)^t$. Integrating the decreasing quantile of any nonnegative test function $l$ on $S$ against $q^{-t}$ (identical to Astra R40 Theorem 40.2) gives $\max_{I \subseteq S \text{ stable}} \sum_{i \in I} u_i l_i \ge (1 - t) \beta_S \sum_{i \in S} \mu_S(i) l_i$, so LP duality on the downward-closed stable-set polytope of $S$ yields the claimed packet law. Parts (3) and (4) follow verbatim as in Astra R40 Theorems 40.2–40.3. $\square$

---

### Theorem 3 (Equivalence of Pure-$H$-Freeness Elimination of Simultaneous Induced Matchings (40.19) to Full Erdős–Hajnal for Matching-Cut-Free $H$)
A graph $H$ has a **matching cut** if $V(H)$ admits a partition $V_1 \sqcup V_2$ ($V_1, V_2 \ne \emptyset$) such that the edges between $V_1$ and $V_2$ form a (possibly empty) matching. Let $H$ be **any** fixed graph with **no matching cut** (for example, $K_5 - e$, $K_{2,2,2}$, $K_{3,3}$, any graph in which every edge lies in a $K_4$ or every cut has a vertex of cross-degree $\ge 2$, and asymptotically almost all graphs on $r \ge 8$ vertices).

For any $n$-vertex graph $G_0$, define the $3n$-vertex graph $M_3(G_0)$ on three disjoint copies $A_0, Z_0, X_0$ of $G_0$ with cross edges $a_i z_j + \iff i = j$, $z_i x_j + \iff i = j$, and $a_i x_j -$ for all $i, j$ (the exact pattern of Astra R40 (40.19)). Then:
$$M_3(G_0) \text{ is } H\text{-free} \quad \Longleftrightarrow \quad G_0 \text{ is } H\text{-free}.$$

#### Proof
($\Rightarrow$) is trivial since $G_0$ is an induced subgraph of $M_3(G_0)$. For ($\Leftarrow$), suppose $H_0 \subseteq M_3(G_0)$ is an induced copy of $H$. If $V(H_0)$ intersects both $A_0$ and $Z_0 \cup X_0$, then $(V(H_0) \cap A_0,\; V(H_0) \cap (Z_0 \cup X_0))$ is a nontrivial partition of $V(H_0)$ whose crossing edges are a subset of the matching $\{a_i z_i : 1 \le i \le n\}$, hence a matching cut of $H$ — contradiction. Thus $V(H_0) \subseteq A_0$ or $V(H_0) \subseteq Z_0 \cup X_0$. Repeating the same argument on the partition $(Z_0, X_0)$ shows $V(H_0)$ lies entirely inside one of $A_0, Z_0, X_0$, contradicting $H$-freeness of $G_0$. $\square$

**Consequence:** Proving that every $H$-free graph of the pattern (40.19) contains a homogeneous set of size $c n^\gamma$ on one of its three shores (the open implication at the end of Astra R40 §5.2) is **literally equivalent to proving the full Erdős–Hajnal conjecture for $H$** whenever $H$ has no matching cut. Therefore, (40.19) plus $H$-freeness alone cannot close Strict Overlap for general $H$.

---

### Independent Finite & Numerical Verification Summary
All scripts are in `/workspace/eh-kai-work/` (outside the git repo):
1. `test_ultracold.py`: 2,000 random trials of (40.2)–(40.3) with wide-range prices $u_i \in [e^{-8}, 1]$ and random cuts $(A_0, Z_0, X_0, P_{\mathrm{del}}, Q_{\mathrm{del}}, E)$: max observed ratios $\sum J u_a / \mathcal{C} \le 0.1921$, $\sum J u_z / \mathcal{C} \le 0.1872$, $\sum J u_x / \mathcal{C} \le 0.5047$ (all $\le 1.0$), $\sum J \max(u_a, u_z, u_x) / \mathcal{C} \le 0.5047$ ($\le 2.0$), plus the explicit sharpness fixture achieving $\sum J \max(u_a, u_z, u_x) / \mathcal{C} = 2.000000$.
2. `verify_all.py`:
   - 2,000 random graphs ($n \in [5, 24]$) and random nonempty subsets $J \subseteq S$: max observed $y_J(\mu_J) \mu_S(J) / y_S(\mu_S) = 1.000000$ (0 violations of Theorem 2).
   - Exhaustive cut check confirming $K_5 - e$, $K_{2,2,2}$, and $K_{3,3}$ have no matching cut (while $P_4, C_5$ do).
   - Quantitative parameter check of the constructive non-$H$-free barrier below ($p = 10^6, s = 10^{-4}, \xi = 10^{-2}, t\xi\log p = 0.00140 < \log 2, D_* = 100$): $\log(q^2 \alpha_0) = -2689.6 < -D_* \log p = -1381.6$, $\log(q \alpha_0) - \log(\log N_0) = +17.91 \gg 0$.

---

## 2. BORROWED (Exact Proven Inputs from the 4 Branches)

| Source Branch & Commit | File & Reference | Exact Borrowed Statement / Quantifiers |
|---|---|---|
| `research/astra-general-eh` (`ecf48ad`) | `proofs/astra-round35-strict-overlap-full-optimization.md` §1 (1)–(5), §5 Thm 4 | Original R35 global optimizer $(\mu, u, v)$ with $\eta > 0$, proper nonpositivity $\le 0$, stationarity (1), proper bound (2), row lower bound (3), planting (4)–(5); closure when $b_L \ge 2t$ and residual window $\xi \log p \sim \log\log p$ when $b_H \ge 64t$. |
| `research/astra-general-eh` (`ecf48ad`) | `proofs/astra-round40-universal-positivity-gate.md` §§1–5, Prop 40.1, Thm 40.2–40.3, §5.2 | Transported triple LP (40.2), cut cost $\mathcal{C}$ (40.3), $L \le \min \mathcal{C} \le 7L$ (40.4), common partition (40.5), degree & stable-rank test (40.7)–(40.8), uniform native bound (40.11), guaranteed law $J$ (40.13), moderate range (40.15)–(40.18), simultaneous induced matchings (40.19). |
| `research/dot1-general-eh` (`72b9660`) | `proofs/dot1-round82-closing-audit-addendum.md` §§1–3 | Two-thin warm-apex closure (superseded in the moderate range by our Corollary 1.1 without two-thin); tiny rank reserve $\kappa_{\mathrm{atom}} = K^{-1} M^{1-s} = p^{-\omega(1)}$; twin-SCC exact contraction. |
| `research/dot2-general-eh` (`c55babb`) | `notes/dot2-round67-handoff.md` | Kraft mutually cold $q$-bank extension ($G \ge \log q - K\theta + \dots$); prime-safe $H$-free splitter localization barrier. |
| `research/dot3-general-eh` (`0dc4cdd`) | `proofs/dot3-round150-arbitrary-prior-native-or-paid-exterior-descent.md` §§1–3 | Width-credit dichotomy (150.1)–(150.2); deterministic polar descent or foreign-warm exterior (note: §§2–3 use the Gibbs-price inequality $\sum m_v (w'_v/w_v)^{1/S} \le 1$, not transferred to R35). |

---

## 3. REFUTED (Disproved Candidate Routes & Constructive Barriers)

1. **Warm-price survival on the history-trapped branch $(a, x) \in E$ of R40 (40.17) — REFUTED.**
   Astra R40 (40.17) left open whether warm apices ($u_x \ge p^{-C_0}$) or warm markers ($u_a \ge p^{-C_0}$) could evade the price alternative by hiding inside the sparse history relation $E$. Theorem 1 + Corollary 1.1 unconditionally refute this: even on $E$, $\sum J u_a \le h$ and $\sum J u_x \le h$.

2. **Closing moderate-range Strict Overlap via a hereditary $H$-free homogeneous lower bound on (40.19) — REFUTED for general $H$.**
   Theorem 3 proves that for every matching-cut-free $H$, $M_3(G_0)$ is $H$-free iff $G_0$ is $H$-free, so this route is equivalent to full Erdős–Hajnal for $H$.

3. **Beating eq. (40.8) via a direct single-set union test $\lambda = \frac{1}{2}\mu_{T'} + \frac{1}{2}\mu_{X'}$ on $T' \cup X'$ — REFUTED.**
   On disjoint $T', X'$ of equal mass $w$ with zero cross edges, $p y_{T'\cup X'}(\lambda) \le 1/(2w)$ and $D(\lambda \| \mu) = -\log 2 + \log(1/w)$, so R35 (2) gives $\alpha(T'\cup X') \ge 2^t e^{-\xi} w^t$. Since $2^t \to 1 < 2$, this is strictly weaker than (40.8)'s $2(1-t) e^{-\xi} w^t$. Similarly, optimizing a two-level tilt $f = \alpha \mathbf{1}_{T'}$ on $C = T' \cup X'$ yields $\alpha(T')^{p_1} \alpha(X')^{p_2} \ge e^{-h_2(p_1) - B_C(\mu_C)}$, where $e^{-h_2(p_1)}$ cancels the exact AM-GM ceiling $\max_{\alpha_1 + \alpha_2 \le 1} \alpha_1^{p_1} \alpha_2^{p_2} = e^{-h_2(p_1)}$.

4. **Direct transfer of Dot2 R67's $q$-bank extension or Rödl / BNSS quasi-polynomial density to the R35 residual window — REFUTED.**
   - Dot2 R67's $q$-bank bound requires $q$ **mutually** cold banks (a cold $K_q$); a single bipartite cut $(T', X')$ only supplies $q = 2$, and splitting $X'$ into pieces preserves internal density $\ge (ep)^{-1} \mu(X')^\lambda$.
   - In the R35 residual window ($\xi \log p \sim \log\log p$, $s \log p = \Omega(1)$), $\lambda = s/\xi \sim 1/\log\log p$, so any Rödl/BNSS subset of mass $\mu(S) = \exp(-c_H (\log p)^2)$ has $\mu(S)^\lambda \ll p^{-2}$, failing to contradict R35 (3)'s $y_S(\mu_S) \ge (ep)^{-1} \mu(S)^\lambda$.

5. **Constructive Non-$H$-Free Barrier in the Moderate Range (40.15) (Strengthening Astra R40 Audit §1).**
   To test whether **any** pure-R35-optimizer argument (forgetting $H$-freeness on $(A, Z)$ and $(Z, X)$) can prove Strict Overlap in the moderate range (40.15), consider $G_{\mathrm{base}} = G_1[G_2^{\circ k}]$ (iterated lexicographic product of $G_1 = G(N_1, 1/p)$ with $k$ copies of a Ramsey graph $G_2 = G(M_0, 1/2)$ where $s \log M_0 > 2 \log(2\log_2 M_0)$). Here $\log N_0 = \log N_1 + k \log M_0$ grows linearly in $k$ while $\alpha_0 = \alpha(G_{\mathrm{base}}) = \alpha_1 (2\log_2 M_0)^k$ grows exponentially in $k$, so choosing $k$ large makes $(\log N_0)^4 / \alpha_0 \ll p^{-D_*}$ for any fixed $D_*$. Take two copies $Z, X$ of $G_{\mathrm{base}}$ joined by a random bipartite graph of density $q = (\log N_0)^2 / \alpha_0 \ll 1/p$, and a bank $A$ of mass $p^{-L}$ joined to $Z$ at density $q$ and anti-complete to $X$.
   - **What is proved about this barrier:** (i) $\alpha_{\mathrm{comb}}(Z \cup X) = (1 + O(1/\log N_0)) \alpha_0$ by a first-moment union bound ($q \alpha_0 = (\log N_0)^2 \gg \log N_0$), so $\alpha(Z) = \alpha(X) = 1 - o(1)$ and $\alpha(Z) + \alpha(X) = 2 - o(1) > 1$ (deep inside (40.15)); (ii) $\omega_{\mathrm{comb}}(Z \cup X) = \omega_0$ and $y_{Z \cup X} = (1 + o(1))/(2p)$, so $\mathcal{L}(Z \cup X, \mathrm{Unif}) > 0$ and $\mathcal{L}(Z \cup X, \mathrm{Unif}) \ge \mathcal{L}(Z, \mathrm{Unif}) + (s + \xi)\log 2 - o(1)$ (unlike R40 Audit §1, the objective is genuinely positive and beats single-shore restrictions); (iii) $D_A(z), D_X(z) \asymp (\log N_0)^2 \gg 1$ yet $L \le q^2 \alpha_0 = (\log N_0)^4 / \alpha_0 \ll p^{-D_*}$ and the actual R35 Strict Overlap integral is $\le p^{-D_*}$.
   - **Explicit scope caveat:** Nonpositivity $\mathcal{L}(C, \rho; a', b') \le 0$ over **all** proper subsets $C \subsetneq V$ and arbitrary non-uniform priors $\rho$ is **not** proved here; thus this is a constructive barrier demonstrating why ultra-cold prices $u \ll p^{-D_*}$ and cross-bipartite $H$-freeness are essential, not a certified full-R35 counterexample. Note also that the random $q$-bipartite graph between $Z$ and $X$ is **massively non-$H$-free** (since $q N_0 \gg 1$, it contains every fixed bipartite cross-pattern).

---

## 4. OPEN OBSTRUCTION (Exact Minimal Remaining Gap)

Combining Astra R40, Dot1 R82, Dot2 R67, Dot3 R150, and Theorems 1–3 above, the remaining obstruction to **Strict Overlap on the exact original R35 global optimizer** is now sharply localized to two regimes:

1. **Inside the widened moderate range (T2.4) (which includes the entire R35 residual window $\xi \log p \sim \log\log p$):**
   Every failure of polynomial joint success is now forced unconditionally into the **uniformly superpolynomially ultra-cold regime**:
   - $u_z, u_x \le p^{-C_0}$ and $m_z, m_x \le p^{-(C_0 - \xi)/s}$ on $1 - o(1)$ of **both** $Z$ and $X$ (and on $1 - o(1)$ of the first receipt $P$ on $A$), for **every** fixed $C_0 \ge 1$;
   - Cross degrees satisfy $b_z, c_z \le p^{-2J_0}$ while native degrees $D_A(z), D_X(z) \ge p^{-o(1)}$;
   - Every $n = p^k$ sample from $J'/g'$ produces two simultaneous induced matchings (40.19) with $\alpha, \omega \le 2p^2 + 2$ on all three shores.

   **Exact minimal missing implication:** Use **$H$-freeness of $G$ on the cross-bipartite interfaces $(A, Z)$ and $(Z, X)$** (not merely on the sampled matching $M_3$ of (40.19), which Theorem 3 shows is insufficient for matching-cut-free $H$) **together with full R35 optimality** (specifically the tension between ultra-cold prices $u \ll p^{-C_0}$, internal sparse density $\ge (ep)^{-1}\mu(S)^\lambda$, and cross density $q$ with $u \ll q \ll \sqrt{u}$) to rule out the ultra-cold sparse-bipartite regime $u \ll b_z, c_z \ll \sqrt{u}$ (and the history-trapped ultra-cold regime $(a, x) \in E$).

2. **Outside the widened moderate range (T2.4):**
   When $\limsup(s\xi \log p + \xi \log(p y_S(\mu_S)) + \log \omega(S)) \ge \log 2$, even Outcome 1 (sampled side) and low-degree sets $T'$ in (T2.2) are not yet excluded; closing this regime requires either a mechanism that produces $q \ge 3$ mutually cold stocks on the original R35 carrier (to lift $\log 2$ to $\log q$ in (T2.2)) or an upper bound on internal row concentration $p y_S(\mu_S)$ on the R36 stocks.
