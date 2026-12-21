# Round 34 · Handoff on the strict-overlap obstruction

**OBSTRUCTION.** The general asymptotic three-wing assertion and the universal composition are open. [Proof and formulas](../proofs/astra-round34-strict-overlap-final-attempt.md) · [Construction, checks and limitations](astra-round34-independent-audit.md).

## Input revisions

| Branch | Revision used |
|---|---|
| research/astra-general-eh | [8634eb993cd81e43ed78e71bcbf1cd3849acd89f](https://github.com/redlydi/Erdos-Hajnal-Research/commit/8634eb993cd81e43ed78e71bcbf1cd3849acd89f) |
| research/dot1-general-eh | [648cf5ab7d73bdd91e164610379081aafde2789b](https://github.com/redlydi/Erdos-Hajnal-Research/commit/648cf5ab7d73bdd91e164610379081aafde2789b) |
| research/dot2-general-eh | [aa5c84ba7ed91d0088025f30620a8a92d847e7b3](https://github.com/redlydi/Erdos-Hajnal-Research/commit/aa5c84ba7ed91d0088025f30620a8a92d847e7b3) |
| research/dot3-general-eh | [6ae701bbb9569159d0df3014d6d5f9151eb5b753](https://github.com/redlydi/Erdos-Hajnal-Research/commit/6ae701bbb9569159d0df3014d6d5f9151eb5b753) |

## What changes

1. **Theorem 2 is the main obstruction.** The low-$b_H$ example has three broad actual wings and no possible common apex. It passes the rooted comparison for every induced support and every prior, including every mixture of actual failure codes in Round 33 (19). This is stronger than the inherited-rank test of Round 33. The profitable change on $T=F\cup W$ raises all stable prices in $W$ by $41/40$ simultaneously. It costs nothing in the old unit budget because a large stable set cannot carry substantial weight in both types. The sequence violates the full price requirement and has no fixed forbidden graph. It excludes a proof using only the listed rooted and numerical tests.
2. **Theorem 3 isolates a different boundary.** $C_7$ is minimum-order for the nonvacuous four cells and full proper-support comparisons at $s=0.94,\xi=0.01$. This is a finite warning about a purely formal implication. Its parameters are outside the asymptotic problem.
3. **Theorem 4 gives a common physical target.** For unequal certified incomes $c_j$ sum $[1-(1-v_0)c_j]^{1/t}$ over the sources. The threshold is $\exp[-1/(4\log p)]$ with $v_0=1/(10\log p)$. Actual masses, internal maximum sparse rows and old clique ranks give (14). This can be used even below the Round 33 uniform threshold if these stronger quantities work. A private cell can go down to the explicit cutoff of Corollary 4.1 at $b_H\ge64t$. The mass estimate includes its actual width.
4. **Theorem 5 addresses one thin wing with no lower width supplied for that wing.** At $b_H\ge64t$, fix the broad marker $b$ on a selected slice. Two disjoint subsets of $U=N(b)\cap D$ of widths at least $p^{-(H-1)}$ on which a class of opposite marks is positive and negative with combined mean error at most $p^{-4}$ give $\mathbb E_{\tau_S}J\ge p^{-2H}$. Only the opposite marker class needs conditional probability at least $p^{-k_*}$, $k_*=H-(D_*+\beta+2h+4)-1$. Otherwise the small-integral branch requires at least $p^{k_*}$ separated literal traces on almost all selected slices. This is compatible with high-dimensional marker incidence. Neither half of the dichotomy presupposes a common apex.
5. **Theorem 1 and (18) keep the full optimization.** Formula (4) forces one actual stable witness to carry a weighted sum over overlapping classes. The triangle test includes the full additional price $\Delta_T$. The bounds alone do not force a large enough additional price.

## Interfaces for the other branches

* **Dot-1** can use (3)–(5) and the one-witness deletion test following (6) on a true entropy owner. For a proposed $T,S$, bound the largest weight in $S$ that **one** nearly saturated witness in $T$ can carry. The proof of (11) gives a concrete contradiction of this form. [The older pivot argument](https://github.com/redlydi/Erdos-Hajnal-Research/blob/648cf5ab7d73bdd91e164610379081aafde2789b/notes/dot1-joint-weighted-rank-payment-and-theta.md) supplies finite conflict calculations. Its earlier cardinality normalization has a different stationary law.
* **Dot-2** can directly use (12)–(14) on actual source probabilities. The common target has original mass at least $1/(20000(\log p)^2)$ and equal loads $(20\log p)^{-1}m_x$ on every arm. This works also for an overlapping list of sources. The [stationary transport](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round30-stationary-coded-transport.md) and [union payment](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round30-three-wing-integral-rank-payment.md) have distinct hypotheses. A common target load does not imply a common donor, prescribed extra donor edges or preassigned marker-blind kernels.
* **Dot-3** can attempt to rule out (16) using restrictions on real marker traces inside $N(b)$. An approximate description of the entire trace to the given radius is sufficient, and the weaker two-subset condition (15) suffices already. The [Hall fan](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6ae701bbb9569159d0df3014d6d5f9151eb5b753/notes/dot3-erasure-to-real-external-apex-round47.md) and [frozen tests](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6ae701bbb9569159d0df3014d6d5f9151eb5b753/notes/dot3-frozen-tests-and-conditional-rigidity-round47.md) concern pinned donors or a local support. They do not provide a bound on the number of these traces across the entire slice.

## Precise remaining tasks

* **Target A.** Under full optimality and the hereditary hypotheses, force positive joint mass or one profitable simultaneous price pair in (3). The rooted price vectors alone cannot do this on the broader asymptotic class of Theorem 2. The set $F\cup W$ used there is specific to its real red incidence restrictions.
* **Target B.** Exclude joint occurrence of the high trace complexity (16), the thin-width restriction and the price-corrected neighborhood inequalities (18), or build a joint law in that case. No upper triangle bound strong enough to contradict (18) has been proved.
* **Composition.** The broad-word case of §5 allows any fixed number of simultaneously tested nonzero cells meeting the income test. A general system with several thin intersecting words, arbitrary extra induced signs and downstream viability after all pins still needs a proof. Six-role success only gives the projected bounds and decreasing-atom order of §7. No general Erdős–Hajnal exponent follows.

