# R96 CP01 — the actual all-witness cut cannot simply be cheap
Status PARTIAL, a barrier within the full original R35 assumptions, not an EH counterexample. Synced Dot1 R113 CP01 26dd3a7a74dbaefd0d7b5d7945f95e0cbb42f948, Dot3 R237 7b594b8b1c670ebc06a59b54809d9a16449003d1, Dot2 R95 final 333dc97e8b3ff90c2f34eecedca6213114515286, Astra 0190ba3f028ff06c0a81dbfc9d8ebac0b0b5d83e, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Both incoming exact minimax and fractional cut were audited PASS. The point here is to test the missing implication in R113, rather than improve its tariff constants.

Write w=u (stable) or v (clique), K=e^(-xi)p^(-xi). For real nonempty support S, original hereditary R35 gives rank_w(S)≥K m(S)^s; in fact rank_u(S)≥e^(-xi)m(S)^t using y_S≤1/(p m(S)), t=s+xi. Original prices normalized to one.

## Exact lower bound on any actual high-rank rooted hit invoice

Fix physical x, B={y≠x: pair x,y is w-compatible}, r∈[w_x,1], and ANY nonnegative fractional cover h of all actual w-compatible packets containing x of original rank >r, rooted at x (sum of h over other labels≥1). Put
  A={y in B: h_y<w_y/(1-w_x)}.
If w_x=1 the row is empty by feasibility; otherwise every actual compatible J in A can be appended to x, hence w(J)≤1-w_x. Every nonempty J has sum h(J)<w(J)/(1-w_x)≤1. Therefore rank_w(A)≤r-w_x (include empty). In particular
  m(A)≤[(r-w_x)/K]^(1/s).
For the retention choice q_y=C m_y/min(u_y,v_y) of R113 CP01, assumed ≤1, every such true cut satisfies
  sum_y q_y h_y ≥ [C/(1-w_x)] [m(B)-((r-w_x)/K)^(1/s)]_+ .
More generally the same bound holds with L in place of C if q_y w_y≥L m_y on B. No averaging, history relabeling, or special cover construction is involved. It is an obstruction using the FULL owner's hereditary floor, precisely the assumption absent from many prior small countermodels.

An independent proof uses R237 one-sign exact-source receipt on B: realize a true packet in B with incidence exactly K m(B)^(s-1)m_y, by label thinning; append x (actual compatibility automatic). The expected nonroot rank is K m(B)^s, each nonroot rank≤1-w_x. Restrict to packets of root-inclusive rank>r and scale their law by C/[K m(B)^(s-1)] to get a real fractional packing under native capacities. Its mass is at least C [m(B)-(r-w_x)m(B)^(1-s)/K]_+/(1-w_x), also a lower bound on all hit invoices.

## Consequence for the proposed R113 natural threshold
The old saturated stable law and the singleton append inequality give u_x≤m(N_red[x])≤1/p+M (average u(K∩N[x])≥u_x for every saturated K). Thus for EVERY root, B_u has mass≥1-1/p-M, and r=u_x^(1-s/8)≤(1/p+M)^(1-s/8). Since xi,s→0, M=o(1/p), ((r-u_x)/K)^(1/s)≤p^(-omega(1)). For C=p^A in CP01 (or stronger C outside hard window), every actual stable high-rank rooted fractional cover has invoice≥(1-o(1))C, uniformly over x. In particular its truncated invoice min(1,C_xu) is one, NOT o(s). The stable part of the hypothesized log-weighted aggregate small-cut criterion is at least U=sum m ln(1/u)≥ln p-o(1). It does not by itself rule out that criterion if total I=U+V is astronomically larger than U/s; no assertion for the arbitrary ultraancient log-budget imbalance is made.

For clique roots use B_v=N_red(x), b=m(B_v). Whenever b≥2/C and r-v_x≤K(b/2)^s, the invoice is at least one. Equivalently a very low threshold on a sufficiently massive real red neighborhood cannot be covered cheaply either. There is no uniform lower bound on b at every individual root, and log price can concentrate on low-degree ancient vertices.

## Implication for closure strategy
R113 CP01 is a correct necessary score inequality. What is NOT proved there is that absence of any particular mixed motif yields a fractional cut of the ENTIRE family of high-rank rooted homogeneous witnesses. This checkpoint establishes a concrete obstruction to that proposal at the natural native retention and threshold, not just another reduced countermodel. In addition R237's one common stable+clique packet through a root has a split-graph union; by itself no such record can ever contain a nonsplit fixed H. To close arbitrary H, one must use a genuinely stronger global constraint across records, or correlated masks avoiding the independent-retention cut obstruction. Do not spend the next resource on trying to construct uniformly cheap stable all-packet cuts at this scale. No strict original contradiction or universal cyclic closure established.
