# DOT-1 R90 CP01 — exact guarded degree bound and constant original LOG debit

**PROVEN necessary inequalities. Strict Overlap OPEN.** R89 CP06–07 continued. Synced Dot1 f7421c60220a3d44db13156c71ef2339ed34d969, Dot2 66d0da5c40cadbf89bd3c13e570f31c220290a01 CP20 and 7d52ba7b823515ec90fd8b5a87c8c74a4b627c4b CP21, Dot3 7c88c3e7b1dce7ae7a44d3807c64045fb696480f R187, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59, Grok 02608ab3b22116892de8d1c510f055d47477b3f9 (last observed). Six actual R89 lanes restarted on distinct R90 bottlenecks.

## 1. Guarded absence still gives ordinary square-degree control
Use CP06 actual U, A,B; mass r of U and largest marker row w*. Assume no genuine wedge y-x-z with opposite private markers a,b and both guards x-a,x-b negative. For nominal-compatible endpoint pairs y,z (A trace equal, B equal, or both nested aligned), CP05 bounds ordered mass by (4w*+M)r. Otherwise select actual opposite private a,b using only y,z, before choosing x. Every actual common neighbor of y,z inside U must see a or b, so its possible mass is at most 2w*. Thus
  sum_x m_x m(N_U(x))² <= (6w*+M) r².
The same inequality holds on EVERY substock C of U with r replaced by m(C). In particular even without native deficit assumptions the relative-critical CP06 stock has typical internal ordinary degree o(r) under relative row sparsity. This does not bound the native cross error: an ancient blocked x in N(a) or N(b) may have enormous relative inverse price. In CP06 the entire cross invoice must now retain this actual blocked sector.

## 2. A constant original LOG debit on each real two-donor history
Fix actual y,z (and original q, if present). Let A0={a in A: ay+,az−}, B0={b in B: by−,bz+}, X0 any actual common-neighbor stock. Require these three disjoint nonempty domains. All other earlier imposed bits may be imposed by actual restrictions. Let alpha,beta,rho be arbitrary actual probabilities on A0,B0,X0, respectively. If no guarded tuple, every x in X0 is complete to A0 OR complete to B0: otherwise two actual missing markers realize the forbidden guard pair. Partition X0 accordingly (ties arbitrary), X_A,X_B. Put lambda=rho(X_A) and nu=(alpha+beta+rho)/3 on T.

Write F(T,nu) for the actual supremum of the R35 LOG score over feasible prices on T at this fixed nu. Partition T into A0,B0,X_A,X_B, omit empty/zero-prior cells. The clique log-price improvement from independently normalizing this partition is at least
  C(lambda)= [(1+lambda)h2(lambda/(1+lambda))+(2-lambda)h2((1-lambda)/(2-lambda))]/3
  >= (2/3)log 2.
Indeed on a genuine complete join of two sets any feasible clique vector's two actual maximum ranks sum to at most one; dividing separately yields weighted loss at least the binary entropy at the actual relative prior masses by log-sum. Use the two disjoint joins A0 with X_A, B0 with X_B, each with its true mass within nu. The displayed numerator is concave in lambda (perspectives of binary entropy), hence minimum at endpoints. Stable normalization gives nonnegative additional gain. Entropy from splitting costs s H(tag). For a real split into probability w_j of each part, y_j<=y_T/w_j, by retaining one minimizing sign and the atom bound. So radius debit at most xi H(tag). All proper physical subdomains have optimized score <=0 in R35; combining the score comparisons proves
  F(T,nu) <= -(2/3)log2 + t log4.
This is meaningful for arbitrary atom ages. For original prices insert R35 Euler identity (1); hence absence entails
  s D(nu||m)+xi log(p y_T(nu))+xi(1-p E_nu theta)
     >= eta+(2/3)log2-t log4.
In particular the genuine same-history conditional score debt is bounded below by a fixed positive constant, not just a cold flow deficit. This uses all original proper-support comparisons; no local reoptimization is substituted for the original optimizer. The unresolved inference is an upper bound on this actual debt (or many repeated disjoint debits paid from one total budget), especially ultra-ancient stock. An independent conditional law over a different history cannot discharge it.

## 3. Exact stress model; not a hard optimizer
Take l≥2 identical disjoint macroblocks. Each is the join of an independent hub Q of size (kt−t+1)L with a disjoint union R of k complete t-partite graphs, t≥3, each part L (divisible by 3). Graph is a cograph, hence fixed P4-free. All vertices degree ktL; original uniform m=1/[l(2kt−t+1)L], p=l(2kt−t+1)/(kt). Fix q in hub of macro 1; split each inner part of R in macro 1 into A,B,U of L/3 labels. r=kt/[3l(2kt−t+1)], w*/r=(t−1)/(kt). Every U label sees both marker banks with huge native inventory. All genuine unguarded wedges lie within one inner component; distinct parts for y,z are required to obtain opposite private markers. a is in z's part and b in y's part, so x in a third part sees both. Different inner components cannot share apex in R; hubs see both markers. Thus no guarded tuple (even allowing all of D=V minus markers). A common donor q fixed in hub and the original planting on hubs gives independent uniform A,B and J=0.

Exact original fixed-prior KKT weights:
 u_Q=1/[l(kt−t+1)L], u_R=1/(lkL),
 v_Q=(kt−t+1)/(2kt−t+1), v_R=k/(2kt−t+1).
Stable and clique budgets one, uv=m. A stable packet independently chooses Q or the union of a part per inner component in each macro, with probabilities proportional to their ordinary mass; clique packet chooses one macro uniformly, one hub label, one inner component and one label per part. These yield u_i Pr(i in I)=m_i and v_i Pr(i in C)=m_i, certifying fixed-prior optima; regularity gives uniform active mixture and stationarity. Choose k polynomial in l, L arbitrarily ancient. All generic fixed-power projections of the uniform true five-role unguarded wedge law are bounded by (3/L)^j and hence by m^{j(1-Bs)} for ancient L with Bs>0. Exact common red unaries are obtained by uniform different-part pairs in same inner component; blue by different inner components. Their old-pair caps hold for large L (red ratio t/[l(t−1)L], blue ratio k/(k−1) v_R ≤1).

But eta=(s−1)log|V|+xi log p<0 and uv=m violates hard original pointwise floor. Every proper cograph support has score ≤0 for s+xi<1: disjoint union splits stable budget and clique optimum separates, join reverses; induct on cograph construction to see joint optimum log price sum = −H(nu), then −log y≤H(nu). This model is a counterexample ONLY to reduced inference from KKT, original planting, separate common signed marginals and paid unguarded law. Not a counterexample to R35 hard optimum or EH.

## 4. Transfers
CP21 Dot2 gives exact common red/blue physical unaries in fine age-tier codes, not exact requested pair-code transitions. Its two-color separation and fallback invoice are valid on the actual R35 reference. R187 age-normalization itself works at finite scales, but the stated cross-role conditional exponent and reentry use explicit R64 global atom comparability, unavailable in R35. No claim that either result pays the present double guards.

Next: use actual near-active old prices to charge guard-blocked sector without paying entire fine history entropy; test collective original rank fold and many-to-one contraction.
