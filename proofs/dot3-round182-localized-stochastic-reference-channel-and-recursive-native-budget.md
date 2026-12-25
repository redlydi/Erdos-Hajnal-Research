# Round 182 — Localized stochastic reference-channel budget and all-depth actual native failure payment

**PROVEN:** transfer NEW Dot1 R85 CP05 exact all-tag graph-entropy identity to the R64 logcard owner and localize it on ANY actual proper root, including overlapping randomized histories. The reference law is pushed through the SAME real channel as the prior. This exactly cancels the c part of each information cost and gives an extra nonnegative reference-tag KL rebate. Combine with NEW Dot2 R68 CP17 localization and CP05 native repair to get one exact cumulative budget for arbitrary adaptive histories, with each local price increment decomposed into three real nonnegative packet debts. Narrow-role width OPEN: continuing sufficiently many cold tests on the actual specified cofibers, or bounding the terminal measured information/slack, is still unproved.

Sync new Dot1 aadc31f170f837c03e61b2511860f7062b838183 (R85 CP05–12), Dot2 781a4d2860496cbf2a0c26bb531a2a25be04adcc (R68 CP06–17), Dot3 859cab4e30db139e19fd6779a4f53a878b967d01 (R181), Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. Read actual Dot1 CP05 graph-entropy and profile identity, CP09 fixed-cap deficit and CP10/11 funded code statements; Dot2 CP09/10/13 all-face/marked history and CP17 localization. Dot1 CP09 genuinely removes a row-deficit at fixed caps on its particular boundary construction; it does not supply required same-cut native G(C). CP10 scalar code retains a particular funded donor history; no arbitrary H/narrow-role closure. Dot2 R68 is cyclic, with its own sign-flip hypotheses, not a proof of arbitrary narrow-role width. Exact R35 scores in those branches not substituted for R64. No new agents, Codex or Lean.

## 1. The actual R64 score and one arbitrary physical observation channel

Use the original R64 logcard owner with parameters S,c,E0=S-c=epsilon+zeta, f(k)=k^(zeta/E0)/(1+log k)^(chi/E0), xi, eta. For actual stock W, actual positive probability rho and actual positive reference nu on that support, define
    V(W,rho,nu)= S H(rho)+max_{feasible local prices}E_rho log(t_u t_v)
                +c E_rho log nu-xi log Y(W,nu)-E0 log f(|W|),
    Z(W,rho,nu)=eta-V(W,rho,nu).
Actual original comparisons imply Z>=0 for any actual root, Z>=eta on a proper stock, and Z(V,m,lambda_old)=0. No assumption of prior or reference stationary on W. Define the actual fixed-prior price gains relative to original prices by
    d_w(rho)=max_{local feasible t}E_rho log(t/w),   D_price(rho)=d_u+d_v.
The genuine local optimizer is the Nash t=w/d_incidence from R173 and (178.1). The gains are nonnegative and convex as functions on actual priors: local feasible prices extend by zero off their true support (or a vanishing mixture with original positive feasible prices), so the maximization is a supremum of linear tests from the same real global price constraints.

Fix any actual stochastic observation channel K(e|z) on a label X~rho of the root W, finite tag alphabet. Tags may overlap in their physical supports and the channel can be the outcome of an adaptive randomized construction. Set a_e=E_rho K(e|X), rho_e(z)=rho_z K(e|z)/a_e, and T_e=supp(rho_e). Ignore weight-zero tags. Importantly apply the SAME actual channel to reference nu:
    ell_e=E_nu K(e|X),  nu_e(z)=nu_z K(e|z)/ell_e.
Every a_e>0 has ell_e>0, same actual physical support T_e. Both mixtures and all conditional priors are exact; a_e need not equal ell_e. Write I=I_rho(X;e)=H(rho)-sum a_e H(rho_e), and P_prop=sum_{T_e proper in original V} a_e.

Theorem 182.1 (localized exact all-tag score bound).
    Delta_price + eta P_prop
       <= Z(W,rho,nu) + E0 I - c D(a||ell)
             + E0[sum_e a_e log f(|T_e|)-log f(|W|)]
             + xi[sum_e a_e log Y(T_e,nu_e)-log Y(W,nu)],        (182.1)
    Delta_price=sum_e a_e D_price(rho_e)-D_price(rho)>=0.
Proof. Conditional entropy of X gives sum a_e H(rho_e)=H(rho)-I. For the actual reference logarithm,
    sum a_e E_rho_e log nu_e - E_rho log nu
      = E_{rho K} log K(e|X) - sum a_e log ell_e
      = I + D(a||ell).
Zeros of K at unused labels contribute zero. This uses precisely the same channel on reference and prior, not independently normalizing different tags. The original expected log uv terms cancel by barycenter. Therefore the exact average of the genuine optimized tag scores is
    sum a_e V(T_e,rho_e,nu_e)
       = V(W,rho,nu)+Delta_price-E0 I+c D(a||ell)
           - xi[sum a_e log Y(T_e,nu_e)-log Y(W,nu)]
           - E0[sum a_e log f(|T_e|)-log f(|W|)].
Each proper tag score <=0 and each full-support tag score <=eta by the SAME original comparisons. Thus its average <=eta(1-P_prop), proving (182.1). Delta_price>=0 by convexity. QED.
In particular even on a very narrow actual W no hypothetical local global optimizer is needed. If W is proper, P_prop=1 and Z(W)-eta=-V(W) is the initial measured score slack. If W=V with original priors the initial slack is exactly zero. This is a true localization for arbitrary OVERLAPPING stochastic tags, not only the disjoint deterministic partitions of R68 CP17.

Exact logcard cancellation. Put Udef(rho)=log|supp rho|-H(rho) and Llog(k)=1+log k. Then the combined information+cardinal part in (182.1) equals
    epsilon I
      + zeta[sum a_e Udef(rho_e)-Udef(rho)]
      + chi[log Llog(|W|)-sum a_e log Llog(|T_e|)].            (182.2)
Indeed log k=H+Udef, substitute f and E0-zeta=epsilon. This is the arbitrary-channel analogue of R181.5, with the extra induced-reference KL rebate -cD(a||ell). No assumption that the conditional priors are uniform. The exact radius bill in (182.1) may be estimated from the physical reference masks: nu_e<=nu/ell_e, so actual radius monotonicity gives Y(T_e,nu_e)<=Y(W,nu)/ell_e (also for a fixed positive additive floor). Hence that bill <=xi[H(a)+D(a||ell)]. If using the R64 regularized actual range a0<=Y<=1+a0, it is also <=xi log((1+a0)/Y(W,nu)), independent of tag count. Use the tighter legitimately measured bound; c>xi makes the reference divergence rebate helpful even with the first bound. No claim both bills always small.

## 2. Exact packet debts at each refinement on the SAME source label

Here is the CP05 physical graph-entropy identity in incremental form, independently of the R64 score. Let t_w be the actual local fixed-prior optimizer at current root prior rho on W. Every child t_{e,w} is the actual optimizer on T_e. Given e and the actual source label X, select a real child w-compatible packet J from its saturated Nash law conditioned on containing X. The posterior within a child is its actual t_{e,w} on J, and the selected packet remains an actual subset of W. No independent re-selection of the source X. Define, using the current root t_w,
    Q_{J,w}(z)= t_w(z)1_{z in J}/t_w(J).
All J used are nonempty with positive root price. Then the exact identity is
    sum_e a_e d_w(rho_e)-d_w(rho)
       = I(X;e|J)
         + E_J D(P_{X|J}||Q_{J,w})
         + E_J[-log t_w(J)].                      (182.3)
All three terms are nonnegative, because the root price is truly feasible on W. Proof: at each e the actual posterior of X in the child saturated packet is t_{e,w}, so I(X;J|e)=H(X|e)+E log t_{e,w}. At the root, for any genuine packet channel through X,
    I(X;J)-[H(rho)+E_rho log t_w]
        = E_J[D(P_{X|J}||Q_{J,w})-log t_w(J)].
This is the finite KL expansion from CP05, valid with the actual root t_w rather than global w. Use mutual information chain rule I(X;J|e)=I(X;J)+I(X;e|J)-I(X;e) and H(X|e)=H(rho)-I(X;e). The log t expectation difference is exactly sum a_e d_w(rho_e)-d_w(rho) because the original w terms average without change. QED.

Thus each local refinement increment is precisely a physical information cost, a genuine posterior price distortion and a true compatible-packet saturation deficit. It is not a relabeling of a local optimizer as the original owner. In particular a total budget B on a refinement bounds its expected actual packet relative loss E(1-t_w(J))<=B, and expected actual posterior TV <=sqrt(B/2), by -log x>=1-x and Pinsker/Jensen. These are aggregate packet laws at the specified channel, not arbitrary externally pinned conditional laws.

## 3. Recursive same-history native tests: one cumulative original score ledger

Consider any finite adaptive rooted stochastic observation tree on the actual same physical source X. At each node A the prior rho_A is the actual conditional label law; its children are derived from a real channel conditional on the source. Recursively propagate the reference nu_A through those SAME actual conditional kernels. Hence the final references are exactly the result of the entire real terminal channel applied to the root reference, and all supports and conditional laws are actual. Stopping depth may vary; treat a terminal path as one leaf tag. Let a_A be actual prior visit mass. At every node choose the two actual local fixed-prior price optimizers; these are feasible tests, not new global optimizers.

The nonnegative price increment at A is
    delta_A=sum_{children B} Pr(B|A)D_price(rho_B)-D_price(rho_A).
By (182.3), for both signs each increment decomposes into the three measured physical debts. All increments telescope:
    sum_A a_A delta_A=E_leaf D_price(rho_leaf)-D_price(rho_root).
Apply (182.1) ONCE to the final true terminal channel from the root: the entire sum of increments, and hence the sum of ALL three debts in both signs at all nodes, is bounded by the single right side of (182.1) minus eta P_prop. Exact entropy/relative entropy chain rules pay all references from the one original reference, not separately resetting at every history. Even if tags overlap or contain repeated names, there is no duplication of source probability.

In particular a tested node may be a genuine partial-record law with its actual frozen separator Z and the fair choice i of one of two role marginals, whose aggregate is exactly rho_A. Its children are the real conditional endpoint priors nu_zi on disjoint cofibers (per z), preserving old constraints. Dot2 CP05's checked physical protected-mixture inequality (R181.4, independent of R35 score) gives
    delta_A >= log 2 - Err_A,
    Err_A=1/(e L_A)-log(1-eps_A)+L_A G_A log(2/eps_A),
where G_A is the measured averaged actual native capacity for that missing required bit, L_A>=1 and eps_A in (0,1). This involves the actual same cofiber flow at that node, not an uncolored embedding. The resulting repair, when G_A is positive, preserves all old bits certified by the frozen separators. No assertion that faces keeping both endpoints but omitting Z are already funded. Non-tested refinements have nonnegative increment by convexity.

Consequently
    sum_tested A a_A [log2-Err_A] + eta P_prop
       <= Z(root)+ epsilon I_terminal
           + zeta[avg Udef(leaf)-Udef(root)]
           + chi[log Llog(root size)-avg log Llog(leaf size)]
           - c D(final prior tag masses || final reference tag masses)
           + xi[avg log Y_leaf-log Y_root].         (182.4)
One may replace negative tested-node bills by zero because delta_A>=0. This is an exact original-score test for a *supplied* adaptive sequence of cold same-history cuts and arbitrary stopping. If the measured right side is below the positive left side, the original allowed comparison is strictly contradicted; alternatively some tested node must have native capacity at least the threshold implicit in Err_A. The right side uses the actual final LABEL information I_terminal, not the entropy of all tag names or all repeatedly sampled markers. Thus stochastic histories which disclose little new label information cannot pay indefinitely for genuine cold-test increments simply by randomizing additional observation names. This is an actual stronger bookkeeping feature than bounding the bill by an unconditioned sum of raw history entropies. Terminal nonuniformity/cardinal/radius and original root slack still matter. No claim that forbidden H produces enough such continuations or that the necessary root slack is always small on an externally pinned, very narrow cofiber.

## 4. Audit, limits, and handoff

The actual conditional reference on each tag is defined by the SAME stochastic channel, and the conditional log-reference calculation is exact even when many tags overlap at a physical vertex. The logcard cancellation retains the actual entropy deficit Udef and loglog term; replacing either by zero without a measured hypothesis would be invalid. The nonnegative graph-entropy debts in (182.3) use the immediate parent's TRUE feasible fixed-prior price, never a new original hard owner; sum telescopes only relative to the original old w. Real local scores from R35 cannot be inserted into (182.1); the R64 identity here derives the exact different coefficients. CP05 price-gain proof is independent of its R35 score and was imported at that precise interface. CP17's disjoint-tree localization is consistent with the deterministic special case; this theorem allows overlapping stochastic tags. No new agents, Lean or full-optimizer existence experiment.

In the R177 fixed-P5 example the exact old full comparison fails. Its high packet posterior debt and cold cut cannot be turned into a full-owner counterexample. R180 exterior dual witnesses are on actual packets and may be interpreted as physical homogeneous tag channels with a residual tag and original column cap; (182.1)/(182.4) can test their actual entropy price. There is NO proof that these witnesses or Dot1 CP09's fixed-cap boundary law have low terminal information or give enough future required-sign cold tests. The receipt may be foreign to the originally prescribed opposite bank. In particular a finite tree that ends as soon as the crossing obligation is lost is not a contradiction.

First OPEN implication: force enough continuing actual low-information cold repairs on the prescribed reached cofibers to violate (182.4), or derive the R181 logarithmic posterior gate/positive measured same-history native margin directly from complete original optimization and fixed H. This is exact pooled payment on one physical root, not a new unconditional extraction of the needed history. Narrow-role width and general EH remain OPEN.
