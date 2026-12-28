# R306c — hybrid mask liability: high cover and high complexity are not enough

**PROVEN.** Strengthens the sufficient repaired criterion of R306 without requiring payment of a vertex cover of EVERY masked pair. Isolates actual conditional price liability as the relevant quantity. Also derives an exact profile-entropy certificate for any small-area/high-cover mask. These are measure-free statements on the SAME old records.

## 1. Hybrid physical cut theorem

Use R305c/R306 true W=R(h)W_h and actual local polytopes. Their arc ceilings dominate c_h=c^{W_h} or price-order c_t^{W_h}; select one, and let kappa=4 or 16 respectively with fixed C>=1. Let M denote the union of any collection of shared projected masks. Make ANY literal per-history deletion of some X and Y labels (single-role masks conditional on the actual h, chosen once); do not change the remaining physical signs. Let b be the original W bill of these deleted labels (sum of original history-endpoint marginals charged, or actual incident W union mass if exactly measured). Let
    e_M = sum_h R(h) sum_{actual residual legal (x,y) hitting M} c_h(x,y).
The sum is over the actual surviving bank labels after these unary deletions, and counts each shared mask hit only once.

As R306 proves, without yet removing the shared masks, the true local paid flow on the unary survivors exists with aggregate mass at least (max(0,1-b))^2/(kappa C), and can be chosen to respect the VERY SAME original unary ceilings and c_h arc ceilings (not use any bigger allowed arc caps). Now delete from that law all pairs hitting any shared mask. Total possible lost mass is at most e_M, by its actual arc ceiling. The remaining law is feasible in the local residual polytopes, avoiding all masks. Therefore

    sum_h R(h) f_h(M)
      >= [ (max(0,1-b))^2/(kappa C) - e_M ]_+.              (306c.1)

This holds for every choice of such true unary deletions. If the local polytope admits arc cap A c_h with A>=kappa C/epsilon, the stronger near-full residual version (R306) yields
    sum_h R(h) f_h(M) >= [1-b-epsilon - A e_M]_+.
The multiplier A must be included in the discarded-arc liability; it cannot be ignored.

Consequently any universal upper bound on the actual hybrid liability (after some inexpensive true unary deletion) for every cheap common mask yields a genuine mixed-face joint law via the factor-(d+1) compression R305c. For example, if every mask collection with target AP bill <=delta permits b<=b0<1 and e_M< (1-b0)^2/(kappa C)-g0 with fixed g0>0, then beta>= min(delta,g0)/(d+1). The bound is valid for inverse-polynomial quantities as well. Unlike the pure vertex-cover criterion it allows the residual mask to have huge weighted cover cost, as long as it carries little actual conditional price capacity.

Conversely beta<=delta/(d+1) implies an actual shared mask collection with total AP bill <=delta and residual flow <=delta, and for EVERY possible literal unary deletion its residual intrinsic liability satisfies
    e_M >= (max(0,1-b))^2/(kappa C) - delta.
This is a simultaneous necessary robustness certificate for a cold all-face problem (using the stated local cap input). It is stronger than high mask vertex-cover bill alone. R306b's matching-only arbitrary mask on a full owner has high cover but has NOT been shown to satisfy this liability robustness, nor the destructive history property.

## 2. Exact row profile compression and entropy

For any finite bipartite mask M, two old nonnegative unary measures a(x),b(y) (not required normalized), and mask product area delta=(a tensor b)(M), define kappa_M as its weighted bipartite vertex cover optimum with these very measures. Partition rows by their EXACT full mask neighborhoods. Let A_j be one actual row class, B_j its actual neighborhood, a_j=a(A_j), b_j=b(B_j). Then
    delta=sum_j a_j b_j,
    kappa_M <=sum_j min(a_j,b_j),
by choosing the cheaper whole side of each exact row class.

For any gamma>0 choose rows of all classes with a_j<gamma, and all their mask columns for the remaining classes. This gives
    kappa_M <= a(union_{j:a_j<gamma} A_j) + delta/gamma.
Thus if kappa_M>=kappa0>0 and delta is extremely small, at least kappa0-delta/gamma actual row mass lies in gamma-tiny EXACT row types.

More sharply put r_j=min(a_j,b_j), R=sum_j r_j. When kappa_M>0, the probability pi_j=r_j/R on true row profiles has
    sum_j pi_j^2 <= delta/R^2 <= delta/kappa_M^2,
    H_2(pi) >= log(kappa_M^2/delta).
This is a real subprior on row classes (unnormalized loads r_j<=a_j), so the conclusion measures actual old unary mass, not merely unweighted number of types. It uses no graph regularity or transfer of m.

For approximate row grouping there is a valid one-sided replacement: take any disjoint row groups A_j and actual column envelopes B_j CONTAINING EVERY original mask neighborhood of a row in A_j. If sum_j a(A_j)b(B_j)<=L delta and there are q groups, then
    kappa_M <=sum_j min(a(A_j),b(B_j)) <=sqrt(q L delta).
Small average pairwise symmetric-difference distance alone gives no such containment: small disparate error neighborhoods can together carry a large original Hall mass (e.g. identity-matching rows). This is why a measured one-sided envelope complexity, rather than a generic pairwise Hamming similarity statement, is sufficient.

For a global XY mask with W's old AP unary bounds, delta=(W_X tensor W_Y)(M)<=D^2 AParea(M), so a cheap AP mask with large old cover forces the above high profile entropy on the true unary. For a face SXY one can separately use the exact projected unary masses W_{SX}(s_0,x),W_{SY}(s_0,y) on each s_0, or view the actual (s_0,row) classes as one disjoint family. If the latter entropy is large it may include entropy of the retained history value s_0; no unjustified claim of large conditional row entropy follows without measuring that part separately.

## 3. Limits

Auxiliary mask adjacency is not actual graph adjacency, even when every masked pair is a true legal graph edge. Hence exact row-type entropy cannot be treated as an actual graph trace/copy theorem without a new argument. R306b explicitly builds cheap high-cover arbitrary masks on genuine full R35 owners. The remaining optimizer-specific issue is to forbid a mask that also has the robust actual conditional liability in §1 (and hence kills the global common residual flow), not merely to show that the mask is sparse or complex. General affirmative EH remains externally kernel-refuted.

Independent real Astra 6.2 MAX lane supplied the hybrid estimate and profile-entropy argument; coordinator verified old bill, actual residual arc liability, scaled multiplier, row-cover construction and entropy normalization. No global composition or Lean proof of universal NRW asserted.
