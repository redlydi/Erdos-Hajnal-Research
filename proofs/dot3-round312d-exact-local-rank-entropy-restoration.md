# R312d — exact local rank gain survives arbitrary prior trimming, age-free pinned width

**PROVEN.** A stronger measurable direct same-bank test than R312/R312c: use the ACTUAL optimally achievable one-rank log gains on each prescribed bank, rather than their debt upper bounds. These gains have an entropy-only restriction stability bound, valid for arbitrary original AP priors on any age scale and with no global xi/KL/atom-age lower restriction beyond the original atom-price floor. The full original optimizer is still not proved to force the resulting positive gap for all fixed banks.

## 1. Entropy restoration bound for any actual rank and prior

On any nonempty actual T with a probability rho (work on its positive support), let c be the restriction of one original feasible rank price vector (selected stable or clique rank), define the finite actual local optimum
    G_c(T,rho)=max_{d feasible on actual T} E_rho ln(d/c).
It is nonnegative by feasibility of the restricted old prices, the positive optimum exists, and no global price optimization or age bound is needed in this lemma.

Let T'⊂T survive prior mass 1-d0>0, rho' normalized conditional rho|T'. Write G'=G_c(T',rho'). An optimal residual price vector can be restored to an actual full-T feasible trial simply by multiplying it by (1-d0) on T', and assigning d0 times the original old c on deleted labels. Indeed the restriction to ANY actual homogeneous set splits between the two supports, each old or new unscaled partial rank <=1, so the sum of scaled weights <=(1-d0)+d0=1. This uses actual old weights on deleted labels, not a local price transfer between unrelated optimizers. The full-T objective at this trial gives
    G_c(T,rho) >= (1-d0)G' + (1-d0)ln(1-d0)+d0 ln d0,
    G' <= [G_c(T,rho)+h(d0)]/(1-d0).                        (312d.1)
For d0=0 use equality and no restore. Thus *any nested actual restriction history* can be charged once at its final retained prior mass; no need to accumulate a separate rank restoration entropy for each intermediate restriction.

In particular for 0<=d0<=delta<=1/2, uniformly over even arbitrarily large G=G_c(T,rho)>=0,
    exp(-G') >= exp(-G)-6 sqrt(delta).                      (312d.2)
Indeed exp(-G/(1-d0)) >=exp(-G)(1-G d0/(1-d0)), with G exp(-G)<=1/e_math; the further exp(-h(d0)/(1-d0)) cost <=h(d0)/(1-d0)<=4 sqrt(delta). The total loss <=2delta/e_math+4sqrt(delta)<=6sqrt(delta). No KL average, maximum atom age, or active-row change is required. This is stability of the *local rank gain*, not silently stability of the full original LOG score.

## 2. Strongest measured one-rank local gap with actual AP unaries

Fix actual disjoint prescribed banks A,B, either desired literal sign e, and the original selected homogeneous rank c=u for desired EDGE or c=v for desired NONEDGE. Assume original atom-price floor t_x=u_x v_x>=K m_x^s and old feasible ranks. (In particular c_x>=K m_x^s.) Let actual priors sigma,tau be given on A,B, with
    sigma_x<=D0 m_x^(1-B0s), tau_y<=D0 m_y^(1-B0s)
for D0>=1 and B0>=0. Let G_A=G_c(A,sigma), G_B=G_c(B,tau). Define actual initial measured gap
    g=exp(-G_A)+exp(-G_B)-1.
Assume g>0 (necessarily <=1). Put zeta=g^2/1000. Claim the real all-legal signed maxflow at these EXACT unary ceilings and full arc cap (m_x m_y)^(1-(B0+1)s) exceeds
    min{ (g/256)^2, g zeta^2 K^2/(128 D0^2) }.              (312d.3)
Late (B0+1)s<1 if using positive AP exponents; no xi power bound or stationarity of new conditional priors.

Proof: let delta be the genuine value and suppose below the threshold. Its actual mincut leaves residual sigma mass and tau mass >=1-delta and real legal residual arc sum Q'<=delta on the same banks. Their exact local gains G_A',G_B' at their own conditional restricted priors satisfy by (312d.2)
    exp(-G_A')+exp(-G_B') >=1+g-12sqrt(delta)>1+15g/16.
Each exact local log optimum generates a true local saturated homogeneous packet, with ratios r=old/local, E r<=1. Trim only labels with r>1/zeta. The R312 Jensen lower bound for good old packet income uses G_T exactly, so R_T>=exp(-G_T)-2zeta-zeta ln(1/zeta). This follows because E ln r=-G_T, without using an upper bound by any full-global score debt. The two clipping errors sum to <g/8. Independently draw these two actual good packets and erase their real cross e-conflicts; what remains is homogeneous in the chosen opposite rank on the original graph. As both residual AP prior multipliers <=D0/(1-delta), expected cross-deletion loss <=4D0^2 delta/(zeta^2 K^2)<=g/32. This contradicts the original old homogeneous-set weight <=1. All physical signs and caps are actual. No independence of shared role marginals or conditional law on a third bank used.

For ordinary normalized original unaries m_x/a,m_y/b on the prescribed banks, the same proof at full arc cap (m_xm_y)^(1-s) replaces the second threshold in (312d.3) by g a b zeta^2 K^2/128. In both cases the width is polynomial if the measured gap and cap multipliers are polynomial, without atom-age comparability, without xi^-1 polynomial, and (in the AP case) without a prior-KL bound or ordinary bank mass lower bound.

## 3. What the gap measures on the original full optimizer

In the actual full original R35 owner, proper comparisons give
    0<=G_c(T,rho)<=B_T(rho)+ln Rank_other_old(T)<=B_T(rho)
from R312c, and the stronger upper bound B_T-G_other(T,rho) if the exact other-rank optimum is evaluated on that same bank/prior. Thus all earlier activation-sensitive and opposite-rank paid tests are particular sufficiently positive gaps for (312d.3). The present exact test is stronger than using those upper bounds and no longer needs to stabilize active receipt or KL debt under real mincuts.

On the other hand, failure of the full prescribed signed AP gate, with original prior unary multipliers polynomial, necessarily entails
    exp(-G_c(A,sigma))+exp(-G_c(B,tau)) <=1+superpoly-small
in the following precise sense: for every fixed inverse polynomial lower gap the explicit (312d.3) forces inverse-polynomial flow. It identifies exactly the two local optimized opposite-rank price gains on these same banks whose combined normalized income must be overcome. It is NOT proved that full original least-support optimization excludes this deficit; the exterior can absorb it as in R310d.

## Scope

This provides an atom-age/KL-free stability theorem for measured exact physical rank-gain receipts after multiple real restrictions on fixed banks and arbitrary given AP priors. Still no theorem that the exact original optimizing graph forces a positive initial gap for every prescribed narrow pair, nor a joint all-role record. No affirmative EH claim; the general conjecture remains independently kernel-refuted. This entropy restoration proof and its explicit flow constants were checked by coordinator; no Lean compilation claimed.
