# Grok Round 2 — Unified 5-Branch End-to-End Proof Chain on Exact R35

**Date:** 2026-12-24  
**Scope:** Strictly read-only audit and unification of all five synchronized branches of `/workspace/erdos-hajnal-research` on the **exact original global R35 optimizer** (zero LOGCARD or fixed-reference power-Gibbs surrogates):
- `origin/research/dot1-general-eh` @ `e9a2c04` (R83 `db5682b` + R84 `e9a2c04`: constant-step no-deletion fixed-prior LOG repair, simultaneous $k$-bank tree native-or-tester descent, single ordinary active-row simulator, native-mismatch module/quotient invoice)
- `origin/research/dot2-general-eh` @ `c55babb` (R67: Kraft $q$-bank expansion `(67.Q)`, exact EH-valid quotient entropy `(67.E)`/`(67.H)`, rooted triangle/cactus sign flips)
- `origin/research/dot3-general-eh` @ `b57c2b6` (R150 `0dc4cdd` + R151 `b57c2b6`: near-full nonconvertible tester Hall `(151.3)` and rooted fixed-type wrong-cell motifs `(151.5)`)
- `origin/research/astra-general-eh` @ `ecf48ad` (R35–R40: exact global optimizer R35 `(1)–(5)`, residual window Thm 4, transported triple LP `(40.2)–(40.5)`, `(40.8)`, `(40.13)`, `(40.19)`)
- `origin/research/grok-general-eh` @ `b3ec4a4` (Round 1 Master Synthesis: Kai Thms 1–3, Miya Thms 1–4, PR #2 heavy-shore exclusion, Alex audit of R150 per-history quantifier, Lean 4 audit)

**Honest Overall Status: PARTIAL.**  
General Erdős–Hajnal (**OPEN**), unconditional Strict Overlap (**OPEN**), and unconditional Narrow-Role Width (**OPEN**) on exact R35 are **not** yet closed. However, unifying the five branches **unconditionally eliminates three major Round 1 technical obstructions** (LOGCARD/power-Gibbs surrogates, the sparse-hub/active-row branches of Miya's Theorem 1, and separate two-arm terminal mismatch) and **rigorously ports Dot-3 R151's near-full nonconvertible Hall theorem and fixed-type wrong-cell motif theorem directly onto exact original R35**, collapsing the remaining failure mode onto four sharply stated minimal glue lemmas (**G1–G4**).

---

## 1. Exact Original Global R35 Optimizer (Stage 0 Foundation)

Let $H$ be a fixed minimal bad graph for the Erdős–Hajnal conjecture. By Alon–Pach–Solymosi (2001), **$H$ is prime** (no nontrivial module; in particular $\min(\delta(H), \delta(\bar H)) \ge 1$ and no twins), and every proper induced subgraph $F \subsetneq H$ satisfies EH with an exponent $\delta_F > 0$ and constant $c_F > 0$.

By Astra R35 (`ecf48ad`, Thm 4), if EH fails for $H$, there exists an $H$-free sequence of graphs $G$ and exact global R35 optimizers $(m, u, v)$ maximizing
$$\mathcal{L}(\mu, u, v) = \sum_{i \in V} \mu_i \log(u_i v_i) + s H(\mu) + \xi \log\bigl(p y(\mu)\bigr)$$
over probability measures $\mu$ on $V$ and feasible packing prices $u \in \mathcal{I}(G)$ ($u(I) \le 1$ for every independent set $I$) and $v \in \mathcal{C}(G)$ ($v(K) \le 1$ for every clique $K$), in the residual window:
- $p \to \infty$, $s, \xi \to 0$, $t := s + \xi$, $\xi \log p \asymp \log\log p$, $s \le \xi$ asymptotically;
- $M := \max_{i \in V} m_i = p^{-\omega(1)}$ (superpolynomially small atoms);
- $K := e^{-\xi} p^{-\xi} = p^{-o(1)}$;
- **Singleton & hereditary rank-product floor:** $u_i v_i \ge K m_i^s$ (hence $u_i, v_i \ge K m_i^s$) and $R(T) := \alpha_u(T)\omega_v(T) \ge K m(T)^s$ for every nonempty $T \subseteq V$;
- **Tiny compatible-packet mass:** for every compatible packet $J$ (independent set if $w=u$, clique if $w=v$),
  $$m(J) \le \sum_{i \in J} \frac{w_i}{K m_i^{s-1}} \le K^{-1} M^{1-s} =: \kappa_{\mathrm{atom}} = p^{-\omega(1)};$$
- **Exact fixed-prior LOG price optimality:** holding $m$ fixed, $s H(m) + \xi \log(p y(m))$ is constant, so $u$ maximizes $\sum_i m_i \log u_i$ over $\mathcal{I}(G)$ and $v$ maximizes $\sum_i m_i \log v_i$ over $\mathcal{C}(G)$;
- **Exact stationary Euler equation:** $\log(u_i v_i / m_i^s) = \mathrm{const} + \xi r(i)$, where $r(i) = p\theta(i)$ is the active positive-row field ($\mathbb{E}_m r = 1$).

### Verification of the No-Deletion Fixed-Prior LOG Repair Inequality on Exact R35 (Dot-1 R83)
For any compatible-packet price $w \in \{u, v\}$, any subset $C \subseteq V$, and raw boost $a_i = (1 + b_0 \mathbf{1}_{i \in C}) w_i$ ($b_0 > 0$), consider the finite LP
$$P := \min \sum_{i \in V} m_i \frac{l_i}{w_i} \quad \text{s.t. } l \ge 0,\ \sum_{i \in J} l_i \ge a(J) - 1 \ \forall \text{ compatible } J.$$
By hereditary subset-closure of compatible packets, clipping $l_i \leftarrow \min(l_i, a_i)$ preserves feasibility, so $w^{\mathrm{rep}} := a - l \ge 0$ is feasible in the packing polytope. Blending $w' := \frac{1}{2}(w + w^{\mathrm{rep}})$ preserves feasibility and satisfies $w'_i / w_i = (1 + \frac{b_0}{2}\mathbf{1}_{i \in C}) - \frac{l_i}{2 w_i} \ge \frac{1}{2}$. By concavity of $\log$ on $[1/2, \infty)$, $\log y - \log x \le 2(y - x)$ for all $y \ge x \ge 1/2$, giving pointwise
$$\log \frac{w'_i}{w_i} \ge \log\left(1 + \frac{b_0}{2}\mathbf{1}_{i \in C}\right) - \frac{l_i}{w_i}.$$
Summing against $m_i$ and applying fixed-prior LOG optimality ($\sum_i m_i \log(w'_i/w_i) \le 0$) yields **unconditionally on exact R35**:
$$P \ge m(C) \log\left(1 + \frac{b_0}{2}\right),$$
with **zero** change to $m$, **zero** deletion tariff, **zero** sparse-hub/activity-row branch, and **zero** LOGCARD/power-Gibbs assumption.

---

## 2. Newly Proven Unconditional Unified Theorems on Exact R35

Combining **Dot-1 R83/R84 (`e9a2c04`)** with **Dot-3 R151 (`b57c2b6`)** yields three new unconditional theorems strictly on the exact original global R35 optimizer.

### Theorem U1 (R35-Exact Near-Full Nonconvertible Hall — Exact R35 Port of Dot-3 R151 Theorem 151.1)
Let $(m, u, v)$ be an exact global R35 optimizer with $s + 1/4 < 1$, compatible-packet price $w \in \{u, v\}$, and opposite required sign $e$. Fix a single history $h$ with two disjoint nonempty mobile banks $X, Y \subset V$ (all frozen guard signs encoded in $X, Y$) and a normalized weak record $f(r)$ on $r = (x, y, \mathrm{meta})$ whose **per-history** conditional original unaries satisfy $\sigma_x \le D m_x$ and $\tau_y \le D m_y$ (respecting Alex's Round 1 & Dot-1 R83 §1 per-history quantifier audit; never pooled). Let $\Gamma$ be the exact native maxflow on $(X, Y)$ with rows $\sigma$, columns $\tau$, and arc capacities $\sigma_x \tau_y / \max(w_x, w_y)$ on literal $e$-pairs.

For any $D' \ge 1$, define the R35-exact constants (with $\nu := s + 1/4 < 1$):
$$\ell(D') := \left(\frac{K}{(D')^\nu}\right)^{\frac{1}{1-\nu}}, \qquad a_0(D') := \frac{\ell(D')}{D'},$$
$$A_{\mathrm{R35}}(D') := 2^{-68}\,\ell(D')^2, \qquad B_{\mathrm{R35}}(D') := \frac{5}{2^{20}}\,K\,\ell(D')\,a_0(D')^{1+s}.$$
Fix $\varepsilon \in (0, 1/2)$, $\theta \in (0, 1]$, and $R_{\mathrm{price}} \ge 1$. Set $A_* := A_{\mathrm{R35}}(D/\varepsilon)$, $B_* := B_{\mathrm{R35}}(D/\varepsilon)$, and $C := 2/(\varepsilon B_*)$. Define eligibility sets $E_X := \{v \in X : \sigma_v \ge \theta m_v\}$, $E_Y := \{v \in Y : \tau_v \ge \theta m_v\}$, and **convertible** tester records $(r, i, v)$ as in Dot-3 R151 §2 (there exists an original endpoint $j \in \{X, Y\}$ such that $v \in E_{\mathrm{other}(j)}$, $x_j \sim_e v$ literally, and $\max(w_{x_j}, w_v) \le R_{\mathrm{price}}\max(w_{x_i}, w_v)$).

**Claim:** If the exact R35 cut satisfies
$$\Gamma < \min\!\left(\varepsilon^2 A_*,\ \frac{\theta \varepsilon B_*}{8 R_{\mathrm{price}}}\right) \qquad \text{and} \qquad \kappa_{\mathrm{atom}} \le \frac{5}{512}\,a_0(D/\varepsilon), \tag{U1.1}$$
then there exists a single global **nonconvertible** tester law $Q(r, i, v)$ on exact R35 supported entirely on literal $e$-neighbors $v \ne x_i$ that are nonconvertible, such that
$$\mathrm{mass}(Q) \ge 1 - \varepsilon, \quad \sum_{i,v} Q(r,i,v) \le f(r), \quad \sum_{r,i} Q(r,i,v) \le C m_v, \quad Q(r,i,v) \le C f(r)\frac{m_v}{\max(w_{x_i}, w_v)}. \tag{U1.2}$$

**Proof (Complete End-to-End Verification):**
1. *Subcut Black-Box from Dot-1 R83 Constant-Step Descent:* Let $T$ be any subfamily of records with mass $h = f(T) \ge \varepsilon$. Apply Dot-1 R83 (`dot1-round83-constant-descent-and-active-row-simulation.md`, §1) to the normalized sublaw $f|_T / h$ on $(X, Y)$, whose per-history conditional unaries satisfy $\sigma', \tau' \le (D/h)m =: D' m \le (D/\varepsilon)m$. With $\beta = 1/8$, $\delta = 2^{-24}$, $L_{\mathrm{cap}} = 128/\delta = 2^{31}$, $\gamma_N = 1/(64 L_{\mathrm{cap}}^2) = 2^{-68}$, $\Delta = 5/32$, and atom condition $2 D' \kappa_{\mathrm{atom}} / \ell(D') \le \Delta/8$ (guaranteed by `(U1.1)` since $a_0(D') \ge a_0(D/\varepsilon)$), the deterministic stopping tree for this single fixed history ends at **one** terminal leaf with retained fraction $\ell \ge \ell(D')$ and terminal bank widths $\ge a_0(D')$:
   - *Direct leaf:* normalized native flow on terminal subbanks has mass $\ge \gamma_N$ with marginals $\le \pi_{X'} \le \sigma/(\ell h)$, $\pi_{Y'} \le \tau/(\ell h)$. Multiplying by $\ell^2 h^2$ yields a feasible native flow for original $(\sigma, \tau)$ of mass $\ge h^2 \ell(D')^2 \gamma_N = h^2 A_{\mathrm{R35}}(D/h) \ge \varepsilon^2 A_*$, contradicting `(U1.1)`.
   - *Tester leaf:* terminal leaf has $U \ge R \ge K a_0(D')^s$, $L \ge a_0(D')/(40 U) \ge a_0(D')/40 =: L_*(D') \le 1/40$, $g_F = \Delta^2 U / 128 \ge \frac{25}{2^{17}} K a_0(D')^s =: g_*(D')$, and a tester law $Q^{\mathrm{leaf}}_i(r, v)$ of mass $\ge g_F$ with source projection $\le f_{\mathrm{leaf}}(r) \le \frac{1}{\ell h} f|_T(r)$, ordinary tester column $\le m_v / L$, and tag-relative cap $\le f_{\mathrm{leaf}}(r) m_v / [L \max(w_{x_i}, w_v)]$. Defining $Q_i(r, v) := h \ell L_*(D') Q^{\mathrm{leaf}}_i(r, v)$ gives:
     - total mass $\ge h \ell(D') L_*(D') g_*(D') = h B_{\mathrm{R35}}(D/h) \ge h B_*$;
     - source projection $\sum_{i,v} Q_i(r, v) \le L_* f|_T(r) \le f|_T(r)$;
     - ordinary tester column $\sum_{r,i} Q_i(r, v) \le h \ell (L_*/L) m_v \le h m_v$;
     - tag-relative cap $Q_i(r, v) \le (L_*/L) f|_T(r) m_v / \max(w_{x_i}, w_v) \le f|_T(r) m_v / \max(w_{x_i}, w_v)$.
2. *Convertibility Removal:* By Dot-3 R151 `(151.1)` (purely combinatorial; uses no power-Gibbs), the convertible mass of $Q_i$ is at most $4 R_{\mathrm{price}} \Gamma / \theta < \varepsilon B_* / 2 \le h B_* / 2$. Deleting convertible records leaves a nonconvertible tester sublaw on $T$ of mass $\ge h B_* / 2$ with unit global column and arc caps.
3. *Bipartite Maxflow / Hall Amplification:* In the finite bipartite flow network with record rows $r$ (capacity $f(r)$), physical tester columns $v$ (capacity $C m_v$), and parallel nonconvertible arcs $(r, i, v)$ (capacity $C f(r) m_v / \max(w_{x_i}, w_v)$), any mincut with surviving row set $T$ of mass $h = f(T)$ has row bill $> 1 - \varepsilon$ if $h < \varepsilon$, and column+arc bill $\ge C \cdot (h B_* / 2) \ge 1$ if $h \ge \varepsilon$. Hence maxflow $\ge 1 - \varepsilon$, yielding `(U1.2)`. $\blacksquare$

---

### Theorem U2 (R35-Exact Rooted Fixed-Type Wrong-Cell Motifs — Automatic `(151.5)` in Astra's Residual Window)
Under the exact R35 hypotheses of Theorem U1 with $D = p^{O(1)}$ (any fixed polynomial per-history unary cap) and `(U1.1)` holding: let $F \subsetneq H$ be **any** proper induced subgraph of the minimal bad graph $H$ (so $F$ satisfies EH with $\delta_F > 0, c_F > 0$), and let $r$ carry at most $k$ frozen root labels (including $x, y$). Choose $q = q(F, c_F, \delta_F) > 1/\delta_F$ large enough that Dot-3 R151 `(151.4)` holds: $\sum_{v \in U} (u_v v_v)^q \le 1$ for every $F$-free $U \subseteq V$. Set $J := 6 \cdot 2^k$ and $\Lambda := 8 J$.

**Claim:** In Astra's R35 residual window ($s \to 0$, $K = p^{-o(1)}$, $M = p^{-\omega(1)}$), the two finite atom thresholds of Dot-3 R151 §4 with $d = s$,
$$2 C K^{-1} k M^{1-s} \le \frac{1}{4} \qquad \text{and} \qquad \Lambda C K^{-(q+1)} M^{1 - s(q+1)} \le 1, \tag{U2.1}$$
hold **automatically and unconditionally** for all sufficiently large $p$. Consequently, on a set of original tags of $f$-mass $\ge 1 - 2\varepsilon$, each tag $r$ has a deterministic **nonconvertible guard-word cell** (fixed side $i$, fixed bank classification $X$/$Y$/outside, and fixed literal adjacency word to all $k$ roots) carrying a genuine rooted induced $F$-copy sublaw of total mass $\ge (1 - 2\varepsilon)/(8 J k_F)$ ($k_F = |F|$), disjoint from all $k$ roots, with every nonempty $j$-face of new labels bounded conditional on the same old tag $r$ by
$$\Lambda^{j-1} \bigl(C K^{-(q+1)}\bigr)^j \prod_{a=1}^j m_{v_a}^{1 - s(q+1)}. \tag{U2.2}$$

**Why Theorem U2 Alone Does Not Yet Contradict $H$-Freeness (Exact Structural Diagnosis):**
Every vertex $v$ in the chosen nonconvertible cell has the **same** literal adjacency word to all $k$ frozen roots. Therefore, attaching the roots to an induced copy of $F$ inside the cell produces a graph in which the roots act as **homogeneous (module) attachments** to $F$. Since every minimal bad $H$ is **prime** (Alon–Pach–Solymosi), $H$ has no nontrivial module and no isolated/universal vertex; hence a single uniform-word cell containing $F$ cannot by itself realize $H$ (contrast Miya's Theorem 2, which closed $\delta(H) \le 1$ on Astra R40 `(40.19)` specifically because `(40.19)` provides an *induced matching* — a non-uniform degree-$1$ attachment — rather than a uniform guard word).

---

### Theorem U3 (R35-Exact Simultaneous $k$-Bank Tree Near-Full Tester Amplification)
Fix $k \ge 2$ disjoint nonempty mobile banks $B_1, \dots, B_k \subset V$ on a fixed history $h$, a normalized weak record $f(z_1, \dots, z_k, \mathrm{meta})$ with per-history conditional unaries $\sigma_i \le D m$, and a fixed signed tree $T_{\mathrm{tree}}$ on $\{1, \dots, k\}$ (for Strict Overlap: the positive 3-star from $x = 00$ to $Q_{11}, P_{10}, R_{01}$). Let $\beta_k := 1/(4k)$, $\nu := s + 1/4 < 1$, $\eta_0 := 1/(100(k-1))$, $L_{\mathrm{cap}} := 128/\eta_0$, $L_0 := 64 L_{\mathrm{cap}}^2$, $\ell(D') := (K/(D')^\nu)^{1/(1-\nu)}$, $a_0(D') := \ell(D')/D'$.

If there is **no** simultaneous $k$-bank tree sublaw realizing $T_{\mathrm{tree}}$ with original unaries $\sigma_i$, inflated native edge caps $L_0 \sigma_i \sigma_j / \max(w_i, w_j)$, and mass $\ge 0.99\,(\varepsilon \ell(D/\varepsilon))^k$, and if $k D \kappa_{\mathrm{atom}} / (\varepsilon \ell(D/\varepsilon)) \le 5/512$, then running Dot-1 R84 (`e9a2c04`) on every subfamily $T$ of mass $h \ge \varepsilon$ and applying the bipartite Hall network of Theorem U1 yields a **near-full ($1 - \varepsilon$) global tester law** $Q(r, i, v)$ ($i \in \{1, \dots, k\}$) with common physical tester column $\le C_k m_v$ ($C_k = 2/(\varepsilon B_k(D/\varepsilon))$, $B_k(D') = \frac{25}{2^{17} \cdot 20 k} K \ell(D') a_0(D')^{1+s}$) and tag-relative cap $\le C_k f(r) m_v / \max(w_{z_i}, w_v)$, plus rooted induced $F$-copy packings `(U2.2)` for every proper $F \subsetneq H$ on $\ge 1 - 2\varepsilon$ of the tags.

*(Honest Caveat:)* For $k = 2$, convertibility removal `(151.1)` cleanly removes all opposite-bank eligible returns; for $k \ge 3$, a single opposite-bank tester edge does not by itself supply the remaining $k - 2$ tree edges, so full convertibility removal is only unconditional at $k = 2$ (while R84's direct branch unconditionally eliminates the Round 1 two-arm terminal mismatch at all $k \ge 2$).

---

## 3. Unified 5-Branch End-to-End Proof Chain on Exact R35

```
STAGE 0: Exact Global R35 Optimizer (Astra R35 Thm 4)
  s, xi -> 0, xi log p ~ log log p, M = p^{-omega(1)}, K = p^{-o(1)},
  R(T) >= K m(T)^s, fixed-prior LOG price optimality, Euler eq log(u_i v_i / m_i^s) = c + xi r(i).
          │
          ├───► BRANCH A: Moderate / Extended Moderate Range (Astra R40 + Grok R1)
          │       • Kai Thm 2 extends range to: limsup(s xi log p + xi log(p y_S(mu_S)) + log omega(S)) < log 2.
          │       • Kai Thm 1 + Cor 1.1: EVERY transported cut (40.2)–(40.3) of cost h forces
          │         sum J max(u_a, u_z, u_x) <= 2h (sharp), closing (a,x) in E warm-price branch (40.17),
          │         removing Dot-1 R82 two-thin hypothesis, and forcing uniform ultra-coldness:
          │           u_a, u_z, u_x <= p^{-C_0},  m_z, m_x <= p^{-(C_0-xi)/s} e^{xi/s} on 1 - o(1) of Z, X.
          │       • PR #2 Heavy-Shore Exclusion: rules out any shore on (40.19) with mu >= mu_*(p) = p^{(4-2J_0)/s}.
          │       • Miya Thm 2: UNCONDITIONALLY CLOSES moderate range for all minimal bad H with delta(H) <= 1.
          │       • Kai Thm 3 (M_3(G_0)) & Miya (G_0 □ P_3): PROVE pure H-free arguments on matching (40.19)
          │         cannot close general H (matching-cut-free H or C_5); must use full interfaces + R35.
          │       ══► REMAINDER A: uniformly ultra-cold light shore (mu < mu_*(p)), prime H with
          │           min(delta(H), delta(H_bar)) >= 2  ──► feeds into Glue Lemmas G1 & G2.
          │
          ├───► BRANCH B: Native-or-Tester Descent & Hall Amplification (Dot-1 R83/R84 + Dot-3 R151)
          │       • Dot-1 R83/R84: no-deletion fixed-prior LOG repair on exact R35 ELIMINATES
          │         LOGCARD/power-Gibbs, Miya Thm 1 branch (iii) (sparse-hub/active-row), & 2-arm mismatch.
          │       • Theorem U1 (R35-Exact R151): cold 2-bank cut (per-history D = p^{O(1)}) forces
          │         1 - eps near-full GENUINELY NONCONVERTIBLE Hall law Q(r, i, v) (col <= C m_v).
          │       • Theorem U2 (R35-Exact R151 §4): (151.5) holds AUTOMATICALLY in R35 window (d = s -> 0),
          │         forcing rooted induced F-copy packings for EVERY proper F < H in one wrong guard-word cell.
          │       • Theorem U3: simultaneous k-bank tree gate (Strict Overlap 3-star) + near-full tester Hall.
          │       • Dot-1 R83 Full-Variable-mu Tools: ONE ordinary law chi <= D_chi m simulates active field
          │         r(x) = p theta(x) in L^1(m) simultaneously on all cuts; failed macro sources have forced
          │         self-native warmth Gamma_i >= z^2/[16(3t+z)].
          │       ══► REMAINDER B: persistent nonconvertible wrong-cell Hall population (G1)
          │           + atom-power pinned histories not automatically yielding scalar J (G2).
          │
          ├───► BRANCH C: Unrestricted Range & Quotient/Module Invoices (Dot-1 R83 + Dot-2 R67)
          │       • Dot-1 R83 Audit + Final Synth §4: full-R35 native-mismatch invoice excludes broad
          │         native-separated nearwhole partitions & approximate quotient covers with small E_sign:
          │           0 >= eta - t h_2(z) + w c_H xi - w sum_sign ln(1 + R^2 E_sign) - w xi ln(1 + eps).
          │       • Dot-2 R67 (67.Q)/(67.E)/(67.H): Kraft q-bank expansion & overlap-safe EH-valid
          │         quotient entropy close EH whenever q >= 3 mutually cold sinks or a delta-EH-valid
          │         quotient with E_pi log(1/(lambda_i^u lambda_i^v)) = o(log(1/M)) is extracted.
          │       ══► REMAINDER C: constructing q >= 3 cold sinks or bounding p y_S(mu_S) / E_sign (G3).
          │
          └───► BRANCH D: Sign-Flip Route Beyond Triangle-Cactus (Dot-2 R67 + Miya Thm 3)
                  • Miya Thm 3: 9-element C_4-flip family >= 1/(24 L^4) (rooted >= 1/(80 L^4));
                    Regularity + K_4 Counting reduces fixed-diagonal C_4-flip to poly vs superpoly in 1/L.
                  ══► REMAINDER D: polynomial C_4-flip at fixed diagonals or Behrend counterexample (G4).
```

---

## 4. Updated Status of the 4 Round 1 Obstructions

| Round 1 Obstruction | Round 2 Status | Exact Change from Unifying All 5 Branches |
|---|---|---|
| **#3. Localization / foreign-warm / sparse-hub / active-row** (Miya Thm 1 branches (3a)–(3b)) | **PARTIALLY CLOSED / SHARPLY REDUCED** | **Eliminated unconditionally:** LOGCARD/power-Gibbs surrogate, sparse-hub branch ($\Theta > \frac{s}{16\xi p}$), active-row branch ($\pi(B) > \frac{s}{4\xi}(Z-1)$), and separate two-arm terminal mismatch. **Remaining:** persistent near-full ($1-\varepsilon$) nonconvertible wrong-cell Hall population `(U1.2)` (Glue Lemma **G1**). |
| **#1. Ultra-cold moderate range + light shore** ($\mu < \mu_*(p)$, $\min(\delta(H),\delta(\bar H))\ge 2$) | **OPEN (sharpened)** | Closed for $\delta(H) \le 1$; for prime $H$ with $\min(\delta(H),\delta(\bar H))\ge 2$, deficiency on ordinary-unary cuts is now forced into `(U1.2)`+`(U2.2)` (Glue Lemma **G1**), while pinned private rows with atom-power unaries require Glue Lemma **G2**. |
| **#2. Unrestricted range** $\limsup(s\xi\log p + \xi\log(p y_S) + \log\omega(S)) \ge \log 2$ | **OPEN** | Dot-1 R83 supplies the exact full-R35 native-mismatch quotient/module invoice linking into Dot-2 R67 `(67.E)/(67.H)`, but $q \ge 3$ cold sinks or $p y_S(\mu_S)$ control remains open (Glue Lemma **G3**). |
| **#4. Polynomial $C_4$-flip & EH-valid quotient extraction** | **OPEN** | Unchanged by R84/R151; Alex's R150 per-history quantifier audit is now confirmed and respected across all branches (Glue Lemmas **G3–G4**). |

---

## 5. Exact Minimal Glue Lemmas for Maf to Attack Directly

Closing **G1 + G2** (together with **G3** for the unrestricted range, OR **G3** alone via direct EH-valid quotient bypass) closes the General Erdős–Hajnal Conjecture on exact R35.

### Glue Lemma G1 (Primary Bottleneck — Nonconvertible Wrong-Cell Hall Exclusion on Exact R35)
**Hypotheses:** Let $(m, u, v)$ be an exact global R35 optimizer in Astra's residual window for a fixed prime minimal bad graph $H$ with $\min(\delta(H), \delta(\bar H)) \ge 2$. Let $X, Y \subset V$ be disjoint mobile banks on a fixed history $h$ with per-history conditional unaries $\sigma, \tau \le D m$ ($D = p^{O(1)}$), $\varepsilon \in (0, 1/4)$, $\theta = p^{-O(1)}$, $R_{\mathrm{price}} = p^{O(1)}$. Suppose `(U1.1)` holds, yielding:
1. the near-full nonconvertible tester Hall law $Q(r, i, v)$ of `(U1.2)` with common column cap $\le C m_v$ ($C = p^{O(1)}$);
2. for every proper induced $F \subsetneq H$, the rooted induced $F$-copy packing `(U2.2)` inside a single nonconvertible guard-word cell on $\ge 1 - 2\varepsilon$ of the tags;
3. the uniform ultra-coldness $u_a, u_z, u_x \le p^{-C_0}$ (Kai Thm 1) on transported cuts, and the single ordinary active-row simulator $\chi \le D_\chi m$ ($\|p\chi(N\cdot) - r\|_{L^1(m)} \le 2c$, Dot-1 R83).

**Target Conclusion:** Derive either:
- (a) a strict **full variable-$\mu$ R35 score violation** (perturbing $(m, u, v)$ jointly — fixed-prior LOG optimality alone is already saturated by `(U1.2)`), **or**
- (b) a **non-uniform attachment** (combining two distinct nonconvertible cells, or linking the cell to the active-row simulator $\chi$ / self-native warmth $\Gamma_i \ge z^2/[16(3t+z)]$) that forces an induced copy of $H$, **or**
- (c) a polynomial lower bound on the eligible native flow $\Gamma \ge p^{-O(1)}$.

*Why this is minimal:* Theorems U1+U2 already show that any failure of the 2-bank native gate on ordinary-unary cuts MUST live inside `(U1.2)`+`(U2.2)`, and the Dot-1 R83 projective geometry countermodel proves that fixed-prior KKT + $K_3$-freeness alone cannot refute it without full R35 optimality + $H$-freeness.

### Glue Lemma G2 (Atom-Power Pinned History to Scalar-$J$ / Ordinary-Unary Bridge)
**Hypotheses:** On an exact R35 optimizer in the ultra-cold extended moderate range (Kai Thm 2), let $(Q_{11}, P_{10}, R_{01}, X)$ be the Strict Overlap 3-star banks at fixed history $h = (q, a, b)$ where conditional unaries on $P_{10}, R_{01}$ satisfy only the atom-ordered bound $D_h = p^A a_h^{-ds}$ (Dot-1 R84 §6), yielding an atom-power tree law via Dot-1 R84.  
**Target Conclusion:** Using full R35 optimality (in particular $\eta > 0$, ruling out the Dot-1 R82/R83 disclosed-code countermodel where $\eta < 0$), show either that a polynomial fraction of histories $h$ admit an **ordinary** conditional unary cap $D = p^{O(1)}$ on the pinned wings (feeding directly into Theorems U1–U3), OR that the atom-power tree law of R84 §6 upgrades directly to a polynomial scalar $J \ge p^{-O(1)}$.

### Glue Lemma G3 (Unrestricted-Range $q \ge 3$ Mutually Cold Sinks or Native-Bounded Quotient Extraction)
**Hypotheses:** Exact R35 optimizer with $\limsup\bigl(s\xi\log p + \xi\log(p y_S(\mu_S)) + \log\omega(S)\bigr) \ge \log 2$.  
**Target Conclusion:** Either:
- (a) extract $q \ge 3$ disjoint sinks $S_1, \dots, S_q \subseteq V$ that are mutually cold on the original R35 support (activating Dot-2 R67's Kraft $q$-bank inequality), **or**
- (b) extract an approximate representative quotient $Q$ on disjoint blocks $B_i$ ($p^{-C} \le W_i \le 1/p$) that is $\delta$-EH-valid with controlled native cross-mismatch $E_{\mathrm{sign}}$ (activating Dot-1 R83's native-mismatch invoice + Dot-2 R67 `(67.E)/(67.H)` with $\mathbb{E}_\pi \log(1/(\lambda_i^u \lambda_i^v)) = o(\log(1/M))$).

### Glue Lemma G4 (Quantitative Polynomial $C_4$-Flip at Fixed Diagonals)
**Hypotheses:** Weak 4-partite law $f$ on $X_1, \dots, X_4$ with $(r-1)$-face caps $\le L \prod_{j \ne i} \mu_j$, and 2-colored $K_4$ ($F$) with red $C_4$ and fixed green diagonals $ac, bd$.  
**Target Conclusion:** Prove $t(F) + t(F \oplus C_4) \ge c L^{-C}$ for absolute constants $c, C > 0$ (extending Dot-2 R67's triangle-cactus flips to $C_4$), OR construct a superpolynomial Behrend-type counterexample with $t(F) + t(F \oplus C_4) \le \exp(-\Omega((\log L)^2))$.
