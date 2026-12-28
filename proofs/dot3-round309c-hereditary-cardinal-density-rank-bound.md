# R309c — hereditary cardinal rank-density bound on the same true selected owner

**PROVEN.** A consequence of R308d/R309's original min-atom normalization and the full proper-support comparisons with arbitrary trial prices, giving an unweighted rank inequality for every actual proper induced subset. This controls the direction of the n,p relation but does not furnish the needed opposite cardinal bound.

Retain the selected true full original R35 owner V of order n, original p,m with m_min>=a_p/n and a_p=p^{-o(1)}. As in R309, the actual sparse orientation's maximum CARDINAL degree is <=n/(a_p p). Let T be any actual nonempty proper induced support of cardinal k. Trial prior nu_T uniform, and trial constant stable/clique prices 1/alpha(T), 1/omega(T) are feasible on this actual graph. The original full proper-support condition therefore gives
    0 >= s log k - log(alpha(T)omega(T)) - xi log y_T(nu_T),
so
    alpha(T)omega(T) >= k^s y_T(nu_T)^(-xi).

By actual inherited cardinal maximum sparse degree and singleton atom 1/k,
    y_T(nu_T) <= min{1, max(1,n/(a_p p))/k}
               = min{1,n/(a_p p k)}
late (p<=n and a_p<=1). Hence

    alpha(T)omega(T) >= k^s max{1,(a_p p k/n)^xi}.             (309c.1)

This holds for EVERY actual proper induced support, not just ordinary-mass broad ones, and uses no rank transfer or AP assumptions. Taking k=n-1 and using alpha(G)omega(G)>=alpha(T)omega(T) yields the full actual unweighted graph inequality
    alpha(G)omega(G) >= (1-o(1)) n^s p^{(1-o(1))xi}.           (309c.2)
There is no use of full-support score nonpositivity (which would be false); the one-label deletion is a genuine proper support.

For the explicit exterior C7 construction G_* on n_*=m_ext^a with alpha omega<=3m_ext^13, the selected actual G is an induced subgraph of that graph. Thus
    s log n + (1-o(1)) xi log p <=13 log m_ext+O(1).
Dropping the nonnegative radius term gives, under the specific R308 interval s>=14/a,
    log n <= (13/14) log n_* + O(a).

In particular the selected owner in that selection interval is necessarily exponentially smaller than the exterior host's full cardinality. One cannot justify a lower p from the exterior uniform row-count BOUND O(n_* m_ext^-7) by arguing that n_selected is almost n_*: this inequality goes in exactly the opposite direction. It does NOT prove that the actual selected rows attain the exterior upper bound, or that its p is small. A much stronger internal sparse-degree property of selected induced supports would be needed. No lower bound log p>=c s log n has been obtained.

Independent retained Astra 6.2 MAX lane derived (309c.1) using the literal uniform subset trial and original cardinal degree bound; coordinator checked the proper-support requirement, singleton term and full n-1 monotonicity, and the explicit exterior-size implication. No universal NRW theorem or new Lean formalization asserted; general EH is externally independently kernel-refuted.
