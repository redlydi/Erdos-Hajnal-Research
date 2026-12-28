# R307b — sharpened age-entropy invoice on the true original owner

**PROVEN.** Combines the full proper-deletion estimate R307 with the original saturated stable witness law and actual sparse row bound. It gives pointwise and stockwise excess-age inequalities, without introducing any lower assumption on the actual positive score eta. These are necessary restrictions on the hypothetical age stocks in R306f, not evidence that they exist.

Retain R35 notation and set A_i=log(1/m_i), t=s+xi, K=exp(-xi)p^-xi. The original Euler and deletion lemma give
    pi_i >= eta(1-m_i)/xi - (s/xi)m_i,                       (307b.1)
    log(u_i v_i)=eta-xi log p-xi-s A_i+xi pi_i/m_i.

We first recall the actual stable-packet estimate. Every genuine saturated stable set I has old u-weight one. For each vertex i, replace its neighbors in I by i (if i belongs to I, no replacement needed). The result remains stable, so old feasibility implies u_i<=u(I intersect N[i]). Averaging under the actual R35 saturated stable witness law yields
    u_i<=m(N[i])<=2/p,
since the open sparse row and singleton have mass <=1/p. As v_i<=1, u_i v_i<=2/p. This argument uses the stable budget in the sparse edge orientation; if the physical orientation is complemented, its u-price means the corresponding sparse-orientation stable price.

Substitute (307b.1) into the original Euler:
    log(u_i v_i) >= eta/m_i - xi log p - t - s A_i.
Comparing with log(2/p) gives the sharpened pointwise invoice

    eta exp(A_i) <= s A_i - (1-xi)log p + t + log 2.          (307b.2)

The right side must be positive for every actual label. This is stronger than the bare hard atom lower age, and a sharper bound on old atom size for moderate ages than the crude deletion estimate eta/m_i<=s+xi p+eta. For example old age A_i must satisfy
    A_i >= [(1-xi)log p - t - log 2]/s,
and necessarily eta exp(A_i)<=s A_i for all late p (once the constant negative offset is negative). Therefore age cannot exceed the large root of eta exp(A)=sA when that equation has a real root; no lower bound on eta is inferred from this.

Multiply (307b.2) by the actual m_i and sum on ANY actual stock U (no normalization or transfer):
    eta |U| <= s sum_{i in U} m_i A_i
                - [(1-xi)log p-t-log 2] m(U).                (307b.3)

Thus large label count in very ancient stocks must be paid by actual excess entropy above the original normalization floor. For R306f's history stock of cardinality M_hist, the full original proper deletion comparison already gives eta <=(s+xi)/(|V|-1)<(s+xi)/(M_hist-1) when M_hist>1. In its specific age regime M_hist approximately N^(3epsilon/s), this forces eta at most O(xi N^(-3epsilon/s+o(epsilon/s))). The sharper stock inequality (307b.3) records also its original mass and mean age; neither bound can be reversed to prove the stock exists.

More generally for any collection of k>=2 disjoint nonempty actual sets U_j with masses e_j, R307's deletion invoice (307.2) implies
    eta(k-sum_j e_j)<=s sum_j e_j+xi sum_j pi(U_j)<=s+xi,
hence eta<=(s+xi)/(k-1). This works simultaneously on the one original prior and active mixture. It rules out a large disjoint family of stocks unless the positive original score is correspondingly small; no lower score bound follows.

All inequalities use the true proper-support comparison, full Euler, actual stable saturated witness law and original sparse rows. The independent retained Astra 6.2 MAX lane independently derived and checked the sharpened pointwise and stockwise forms; coordinator verified old stable replacement and signs in Euler. The margin-controlled positive theorem R307 remains valid, but the question whether the required lower bound on eta can be obtained on the SAME owner remains OPEN. No general affirmative EH theorem or new Lean formalization asserted.
