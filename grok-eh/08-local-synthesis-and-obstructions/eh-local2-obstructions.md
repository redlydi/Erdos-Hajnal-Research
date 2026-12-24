# Local Executor 2 Report: Finite Obstructions, $C_4/C_5$ Sign-Flipping, and Narrow-Role Bridges

All verification scripts live under /workspace/eh-local2-checks/ (probe_astra_r40.py, probe_dot2_r67_cycles.py, probe_c4_c5_deep.py, probe_c4_characterization.py, probe_narrow_role_and_bridges.py). Reference branches in /workspace/erdos-hajnal-research were inspected read-only via git show origin/....

---

## 1. Astra Round 40 Finite-Graph Obstructions & Separating Invariants

**Inspected:** origin/research/astra-general-eh:notes/astra-round40-independent-audit.md
**Script:** /workspace/eh-local2-checks/probe_astra_r40.py (exact fractions.Fraction + KKT verification at $(d, n) \in \{(4,8),(4,32),(5,64),(6,128)\}$).

### Verified exact identities
1. **Obstruction 1A (History Ceiling):** $n$ disjoint $K_{2,k}$ components ($k=8n$, shores $\{a_i,x_i\}$ and $Z_i$) plus a disjoint $n$-clique of mass $1/d$. Verified $\alpha_u(G) = \omega_v(G) = 1$, exact KKT saturation of both fixed-prior optima, native edge caps satisfied, triple ratio $8/c > 1$, and exact return ceiling $L = 1/n$.
2. **Obstruction 1B (Triple Ceiling):** $A \cup X$ independent ($n$ each), $Z = \{z_{ij}\}$ as $n$ disjoint row cliques with unique edges $z_{ij}a_i, z_{ij}x_j$, plus disjoint $n$-clique of mass $1/d$.
   - **Exact rational clique-optimum root:** The KKT equation $\frac{n^2 m_z}{r} - \frac{n^2 m_a}{1-nr} - \frac{n m_x}{1-r} = 0$ has the **exact rational root** $r = \frac{1}{2n}$ identically for all $d, n$, giving $v_z = \frac{1}{2n}$, $v_a = \frac{1}{2}$, $v_x = \frac{2n-1}{2n}$, and exact return ceiling $L = \frac{2}{c(n+1)}$.
3. **Exact Zero-Gap Entropy Property (New Observation):** In **both** 1A and 1B, **every single vertex** satisfies
   $$f_i = u_i v_i = m_i \quad \text{identically},$$
   so $\sum_i u_i v_i = 1$, $\sum_i (u_i v_i)^3 \le 1$, and the graph entropy score achieves the theoretical floor $\text{score}/H = -1.0000$ (vs. $\ge -(s+\xi)$ required by a positive-score hard optimizer). Both graphs partition into an independent set and disjoint cliques (split-cluster graphs, hence induced $K_{2,2,2}$-free).

### Can a NEW invariant/coupling (beyond unit edge receipts) separate 1A & 1B from a positive-score hard optimizer?
**Yes — and the two obstructions separate by completely different mechanisms:**
- **1A vs. positive-score hard optimizer:** Separated by **global product inheritance** $P(U) \ge K \mu(U)^s$ on the $n$ disconnected components $C_i$ (where $P(C_i) = \mu(C_i)^1 \ll K \mu(C_i)^s$) AND by the **2-step transition operator** $M_{A \to X} = P_{A \to Z} P_{Z \to X} = I_n$ ($\operatorname{rank} = n$, $H(X \mid A) = 0$, zero cross-component mixing, fiber multiplicity $8n$). No internal replacement inside $A_i, Z_i, X_i$ can salvage 1A under product inheritance.
- **1B vs. positive-score hard optimizer:** Here $M_{A \to X} = \frac{1}{n} \mathbf{1}\mathbf{1}^T$ ($\operatorname{rank} = 1$, $H(X \mid A) = \log n$, full mixing, fiber multiplicity $1$), so the $A$–$Z$–$X$ bipartite incidence alone has full product history $J_{AX} = \tau \otimes \nu$. **However**, under the hard optimizer's singleton price floor $f_x = u_x v_x \ge K m_x^s$ (together with $v_x \le \omega_v(G) = 1$, hence $u_x \ge f_x \ge K m_x^s$):
  - Any unit-mass native edge law on $A \times Z$ with uniform priors requires edge density
    $$\frac{|E(A,Z)|}{|A||Z|} \ge \min_{a,z}\max(u_a, u_z) \ge K \min(m_a, m_z)^s.$$
  - In 1B, $|E(A,Z)|/(|A||Z|) = 1/n \ll K (c/(4n^2))^s$, so **1B's sparse 1-to-1 donor incidence cannot even support a unit-mass native edge law once the positive-score singleton price floor $f_z \ge K m_z^s$ is enforced** (it violates the native edge cap by a factor $\Omega(K n^{1-2s})$).
- **Open barrier:** While $f_x \ge K m_x^s$ rules out 1A and 1B's exact constructions, it does **not** by itself rule out a *denser* positive-score hard-optimizer configuration where the lifted 3-bank triple cap fails after conditioning on a fixed history; as Astra R40 notes, fixed induced $K_{2,2,2}$-freeness alone removes neither obstruction.

---

## 2. Dot-2 Round 67 Cycle $\ge 4$ Sign-Flipping Characterization ($C_4$ and $C_5$)

**Inspected:** origin/research/dot2-general-eh:notes/dot2-round67-handoff.md, commit 7bebd975 (proofs/dot2-round67-rooted-triangle-and-cactus-flips.md), commit cd17739 (notes/dot2-round67-independent-audit.md).
**Scripts:** probe_dot2_r67_cycles.py, probe_c4_c5_deep.py, probe_c4_characterization.py.

### Verified theorems
1. **R67 $C_3$ bounds:** Verified on 443 random 3-bank graphs with arbitrary weak laws supported on red triangles: zero failures; observed minimum $(t+u) \cdot 24 L^4 = 581.344 \ge 1$ (unrooted) and $(t+u) \cdot 80 L^4 = 2020.396 \ge 1$ (rooted).
2. **R67 §4 $K_4$ affine-distance diagnostic:** Verified explicitly for $(d, M_0) \in \{(1,4), (2,2), (2,3)\}$: fixing all 6 squared distances forces $x_4 = (x_1+x_2+x_3)/3$, making $t(K_4) = \exp(-\Theta(d^2))$ while $L_3 = \exp(O(d))$, whereas the diagonal-preserving 4-cycle flip (diag_flip_C4: $AC, BD$ red, $C_4$ blue) remains dense ($\sim \exp(-O(d))$).

### Exact characterization of when $C_4$ and $C_5$ sign-flipping FAILS vs. SUCCEEDS
1. **Why $C_3$ works but direct Cauchy–Schwarz fails on $C_4, C_5$:**
   In $C_3$, conditioning on $a$ leaves a single pair $(b,c)$ with only 2 color states (red or blue), closing $\alpha\beta \le j + q_a + v$ with no mixed term. In $C_4$ ($A$-$B$-$C$-$D$-$A$), $t = \langle P_R, Q_R \rangle$ and $u = \langle P_B, Q_B \rangle$ where $P_R, P_B$ are red/blue 2-path densities through $B$ and $Q_R, Q_B$ through $D$. Each 2-path has **4 states** ($RR, BB, RB, BR$), and the mixed states $RB, BR$ can absorb 100% of off-diagonal mass so that $u = 0$ identically.
2. **Explicit failure of 2-triangle cancellation on $C_4$ (and 3-triangle on $C_5$) via warm intermediate patterns:**
   On the **half-graph $K_4^-$** ($A=B=C=D=\{0,\dots,m-1\}$, red edges $a\le b$, $b\le c$, $c\le d$, $d\le a$, and chord $a\le c$):
   - $F$ (all 5 red) forces $a=b=c=d$: $t(F) = 1/m^3$, with $L_2 = m$, $L_3 = m^2$ (hence $t = L_2^{-3} = L_3^{-3/2}$).
   - $F \oplus C_4$ ($AC$ red, cycle edges blue) requires $a \le c$ and $a > b > c > d > a$: **$u(F \oplus C_4) = 0$ identically**.
   - The intermediate triangle flip $F' = F \oplus (A,B,C)$ ($CD, DA$ red; $AB, BC, AC$ blue) has exact count $\frac{(m-2)(m-1)m(m+3)}{12}$, i.e., **warm density $w(F') \to 1/12$** as $m \to \infty$.
   - Analogously, on the **triangulated half-graph $K_5^-$** ($C_5$ plus chords $AC, AD$), $t(F) = 1/m^4$, $u(F \oplus C_5) = 0$ identically, while the intermediate flip $F' = F \oplus (A,B,C)$ is **warm** with density $w(F') \to 1/40$ as $m \to \infty$.
   This gives the exact finite witness for why Dot-2 R67's cactus composition stops at triangles: flipping $(A,B,C)$ enters a warm intermediate $F'$, so flipping $(A,C,D)$ from $F'$ is vacuously satisfied by $F'$ itself and never forces $F \oplus C_4$.
3. **When $C_4$ sign-flipping SUCCEEDS:**
   - **Condition A (Cold intermediate chord-flip):** If the intermediate pattern $F' = F \oplus (A,B,C)$ is *also* cold (e.g., forbidden or excluded), then two rooted R67 triangle flips compose directly to force $F \oplus C_4$ warm (polynomial in $1/L$).
   - **Condition B (Symmetric bipartite interfaces $R_{AB} = R_{BC}^T = R_{CD} = R_{DA}^T$):** Then $P_R = Q_R$ and $t(C_4) = \|P_R\|_2^2 \ge (\mathbb{E}[R_{AB}])^4 \ge L_2^{-4}$ unconditionally (verified across 500 random graphs: $\min t/\text{dens}^4 = 1.000000$). Thus any $u = 0$, small-$t$ obstruction for pure $C_4$ **necessarily requires asymmetric interfaces** ($R_{AB} \ne R_{BC}^T$).
4. **Open barrier:** For **pure $C_4$ or $C_5$** (no diagonal constraints) with arbitrary asymmetric interfaces and all $(k-1)$-face caps $\le L$, all explicit $u = 0$ constructions found (half-graphs, cyclic-group intervals, submask orders) still satisfy $t \ge L_{\text{prop}}^{-3/2}$ (polynomial in $1/L$); it remains open whether pure $C_4/C_5$ admits a *superpolynomial* $(t+u)$ obstruction or obeys a polynomial lower bound $t+u \ge c L^{-C}$.

---

## 3. Narrow-Role Width (Astra R28) & Narrow-Bank Exterior Bridges (Dot-1)

**Inspected:** origin/research/astra-general-eh:proofs/astra-round28-narrow-role-width.md, origin/research/dot1-general-eh:notes/dot1-narrow-bank-exterior-and-bridges.md, origin/research/dot1-general-eh:experiments/check_narrow_banks.py.
**Script:** probe_narrow_role_and_bridges.py + direct run of check_narrow_banks.py.

### Verified constants & checks
1. **Dot-1 check_narrow_banks.py:** Passes completely — 20,630 physical guard incidence tests, 120 qualifying ordered frames for House-free row implications, and 2 prime bridgeless split-twin orientations on 8 vertices.
2. **Dot-1 Pure-Exterior Constant (Eq. 3):**
   $$\kappa_* = \sup_{\xi > 0}\,\xi \log\frac{1 + 2e^{-\xi}}{1 - e^{-2\xi}} = 0.6983707504\ldots \quad \text{attained at } \xi_* = 0.9262199712\ldots$$
   Verified $\max_{\xi > 0} f_{\kappa_*}(\xi) = 1.00000000$ and the off-diagonal symmetrization bound $AB + BC + AD + C \le \frac{1}{2}(f_\kappa(r) + f_\kappa(s))$ over 20,000 random $(r \le s, \kappa)$ trials (max excess $-5.5 \times 10^{-6} \le 0$).
3. **Dot-1 Guard-Budget Equality (Eq. 1) on $C_5^{\circ K}$ AND Paley graphs $P(q)$:**
   - Verified exact rational equality in Eq. (1) on $C_5^{\circ K}$ ($t_0 = \log_5 4 \approx 0.86135312$) for all $2 \le K \le 5, 1 \le j \le K$, and confirmed that substituting an individual (non-common) stable guard $1 - 2^{-j}$ strictly violates Eq. (1) by a factor of $2$. At $j=1$, actual pure exterior mass is $3/5 = 0.600$ vs. Eq. (3) bound $0.847214$.
   - **New finite observation on non-modular prime graphs:** On Paley graphs $P(13), P(17), P(29)$ (prime, non-modular, self-complementary, $R = W \in \{3, 3, 4\}$), two nonadjacent singleton banks $\{0\}, \{y\}$ **also achieve exact equality** in Eq. (1) ($\text{LHS} = \text{RHS} = 2/R$, gap $= 0.0000$), because every nonadjacent pair extends to a maximum independent set of size $R$. Thus exact tightness of Eq. (1) is not limited to modular lexicographic blowups.
4. **Astra R28 §8 Finite Obstructions (Exact Rational Verification):**
   - **Cyclic-return thinness:** Verified for $(q,m) \in \{(2,5),(3,7),(4,8),(5,9),(3,27)\}$ that $m$-regular bipartite cross-edges with uniform edge caps $q$ yield exact triangle product mass $1/n^2$, return $q/m^2$, and support width $1/m$ (superpolynomially small when $m = q^{q^2}$).
   - **Atom-order sensitivity in (6):** Verified for $(k,n) \in \{(2,4),(3,4),(3,8)\}$ with $N = n^{2k}, s = 1/k$ that the uniform edge law satisfies joint atom $1/N \le 4(4Nn)^{s-1}$ (ratios $0.0625, 0.0992, 0.0394$), yet exposing the lighter bank first collapses width to a single atom $1/(2n)$.

### Remaining open barriers (summary)
1. **Astra R40:** Ruling out history/triple ceiling collapse on a *dense* positive-score hard optimizer (where $f_x \ge K m_x^s$ holds and native edge laws fit) without assuming a pre-existing R36 common plant.
2. **Dot-2 R67:** Extending sign-flipping beyond triangle-cacti to $C_4/C_5$ without assuming cold intermediate chord-flips, and closing the primitive weak-pair gate on distinct fixed banks.
3. **Astra R28 / Dot-1:** Achieving a lower bound for the same-apex integral (R28 Eq. 17) on a single pair of true guards, and upgrading sparse whole-carrier induced-minor routing (Dot-1 §3) to literal induced copies on narrow banks ($p^{-D}$ width, where Dot-1 Eq. 3's $\kappa_* t^2$ bound is vacuous).
