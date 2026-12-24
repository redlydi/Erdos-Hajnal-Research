# Alternative path to General Erdős–Hajnal: full-support multi-shore income, ultra-cold stable prices, and modular-tree entropy

**Status: PARTIAL.** General Erdős–Hajnal remains **OPEN**. Strict Overlap remains **OPEN**. Narrow-Role Width remains **OPEN**. No conditional theorem below is declared a full solution. Every comparison uses the exact original R35 optimizer. LOGCARD / power-Gibbs surrogates are not substituted.

**Author:** Grok Round 2, Cloud Agent 3  
**Date:** 24 December 2026  
**Branch target:** `research/grok-general-eh`  
**Write scope:** `grok-eh/r2-03-alternative-path-bypass-so/` only

## 0. Synchronization (read-only on reference branches)

Fetched with `git fetch --all --prune` before reading.

| Branch | HEAD read | Role |
|---|---|---|
| `research/grok-general-eh` | `b3ec4a4` | Master synthesis and Round-1 Grok reports |
| `research/dot2-general-eh` | `c55babb` | R67: exact EH quotient `(67.Q)/(67.E)/(67.H)`, Kraft multi-bank expansion, tagged splitter wings |
| `research/dot1-general-eh` | `e9a2c04` | R84: simultaneous nearfull tree native-or-tester descent on original physical banks |
| `research/dot3-general-eh` | `b57c2b6` | R151: nearfull ineligible Hall (LOGCARD owner; not transferred) |
| `research/astra-general-eh` | `ecf48ad` | R40: universal positivity gate, `(40.8)`, `(40.19)` |

Imported as already proved on the original owner:

- Astra R35 §1, equations (1)–(3): score, stationarity, hereditary rank floor \(\alpha(T)\ge e^{-\xi}\mu(T)^t\), radius floor.
- Astra R40 Theorem 40.2: the two-shore stable-packet income law and native conflict bill. The present argument uses that income mechanism on the **full support**, with no planted banks.
- Dot-2 R67 `(67.Q)/(67.E)/(67.H)`: used only under their stated EH-valid quotient hypotheses.
- Dot-1 R84: used as a simultaneous-tree alternative that still leaves a tester branch; it is not treated as a closure.

Not imported as original-owner closures:

- Dot-3 R148–R151, including R151. Those rounds work on the LOGCARD / power-Gibbs owner.
- Raw Rödl density in the R35 residual window, naive \(q=2\) Kraft transfer, and purely graph-theoretic exclusion of the matching array \(M_3\). Those routes remain refuted as in the Round-1 synthesis.

## 1. Why this route bypasses Strict Overlap

Strict Overlap, in the Astra R40 formulation, is a planted-bank statement: failure of polynomial joint success produces a sparse cut, ultra-cold prices on the private shores, and the simultaneous matching array `(40.19)`. The remaining moderate-range obstruction lives on that planted cut.

The route below never plants markers, never forms the triple LP `(40.2)`, and never invokes `(40.19)`. It works on the full original optimizer \((\mu,u,v)\) on \(V\). The sparse orientation supplied by \(y_V(\mu)=1/p\) is enough to compare native bills with stable prices. A contradiction on a warm-price subset of \(V\) forces almost all \(\mu\)-mass onto ultra-cold stable prices. That conclusion is independent of whether Strict Overlap holds.

The same full-support viewpoint produces a second unconditional restriction: if every quotient in the modular decomposition tree is EH-valid with a fixed exponent, R67 `(67.E)` bounds leaf entropy by \(O(\xi\log p)\), while the hard-limit atom cap forces entropy at least \(\Omega((\log p)/s)\). A hard optimizer therefore cannot be a cograph, and cannot have uniformly EH-valid modular quotients of fixed exponent.

Neither restriction is a proof of General EH. The exact remaining gap is recorded in §8.

## 2. Original owner and notation

Work on a finite simple graph with the original R35 objective
\[
\mathcal L(T,\rho;a',b')
=
s H(\rho)+\mathbb E_\rho\log(a'b')-\xi\log y_T(\rho).
\]
The maximum on \(V\) is \(\eta>0\) at \((\mu,u,v)\), and every nonempty proper support has maximum at most \(0\). Write \(m_i=\mu(i)\), \(t=s+\xi\), \(K=e^{-\xi}p^{-\xi}\), and \(1/p=y_V(\mu)\). The hard limit is
\[
p\to\infty,\qquad s,\xi,s/\xi\to 0,\qquad M=\max_i m_i\le p^{-(1-o(1))/s}.
\]
The radius \(y_V(\mu)\) is the maximum of the largest atom and the smaller of the two maximum open signed row masses. In the hard limit, \(M\le p^{-(1-o(1))/s}\ll 1/p\), so the atom term is strictly smaller than \(1/p\). Therefore the smaller maximum open row mass equals \(1/p\), and one sign, written \(+\), has maximum open row mass at most \(1/p\). Stable sets are the \(+\)-independent sets, with feasible prices \(u\). Cliques are the \(+\)-complete sets, with feasible prices \(v\). Both budgets equal \(1\).

R35 (3) gives, for every nonempty \(T\),
\[
\alpha(T)\ge e^{-\xi}\mu(T)^t.
\tag{2.1}
\]
The same comparison with the hereditary form on subsets of a fixed shore \(S\) yields
\[
\alpha(J)\ge e^{-\xi}\mu(S)^t\,\mu_S(J)^t\qquad(J\subseteq S).
\tag{2.2}
\]
As in Astra R40 Theorem 40.2, (2.2) produces a law of genuine stable sets on \(S\) with old weighted incidences
\[
\mathbb E\bigl[u_i\mathbf 1_{i\in I}\bigr]
=
(1-t)e^{-\xi}\mu(S)^t\,\mu_S(i).
\tag{2.3}
\]
The inclusion probability of \(i\) is therefore at most \(1\), and the native conflict identity
\[
\frac{\min(u_x,u_y)}{u_x u_y}=\frac1{\max(u_x,u_y)}
\tag{2.4}
\]
converts cheaper-endpoint deletion costs into the native bill. Identity (2.4) is checked on a rational grid in `checks/verify_multishore_and_prices.py`.

## 3. Theorem A — \(q\)-shore stable-income inequality on the original optimizer

**Theorem A.** Let \(S_1,\dots,S_q\) be pairwise disjoint nonempty shores, \(q\ge 2\), and write \(B=\bigcup_j S_j\). Let \(b_j=(1-t)e^{-\xi}\mu(S_j)^t\). Draw the stable-packet laws (2.3) independently on the shores. For each cross pair of shores define the native bill
\[
E_{jk}
=
\sum_{\substack{x\in S_j,\,y\in S_k\\ x+y}}
\frac{\mu_{S_j}(x)\,\mu_{S_k}(y)}{\max(u_x,u_y)}.
\tag{3.1}
\]
Then full original optimality requires
\[
\sum_{j=1}^q b_j
\le
\alpha(B)+\sum_{1\le j<k\le q} E_{jk}
\le
1+\sum_{1\le j<k\le q} E_{jk}.
\tag{3.2}
\]

**Proof.** The law on \(S_j\) has total \(u\)-weight \(b_j\). The union of the \(q\) sampled stable sets becomes a stable set in \(B\) after deleting one endpoint of every cross \(+\)-edge. Pay the cheaper endpoint in \(u\)-weight. For a single cross pair \((x,y)\), the expected deletion cost is at most the corresponding summand of \(E_{jk}\), by (2.3) and (2.4); the income factors \(b_j b_k\le 1\) only decrease the cost, so (3.1) is a safe upper bound. Summing over unordered shore pairs pays the union of deletions. The surviving set is stable, so its \(u\)-weight is at most \(\alpha(B)\le 1\). \(\square\)

This is the original-R35 multi-shore analogue of the two-shore test `(40.8)`. It does not use planted banks, history relations, or the moderate-range hypothesis \(\limsup t\xi\log p<\log 2\). The two-shore case \(q=2\) already has income sum comparable to \(2^{1-t}\) on a balanced partition, which exceeds \(1\) for small \(t\). The \(q\ge 3\) case is stronger still, but only when the native bills remain small.

The logcard Kraft gap \(G\ge\log q\) is a different statement, on a different owner. Theorem A does not transfer that gap. It adds stable incomes on the original prices.

## 4. Theorem B — sparse warm prices make native bills small

**Theorem B.** Fix \(\delta\in(0,1)\) and \(c\in(0,1]\). Let
\[
W_\delta=\bigl\{i\in V:u_i\ge p^{-1+\delta}\bigr\}.
\]
If \(\mu(W_\delta)\ge c\), then for every fixed integer \(q\ge 2\) and every partition of \(W_\delta\) into \(q\) shores of equal \(\mu\)-mass, each pairwise native bill satisfies
\[
E_{jk}
\le
\frac{q}{c}\,p^{-\delta}.
\tag{4.1}
\]
In particular every such bill tends to \(0\) as \(p\to\infty\).

**Proof.** Every vertex of \(W_\delta\) has \(u\ge p^{-1+\delta}\), so \(\max(u_x,u_y)\ge p^{-1+\delta}\) on \(W_\delta\). The sparse orientation gives \(\mu(N^+(x))\le 1/p\) for every \(x\). If \(S_k\) has mass \(\mu(W_\delta)/q\ge c/q\), the conditional cross density from any \(x\) into \(S_k\) is at most
\[
\frac{\mu(N^+(x))}{\mu(S_k)}\le\frac{q}{p\mu(W_\delta)}\le\frac{q}{pc}.
\]
Therefore
\[
E_{jk}
\le
p^{1-\delta}\cdot\frac{q}{pc}
=
\frac{q}{c}\,p^{-\delta}.
\]
The threshold \(\delta>0\) is sharp for this estimate: the boundary price \(p^{-1}\) produces a bill majorant of order \(1/\mu(W)\), which need not vanish. The rational comparison \(C<1\) for the price exponent is recorded in the bill-threshold check. \(\square\)

The same estimate holds with the weaker warm threshold \(u_i\ge p^{-C}\) for any fixed \(C<1\), since \(C=1-\delta\).

## 5. Theorem C — warm stable-price mass vanishes on the full optimizer

**Theorem C.** In the R35 hard limit, for every fixed \(\delta\in(0,1)\) and every fixed \(c>0\),
\[
\mu(W_\delta)<c
\]
eventually. Equivalently, \(\mu(W_\delta)\to 0\).

**Proof.** Suppose \(\mu(W_\delta)\ge c\) along a subsequence. Choose a fixed integer
\[
q>\max\Bigl(2,\; 3c^{-t}\Bigr).
\]
Partition \(W_\delta\) into \(q\) shores of equal mass \(w/q\), where \(w=\mu(W_\delta)\ge c\). Theorem A on these shores gives
\[
\sum_{j=1}^q b_j
\le
1+\sum_{j<k}E_{jk}.
\]
The left side equals
\[
(1-t)e^{-\xi}\,w^t\,q^{1-t}
\ge
(1-t)e^{-\xi}\,c^t\,q^{1-t}.
\]
As \(t,\xi\to 0\) and \(c\) is fixed, \(c^t\to 1\) and \(q^{1-t}\to q\), so the left side is eventually larger than \(q/2\ge 3/2\). Theorem B bounds the total bill by \(\binom q2\cdot(q/c)p^{-\delta}\), which tends to \(0\). Eventually the left side exceeds \(1\) plus the total bill, contradicting (3.2). \(\square\)

**Consequences on the same optimizer.**

1. For every fixed \(\delta\in(0,1)\), \(u_i<p^{-1+\delta}\) on a set of \(\mu\)-mass \(1-o(1)\).
2. Any stable set contained in the cold set \(\{u<p^{-1+\delta}\}\) and carrying \(u\)-weight \(\Omega(1)\) has cardinal \(\Omega(p^{1-\delta})\).
3. The conclusion is a full-support price statement. It does not require the planted R36/R40 regime, and it does not close Strict Overlap.

The complementary clique prices are **not** forced to be ultra-cold by the same argument. Clique packets conflict on non-edges, and the sparse orientation makes non-edges dense, so the clique native bill is not controlled by \(1/p\).

## 6. Theorem D — product-floor consequences of ultra-cold stable prices

**Theorem D.** Fix \(\delta\in(0,1)\). On the cold set of Theorem C, every atom satisfies
\[
v_i
\ge
K m_i^s\, p^{1-\delta}.
\tag{6.1}
\]
In particular, if an atom also obeys \(m_i\ge p^{-(1+\varepsilon)/s}\) for a fixed \(\varepsilon\ge 0\), then
\[
v_i
\ge
e^{-\xi}p^{-\xi-\varepsilon}\,p^{1-\delta}
=
p^{-\delta-\varepsilon-o(1)}.
\tag{6.2}
\]
The hard-limit cap \(M\le p^{-(1-o(1))/s}\) places the largest atoms near the frontier \(m_i^s\asymp p^{-1}\). On those atoms, (6.2) is compatible with \(v_i\le 1\) and yields \(v_i\ge p^{-\delta-o(1)}\) when \(\varepsilon=o(1)\). A colder stable-price cap \(u_i\le p^{-C}\) with fixed \(C>1+\varepsilon\) would force \(v_i>1\) on such atoms, which is impossible; Theorem C stops at every fixed exponent strictly below \(1\), so that overflow is not available.

**Proof.** R35 stationarity gives \(u_i v_i\ge K m_i^s\). On the cold set, \(u_i<p^{-1+\delta}\), so (6.1) follows. The comparison \(v_i\le 1\) is the rational product-floor check in the verification scripts: overflow occurs precisely when the price-product floor divided by the stable-price cap exceeds \(1\). \(\square\)

Theorem D does **not** produce a homogeneous set of size \(n^\gamma\). In the hard limit one typically has \(n\ge p^{(1-o(1))/s}\) with \(s\to 0\), hence \(p=n^{o(1)}\). A cardinal lower bound \(p^{1-\delta}\) is then only \(n^{o(1)}\).

## 7. Theorem E — modular-tree entropy obstruction on the original optimizer

**Theorem E.** Suppose the modular decomposition tree of the hard optimizer has the property that every node quotient is \(\delta\)-EH-valid for one fixed \(\delta>0\), and that the repaired rank-price factors in R67 `(67.E)` satisfy
\[
\mathbb E_\pi\log\frac1{\lambda_i^u\lambda_i^v}=o(\log(1/M)).
\]
If \(rd<1\) for an admissible R67 exponent \(r=r(\delta)\) and for the original rank exponent \(d=s\), then leaf entropy is \(O_{\delta}(\xi\log p)\). This contradicts
\[
H(\mu)\ge\log(1/M)\ge\frac{1-o(1)}s\log p,
\]
because \(s/\xi\to 0\).

**Proof.** This is R67 `(67.E)` on the original ranks, whose floor is \(U_C V_C\ge K m(C)^s\), together with the hard-limit atom cap. Literal modules have \(\lambda=1\). The entropy comparison with rational surrogates \(s=1/k\), \(\xi=1/k^2\) is checked in the verification scripts. \(\square\)

**Corollary E1.** No hard R35 optimizer is a cograph. Every modular quotient of a cograph is complete or empty, hence EH-valid with exponent \(1\). Theorem E applies with \(r=3\) and \(d=s\to 0\).

**Corollary E2.** More generally, a hard optimizer must contain a prime modular quotient that is not EH-valid for any fixed exponent compatible with \(rs<1\). Since a minimal counterexample \(H\) to EH is prime, an \(H\)-free host has \(H\)-free prime quotients, but \(H\)-freeness of a quotient is weaker than EH-validity of that quotient. Extracting EH-validity remains the unpaid step already isolated in R67.

Theorem E bypasses Strict Overlap: it never uses planted banks. It does not prove EH, because prime quotients of an \(H\)-free graph need not be EH-valid.

## 8. Quotient extraction, R84 trees, and the exact remaining gap

### 8.1 Direct extraction of a \(\delta\)-EH-valid quotient

R67 `(67.E)/(67.H)` would bypass Strict Overlap if, from weak cold banks on the original optimizer, one extracted a fine \(\delta\)-EH-valid quotient \(Q\) with
\[
\mathbb E_\pi\log\frac1{\lambda_i^u\lambda_i^v}=o\bigl(\log(1/M)\bigr).
\]
The present route does not supply that extraction. The obstruction is structural:

- Literal module quotients that are complete or empty are already EH-valid, and Theorem E excludes a hard optimizer built only from such quotients.
- A large near-pure physical quotient is already impossible on a sparse hereditary carrier by the earlier Dot-2 pure-quotient exclusion, which uses EH for a proper subgraph \(F=H-v\). That exclusion assumes the quotient exists.
- Price-grade or native-bill partitions of the cold set of Theorem C produce candidate tags, but majority-sign quotients of an \(H\)-free host need not be \(F\)-free. \(H\)-freeness of \(Q\) does not give `(67.Q)`. The three-vertex check that \(P_3\) is \(K_3\)-free while \(K_3\) is not records this distinction.

Thus the R67 entropy machine remains available only after a new extraction theorem. Theorem C changes the input to that theorem: the relevant banks now carry ultra-cold stable prices on almost all mass.

### 8.2 Multi-bank Kraft versus R84 simultaneous trees

Dot-1 R84 gives, on the original R35 owner, a deterministic terminal alternative on \(k\ge 2\) prescribed banks: either every edge of a fixed tree is nearfull on common marginals, or a foreign/self tester appears. The direct tree branch is a success event for those banks, not a contradiction. The tester branch remains unpaid, as R84 itself records.

Dot-2 Kraft supplies a \(\log q\) local gap only after \(q\) mutually cold banks already exist. Splitting one shore of a cold pair does not create a cold \(K_q\), because internal rows remain controlled from below by the R35 radius floor. Theorem A is the original-owner substitute for that gap, and Theorem C is what sparsity plus Theorem A actually prove. They do not manufacture \(q\) mutually cold banks on an ultra-cold carrier: cold prices inflate native bills, which is exactly why Theorem B needs the warm threshold \(p^{-1+\delta}\).

### 8.3 Iterative sparsification

Raw Rödl / BNSS quasi-polynomial density produces sets of mass \(\exp(-c_H(\log p)^2)\) in the residual window, and those masses are too small for the radius floor \(y_S\ge(ep)^{-1}\mu(S)^\lambda\). The present argument never extracts a Rödl set. It uses the already-available sparse max-row \(1/p\) on the full optimizer. A later iterative induction would still need a rank or entropy drop on the ultra-cold core of Theorem C, coupled with \(H\)-freeness on that core.

### 8.4 Exact remaining gap

After Theorems C–E, a hypothetical hard original optimizer in the R35 limit must satisfy all of the following.

1. Stable prices obey \(u_i<p^{-1+\delta}\) on \(1-o(1)\) of \(\mu\), for every fixed \(\delta\in(0,1)\).
2. Clique prices on the same mass obey the product floor (6.1).
3. The modular decomposition has a large prime quotient that is not known to be EH-valid.
4. Homogeneous sets of cardinal \(p^{O(1)}\) may still be only \(n^{o(1)}\).

The unpaid implication is:

> On the original R35 optimizer, after the warm-price collapse of Theorem C, use \(H\)-freeness and full optimality to extract either a homogeneous set of size \(n^\gamma\) or a \(\delta\)-EH-valid quotient with repair bill \(o(\log(1/M))\).

Until that implication is proved, General EH remains open. Strict Overlap also remains open: the planted ultra-cold array `(40.19)` is a different obstruction, and the present theorems neither assume it nor remove it.

## 9. What is not claimed

- No proof of General Erdős–Hajnal.
- No proof of Strict Overlap or universal positivity.
- No transfer of Dot-3 R151 to the original optimizer.
- No claim that ultra-cold prices alone imply EH.
- No claim that Theorem A creates mutually cold banks on an ultra-cold carrier.
- Finite `Fraction` checks verify algebraic identities, bill comparisons, `(67.Q)` on graphs of order at most \(4\), and entropy-budget surrogates. They are diagnostics, not a substitute for the asymptotic arguments.

## 10. Verification

Run:

```bash
PYTHONDONTWRITEBYTECODE=1 python3 grok-eh/r2-03-alternative-path-bypass-so/checks/run_all.py
```

The scripts use `fractions.Fraction` for every reported comparison.

Stage 2 continues this route against the unrestricted-range price threshold, \(q\ge 3\) cold-sink extraction, and bounded modular width: see [`STAGE2.md`](STAGE2.md).
