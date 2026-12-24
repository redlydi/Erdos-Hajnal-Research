# Narrow-Role Width and Alternative Structural Methods for the General Erdős–Hajnal Conjecture

**Status: PARTIAL.** General Erdős–Hajnal, unconditional universal Narrow-Role Width, and unconditional Strict Overlap on the full original R35 optimizer remain **OPEN**. No conditional theorem is declared a full solution. All repository inspection was strictly **read-only**.

**Synchronized HEADs inspected (read-only):**
- research/dot1-general-eh at 72b9660 (R82, including notes/dot1-narrow-bank-exterior-and-bridges.md, formal/EHNarrowBanks.lean, proofs/dot1-round82-final-original-rank-synthesis.md, proofs/dot1-round82-closing-audit-addendum.md)
- research/dot2-general-eh at c55babb (R67, including notes/dot2-round67-handoff.md, notes/dot2-round67-independent-audit.md, proofs/dot2-round67-rooted-triangle-and-cactus-flips.md, proofs/dot2-round67-exact-eh-quotient-power-and-entropy.md, proofs/dot2-round67-tagged-significant-splitter-gadget.md)
- research/dot3-general-eh at 0dc4cdd (R150, including proofs/dot3-round150-arbitrary-prior-native-or-paid-exterior-descent.md, proofs/dot3-round148-density-free-gibbs-capture-and-two-scale-descent.md)
- research/astra-general-eh at ecf48ad (R40, including proofs/astra-round28-narrow-role-width.md, notes/astra-round40-handoff.md, proofs/astra-round40-universal-positivity-gate.md)
- research/grok-general-eh at 1d136f2 (baseline).

---

## 0. Exact Original Global Optimizer (No Simplified Model Substitution)

Throughout this report, the **full original R35 global optimizer** (shared by Dot-1 R82, Dot-2 R67, Astra R35–R40) is a finite $H$-free graph $G = (V, E)$, a probability measure $\mu$ on $V$ ($m_x = \mu(\{x\}) > 0$, $M = \max_{x \in V} m_x$), and globally feasible positive stable/clique price vectors $u, v : V \to \mathbb{R}_{>0}$ with $\alpha_u(G) = \omega_v(G) = 1$, maximizing
$$
\Phi(\lambda, u', v') \;=\; s H(\lambda) + \mathbb{E}_\lambda[\log(u' v')] - \xi \log y_{\operatorname{supp}\lambda}(\lambda)
$$
over all probability measures $\lambda$ on $V$ and globally feasible $(u', v')$, attaining global maximum $\eta > 0$ at $(\mu, u, v)$ and satisfying $\Phi \le 0$ on every proper support $C \subsetneq V$. Here $1/p = y_V(\mu)$ is the regularized relative degree (maximum of the largest atom and the smaller maximum open row mass in the two signs on $\operatorname{supp}\lambda$), $t = s + \xi$, $K = e^{-\xi} p^{-\xi}$, in the hard limit $s, \xi, s/\xi \to 0$, $p \to \infty$, $M \le p^{-(1-o(1))/s}$.

Let $\pi$ denote the original stationary active-row probability at $(\mu, u, v)$. From Astra R40 §1 (eq. (40.1)) and R28 §1 (eq. (1)), the exact consequences of the full original R35 optimizer are:
1. **Full-R35 variational inequality**: for any probability $\lambda$ supported on $S_0 \subseteq V$ and globally feasible $(u', v')$,
   $$
   \mathbb{E}_\lambda\left[\log\frac{u' v'}{u v}\right] \;\le\; s D(\lambda \| \mu) + \xi \log\bigl(p\, y_{S_0}(\lambda)\bigr) + \xi\left(1 - \mathbb{E}_\lambda\frac{\pi_x}{m_x}\right) - \eta \mathbf{1}_{S_0 \ne V}. \tag{0.1}
   $$
2. **Fixed-$\mu$ stationarity**: setting $\lambda = \mu$ in (0.1) and using first-order optimality in $w \in \{u, v\}$ gives a saturated compatible packet law $\Pi$ with $w_x \Pr(x \in I) = m_x$, hence for every globally feasible nonnegative $w'$:
   $$
   \sum_{x \in V} m_x \frac{w'_x}{w_x} \le 1 \qquad\text{and}\qquad \sum_{x \in V} m_x \log\frac{w'_x}{w_x} \le 0. \tag{0.2}
   $$
3. **Pointwise and hereditary rank floors**: for every $x \in V$ and every nonempty $U \subseteq V$,
   $$
   u_x v_x \ge K m_x^s, \qquad \alpha_u(U)\omega_v(U) \ge e^{-\xi}\mu(U)^t, \qquad \alpha_u(U)\omega_v(U) \ge K \mu(U)^s. \tag{0.3}
   $$

**Critical distinction:** Dot-3 R148–R150 (0dc4cdd) works with the *power-Gibbs / fixed-reference* inequality $\sum_{x \in V} m_x (w'_x / w_x)^{1/S} \le 1$ ($0 < S \le 1/100$), which omits both the radius term $\xi \log(p y_{S_0}(\lambda))$ and the stationary-activity term $\xi(1 - \mathbb{E}_\lambda[\pi_x/m_x])$ from (0.1). Below we strictly separate what transfers unconditionally to (0.1) from what is provably obstructed.

---

## 1. BORROWED (Pinned Results from the Four Branches & Literature)

1. **Dot-1 R82 (72b9660)**:
   - proofs/dot1-round82-final-original-rank-synthesis.md §1–§3: common-core preparation, single globally obscure named marker bank on $W_\kappa$, deterministic all-splitter domination-preorder cut $r \preceq s$ paying opposite prices without mass ratios, failure-pattern entropy and physical signed 2/3-cycles on one stable packet.
   - proofs/dot1-round82-closing-audit-addendum.md §1–§3: calibrated warm-price two-thin apex closure conditional on trimmed price mean $S_\eta \ge p^{-(C+c)}$, tiny true rank reserve, twin-SCC contraction $(1-s)\sum_B W_B H(m|B) \le t h_2(z) - \eta$.
   - notes/dot1-narrow-bank-exterior-and-bridges.md & formal/EHNarrowBanks.lean: literal no-go for well-covered split-twin anchors (including the house), radial heat-bath polarization, Lean-verified finite capacity steps.
2. **Dot-2 R67 (c55babb)**:
   - proofs/dot2-round67-rooted-triangle-and-cactus-flips.md: root-retaining triangle flip $t + u \ge \frac{1}{80 L^4}$ (averaged $\frac{1}{24 L^4}$), triangle-cactus flip composition, and the affine $K_r$ ($r \ge 3$) diagnostic showing proper-face cap $L = \exp(O(d))$ does not imply polynomial $t(K_r) = \exp(-\Theta(d^2))$.
   - proofs/dot2-round67-exact-eh-quotient-power-and-entropy.md: constant-free EH-valid quotient inequality $\sum a_i^r \le 1$ (67.Q), arbitrary-depth module tree entropy (67.E), and overlap-safe packet-hull entropy (67.H).
   - proofs/dot2-round67-tagged-significant-splitter-gadget.md, notes/dot2-round67-handoff.md: fractional overlap Hall, packed repair LP, both-side stationary native smoothing, tagged significant splitter gadget, and Kraft's mutually cold $q$-bank inequality.
3. **Dot-3 R150 (0dc4cdd)**:
   - proofs/dot3-round150-arbitrary-prior-native-or-paid-exterior-descent.md §1–§4: purely measure-theoretic arbitrary-prior width-credit dichotomy (150.1)–(150.2) ($\beta = 1/8$, $D_{\mathrm{KL}}(\pi_i \| \mu_i) \le 7$, $\Pr_{\pi_i}(Q > T) \le T^{-1/7}$), combinatorial tilted-rank mincut/packet-hull witness construction in §2, and deterministic polar-or-paid-exterior alternative in §3 (proved under power-Gibbs $\sum m_x (w'_x/w_x)^{1/S} \le 1$).
4. **Astra R28 & R40 (ecf48ad)**:
   - proofs/astra-round28-narrow-role-width.md: projection capacity criterion, polynomial tail for positive guard erasure, atom-order-free near-full wing reuse.
   - notes/astra-round40-handoff.md & proofs/astra-round40-universal-positivity-gate.md: full-R35 variational inequality (40.1), and the moderate-range ($\limsup (s+\xi)\xi \log p < \log 2$) reduction forcing $n = \lceil p^k \rceil$ triples $(a_i, b_i, c_i)_{i=1}^n$ with diagonal positive matchings on $A_0$–$B_0$ and $B_0$–$C_0$ through the same middle vertices $b_i$, all-negative $A_0$–$C_0$, and internal homogeneous numbers $\max(\alpha, \omega) \le 2p^2 + 2$ on each shore.
5. **Classical**: Szemerédi Regularity Lemma and $K_4$ Counting Lemma (used only in Theorem 3(c) for the qualitative graphon bound).

---

## 2. PROVEN UNCONDITIONALLY (New Structural Theorems)

### Theorem 1 (Full-R35 Arbitrary-Prior Native-or-Exterior-or-Hub-or-Activity Trichotomy)

**Setup.** Work on the **full original R35 global optimizer** (0.1)–(0.3) with $s \le 1/100$ satisfying Dot-3 R150's small-$s$ conditions $s \log(3 \cdot 16^7) \le \log(4/3)$ and $s[14 + 2\log(2^{100}) + 2\log 5] \le 1/128$ (automatic along the hard R35 limit $s \to 0$). Let $X, Y \subset V$ be disjoint nonempty prescribed banks with $B = X \cup Y$, $r = m(B) \le 1/4$, $b = \min(m(X), m(Y))/r$, $z = b^s$, $U = \operatorname{rank}_w(B) \le 1$ ($w \in \{u, v\}$, required cross sign $e$ opposite to $w$). Let $f(x, y)$ be an arbitrary normalized weak $e$-pair law on $X \times Y$ with exact marginals $\pi_X, \pi_Y$, and let $\Gamma$ be the native $e$-maxflow on $(X, Y)$ with row/column caps $\pi_X, \pi_Y$ and arc caps $\pi_X(x)\pi_Y(y)/\max(w_x, w_y)$.

**Statement.** At least one of the following four outcomes holds unconditionally:
1. **(Direct native warmth)** $\Gamma \ge g_N(b) := 2^{-178} b^{37s}$.
2. **(Deterministic physical width step)** For some $i \in \{X, Y\}$ and proper nonempty $C \subsetneq X_i$, $\pi_i(C) \ge \mu_i(C)^{1/8}$ (retaining the same tag $f$ on $C$ with retention $\ge (\text{width ratio})^{1/8}$ and nonincreasing rank product).
3. **(Sparse-hub or active-row localization)** For the tilted shore $i \in \{X, Y\}$, subset $C \subseteq X_i$, clipped submeasure $\pi'_i \le \pi_i$, and raw tilt excess $Z - 1 \in [\frac{1}{4}\lambda_i, \frac{1}{2}]$ constructed purely combinatorially by R150 §2, EITHER:
   - **(3a) Literal sparse-sign hub**: there exists $v_0 \in V$ (or an atom $x_0 \in C$) with
     $$
     \pi'_i\bigl(N_{\text{sparse}}(v_0) \cap C\bigr) > \frac{s}{16 \xi p} \qquad\text{or}\qquad \max_{x \in C} \pi'_i(x) > \frac{s}{16 \xi p}, \tag{1.1}
     $$
   - **(3b) Stationary active-row capture**:
     $$
     \pi(B) > \frac{s}{4 \xi}(Z - 1) \ge 2^{-35} \frac{s}{\xi} r z^8. \tag{1.2}
     $$
4. **(Full-R35 exact repair dual $\implies$ polar rank descent or paid foreign tester)** The exact repair LP on the full R35 optimizer with combined outside dual weight
   $$
   d_x^{\text{tot}} := \frac{m_x}{w_x}\left(\frac{a_x}{w_x}\right)^{1/s - 1} + \frac{\xi}{s}\frac{\pi_x}{w_x}\mathbf{1}_{x \notin B} \tag{1.3}
   $$
   satisfies
   $$
   P_{\text{tot}} := \min\left\{ \sum_{x \in V} d_x^{\text{tot}} \ell_x : \ell \ge 0,\; \sum_{x \in J} \ell_x \ge [a(J) - 1]_+ \ \forall\, w\text{-compatible } J \right\} \;\ge\; \frac{s}{8}(Z - 1) \;\ge\; 2^{-36} s r z^8. \tag{1.4}
   $$
   Consequently, by LP duality, there is a genuine exterior dual packet law $\alpha_J$ supported on $w$-compatible packets $J$ with $K_J = J \setminus B$ satisfying $w(K_J) \ge 1 - \rho_i U$ ($\Delta = 1 - \rho_i \ge z/32$), total mass $L = \sum_J \alpha_J \ge 2^{-36} s r z^8 / U$, and exact outside incidence
   $$
   \sum_{J : x \in K_J} \alpha_J \;\le\; \frac{m_x + (\xi/s)\pi_x}{w_x} \qquad (x \notin B). \tag{1.5}
   $$
   Running R150 §3's deterministic exterior native tests on each $K_J$ with $g_F = \Delta^2 U / 128$ yields deterministically either:
   - **(4a)** Strict polar rank descent $R_{t+1}/R_t \le 1 - \Delta/2$ on both banks simultaneously with tag retention $\ge 1 - \Delta/8$, OR
   - **(4b)** A literal foreign tester law $Q_i(x, y, v)$ ($v \notin B$, $v x_i = e$) of mass $\ge g_F$ satisfying $\sum_{i,v} Q_i(x, y, v) \le f(x, y)$ and exact tag-relative cap
     $$
     Q_i(x, y, v) \;\le\; f(x, y) \frac{m_v + (\xi/s)\pi_v}{L \max(w_{x_i}, w_v)}. \tag{1.6}
     $$

**Proof.**
Suppose (1) and (2) fail. Since R150 §1's width-credit dichotomy (150.1)–(150.2) uses only the measure $\mu$ and R150 §2's tilted-rank witness $(i, C, \lambda_i, \pi'_i, a)$ uses only $\Gamma < g_N(b)$ and the downward compatible packet hull at old prices $w$ (no power-Gibbs assumption), we obtain a raw price vector $a$ ($a = a_i = w(1 + \lambda_i \pi'_i / m)^s$ on $C$, $0$ on $B \setminus C$, $w$ on $V \setminus B$) with $\operatorname{rank}_a(C) < \rho_i U$, $\Delta = 1 - \rho_i \ge z/32$, $Z - 1 = \sum_x m_x (a_x / w_x)^{1/s} - 1 \ge \max(\frac{1}{4}\lambda_i, 2^{-33} r z^8)$. Since $r \le 1/4$, we have $\lambda_s = 2r \le 1/2$, $\lambda_l = z r / (16 M_l) < 1/2$, and $Z - 1 \le \lambda_i \le 1/2$.

Now let $a_{\text{rep}} = a - \ell \ge 0$ be any globally feasible repair of $a$ ($\ell \ge 0$, clipped to $\ell_x \le a_x$), and let $S_0 = \{x \in V : a_{\text{rep}, x} > 0\}$. Define the Gibbs-tilted probability measure
$$
\lambda_x := \frac{1}{Z_{\text{rep}}} m_x \left(\frac{a_{\text{rep}, x}}{w_x}\right)^{1/s} \quad (x \in S_0), \qquad Z_{\text{rep}} := \sum_{x \in S_0} m_x \left(\frac{a_{\text{rep}, x}}{w_x}\right)^{1/s}.
$$
By the exact algebraic identity $\mathbb{E}_\lambda[\log(a_{\text{rep}}/w)] - s D(\lambda \| \mu) = s \log Z_{\text{rep}}$, the full-R35 variational inequality (0.1) applied to $(\lambda, a_{\text{rep}}, v)$ (keeping the other price $v$ unchanged) yields:
$$
s \log Z_{\text{rep}} \;\le\; \xi \log\bigl(p\, y_{S_0}(\lambda)\bigr) + \xi\left(1 - \mathbb{E}_\lambda\frac{\pi_x}{m_x}\right). \tag{1.7}
$$
Suppose (3) fails, so $\Theta := \max\bigl(\max_{v \in V} \pi'_i(N_{\text{sparse}}(v) \cap C),\, \max_{x \in C} \pi'_i(x)\bigr) \le \frac{s}{16 \xi p}$ and $\pi(B) \le \frac{s}{4 \xi}(Z - 1)$.

*Bounding the radius term:* Since $a_{\text{rep}} \le a$ everywhere, $a = w$ outside $B$, $a = 0$ on $B \setminus C$, and $(a_x/w_x)^{1/s} = 1 + \lambda_i \pi'_i(x)/m_x$ on $C$, for every $v \in S_0$:
$$
Z_{\text{rep}} \cdot \lambda(N_{\text{sparse}}(v)) \;\le\; \mu(N_{\text{sparse}}(v)) + \lambda_i \pi'_i(N_{\text{sparse}}(v) \cap C) \;\le\; \frac{1}{p} + \lambda_i \Theta,
$$
and similarly $Z_{\text{rep}} \cdot \lambda_x \le \frac{1}{p} + \lambda_i \Theta$. Thus $p\, y_{S_0}(\lambda) \le \frac{1 + p \lambda_i \Theta}{Z_{\text{rep}}}$, giving
$$
\xi \log\bigl(p\, y_{S_0}(\lambda)\bigr) \;\le\; \xi \log(1 + p \lambda_i \Theta) - \xi \log Z_{\text{rep}}. \tag{1.8}
$$

*Bounding the stationary-activity term:* For $x \in V \setminus B$, $a_x = w_x$, so convexity of $t \mapsto t^{1/s}$ gives $(a_{\text{rep}, x}/w_x)^{1/s} = (1 - \ell_x/w_x)^{1/s} \ge 1 - \frac{\ell_x}{s w_x}$. Dropping the nonnegative contribution from $C$ gives
$$
\sum_{x \in S_0} \pi_x \left(\frac{a_{\text{rep}, x}}{w_x}\right)^{1/s} \;\ge\; \pi(V \setminus B) - \frac{1}{s} \sum_{x \notin B} \frac{\pi_x}{w_x} \ell_x \;=\; 1 - \pi(B) - \frac{1}{s} P_\pi,
$$
where $P_\pi := \sum_{x \notin B} \frac{\pi_x}{w_x} \ell_x$. Hence
$$
\xi\left(1 - \mathbb{E}_\lambda\frac{\pi_x}{m_x}\right) \;\le\; \xi \frac{Z_{\text{rep}} - 1}{Z_{\text{rep}}} + \frac{\xi}{Z_{\text{rep}}}\left(\pi(B) + \frac{1}{s} P_\pi\right). \tag{1.9}
$$

*Exact cancellation of $\xi \log Z_{\text{rep}}$:* Substituting (1.8) and (1.9) into (1.7) and using the universal inequality $\log Z \ge \frac{Z - 1}{Z}$ for all $Z > 0$ (since $g(Z) = \log Z - 1 + 1/Z$ has $g(1) = 0$ and $g'(Z) = (Z - 1)/Z^2$), the $-\xi \log Z_{\text{rep}}$ and $+\xi(Z_{\text{rep}} - 1)/Z_{\text{rep}}$ terms cancel with favorable sign:
$$
s \log Z_{\text{rep}} \;\le\; \xi \log(1 + p \lambda_i \Theta) + \frac{\xi}{Z_{\text{rep}}}\left(\pi(B) + \frac{1}{s} P_\pi\right). \tag{1.10}
$$
If $Z_{\text{rep}} \le 1$, then $Z - Z_{\text{rep}} \ge Z - 1$, so by convexity of $t \mapsto t^{1/s}$, $P_\mu := \sum_x d_x \ell_x \ge s(Z - Z_{\text{rep}}) \ge s(Z - 1)$, proving (1.4). Otherwise $Z_{\text{rep}} > 1$. Assume for contradiction that $P_{\text{tot}} = P_\mu + \frac{\xi}{s} P_\pi < \frac{s}{8}(Z - 1)$. In particular $P_\pi < \frac{s^2}{8 \xi}(Z - 1)$. Using $\log(1 + u) \le u$, $\lambda_i \le 4(Z - 1)$, $\Theta \le \frac{s}{16 \xi p}$, and $\pi(B) \le \frac{s}{4 \xi}(Z - 1)$, equation (1.10) gives
$$
\log Z_{\text{rep}} \;\le\; \frac{\xi}{s} p \lambda_i \Theta + \frac{\xi}{s}\pi(B) + \frac{\xi}{s^2} P_\pi \;\le\; \left(\frac{1}{4} + \frac{1}{4} + \frac{1}{8}\right)(Z - 1) \;=\; \frac{5}{8}(Z - 1).
$$
Since $0 < Z - 1 \le 1/2$ and $e^{\frac{5}{8} x} - 1 \le \frac{3}{4} x$ for all $x \in [0, 1/2]$ (as $e^{5/16} - 1 \approx 0.3668 < 0.375$), we get $Z_{\text{rep}} - 1 \le \frac{3}{4}(Z - 1)$, hence $Z - Z_{\text{rep}} \ge \frac{1}{4}(Z - 1)$. By convexity of $t \mapsto t^{1/s}$,
$$
P_\mu \;\ge\; s(Z - Z_{\text{rep}}) \;\ge\; \frac{s}{4}(Z - 1) \;>\; \frac{s}{8}(Z - 1),
$$
contradicting $P_{\text{tot}} < \frac{s}{8}(Z - 1)$. This proves (1.4). LP duality on the finite repair LP yields (1.5), and R150 §3's deterministic exterior tests yield (4a) or (4b) with (1.6). $\square$

*(Verified numerically on 20,000 random R35 parameter tuples in /workspace/eh-miya-checks/verify_all.py: 0 violations.)*

---

### Theorem 2 (Unconditional Exclusion of Astra R40's Moderate-Range Simultaneous Array for All Minimal Bad $H$ with $\delta(H) \le 1$)

**Setup.** Let $H$ be a minimal counterexample to the Erdős–Hajnal conjecture (so every proper induced subgraph $F \subsetneq H$ satisfies EH with some exponent $\delta_F > 0$). Suppose $H$ has minimum degree $\delta(H) \le 1$ (i.e., $H$ possesses a leaf or an isolated vertex).

**Statement.** In the moderate range $\limsup (s + \xi)\xi \log p < \log 2$ of Astra R40 (ecf48ad), for $p$ sufficiently large (depending only on $H$), Astra R40's simultaneous induced-matching array $(A_0, B_0, C_0)$ of size $n = \lceil p^k \rceil$ (with $k := \lceil 2/\delta_{H - x} \rceil + 2$) **cannot exist** in any $H$-free graph $G$. Consequently, **universal positivity (Strict Overlap) on the Astra R40 planting is unconditionally closed in the moderate range for every minimal bad $H$ with $\delta(H) \le 1$**.

**Proof.**
Let $x \in V(H)$ have degree $\le 1$ in $H$, and set $F := H - x$. By minimality of $H$, $F$ has the Erdős–Hajnal property with some constant $\delta_F > 0$. Fix $k := \lceil 2/\delta_F \rceil + 2$ (depending only on $H$). In Astra R40's simultaneous array of size $n = \lceil p^k \rceil$:
- $A_0 = \{a_1, \dots, a_n\}$, $B_0 = \{b_1, \dots, b_n\}$, $C_0 = \{c_1, \dots, c_n\}$ are disjoint actual stocks;
- $A_0$–$B_0$ and $B_0$–$C_0$ are induced positive diagonal matchings ($a_i b_j \in E \iff i = j$, $b_j c_\ell \in E \iff j = \ell$);
- $A_0$–$C_0$ is all negative ($a_i c_\ell \notin E$ for all $i, \ell$);
- each internal graph $G[A_0], G[B_0], G[C_0]$ satisfies $\max(\alpha, \omega) \le 2 p^2 + 2$.

For $p$ sufficiently large, $n^{\delta_F} \ge p^{k \delta_F} \ge p^{2 + 2\delta_F} > 2 p^2 + 2$.
- **Case $\delta(H) = 1$:** Let $y \in V(F)$ be the unique neighbor of $x$ in $H$. Since $\max(\alpha(G[B_0]), \omega(G[B_0])) \le 2p^2 + 2 < n^{\delta_F}$, $G[B_0]$ must contain an induced copy of $F$. Let $b_i \in B_0$ be the vertex playing the role of $y$ in this copy. Because $A_0$–$B_0$ is an induced positive matching, $a_i \in A_0$ is adjacent to $b_i$ and non-adjacent to every vertex in $B_0 \setminus \{b_i\}$. Hence $V(F) \cup \{a_i\}$ induces an exact copy of $H$ in $G$, contradicting $H$-freeness.
- **Case $\delta(H) = 0$:** Find an induced copy of $F$ in $G[A_0]$ and add any $c_1 \in C_0$; since $A_0$–$C_0$ is all negative, $V(F) \cup \{c_1\}$ induces $H$, contradiction. $\square$

*(Remark: This does NOT solve full EH for $\delta(H) \le 1$, because Astra R40's array is restricted to the moderate range $\limsup (s+\xi)\xi \log p < \log 2$.)*

---

### Theorem 3 (Sign-Switching Beyond Triangle-Cactus: Non-Complete Decoupling & Diagonal-Preserving $C_4$ 9-Pattern Switch)

Let $X_1, \dots, X_r$ be finite role stocks with subprobability reference measures $\mu_1, \dots, \mu_r$ ($\mu_i(X_i) \le 1$). Let $f$ be a probability measure on $X_1 \times \dots \times X_r$ supported on a signed pattern $F$ such that every proper $(r-1)$-face satisfies $f(\cdot) \le L \prod_{j \ne i} \mu_j$ ($L \ge 1$).

**(a) Exact Non-Complete Decoupling (No Flip Needed).** If $F$ has at least one unconstrained pair $xy$ (not prescribed as red or blue), then unconditionally
$$
t(F) \;:=\; \left(\bigotimes_{i=1}^r \mu_i\right)(F) \;\ge\; \frac{1}{L^2}. \tag{3.1}
$$
In particular, for any non-induced $k$-cycle $C_k$ ($k \ge 4$, chords unconstrained), $t(C_k) \ge L^{-2}$ holds directly without sign switching.

*Proof.* Set $S = \{1, \dots, r\} \setminus \{x, y\}$ and $\rho(s) = f_S(s)/\mu_S(s)$ on $\operatorname{supp}(f_S)$. For each $s \in \operatorname{supp}(f_S)$, let $N_x(s) \subseteq X_x$ (resp. $N_y(s) \subseteq X_y$) be the set of labels matching all prescribed signs of $F$ to $s$. Since $f$ is supported on $N_x(s)$ given $s$, the $(r-1)$-face cap omitting $y$ gives $f_S(s) = \int_{N_x(s)} f_{S \cup \{x\}}(s, a)\,da \le L \mu_S(s)\mu_x(N_x(s))$, so $\mu_x(N_x(s)) \ge \rho(s)/L$. Symmetrically $\mu_y(N_y(s)) \ge \rho(s)/L$. Because $xy$ is unconstrained, $t(F) = \int \mu_S(s)\mu_x(N_x(s))\mu_y(N_y(s)) \ge L^{-2} \int \rho(s)^2\,d\mu_S \ge L^{-2}(\int \rho\,d\mu_S)^2 = L^{-2}$. $\square$

**(b) Exact Diagonal-Preserving $C_4$ 9-Pattern Switch (Averaged & Root-Retaining).** Let $r = 4$ on $(A, B, C, D)$, let $F$ be a 2-colored $K_4$ with cycle $C_4 = \{ab, bc, cd, da\}$ red ($1$) and diagonals $ac, bd$ green ($1$). Let $\mathcal{F}_{bd}(C_4)$ be the 9-element family of subgraphs $\Delta \subseteq K_4 \setminus \{ac\}$ containing $bd$ and intersecting both $\{ab, bc\}$ and $\{cd, da\}$ (explicitly: the diamond $K_4 \setminus \{ac\}$, two 4-edge patterns, two triangles $\{ab, da, bd\}$ and $\{bc, cd, bd\}$, and four 3-paths/3-edge patterns — every $\Delta \in \mathcal{F}_{bd}(C_4)$ leaves $ac = 1$ strictly unchanged). Then unconditionally:
$$
t(F) + \sum_{\Delta \in \mathcal{F}_{bd}(C_4)} t(F \oplus \Delta) \;\ge\; \frac{1}{24 L^4}, \tag{3.2}
$$
and in the root-retaining version (preserving the exact pair $(a, c) \sim f_{AC}$ and sampling $(b', d') \sim \mu_B \otimes \mu_D$):
$$
\bar{t}(F) + \sum_{\Delta \in \mathcal{F}_{bd}(C_4)} \bar{t}(F \oplus \Delta) \;\ge\; \frac{1}{80 L^4}. \tag{3.3}
$$

*Proof.* Set $U = \{(a, c) \in A \times C : ac = 1\}$ with $\mu_U = (\mu_A \otimes \mu_C)|_U$, $p_U = f_{AC}$, and $r(u) = p_U(u)/\mu_U(u)$. Fix $\delta = 1/2$ and restrict to good pairs $G_U = \{u \in U : r(u) \ge \delta\}$ (losing mass $\le \delta$). For $u = (a, c) \in G_U$, let $\kappa_u(b, d) = f(b, d \mid u)$ with marginals $\sigma_u \le (L/r(u))\mu_B$ (supported on $ab = bc = 1$) and $\tau_u \le (L/r(u))\mu_D$ (supported on $cd = da = 1$). By Cauchy–Schwarz on $B \times D$:
$$
(1 - \delta)^2 \;\le\; \int_{B \times D} \left(\sum_{u \in G_U} p_U(u) \frac{\sigma_u(b)}{\mu_B(b)}\frac{\tau_u(d)}{\mu_D(d)}\right)^2 d\mu_B d\mu_D
\;\le\; \frac{L^2}{\delta} \sum_{u, u' \in G_U} p_U(u) \mu_U(u')\,\alpha(u, u')\beta(u, u'),
$$
where $\alpha(u, u') = \sigma_u(\{b : a'b = bc' = 1\})$ and $\beta(u, u') = \tau_u(\{d : c'd = da' = 1\})$. Using the exact identity $\alpha\beta = (\alpha + \beta - 1) + (1 - \alpha)(1 - \beta)$:
- $\alpha + \beta - 1 \le \kappa_u(\{(b, d) : a'b = bc' = c'd = da' = 1\})$. Since $(b, d) \sim \kappa_u$ has $bd = 1$ and $u' \in U$ has $a'c' = 1$, $(a', b, c', d)$ is a literal copy of $F$ (zero $ac$-flip leakage). Using $\sum_u p_U(u)\kappa_u(b, d) = f_{BD}(b, d) \le L \mu_B \mu_D$, this term contributes $\le L t(F)$.
- $(1 - \alpha)(1 - \beta) = (\sigma_u \otimes \tau_u)(\{b : (a'b, bc') \ne (1,1)\} \times \{d : (c'd, da') \ne (1,1)\})$. If $bd = 1$, then $(a, b, c, d)$ is a literal copy of $F$ (contributing $\le (L^2/\delta) t(F)$). If $bd = 0$, then $(a', b, c', d)$ has $a'c' = 1$, $bd = 0$, $(a'b, bc') \ne (1,1)$, and $(c'd, da') \ne (1,1)$, which is precisely $\bigsqcup_{\Delta \in \mathcal{F}_{bd}(C_4)} (F \oplus \Delta)$ (contributing $\le (L^2/\delta) \sum_{\Delta \in \mathcal{F}_{bd}(C_4)} t(F \oplus \Delta)$).

Combining gives $(1 - \delta)^2 \le \frac{L^2}{\delta}[(\frac{L^2}{\delta} + L)t(F) + \frac{L^2}{\delta} t_9]$. At $\delta = 1/2$ and $L \ge 1$, $\frac{1}{4} \le 2L^2(3L^2)(t(F) + t_9) = 6 L^4 (t(F) + t_9)$, proving (3.2). Replacing $\mu_U(u')$ by $p_U(u')$ and bounding $1/r(u') \le 1/\delta$ gives $(1-\delta)^2 \le \frac{L^2}{\delta^2}[(\frac{L^2}{\delta^2} + L)\bar{t}(F) + \frac{L^2}{\delta^2}\bar{t}_9]$, yielding $\frac{1}{4} \le 20 L^4 (\bar{t}(F) + \bar{t}_9)$ and (3.3). $\square$

*(Verified numerically on 500 random 4-partite 0-1 graphs in /workspace/eh-miya-checks/verify_all.py: 0 violations.)*

**(c) Qualitative Graphon Lower Bound.** By Szemerédi's Regularity Lemma (applied to all 6 bipartite pairs of $(A, B, C, D)$ at $\varepsilon = \frac{1}{12L}$ and density threshold $\delta = \frac{1}{24L}$, using only the 2-face caps $f_{ij} \le L \mu_i \mu_j$) and the $K_4$ Counting Lemma, every weak $F$-law satisfies $t(F) \ge \operatorname{tower}(O(L))^{-1} > 0$ unconditionally (even without $F \oplus C_4$). Thus any counterexample to polynomial $C_4$-flip must be a growing asymptotic family with superpolynomial decay (e.g., $\exp(-\Omega((\log L)^2))$), not a fixed-size graphon with $t(F) = t(F \oplus C_4) = 0$.

---

### Theorem 4 (Exact $s$-Entropy Age Threshold for Dot-1 R82's Warm-Price Apex Closure on the Full Original R35 Optimizer)

**Statement.** On the full original R35 global optimizer (0.1)–(0.3), for every $x \in V$:
$$
u_x \;\ge\; K m_x^s \;=\; e^{-\xi} p^{-\xi} m_x^s \qquad\text{and}\qquad v_x \;\ge\; e^{-\xi} p^{-\xi} m_x^s. \tag{4.1}
$$
Consequently, for any subset $X \subseteq V$ and any threshold $\tau \in (0, 1)$, if the cold-price subset $X_{\text{cold}}(\tau) := \{x \in X : u_x < \tau\}$ has $\mu$-mass $w := \mu(X_{\text{cold}}(\tau)) > 0$, then:
1. $\max_{x \in X_{\text{cold}}(\tau)} m_x < (e^\xi p^\xi \tau)^{1/s}$;
2. $|X_{\text{cold}}(\tau)| > w\,(e^{-\xi} p^{-\xi} / \tau)^{1/s}$;
3. $\alpha\bigl(G[X_{\text{cold}}(\tau)]\bigr) > e^{-\xi} w^t / \tau$.

In particular, in Dot-1 R82 Audit §1 (72b9660, proofs/dot1-round82-closing-audit-addendum.md §1), on any broad stock $X$ with ordinary prior $\nu = \mu_X$, **if at least a $(2\eta + p^{-c})$-fraction of $\nu$ has bounded $s$-entropy age** $s \log(1/m_x) \le D \log p$ (i.e., $m_x \ge p^{-D/s}$), then the trimmed price mean satisfies
$$
S_\eta \;:=\; \inf_{0 \le f \le 1,\, \int f\,d\nu \ge 1 - 2\eta} \int_X u_x f(x)\,d\nu \;\ge\; e^{-\xi} p^{-(D + \xi + c)} \tag{4.2}
$$
unconditionally, closing Dot-1 R82's calibrated warm-price two-thin apex branch with $C = D + \xi$.

**Proof.** Since $\omega_v(G) = 1$ and every singleton $\{x\}$ is a clique, $v_x \le 1$ for all $x \in V$; symmetrically $u_x \le 1$. Combining with (0.3) ($u_x v_x \ge K m_x^s$) yields (4.1). On $X_{\text{cold}}(\tau)$, $K m_x^s \le u_x < \tau$ gives (1); dividing $w = \sum_{x \in X_{\text{cold}}(\tau)} m_x$ by $\max m_x$ gives (2); and for a maximum-weight stable set $I \subseteq X_{\text{cold}}(\tau)$, $e^{-\xi} w^t \le \alpha_u(X_{\text{cold}}(\tau)) = \sum_{x \in I} u_x < \tau |I|$ gives (3). Finally, if $\nu(\{x \in X : m_x \ge p^{-D/s}\}) \ge 2\eta + p^{-c}$, then every $0 \le f \le 1$ with $\int f\,d\nu \ge 1 - 2\eta$ satisfies $\int_{\{m_x \ge p^{-D/s}\}} f\,d\nu \ge p^{-c}$, and on this set $u_x \ge e^{-\xi} p^{-(D+\xi)}$ by (4.1), proving (4.2). $\square$

---

## 3. REFUTED (Disproved Mechanisms & Exact Obstructions)

1. **Refutation 1 — Fixed-$\mu$ Stationarity Transfer of Dot-3 R150 to the Full R35 Optimizer.**
   *Claim:* Dot-3 R150's arbitrary-prior repair witness can be derived on the full R35 optimizer from fixed-$\mu$ stationarity (0.2) alone (avoiding the radius penalty).
   *Disproof:* At $S = 1$ ($\sum m_x w'_x/w_x \le 1$), any positive raw excess $Z - 1 > 0$ on shore $X$ (mass $\alpha r$) requires multiplier $> 1/\alpha$ (giving rank lower bound $\le \alpha U$), and on shore $Y$ (mass $(1-\alpha)r$) requires multiplier $> 1/(1-\alpha)$ (giving rank lower bound $\le (1-\alpha)U$), so $r_X^* + r_Y^* \le \alpha + (1-\alpha) = 1$ with **exact zero margin**. Logarithmic stationarity ($\sum m_x \log(w'_x/w_x) \le 0$) likewise has exact zero margin whenever $\operatorname{rank}_w(X)/U = \alpha$ and $\operatorname{rank}_w(Y)/U = 1-\alpha$, explicitly realized by a disjoint union of two cliques $X \sqcup Y$ with zero cross edges (completely cold).

2. **Refutation 2 — Hub-Deletion Rescue of Power-Gibbs Tilt on Narrow Banks.**
   *Claim:* Deleting sparse-sign hubs $H_{\text{hi}}(\tau) = \{v \in V : \pi'_i(N_{\text{sparse}}(v) \cap C) > \tau\}$ from $\operatorname{supp}\lambda$ rescues Dot-3 R150's $S=s$ tilt on narrow positive-guard cofibers on the full R35 optimizer.
   *Disproof:* By Fubini, $\tau \mu(H_{\text{hi}}(\tau)) \le \sum_{x \in C} \pi'_i(x)\mu(N_{\text{sparse}}(x)) \le 1/p$, so $\mu(H_{\text{hi}}(\tau)) \le 1/(p\tau)$. Preserving raw excess $Z - 1$ requires $\mu(H_{\text{hi}}(\tau)) \le \frac{1}{4}(Z - 1) \le \frac{1}{4}\lambda_i$, forcing $\tau \ge \frac{4}{p\lambda_i}$. Controlling the radius penalty $\xi \log(1 + p\lambda_i\tau)$ below $\frac{s}{2}(Z - 1)$ requires $\tau \le \frac{s}{8\xi p}$. Since $\lambda_i \le 2$ and $s/\xi \to 0$, $\frac{4}{p\lambda_i} > \frac{2}{p} \gg \frac{s}{8\xi p}$: the two requirements are provably incompatible.

3. **Refutation 3 — Pure Graph-Theoretic Exclusion of Astra R40's Simultaneous Array for 2-Connected $H$ ($H = C_5$).**
   *Claim:* Astra R40's moderate-range simultaneous induced-matching array $(A_0, B_0, C_0)$ can be excluded for general 2-connected $H$ (such as $H = C_5$) solely from its induced-matching and homogeneous-number properties, without the quantitative optimizer inequalities (40.16)–(40.18).
   *Disproof:* For any $C_5$-free graph $G_0$, the Cartesian product $G_0 \square P_3$ satisfies all four structural conditions of Astra R40's array and is **strictly $C_5$-free**: any induced $C_5$ in $G_0 \square P_3$ has an even number of vertical ($P_3$) edges (0, 2, or 4); 4 vertical edges leaves 1 horizontal edge (cannot close a walk); 2 vertical edges leaves 3 horizontal edges forming a triangle $u_1 u_2 u_3$ in $G_0$, forcing a chord inside the layer containing 2 of those edges; hence 0 vertical edges, contradicting $C_5$-freeness of $G_0$. *(Verified on 193 finite $C_5$-free graphs in /workspace/eh-miya-checks/verify_theorems.py: 0 violations.)*

4. **Refutation 4 — Foreign Common $e$-Blocker $\implies$ Direct Native Warmth Without $H$-Freeness.**
   *Claim:* In the foreign-warm branch of Theorem 1 / Dot-3 R150, if the paid exterior tester $v \notin B$ is a common $e$-blocker ($vx = vy = e$, forming $e$-triangles $(x, y, v)$), this forces direct native $e$-warmth between $X$ and $Y$.
   *Disproof:* Take $X, Y$ connected by a single $e$-matching $(x_i, y_i)_{i=1}^N$ (cold: $e$-density $1/N$), and an exterior bank $Z$ complete in sign $e$ to $X \cup Y$. Then $(x_i, y_i, z)$ gives a fully paid $e$-triangle law of mass $1$ with both $(x, z)$ and $(y, z)$ completely paid, while $X$–$Y$ remains cold.

5. **Refutation 5 — Naive Metric / Half-Space Counterexamples to Polynomial $C_4$-Flip.**
   *Finding:* Neither (i) Dot-2's sparse affine distance construction ($a + c = b + d$, $\|x_i - x_j\|^2 = D_{ij}$), nor (ii) Euclidean parallelogram half-spaces ($\|x_i - x_j\|^2 \le D_{ij}$ on the cycle, $\ge$ on diagonals), nor (iii) perturbed cyclic half-graphs ($a \ge b - \varepsilon, \dots$) refutes $t(F) + t(F \oplus C_4) \ge c L^{-C}$: (i) and (ii) make $t(F) = \exp(-\Theta(d^2))$ while keeping $t(F \oplus C_4) \ge \operatorname{poly}(1/L)$, and (iii) makes $t(F \oplus C_4) = 0$ while keeping $t(F) \ge L^{-3/2}$.

---

## 4. OPEN OBSTRUCTIONS (Exact Remaining Barriers)

1. **Localization / Foreign-Warm / Sparse-Hub / Unbounded-Age Obstruction on the Full Original R35 Optimizer.**
   For a minimal bad $H$ with $\min(\delta(H), \delta(\bar{H})) \ge 2$, on the full original R35 optimizer (0.1)–(0.3), prove that $H$-freeness and global optimality exclude simultaneously:
   - the **sparse-hub / active-row localization** branches (3a)–(3b) of Theorem 1 ($\Theta > \frac{s}{16\xi p}$ or $\pi(B) > \frac{s}{4\xi}(Z-1)$) on narrow positive-guard cofibers;
   - the **foreign-warm / matching-sheet trap** (branch (4b) of Theorem 1 and Astra R40's $G_0 \square P_3$-type simultaneous array, requiring the quantitative inequalities (40.16)–(40.18) in the moderate range and a new comparison in the unrestricted range);
   - the **unbounded $s$-entropy age** regime ($s \log(1/m_x) \to \infty$ with $u_x = p^{-\omega(1)}$ on $> 2\eta$ of the common-funded stock $W_\kappa$, where Theorem 4 shows $|X_{\text{cold}}| \ge w(K/\tau)^{1/s}$ cancels the price drop in $s H(\mu)$).

2. **Quantitative Polynomial $C_4$-Flip (and $C_k$-Flip, $k \ge 4$) Problem.**
   Determine whether for every 2-colored $K_4$ ($F$) with cycle $C_4$ and fixed diagonals $ac, bd$, every weak law $f$ on $F$ with all proper 3-faces $\le L \prod \mu$ satisfies $t(F) + t(F \oplus C_4) \ge c L^{-C}$ for universal constants $c, C > 0$ — or construct a superpolynomial Behrend-type family with $t(F) + t(F \oplus C_4) \le \exp(-\Omega((\log L)^2))$ (which by Refutation 5 must be neither sparse-cycle nor simple half-space nor cyclic half-graph).

3. **Extraction of an EH-Valid Quotient with Paid Rank-Price Repairs.**
   From arbitrary weak cold banks on the full original R35 optimizer, extract a sufficiently fine $\delta$-EH-valid quotient $Q$ whose repaired packet-hull prices $\lambda_i^{u,v} = b'_i / b_i$ satisfy $\mathbb{E}_\pi \log(1/(\lambda_i^u \lambda_i^v)) = o(\log(1/M))$, enabling Dot-2 R67's overlap-safe rank entropy (67.E)/(67.H) to bypass Strict Overlap directly.

---

*Verification scripts saved in /workspace/eh-miya-checks/: verify_theorems.py (193 $C_5$-free Cartesian product checks + $C_7$ lift + 10,000 Bernoulli checks) and verify_all.py (20,000 exact Theorem 1 full-R35 checks + 500 finite 4-partite Theorem 3 checks). Zero repository files were modified.*
