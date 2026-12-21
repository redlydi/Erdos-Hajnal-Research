# Round 33 · Handoff on proper-support optimality and the three-wing law

**OBSTRUCTION.** There is now a counterexample to using even the exact all-priors comparison with both inherited ranks. The comparison allowing arbitrary feasible changes of individual weights remains stronger. The positive results give a common physical apex law in new parameter ranges. No proof of the remaining unrestricted implication or of general Erdős–Hajnal is claimed.

## Git inputs

| Branch | Input revision |
|---|---|
| research/astra-general-eh | [85547b1e23b1c79c3f34e65392528f84cb7ab994](https://github.com/redlydi/Erdos-Hajnal-Research/commit/85547b1e23b1c79c3f34e65392528f84cb7ab994) |
| research/dot1-general-eh | [648cf5ab7d73bdd91e164610379081aafde2789b](https://github.com/redlydi/Erdos-Hajnal-Research/commit/648cf5ab7d73bdd91e164610379081aafde2789b) |
| research/dot2-general-eh | [aa5c84ba7ed91d0088025f30620a8a92d847e7b3](https://github.com/redlydi/Erdos-Hajnal-Research/commit/aa5c84ba7ed91d0088025f30620a8a92d847e7b3) |
| research/dot3-general-eh | [6ae701bbb9569159d0df3014d6d5f9151eb5b753](https://github.com/redlydi/Erdos-Hajnal-Research/commit/6ae701bbb9569159d0df3014d6d5f9151eb5b753) |

The input revisions were unchanged at the pre-commit recheck. The new proof uses only the Astra branch for writes.

## Results to use

[Main proof](../proofs/astra-round33-strict-overlap-closure.md) and [construction and audit](astra-round33-independent-audit.md).

1. **Theorem 1.** There are regular prime graphs with the matched fixed-prior entropy optima, active-row stationarity, the hereditary floors and all comparisons (2) at every prior. All three physical wings have mass at least $p^{-12}$ for every planted pair. Even with unrestricted kernels the best common mass is zero. After deleting $B,Q$, increasing only the clique prices on $A$ by 2% is feasible and violates minimality by (4). These graphs eventually contain every fixed graph. They separate the tests and do not falsify the full optimizer. The Round 32 model failed the weaker test already on a conditional prior.
2. **Theorem 2.** On the true optimizer deleting $W$ leaves a simultaneous extension through every remaining label except original mass at most $(\Lambda(W)-\eta\mu(V\setminus W))/[-\log(1-\epsilon)]$. There is an actual stable witness and an actual clique witness through each good label, both of old weight above $1-\epsilon$. Equations (7)–(9) give the two approximate matched laws, the exponential row test and the survival price of an actual donor packet. Equations (19)–(20) give the budget for a random assignment of overlapping failures. A single assignment uses one original label law throughout.
3. **Theorem 3.** With the exact planting hypotheses of §4 put $t=s+\xi$, $q_0=\beta+2h+6$, $d=q_0+6$, $H=20+\max(20,d,D_*+\beta+2h+12)$ and $b_H=(1-s)e^{-\xi}p^{-\xi-Hs}$. A private wing is thin below $p^{-d}$. A signed joint mass at least $p^{-3H-3}$ follows if $b_H\ge1/2+\zeta$ for a fixed positive margin, or if $b_H\ge1-3^{-t}+t/\log p$ and zero or two private wings are thin with combined probability at least $1/4$. At the latter income threshold, two thin wings with probability at least $1/8$ already give mass $p^{-q_0-3}$ or greater. The new argument sums the exact active corrections over a partition, assigns identical target measures to three transports, then counts two edges at the same vertex. The common regular target has mass at least $1/(20000(\log p)^2)$ before its load multiplier. The resulting kernels can see both guards. Every nonempty projection is bounded by $p^{A_*}$ times the product of $\nu_1(i)=m_i^{1-s}$, where $A_*=\beta+2h+2D_*+3$. Decreasing-atom viability works for $B>3H+3+A_*+8$.
4. **Theorem 4.** For $b_H\ge64t$, failure of the stated integral bound forces weighted ordered triangle mass at least $10^{-12}p^{-3-\lambda}(1-b_H(1-p^{d-H}))^{-1/\xi}$ and the stronger rooted degree requirement (18) in all large parts of certain actual neighborhoods. The latter uses both the old clique through the donor and the stable loss from a failed broad wing. This is a lower bound, with no universal conflicting upper bound proved.

## Interface audit

* [Dot-1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/648cf5ab7d73bdd91e164610379081aafde2789b/notes/dot1-joint-weighted-rank-payment-and-theta.md) preserves shared physical pivots under specified error costs. It requires the network of cells and bounds on weighted wrong pairs. A selected six-label law does not itself produce such a network or a spectral grid.
* [Dot-2](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round30-handoff-three-wing-joint-apex.md) requires an actual common cold source to charge a donor union. The partition test uses a different stable witness on each part and averages legal score inequalities. It never adds their stable weights into one independent set. Stationarity of a transport by itself gives no common apex.
* [Dot-3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6ae701bbb9569159d0df3014d6d5f9151eb5b753/notes/dot3-strict-overlap-round47-handoff.md) controls erasure and common-donor fans with their own restrictions. The two private contacts in (15) come from actual edges. The proof never changes two prescribed negative returns into positive returns.
* [Astra 28](../proofs/astra-round28-narrow-role-width.md) uses a projected physical law for successive viable choices. Only the six displayed roles receive such a law here. The other fixed signs, defaults, exact Cartesian and independent-miss hypotheses of a larger lift must be supplied separately. [Astra 31 (12)](../proofs/astra-round31-strict-overlap-closure.md) applies to fixed capacities. The new choice of kernels gives the advertised six-role projections, without asserting every auxiliary ceiling on a separately predetermined private arm.

## Smallest remaining steps

* **Below (12b)** even the proper-support checks (2) cannot suffice in general. For the actual optimizer a concrete target is to force enough rooted loss $\mathbb E[-\log(d_X^{(C)}e_X^{(C)})]$ on the physical failure classes to exceed the first right side of (19). A violation is a certificate with feasible individualized weights. The missing assertion is the existence of such a failure assignment, or a successful joint law, for arbitrary histories of low common capacity.
* **One thin wing** still permits concentration of the assigned neighbors on a marker-dependent exceptional class. At income at least $64t$ it suffices to rule out the neighborhoods in (18), keeping the full root and active terms, or construct edges escaping that class on a polynomial mass of the original slices. In the lower intermediate range the first step is the same escape estimate without the large-flow constant of (11).
* Even closing this six-role problem does not license a global conclusion without an extension to arbitrary intersecting profiles, the remaining physical signs and a quantitative composition with the global rank payment. No exponent for all forbidden graphs is obtained.
