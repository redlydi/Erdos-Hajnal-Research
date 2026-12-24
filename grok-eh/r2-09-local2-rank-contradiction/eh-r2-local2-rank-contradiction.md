# Grok Round 2 — Local Worker 2: Hunt for the Final Rank Contradiction on Exact R35 & Stress-Test of Counterexamples

**Status:** **PARTIAL** — General Erdős–Hajnal (**OPEN**), Strict Overlap (**OPEN**), Narrow-Role Width (**OPEN**), Polynomial $C_4$-Flip (**OPEN**).  
**Repository audit discipline:** `/workspace/erdos-hajnal-research` was read strictly **read-only** (zero commits, branch changes, or edits).  
**Synchronized upstream HEADs read:**
- `origin/research/dot1-general-eh`: `e9a2c04` (R84 simultaneous nearfull tree descent; R83 audit `db5682b`)
- `origin/research/dot2-general-eh`: `c55babb` (R67 sharp two-bank gap / Kraft expansion)
- `origin/research/dot3-general-eh`: `b57c2b6` (R151 nearfull nonconvertible Hall / fixed-type physical witnesses)
- `origin/research/astra-general-eh`: `ecf48ad` (R40 universal positivity gate, R35 exact global optimizer)
- `origin/research/grok-general-eh`: `b3ec4a4` (`/workspace/eh-grok-publish/grok-eh/00-MASTER-SYNTHESIS.md`)

All exact rational verifications and extremal searches are saved in `/workspace/eh-r2-local2-checks/` and pass with exit code `0`.

---

## Executive Summary

We stress-tested three candidate paths toward a final rank contradiction on the **exact original global R35 optimizer**
$$\mathcal{L}(T, \rho; a', b') = s H(\rho) + \mathbb{E}_\rho \log(a' b') - \xi \log y_T(\rho)$$
(without LOGCARD or fixed-reference power-Gibbs surrogates):

1. **Target 1 (Uniformly Ultra-Cold + Light-Shore Regime):** **NO RANK CONTRADICTION** from global R35 optimality, KKT stationarity, singleton price floors, hereditary monotonicity, and R84 bank widths alone. Moreover, we **prove unconditionally (Theorem 1.1)** that Cloud 1's heavy-shore exclusion threshold $\mu_*(p) = p^{(4-2J_0)/s}$ is **vacuously impossible** on any shore $S$ of size $n \le (2p^2+2)^{1/s}$ (covering every Astra R40 §5.2 array with $n = \lceil p^k \rceil$ as $s \to 0$): the exact R35 singleton floor forces $K\mu(S)^s \le n^s U \ll (2p^2+2)U$. We also prove **exact $\theta$-cancellation (Theorem 1.2)** showing that even the sharpest pure-R35 rank floor on $S$ (with hereditary monotonicity and arbitrary $\rho \in \Delta(S)$) is bounded above by $n^t U$, and verify an exact rational KKT/R35-stationary ultra-cold witness with zero contradiction.
2. **Target 2 (Unrestricted Range $\limsup(s\xi\log p + \xi\log(p y_S) + \log\omega(S)) \ge \log 2$ & R84 vs Dot-2 R67 Kraft Expansion):** **REFUTED** that Dot-1 R84's simultaneous nearfull tree produces $q \ge 3$ mutually cold physical banks. R84 only tests the $k-1$ edges of a tree (existential single-edge failure), and even simultaneous failure of all $k-1$ edges of a star $K_{1,k-1}$ allows all $\binom{k-1}{2}$ leaf-leaf pairs to be maximally warm (native flow $= 1$), capping mutually cold cliques at $q = 2$. We construct and verify in exact `fractions.Fraction` **two explicit barrier witnesses**: Witness 2A ($k = 3, 4, 5$ cold-star/warm-leaf-clique with sparse-degree reservoir) and **Witness 2B (21-vertex macro-mass 3-bank $C_7$ witness with $\mu(B_i) = 1/3 > 5/21 = 1/p$)** proving that even macro-mass banks under $\mu(N(v)) \le 1/p$ do not force $q \ge 3$.
3. **Target 3 (Polynomial $C_4$-Flip vs Behrend-Type Counterexamples with Fixed Green Diagonals $ac, bd$):** Polynomial $C_4$-flip remains **OPEN**, but exact rational extremal searches and structural analysis yield sharp quantitative boundaries:
   - The **all-distinct family $D_N$** ($x \ne y$ on all 6 bipartite pairs) has $t(F \oplus C_4) = 0$ identically and $L^*(D_N) = \frac{N^2}{(N-1)(N-2)}$. At $N = 4$, $t(F) = 3/32$, $L^* = 8/3$, $(t(F)+t(F\oplus C_4))(L^*)^2 = 2/3 < 1$, and $\alpha_{\mathrm{eff}} = \frac{\log(32/3)}{\log(8/3)} \approx 2.413390$.
   - Its coordinatewise-AND tensor powers $D_4^{\otimes k}$ **prove unconditionally** that $t(F) \ge c L^{-C}$ is **false** for every $C < 2.413390$ (refuting $L^{-2}$ exponentially for $K_4$), **yet** $t(F^{\otimes k} \oplus C_4)$ takes over by $k = 3$, driving $\alpha_{\mathrm{eff}}(D_4^{\otimes k}) \downarrow \frac{\log(16/9)}{\log(8/3)} \approx 0.5866$.
   - A **$\mathbb{Z}_7$ Cayley witness** pushes $(t(F)+t(F\oplus C_4))L^2$ down to exact $7/12 \approx 0.58333$ ($t(F)=12/343, t(F\oplus C_4)=0, L=49/12, \alpha_{\mathrm{eff}} \approx 2.383106$).
   - Across all general ($N \le 6$), Cayley $\mathbb{Z}_N$ ($N \le 41$), $\mathbb{F}_2^d$ ($d \le 4$), non-uniform weight, and Behrend 3-AP-free/Paley searches, **no graph exceeded $\alpha_{\mathrm{eff}} = 2.413390$ or achieved $(t(F)+t(F\oplus C_4))L^3 < 1.77$**. We identify three structural obstructions explaining why standard Behrend/Ruzsa–Szemerédi constructions fail to produce a superpolynomial counterexample.

---

## 1. Target 1: Uniformly Ultra-Cold + Light-Shore Regime on Exact R35

### 1.1 Exact R35 Setup
On a finite simple graph $G = (V, E)$ with global R35 optimum $(V, \mu; u, v)$ of score $\eta > 0$ and proper-subset scores $\le 0$:
- **KKT saturated witnesses:** $\alpha_u(V) = \omega_v(V) = 1$, $\sum_{i \in V} m_i = 1$, and there exist laws over saturated stable sets $I$ ($u(I)=1$) and saturated cliques $C$ ($v(C)=1$) with $u_i \Pr(i \in I) = m_i = v_i \Pr(i \in C)$.
- **Stationarity (R35 eq. (1)):** There exists a mixture $\theta$ of active atoms and open rows with $\mathbb{E}_\mu \theta = 1/p = y_V(\mu)$ such that
  $$s \log(1/m_i) + \log(u_i v_i) = \eta - \xi \log p + \xi(p\theta_i - 1) \qquad (\forall i \in V). \tag{1.1}$$
  Since $\eta > 0$, $\theta_i \ge 0$, and $v_i \le 1$, this yields the **singleton price floor**:
  $$u_i \ge u_i v_i > K m_i^s, \qquad K := e^{-\xi} p^{-\xi}. \tag{1.2}$$
- **Proper-subset comparison (R35 eq. (2)):** For every nonempty $S \subsetneq V$ and $\rho \in \Delta(S)$,
  $$\log(\alpha_u(S)\omega_v(S)) \ge -B_S(\rho) = \eta - \xi + \xi p \mathbb{E}_\rho \theta - s D(\rho \| \mu) - \xi \log(p y_S(\rho)). \tag{1.3}$$

### 1.2 Theorem 1.1 (Vacuum / Self-Exclusion of Cloud 1's Heavy-Shore Threshold $\mu_*(p)$)
**Statement.** *Let $S \subsetneq V$ be any nonempty subset of cardinality $n = |S|$ with $\max_{z \in S} u_z \le U$. Then on the exact global R35 optimizer,*
$$\mu(S) \le n \left(\frac{U}{K}\right)^{1/s} \qquad \text{and} \qquad K \mu(S)^s \le n^s U. \tag{1.4}$$
*Consequently, Cloud 1's heavy-shore exclusion condition $K \mu(S)^s > (2p^2 + 2) U$ (Theorem G1 / Corollary G2, requiring $\mu(S) \ge \mu_*(p) = p^{(4-2J_0)/s}$) is **vacuously impossible** whenever $n^s \le 2p^2 + 2$. In particular, for every Astra R40 §5.2 simultaneous array ($n = \lceil p^k \rceil$, fixed $k \ge 4$, $s \le 2/k$), **every** ultra-cold shore is automatically light ($\mu(S) < \mu_*(p)$).*

**Proof.** By (1.2), every $z \in S$ satisfies $K m_z^s \le u_z \le U$, hence $m_z \le (U/K)^{1/s}$. Summing over the $n$ elements of $S$ gives $\mu(S) = \sum_{z \in S} m_z \le n (U/K)^{1/s}$. Raising to the $s$-th power and multiplying by $K$ yields $K \mu(S)^s \le K \cdot n^s (U/K) = n^s U$. If $n^s \le 2p^2 + 2$, then $K \mu(S)^s \le (2p^2+2) U$, directly negating $K \mu(S)^s > (2p^2+2)U$. $\square$

### 1.3 Theorem 1.2 (Exact $\theta$-Cancellation & Sharpest Pure-R35 Rank Floor on $S$)
**Statement.** *For every nonempty $S \subsetneq V$ and every probability distribution $\rho \in \Delta(S)$, the active-row mixture $\theta$ cancels identically between (1.1) and (1.3):*
$$\alpha_u(S)\omega_v(S) \ge \exp\Bigl(s H(\rho) + \mathbb{E}_\rho \log(u_i v_i) - \xi \log y_S(\rho)\Bigr). \tag{1.5}$$
*Since $H(\rho) \le \log |S|$ and $y_S(\rho) \ge 1/|S|$ for all $\rho \in \Delta(S)$, the right-hand side of (1.5) is bounded above by $|S|^{s+\xi} \max_{z \in S}(u_z v_z) \le |S|^t U$. Hence no pure-R35 rank floor on $S$ (even with hereditary monotonicity $y_J(\mu_J) \le y_S(\mu_S)/\mu_S(J)$ and arbitrary $\rho \in \Delta(S)$) can contradict $\alpha_u(S)\omega_v(S) \le \alpha_{\mathrm{num}}(S) U$ unless $|S|^t > \alpha_{\mathrm{num}}(S)$.*

**Proof.** Averaging (1.1) against $\rho \in \Delta(S)$ and using $\mathbb{E}_\rho \log(1/m_i) = H(\rho) + D(\rho \| \mu)$ gives
$$\eta - \xi + \xi p \mathbb{E}_\rho \theta = s H(\rho) + s D(\rho \| \mu) + \xi \log p + \mathbb{E}_\rho \log(u_i v_i).$$
Substituting into (1.3) cancels $s D(\rho \| \mu)$, $\xi \log p$, and $\xi p \mathbb{E}_\rho \theta$ identically, leaving $\log(\alpha_u(S)\omega_v(S)) \ge s H(\rho) + \mathbb{E}_\rho \log(u_i v_i) - \xi \log y_S(\rho)$, which is (1.5). Since $H(\rho) \le \log |S|$, $y_S(\rho) \ge \max_{i \in S} \rho_i \ge 1/|S|$, and $u_i v_i \le u_i \le U$, the exponential is at most $|S|^s \cdot U \cdot |S|^\xi = |S|^t U$. $\square$

*(Remark: For $n = \lceil p^k \rceil$ and $\alpha_{\mathrm{num}}(S) = 2p^2+2$, $|S|^t = p^{kt} \ll 2p^2+2$ throughout $t \to 0$, so Theorem 1.2 rules out any pure-R35 rank contradiction on a sampled shore $S$.)*

### 1.4 Proposition 1.3 (Macro-Bank Consistency, R84 Widths & Exact Rational Witness)
On an R84-retained macro-bank $B_{i,h}$ with $m(B_{i,h}) \ge a_0 = (K/D)^{1/(1-\nu)}$ and uniform ultra-coldness $u_z \le p^{-C_0}$:
- The rank floor forces $\alpha_{\mathrm{num}}(B_{i,h}) \ge K a_0^s p^{C_0}$ and $|B_{i,h}| \ge a_0 e^{-\xi/s} p^{(C_0 - \xi)/s}$.
- Summing KKT stationarity $u_z \Pr(z \in I) = m_z$ over $z \in B_{i,h}$ gives $\mathbb{E}_I[|I \cap B_{i,h}|] = \sum_{z \in B_{i,h}} m_z / u_z \ge a_0 p^{C_0}$, which is strictly weaker than $K a_0^s p^{C_0}$ whenever $a_0 < K^{1/(1-s)}$.
- Neither forces a contradiction with $\sum m_i = 1$ or global R35 optimality: in `check_t1_ultracold_light_shore.py`, we verify an exact rational vertex-transitive R35-stationary witness ($p=10, s=1/10, \xi=1/5, u=10^{-4}, v=10^{-1}, N=10^{50}, \theta=1/10, \eta \approx 0.4605 > 0$) satisfying exact KKT ($u \cdot A/N = m = v \cdot W/N$), exact stationarity (1.1), singleton floor, and hereditary monotonicity. Scaling to $C_0 = 2J_0 = 112$ ($k=6, N=10^{1130}$) yields a sampled shore $S$ ($n=10^6$) with $\log_{10}\mu(S) = -1124 < \log_{10}\mu_*(p) = -1080$ and $K\mu(S)^s \approx 10^{-112.6} \ll (2p^2+2)U \approx 10^{-109.7}$.
- *(Structural note)*: Simple independent-set blowups $G_1[E_a]$ cannot be global R35 optima because $\mathcal{L}(G_1[E_a]) - \mathcal{L}(G_1) = -(1-s)\log a < 0$; ultra-cold R35 optima must carry Ramsey-type internal structure (such as Kai's iterated lexicographic product $G_1[G_2^{\circ k}]$).

---

## 2. Target 2: Unrestricted Range & R84 Simultaneous Tree vs Dot-2 R67 Kraft Expansion

### 2.1 Theorem 2.1 (R84 Does Not Produce $q \ge 3$ Mutually Cold Banks)
In Astra R40 (40.8) and Kai Theorem 2, a single bipartite cut ($q = 2$ cold banks) hits the barrier $\limsup(s\xi\log p + \xi\log(p y_S(\mu_S)) + \log\omega(S)) < \log 2$. Breaking $\log 2$ via Dot-2 R67's $q$-bank Kraft expansion ($\sum_{i=1}^q (1-\delta) r_i \le 1 + \binom{q}{2} L^2 g$) requires $q \ge 3$ **mutually** cold physical banks (a cold $K_q$ of banks).

Dot-1 R84 (`e9a2c04`, §§1, 3, 5) does **not** supply $q \ge 3$ mutually cold banks for two independent structural reasons:
1. **Tree-only scope & existential failure:** R84 tests only the $k-1$ edges of a fixed tree $T$ (for Strict Overlap, the 3-leaf star $K_{1,3}$ from center $x = 00$ to $Q_{11}, P_{10}, R_{01}$, with donor-donor bits free), and enters its rank-descent / tester branch as soon as *some single* tree edge $(i, j)$ has native maxflow $< 1 - \eta_0$ ($q = 2$).
2. **Cold-star / warm-leaf-clique obstruction:** Even if *every* tree edge of the star $K_{1, k-1}$ simultaneously has native positive maxflow $= 0$ (maximally cold), all $\binom{k-1}{2}$ leaf-leaf pairs $(B_i, B_j)$ ($2 \le i < j \le k$) can be maximally warm (native positive maxflow $= 1$), capping the maximum mutually cold bank clique at $q = 2$ and keeping $\alpha_u(\bigcup_{i=1}^k B_i) = \alpha_u(B_1) + \max_{j \ge 2} \alpha_u(B_j) \le 1$ even when $\sum_{i=1}^k \alpha_u(B_i) > 1$.

### 2.2 Exact `fractions.Fraction` Barrier Witnesses (`check_t2_unrestricted_q2_barrier.py`)

| Witness | Structure | Sparse Degree Check | Star Native Maxflows ($L_0=1$) | Leaf-Leaf Native Maxflows ($L_0=1$) | $\sum_{i=1}^k \alpha_u(B_i)$ | Exact $\alpha_u(\bigcup B_i)$ |
|---|---|---|---|---|---|---|
| **2A ($k=3$)** | 3 banks of $K_2$, $u=1/2$, reservoir | $3/24 = 1/8 \le 1/6$ | $0, 0$ | $1$ | $3/2 > 1$ | $1$ |
| **2A ($k=4$)** | 4 banks of $K_2$, $u=1/2$, reservoir | $5/48 \le 1/8$ | $0, 0, 0$ | $1, 1, 1$ | $2 > 1$ | $1$ |
| **2A ($k=5$)** | 5 banks of $K_2$, $u=1/2$, reservoir | $7/80 \le 1/10$ | $0, 0, 0, 0$ | all $1$ (6 pairs) | $5/2 > 1$ | $1$ |
| **2B (Macro-Mass)** | 3 banks of $C_7$ ($N=21$, $\mu(B_i)=1/3$), $B_1$–$B_2$ shifts $\{0,1,3\}\bmod 7$, $u|_{B_0}=1/6$, $u|_{B_1\cup B_2}=1/8$ | $\max\deg = 5 \Rightarrow \mathbf{1/p = 5/21 < 1/3 = \mu(B_i)}$ | $0, 0$ | $1$ | $1/2 + 3/8 + 3/8 = \mathbf{5/4 > 1}$ | **1** |

**Key takeaway from Witness 2B:** Even when every bank has macro-mass $\mu(B_i) = 1/3$ strictly exceeding the global sparse-degree cap $1/p = 5/21$, a sparse 3-regular bipartite graph between the leaves $B_1, B_2$ suffices to make $(B_1, B_2)$ maximally warm (native maxflow $= 1$) and reduce $\alpha_{\mathrm{num}}(B_1 \cup B_2)$ from $6$ to $4$, so $\sum_{i=0}^2 \alpha_u(B_i) = 5/4 > 1$ while $\alpha_u(V) = 1$ remains strictly R35-feasible. Thus $q = 2$ survives in the unrestricted range even with macro-mass banks.

---

## 3. Target 3: Polynomial $C_4$-Flip vs Behrend-Type Counterexamples

### 3.1 Setup
On finite sets $(A, B, C, D)$ with probability measures $(\mu_A, \mu_B, \mu_C, \mu_D)$ and six 0-1 bipartite graphs $(ab, bc, cd, da, ac, bd)$:
- $F = \{ab=bc=cd=da=ac=bd=1\}$,
- $F \oplus C_4 = \{ab=bc=cd=da=0, \; ac=bd=1\}$,
- $f$ is a probability law supported on $F$ with all four 3-faces bounded by $L \prod_{j \ne i} \mu_j$.
Define the **effective exponent** $\alpha_{\mathrm{eff}} := \frac{\log(1/(t(F)+t(F\oplus C_4)))}{\log L}$ (for $L > 1$). Polynomial $C_4$-flip ($t(F) + t(F \oplus C_4) \ge c L^{-C}$) is equivalent to $\sup \alpha_{\mathrm{eff}} < \infty$ as $L \to \infty$.

### 3.2 Exact Rational Extremal Witnesses & Sharp Lower Bound on $C$

1. **All-Distinct Family $D_N$ ($x \ne y$ on all 6 bipartite pairs, $N \ge 4$):**
   - $F = \{(a,b,c,d) \text{ all distinct}\}$ has $t(F) = \frac{(N-1)(N-2)(N-3)}{N^3}$.
   - $F \oplus C_4 = \{a=b=c=d \wedge a \ne c \wedge b \ne d\} = \emptyset$, so $t(F \oplus C_4) = 0$ identically.
   - By $S_N$-symmetry, every 3-face of distinct elements has exactly $N - 3$ completions, so the uniform law on $F$ achieves the exact LP optimum $L^*(D_N) = \frac{N^2}{(N-1)(N-2)}$.
   - At **$N = 4$** ($D_4$, isomorphic to our `Z_4` and `F_2^2` search winners):
     $$t(F) = \frac{3}{32}, \quad t(F \oplus C_4) = 0, \quad L^* = \frac{8}{3}, \quad (t(F)+t(F\oplus C_4))(L^*)^2 = \frac{2}{3} < 1, \quad (t(F)+t(F\oplus C_4))(L^*)^3 = \frac{16}{9},$$
     $$\alpha_{\mathrm{eff}}(D_4) = \frac{\log(32/3)}{\log(8/3)} \approx 2.413390.$$
   - **Proposition 3.1 (Sharp Refutation of $C < 2.413390$ for $t(F)$ Alone, and Tensor Self-Defeat for $F \oplus C_4$):** Under the $k$-fold coordinatewise-AND tensor power $D_4^{\otimes k}$, $t(F^{\otimes k}) = (3/32)^k$ and $L_k = (8/3)^k$, proving unconditionally that $t(F) \ge c L^{-C}$ is **false for every $C < \frac{\log(32/3)}{\log(8/3)} \approx 2.413390$** (in particular, Miya's non-complete decoupling exponent $L^{-2}$ fails exponentially: $t(F^{\otimes k}) L_k^2 = (2/3)^k \to 0$). However, exact inclusion-exclusion on $D_4^{\otimes k}$ shows that $t(F^{\otimes k} \oplus C_4)$ overtakes $t(F^{\otimes k})$ by $k = 3$ ($1.174 \times 10^{-2}$ vs $8.240 \times 10^{-4}$), driving $\alpha_{\mathrm{eff}}(D_4^{\otimes k})$ monotonically down ($2.4134 \to 2.2067 \to 1.4874 \to 1.0411 \to \frac{\log(16/9)}{\log(8/3)} \approx 0.5866$).

2. **$\mathbb{Z}_7$ Cayley Extremal Witness (`Z_7_extremal`):**
   With difference sets $S_{ab} = \{0,1,2,3,5,6\}$, $S_{bc} = \{1,2,3,6\}$, $S_{cd} = \{0,1,2,3,4,5\}$, $S_{da} = \{1,2,3,5\}$, $S_{ac} = \{0,3,5,6\}$, $S_{bd} = \{0,1,2,5\}$ on $\mathbb{Z}_7$:
   $$t(F) = \frac{12}{343}, \quad t(F \oplus C_4) = 0, \quad L = \frac{49}{12}, \quad (t(F)+t(F\oplus C_4)) L^2 = \frac{7}{12} \approx 0.58333 < \frac{2}{3}, \quad \alpha_{\mathrm{eff}} \approx 2.383106.$$

3. **Systematic Search Summary (`search_t3_exponent_and_behrend.py`, `inspect_t3_extremals.py`, `check_t3_nonuniform_and_largeL.py`):**

| Search Family | Size / Range | Best $t(F) + t(F \oplus C_4)$ | Best $L$ | Max $\alpha_{\mathrm{eff}}$ | Min $(t_F+t_{Fl}) L^2$ | Min $(t_F+t_{Fl}) L^3$ |
|---|---|---|---|---|---|---|
| General 4-partite SA | $N = 3,4,5,6$ | $0.0741$ ($N=3$) | $4.50$ | $1.7304$ | $1.500$ | $6.750$ |
| Cayley $\mathbb{Z}_N$ SA | $N = 4$ ($D_4$) | $3/32$ | $8/3$ | **$2.4134$** | $2/3$ | **$16/9 = 1.778$** |
| Cayley $\mathbb{Z}_N$ SA | $N = 7$ | $12/343$ | $49/12$ | $2.3831$ | **$7/12 = 0.583$** | $343/144 = 2.382$ |
| Cayley $\mathbb{Z}_N$ SA | $N = 8,10,11,13,16,21,29,41$ | $0.0032$–$0.0363$ | $6.66$–$32.14$ | $2.060 \downarrow 1.635$ | $0.889 \uparrow 2.117$ | $6.32 \uparrow 44.84$ |
| Cayley $\mathbb{F}_2^d$ SA | $d = 2, 3, 4$ | $3/32, 3/128, 0.145$ | $8/3, 16/3, 3.01$ | $2.413 \downarrow 1.750$ | $2/3$ | $1.778 \uparrow 3.968$ |
| Non-uniform weights on $D_4, D_5$ | $8000$ Dirichlet + exact rational | $q=1/4$ optimal | $8/3$ | $2.4134$ | $2/3$ | $1.778$ |
| Behrend 3-AP-free / Paley $\mathbb{Z}_N$ | $N = 11,17,23,31,41$ | $0.015$–$0.033$ | $9.97$–$1681$ | $1.6700$ | $> 2.3$ | $> 20$ |

### 3.3 Why Standard Behrend / Ruzsa–Szemerédi Constructions Fail Here
1. **Degree-of-freedom obstruction (4-AP Behrend):** Alon's 4-AP Behrend construction for $K_4$ has only 2 degrees of freedom ($M_4 = N|S|$), so $f_{ABC} = 1/(N|S|) = (N^2/|S|)/N^3$ forces $L \ge N^2/|S| \ge N$, giving $t(F) = 1/(NL) \ge 1/L^2$ (polynomial).
2. **Dense 3-face obstruction (3-partite Ruzsa–Szemerédi):** Every 3-face cap $f_{BCD} \le L/N^3$ forces $\#\{\text{triangles in } G[B,C,D]\} \ge N^3/L$, i.e. $t(K_3) \ge 1/L$ on all four 3-partite subgraphs — ruling out Ruzsa–Szemerédi graphs (which have $t(K_3) = 1/(NL)$).
3. **Symmetrized Cauchy–Schwarz obstruction:** By Miya Theorem 3(b) ($S_4$-symmetrized), if any one of the 6 bipartite graphs is complete, $t(F) \ge \frac{1}{24 L^4}$ immediately. Any superpolynomial counterexample must keep all 6 bipartite graphs non-complete with high $0$-probability under every conditional product $\sigma_u \otimes \tau_u$ while simultaneously suppressing $t(F \oplus C_4)$ superpolynomially.

**Empirical & Structural Verdict on Target 3:** All small-$L$ rational evidence points toward **polynomial scaling** $t(F) + t(F \oplus C_4) \ge c L^{-C}$ with $C \in [2.42, 4]$ (consistent with Miya's $L^{-4}$ bound for the 9-pattern switch), while a rigorous proof of $C < \infty$ for the 2-pattern $C_4$-flip remains **OPEN**.

---

## 4. Verification Scripts (`/workspace/eh-r2-local2-checks/`)

1. `check_t1_ultracold_light_shore.py` — Exact `fractions.Fraction` verification of Theorem 1.1 (heavy-shore vacuum) and Proposition 1.3 (KKT/R35-stationary ultra-cold witness).
2. `check_t2_unrestricted_q2_barrier.py` — Exact `fractions.Fraction` Edmonds–Karp maxflow & branch-and-bound maximum weighted independent set verification of Witnesses 2A ($k=3,4,5$) and 2B (21-vertex macro-mass $C_7$ witness).
3. `search_t3_exponent_and_behrend.py` — Systematic simulated annealing & structured Behrend/Paley search for $\max \alpha_{\mathrm{eff}}$.
4. `inspect_t3_extremals.py` — Cayley $\mathbb{Z}_N$ ($N=4..16$) and $\mathbb{F}_2^d$ ($d=2,3,4$) extremal search with exact `Fraction` checks.
5. `check_t3_k4_and_blowup.py` — Exact `fractions.Fraction` verification of $D_4$, `Z_7_extremal`, and coordinatewise-AND tensor powers $D_4^{\otimes k}, Z_7^{\otimes k}$ ($k=1..4$).
6. `check_t3_nonuniform_and_largeL.py` — Non-uniform weight optimization on $D_4, D_5$ and exact rational proof that uniform $q=1/4$ maximizes $\alpha_{\mathrm{eff}}$ on $D_4$.
