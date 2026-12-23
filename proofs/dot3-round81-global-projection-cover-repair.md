# Round 81 — Global projection-cover repair: no per-grade gate and no amplified row constraint

**PARTIAL / Narrow-role width OPEN.** R79–80 weakened the two-bank gate to legal interior/block replay and then amplified at EACH actual pair-record grade. This round gives a different, global route. A single sparse dual cover of all physical tuple projections is enough. On a large surviving true master sublaw, a polynomial total weighted receipt from real block replacements forces a paid full law, even if every individual grade receipt is tiny and the weighted replay no longer obeys its source-row unaries. Projections unchanged by replay automatically avoid the selected masks. This removes the need to normalize the weighted replay into a successful row policy BEFORE proving full atom-power capacity. It remains a sufficient global extraction condition, not a proof from the fixed-H optimizer.

HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 60d50c07a14e364ee82b5a3de2d938e3edecd6fb; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R80 coarsest-receiver weighting, R77 true same-history motif replay, R78–80 conditional exit eligibility, and original actual master laws. No native return, strict-overlap or cyclic compatibility assertion.

## 1. Global sufficient condition — no individual history density or grade assumptions

Fix h finite actual role banks B_i, external pinned labels if any, all real prescribed signs and distinctness. Let L be the finite set of genuine full legal records in those banks. Assume one true sublaw P on L of mass a>=p^-A0 and for each proper nonempty subset I of positions,
    P_I(x_I) <= p^A prod_{i in I} m_{x_i}^{1-ds}.
Here all atoms and scores are original; A0,A,d,h fixed. No cap on P's full projection is supposed. P may have selected history tags, but physical record labels are what is projected. Externally committed roles cannot be changed.

For any P'<=P with |P'|>=a/2, an actual block replay is a nonnegative law R on (r,J,z_J) with original record r in supp P', J a nonempty proper subset of INTERNAL UNEXPOSED role slots, and z_J an actual replacement with every required bit to the retained old labels, between the new labels, and to all fixed external pins. The new label at each slot is in that slot's original prescribed bank. Check literal injection after replacement; do not identify a source record index with a graph vertex. Require for each actual r, J and nonempty S subset J, including S=J,
    R_{r,J,z_S}(r,J,z_S) <= p^U P'(r) prod_{j in S} m_zj^(1-d_R s).
These are the projections of this one actual conditional full replacement law. Constants U,d_R fixed. One may impose additionally R_r<=P'(r), but our argument does not need it. In particular it does NOT require weighted replay to retain the old source row. The optional unweighted cap R_r<=P'(r) can be kept for the actual native constructions in section 4.

Use the coarsest new atom factor
    omega(z_J)=(max_{j in J} m_zj)^(-kappa s),
with kappa>=0 fixed. Let the global replay receipt be
    W(R)=sum_(r,J,z_J) omega(z_J) R(r,J,z_J).

**Global gate GG(B,U,d_R,kappa).** For every actual sublaw P'<=P of mass >=a/2, either strict original optimizer contradiction or such a real block replay with total W(R)>=p^-B. This is one aggregate condition over the surviving true master, not a per-grade/per-fixed-prefix uniform condition.

**Theorem 81.1.** If GG holds, the original same-bank full record packing admits a law of mass >=
    min(a/2, p^-B/2)/(2^h-1),                             (81.1)
with every nonempty projection including full bounded by
    c_I(x_I)=p^[A+U+h+2] prod_{i in I} m_{x_i}^{1-D_*s},
    D_*=max(d,d_R+kappa).
Or a strict original optimizer contradiction occurs. Constants can be enlarged to cover h=1 directly; we focus h>=2. No native gate on each real two-bank trim, no grade-wise normalization, no relative age requirements. This assumes a real P as previous width reductions do.

## 2. Proof by one global projection cover

Let M be the maximum mass on ALL literal legal full records L with the simultaneous projection ceilings c_I (all nonempty I, including full). This finite packing LP has a nonnegative dual price per actual projection tuple, whose sum along a given legal full record is >=1. Put N=2^h-1. From an optimal dual select each resource of price >=1/N, so every true record is covered, and total selected capacity bill <=N M.

Suppose M<min(a/2,p^-B/2)/N. Remove from the original P every record hitting a SELECTED PROPER projection. Since P pays its original proper ceilings and these are <=target c_I, mass removed is at most the sum of those selected ceiling capacities <=NM<a/2. Let P' be this actual restriction. All retained source records now avoid every selected proper resource, globally and simultaneously. There is NO need to prune arbitrary individual conditional histories or choose a separate mask for every grade.

Apply GG to this actual surviving P'. If it returns rank contradiction we are done. Otherwise take its actual replay R and multiply records by omega. Push forward each (r,J,z_J) to the genuine final physical tuple obtained from r by replacing exactly J. The resulting weighted array Q is nonnegative, of mass W(R)>=p^-B. It may have huge SOURCE row density. We do NOT claim Q itself satisfies the full target caps; that would be invalid when an unchanged projection omits every replaced coordinate.

Split Q by actual chosen J. For any resource I meeting J in nonempty S, on each new-block projection the coarsest factor is bounded by the product inverse atom powers of the retained new labels (as R80), so
    (omega R)_{r,J,z_S} <= p^U P'(r) prod_{j in S} m_zj^(1-(d_R+kappa)s).
Sum over precisely the original source records having the indicated old retained coordinates I outside J. Their marginal is a genuine proper projection of P' (it misses nonempty J), hence dominated by P's proper cap; for the empty retained set the total is <=1. Therefore this part of Q_I is <=
    p^(A+U) prod_{i in I} m_i^(1-D_*s).
Summing over at most 2^h distinct J preserves the target c_I for all the branches of Q that actually change at least one of the tested I positions.

For a selected resource with I disjoint from J, there is ZERO usage by that branch: its projected tuple is unchanged from the source record r in P', which avoided every selected proper resource. I must indeed be proper since J is nonempty. This is why the weighted array need not satisfy caps on the unchanged projections in general, or even have a bounded old row marginal. We need cap payment only for actual selected resources; unchanged selected ones were eliminated before replay. Full resources are always in the changed case.

It follows that total Q mass on records meeting ANY selected resource is <= the sum of selected ceiling capacities <= NM <p^-B/2. Since Q consists entirely of genuine final full records on the same banks, its mass W>=p^-B leaves some true legal tuple avoiding every selected resource. This contradicts the rounded dual cover. Hence M has lower bound (81.1), and finite LP duality/attainment yields an actual law with the full simultaneous ceilings. QED.

The proof neither divides by an unmeasured success probability nor tries to normalize Q after reweighting. The final law is the optimal capacity law, whose existence is forced by the global cover contradiction. Thus it can be used in R52–53 finite selected-history replay; Q itself is not that law. This is a global version of the weaker-gate program: for alternative replay we only need one weighted receipt on every broad source sublaw, not a polynomial conditional mass at every superthin scale or a polynomial bound on all previous density parameters. The original H-free/optimizer hypotheses have NOT been shown to imply GG.

## 3. Exact converse diagnostic when actual full capacity is cold

The same argument gives a useful unconditional consequence of a cold full width LP, without postulating GG. With the target ceilings above, if M is small, there is ONE actual family of proper projection masks and full-record mask of total capacity <=N M. It removes at most NM of ANY real proper-capped master P (same constants/banks) through its proper masks. Every actual replay of the preceding conditional projection form on the surviving source records has weighted receipt <=NM, since every final record still has to meet some selected resource, and each selected resource is charged at most its ceiling as in section 2. This obstruction is global, simultaneous over actual sublaws and arbitrary allowed proper replacement blocks, not a separate uncoordinated cut per role.

In particular if one has a sequence of actual width counterexamples with M=p^-omega(1) for the stated fixed exponents, the master is almost entirely carried by such a simultaneous cover-avoiding stock. On THAT stock every real conditional replay with those fixed projection exponents has negligible weighted receipt. This is a necessary structural certificate with actual masks. It can be attacked directly using the fixed H and exact hard-owner comparisons, or via a genuine native exit law. Do not interpret it as saying every individual source row is skinny, or that removing those masks preserves all possible old completions. It concerns a genuine law, not arbitrary externally pinned labels.

### Single-role volume test on the cover-avoiding master

For a fixed actual unexposed role i and a true kept face b=r_{-i}, let C_i(b) be its exact literal legal continuation stock in the ORIGINAL bank, with all prescribed signs and distinctness including external pins. Fix c>=0 and define the weighted old atom volume
    V_i(b)=sum_{y in C_i(b)} m_y^(1-cs).
Given any actual P' after the cover trim, choose the true subkernel k_i(y|b)=m_y^(1-cs)/max(1,V_i(b)) on that exact stock. It has mass min(1,V_i(b)) and entry <=m_y^(1-cs). Take the genuine replay of this one role holding all others. This is a special case of the conditional bound with U=0,d_R=c,kappa=0, so its receipt is exactly
    Q_i(P')=sum_r P'(r) min(1,V_i(r_{-i})).
Thus cold capacity with D_*>=max(d,c) and sufficient fixed A_* implies Q_i(P')<=N M for every mutable slot. The same holds for selecting the best single role as a function of actual r, up to the fixed finite factor already paid in the general cover theorem. In particular almost every source record in the surviving law has atomic-power volume of every permitted one-role continuation below any fixed polynomial threshold, if M is superpolynomially small.

Conversely, an inverse-polynomial value of this simple atomic-power volume average already gives a real full law DIRECTLY: do the subkernel replay and preserve the true proper face missing i. Every projection containing the new label is bounded by that cap times the old corresponding proper face, every projection omitting it is retained. No native gate or grading is needed for this particular width route. For batches, replace scalar volume by the true all-projection capacity of the joint conditional legal tuple stock; the same direct sufficiency holds. Full volume of a batch alone is not enough because omitted new-coordinate projections may be unbounded.

This is an exact old-atom broadness test for the *selected* actual face law, not a guarantee of absolute ordinary mass or of every arbitrary pin. It gives a simpler global target than uniform native return for every reached conditional pair. It does NOT prove that such volume is forced by fixed H; ordinary EH of a proper motif only gives occurrences in an unspecified stock, not on all assigned fixed banks.

## 4. How existing native exits can supply the global receipt

Here is the concrete bridge from R77/78/80, without a new projection loss. Fix the real P' after mask deletion. For each actual separator b (or subpartition of its records) take its *measured* normalized conditional pair law q_b, with unaries sigma_b,tau_b. Each has a real finite density D_b, which may be extremely large. Whenever a true R77 native exit is available, with one measured source u and a true receiver motif law U(r,u,v_J) at actual same history tag r, recall its collective source usage <=m_u and conditional projection sums
    U_{r,u,v_S} <= C p^A1 s_{ru} prod m_v^(1-d1s),
with sum_r s_ru<=m_u, fixed A1,d1, actual common source and all bits in the motif. The source is in the real active bank (true measured unary at least m_u/4); conditional partner w is chosen from the ACTUAL normalized q_b(w|u). Restore the old P'_b factor. For each full motif record and original partner, accept only literal eligible replacements into the assigned original banks and with all required bits to retained labels and actual external pins. One may choose any allowed proper block deterministically once per record (and divide by a finite factor for permutations if needed). The same old full record r=(b,u,w) indexes the payment even if some of those labels are replaced. All final signs checked.

For any new-position projection, filtering can only decrease the genuine conditional projection mass; summing history tags and using the active source bound gives
    new conditional projection mass at old r <=4 C p^A1 P'(r)
                                                  prod new m^(1-d1s).
Thus precisely the global replay form of section 1. All source rows are real, and the same original graph is used. NO polynomial bound on D_b is used in this conditional ceiling once the genuine exit law is supplied. Nor must the receiver's age be comparable to the source. It suffices that the SUM across all actual separator histories and eligible receiver motifs, weighted by the coarsest actual new atom, is >=p^-B. One need not amplify each grade, require a polynomial fraction of every history, or pay a depth-dependent conditional mass loss. This is a strictly different proof obligation from the R62/R80 density-uniform local gate. On histories where direct full law is already available, that law can instead be included directly; the aggregate gate simply needs a proof of one sufficient actual outcome on a broad kept master.

There is also a direct same-original-pair receipt term with no local amplification. At any actual separator b0, let F_b0 be a physical law on the original required X,Y relation with old unnormalized unary caps m_x,m_y and full cap m_x^(1-s)m_y^(1-s). Such a law may be the R78 deterministic fold: its raw J unaries are <=8D m_z,3m_t and entries <=24D K^-1 m_z^(1-s)m_t; scaling by K/(384D) gives exactly the stronger old-m caps here (mass the measured return times that factor). The fractional-anchor version can be scaled by K/(256D^2), since sigma_t<=D m_t; this explicitly pays the extra density factor. Or use a real old power-cap flow of positive mass relative to conditional marginals <=D m, scaled by D^-2 to obtain the old-m caps. NO lower bound on D_b0 or that resulting mass is asserted. For h>=3 and both pair roles internal, take J={X,Y} and conditionally draw that actual F_b0 law instead of the two old labels; leave all actual other pins fixed. R(r,J,z_J)=P'(r) F_b0(z_J) has precisely the required conditional projection caps. Its aggregate coarsest-weighted receipt is
    sum_b0 P'_b0(b0) sum_(x,y) F_b0(x,y) (max(m_x,m_y))^(-kappa s).
A polynomial lower bound on THIS sum suffices for the same global-cover repair, even though no uniform local density-parametric power gate has been established. Distinctness and actual original pin signs are checked in every F_b0. If h=2 and this law already pays full capacity there is no need to use the proper-block criterion; we make no such inference from an unpaid two-label law.

Nothing forces eligible replacements merely from the existence of the native exit. The recipient may be outside all available original role banks, its actual trace to retained labels may fail, or its coarsest receiver weight may be insufficient. The fixed H and full original optimizer must still force aggregate receipt on the true simultaneous cover-avoiding stock, or a strict score gain, or another valid full-width mechanism. R71 private exterior and R41 matching-book obstructions explain why dropping those hypotheses is not justified. No need to conflate this global criterion with a stronger assertion of native return on every trim.

## 5. Global coolness concentration: warm conditional power grades already give single-slot replay

There is a stronger connection to the original R62/R78 pair gate which uses no per-grade amplification and never replaces an externally fixed slot. On the cover-avoiding P' of section 3, choose a fixed possible finest role X (ties settled deterministically) on a portion of mass t_0>=|P'|/h, and any fixed partner Y. Both are currently internal roles of the actual master law, not pre-pinned labels. Normalize this real portion with its true proper caps enlarged by 1/t_0. Use the same literal separator b0, trim its marginal below the usual original-product threshold, and the same finest X grades a_j=M exp(-j/s), discarding grade conditional mass <a_j^s, as in R62.2. Restore the original t_0 factor when measuring the total retained separator-grade weight. This retains a fixed fraction of t_0 and has
    D(a) <= C_0 p^(A+A0+2) a^(-E_0 s), E_0=d(h-1)+1
for both true normalized pair unaries sigma_a,tau_a (fixed C_0). All actual input Y atoms are >=a exp(-1/s) by the finest condition; actual X grade labels <=a. The real pair support may be masked by P', but the FULL required sign relation on the supported actual banks is the one whose power capacity is tested.

Fix ANY finite C>0. Call a retained grade warm if its genuine M_1 with these sigma_a,tau_a is >=(pD(a))^-C. For every warm grade choose such a true unit power flow F_a of mass at least that amount, and leave the other grades unused. No amplification. For an original source record r=(old x,y,b0) in that grade, make the SINGLE-slot replay of role X by a new label z according to the actual subkernel
    F_a(z,y)/tau_a(y).
It is a subkernel because the true F_a receiver marginal is <=tau_a. If tau_a(y)=0 there is no such source record. This replay keeps y and every other old internal or external pin, stays in the ORIGINAL X grade bank, and every new physical sign holds by true cofiber support. The row kernel satisfies
    F_a(z,y)/tau_a(y)
       <= sigma_a(z) m_z^-s m_y^-s
       <= e D(a) m_z^(1-2s)
       <= e C_0 p^(A+A0+2) m_z^(1-(E_0+2)s).
The middle bound is valid because the actual y atom >=a exp(-1/s) and m_z<=a; we have not replaced a small omitted-coordinate age by a large retained one without justification. Thus multiplying this conditional kernel by the original P'(r) gives a genuine replay satisfying section 1 with fixed p-power U and d_R=E_0+2 (enlarge fixed U for constants). This works simultaneously across all warm grades without paying their number. Each source record belongs to only one separator/grade, so no extra incidence charge.

Its coarsest receiver weight is simply m_z^-kappa s. Choose kappa>=C E_0. At a warm grade the normalized weighted replay receipt is
    sum_{z,y} F_a(z,y) m_z^-kappa s
       >= a^-kappa s (pD(a))^-C
       >= C_0^-C p^[-C(A+A0+3)].
The last inequality uses a<=1 and kappa>=C E_0. Restore the original separator-grade weights. Therefore the GLOBAL receipt is at least this fixed inverse p-power times their TOTAL WARM MASS, measured on the actual original master sublaw. No amplification of the original power tariff, and no gate on further residual trims, has been used.

Consequently, if the full projection capacity LP at the fixed larger exponents from sections 1–3 is superpolynomially cold, its specific cover-avoiding P' cannot have polynomial mass on any such warm grades. Quantitatively the total unnormalized warm grade mass is at most
    C_0^C p^[C(A+A0+3)] N M.
This is valid for each fixed candidate C (choose the fixed target exponents to accommodate it); it is not a uniform assertion about all C tending to infinity. In particular for C sufficiently larger than 19, almost every retained original grade of such a width obstruction is genuinely power-cold enough to apply R78's center-origin exit construction. There is NO need to assume a density-parametric gate for ALL real trims: if a polynomial mass of these reached original grades were warm, global cover repair would already give the full atom-power law.

This narrows the actual remaining task: on the globally cool portion of a single true cover-avoiding master, R78–80 provide physical exits; one needs a polynomial aggregate legal replacement receipt (or original return/score failure) on that portion. It avoids spending the argument proving a stronger uniform property on pathological conditional banks never used by the master. The exit sign/eligibility remains genuinely undetermined by fixed H and the full optimizer. A power-cold grade may also yield only escape receiver stocks and anti-return; none is silently replaced by the original role.

## 6. Counterexample guarding against a false stronger converse

It is important that the cover trim may depend on the target LP and that the existence of a paid law is not asserted to improve every arbitrary supplied master. In a finite actual bipartite graph take two fixed banks X,Y, with an isolated positive edge x0,y0 plus a complete bipartite block X*,Y* disjoint from it, no within-bank edges. A source master concentrated on (x0,y0) has singleton legal continuation fibers; with tiny old atoms on those two labels its one-role volume can be arbitrarily small at any fixed atom exponent less than one. Meanwhile the independently available broad block supports a true paid full law. A global width theorem is existential on those fixed banks, not a lower bound for all old masters or all externally pinned prefixes. This raw example need not meet hard proper-face and optimizer bounds for the concentrated master, and is used only to illustrate the quantifier distinction. Our theorem gives a sufficient gate on an actual proper-capped master and the cold-capacity diagnostic if the entire same-bank LP is small, not a universal converse for arbitrary source laws.

Status: **OPEN**. The first missing implication can now be attacked in a less restrictive global form: for one true proper-capped master on the required banks, every large actual cover-avoiding sublaw must allow a polynomial total weighted legal replay (or original strict score contradiction or other actual paid full law). No proof from arbitrary fixed H and full original optimality. No global mixed-sign composition claim.

Finite audit in experiments/check-dot3-round81.js exercises literal global projection covers, masks on unchanged projected labels, weighted output arrays whose unchanged unary cap fails but whose selected-resource payment is valid, direct one-role volume bounds, and aggregation of conditional receiving caps across old records. Additional warm-grade audit: 40000 exponent/weighted-mass inequalities and 49600 actual single-slot kernel restoration checks. Coordinator only, no Lean or independent worker.
