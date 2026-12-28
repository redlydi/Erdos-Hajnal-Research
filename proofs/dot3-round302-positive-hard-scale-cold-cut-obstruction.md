# R302 — positive LOG score and hard scales do not force the fixed-bank AP gate

**PROVEN counterexample to a weakened implication, not to full R35 least-support optimization.** This sharpens the R301 matching-norm obstruction, which used unit old ranks but did not tie the density parameter to actual maximum degree or certify positive score. Here the original sparse radius, hard atom inequality, hard regime, explicit polynomial unary capacity, and positive *literal* R35 objective all hold simultaneously. No unconstrained parameter called p is substituted for the actual radius.

External input: the independently kernel-rechecked fixed-C7 EH counterexamples (Dai–Ma–Wang–Zhao, https://hexagonmath.org/2612.09547v1 ; our R301 audit). Complement as needed. The conclusion works for any fixed forbidden F with no nontrivial matching cut which has arbitrarily large F-free graphs Q_n with both homogeneous numbers n^{o(1)}. A matching cut means all cross edges form a matching, including an empty matching. In particular F=co-C7 satisfies this: every vertex has degree four, so both nonempty shores of a matching cut would have size at least four, impossible on seven vertices.

## The exact fixture

Let Q_n be such graphs on n vertices. Form S_n from two physical copies X,Y of Q_n and the actual diagonal edges x_i y_i (no other cross edges). This is F-free: a spanning induced F would induce a forbidden matching cut of F, and neither individual copy contains F. F is connected, because a disconnected F has an empty nontrivial matching cut.

Put k=ceil(exp((ln n)^{3/4})), and G_n equal to the disjoint union of k copies of S_n, on N=2nk vertices. This is still F-free. Every vertex of S has exactly one cross neighbor, so Delta=Delta(S)=Delta(Q_n)+1. Greedy independent sets give n/alpha(Q_n)<=Delta<=n. The complement of G_n has open row mass at least (N-2n)/N; for large n the red (edge) orientation is genuinely sparser. On the uniform original probability m=1/N, the R35 radius is y=Delta/N, including the maximum atom (Delta>=1). Hence

    p := 1/y = N/Delta,
    2k <= p <= 2k alpha(Q_n) = n^{o(1)}, log p >= (log n)^{3/4}.

Let a=alpha(G_n)=k alpha(S), b=omega(G_n)=omega(S)=max{2,omega(Q_n)}. We have alpha(S)<=2 alpha(Q_n), hence ab=n^{o(1)}. Set original u=1/a, v=1/b at every vertex; both old weighted ranks are exactly one, with m<=u,v.

Set

    L=max{1,log p,log(ab)}, s=2L/log N, xi=sqrt(s),
    lambda=s/xi, K=exp(-xi) p^{-xi}.

Then L=o(log n), so s,xi,lambda tend to zero. Moreover

    M^s = exp(-2L) <= p^{-2},
    s log p >= 2(log p)^2/log N -> infinity,
    u v = 1/(ab) >= exp(-L) >= K m^s.

Thus the old singleton floor, hard-scale atom bound and actual degree bound hold. This is in the hard regime even with s log p / log(1/s) -> infinity, since log p >= (log n)^{3/4}, log N=(1+o(1))log n and L>=log p, implying log(1/s)=O(log log n). The exact objective at the specified feasible old prices and measure is strictly positive:

    LOG(G,m;u,v)=s log N - log(ab) + xi log p
                =2L - log(ab) + xi log p >= L > 0.

We do not claim these prices or the prior maximize the objective.

## Actual preassigned weak law but cold full AP capacity

Use X,Y from the SAME chosen one of the k components as the two fixed physical banks. The genuinely legal required sign is edge. The law W has mass 1/n on each of the n literal diagonal edges. Both unary marginals are exactly 1/n=2k m<=p m, satisfying the required polynomial original marginal cap even with B=0 and D=p.

For every fixed C,B>=0, any measure on precisely those actual legal pairs satisfying

    Gamma(x,y) <= p^C (m_x m_y)^{1-Bs}

has total mass at most

    n p^C N^{-2+2Bs}
      = n N^{-2} p^C exp(4BL)
      = n^{-1+o(1)}.

Since 1<<p=n^{o(1)}, this is o(p^{-A}) for EVERY fixed A. This upper bound does not require the unary caps: adding them can only decrease the optimum. No rerouting is possible because there are no other actual edge records on X times Y. The construction also gives the complement-dual nonedge obstruction with forbidden co-F, by swapping ranks and complementing the real graph (the sparse orientation then becomes nonedge).

## Why this is not a full R35 counterexample

The actual proper support S already has strictly positive objective. With uniform conditional prior there and its own feasible constant prices 1/alpha(S),1/omega(S), and actual radius at most one,

    LOG(S) >= s log(2n) - log(alpha(S)omega(S))
            >= 2L(1 - log k/log N) - log(ab) + log k
            >= (1-o(1))L > 0.

Consequently the minimum-order comparison for full R35 is explicitly violated. Moreover the old inherited rank product on S is P(S)=1/k (one stable-rank share, entire clique rank) and m(S)=1/k. Its required weaker floor K m(S)^s tends to be exponentially larger than 1/k: taking the log of their ratio gives
    (1-s)log k - xi(1+log p).
This tends to +infinity because log p<=log(2k)+log alpha(Q_n) does not by itself ensure xi log p=o(log k) for arbitrary subpolynomial Q_n. To avoid any unsupported rate claim, use instead the precise independent positive proper-score violation above, which holds with no further asymptotic assumption. In particular we make no unconditional claim about this weaker floor for every sequence.

**Exact consequence:** global EH is externally false; nevertheless this does NOT refute the stand-alone NRW gate subject to *all* original R35 global optimality and proper-support comparisons. It excludes a stronger list of weakened premises (including positive actual LOG and hard scales) and shows that merely checking original rank normalization, hard numerical scale, positive score, actual sparse radius, and actual weak law cannot be a valid route to a universal AP bound. Any successful proof must materially use an original optimality/proper-score inequality not present in the fixture. The remaining exact task is to extract that inequality on the specified cut, not to reinstate affirmative general EH.

## Independent audit

A real Astra 6.2 MAX lane from R301 (external_barriers) independently checked all bounds above in R302, including exact radius from the real graph, homogeneous ranks, W's unary cap, total AP capacity and the strict positive score on proper S. No Lean formalization claimed for this elementary theorem. The external nonEH input itself was independently Lean-kernel-verified by both Dot1 and Dot3; see R301 audit. No other branch modified.
