# Independent bypass to General Erdős–Hajnal: unbounded prime pieces after warm-price collapse

**Status: PARTIAL.** General Erdős–Hajnal remains **OPEN**. Strict Overlap remains **OPEN**. Narrow-Role Width remains **OPEN**. No conditional extraction theorem below is declared a full solution. Every comparison uses the exact original R35 optimizer. LOGCARD / power-Gibbs surrogates are not substituted.

**Author:** Grok Round 3, Cloud Agent 3  
**Date:** 24 December 2026  
**Branch target:** `research/grok-general-eh`  
**Write scope:** `grok-eh/r3-03-prime-bypass-eh/` only

## 0. Synchronization (read-only on reference branches)

Fetched with `git fetch --all` before reading.

| Branch | HEAD read | Role |
|---|---|---|
| `research/grok-general-eh` | `46e8026` | Round 2 master synthesis; Round 2 Cloud 3 folder `grok-eh/r2-03-alternative-path-bypass-so/` |
| `research/dot1-general-eh` | `25959c0` | R84 audit/handoff; prime-lift obstruction; R71 approximate original quotient |
| `research/dot2-general-eh` | `c55babb` | R67 `(67.Q)/(67.E)/(67.H)` and the remaining extraction gap |
| `research/astra-general-eh` | `ecf48ad` | Exact original R35 score, stationarity, rank floor, radius floor |

Imported as already proved on the original owner:

- Astra R35 §1, equations (1)–(3): score \(\mathcal L=sH(\rho)+\mathbb E_\rho\log(a'b')-\xi\log y_T(\rho)\), stationarity \(u_iv_i\ge K m_i^s\), hereditary rank floor, radius floor \(y_T\ge(ep)^{-1}\mu(T)^\lambda\).
- Round 2 Cloud 3 Theorems A–G: full-support multi-shore income, unrestricted warm-price collapse \(\mu(\{i:u_i\ge p^{-1+\delta}\})\to 0\), product-floor consequences, fixed modular-width exclusion, and near-module exclusion under a fixed mismatch threshold \(\theta<2\).
- Dot-2 R67 `(67.Q)/(67.E)/(67.H)`: used only under their stated EH-valid quotient hypotheses, including the repaired-price form.
- Alon–Pach–Solymosi: a minimal counterexample \(H\) to EH is prime.

Not imported as original-owner closures:

- Dot-3 LOGCARD / power-Gibbs rounds.
- Polynomial Rödl, bounded VC-dimension of \(H\)-free hosts, and majority-sign quotients as automatic EH-valid factors.

## 1. Target after Round 2

Round 2 Cloud 3 left a hypothetical hard original optimizer with four simultaneous constraints:

1. Stable prices obey \(u_i<p^{-1+\delta}\) on \(1-o(1)\) of \(\mu\), for every fixed \(\delta\in(0,1)\).
2. Clique prices on the same mass obey the product floor \(v_i\ge K m_i^s p^{1-\delta}\).
3. Modular width tends to infinity: some prime modular quotient has order \(k(p)\to\infty\).
4. Homogeneous sets of cardinal \(p^{O(1)}\) may still be only \(n^{o(1)}\).

The unpaid implication isolated in Round 2 §4.3 of the master synthesis is:

> After the warm-price collapse and the bounded-modular-width exclusion, extract either a homogeneous set of size \(n^\gamma\) or a \(\delta\)-EH-valid quotient of unbounded prime pieces with repair bill \(o(\log(1/M))\).

The present round attacks that implication. The new unconditional input is that EH-validity of a quotient of slowly growing order is automatic, with an exponent that R67 can still use. The remaining obstruction is a prime piece whose order grows at least like \(\exp(\Omega(1/s))\).

## 2. Original owner and notation

Work on a finite simple graph with the original R35 objective. The maximum on \(V\) is \(\eta>0\) at \((\mu,u,v)\), and every nonempty proper support has maximum at most \(0\). Write \(m_i=\mu(i)\), \(t=s+\xi\), \(K=e^{-\xi}p^{-\xi}\), and \(1/p=y_V(\mu)\). The hard limit is
\[
p\to\infty,\qquad s,\xi,s/\xi\to 0,\qquad M=\max_i m_i\le p^{-(1-o(1))/s}.
\]
The atom term is strictly smaller than \(1/p\), so one sign, written \(+\), has maximum open row mass at most \(1/p\). Stable prices \(u\) and clique prices \(v\) each have budget \(1\). Shannon entropy satisfies \(H(\mu)\ge\log(1/M)\).

Modular width \(\mathrm{mw}(G)\) is the maximum order of a prime quotient in the modular decomposition tree. Series and parallel nodes have complete or empty quotients of arbitrary order. The tree is refined to singleton leaves.

## 3. Classification table

| # | Statement | Class |
|---|---|---|
| B1 | Astra R35 (1)–(3), original owner | **BORROWED** |
| B2 | Round 2 Cloud 3 Theorems A–G, including unrestricted warm-price collapse and fixed-width exclusion | **BORROWED** |
| B3 | Dot-2 R67 `(67.Q)/(67.E)/(67.H)` under EH-valid quotient hypotheses | **BORROWED** |
| B4 | Alon–Pach–Solymosi: minimal bad \(H\) is prime | **BORROWED** |
| P1 | Every graph of order at most \(k\ge 2\) is hereditarily EH-valid with exponent \(\delta_k=\log 2/\log k\) | **PROVEN** |
| P2 | Series and parallel quotients of any order are EH-valid with exponent \(1\) | **PROVEN** |
| P3 | Slowly growing modular width exclusion: if \(r(\mathrm{mw}(G))\,s\le 1/2\), no hard R35 optimizer exists in the hard limit | **PROVEN** |
| P4 | Near-modular analogue under \(2r(\mathrm{mw})s\le 1/2\) and repair bill \(o(\log p)\) | **PROVEN** |
| P5 | Warm-price collapse inflates cold-core native mismatch; clique-price collapse does not follow from the stable-price bill | **PROVEN** |
| R1 | \(H\)-freeness of the host implies \(F\)-freeness of a quotient for proper \(F\subset H\) | **REFUTED** |
| R2 | \(H\)-freeness implies bounded VC-dimension | **REFUTED** |
| R3 | Majority-sign quotients inherit a usable EH-valid factor | **REFUTED** |
| R4 | Raw BNSS/Rödl mass uniformly undercuts the R35 radius floor for every hard-limit rate of \(\lambda=s/\xi\) | **REFUTED** |
| R5 | Weak exponent \(\log 2/\log n\) on the whole host makes R67 applicable | **REFUTED** |
| R6 | A single-node entropy bound on a \(k\)-block partition replaces the leaf telescope | **REFUTED** |
| O1 | Extraction of a near-modular cover whose every prime quotient has order \(k\) with \(r(k)s\le 1/2\) and repair bill \(o(\log p)\) | **OPEN** |
| O2 | General Erdős–Hajnal, Strict Overlap, Narrow-Role Width | **OPEN** |

## 4. Theorem P1 — automatic weak EH-validity of bounded-order graphs

**Lemma P1.1.** Every graph on \(m\ge 2\) vertices has homogeneous number at least \(2\).

**Proof.** Any two vertices form a clique or a stable set. \(\square\)

**Theorem P1.** Let \(k\ge 2\) and \(\delta_k=\log 2/\log k\). Every graph \(Q\) of order at most \(k\) is \(\delta_k\)-EH-valid in the hereditary sense of R67: every induced stock \(S\subseteq V(Q)\) satisfies
\[
\mathrm{hom}(S)\ge |S|^{\delta_k}.
\]

**Proof.** If \(|S|\le 1\), both sides equal \(1\) or the stock is empty. If \(2\le |S|\le k\), then \(|S|^{\delta_k}\le k^{\delta_k}=2\), while Lemma P1.1 gives \(\mathrm{hom}(S)\ge 2\). The same comparison applies to every induced subgraph, so the bound is hereditary. \(\square\)

The exponent \(\delta_k\) tends to \(0\) as \(k\to\infty\). It is useless as a uniform EH exponent on unbounded orders. It is strong enough for R67 precisely when the resulting power \(r=r(\delta_k)\) still satisfies \(rs<1\).

R67 requires
\[
r\ge\max\bigl(2/\delta_k,\,1/\delta_k+2,\,1\bigr).
\]
For \(k=2^m\) one has \(\delta_k=1/m\) and \(r(\delta_k)=\max(2m,m+2,3)\). For \(m\ge 2\) this equals \(2m\). The integer form for general \(k\) is: \(r\) must satisfy \(2^r\ge k^2\) and \(2^{r-2}\ge k\). Both formulae are checked in `checks/verify_weak_eh_and_quotients.py`.

**Theorem P2.** A complete quotient or an empty quotient of any order is EH-valid with exponent \(1\).

**Proof.** Every induced subgraph of a complete graph is complete, and every induced subgraph of an empty graph is empty. \(\square\)

Thus in a modular decomposition of width \(k\), every quotient is \(\delta_k\)-EH-valid: prime quotients by Theorem P1, series and parallel quotients by Theorem P2. Series and parallel fan-out may be arbitrarily large; modular width records only prime quotients.

The constant-free power inequality `(67.Q)` is then available on every such quotient, for every feasible stable/clique price pair. Exhaustive checks on all graphs of order at most \(5\), with uniform prices \(u=1/\alpha\) and \(v=1/\omega\), confirm \(\sum_i(u_iv_i)^r\le 1\) at the integer R67 exponent. On \(C_5\), \(\alpha=\omega=2\), so \(a_i=1/4\) and \(\sum a_i^5=5/1024<1\).

## 5. Theorem P3 — slowly growing modular width exclusion

**Theorem P3.** In the R35 hard limit, no hard optimizer satisfies
\[
r\bigl(\mathrm{mw}(G)\bigr)\,s\le\frac12
\]
along a subsequence.

**Proof.** Write \(k=\mathrm{mw}(G)\) and \(\delta=\delta_k\). Every quotient in the modular decomposition tree is \(\delta\)-EH-valid by Theorems P1–P2. Literal modules have repair factors \(\lambda=1\). The hypothesis gives \(rs\le 1/2<1\), so R67 `(67.E)` applies with rank exponent \(d=s\):
\[
H(\mu)
\le
\frac{r\log(1/K)}{1-rs}
\le
2r\log(1/K).
\]
Here \(\log(1/K)=\xi+\xi\log p\le 2\xi\log p\) for large \(p\), and \(r\le 1/(2s)\), so
\[
H(\mu)
\le
\frac{2\xi\log p}{s}.
\]
The atom cap gives \(H(\mu)\ge\log(1/M)\ge((1-o(1))/s)\log p\). The ratio of the upper budget to the lower floor is at most \(2\xi/(1-o(1))\to 0\). This is a contradiction. \(\square\)

**Corollary P3.1.** Round 2 Theorem F is the special case \(k=O(1)\), hence \(r=O(1)\) and \(rs\to 0\).

**Corollary P3.2.** If \(\mathrm{mw}(G)\le\exp(c/s)\) for a sufficiently small fixed \(c>0\), then \(r(\mathrm{mw}(G))\,s\le 1/2\) for large \(p\), and the optimizer is excluded. In particular, on a residual window with \(s\asymp 1/\log p\), every modular width \(k\le p^{o(1)}\) is excluded.

**Corollary P3.3.** A hard optimizer, if one exists, has some prime modular quotient \(Q\) with \(r(|Q|)\,s>1/2\), hence \(\log|Q|\ge c/s\) for a positive constant \(c\).

The entropy comparison uses the hard-limit surrogate \(s=1/\kappa^2\), \(\xi=1/\kappa\), \(\log p=\kappa^3\), so that \(s/\xi=1/\kappa\to 0\). For width \(k=2^\kappa\) one has \(r=2\kappa\) and \(rs=2/\kappa\le 1/2\) for \(\kappa\ge 4\), and the rational budgets stay strictly below the entropy floor. The same surrogate with \(s=1/\kappa\) and \(k=2^\kappa\) produces \(rs=2\), so R67 does not apply. Those comparisons are in `checks/verify_growing_width_entropy.py`.

Theorem P3 bypasses Strict Overlap: it never plants R40 banks. It uses \(H\)-freeness only through the hard-limit setup. The entropy comparison itself is owner-internal.

## 6. Theorem P4 — near-modular covers with slowly growing quotients

R67 `(67.H)` permits overlapping tags if the repaired hull prices remain positive. If native mismatch on every node obeys \(\sum_j e_{ij}\le\theta b_i\) with a fixed \(\theta<2\), the repaired factor satisfies \(\lambda_i\ge 1-\theta/2>0\) and the repair bill is \(O_\theta(1)\).

When the R67 exponent \(r\) grows, the admissible bill shrinks. From the repaired form of `(67.E)`,
\[
(1-rs)H(\mu)
\le
r\bigl(\log(1/K)+B\bigr),
\]
where \(B=\mathbb E\log\bigl(1/(\lambda_i^u\lambda_i^v)\bigr)\). Under \(rs\le 1/2\) the same arithmetic as in Theorem P3 yields a contradiction whenever
\[
B=o(\log p).
\]
A constant bill is admissible. A bill of order \(\log(1/M)\asymp(\log p)/s\) is not admissible once \(r\asymp 1/s\), because then \(rB\asymp(\log p)/s^2\) dominates \(H(\mu)\). Round 2 asked for bill \(o(\log(1/M))\), which is the correct threshold for fixed \(r\). For slowly growing width the entropy machine needs the stronger bound \(o(\log p)\).

**Theorem P4.** Suppose \(V\) admits a tag decomposition whose every quotient has order at most \(k\), with \(2r(\delta_k)s\le 1/2\), and whose measured repair bill satisfies \(B=o(\log p)\). Then no hard R35 optimizer exists in the hard limit.

**Proof.** Theorems P1–P2 supply a uniform EH exponent \(\delta_k\). The overlapping R67 inequality requires \(2rs<1\), which holds. The budget is \(O\bigl(r(\xi\log p+B)\bigr)\). With \(r\le 1/(4s)\) and \(B=o(\log p)\), this budget is \(o\bigl((\log p)/s\bigr)\), while \(H(\mu)\ge((1-o(1))/s)\log p\). \(\square\)

The near-module repair identity \(\lambda=1-\theta/2\) and the two bill regimes are checked as rational surrogates in the entropy script. The surrogate uses the comparison scale \(\log p\), not a floating logarithm.

## 7. Why the warm-price collapse does not extract the cover

### 7.1 Cold prices inflate native mismatch

Round 2 Theorem B bounds a pairwise native bill on the warm set \(W_\delta=\{u_i\ge p^{-1+\delta}\}\) by \(O(p^{-\delta})\). After Theorem C, a set of mass \(1-o(1)\) has \(u_i<p^{-1+\delta}\). The collapse is an upper bound on prices. On that core the same max-row estimate permits native bills of order \(p^{\delta}\) or larger. The diagnostic fixture with \(u=p^{-2}\) and density \(1/p\) produces bill \(p\).

R67 native mismatch is the same integrand \(\mu(x)\mu(y)/\max(w_x,w_y)\) on conflicting pairs. Sparse orientation bounds total \(+\)-mass by \(1/p\), so a warm interface has small mismatch. A cold interface need not. Theorem G therefore does not apply automatically to the cold core left by Theorem C.

### 7.2 Clique prices remain uncontrolled

Clique packets conflict on non-\(+\)-edges. The sparse orientation makes non-edges dense: non-edge density \(1-1/p\). Warm clique prices \(v_i\ge 1/2\) already produce a bill of order \(1\). Cold clique prices produce a larger bill. The multi-shore income test therefore cannot force \(\mu(\{v_i\ge p^{-1+\delta}\})\to 0\).

Theorem D of Round 2 gives the complementary product floor: on the cold stable set, \(v_i\ge K m_i^s p^{1-\delta}\). On frontier atoms \(m_i^s\asymp p^{-1}\) this lower bound is compatible with \(v_i\le 1\). A colder stable-price cap \(u_i\le p^{-2}\) on the same frontier would force \(v_i>1\), which is impossible; Theorem C stops at every fixed exponent strictly below \(1\).

### 7.3 Cardinal bounds remain \(p\)-scale

If every used stable price is \(<p^{-1/2}\), a weight-\(1\) stable set needs cardinal \(>p^{1/2}\). In the hard limit \(n\ge p^{(1-o(1))/s}\) with \(s\to 0\), so \(p^{1/2}=n^{o(1)}\). The collapse localizes weighted rank. It does not produce a homogeneous set of size \(n^\gamma\).

### 7.4 The collapse does not bound modular width

The prime-lift construction of Dot-1 R84 shows that a prime host can remain prime after a satellite lift. Sparse orientation and cold prices are compatible with primality of small fixtures such as \(C_5\). No estimate in Theorems A–D of Round 2 constrains \(\mathrm{mw}(G)\). Theorem P3 therefore still needs a width hypothesis, or an extraction theorem that manufactures small prime quotients.

## 8. Structural routes investigated

### 8.1 Approximate modular decomposition and prime-graph structure

Gallai modular decomposition supplies exact prime quotients. Theorem P3 excludes the case in which every such quotient is slowly growing. Unbounded prime pieces of order \(\exp(\Omega(1/s))\) remain.

Chudnovsky–Scott–Seymour–Spirkl structure theorems and the Bucić–Nguyen–Scott–Seymour iterative-sparsification programme give homogeneous sets or restricted subsets from \(H\)-freeness. The homogeneous output of the general BNSS bound is \(2^{c\sqrt{\log n\log\log n}}\), which is \(n^{o(1)}\) and matches the \(p\)-scale bounds already available from cold prices. Polynomial EH for special prime \(H\), including the buildable families of Nguyen–Scott–Seymour, is a theorem about those \(H\). The present owner needs a uniform extraction on the R35 optimizer for a general minimal bad prime \(H\).

Approximate modules with small native mismatch would feed Theorem P4. After the warm-price collapse, §7.1 shows that mismatch on the cold core need not be small. Dot-1 R71 supplies a pooled approximate-quotient invoice on the original score; that invoice is a physical error bill, and R71 itself records that the bill is not yet located on the banks required for a contradiction.

### 8.2 VC-dimension

Nguyen–Scott–Seymour proved polynomial EH for graphs of bounded VC-dimension. \(H\)-freeness does not imply bounded VC-dimension. The bipartite incidence graph of all subsets of a \(d\)-set is \(C_5\)-free, and the \(d\) points are shattered by the subset side. The \(d=3\) fixture is checked exactly. Bounded VC-dimension is therefore unavailable as a free consequence of the hard-limit setup.

### 8.3 Entropic factorization on growing quotient order

A single \(k\)-block partition has entropy at most \(\log k\). On the hard-limit surrogate that quantity is negligible beside atom entropy \(\asymp(\log p)/s\). R67 produces a contradiction only after telescoping to singleton leaves and comparing leaf entropy with atom floors, which requires \(rs<1\). Theorem P3 is exactly the regime in which that comparison survives for growing \(k\). When \(rs\ge 1\), the factor \(1-rs\) is nonpositive and `(67.E)` supplies no upper bound on leaf entropy.

Applying the weak exponent \(\delta_n=\log 2/\log n\) to the whole host of order \(n\) fails for the same reason: the atom cap forces \(\log n\ge((1-o(1))/s)\log p\), hence \(rs\ge 2\log p\to\infty\). Modular width, rather than order, is the R67 parameter. Substitution can increase order while leaving modular width unchanged; the \(P_4\) edge-substitution fixture records this.

### 8.4 Quantitative embedding and independent variational estimates

Every prime graph on at least four vertices contains an induced \(P_4\). That embedding does not give hereditary EH-validity of a large prime quotient with a fixed exponent. R35 restriction of the score to a representative set \(Q\) of a prime quotient yields a proper-support comparison \(\mathcal L(Q)\le 0\) when \(Q\neq V\). The hereditary rank floor on \(Q\) is already part of R35 (3). Those comparisons do not force \(\mathrm{hom}(Q)\ge|Q|^\gamma\) with fixed \(\gamma\).

An independent variational attempt to collapse clique prices by the same multi-shore income test fails by §7.2. A product-floor overflow \(u_iv_i>1\) is unavailable at the Round 2 price threshold.

### 8.5 Iterative sparsification coupled with cold-price collapse

BNSS produces, from \(H\)-freeness and target density \(1/p\), a restricted set of mass \(\exp\bigl(-c(\log p)^2/\log\log p\bigr)\). Whether that mass undercuts the radius floor \(y_S\ge(ep)^{-1}\mu(S)^\lambda\) depends on the rate of \(\lambda=s/\xi\to 0\).

Write \(\mu=2^{-(\log_2 p)^2/\log_2\log_2 p}\). Then \(\mu^\lambda<p^{-2}\) if and only if
\[
\lambda\cdot\frac{\log_2 p}{\log_2\log_2 p}>2.
\]
The hard-limit requirement \(s/\xi\to 0\) does not decide the inequality. If \(\lambda\ge 4\log_2\log_2 p/\log_2 p\), the Rödl mass is smaller than \(p^{-2}\). If \(\lambda=1/\log_2 p\), the comparison fails on the surrogates \(p=2^{16},2^{32},2^{64},2^{256}\). Round 2 recorded a blanket radius failure; the exact threshold is the displayed comparison. In both regimes the present argument never extracts a Rödl set. It uses the already-available sparse max-row \(1/p\) on the full optimizer.

Cold prices do not enlarge Rödl sets: Rödl density is a graph-theoretic consequence of \(H\)-freeness.

### 8.6 Majority-sign and \(F\)-free quotients

A literal module quotient is an induced subgraph of the host, hence \(H\)-free. R67 `(67.Q)` needs EH-validity, which for a minimal bad \(H\) would follow from \(F\)-freeness for a proper \(F\subset H\). \(H\)-freeness is weaker. The path \(P_4\) is \(C_5\)-free and contains \(P_4\); the path \(P_3\) is \(K_3\)-free while \(K_3\) is not. Exhaustive enumeration of order-\(4\) graphs finds \(C_5\)-free graphs that contain \(P_4\).

A majority-sign quotient of an \(H\)-free host need not be \(H\)-free, and need not be \(F\)-free. Singleton blocks recover the host, so a \(K_3\) host produces a \(K_3\) majority quotient.

## 9. Exact remaining gap

After Theorems P1–P5, a hypothetical hard original optimizer must satisfy all of the following.

1. \(\mu(\{u_i\ge p^{-1+\delta}\})\to 0\) for every fixed \(\delta\in(0,1)\), including in the unrestricted range.
2. Clique prices need not collapse by the stable-price bill.
3. Some prime modular quotient \(Q\) satisfies \(r(|Q|)\,s>1/2\), hence \(\log|Q|\ge c/s\).
4. Any near-modular cover of that piece either has a prime quotient above the same threshold, or has repair bill not \(o(\log p)\).
5. Homogeneous sets of cardinal \(p^{O(1)}\) may still be only \(n^{o(1)}\).

The unpaid implication is sharper than the Round 2 statement, because weak EH-validity of slowly growing quotients is now free:

> On the original R35 optimizer, after the warm-price collapse, extract a near-modular cover of the remaining large prime pieces in which every quotient has order \(k\) with \(r(k)s\le 1/2\) and measured repair bill \(o(\log p)\). Alternatively, produce a homogeneous set of size \(n^\gamma\).

Until that implication is proved, General EH remains open. Strict Overlap also remains open: the planted ultra-cold array `(40.19)` is a different obstruction, and the present theorems neither assume it nor remove it.

If the extraction succeeds, Theorem P4 and R67 `(67.E)/(67.H)` convert the cover into an entropy contradiction on the original optimizer, with no appeal to Strict Overlap.

## 10. What is not claimed

- No proof of General Erdős–Hajnal.
- No proof of Strict Overlap or universal positivity.
- No claim that warm-price collapse bounds modular width.
- No claim that \(H\)-freeness yields a fixed EH exponent on unbounded prime quotients.
- No claim that raw Rödl sparsification fires the R35 radius floor for every hard-limit rate of \(s/\xi\).
- Finite `Fraction` checks verify algebraic identities, weak EH-validity on graphs of order at most \(5\), `(67.Q)` at the corresponding integer exponents, entropy-budget surrogates, mismatch inflation, and the structural fixtures of §8. They are diagnostics, not a substitute for the asymptotic arguments.

## 11. Verification

Run:

```bash
PYTHONDONTWRITEBYTECODE=1 python3 grok-eh/r3-03-prime-bypass-eh/checks/run_all.py
```

The scripts use `fractions.Fraction` for every reported comparison.

- `checks/verify_weak_eh_and_quotients.py` — Theorems P1–P2 and `(67.Q)` on small quotients
- `checks/verify_growing_width_entropy.py` — Theorems P3–P4 and the \(rs\ge 1\) barrier
- `checks/verify_collapse_and_mismatch.py` — Theorem P5 and Round 2 price thresholds
- `checks/verify_structural_barriers.py` — Refutations R1–R6
