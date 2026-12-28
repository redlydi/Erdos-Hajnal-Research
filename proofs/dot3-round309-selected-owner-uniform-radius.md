# R309 — selected owner's original radius and its OWN cardinal radius

**PROVEN.** On the genuine full original owner selected by R308b/d, its actual uniform cardinal radius and original weighted radius are asymptotically equal in logarithmic scale. This is a new normalization relation on that SAME graph. It does not equate either to the uniform radius of the exterior host or transfer the original positive score to a uniform prior at unchanged parameters.

## 1. Old-price comparison for actual trial subsets

Retain the selected true original full R35 owner V of order n, original m,u,v,p and lambda=s/xi. From R308d every actual atom satisfies
    m_i >= a_p/n,    a_p=p^{-o(1)}.
For every nonempty actual subset T of cardinality k, let nu_T be the uniform probability on THAT subset, not a new selected optimizer. Then
    D(nu_T||m) <= log(n/k)+log(1/a_p)
                = log(n/k)+o(log p).

Use the actual old prices on T and original R35 proper comparison (or full comparison when T=V). The original formula B_T(nu_T)>=0, dropping only nonpositive terms, yields
    y_T(nu_T)>=(e_math p)^-1 exp[-lambda D(nu_T||m)].
Consequently

    y_T(nu_T)>=(e_math p)^-1 (k/n)^lambda p^{-o(lambda)}.     (309.1)

This is an actual finite cardinal-to-radius lower bound on every true induced subset, all in the old carrier and weighted comparison. In particular with T=V, if p_unif=1/y_V(nu_V) is the uniform radius of the SAME selected graph,
    p_unif <= e_math p^{1+o(lambda)}.

## 2. Reverse comparison on the same selected graph

In its original sparse sign every open row has original mass <=1/p. Since every actual neighbor label has mass >=a_p/n, the ordinary cardinal maximum degree in that sign is <=n/(a_p p). In the uniform probability on this SAME graph this sign's maximum row mass is <=1/(a_p p); also the uniform singleton atom 1/n<=1/p (original M>=1/n and original y>=M). Therefore
    y_V(nu_V)<=1/(a_p p),
    p_unif>=a_p p=p^{1-o(1)}.

Combining,
    log p_unif / log p -> 1.                                (309.2)

No orientation equality is needed to derive the inequality: y always takes the smaller maximum row mass of the two signs together with the atom floor. Late the original sparse sign is also the uniform sparse sign if its uniform row bound tends to zero (the opposite maximum row is then close to one).

## 3. Relation to the explicit exterior sparse-degree host, and precise limit

If the selected actual graph is an induced subgraph of the particular explicit C7-free exterior host of R308c with physical sparse maximum degree D_*=O(n_* m_ext^-7), this **count** bound passes to the selected support. Thus its uniform p_unif is at least n/max(1,D_*) in that physical sparse orientation. Applying (309.2) or (309.1) with T=V gives the valid original bound

    p >= (n/max(1,D_*)) exp[-1-o(lambda log p)].

This would transfer a large sparse radius if n were sufficiently close to n_* relative to m_ext. No theorem here guarantees that actual minimum positive-order support size. In particular replacing n by n_* in the displayed bound is invalid. If n<=D_* the bound is vacuous.

For all true subsets T, (309.1) also implies that no subset of cardinality a fixed fraction of n can have both signs' uniform chosen radius much below p^-1 at fixed polynomial rate. Conversely it places no lower bound on the actual n/p relation itself. The true uniformly weighted score with old prices differs from eta by the exact Euler tilt:
    LOG(V,nu;u,v)-eta
       = -s D(nu||m) + xi(p E_nu theta-1) + xi log(p_unif/p).
These terms need not be smaller than the selected tiny positive eta. Hence even (309.2) does not establish uniform-prior positivity or full rank optimization at a uniform prior. The R308/R307 all-age margin gap remains OPEN.

The independent retained Astra 6.2 MAX lane derived the actual-subset uniform comparison and reverse same-graph cardinal degree estimate. Coordinator verified old feasibility, atom floor, the exact Euler score difference and distinction between exterior and selected graphs. No Lean formalization asserted; general EH remains externally kernel-refuted.
