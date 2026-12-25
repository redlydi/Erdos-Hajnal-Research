# R82 CP14 — Same-source gluing, cheap negative guards and actual age reentry

Status: PROVEN quantitative conditional interfaces. R35 LOG only. Dependencies CP06 b124d763cd1c3ba28b0ce4c31040d8175d2174a7, CP09 3a2f21cb369ae1bbd09cdd492f76edeb51000943, CP10 66e3d7c43138612e2bc3b3f363435fbdd8f6d5a6, CP12 93017344eab6cd5e2896525cbca160c4941e55ea.

## Common physical source, not independent apexes

Suppose actual legal laws P_j(X,H_j) share exactly the same physical X marginal b, and each law implies X lies in a genuine cofiber T_j(H_j). Draw X once from b, and draw histories conditionally independently given this SAME X, from the actual original conditional laws. The resulting P preserves all (X,H_j) laws and satisfies all their source incidences, although no between-history new signs have been asserted.

The identity I(X;H_1,...,H_r)=sum_j I(X;H_j)-TC(H_1,...,H_r) follows from conditional independence, hence at most the sum. Here TC=sum H(H_j)-H(H_1,...,H_r)>=0. For every joint history h the posterior lies in the actual intersection T(h)=intersection_j T_j(h_j), so D(P(X|h)||b)>=-log b(T(h)) by conditioning the reference. Jensen gives

E_h b(T(h)) >= exp(-sum_j I(X;H_j)).

Thus independently redrawing one additional physical label from b and accepting if in T(h) gives that lower bound on mass while preserving the original sublaw; with I sum <=C log p it is >=p^-C. Discard intersections with b width <p^-C/2 costs at most p^-C/2 in the accepted law. If b<=D m the normalized new source conditional has bound 2D p^C m. This only preserves prescribed common-source incidences, not arbitrary unmatched chords or additional constraints between histories. All-face caps on the combined histories require actual conditional face caps given X, not marginal-only input.

## Negative-only receiver gates on genuine histories

In the Bernoulli guard sampling proof CP10 choose independent role-and-label inclusion indicators, with per-role rate r_j(x), and assume the same conditional face cap with product of these rates. The sampling variance proof uses overlaps only on the same role label (distinctness of the genuine tuple remains required). Sample-wise averaged receiver law has column <=sigma; its joint (guard j, tester y) cap is r_j(x)sigma_y. For each required negative sparse-sign guard j with a proven ordinary-mass conditional cap allowing r_j=p^c m, c<1 (with slack in the variance), the probability of actual wrong sparse-sign positive edge is at most

sum_y sigma_y sum_{x in N(y)} p^c m_x <= p^{c-1} sigma(V).

Collision likewise <=max r_j sigma(V). Delete failures simultaneously across finitely many such guards; this keeps the same original physical history and native donors. This is a genuine localization to an intersection of cheap negative cofibers. It does not cover positive guards, ancient conditional guards with no ordinary cap, or an arbitrary named bank. No new positive edges inferred from the Hall tester.

## Atomic age reentry

Let M=max old atom, with M^s sufficiently small, and let a_j=M^(2^j), j>=0. Suppose a genuine wing W has sum_{x in W}r_x>=1 for r_x=m_x^(1-Bs), B fixed. Partition actual labels by a_j² < m_x <=a_j (boundary assigned consistently), all atoms covered. If every bin r-mass < a_j^s then total <sum_j (M^s)^(2^j)<=2M^s<1, impossible. Select a bin with r-mass >=a_j^s. Its old mass q>=a_j^(2Bs+s); since m_x<=a_j, throughout the actual bin 1/q<=m_x^(-(2B+1)s). The bin's normalized old conditional measure therefore has a fixed atom-power cap m^(1-(2B+1)s), regardless of whether q is smaller than every fixed power of 1/p. This recertifies age-scale old-conditional width of the same original wing. With additional old diffuse margin CP06/09 can be reapplied.

Reentry is selection of a genuine subset, not preservation of every marginal of the previous history law. Iterating increases the fixed atom exponent as a function of the number of steps. There is no proof that an arbitrary prescribed positive receiver lies in the reentered cell, or that its old rank can be paid while closing a cycle.
