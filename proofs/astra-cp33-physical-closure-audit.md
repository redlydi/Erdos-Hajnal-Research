# CP33. Dependency audit and the remaining physical step

**PARTIAL. General EH, universal original Strict Overlap, Cyclic Consistency and Narrow-Role Width remain unproved.** This note checks the starting reductions, the changed quantifiers and the maximum contribution of the CP32 rank estimate at every intermediate depth.

Starting revisions were Astra ab3b9e2254190dfd74c034d265cd246c7639e068, Dot-3 5b1de7d4c2a9a4aef73f31faaf0f97c9bb946ed9, Dot-1 08890e18a9039176964d02d492171f9560f5a217, Dot-2 c43453b6220523b0ede9be32c18bb6849b61f45c and Grok 02608ab3b22116892de8d1c510f055d47477b3f9.

## 1. Quantifiers at the start of the contradiction

Suppose EH fails and choose a minimum-order bad target $H$. Its vertex deletion has EH. Use the fixed finite horizons of [CP16 §1](astra-cp16-local-scale-lift-test.md) in both orientations, including all intermediate shapes and the required starting powers. The external input is [Cinna Davis's relaxed lift theorem](https://itsdavis.com/solved-conjectures/results/erdos-hajnal-lifts/free-lifts/), following [Huang, Zhou and Zhou](https://arxiv.org/abs/2611.01963). Only the forcing theorem is used. It supplies no existence of a physical lift in the bad class. Pick a subclass by finite exclusions with minimal present list among those still failing EH. Thus any present type on the list has an omission exponent **within this class**. The powers used in CP16 are present by the substitution theorem. Iterative lift forcing yields a present unliftable index for either orientation as there. Take the horizon at least $|H|$ so a smallest absent $H_0$ and its vertex deletion also give the CP30 input. All choices of this class precede both optimizations. If complementing the selected graph, complement the class and its types along with it.

For every set of parameters, let $q=s$ on [R35](astra-round35-strict-overlap-full-optimization.md) and $q=s-2\tau>0$ on [R219](https://github.com/redlydi/Erdos-Hajnal-Research/blob/5b1de7d4c2a9a4aef73f31faaf0f97c9bb946ed9/proofs/dot3-round219-energy-radius-optimizer-and-log-neutral-clock-histories.md). Failure in this class gives an $n$-vertex graph with $W=\max(\alpha,\omega)<n^{q/2}$. Uniform prior and both prices $1/W$ are feasible and give score at least $q\log n-2\log W>0$, since the radius is at most one and each R219 row entropy is at most the prior entropy. In each problem separately take the least positive order and maximize there. Compactness applies with zero prior labels restricted away. In the max-row formula deleting zero prior centers can only lower the radius, and the log-price terms are upper semicontinuous with the zero-mass convention. In the energy problem $m_i\le c_i^\sigma\le1$ controls the boundary row terms. Positive full support and positive prices follow by minimum order and finiteness of the score. Proper comparisons hold for all priors and admissible prices. One needs no minimum-size lower bound on $\eta$.

For clarity, on R35, a partition of a proper support complement and its cells, or simply any nontrivial partition of $V$ of widths $b_i$, gives
$$
 \sum b_i\log(1/P_i)\le(s+\xi)H((b_i))-\eta.
$$
Apply (2) to conditional priors with normalized old ranks, use $p y_i\le1/b_i$ and cancel the original activity term by averaging. Partition into a largest atom and its two open rows. The remaining two rank products are at most $1-M$ by appending the atom in the appropriate sign. Hence $(1-M)\log(1/(1-M))\le(s+\xi)[h(M)+(1-M)\log2]$, with $h$ binary entropy, so $M\to0$. If $p$ stayed bounded, qualitative weighted Rödl from CP16 would yield a fixed-width stock of arbitrarily small conditional radius, contradicting (3) as $s/\xi\to0$. For a vertex of mass $M$, its positive closed mass $c$ is at most $2/p$. The two-cell partition at this row gives $(1-c)u_i\le(s+\xi)h(c)$ by appending the vertex on the other side. Now $e^{-\xi}p^{-\xi}M^s\le u_i$ yields the asserted $M\le p^{-(1-o(1))/s}$. On R219 these roles are played by (219.6), the weighted Rödl comparison of R219 §2 and [CP15 (15.1)](astra-cp15-energy-atoms-and-shared-histories.md). Neither graph nor price vectors are identified across these choices.

## 2. What the separate arguments actually give

* [CP25](astra-cp25-common-apex-transport.md) gives many distinct paid spokes with the same apex. A directed cross-sign error remains compulsory on the stated diffuse samples. The common apex was sampled once.
* [CP26](astra-cp26-diffuse-flexible-obstruction.md) shows that the original energy score itself forces a diffuse flexible-coverage obstruction for balanced partitions. The field at the certified threshold is tiny. R227 atomic peeling at high multiplier does not eliminate such a threshold witness. The exact minimizer at its own value can be different.
* [CP27](astra-cp27-rooted-two-private-extension.md) achieves the literal rooted pair of private contacts and zero bias with **selected** disjoint marker banks. Its marking argument does not hold for a predetermined coloring.
* [CP28](astra-cp28-guarded-internal-transport.md) avoids external leakage and anchor violations on a broad CP16 minimizer with a different free exponent. For the disjoint replacement banks we obtain internal contacts with all guards and a joint multi-apex realization. Even with this improvement the sets of possible apices need not have proved common intersection.
* [CP29](astra-cp29-bidirectional-native-paths.md), [CP30](astra-cp30-guarded-induced-grids.md) and [CP31](astra-cp31-fixed-bank-joint-private-paths.md) work with the given banks and original R35 root caps. They do not require polynomial private widths. A sufficient missing estimate for this construction is a polynomial mass of the CP31 filtered six-tuples with $xy,xz$ both edges, on the **same** tuple. This estimate would give the original clipped product by the cap proof there and permit identical arms with zero bias. The path result alone gives no such estimate, and a different direct-edge law could suffice.
* [CP32](astra-cp32-iterated-guarded-banks.md) supplies a growing obstruction and actual anticomplete stocks assuming the lift is absent. Its depth cost can be checked uniformly as follows.

At any depth $1\le j\le h$ the guaranteed count $l_j$ from CP32 §3 is at most $(k/(k-1))^j$ and $b_j\ge1+Cj$. Even if one could take all $k^j$ leaves as mutually anticomplete, the **numerical lower estimate supplied by the floor alone** obeys
$$
 k^j K p^{-q b_j}\le \exp\{-q\log p+j(\log k-C q\log p)\}=o(1)
$$
uniformly by (16.3) and $K\le1$. This upper bound is on the guaranteed expression only. The actual sum of the ranks is not bounded above by it. Thus choosing a different stopping depth in this calculation cannot force the necessary strict excess over one. A new gain must use stronger information or less expensive bank widths.

## 3. Finite checks and first unproved step for EH

The following exact integer checks were run locally on all $2^{10}$ labelled simple graphs on five vertices with the three stated price vectors. Prices are in units with budget the maximum stable weight. They exercise the finite inequalities behind CP25, CP28 and the representative trial in CP26. They make no assumption that the test graphs are optimizers. The counts were 57,435 Hall inequalities, 496,341 capped packet inequalities, 496,341 cheaper-endpoint inequalities and 192,960 representative inequalities, all passing. The checks are reproducible with Python 3.

```python
from itertools import combinations, product

def subsets(bitmask):
    subset = bitmask
    while True:
        yield subset
        if subset == 0:
            return
        subset = (subset - 1) & bitmask

n = 5
edges = list(combinations(range(n),2))
V = (1 << n) - 1
labels = [[i for i in range(n) if (s>>i)&1] for s in range(V+1)]
hall = bills = mixed = flex = 0
for mask in range(1<<len(edges)):
    N = [1<<i for i in range(n)]
    for bit,(i,j) in enumerate(edges):
        if (mask>>bit)&1:
            N[i] |= (1<<j)
            N[j] |= (1<<i)
    rows = [sum(1<<x for x in range(n) if N[x]&s) for s in range(V+1)]
    packets = [s for s in range(V+1) if all((N[i]&s)==1<<i for i in labels[s])]
    for w in ([1,1,1,1,1],[1,2,3,5,8],[4,2,1,2,3]):
        W = [sum(w[i] for i in lab) for lab in labels]
        R = max(W[j] for j in packets)
        for J in packets:
            if W[J]==R:
                for U in packets:
                    assert W[U] <= W[J&rows[U]]
                    hall += 1
            for I in packets:
                charge = sum(min(w[x],W[N[x]&I]) for x in labels[J])
                assert W[J]+W[I]-charge<=R
                bills += 1
                charge2 = sum(min(w[x],w[y]) for x in labels[J] for y in labels[N[x]&I])
                assert W[J]+W[I]-charge2<=R
                mixed += 1
        for C,D in [(3,12),(5,10),(10,20)]:
            if C not in packets or D not in packets:
                continue
            for i,j in product(labels[C], labels[D]):
                Q = (V & ~(C|D)) | 1<<i | 1<<j
                for J in subsets((C|D)&~Q):
                    if not (N[i]&(1<<j)) and (rows[J&C] & (J&D)):
                        continue
                    for K in packets:
                        if K & ~Q:
                            continue
                        value = (W[J&C] if K>>i&1 else 0)+(W[J&D] if K>>j&1 else 0)
                        assert value<=R
                        flex += 1
print(hall,bills,mixed,flex)
```

At the EH level, after fixing the horizon, owner and actual unliftable type, the missing physical assertion is the existence of some tuple of that type and a **single** allowed vertex having a distinct neighbor in every corresponding replacement bank while missing all anchors. Disjoint banks enforce injectivity. This would contradict the selected absence. Neither separate contacts nor an upper bound on the number of covering vertices reduces that number to one. An alternative would be a strict excess of the actual summed rank over the available rank on a common stock. The audit above identifies why the present estimates do not give it. No positive fixed $\delta(H)$ has been derived.
