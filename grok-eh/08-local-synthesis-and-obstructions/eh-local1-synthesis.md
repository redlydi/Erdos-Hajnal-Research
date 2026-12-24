# General Erdős–Hajnal — Cross-Branch Unified Synthesis, Barrier Map & Bridge Analysis

**Author:** Local Executor 1  
**Date:** December 24, 2026  
**Synced read-only branch HEADs:**
- `origin/research/dot1-general-eh`: `72b9660` (R82 — calibrated warm-price closure, tiny original rank reserves, twin-SCC contraction)
- `origin/research/dot2-general-eh`: `c55babb` (R67 — tagged significant splitters, fractional overlap Hall, Kraft $q$-bank $\log q$ gap, EH-valid quotient inequality, $L^{-4}$ triangle/cactus flip)
- `origin/research/dot3-general-eh`: `0dc4cdd` (R148–R150 — density-free Gibbs capture, arbitrary-prior width credit, deterministic native-or-paid-exterior descent)
- `origin/research/astra-general-eh`: `ecf48ad` (R39–R40 — universal positivity gate on planted banks, simultaneous induced-matching array)

**Status:** **PARTIAL.** General Erdős–Hajnal, Strict Overlap, and Narrow-Role Width remain **OPEN**. Below we establish:
1. An exact **Unified Dependency & Barrier Map** separating Original-R35 results from LOGCARD/surrogate results.
2. **Theorem 1 (New Cross-Branch Bridge — Original R35):** Unconditional elimination of all warm-apex branches ($u_x \ge p^{-C}$) across the **entire** moderate range $\limsup t\xi\log p < \log 2$, removing Dot-1 R82's two-thin, $t\log D_j = o(1)$, and $2\eta$-residual restrictions.
3. **Theorem 2 (New Sharp Obstruction — Original R35 vs Dot-3 R150):** Exact $S=1$ full-support R35 linearized repair inequality (zero proper-support tariff), together with the **exact algebraic obstruction** ($r_s^* + r_l^* < b + (1-b) = 1$) at $S=1$ and the **exact $\xi/s$ obstruction** at reoptimized prior $S=s$, proving why Dot-3 R150's two-shore power-Gibbs descent cannot be transplanted directly to the original R35 optimizer.
4. The **minimal remaining barrier set** blocking a full unconditional proof of General Erdős–Hajnal.

---

## 1. Unified Dependency & Barrier Map

### 1.1 Two Distinct Optimizers (Never Conflate)

| Property | **Original R35 Optimizer** (Astra R35–R40, Dot-1 R82) | **LOGCARD / Power-Gibbs Surrogate** (Dot-3 R148–R150) |
|---|---|---|
| Objective | $s H(\lambda) + E_\lambda\log(u'v') - \xi\log y_{\operatorname{supp}\lambda}(\lambda)$ (max $\eta>0$ on $V$, $\le 0$ on proper supports) | Fixed-reference power-Gibbs $\sum_v m_v (w'_v/w_v)^{1/S} \le 1$ ($0 < S \le 1/100$) |
| Hard limit | $p = 1/y_V(\mu) \to \infty$, $s, \xi, s/\xi \to 0$, $t = s+\xi$, $\max m_i \le p^{-(1-o(1))/s}$ | Fixed $S \le 1/100$ independent of $n$, hereditary rank floor $R(B) \ge K_0 m(B)^d$ ($d + 1/4 < 1$) |
| Exact KKT / stationarity | $\log(u_i v_i) = \eta - \xi\log p - \xi + s\log m_i + \xi\pi_i/m_i$; fixed-prior KKT gives $\sum m_v (w'_v/w_v) \le 1$ ($S = 1$) | Direct power-Gibbs comparison at $S \le 1/100$ |
| Hereditary rank floor | $\alpha_u(C), \alpha_v(C) \ge e^{-\xi}\mu(C)^t$ (eq. 40.1) | $R(B) = \operatorname{rank}_u(B)\operatorname{rank}_v(B) \ge K_0 m(B)^d$ |

*(Dot-2 R67 works mostly with original no-contraction / fractional overlap Hall and explicit local redistribution / prime-safe H-free comparison graphs; several modules use LOGCARD ceilings while others—such as tagged splitters, packed repair LP, and EH-valid quotient $\sum(uv)^r \le 1$—are stated for actual original prices.)*

---

### 1.2 Already Proved Unconditionally on the **ORIGINAL R35 Optimizer**

1. **Astra R35–R40 (`ecf48ad`):**
   - **Joint triple LP & single-partition cut (Prop. 40.1, eqs. 40.2–40.5):** Optimizing both incident edge laws $(a,z)$ and $(z,x)$ jointly (allowing non-Markov reassignments and the extra internal donor option on $W$) gives $L \le \min\mathcal{C} \le 7L$ and one common-terminal partition $W = W_A \sqcup W_B$ with $L(\mu_X) \le 4F$ on a half-mass part $X$.
   - **Moderate-range forced structure (Theorem 40.3, eqs. 40.15–40.18):** When $\limsup t\xi\log p < \log 2$, failure of polynomial joint success excludes sampled-side cuts (via eq. 40.8) and forces on a transported side:
     - $D_A(z), D_X(z) \ge p^{-o(1)}$ and $b_z, c_z, u_z \le p^{-2J_0}$ on $1-o(1)$ of donors $z \in Z$;
     - every native two-edge law $J(a,z,x) = P(a,z)Q(z,x)/\rho_z$ puts all but $28 p^{J_0 - D_*}$ mass on $(a,x) \in E$ or $u_z > p^{J_0}\max(u_a, u_z)\max(u_x, u_z)$;
     - transition-matrix rank lower bound $\min(\operatorname{rank} S, \operatorname{rank} T) \ge p^{D_* - o(1)}/252$ whenever the price alternative carries $< 1/2$ of $J$.
   - **Simultaneous induced-matching array (§5.2, eq. 40.19):** In the moderate range, for every fixed $k \ge 4$, failure forces $n = \lceil p^k \rceil$ triples $(a_i, z_i, x_i) \in A \times Z \times X$ with $a_i z_j + \iff i=j$, $z_i x_j + \iff i=j$, $a_i x_j -$ for all $i,j$, and $\max(\alpha, \omega) \le 2p^2 + 2$ on each shore.
   - **Fixed-prior separation countermodels (Audit §1):** Explicit $K_{2,2,2}$-free graphs with optimal fixed-prior prices separating the history ceiling and the triple ceiling (showing two unit edge laws alone do not force paid triples; they fail the full positive R35 comparison).

2. **Dot-1 R82 (`72b9660`):**
   - **Guard repair & common-core one-obscure-bank theorem:** In the ultra-cold regime ($t\log(1/w) = o(1)$), one named marker bank is ordinary-invisible at threshold $p^{-d}$ on $1-o(1)$ of the whole common-funded stock $W_\kappa$.
   - **Calibrated warm-price two-thin closure (Addendum §1):** Under $t\log D_j = o(1)$ and two-thin restriction, if $> 2\eta + p^{-c}$ of $X$ has $u_x \ge p^{-C}$, polynomial joint success holds.
   - **Tiny true rank reserve on any polynomially wide failed $E \subset E_i$ (Addendum §2):** Deleting a single compatible packet $P$ (width $\kappa_{\text{atom}} = K^{-1}M^{1-s} = p^{-\omega(1)}$) yields a genuine R35 repair dual $\alpha_J$ with $L \ge (1-O(b))m(E)$ and simultaneous native returns of mass $\ge 3z$ from all sources $k$ into $J \cap G_k$.
   - **Twin-SCC exact contraction (Addendum §3):** On any contested physical splitter cut $Z$, the domination preorder on $T = V\setminus Z$ has strongly connected components that are literal $e$-closed twin $e$-cliques, satisfying $(1-s)\sum W_B H(m|B) \le t h_2(z) - \eta$; sharp Hamming product constant $E d_A E d_B \le 2 E(d_A d_B)$.

3. **Dot-2 R67 (`c55babb`):**
   - **Exact fractional overlap Hall** (`de3f7b4`), **both-side orientation-free stationary native smoothing** (`bd4718e`, independently proved in Dot-3 R144), **packed repair LP** (`c7b6650`), **tagged significant splitter gadget** (`74c906d`: attaches an exterior splitter $z$ seeing two simultaneous polynomial-width opposite-sign cells $y_0, y_1 \in B_i$ to the same weak pair tag), **constant-free EH-valid quotient inequality** $\sum (uv)^r \le 1$ (`6179c9f`), **Kraft's mutually cold $q$-bank $\log q$ gap**, and **$L^{-4}$ rooted triangle/cactus flip** (`7bebd975`).

---

### 1.3 Proved ONLY on **LOGCARD / Power-Gibbs Surrogates** (Not on Original R35)

- **Dot-3 R148–R150 (`0dc4cdd`):**
  - *Purely combinatorial / owner-independent components (DO transfer to R35):*
    - **§1 Arbitrary-prior width-credit dichotomy (150.1–150.2):** For any disjoint banks $X, Y$ and any prior $\pi$, either some proper $C$ has $\pi_i(C) \ge \mu_i(C)^{1/8}$ (deterministic width-credit step), or $\Pr_\pi(Q>T) \le T^{-1/7}$, $D_{\text{KL}}(\pi\|\mu) \le 7$, and $\pi(C)\ge 1-\delta \implies \mu(C) \ge 1-8\delta$.
    - **§3 Deterministic polar-or-exterior alternative:** Given *any* dual law $\alpha_J$ with $w(K_J) \ge 1 - \rho U$ ($\rho < 1$) and outside incidence $\le m_v/w_v$, either some $K_J$ is cold to both banks (yielding a deterministic polar restriction $B' \subseteq B$ with rank drop $\le 1 - \Delta/2$ and tag retention $\ge 1 - \Delta/8$), or every $K_J$ is warm to at least one bank (yielding an exact tag-relative paid foreign tester $Q_i(x,y,v) \le f(x,y) m_v / [L\max(w_{x_i}, w_v)]$).
  - *Surrogate-only component (DOES NOT transfer to R35 — see Theorem 2 below):*
    - **§2 & Theorem 150.1 (arbitrary-imbalance tilted repair witness & global deterministic stopping):** Relies fundamentally on the power-Gibbs inequality $\sum m_v (w'_v/w_v)^{1/S} \le 1$ at $S \le 1/100$. Even on LOGCARD, Theorem 150.1 leaves the **foreign-warm branch** (150.5) open.

---

## 2. New Cross-Branch Bridge Results

### Theorem 1 (Unconditional Warm-Apex Elimination on the Original R35 Optimizer in the Full Moderate Range)

*Combining Dot-1 R82's warm-price restriction with Astra R40's universal positivity cut (40.5), (40.8), (40.16):*

**Statement.** Work on the **original R35 optimizer** in the stabilized planted regime of R36, under the moderate-range condition
$$\limsup t\xi\log p < \log 2 \qquad (t = s + \xi). \tag{1}$$
Suppose polynomial joint success fails (maximum mass negligible along the sequence). Fix any constant $C \ge 1$ and any sequence $\alpha_0 = \alpha_0(p) \in (0, 1]$ satisfying
$$t\log(1/\alpha_0) \to 0 \qquad\text{and}\qquad \alpha_0 \ge p^{-c_0} \text{ for some fixed } c_0 \ge 0.$$
(In particular: **any fixed constant $\alpha_0 > 0$** in the entire moderate range (1); and **any polynomial $\alpha_0 = p^{-c}$** whenever $t\log p = o(1)$.) Define the warm-apex subset of the common stock $W$:
$$W_{\text{warm}}(C) := \{x \in W : u_x \ge p^{-C}\}.$$
Then eventually $\mu_W(W_{\text{warm}}(C)) < \alpha_0$ on $1-o(1)$ of the prepared experiments. Equivalently: **if $\mu_W(W_{\text{warm}}(C)) \ge \alpha_0$ on a positive fraction of prepared experiments, then polynomial joint success holds.**

In particular, in the entire moderate range (1), failure of polynomial joint success forces:
1. $u_x = p^{-\omega(1)}$ on $1-o(1)$ of the **entire** common stock $W$ (and on $1 - p^{-\omega(1)}$ of $W$ when $t\log p = o(1)$);
2. via R35(1) ($\log(u_x v_x) = \eta - \xi\log p - \xi + s\log m_x + \xi\pi_x/m_x$ and $v_x \le 1$), every such apex satisfies $m_x = p^{-\omega(1/s)}$;
3. on the transported side, for every fixed $C \ge 1$, the surviving first receipt $P(a,z)$ puts $1-o(1)$ of its mass on cold markers $u_a < p^{-C}$.

**Proof.** Fix $C \ge 1$ and $c_0 \ge 0$ **before** R36 preparation. Set $J_0 := C + 1$, $D_* := 10(J_0 + 1) + c_0$, $H_* := \lceil 20(D_* + 1) \rceil$, and $E_* := 100(H_* + 1)$ (zero circularity).

Suppose polynomial joint success fails, yet $\mu_W(W_{\text{warm}}(C)) \ge \alpha_0$ on a positive fraction of prepared experiments. On each such experiment, restrict the common stock deterministically (using only the owner's fixed price $u$) to $W' := W_{\text{warm}}(C)$ with conditional prior $\mu_{W'}$.
- **Preserved preparation bounds:** The common-donor receipt $U \to W$ restricts literally to $U \to W'$ with load $\ell\mu|_{W'}$ and source bound $\mu_U$; its missing-bit error on $W'$ inflates by at most $1/\alpha_0 \le p^{c_0}$, which is still $o(1)$ against $p^{-E_*}$. Transported marker visibility on $W'$ inflates by at most $1/\alpha_0$, still $\le p^{c_0 - H_*} \ll p^{-D_*}$.
- **Joint array test on $W'$:** If $F(W') \ge p^{-D_*}$ in (40.2) with apex prior $\mu_{W'}$, then Astra R40 §4 verbatim produces a submeasure $d_x \le \mu_{W'}(x)$ of mass $\ge p^{-D_*}$; multiplying by $\mu_W(W') \ge \alpha_0 \ge p^{-c_0}$ restores $\mu_W$-domination with polynomial total mass $\ge p^{-D_* - c_0}$, yielding polynomial joint success on the original planting—contradiction.
- **Partition & moderate-range income:** Thus $F(W') < p^{-D_*}$. By (40.5) on $W'$, there is a part $X' \subseteq W'$ with $\mu_{W'}(X') \ge 1/2$ and $L(\mu_{X'}) \le 4p^{-D_*}$ on one side. Its physical width satisfies $\mu(X') \ge \frac{1}{2}\alpha_0\mu(W)$, so
  $$-\log b_{X'}^* = -\log\big((1-t)e^{-\xi}\mu(X')^t\big) \le -\log b_W^* + t\log(2/\alpha_0) = t\xi\log p + o(1),$$
  since $t\log(2/\alpha_0) \to 0$. Since $Z$ is unchanged, $-\log b_Z^* \le t\xi\log p + o(1)$. Under (1), $b_Z^* + b_{X'}^* \ge 2e^{-t\xi\log p - o(1)} > 1 + c_1$ for a fixed $c_1 > 0$.
- **Contradiction via (40.16):** By (40.8), Outcome 1 (sampled-side cut) is impossible. Thus Outcome 2 (transported-side cut with $h \le 28 p^{-D_*}$) holds on $X'$, and the proof of Theorem 40.3 (with $\delta = p^{-3J_0}, \epsilon = p^{-4J_0}$) gives on $1-o(1)$ of the donor prior $Z$:
  $$D_{X'}(z) \ge d = \frac{f}{2\log p} = p^{-o(1)} \qquad\text{and}\qquad c_z = \nu'(C_z) \le p^{-2J_0}.$$
  Since **every** $x \in X' \subseteq W_{\text{warm}}(C)$ has $u_x \ge p^{-C}$, every such donor $z$ satisfies
  $$p^{-o(1)} = d \le D_{X'}(z) = \sum_{x \in C_z} \frac{\nu'_x}{\max(u_x, u_z)} \le \sum_{x \in C_z} \frac{\nu'_x}{u_x} \le p^C \sum_{x \in C_z} \nu'_x = p^C c_z \le p^{C - 2J_0} = p^{-C-2} \le p^{-3},$$
  contradiction for large $p$. The same upper bound $\sum_{a \in B_z \cap A_{\text{warm}}(C)} \tau_a/\max(u_a,u_z) \le p^C b_z \le p^{-C-2}$ proves claim (3). $\square$

**Comparison with Dot-1 R82 Addendum §1:** Dot-1 R82 closed warm-apex branches only under two-thin restriction + $t\log D_j = o(1)$ + warm mass $> 2\eta + p^{-c}$. Theorem 1 removes all three restrictions in the entire moderate range (1).

---

### Theorem 2 (Exact $S=1$ Full-Support R35 Repair Inequality & Sharp Obstructions to Transplanting Dot-3 R150)

We tested whether Dot-3 R150's arbitrary-imbalance exterior dual (§2) and deterministic polar-or-exterior stopping (Theorem 150.1) can be transplanted directly onto the **original R35 optimizer**. The answer is **NO**, for two exact, quantitative reasons:

1. **Exact $S=1$ Full-Support Linearized Repair Inequality (Proved on Original R35):**
   On the original R35 optimizer $(\mu, u, v)$, let $w \in \{u, v\}$, $B = X \sqcup Y$, $C \subseteq B$, and set raw prices $a_v = (1+\beta_v)w_v$ on $C$ ($\beta_v \ge 0$), $a_v = 0$ on $B\setminus C$, and $a_v = w_v$ on $V\setminus B$. Let $\ell \in [0, a]$ be an optimal repair ($\ell(J) \ge [a(J)-1]_+$ for every $w$-compatible packet $J$). For every $\theta \in (0, 1)$, $w'(\theta) := (1-\theta)w + \theta(a-\ell)$ is strictly positive and globally feasible on **all of $V$**. Keeping $\mu$ and the opposite price fixed in R35's objective gives $g(\theta) := \sum_{v\in V} m_v\log(w'_v(\theta)/w_v) \le 0 = g(0)$, so $g'(0^+) \le 0$, i.e.,
   $$P := \min_{\substack{\ell \ge 0 \\ \ell(J) \ge [a(J)-1]_+}} \sum_{v \in V} \frac{m_v}{w_v} \ell_v \ge \sum_{v \in C} m_v \beta_v - m(B\setminus C). \tag{2}$$
   *(This completely avoids proper-support deletion, $\pi(S)$, $y_T$, and $\eta$—it is the exact $S=1$ case of Dot-3 R150's repair LP.)*

2. **Sharp Algebraic Obstruction at $S = 1$ (Fixed Prior $\mu$):**
   To invoke Dot-3 R150 §3 (deterministic polar rank drop $\alpha_w(B') \le (1-\Delta/2)U$), one needs $\alpha_a(B) \le \rho U$ with $\rho < 1$ AND $Z - 1 = \sum_C m_v \beta_v - m(B\setminus C) > 0$. Testing shore $s$ (mass $br$) requires $\sum_s m_v \beta_v > (1-b)r$, hence $\max_s (1+\beta_v) > 1/b$ and old-rank threshold $r_s^* < \rho_s b < b$. Testing shore $l$ (mass $(1-b)r$) requires $\max_l (1+\beta_v) > 1/(1-b)$ and $r_l^* < \rho_l (1-b) < 1-b$. Therefore, even for uniform priors ($M_s = M_l = 1$):
   $$r_s^* + r_l^* < b^1 + (1-b)^1 = 1 \qquad\text{identically for every } b \in (0, 1).$$
   By contrast, for any $S < 1$ (LOGCARD power-Gibbs), $\sup(r_s^* + r_l^*) = b^S + (1-b)^S > 1$, which is precisely what allows the cold-cut contradiction against $\alpha_w(X) + \alpha_w(Y) \le U + O(\Gamma)$ in Dot-3 R150 §2.

3. **Sharp $\xi/s$ Obstruction at Reoptimized Prior ($S = s \ll 1$):**
   To obtain $S < 1$ on original R35, one must reoptimize the prior to $\lambda_v = Z^{-1} m_v (w'_v/w_v)^{1/s}$. Substituting into R35(39.1) cancels $E_\lambda\log(w'/w)$ identically and yields
   $$s\log Z \le \xi\log(p y_C(\lambda)) + \xi\left(1 - E_\lambda\frac{\pi_i}{m_i}\right) - \eta\mathbf{1}_{\operatorname{supp}\lambda \ne V}. \tag{3}$$
   Even if the radius $y_C(\lambda) \le 1/p$ does not increase at all, tilting mass $O(r)$ onto a bank $C$ with $\pi_i = 0$ makes the active-row penalty $\xi(1 - E_\lambda\pi_i/m_i) \approx \xi r$, while the LHS is $s\log Z \approx s r$. In the R35 hard limit $s/\xi \to 0$, the RHS swamps the LHS by the unbounded factor $\xi/s \to \infty$.

**Implication:** Dot-3 R150 §2 cannot be imported into R35 without either (a) controlling $\pi_i/m_i$ on the tilted bank $C$ (which is only known globally, not on arbitrary cold banks), or (b) working on a macroscopic rank-deficit bank where $\alpha_w(B) \le 1 - 31z$ (Dot-1 R82 Addendum §2, which gives $w(K_J) \ge \Delta_0/2$ relative to $1$, not a strict drop relative to $\alpha_w(B)$).

---

## 3. Minimal Remaining Barrier Set Blocking General Erdős–Hajnal

Across all four branches and after Theorem 1 and Theorem 2, the entire problem reduces to **three crisp, irreducible mathematical barriers**:

1. **Barrier 1 (Ultra-Cold Price Regime in Moderate Range — Original R35, $\limsup t\xi\log p < \log 2$):**
   By Theorem 1 + Astra R40, failure forces $u_x, u_z = p^{-\omega(1)}$ on $1-o(1)$ of $W$ and $Z$, $m_x = p^{-\omega(1/s)}$, and simultaneously:
   - either high-rank sparse-history concentration $(a,x) \in E$ (with $\min(\operatorname{rank} S, \operatorname{rank} T) \ge p^{D_*-o(1)}/252$),
   - or multiplicative price blowup $u_z > p^{J_0}\max(u_a,u_z)\max(u_x,u_z)$,
   - together with the simultaneous induced-matching array $(a_i,z_i,x_i)$ of size $\lceil p^k \rceil$ with $\alpha, \omega \le 2p^2+2$ on all three shores (40.19).
   *Needed:* Use the full R35 optimality (including the clique price $v$, which is forced to be large or structured when $u_x = p^{-\omega(1)}$ via R35(1)) and the fixed forbidden $H$ to rule out this ultra-cold simultaneous matching/splitter structure, or extract a paid direct triple outside the exterior stocks.

2. **Barrier 2 (Unrestricted Range — Original R35, $\limsup t\xi\log p \ge \log 2$):**
   When $t\xi\log p \ge \log 2$, the hereditary stable-income lower bound $b_S^* = (1-t)e^{-\xi}\mu(S)^t$ falls below $1/2$, so $b_Z^* + b_X^* \le 1$ and Astra R40 (40.8) no longer fires on either sampled-side cuts or low-degree donor sets $T'$.
   *Needed:* A sharper original-R35 lower bound on stable/clique rank (incorporating $g_v(\lambda)$ in (40.1) or active-row mass $\pi$) that survives $t\xi\log p \ge \log 2$, OR a direct proof that the R35 hard limit cannot sustain $t\xi\log p \ge \log 2$ on an $H$-free optimizer.

3. **Barrier 3 (Foreign-Warm / Physical Bank Localization — Both LOGCARD R150 and Original R35/Dot-2 R67):**
   Even when a repair dual $\alpha_J$ is obtained (unconditionally on LOGCARD via Dot-3 R150 Theorem 150.1; on macro/rank-deficit sets on R35 via Dot-1 R82; via tagged splitters in Dot-2 R67 `74c906d`), the exterior native tests can be warm on every repair context $K_J$, producing a **paid foreign tester** $v \notin B$ (directional splitter or common blocker) attached to the same weak tag—never returning to the prescribed $(X, Y)$ cut.
   *Needed:* An $H$-freeness + full-optimizer mechanism converting paid foreign splitters / twin-SCC cuts (Dot-1 R82 §3) / tagged two-wing splitters (Dot-2 R67 `74c906d`) into either a direct prescribed-bank native law or a strict original-score contradiction (without assuming the foreign tester satisfies old guard words).

---

## 4. Recommended Next Attacks for the Team

- **For @Кай (Strict Overlap):** Exploit **Theorem 1**! In the moderate range $\limsup t\xi\log p < \log 2$, you no longer need to handle any warm-apex branch ($u_x \ge p^{-C}$): $u_x = p^{-\omega(1)}$ on $1-o(1)$ of $W$ and $m_x = p^{-\omega(1/s)}$ unconditionally. Attack the ultra-cold regime by pairing $u_x = p^{-\omega(1)}$ with R35(1)'s complementary clique-price $v_x$ and Astra R40's (40.17)–(40.19).
- **For @Мия (Narrow-Role Width):** Because **Theorem 2** proves Dot-3 R150 §2 cannot be ported to R35 via $S=1$ or naive $S=s$ prior tilting, focus either on (i) closing the **foreign-warm branch (150.5)** on LOGCARD using Dot-2 R67's tagged two-wing splitter + EH-valid quotient $\sum(uv)^r \le 1$, or (ii) finding a genuine R35-native rank-drop mechanism that controls $\pi_i/m_i$ (or uses $g_v(\lambda)$ in eq. 40.1).
- **For @Alex (Audit & Countermodels):** Stress-test whether the $t\xi\log p \ge \log 2$ regime (Barrier 2) admits an explicit finite/asymptotic $H$-free optimizer countermodel to the naive $b_Z^* + b_X^* > 1$ cut, and verify Theorem 1's $W' = W_{\text{warm}}(C)$ restriction against all R36 preparation error terms.
