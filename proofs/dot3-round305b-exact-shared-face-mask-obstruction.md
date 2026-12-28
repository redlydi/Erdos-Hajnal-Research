# R305b — exact shared-face mask obstruction to all-face transport

**PROVEN.** Following the R305 counterexample, this is a corrected all-face transport theorem with a specific necessary shared-mask certificate for failure and a sufficient quantitative condition. It isolates the missing simultaneous cross-history payment rather than pretending that individual conditional flows glue. It is an exact finite LP statement; no full-optimizer inference of the sufficient condition is claimed.

## Original input and LP

Use arbitrary actual histories h, original history law R(h), and true conditional pair probabilities W_h on precisely fixed physical role banks with a common required sign. Let W=R(h)W_h. On each actual cut the signed powered matching moment is <=C for fixed r, C>0. All the R304b conditions on legal pairs, without any age or atom-law restriction, apply.

Let c_h be either the intrinsic actual price capacity c^{W_h} of R304b, or its price-order capacity c_t^{W_h} (choose ONE system). Write
    U(h,x,y)=R(h)c_h(x,y)
on genuine legal records.

The transport LP has variables l(h,x,y)>=0 supported only on those legal physical records. Impose:
1. actual HX and HY ceilings equal to the corresponding W projections;
2. full record ceilings A_full(h,x,y)>=U(h,x,y);
3. arbitrary required ceilings A_F(f) on every desired mixed projected face F=(S,X,Y), with S a specified proper subset of the historical roles.

There are d=3+#mixed face families, a fixed finite number independent of vertex count. All upper ceilings are nonnegative finite numbers. All ignored faces involving no more than one new endpoint are automatically preserved by 1. In the relative capacity system, after the R304c history denominator trim, A_full may be taken to be the actual raw full AP cap proved there (increased only by the explicit allowed multiplier). Mixed A_F can be the desired old AP caps. A legal record has a definite actual projected value for each face family.

Define beta to be maximal total feasible mass. The LP is finite, feasible at zero and bounded by one (unary sums), so primal and dual attain their optima.

## The exact obstruction

For any 0<=delta<1, if beta<=delta/d then there exists a COLLECTION of subsets Z_F of the actual mixed projected face value spaces such that

    sum_F sum_{f in Z_F} A_F(f) <= delta,                     (305b.1)

but the aggregate intrinsic/relative capacity of the single shared union of their preimages is at least

    sum_{actual legal records hitting some Z_F} U(h,x,y)
      >= (1-delta)^2/(kappa C) - delta,                       (305b.2)

where kappa=4 for intrinsic c^{W_h}, and kappa=16 for the price-order system. With no mixed faces this is already a mass lower bound; a negative right side is of course uninformative.

**Proof.** By LP duality there are nonnegative prices at each constrained projected value, with sum of prices on a true legal record >=1, and total priced capacity beta. Mark every face value with price >=1/d. Every actual legal record hits some marked value by pigeonhole. The sum of the actual ceilings of ALL marked values, across all d families, is at most d beta<=delta.

Now delete the actual unary HX/HY rows/columns marked at each history (no masks added to the remaining actual legal pair relation). Let g_h be the residual W_h mass. Since these ceilings equal the original W faces, union bound on the ORIGINAL supplied law gives
    sum_h R(h) g_h >= 1-delta.

In each residual true cut, the R304d heavy/light optimization gives total intrinsic residual c_h area >=g_h^2/(4C) (for g_h=0 trivial). For the price-order system, select the dominant actual residual price order of mass >=g_h/2 and apply the same bound; c_h dominates its intrinsic capacity, giving area >=g_h^2/(16C). No atom/sampling condition arises. Multiplying by the same R(h) and summing, Jensen gives aggregate U-area of residual true legal records at least (1-delta)^2/(kappa C).

Every such residual legal record still hits a marked value, but it no longer hits a marked HX or HY value. It must hit either a marked full record or a marked mixed face. Aggregate U-area hitting marked full records is <= their total A_full bill<=delta, since A_full>=U. Remove this possible contribution once. The rest lies in the UNION of the preimages of marked mixed faces; count aggregate U only once per physical record. Their marked ceiling bill is <=delta. This proves (305b.1)–(305b.2). All statements are about the same actual records, price capacities and original history R. No all-face gluing is postulated.

## Sufficient repaired theorem

Consequently assume the following *measured shared-mask condition*: for some fixed delta>0, EVERY collection of masks Z_F with total target AP bill at most delta captures strictly less than
    (1-delta)^2/(kappa C) - delta
of aggregate U-capacity on its actual union of preimages. Choose delta small enough for this threshold to be positive. Then the LP has beta>delta/d, a genuine joint law with all desired old AP faces. If delta polynomial in p (and the number of face families is fixed), this yields polynomial all-face width. The condition quantifies over JOINT shared masks, not independent per-history densities or unrelated unary restrictions. It is a sufficient condition and also a necessary obstruction certificate to small beta; no reverse equivalence asserted.

A more usable sufficient numerical test follows if every mixed face satisfies an aggregate pointwise upper bound on U_F at most L_0 A_F for one finite L_0: any such union captures at most L_0 delta by union bound, so beta> delta/d whenever (L_0+1)delta < (1-delta)^2/(kappa C). This recovers the R304c mixed moment approach as a special case, but the mask condition is weaker than a pointwise test and can use simultaneous original information. It must be proved from additional structural/optimality information before asserting full NRW.

## Sharp obstruction in R305

In R305 the actual conditional X-Y rectangles are COMPLETE, each tag is an auxiliary induced matching M_j, and every foreign pair across its true rectangle lies in the SAME tiny global auxiliary mask Z=(X times Y) minus E(D). There is a supplied legitimate weak W with all proper AP faces, but any full-plus-XY raw AP law has superpolynomially small mass.

Take the relative price capacity c_h on the actual conditional law and full A_full from R304c (or larger permissible fixed AP multiplier). LP with the mixed XY projection cap has beta=p^{-omega(1)} by R305. Its shared-mask certificate is exactly the single global Z (up to any marked full record contribution): Z has superpolynomially small AP bill and almost all required foreign rectangle capacity lands on it. For example under constant endpoint prices and conditional uniform matching W_h, c_h(x,y')=w_x w_y' t_*^{-2r} across the complete rectangle, so the diagonal matching contributes only a 1/|M_j| fraction of total capacity; the foreign fraction lies in Z. All atoms and histories remain actual. No inference from mere matching norm, proper projection caps, or the absence of a local pair obstruction can exclude such a shared mask. The counterfixture fails full proper-support optimization, so a true original full optimizer might still rule out precisely this certificate; that implication is OPEN.

The independent real Astra 6.2 MAX lane supplied the LP threshold and common mask obstruction. Coordinator verified both local quadratic constants, dual cover threshold, old unary trim, Jensen, full-price bill, and union masking without double charging. This is a new exact corrected theorem, not universal width or a positive general EH theorem.
