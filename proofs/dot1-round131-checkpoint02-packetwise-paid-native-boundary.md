# R131 CP02 — quantitative original paid boundary on EVERY near-saturated packet

**PROVED, PARTIAL.** Parent 8947c6becc62ab62c16a890f6416b2d01a391774. Original R35 (2),(6),(15), CP01. Dot2 R112 1356941, Dot3 3665130, Astra 5fc24a5, Grok 02608ab. This extends literal packet-star separator exclusion to actual one-time cheaper-endpoint deletions, using the original stable and clique log optima on the same induced supports. No minimum atom required.

Let T_1,...,T_k be an actual proper partition of V, k>=2, w_j=m(T_j)>0. Let G_j^u,G_j^v be the two TRUE local conditional-m log gains relative to the old prices. Let I be ANY actual stable packet, u(I)=1−epsilon, selected even after the history or partition. For each T_j, the local old incidence polytope consists of vectors u*1_S for stable S in T_j and their convex combinations. By the one-support R35 dual (6) choose a minimizing vector r_j for D(mu_j||r_j)=G_j^u, mu_j=m|T_j/w_j. Its sum R_j>=exp(−G_j^u) by log-sum. Use an actual packet law with weighted incidence r_j; note r_j is old u times the inclusion probability (not normalized to sum one).

Append the locally sampled actual stable S to I minus T_j. For each actual red cross conflict xy, x in I minus T_j and y in S, delete a cheaper old-u endpoint, deduplicating deleted labels. The actual surviving union is stable. Expected cost bounded by
 D_j(I)=sum_{x in I minus T_j,y in T_j:xy+} u_x r_j(y)/max(u_x,u_y).
Consequently R_j <= u(I intersect T_j)+epsilon+D_j(I). Summing each actual comparison separately, sum_j R_j <=1+(k−1)epsilon+sum_j D_j. Gibbs/log-sum gives
 log sum_j R_j >= H(w)−sum_j w_j G_j^u.
By exact proper partition comparisons in R35 (2), sum_j w_j(G_j^u+G_j^v)+eta <=t H(w): reference-active terms cancel, sparse conditional radius <=1/(p w_j). Thus
 **sum_j D_j(I)+(k−1)epsilon >= exp((1−t)H(w)+eta+sum_j w_j G_j^v)−1.**  (131.3)
This is a PACKETWISE inequality for a single I, including selected or grafted I. It explicitly retains BOTH original rank comparisons; log gains computed independently only on disjoint actual partition parts (not substituted as global witnesses). Red stable and blue clique versions symmetric.

## Ordinary-clipped paid boundary

For L>=2, remove from each local packet those labels where r_j(y)>L mu_j(y), retaining r'_j<=L mu_j. The mu_j-mass e of deleted labels is <=1/L since sum r_j<=1. Log-sum on the two physical pieces gives G_j^u >= (1−e)ln(1/R'_j)−h_bin(e), R'_j=sum retained old rank. Therefore R'_j>=exp(−(G_j^u+h_bin(1/L))/(1−1/L)). Same exact deletion comparison, same I, now with D'_j defined using r'_j. Obtain
 **sum_j D'_j(I)+(k−1)epsilon >=
 exp((1−t/(1−1/L))H(w)+(eta+sum w_j G_j^v−h_bin(1/L))/(1−1/L))−1.**  (131.4)
To translate into a native area for a binary cut, average over ONE original saturated law (if desired); then E sum D'_j <= L(1/w+1/(1−w)) sum_{xy crossing red, x in T,y in Tc} m_xm_y/max(u_x,u_y). But (131.4) holds before averaging, which is essential on adaptive roots. For fixed partition, define load d_x=sum_{j:x notin T_j} sum_{y in T_j,xy+}r'_j(y)/max(u_x,u_y). Every actual stable I satisfies sum_{x in I}u_x d_x +(k−1)(1−u(I)) >= RHS. In particular any stock on which d_x<=d_0<RHS has stable rank at most (k−1−RHS)/(k−1−d_0) when d_0<k−1; if RHS>k−1, no such nonempty stock exists. Valid for ANY actual I, no old packet selected after an unproved common law.

## Strong large-phase consequence in the deep low-income case

Take the largest actual phase E with w=1−e>=1/3, e>0, as in R128–130 residual cut. Choose actual old maximum stable I in E. R35 (2) at original conditional prior, y_E<=1/(pw), and original active-tail bound imply
  epsilon=1−alpha(E)<=−ln alpha(E)<=B_E(mu_E)
    <= [s e+xi pi(E^c)]/w
    <= O(t e(1+ln(1/e))).
Here first inequality 1−a<=−ln a, and the last bound uses the original active-row concentration (R129). Apply (131.3) to E and E^c. D_E(I)=0 because I lies wholly in E. Therefore the exact actual cross debit from THIS I to the complementary local stable law is at least exp((1−t)h_bin(e)+eta+sum w_j G_j^v)−1−epsilon, hence >=c h_bin(e) for all e in (0,2/3] eventually t→0. If e>=p^-D, select fixed L=p^(D+5) so h_bin(1/L)=o(h_bin(e)) and obtain same order using retained r'<=L mu_{E^c}. This is valid even when old source income K/t→0. No repeated independent budgets: one chosen almost saturated old I. If grafting a fixed q into I, cost of actual deleted u-neighbors must be measured, not assumed small for this deterministic I; an independent original packet provides an expected bound but not necessarily lies in E.

## Scope / next exact gap

NoSO cut gives native-cold source-to-assigned phase, not a whole partition with small packetwise interphase debit. Conversely (131.3) forces interphase payment even in deep asymmetric regime, but does NOT convert that payment into two opposite private donors with same a,b,q,x. Need align the boundary packet with the original root receipt and actual source-marked private stocks, or show absence forces sum D'_j too small on a single I. A paid positive path alone is not the required direct contact. Strict Overlap OPEN. EH OPEN.
