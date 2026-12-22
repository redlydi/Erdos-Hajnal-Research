# Round 69 — Exact posterior rank ledger for successive whole-group masks

**PARTIAL / Narrow-role width OPEN.** R68 supplied bulk actual star masks from a cold cut and an expected original-price budget after the final bad-row trim. Here we turn that one budget into an exact adaptive history ledger: optimize prices on each actual posterior support, but charge only the *incremental* gain with exact original-score telescoping. This gives mass-weighted conditional width and price-change estimates on newly exposed groups with no factor equal to the number of stars, even after the final trim. For the homogeneous sign compatible with each star, a second theorem gives a cumulative exterior-discord lower bound across the two children of each history, with no repeated old-rank charge. No universal bound eliminating the discord is proved.

HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 960e79989fa32225f5e7bae209d0b40416425443; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R68 (68.5),(68.6), R66 (66.1),(66.2), R67 exterior discord. Compare Astra35 (6) common price on overlapping supports: our ledger instead uses conditional posterior subpriors on a nested actual support tree and exact incremental local optimization, with explicit sum relative to the original old prices. We neither reset the budget nor substitute a local native denominator for an old one.

## 1. Actual posterior tree

Use the R68 physical cell partition with two nonempty groups per cell, probabilities lambda_{ij}=m(G_{ij})/c_i, independent mask bits, and final true bad-row trim. Any adapted finite order of revealing cells is permitted (choose next cell using only revealed bits; every cell revealed once). The final mask, radius trim and its exact old-price comparison are unchanged. Let z_l be the final actual retained PUSHED subprior on a leaf l, before normalization; w_l=|z_l|. Its support is a true proper induced graph. The original expected deleted pushed mass is R=E(1-w_l)<=beta, and its expected deleted selected marked mass is L<=beta q.

For each history node h of positive probability define
    z_h=E[z_l | h], w_h=|z_h|, S_h={x:z_h(x)>0}.
At each internal node h choose next cell i(h), with two children h0,h1 of probabilities lambda_j=m(G_{ij})/c_i. Then z_h=sum_j lambda_j z_hj, S_hj subseteq S_h. Every positive support lies in the actual labels whose groups were not yet omitted in that history. z_h is a measured posterior mean of FINAL real subpriors, not the untrimmed current prior. This is how we avoid treating the final bad-row trim as independent of its masks. At root z_root<=m and z_root>= (1-beta)m by the conditional per-label estimate of R68. If a node has w_h=0 all descendants have zero subprior; set its gains zero. No probability conditioning on an empty support.

For each homogeneous sign e (stable or clique), with original old price W^e, optimize the true positive weights W_h^e on S_h for normalized z_h/w_h. We explicitly record the exact original-price objective
    V_h^e=max_{W' feasible on S_h} sum_x z_h(x) log(W'_x/W^e_x)
         =w_h g_{W^e}(S_h,z_h/w_h)>=0.
Feasibility here means the actual homogeneous budget one on S_h; not necessarily feasibility of a local optimizer on the entire original graph. Use only its restriction to an actual child. Existence and saturated packet laws for positive supports follow from (66.1), including zero-gain cases.

## 2. A single telescoping ledger, not separately optimized budgets

For an edge h->hj define the incremental gain relative to its ACTUAL parent optimum:
    L_hj^e=sum_x z_hj(x) log(W_hj^e(x)/W_h^e(x)) >=0.        (69.1)
The inequality follows because the restricted parent weights are feasible on the child and the child optimum is chosen there. Supports with z_hj=0 pay zero. Positive child coordinates occur in the parent support, so every ratio is defined. The conditional expectation of the child's old-price objective minus the parent's objective equals exactly sum_j lambda_j L_hj^e, because the subpriors average to z_h. Summing over the finite history tree gives
    sum_{h internal} Pr(h) sum_j lambda_j (L_hj^u+L_hj^v)
       = E(V_l^u+V_l^v) - (V_root^u+V_root^v)
       <= Bgrp.                                           (69.2)
The final expectation is bounded by (68.6) with its positive eta term if desired. The OPTIMIZERS really may change; the point is to account their change by a telescoping exact log ratio on real posterior supports. No new owner's score is invoked. The identity also shows conditional expected old-price objective is nondecreasing. At any stopping time its expectation is <=Bgrp, by continuing the tree to the final leaf; do not conclude a pathwise gain bound or same bound conditioned on an arbitrary externally pinned history.

### Paid local width and local price drift

Let M_hj=z_hj(G_{i(h),j}) be the actual posterior mass of the exposed selected group. Because the untrimmed selected pushed mass of that group is exactly c_i in every descendant, 0<=M_hj<=c_i, and
    sum_h Pr(h) sum_j lambda_j (c_i-M_hj)=L<=beta q,
    sum_h Pr(h) sum_j lambda_j M_hj=q-L.
This follows by the tower property and the fact each actual cell is exposed once, even in an adaptive order. It charges final bad-row loss only once across all stages.

For each child use its true saturated homogeneous law at weights W_hj^e and normalized prior z_hj/w_hj (if positive). Its incidence at PARENT weights W_h^e is a genuine subprobability a, with
    w_hj a_x=z_hj(x) W_h^e(x)/W_hj^e(x),
    w_hj D(z_hj/w_hj || a)=L_hj^e .
Since each child packet is also a real parent packet, its PARENT weight <=1. Apply (66.2) on the newly exposed group's actual labels:
    sum_{x in G_ij, z_hj(x)>0} z_hj(x)|W_h^e(x)/W_hj^e(x)-1|
       <=2 L_hj^e+2 sqrt(L_hj^e M_hj).
Consequently summing over edges and BOTH signs gives
    sum Pr(h) lambda_j sum_e sum_{x in G_ij} z_hj(x)|W_h^e/W_hj^e-1|
        <=2 Bgrp+2 sqrt(2 Bgrp q).                          (69.3)
This is a relative drift bound at each NEW stage, with no factor equal to the number of cells. It does NOT control the sum of all earlier ratios between W_h and the original W^e on every future cell; that would be an unsupported transfer of the parent prices to the prescribed original native cut.

Equivalently give each history edge mass Pr(h) lambda_j c_i/q (a probability law because every cell is exposed once). Under this MASS-weighted law:
    E[(L_hj^u+L_hj^v)/c_i]<=Bgrp/q,
    E[1-M_hj/c_i]<=beta,
    E[sum_e sum_G z_hj |W_h^e/W_hj^e-1| /c_i]
       <=2 Bgrp/q+2 sqrt(2 Bgrp/q).
The union of failures of any of these three tests at level delta>0 has measure <=[3 Bgrp/q+beta+2 sqrt(2 Bgrp/q)]/delta, by Markov. For the R68 cold regime Bgrp/q=o(1), so most of the actually selected group mass can be exposed with simultaneously small relative posterior width loss and small per-stage price change. This is not a claim that arbitrary prechosen bad prefixes are viable, nor that EVERY selected history has large conditional mass; it is a quantified statement about the measured real policy. The final physical realized loss on the selected block also obeys the mass-weighted Markov bound beta/delta by the defining final trim.

## 3. Cumulative actual exterior discord on the compatible homogeneous sign

Now assume each star cell has one center and a leaf group with every center-leaf bit equal to the prescribed E sign. Choose the homogeneous rank sign COMPATIBLE with those bits (clique for a positive star, stable for a negative star). This is the opposite of the sign whose forbidden cross arcs the desired native receipt must pay. All facts about group switches below refer to this sign, not an unverified foreign sign between different stars.

At node h consider its two actual child laws at their respective optimizing prices, as in §2. Measure all packet weights at the PARENT price W_h (feasible on the actual parent support). For child j let K_j be a packet and O_i the physical exterior of the exposed cell. Its exterior trace is a true subset of O_i. Couple the exterior traces in any way, then sample the rest from the true conditional packet laws. Let
    d_h=E W_h[(K_0 intersect O_i) symmetric-difference (K_1 intersect O_i)],
    kappa_h=min(lambda_0 w_h0,lambda_1 w_h1),
    Bal=sum_i min(m(G_i0),m(G_i1)).
Take kappa_h d_h=0 if a child has zero support. Coupling may minimize d_h over those measured laws. No assumption of exact shared exterior.

The union of both packets' marked groups and their COMMON exterior is a real homogeneous set on S_h: within each child packet all bits are correct, cross-group bits within the star are all compatible, common exterior compatible with both groups. It uses no wrong signs between different cells because their outside labels are retained only if physically common. More explicitly deleting only K_0's exterior difference from K_0 and adding K_1's selected group gives a real homogeneous set of parent weight <=1, and conversely. Adding both inequalities gives
    d_h >= E W_h(K_0 intersect G_i0)+E W_h(K_1 intersect G_i1)
          -(1-E W_h(K_0))-(1-E W_h(K_1)).                  (69.4)
Each physical exterior difference is paid in its own disjoint half of the symmetric difference. For each child let ell_j=L_hj^e, M_j=M_hj, w_j=w_hj. By the parent incidence divergence from §2,
    w_j E W_h(K_j intersect G_ij) >=M_j-2ell_j-2sqrt(ell_j M_j),
    w_j(1-E W_h(K_j))<=ell_j.
For w_j>0 multiply (69.4) by kappa_h. The paid losses are
    sum_j (kappa_h/w_j)(3ell_j+2sqrt(ell_j M_j)).
The total lower target (before losses) is kappa_h sum_j M_j/w_j. Terms with w_j=0 are zero.

The cumulative target S=sum_h Pr(h) kappa_h sum_j M_j/w_j has exact lower/upper estimates
    2 Bal - 2q R - L <= S <=4 Bal+2q R.                    (69.5)
For the lower bound use w_j<=1 and kappa_h>=min(lambda_0,lambda_1)-sum_j lambda_j(1-w_j), and kappa_h<=lambda_j. At each node this gives at least
    2 min(lambda_0,lambda_1)c_i -2c_i sum_j lambda_j(1-w_j)
           -sum_j lambda_j(c_i-M_j).
Average: the first sum is 2Bal; the second is 2q R by tower property and every cell exposed once, the third is L. The inequality remains true if kappa_h=0, by the same algebra. For the upper bound, if w_j>=1/2 then (kappa_h/w_j)M_j<=2 min(lambda_0,lambda_1)c_i. If w_j<1/2 then it is <=lambda_j c_i<=2 lambda_j c_i(1-w_j). Sum over both children and nodes. This proves (69.5) without dividing by small unprotected child masses.

Since kappa_h/w_j<=lambda_j, the sum of the linearly charged ell_j is <=Bgrp by (69.2). The square-root terms summed by Cauchy are at most 2 sqrt(Bgrp S). We obtain the genuine cumulative necessary inequality

    sum_h Pr(h) kappa_h d_h
      >= 2 Bal - 2q R - L - 3 Bgrp
                         - 2 sqrt(Bgrp (4 Bal+2q R))
      >= 2 Bal - 3 beta q - 3 Bgrp
                         - 2 sqrt(Bgrp (4 Bal+2 beta q)).  (69.6)

This is the direct rank-payment analogue of R67 with **one actual star switch at a time**. It requires no favorable global complementary-mask radius, no equality of atom ages and no hypothesis that foreign signs between different stars are compatible. All rank losses are charged once via the exact original-value ledger; the exterior discord has explicit parent-price dependence. If one can construct common exterior couplings whose weighted total discord is strictly smaller than the right side, the original exact optimizer is contradicted. For example when Bal is comparable to q and Bgrp=o(q), beta=o(1), it requires total discord >=(2-o(1))Bal. In general keep the exact binary cost Jgrp, since Bal may be much smaller than q at huge D. The inequality is also useful if Bgrp=o(Bal), not merely Bgrp=o(q). It does not show the actual exterior laws have small discord. Identical exterior unaries are insufficient, as R67 illustrates even with fixed H; neither do we automatically have one exterior law through all history nodes.

## 4. Limits and next step

The new results actually implement summed rank-payment and measured conditional-width accounting on R68's bulk cold-cut star masks with one original-price objective, even though we explicitly allow and pay local optimizing-price changes. They remove a factor equal to the number of exposures from incremental rank costs. They do NOT derive a full native receipt: it remains to use fixed H and the full exact owner to constrain exterior discord (69.6) and handle very small group balance relative to Jgrp, or to obtain a different strict original comparison. Any native flow computed at a local parent price needs a separately justified transfer back to original prices; (69.3) alone is not that transfer. General R62 G(C), narrow-role width and general EH remain OPEN.

Finite audit: experiments/check-dot3-round69.js uses actual cluster graphs where both sign price optima are analytic (cluster mass over total for stable, label mass over cluster mass for clique), arbitrary actual final deletion masks to test posterior identities. 3,000 trees, 42,000 edges, 84,000 local drift estimates, 319,293 genuine exterior-coupling inequalities; exact telescope and both bounds (69.5), cumulative payment checked. These are arithmetic/physical tests, not samples of hard optimizers. Coordinator-only audit; no Lean or independent agent in this automated round.
