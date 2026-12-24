# Grok Round 2 — Master Synthesis: General Erdős–Hajnal Conjecture

**Repository:** `redlydi/Erdos-Hajnal-Research`
**Working branch:** `research/grok-general-eh` (starting commit `b3ec4a4736d8bab4fc5b0ad15a841625ae454a83`)
**Date:** December 24, 2026
**Synced 5-branch starting HEADs:**
- `research/dot1-general-eh`: `e9a2c04f3c47340fe1470877223dea6cb79d1051` (Dot-1 R84: simultaneous nearfull tree native-or-tester descent on original physical banks; R83 `db5682b`)
- `research/dot2-general-eh`: `c55babb` (Dot-2 R67: significant actual splitters & localization barrier)
- `research/dot3-general-eh`: `b57c2b6` (Dot-3 R151: nearfull nonconvertible Hall & fixed-type physical witnesses; R150 `0dc4cdd`)
- `research/astra-general-eh`: `ecf48ad` (Astra R40: universal positivity gate & simultaneous induced matchings `(40.19)`)
- `research/grok-general-eh`: `b3ec4a4` (Grok Round 1 Master Synthesis, 9 streams)

---

## Executive Verdict

- **General Erdős–Hajnal Conjecture:** **OPEN**
- **Strict Overlap:** **OPEN** (narrowed from 3 open regimes down to **2** via unconditional refutation of Regime 2)
- **Narrow-Role Width (unconditional universal):** **OPEN** (sparse-hub and active-row localization branches **100% eliminated**; single-cell prime-$H$ modular barrier proved)
- **Pure 2-Pattern Polynomial $C_4$-Flip ($t(F) + t(F \oplus C_4) \ge c L^{-C}$):** **OPEN** (exact extremal exponent lower bound $C \ge 2.413390$ for $t(F)$ alone; finite-template and abelian-Cayley no-go theorems proved)
- **Round 2 Completion Criterion Met:** **Priority C achieved multiple times over**, with **zero `sorry`** and **zero extra axioms** in Lean 4.37.1, 100% exact `fractions.Fraction` independent verification, and strict adherence to the exact original global R35 optimizer.

---

## 1. Major Unconditional Results Proven on Exact Original R35

### 1.1 Four-Way Independent Unconditional Transfer of Dot-3 R151 onto Exact Original R35 (All Ranges)
*(Cloud 2 PR #5, Local 1 Theorem U1–U3, Kai Lemma/Theorem R2-2, Miya Theorem R2-2; independently audited by Alex Stage 2)*
- Substituting Dot-1 R83 (`db5682b`) and R84 (`e9a2c04`, fixed-$\mu$ logarithmic optimality `(0.2)`) in place of Dot-3's LOGCARD/power-Gibbs surrogate unconditionally transports R151's **Near-Full Nonconvertible Hall** theorem and **automatic fixed-type physical witnesses** onto the **exact original global R35 optimizer** across **all** parameter ranges (no moderate-range restriction, no power-Gibbs assumption).
- **Exact repaired constants (Alex Stage 2 audit):**
  - 2-bank R83 port (Theorem U1, `VERIFIED`): $A_{\mathrm{R35}}(D') = 2^{-68}\ell(D')^2$, $B_{\mathrm{R35}}(D') = \frac{5}{2^{20}} K \ell(D') a_0(D')^{1+s}$, polar contraction $55321/62976 < 59/64$, retention loss $\le 1945/65536 < 5/128$.
  - $k$-bank R84 tree port (Theorem U3, `VERIFIED AFTER RIGOROUS REPAIR`): $B_k^{\mathrm{rep}}(D') = \frac{5 c_k}{2^{19} k} K \ell(D') a_0(D')^{1+s}$ with $c_k = (200(k-1))^{-4k}$, cell count $J_k = k(k+1)2^{k_{\mathrm{roots}}}$.
  - Automatic atom thresholds (Theorem U2, `VERIFIED` for $k = O(1)$ or $k = o(\log(1/M))$, $\varepsilon \ge p^{-O(1)}$): in Astra's residual window ($s \to 0$, $K = p^{-o(1)}$, $M = p^{-\omega(1)}$), R151's atom-cap inequalities `(151.5)` hold automatically for every proper $F \subsetneq H$ and $D = p^{O(1)}$.

### 1.2 100% Elimination of Sparse-Hub (3a) and Active-Row (3b) Localization Branches
*(Miya Theorem R2-1; confirmed by Cloud 2 PR #5 and Local 1 Theorem U1)*
- Replacing the Round 1 power-Gibbs tilt by exact fixed-$\mu$ log optimality `(0.2)` with R84 §4 blend $w_{\mathrm{blend}} = \frac{1}{2}w + \frac{1}{2}(a-\ell)$ **completely eliminates** branches (3a) ($\Theta > \frac{s}{16\xi p}$) and (3b) ($\pi(B) > \frac{s}{4\xi}(Z-1)$), removes the $(\xi/s)\pi_v$ distortion from the exterior dual column, and strengthens R84's dual bound by more than $10\times$ ($L \ge \frac{32 c_k a_0}{51 U} \ge \frac{c_k a_0}{2U}$).

### 1.3 Unconditional Closure of Strict Overlap Regime 2 (Heavy-Shore Threshold Vacuum) & $\theta$-Cancellation
*(Kai Theorem R2-1, Cloud 1 PR #7, Local 2 Theorems 1.1–1.2)*
- From the exact R35 singleton rank floor $u_z v_z \ge K m_z^s$ ($K = e^{-\xi}p^{-\xi}$), any shore $S$ of cardinality $n = |S|$ satisfies $K \mu(S)^s \le n^s \max_{z \in S} u_z$.
- Consequently, Round 1 Corollary G2 ($\mu(S) \ge \mu_*(p) = p^{(4-2J_0)/s}$) is **unconditionally vacuous** on every ultra-cold shore with $n^s \le 2p^2+2$ ($\mu(S) \le p^{-3/s}\mu_*(p)$), and no rescaling of $n \ge 1$ beats R62's fingerprint bound $2R(n)+2$.
- **Exact $\theta$-Cancellation (Local 2 Theorem 1.2):** combining R35 (1)–(2) cancels the active-row mixture $\theta$ identically; no pure-R35 rank floor on $S$ contradicts $\alpha_{\mathrm{num}}(S) \le 2p^2+2$ unless $|S|^t > 2p^2+2$.
- **Cloud 1 PR #7** additionally excludes `(40.19)` unconditionally on $K_3$-free, $\bar K_3$-free, $C_4$-free, and $\bar C_4$-free hosts, narrowing `(40.19)` to light ultra-cold samples for minimal bad $H$ with $\min(\delta(H), \delta(\bar H)) \ge 2$.

### 1.4 Strict Factor-2 Strengthening of Kai Round 1 Theorem 1 (Formally Verified in Lean 4)
*(Alex Stage 1 Audit & Cloud 4 PR #8 Lean 4)*
- Alex found that Round 1's sharpness witness $P = Q = \mathrm{diag}(1/2, 1/2)$ violated the incident pair cap `(40.2)` ($1/2 > 1/4$), and proved the inequality **strictly strengthens by a factor of 2** from $2h$ down to **$h$**:
  $$\sum J \max(u_a, u_z, u_x) \le h,$$
  sharp on admissible $P = \mathrm{diag}(1/4, 1/2), Q = \mathrm{diag}(1/2, 1/4)$. Independently **formally proved in Lean 4.37.1** (PR #8).

### 1.5 Unrestricted-Range Warm-Price Collapse, Fixed Modular-Width Exclusion, and $\log 3$-Extended Near-Module Refutation
*(Cloud 3 PR #6, Local 1 Stage 2 Theorem G1-1)*
- **Cloud 3 PR #6:** Proved full-support global warm-price collapse $\mu(\{i: u_i \ge p^{-1+\delta}\}) \to 0$ on exact R35 without moderate-range restriction (and proved $u \ge p^{-1}$ is sharp for the max-row bill), and **unconditionally excluded every fixed modular width $k$** and every near-modular cover with $\delta$-EH-valid quotients and bounded native mismatch via R67 leaf entropy $O_k(\xi\log p)$ vs atom-cap entropy $\Omega((\log p)/s)$.
- **Local 1 Theorem G1-1:** Proved robust 3-block rank-product sub-additivity on exact R35, **unconditionally refuting** near-module collapse of $W^*$ relative to $X \cup Y$ across the **$\log 3$-extended moderate range** (strictly wider than Astra R40 and Kai Thm 2's $\log 2$ range) and forcing $\max(E_2, E_3) \ge \Omega(1/(\log p)^2)$.

### 1.6 Exact Repairs of Dot-3 R150 and Miya Round 1 Theorem 1
*(Alex Stage 1 Audit)*
- **Dot-3 R150 §4 (Theorem 150.1):** `VERIFIED AFTER RIGOROUS REPAIR` (per-history unary quantifier already repaired in R151 §1; conditional cutoff gives $\le 2D/G$).
- **Dot-3 R150 §2 (temperature $S$):** `S = 1/100` violated $S D_{128} \le 1/128$ by $> 199.49\times$ ($D_{128} \in [155.848, 155.849]$); exact threshold $S_{\max} \in (1/19949, 1/19948)$. Repaired to **$S \le 1/20000$** ($5 \times 10^{-5}$), with all downstream exponents surviving on logcard power-Gibbs.
- **Miya Round 1 Theorem 1:** `r <= 1/4` failed line 135 ($e^{5/8}-1 > 3/4$); repaired to **$r \le 1/8$** ($e^{5/16}-1 < 3/8$) and $s \le 1/20000$.

---

## 2. Sharp Refutations & Structural No-Go Barriers Proven in Round 2

1. **Prime-$H$ Single-Cell Modular Obstruction (Miya Theorem R2-3):** Every minimal counterexample to EH is prime (Alon–Pach–Solymosi 2001). Any proper witness $F \subsetneq H$ inside one guard-cell relative to root $R$ forms a nontrivial module in $G[V(F) \cup S]$ and can **never** yield an induced $H$. Single-cell R151 §4 is structurally insufficient for minimal bad $H$.
2. **Nonconvertible Hall & Twin-Cell Barriers (Cloud 2 PR #5, Local 1 Theorem G1-3, Alex Stage 2):**
   - Single-shore convex tilt onto witness cell $W$ cancels KL cost against radius floor $y_W \ge (ep)^{-1}\mu(W)^\lambda$, leaving $-\xi$ independent of Hall constant $C$.
   - Finite toy $C_5$-free twin-cell $G_n$ (PR #5) is killed by all 4 hard R35 conditions (Alex Stage 2), **but** the modified polynomial twin-cell $W_{w^*}$ with a rich $H$-free internal graph ($M = p^{-\omega(1)}$, $m(X)=m(Z)=p^{-3}\le 1/p$) survives all 4 conditions and gives $B_{X \cup Z} \ge \xi \log(p/3) - \eta > 0$.
   - Twin-block/split-graph blowups remain strictly $C_5$- and House-free even at cross-density $\approx 0.497$ (Local 1 Theorem G1-3).
3. **Refutation of $q \ge 3$ Cold Sinks from R84 Alone (Local 2 Witnesses 2A–2B, Kai Barrier Model 2):** Exact `fractions.Fraction` 21-vertex 3-bank $C_7$ witness with $1/p = 5/21 < 1/3 = \mu(B_i)$, $\sum \alpha_u(B_i) = 5/4 > 1$, $\alpha_u(V)=1$, $f(B_0,B_1)=f(B_0,B_2)=0$, $f(B_1,B_2)=1$.
4. **$C_4$-Flip Extremal Exponent & No-Go Theorems (Local 2 Target 3, Miya Theorem R2-4):**
   - Exact extremal witness $D_4$ ($t(F)=3/32, t(F\oplus C_4)=0, L^*=8/3, \alpha_{\mathrm{eff}} \approx 2.413390$) + tensor powers $D_4^{\otimes k}$ exponentially refute $t(F) \ge c L^{-C}$ for all $C < 2.413390$, while $t(F^{\otimes k}\oplus C_4)$ overtakes $t(F^{\otimes k})$ by $k=3$ ($\alpha_{\mathrm{eff}} \downarrow 0.5866$).
   - All finite-template lifts of sparse $K_4$ (including Dot-2's affine $K_4$) are strictly polynomial; in abelian Cayley graphs, $u=0$ forces $\sum |S_i| \ge |G|$. No search ($N\le 6$, $\mathbb{Z}_N$ $N\le 41$, $\mathbb{F}_2^d$, Behrend/Paley) exceeded $\alpha_{\mathrm{eff}} = 2.413390$ or $(t_F+t_{Fl})L^3 < 1.77$.

---

## 3. Lean 4.37.1 Formalization (`grok-eh/r2-04-lean4-round2/`, PR #8)

- `./compile.sh` exited with **`ALL_ROUND2_MODULES_CHECKED`** under `-DwarningAsError=true`.
- **Zero `sorry`**, **zero extra axioms** (standard `propext`, `Classical.choice`, `Quot.sound` only; 0 axioms for the 9-pattern count).
- Formally verified: Kai's sharpened max-price bound $\sum J \max(u_a,u_z,u_x) \le h$, pair-ceiling violation of $P=\mathrm{diag}(1/2,1/2)$ and admissible ratio-1 witness, radius monotonicity, $M_3(G_0)$ matching-cut equivalence, Miya's repair cancellation / gap estimate / LP weak duality / Thm 3(a)–(b) ($1/(24L^4)$ and $1/(80L^4)$) / pointwise $u_x$ threshold, and Alex's per-history bound $m(X_t) \ge \ell_t / D$ + aggregate-unary counterexample.

---

## 4. Exact Remaining Open Obstructions (Sharpened Target Map for Round 3)

1. **Global / Multi-Cell Killing of Nonconvertible Hall Testers on Prime $H$-Free Graphs** (unifies Strict Overlap Regime 3, Narrow-Role Width, and Glue Lemma G1): exclude a polynomial-width modified twin-cell / nearfull nonconvertible Hall tester on exact R35 for prime minimal bad $H$ with $\min(\delta(H), \delta(\bar H)) \ge 2$, using multi-cell non-modular embedding or global $\Phi$-optimality beyond fixed-$\mu$ `(0.2)`.
2. **Strict Overlap Regime 1 (Ultra-Cold Inside Extended Moderate Range):** use inter-shore $H$-freeness on $(A,Z), (Z,X)$ (which have no empty bicliques of measure $> e^{-\Omega(1/t)}$) to exclude ultra-sparse ($\le p^{-2J_0}$) ultra-cold ($u \le p^{-C_0}$) cuts between dense-$1/p$ cores for matching-cut-free $H$ with $\delta(H) \ge 2$.
3. **Unbounded Prime Pieces After Warm-Price Collapse** (Alternative Path, Cloud 3 PR #6): extract a $\delta$-EH-valid quotient with repair bill $o(\log(1/M))$ on unbounded prime pieces.
4. **Pure 2-Pattern Polynomial $C_4$-Flip:** prove $t(F) + t(F \oplus C_4) \ge c L^{-C}$ for some finite $C < \infty$ (all rational evidence points to $C \in [2.42, 4]$), or construct a non-template non-convex Behrend-type counterexample.

---

## 5. Artifact Index in `research/grok-general-eh`

- `grok-eh/00-ROUND2-MASTER-SYNTHESIS.md` — this synthesis
- `grok-eh/r2-01-exclude-array-40-19/` — Cloud Agent 1 (PR #7)
- `grok-eh/r2-02-tester-to-native-r84-r151/` — Cloud Agent 2 (PR #5)
- `grok-eh/r2-03-alternative-path-bypass-so/` — Cloud Agent 3 (PR #6)
- `grok-eh/r2-04-lean4-round2/` — Cloud Agent 4 Lean 4 (PR #8)
- `grok-eh/r2-05-kai-strict-overlap/` — Kai Round 2 report + 3 verification scripts
- `grok-eh/r2-06-miya-nrw-c4flip/` — Miya Round 2 report + 5 verification scripts
- `grok-eh/r2-07-alex-audit-r150fix/` — Alex Stages 1–2 audit reports + 6 exact `Fraction` scripts
- `grok-eh/r2-08-local1-unified-g1/` — Local Worker 1 Stages 1–2 reports + G1 verification script
- `grok-eh/r2-09-local2-rank-contradiction/` — Local Worker 2 rank-contradiction report + 7 exact scripts
