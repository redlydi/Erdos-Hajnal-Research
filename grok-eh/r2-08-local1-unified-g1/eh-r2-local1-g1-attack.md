# Round 2 Stage 2 — Direct Mathematical Attack on Glue Lemma G1
## Non-Uniform Splitter vs. Near-Module Dichotomy on the Exact Original Global R35 Optimizer

**Date:** 2026-12-24  
**Prerequisites:** `/workspace/eh-r2-local1-unified-chain.md` (Theorems **U1–U3** on exact original R35 from all 5 synced branches of `/workspace/erdos-hajnal-research`, read strictly read-only).  
**Verification script:** `/workspace/eh-r2-local1-g1-verify.py` (all checks passed with 0 violations).

**Honest Overall Status: PARTIAL — Glue Lemma G1 is SHARPLY REDUCED, NOT UNCONDITIONALLY CLOSED.**
- **Case B (Exact / Native-Near-Module $W^*$ relative to $X \cup Y$)** is **UNCONDITIONALLY REFUTED** in the **$\log 3$-extended moderate range** (strictly wider than both Astra R40's $\log 2$ moderate range and Kai's Theorem 2 $\log 2$ range), including the hidden trap where $X$ and $Y$ partition into opposite-sign sub-banks $X^+ \sqcup X^-$ and $Y^+ \sqcup Y^-$ (**Theorem G1-1 & Corollary G1-1.1**). This unconditionally forces a quantitative **two-sign native splitting lower bound** $\Omega((\log p)^{-2})$ between $(X_1, Y_1)$ and $W^*$.
- **Case A (Non-Uniform Splitter $x'$ on $W^*(r)$ or $W^*$)** yields an **unconditional induced-$H$ forcing theorem** whenever $(W^+, W^-)$ has a $\gamma$-regular pair supporting non-degenerate product-density $F_1, F_2$ packings (**Theorem G1-2**), **BUT** fails to close unconditionally in full generality because of **three sharp, machine-verified obstructions** (**Theorem G1-3**): homogeneous cross-cuts $G[W^+, W^-]$, dense regular cross-cuts with **twin-block / split-graph blowups** (verified on $H = C_5$ and $H = \text{House}$ with cross-density $\approx 0.5$ and $0$ induced copies of $H$), and the gap between **native** ($1/w$-weighted) splitting and $\Omega(1)$ **ordinary-measure** splitting in the sparse sign.

---

## 1. Setup: Global Wrong-Cell Reduction from Theorems U1–U2

Let $(m, u, v)$ be an exact global R35 optimizer in Astra's residual window for a fixed prime minimal bad graph $H$ with $\min(\delta(H), \delta(\bar H)) \ge 2$. Let $X, Y \subset V$ be disjoint mobile banks on a fixed history $h$ (encoding $k_0$ frozen guard roots $z_1, \dots, z_{k_0}$), with a normalized weak record $f(r)$ on $r = (x, y, \mathrm{meta})$ satisfying per-history unary caps $\sigma_x \le D m_x$ and $\tau_y \le D m_y$ ($D = p^{O(1)}$), required opposite sign $e \in \{+, -\}$, and compatible-packet price $w \in \{u, v\}$ ($w = u$ if $e = +$, $w = v$ if $e = -$), with complementary price $\bar w \in \{u, v\} \setminus \{w\}$.

Under `(U1.1)`, Theorem U1 gives a near-full nonconvertible tester law $Q(r, i, v)$ ($\mathrm{mass}(Q) \ge 1 - \varepsilon$) satisfying `(U1.2)` with common physical column cap $\sum_{r, i} Q(r, i, v) \le C m_v$ ($C = p^{O(1)}$).

There are at most $J := 2 \cdot 3 \cdot 2 \cdot 2^{k_0} = 12 \cdot 2^{k_0} = O_H(1)$ global cell types $\tau_{\mathrm{cell}} = (i, \text{bank-status}, s_{\mathrm{other}}, \mathbf{w})$ specifying:
- the active side $i \in \{X, Y\}$ (with $x_i \sim_e v$ literally),
- whether $v \in X$, $v \in Y$, or $v \notin X \cup Y$,
- the literal adjacency sign $s_{\mathrm{other}} \in \{+, -\}$ between $v$ and the opposite endpoint $x_{\mathrm{other}(i)}$, and
- the literal adjacency word $\mathbf{w} \in \{+, -\}^{k_0}$ of $v$ to the $k_0$ frozen guard roots.

By pigeonholing over the $J$ cell types, there exists a single global cell type $\tau^* = (i^*, \text{status}^*, s_Y, \mathbf{w}^*)$ (w.l.o.g. $i^* = X$) whose restriction $Q^*(r, v)$ has total mass
$$c_0' := \mathrm{mass}(Q^*) \ge c_0 := \frac{1 - \varepsilon}{J} = \Omega_H(1).$$
Define the **global wrong guard-word cell**
$$W^* := \{v \in V : v \text{ has } \text{status}^* \text{ and frozen guard word } \mathbf{w}^*\},$$
its marginal tester measure $q_v := \sum_r Q^*(r, v)$, and its normalized probability measure $\rho_{W^*}(v) := q_v / c_0'$. Then:
1. **Polynomial physical mass and ordinary density:** $q_v \le C m_v$, so $\rho_{W^*} \le D_W m$ with $D_W := C / c_0' \le C / c_0 = p^{O(1)}$, and
   $$m(W^*) \ge \frac{c_0'}{C} \ge \frac{1 - \varepsilon}{J C} = p^{-O(1)}.$$
2. **Tag-specific wrong cell:** For each tag $r = (x, y)$, $W^*(r) = W^* \cap N_e(x) \cap N_{s_Y}(y)$.
3. **Genuine native $e$-flow between $X$ and $W^*$:** Summing `(U1.2)` over $y$ gives $P^*(x, v) := \sum_y Q^*(x, y, v)$ supported on literal $e$-pairs $x \sim_e v$ with $\mathrm{mass}(P^*) = c_0' \ge c_0$, $\sum_v P^*(x, v) \le \sigma_x$, $\sum_x P^*(x, v) = q_v$, and
   $$P^*(x, v) \le C \frac{\sigma_x m_v}{\max(w_x, w_v)}.$$
4. **Opposite-bank incidence:** $R^*(y, v) := \sum_x Q^*(x, y, v)$ is supported on literal $s_Y$-pairs $y \sim_{s_Y} v$ with $\mathrm{mass}(R^*) = c_0'$, $\sum_v R^*(y, v) \le \tau_y$, $\sum_y R^*(y, v) = q_v$.

*(Crucial distinction vs. single-tag mass:)* While the **pooled** global wrong cell $W^*$ always has polynomial physical measure $m(W^*) \ge c_0/C = p^{-O(1)}$, a **single** tag's wrong cell $W^*(r)$ only satisfies $m(W^*(r)) \ge \Omega(w_x / C)$, which can be superpolynomially small $p^{-\omega(1)}$ in the ultra-cold regime $w_x \le p^{-C_0}$.

---

## 2. Case B: Robust 3-Block Rank-Product Sub-Additivity & Refutation of Near-Module Collapse in the $\log 3$-Moderate Range

### Lemma 2.1 (Thinned Local LOG-Optimal Witness Laws on Exact R35)
Let $S \subseteq V$ be any nonempty subset and $\rho_S$ any probability measure supported on $S$ with $\rho_S \le D_S m$. Let $(u_S, v_S)$ be the exact local fixed-prior LOG optimum maximizing $\sum_{i \in S} \rho_S(i) \log(a_i b_i)$ over $(a, b) \in \mathcal{I}(G[S]) \times \mathcal{C}(G[S])$, and let $\mathcal{D}_S^u, \mathcal{D}_S^v$ be its saturated witness distributions ($\Pr(i \in I_S) = \rho_S(i)/u_S(i)$, $\Pr(i \in K_S) = \rho_S(i)/v_S(i)$). For any clipping parameter $R \ge 4$, define thinned random packets $\bar I_S \subseteq I_S$ and $\bar K_S \subseteq K_S$ by independently retaining each $i \in I_S$ with probability $\min(1, R u_S(i)/u_i)$ and each $i \in K_S$ with probability $\min(1, R v_S(i)/v_i)$. Setting $\tilde\alpha_R(S) := \mathbb{E}[u(\bar I_S)]$ and $\tilde\omega_R(S) := \mathbb{E}[v(\bar K_S)]$, we have:
1. **Bounded inclusion:** $\Pr(i \in \bar I_S) \le R \rho_S(i) / u_i$ and $\Pr(i \in \bar K_S) \le R \rho_S(i) / v_i$ for all $i \in S$.
2. **Exact R35 rank-product floor:** With $B_S(\rho_S) = s D(\rho_S \| m) + \xi \log(p y_S(\rho_S)) + \xi(1 - p\mathbb{E}_{\rho_S}\theta) - \eta$,
   $$\tilde\alpha_R(S)\tilde\omega_R(S) \ge \exp\!\left(-B_S(\rho_S)\left(1 + \frac{4}{e R}\right)\right) \ge \Bigl(e^{-\xi} D_S^{-s} (p y_S(\rho_S))^{-\xi}\Bigr)^{1 + 4/(e R)}. \tag{G1.1}$$

**Proof.** Since $u|_S \in \mathcal{I}(G[S])$ is feasible, first-order concavity of $\sum \rho_S(i) \log a_i$ at $u_S$ in direction $u - u_S$ yields $\mathbb{E}_{\rho_S}[u/u_S] \le 1$. Set $r_u := u/u_S$ and $G_u := -\mathbb{E}_{\rho_S}[\log r_u] \ge 0$ (by Jensen). For $\bar r_u := \min(r_u, R)$, we have $\Pr(i \in \bar I_S) = (\rho_S(i)/u_i)\bar r_u(i) \le R \rho_S(i)/u_i$ and $\tilde\alpha_R(S) = \mathbb{E}_{\rho_S}[\bar r_u]$. For every $r \ge R \ge 4$, $r - 1 - \log r \ge r/4$ (since $1 - (1+\log 4)/4 > 0.403 > 1/4$ and $(1+\log r)/r$ decreases on $[1,\infty)$) and $\log(r/R) \le r/(e R)$, so $\max(0, \log(r_u/R)) \le \frac{4}{e R}(r_u - 1 - \log r_u)$. Taking expectations gives $\mathbb{E}_{\rho_S}[\max(0, \log(r_u/R))] \le \frac{4}{e R}(\mathbb{E}[r_u] - 1 + G_u) \le \frac{4}{e R} G_u$, hence
$$\log \tilde\alpha_R(S) \ge \mathbb{E}_{\rho_S}[\log \bar r_u] \ge -G_u\left(1 + \frac{4}{e R}\right).$$
The identical bound holds for $\tilde\omega_R(S)$ with $G_v := -\mathbb{E}_{\rho_S}[\log(v/v_S)] \ge 0$. By Astra R35 `(2)`, $G_u + G_v = \mathbb{E}_{\rho_S}\log\frac{u_S v_S}{u v} \le B_S(\rho_S) \le s \log D_S + \xi \log(p y_S(\rho_S)) + \xi$, giving `(G1.1)`. (Verified on 10,000 random distributions in `eh-r2-local1-g1-verify.py`: 0 violations.) $\square$

### Theorem G1-1 (Robust 3-Block Rank-Product Sub-Additivity on Exact R35)
Assume the setup of Section 1. Let $X_0 := \{x \in X : P^*(x, W^*) > 0\}$ and $Y_0 := \{y \in Y : R^*(y, W^*) > 0\}$. Note that $\sigma(X_0) \ge c_0'$ and $\tau(Y_0) \ge c_0'$ **even if $X$ and $Y$ partition into opposite-sign sub-banks** $X^+ \sqcup X^-$ and $Y^+ \sqcup Y^-$ seeing $W^*$ with different signs (neutralizing the sub-bank partition trap).

By max-flow min-cut on the native $e$-flow $\Gamma$ of `(U1.1)`, there exist subsets $X_1 \subseteq X_0$ and $Y_1 \subseteq Y_0$ with $\sigma(X_0 \setminus X_1) + \tau(Y_0 \setminus Y_1) \le \Gamma$ (so $\sigma(X_1), \tau(Y_1) \ge c_0' - \Gamma \ge c_0/2$) such that the total native $e$-arc area between $X_1$ and $Y_1$ is at most $\Gamma$. Define normalized priors $\rho_{X_1} := \sigma|_{X_1}/\sigma(X_1)$, $\rho_{Y_1} := \tau|_{Y_1}/\tau(Y_1)$, and $\rho_{W^*}$, and define the three pairwise native mismatches (using $w$ for sign $e$ and $\bar w$ for sign $\bar e$):
$$E_1 := \sum_{\substack{x \in X_1, y \in Y_1 \\ x \sim_e y}} \frac{\rho_{X_1}(x)\rho_{Y_1}(y)}{\max(w_x, w_y)} \le \frac{\Gamma}{\sigma(X_1)\tau(Y_1)}, \quad E_2 := \sum_{\substack{x \in X_1, v \in W^* \\ x \sim_{\bar e} v}} \frac{\rho_{X_1}(x)\rho_{W^*}(v)}{\max(\bar w_x, \bar w_v)}, \quad E_3 := \sum_{\substack{y \in Y_1, v \in W^* \\ y \sim_{\bar s_Y} v}} \frac{\rho_{Y_1}(y)\rho_{W^*}(v)}{\max(w_{s_Y, y}, w_{s_Y, v})},$$
where $w_{s_Y} := \bar w$ if $s_Y = e$ and $w_{s_Y} := w$ if $s_Y = \bar e$. Then for every $R \ge 4$, setting $\varepsilon_j := R^2 E_j$ ($j = 1, 2, 3$), we have **unconditionally on exact R35**:
$$\tilde\alpha_R(X_1)\tilde\omega_R(X_1) + \tilde\alpha_R(Y_1)\tilde\omega_R(Y_1) + \tilde\alpha_R(W^*)\tilde\omega_R(W^*) \le \begin{cases} (1 + \varepsilon_1)\bigl(1 + \max(\varepsilon_2, \varepsilon_3)\bigr) & \text{if } s_Y = e, \\ \bigl(1 + \max(\varepsilon_1, \varepsilon_3)\bigr)(1 + \varepsilon_2) & \text{if } s_Y = \bar e. \end{cases} \tag{G1.2}$$

**Proof.** W.l.o.g. take $e = +$ ($w = u$, $\bar w = v$); the case $e = -$ swaps $\tilde\alpha_R$ and $\tilde\omega_R$. For any two disjoint sets $(A, B)$, drawing $\bar I_A, \bar I_B$ independently and deleting the cheaper $u$-endpoint of every $+$-edge between $\bar I_A$ and $\bar I_B$ produces a feasible independent set in $V$ of $u$-weight $\le 1$. By Lemma 2.1(1), the expected deletion cost is at most $\sum_{a \sim_+ b} (R\rho_A(a)/u_a)(R\rho_B(b)/u_b)\min(u_a, u_b) = R^2 E_+^{\mathrm{nat}}(A, B)$, giving $\tilde\alpha_R(A) + \tilde\alpha_R(B) \le 1 + R^2 E_+^{\mathrm{nat}}(A, B)$. Symmetrically, $\tilde\omega_R(A) + \tilde\omega_R(B) \le 1 + R^2 E_-^{\mathrm{nat}}(A, B)$. Also $\tilde\alpha_R(S), \tilde\omega_R(S) \le 1$ for every $S$.
- **Subcase $s_Y = +$:** We have $\tilde\alpha_R(X_1) + \tilde\alpha_R(Y_1) \le 1 + \varepsilon_1$, $\tilde\omega_R(X_1) + \tilde\omega_R(W^*) \le 1 + \varepsilon_2$, and $\tilde\omega_R(Y_1) + \tilde\omega_R(W^*) \le 1 + \varepsilon_3$. Hence $\max(\tilde\omega_R(X_1), \tilde\omega_R(Y_1)) \le 1 + \max(\varepsilon_2, \varepsilon_3) - \tilde\omega_R(W^*)$, so
  $$\tilde\alpha_R(X_1)\tilde\omega_R(X_1) + \tilde\alpha_R(Y_1)\tilde\omega_R(Y_1) + \tilde\alpha_R(W^*)\tilde\omega_R(W^*) \le (1 + \varepsilon_1)\bigl(1 + \max(\varepsilon_2, \varepsilon_3) - \tilde\omega_R(W^*)\bigr) + 1 \cdot \tilde\omega_R(W^*) \le (1 + \varepsilon_1)\bigl(1 + \max(\varepsilon_2, \varepsilon_3)\bigr).$$
- **Subcase $s_Y = -$:** We have $\tilde\alpha_R(X_1) + \tilde\alpha_R(Y_1) \le 1 + \varepsilon_1$, $\tilde\alpha_R(W^*) + \tilde\alpha_R(Y_1) \le 1 + \varepsilon_3$, and $\tilde\omega_R(X_1) + \tilde\omega_R(W^*) \le 1 + \varepsilon_2$. Hence $\max(\tilde\alpha_R(X_1), \tilde\alpha_R(W^*)) \le 1 + \max(\varepsilon_1, \varepsilon_3) - \tilde\alpha_R(Y_1)$, so
  $$\tilde\alpha_R(X_1)\tilde\omega_R(X_1) + \tilde\alpha_R(W^*)\tilde\omega_R(W^*) + \tilde\alpha_R(Y_1)\tilde\omega_R(Y_1) \le \bigl(1 + \max(\varepsilon_1, \varepsilon_3) - \tilde\alpha_R(Y_1)\bigr)(1 + \varepsilon_2) + \tilde\alpha_R(Y_1) \cdot 1 \le \bigl(1 + \max(\varepsilon_1, \varepsilon_3)\bigr)(1 + \varepsilon_2).$$
(Verified in exact `fractions.Fraction` arithmetic on 5,000 + 5,000 random instances in `eh-r2-local1-g1-verify.py`: 0 violations.) $\square$

### Corollary G1-1.1 (Unconditional Refutation of Near-Module Case B in the $\log 3$-Extended Moderate Range)
Suppose the three blocks $S \in \{X_1, Y_1, W^*\}$ lie in the **$\log 3$-extended moderate range**:
$$\limsup_{p \to \infty} \max_{S \in \{X_1, Y_1, W^*\}} \Bigl(s D(\rho_S \| m) + \xi \log\bigl(p y_S(\rho_S)\bigr)\Bigr) < \log 3 - 2\delta_0 \qquad (\delta_0 > 0). \tag{G1.3}$$
Choose $R := \max(4, \lceil 8 \log p / \delta_0 \rceil) = \Theta(\log p)$. Since $B_S(\rho_S) = O(\log p)$ and $\varepsilon_1 = R^2 E_1 \le 4 R^2 \Gamma / c_0^2 = o(1)$ by `(U1.1)`, Lemma 2.1 and Theorem G1-1 imply for all sufficiently large $p$:
$$\sum_{S \in \{X_1, Y_1, W^*\}} \tilde\alpha_R(S)\tilde\omega_R(S) \ge 3 \cdot \frac{e^{\delta_0}}{3} = e^{\delta_0} > 1 + \delta_0.$$
Comparing with `(G1.2)` unconditionally refutes exact/native-near-module Case B and forces the **explicit two-sign native splitting lower bound**:
$$\max(E_2, E_3) \ge \frac{\delta_0}{2 R^2} = \Omega_{\delta_0}\!\left(\frac{1}{(\log p)^2}\right). \tag{G1.4}$$

### Honest Scope Limits of Case B (Exact Obstructions B-1, B-2, B-3)
1. **Obstruction B-1 (Sharpness at $1/3$ outside the $\log 3$-moderate range):** At $E_1 = E_2 = E_3 = 0$, the values $\tilde\alpha(X_1) = \tilde\alpha(Y_1) = 1/2$, $\tilde\alpha(W^*) = 1$, $\tilde\omega(X_1) = \tilde\omega(Y_1) = 2/3$, $\tilde\omega(W^*) = 1/3$ satisfy all 3-block constraints with $\tilde\alpha \tilde\omega = 1/3$ on every block. Outside `(G1.3)` (when $\xi \log(p y_S) \ge \log 3$), Theorem G1-1 cannot contradict R35; nor can Dot-2 R67's quotient entropy `(67.H)`, which requires $H(\pi) \gg \xi \log p \asymp \log\log p$ (impossible for a 3-block quotient with $H(\pi) \le \log 3$).
2. **Obstruction B-2 (Failure of Global & Local R83 §4 Module Collapse):**
   - *Global collapse of $W^*$ in $V$* (Dot-1 R83 §4) requires controlling $E_{\mathrm{glob}}(W^*, b)$ summed over **all** $x \in V \setminus W^*$. Homogeneity of $W^*$ relative to $X \cup Y$ says nothing about $V \setminus (X \cup Y \cup W^*)$ (which has mass $1 - o(1)$).
   - *Local collapse of $W^*$ inside $T = X_1 \cup Y_1 \cup W^*$* (Astra R35 `(2)`) replaces $W^*$ by a single atom $b$ of relative weight $\mu_T(W^*)$, inflating the sparse radius from $y_T \sim 1/p$ to $y_{T'} \ge \mu_T(W^*) \sim 1$ and costing $+\xi \log(p \mu_T(W^*)) \asymp \log\log p \gg c'_H \xi$ (destroying the local Rödl credit $c'_H \xi$).
3. **Obstruction B-3 (Ordinary vs. Native Homogeneity Gap):** If $W^*$ is only $\delta$-homogeneous to $X_1 \cup Y_1$ in *ordinary* measure, ultra-cold prices $\max(\bar w_x, \bar w_v) \ll \delta$ can still make $E_2, E_3 \ge R^{-2}$, escaping Corollary G1-1.1.

---

## 3. Case A: Non-Uniform Splitters Across Tags — Positive Criterion & Three Sharp Obstructions

Now suppose we are in Case A: a vertex $x' \in X \cup Y$ (from another tag $r'$, not required to be a root of $r$) splits $(W, \nu)$ (either a single tag's cell $(W^*(r), \nu_r)$ or the pooled cell $(W^*, \rho_{W^*})$) into $W^+ := W \cap N_+(x')$ and $W^- := W \cap N_-(x')$ with $\nu(W^+) \ge \delta$ and $\nu(W^-) \ge \delta$.

Fix any $h_0 \in V(H)$, let $A_0 := N_H(h_0)$ ($a := |A_0| \ge 2$) and $B_0 := V(H) \setminus (\{h_0\} \cup A_0)$ ($b := |B_0| \ge 2$), and set $F_1 := H[A_0]$, $F_2 := H[B_0]$, and $H_{\mathrm{bip}} := H[A_0, B_0]$. Since $H$ is prime, $H$ is connected and co-connected, so **$H_{\mathrm{bip}}$ is neither complete nor empty**.

### Theorem G1-2 (Conditional Straddling Induced-$H$ Forcing Criterion)
Because $F_1, F_2 \subsetneq H$ satisfy EH, Theorem U2 (applied to the restricted measures $\nu|_{W^+}$ and $\nu|_{W^-}$, whose atoms are still $p^{-\omega(1)}$) unconditionally supplies normalized fractional packings $\pi_1$ of induced copies of $F_1$ in $W^+$ and $\pi_2$ of induced copies of $F_2$ in $W^-$ — **without needing $x'$ to be one of the original roots of $r$**.

If, in addition, there exists a $\gamma$-regular bipartite pair $(U^+, U^-) \subseteq W^+ \times W^-$ of density $\rho \in [\gamma, 1 - \gamma]$ on which $\pi_1$ and $\pi_2$ have **non-degenerate product-measure densities**
$$\pi_1(\mathbf{u}) \le L_1 \prod_{i=1}^a \nu_{U^+}(u_i), \qquad \pi_2(\mathbf{v}) \le L_2 \prod_{j=1}^b \nu_{U^-}(v_j)$$
with $\gamma \le c_{a,b} (L_1 L_2)^{-1} \rho^{e(H_{\mathrm{bip}})} (1 - \rho)^{ab - e(H_{\mathrm{bip}})}$, then by the bipartite Counting Lemma there exists $(\mathbf{u}, \mathbf{v}) \in \mathrm{supp}(\pi_1) \times \mathrm{supp}(\pi_2)$ with $G[\mathbf{u}, \mathbf{v}] \cong H_{\mathrm{bip}}$, and $\{x'\} \cup \mathbf{u} \cup \mathbf{v}$ is an **exact induced copy of $H$**. $\square$

### Theorem G1-3 (Three Sharp Obstructions Preventing Unconditional Closure of Case A)
Neither $H$-freeness, U1's common column cap $\le C m_v$, nor Dot-1 R83 §3's self-native warmth $\Gamma_i \ge z^2/[16(3t+z)]$ automatically yields the cross-density / product-density hypotheses of Theorem G1-2:

1. **Obstruction A-1 (Homogeneous Cross-Cut $G[W^+, W^-]$):** If $G[W^+, W^-]$ is completely empty (all $-$) or completely full (all $+$, allowed whenever $m(W^+), m(W^-) \le 1/p$), then for **every** prime $H$, $G[\{x'\} \cup W^+ \cup W^-]$ is $H$-free whenever $G[W^+]$ and $G[W^-]$ are $H$-free (since $H_{\mathrm{bip}}$ is neither empty nor complete, and $x'$ is universal in $\{x'\} \cup W^+$ or isolated in $\{x'\} \cup W^-$). Neither U1's column cap nor R83's self-native warmth $\Gamma_i$ prevents $G[W^+, W^-]$ from being empty: all self-native $+$-edges can remain internal to $W^+$ and internal to $W^-$.

2. **Obstruction A-2 (Dense Regular Cross-Cut + Twin-Block / Split-Graph Blowups — Machine-Verified):** Even when $G[W^+, W^-]$ has cross-density $\approx 1/2$ and both $W^+, W^-$ carry rich fractional packings of every proper $F \subsetneq H$, $G[\{x'\} \cup W^+ \cup W^-]$ can **still** be strictly $H$-free if the copies of $F_1$ in $W^+$ (or $F_2$ in $W^-$) are confined to **twin-blocks** relative to $G[W^+, W^-]$ (violating product-measure non-degeneracy):
   - **$H = C_5$ ($F_1 = \bar K_2$, $F_2 = K_2$):** Take a random bipartite graph of density $1/2$ between $A$ and $B$, make $A$ a clique and $B$ an independent set (a split graph, hence chordal and $C_5$-free), blow up each $a \in A$ into a $C_5$-free block $G_a$ (e.g. $\bar K_2$ or a large $C_5$-free graph) and each $b \in B$ into a $C_5$-free block $G_b$ (e.g. $K_2$ or a large $C_5$-free graph), and attach $x'$ complete to $W^+ = \bigvee_{a \in A} G_a$ and anticomplete to $W^- = \bigsqcup_{b \in B} G_b$. Because $C_5$ is prime, $G$ is **100% $C_5$-free** (verified on 50 random 17-vertex instances in `eh-r2-local1-g1-verify.py`: **0 violations**, avg cross-density **0.497**).
     - *R35 sparse-radius check:* On $W^+ = \bigvee_{a \in A} G_a$ of equal block masses, $y_{W^+}(\mu_{W^+}) \le 1/|A|$; Astra R35 `(3)` ($y_{W^+} \ge (ep)^{-1} m(W^+)^{s/\xi}$) only bounds $|A| \le e p \, m(W^+)^{-s/\xi} = p^{1+o(1)}$, which **still permits** macroscopic twin-blocks of polynomial physical mass $m(G_a) \ge p^{-O(1)}$ that are modules relative to $W^+ \cup W^- \cup \{x'\}$ (not globally in $V$).
   - **$H = \text{House}$ ($F_1 = K_2$, $F_2 = K_2$):** Take $W^+ = \bigsqcup_{a \in A} K_2$ and $W^- = \bigsqcup_{b \in B} K_2$ with a random bipartite graph of density $1/2$ blown up by the $K_2$-blocks, plus $x'$ complete to $W^+$ and anticomplete to $W^-$. Verified on 50 random 17-vertex instances: **0 induced Houses**, avg cross-density **0.468**.

3. **Obstruction A-3 (Sparse-Sign Degree Cap vs. Ordinary Splitting):** When $e = +$ is the sparse sign ($m(N_+(x')) \le 1/p$) and $m(W^*) \gg 1/p$, every $x' \in X$ has ordinary $+$-degree $\mu_{W^*}(N_+(x') \cap W^*) \le \frac{1}{p m(W^*)} \ll 1$ in $W^*$. Thus the two-sign native splitting forced by Corollary G1-1.1 (`(G1.4)`) occurs at the **native ($1/w$-weighted) level**, not as an $\Omega(1)$ ordinary-measure split of $(W^*, \mu_{W^*})$.

---

## 4. Exact Sharpened Sub-Cases Remaining for G1

Combining Theorems **G1-1**, **G1-2**, and **G1-3**, the Non-Uniform Splitter vs. Near-Module attack cleanly eliminates exact/native-near-module Case B in the $\log 3$-moderate range and isolates **two exact irreducible sub-cases** of Glue Lemma **G1**:

1. **G1-Subcase 1 (Inside the $\log 3$-Moderate Range `(G1.3)` — Two-Sign Native Splitting without Product-Dense Straddling):**
   Corollary G1-1.1 unconditionally forces $\max(E_2, E_3) \ge \Omega((\log p)^{-2})$ alongside the native $e$-flow $P^*$ of mass $\Omega_H(1)$. To close G1 in this regime, one must rule out **simultaneously**:
   - (1a) *Sparse-sign native-only splitting* (where $+$-edges have ordinary density $\le 1/(p m(W^*)) \ll 1$ while native $+$-flow is $\Omega(1)$), and
   - (1b) *Homogeneous or twin-block-blown-up cross-cuts* $G[W^+, W^-]$ (Obstructions A-1 & A-2) across **all** splitters $x' \in X_1 \cup Y_1$ jointly — i.e., showing that if every splitter $x' \in X_1 \cup Y_1$ induces a homogeneous or twin-block-module cut on $W^*$, then the resulting multi-block module partition of $W^*$ has enough blocks ($q \gg p^\xi$) or small enough global native mismatch to trigger Dot-2 R67 `(67.E)/(67.H)` or Dot-1 R83 §4.

2. **G1-Subcase 2 (Outside the $\log 3$-Moderate Range — $\beta_S \le 1/3$):**
   Even exact 3-block homogeneity ($E_1 = E_2 = E_3 = 0$) survives Theorem G1-1 at $\alpha_i \omega_i = 1/3$. Closing this regime requires extracting $q \ge 3$ (in fact $q \gg p^\xi$) mutually cold blocks on exact R35, merging directly into **Glue Lemma G3**.
