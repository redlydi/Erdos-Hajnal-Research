# Round 29 — fix the common positive core first; actual neighborhood decoder

**PARTIAL.** These theorems identify a stronger joint physical coupling interface. They solve strict overlap under an explicit conditional codegree or rank-reviewable decoder condition, not under all the normalized counterexample assumptions.

## 1. Real SAME-apex exclusives (strict 110/011)

Take broad actual D with width p^-beta, beta<1, original sparse cap y=1/p, all guard-hit rates in [d_A,2d_A],[d_B,2d_B] with fixed-power lower d's, exact-one real probes in both guards. There is a history retaining constant D mass. Discard cells below sufficiently small FIXED inverse power (polynomially many cells); the occupied cells have widths >=p^-D0. Greedily choose a matching of distinct A and B indices in the actual code graph. Each selected cell removes all remaining cells meeting either incident coordinate; each such coordinate fiber lies in one actual marker neighborhood of mass <=y. Thus the chosen matching has >=p^(1-beta-o(1)) real cells.

If every actual x in these selected cells touches at most R-1 foreign selected cells, independent activation probability 1/R and fixed actual maximum stable packets produces expected stable rank >= sum alpha(C)/(eR), exceeding 1 for any fixed R>=2. (Take any fixed R, or R smaller than sum ranks by a constant factor.) Therefore for R=2 some actual x in one cell sees actual y1,y3 in two different foreign cells. Choose a from the left code of y1 and b from the right code of y3. They are the actual slots of that history. The matching ensures x misses both, y1 sees a not b, y3 sees b not a. BOTH exclusive contacts are on one true eligible apex. This argument does not supply a common y2 seeing those SAME marks and x. Dot-3's positive common-row result supplies a different joint law, so blindly identifying its guards is invalid.

## 2. A real common-core-first closure

Fix a single actual Y playing common replacement role 2; let U=N_D(Y), and A_Y=A cap N(Y), B_Y=B cap N(Y). All old exact product conditions and weak negative-default conditions must apply to the selected labels. Suppose U has p-wide width, actual relative hit probabilities from U to both A_Y and B_Y are fixed-power positive (with respect to any specified probability priors), and for some fixed eta>0 every actual marker in these two banks has

    mu(U cap N(marker)) <= p^-eta mu(U).                               (CF1)

Then the full strict 110/011 configuration EXISTS on the original labels, in the hard window too. Proof: dyadic-bin rates if needed, losing only polylog mass; one-hit probe success and physical tiny-cell cutoff as above. Greedy disjoint-coordinate matching has >=p^(eta-o(1)) actual cells; every such cell is p-wide. Rank activation as §1 produces x,y1,y3 with exact requested exclusives. Here x belongs to U, so it actually sees the preselected Y. Both marks a,b are from A_Y,B_Y, so Y sees BOTH. All four donor labels are distinct (Y not in its open neighborhood), and the other original signs remain certified. No independent postselection of Y is used.

The same proof extends to demands with a common fixed core of missed roles and residual demands identical or disjoint: first select actual common-core replacement labels, restrict each guard bank to its exact full required word on those SAME labels, let U be genuine common-positive neighborhood of the core. In the actual residual probe cells group equal profiles, and require enough distinct true neighbors in each assigned cell; weak neighbor conflicts can be paid by the old atom-cap equalized packet bound because the cells are p-wide. A sufficient condition is the fixed-power positive contact and CF1 relative to U after core conditioning, plus the same original negative-default and genuine role-hit hypotheses. This does not treat arbitrary residual overlaps or unproved internal replacement edges.

CF1 is substantive. E.g. if Y and every marker in A_Y have identical real D-neighborhoods, those markers cover all U, so this construction supplies no exclusive bits. If one artificially restricts all y1,y3 to N(Y), one also demands extra true triangles with Y (though these bits were free). Therefore cannot claim CF1 or the contact supply merely from global sparse degree and S4.

## 3. What absence of corner forces around a fixed common row: an actual neighborhood decoder

The following does NOT assume CF1. Suppose fixed real Y and genuine U=N_D(Y) have the relative hit support of §2 on both A_Y,B_Y. Choose ANY one-hit real probe history inside U, possibly after binning or on a residual actual stock. For any subfamily E of occupied real code cells forming a matching, no corner forces each actual x in their union to touch at most ONE foreign cell. Indeed two foreign cells would give exclusive arms as before and the fixed Y gives their common arm. Stable activation at probability 1/2, using fixed true maximum witnesses, gives

    sum_{e in E} alpha_u(C_e) <= 4 alpha_u(U)                           (CF2)

using old rank on the actual U, not necessarily its normalized value. No width cutoff in CF2: all touched distinct cells supply the distinct exclusive labels, and Y is outside U.

On the global actual code graph, give each occupied edge its true weight b_e=alpha(C_e). Bipartite matching LP duality yields nonnegative actual coordinate prices l_i,r_j such that l_i+r_j>=b_e at each occupied edge and

    sum_i l_i + sum_j r_j <= 4 alpha_u(U).

This is weighted vertex-cover dual (maximum weight of a matching, dual vertex capacities), NOT an unweighted cover rounded by density. Each donor cell choose an endpoint whose price >=b_e/2. Conditional on the actual occupied stock of mass w with actual code law E, that endpoint V labels a real marker whose neighborhood contains the donor. Comparing V to the probability weights proportional to l/r gives

    H(V) <= log(8 alpha_u(U)) + E log(1/b_E)
         <= s H(E)+s log(1/w)+xi(log p+1)+log(8 alpha_u(U)).           (CF3)

If the RHS is small, this compresses true positive neighborhood information around Y, not merely the original two-channel sample. The bound could be negative only if that history is already impossible.

More concretely, if every occupied cell considered has mass >=p^-D0, maximal matching's endpoints are a genuine vertex cover of the code graph. CF2 bounds matching size <=4 alpha(U)/(K0 p^-D0s) = p^o. The actual union of these at most p^o probe-marker neighborhoods covers ALL those code cells. This is a true physical neighborhood decoder for the retained stock of U.

Assume EVERY row in U hits both A_Y/B_Y with fixed-power positive fractions (after actual dyadic binning; handle all O(log p)^2 bins, not just one). For each bin perform fresh probe histories on its uncovered remainder. Each round retains a fixed fraction and drops tiny cells of total <=p^-D1+O(1) if cutoff exponent D1 chosen above all fixed probe exponents; as long as remainder is p-wide with fixed exponent, some history captures a fixed fraction of that remainder. After O(log p) rounds all except any prescribed fixed inverse-power mass of U is covered by polynomially many histories, each adding p^o actual reference labels. Thus the union of a subpower number of true guard neighborhoods covers U up to any fixed polynomial absolute error. It may still fail the **u_Y-relative** error requirement if u_Y is superpolynomially small. Even when error is rank-relative, the subpower list size can be much larger than 1/s, which matters in the next lemma.

## 4. Old-rank coupon pays marker-dependent true covers without pigeonholing a common list

Let A0 be any actual p-wide vertex class in original entropy owner and R a nearfull reservoir. Suppose there is one polynomial-sized universal collection B0 of true reference labels, and for EVERY a∈A0 a list L(a)⊂B0 of size at most ell=o(1/s), such that

    mu(N(a) \ [R^c union union_{b in L(a)} N(b)]) <= epsilon u_a,
    with fixed epsilon<1 and mu(R^c)<=p^-c.

Then this class is impossible. No common decoder list is assumed.

Proof. Independently activate each reference label with chance q=p^-Q for fixed Q larger than the polynomial count exponent +2. Keep a when every label in its own list is active. Its retention probability >=q^ell. Conditional on that event, expected active-label count <=ell+q|B0|. By weighted Markov (sum over a with its actual original mu), one outcome retains class mass >=c' q^ell mu(A0) AND has at most 4(ell+q|B0|) active labels. Their common actual covered stock W, adding R^c, has mu<=mu(R^c)+4y(ell+q|B0|)=p^-Omega(1), under ultra-hard 1/s=p^o. If outside ultra-hard use explicitly ell<=p^c1 with c1<1 (or the same requirement on W). Choose true trimmed retained class C of fixed-power-times-q^ell mass, additionally <=p^-c2 with c2>0 fixed. Whole-atom rounding is safe since q^ell=p^-o(1/s), old atoms p^(-(1-o(1))/s). For a real stable witness I_C, the actual closed neighborhood lies in W union C plus residual deviations of total mu<=epsilon u(I_C). Old matched exchange gives

    (1-epsilon) alpha_u(C) <= mu(W)+mu(C)=p^-Omega(1).

But inherited alpha(C)>=K0 mu(C)^s=p^-o(1) since s ell=o(1). Strict contradiction. Decoder list identities may vary arbitrarily with a, because random activation converts their actual union into one true common small cover. This is not a nominal graph edit.

The exact same proof with a as donor Y applies to CF2's local decoder in §3 if one can cap the count at ell=o(1/s) and residual at epsilon u_Y with a common polynomial reference list. S4 or the repeated-profile entropy bound supplies neither of these two in the full ultra-hard window. For old S4 alone, the explicit coverage estimate is ell=O(delta^-1 log(C L_a)) where delta is conditional common overlap lower ratio and L_a=mu(N(a))/u_a. One also needs conditional overlap failure o(1/L_a). Even a ratio p^-o may make ell≫1/s. The coupon is therefore a genuine sufficient rank exit, not a purported general derivation.

## 5. Status

Same-apex exclusive contacts, core-first conditional joint closure, TRUE local neighborhood decoder, and old-rank payment of varying marker-reference lists. All are physical. General strict overlap still requires either forcing CF1 / genuine contact support at a common core or converting the actual p^o decoder to a rank-relative cheap decoder in the hard window. Neither follows from separate positive transports. No Lean compilation.
