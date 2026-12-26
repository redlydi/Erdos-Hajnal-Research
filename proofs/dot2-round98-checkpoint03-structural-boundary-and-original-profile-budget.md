# R98 CP03 — a genuine profile budget, and the structural limit of matching-cut rerouting

**PARTIAL.** This checkpoint identifies an original-budget contradiction with no restriction on s log p, and establishes why the cycle bypass in CP01 cannot be promoted to arbitrary prime H solely by adding auxiliary roles. It is not a universal placement theorem.

## 1. One shared native budget for disjoint or bounded-overlap physical profiles

Work in the original hard sparse R35 LOG, m positive probability, sparse red rows m(N(x))<=1/p, M=max m<=p^{-(1-o(1))/s}, s,xi->0, K=e^{-xi}p^{-xi}, and original stable/clique feasibility budgets 1, hereditary alpha_u(S) omega_v(S)>=K m(S)^s on all actual S. The old matched saturated stable-packet law has u_x Pr(x in packet)=m_x. Let E=N(a), X=V\N[a]. Suppose E is partitioned into real profile cells Q_i, each q in Q_i having exactly N(q) intersect X=P_i. P_i may be empty; ignore empty Q_i. Let the physical exterior overlap load be L=sum_i m(P_i) (not the mass of the union). Assume L<=p^A for fixed A, and E admits r<=p^C actual stable colors for fixed C. Then

m(E) <= r (2/K)^{1/s} (3/p)^{1/s-1} (L+2/p)
     = p^{-(1-o(1))/s}.

In particular E cannot be an ordinary polynomial-width neighborhood. The disjoint profile case L<=1 is immediate. More generally the theorem permits overlap whenever the weighted multiplicity is polynomial; no atom-size lower bound and no bound on s log p is needed.

Proof. For ANY actual stable S, append it to each old saturated packet after deleting N[S]. Feasibility gives u(packet intersect N[S])>=u(S). Taking expectation under the ORIGINAL packet law gives u(S)<=m(N[S]). Fix an actual stable color J. Put Q_i^J=Q_i intersect J, m_i=m(Q_i^J), z_i=m(P_i). For every subcollection I of indices, the union of Q_i^J is stable, and its actual closed neighborhood is contained in the union of those cells, union of P_i for i in I, E\J, and {a}. Thus
sum_{i in I} u(Q_i^J) <= sum_{i in I}(m_i+z_i)+d,
d=m(E)+m_a<=2/p eventually.
This inequality does not need disjoint P_i: bounding the mass of their union by sum z_i suffices. Set d_i=[u(Q_i^J)-m_i-z_i]_+. Take I containing all positive d_i; then sum_i d_i<=d, a single budget for the entire stable color, independent of profile count. From the hereditary original rank floor, stable Q_i^J has u(Q_i^J)>=K m_i^s since omega_v<=1. Since m_i<=1/p, eventually m_i<=K m_i^s/2. Hence (K/2)m_i^s<=z_i+d_i. Each z_i<=1/p by the literal profile of any q in Q_i. Therefore max_i(z_i+d_i)<=3/p and sum_i(z_i+d_i)<=L+2/p. Raising to the power 1/s>1 gives
sum_i m_i <= (2/K)^{1/s}(3/p)^{1/s-1}(L+2/p).
Sum over the actual stable colors, obtaining the assertion. Taking logs, fixed A,C contribute O(log p), whereas the main term is -(1-xi-o(1))log p/s. This is a strict original contradiction to a warm E. QED.

The two structural prerequisites (bounded physical profile overlap load and polynomial stable coloring) have NOT been established from a general failure of cyclic compatibility. In particular neither is implied just by absence of a joint common apex. The old-price budget itself is a collective one, not independent spending at every thin cell.

## 2. Why the actual cycle contradiction cannot cover arbitrary H by matching-cut methods alone

A matching cut is a nontrivial partition with the cross red edges forming a matching. If an actual H crosses such a partition in an ambient graph then it has a matching cut. If H has no matching cut, any induced H in a graph assembled from two H-free pieces along a matching cut is entirely within one piece, a contradiction. This remains true inductively for any finite sequence of these assemblies; auxiliary unselected guard vertices do not change the induced crossing degrees. The corresponding blue assertion follows by complementation.

There exist fixed prime graphs with no matching cut in EITHER orientation and with min degree and min codegree at least 3. Here is a quantitative existence proof, not a random-choice assumption on H. On h=64 vertices choose all bits independently fair. For a fixed side A of size k<=h/2, each vertex of A has <=1 red neighbor outside with probability (h-k+1)2^{-(h-k)}, independently over vertices in A. This is a necessary condition for a red matching cut. For either sign, union bound over k and all A gives at most
  2 sum_{k=1}^{32} [64*65*2^{-32}]^k.
This is < 0.000002. A specified nontrivial module A of size k (2<=k<=h-1) has probability 2^{-(k-1)(h-k)}, since for each external label all its bits to A must agree. Set r=min(k-1,h-k). Then (k-1)(h-k)>=31.5r, and binomial(h,k)<=64^{r+1}. At most two k correspond to each r. Total module probability is bounded by
  128 sum_{r>=1} [64*2^{-31.5}]^r < 0.000003.
Finally probability of min degree or min codegree <3 is <=128(1+63+binomial(63,2))2^{-63}<10^-12. Combined bad probability <1. Fix any graph in the complement of the bad events. These are legitimate fixed H, not varying forbidden types.

Consequently even a universal theorem for matching cuts, with all subdivision returns of the particular form CP01, is not a proof for arbitrary H. CP01's second representation has an actual degree-2 intermediate vertex, which also cannot serve this H or its complement. This explains a genuine architecture limit, NOT a counterexample to R35. A new native structure that can pay branching/multiple cross roles, or a wholly different rank descent, is necessary.

## 3. Cross-color bottleneck in precise matching-capacity terms

Let disjoint actual stable packets A_i,B_i for i=1,...,d have original endpoint costs u. Suppose the required same-color edge across the two blocks admits fractional matching of mass f_i>0 with original u endpoint capacities. Independently sample one edge from each normalized matching. For an unwanted cross-color red pair between the endpoint in A_i or B_i and one in A_j or B_j, its probability is at most the corresponding sum u_xu_y/(f_if_j), by the genuine respective one-coordinate caps and the independent draws across different matchings. Therefore if the sum of those bounds over all forbidden cross-color pairs is <1, one simultaneous physical colorful induced matching exists (within-block and across-block forbidden pairs included). In particular if total unwanted weighted area is S, then f_i>sqrt(S) for every i suffices. With no colorful matching, some color necessarily fails that threshold. Weighted vertex-cover dual gives a cheap real cut in that color. It need not be the same color for all pairs of blocks. This is why a plain Ramsey argument across the missing-color graph yields only logarithmically many mutually anticomplete blocks; when packet rank is p^{-o(1)}, log p alone does not force the original budget to exceed 1.

Audit: descent lane established the disjoint case in §1; coordinator extended to polynomial weighted multiplicity by replacing disjointness with the exact sum bound. The derivation uses the full original matched packet law, all actual vertices and the original hereditary floor. Structural obstruction and colorful threshold checked directly, independently derived by glue/rank lanes. No claims of full optimizer counterexample. Dependencies R35 (56fa40b); R98 CP01 (52e83d70611cfb94d5c5f53667afeb83d93e4d9d); R98 CP02 (f7ba741d60a92e49a8a3111c57b87bce834c87d3); R97 final (b006055f7afbddb2a3923492b7a5d991d42860d1).