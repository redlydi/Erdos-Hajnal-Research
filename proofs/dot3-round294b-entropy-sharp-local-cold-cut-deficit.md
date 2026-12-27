# R294b — Sharp entropy-scale local score deficit for a genuinely AP-cold cut

**PROVED, PARTIAL.** R294 gave a fixed positive deficit. Symmetric rank insertion on a local carrier pushes this to essentially ln 2 for balanced reference priors, without requiring the local entropy coefficient to be tiny. This makes the remaining forcing problem a concrete entropy-budget problem, rather than a quantitative width normalization at arbitrary age.

## 1. Symmetric whole-carrier conductance up to entropy coefficient 1

Use the local reference-penalized optimizer of R294 on its actual support S, with effective entropy coefficient t'=s+kappa, radius coefficient xi, and let T0=t'+xi<1. Actual stationary packet laws at local prices, actual active rows, and the weighted comparison on ANY partition hold exactly as R294:
    sum_j rho(S_j) (G_a(rho_j)+G_b(rho_j)) <= T0 H(rho(S_j)).
This extends from two to finitely many parts by weighting the same conditional comparisons, actual inherited radius y_j<=y/rho(S_j), and using sum of old-local active field terms zero. No minimal-support positive local score required.

For actual disjoint X∩S,Y∩S partitioning S, suppose both local masses >=r_*>0. For either chosen conflict sign use true local-native flow caps rho_x rho_y/max(w'_x,w'_y) and unary rho. If maxflow g is small, choose its actual mincut leaving rows A, cols B with total discarded unary mass<=g and residual area<=g. Prune D_x>1/2 on both axes with respect to the opposite unpruned retained stock, each additional discarded mass<=2g. Let A',B' be the surviving disjoint stocks, with masses a,b and c=1-a-b<=5g, both a,b>=r_*/2 for g small. Each residual side has gamma<=g and all D_x<=1/2.

Apply the actual rank insertion construction in BOTH directions separately. On A' price gain for the chosen rank >=ln(1/(1-b))-2g/a; on B' >=ln(1/(1-a))-2g/b. Both opposite gains nonnegative. Compare these on the partition A',B',S minus (A'∪B'); its third gain nonnegative as well. This gives
    a ln(1/(1-b))+b ln(1/(1-a))-4g
        <= T0 [-a ln a-b ln b-c ln c].
Since 1-b=a+c, 1-a=b+c and a ln(1+c/a)<=c etc, writing h2=-a ln a-b ln b we obtain
    **(1-T0) h2 <= 2c+4g+T0 c ln(1/c).**                (294.4)
For c=0 use continuous convention. Here h2>= (r_*/2) ln2 (one of a,b<=1/2). Thus for any fixed gap 1−T0>=zeta>0 and fixed r_*>0 there is a fixed g0>0 depending only on zeta,r_* such that g<g0 is impossible (take g0<r_*/10, 5g0<1/e and 14g0+5g0 ln(1/(5g0))<zeta r_* ln2/2). This proves true local-native conductance at constant mass for EVERY such local owner. No small t' coefficient like 0.02 is necessary. It is not the false use of two separately paid laws as one: the two separate gains are compared on actual disjoint parts with one shared original prior comparison and additive budget.

## 2. KL rather than TV: a bank cannot vanish below the binary entropy deficit

Return to original two specified physical banks U=X∪Y and given balanced reference d_X=d_Y=1/2 with old AP caps. Fix any number delta>0 below ln2. Suppose
    M_U - F_U(d) <= ln2 - delta.
Choose fixed kappa<1 sufficiently close to 1, e.g. kappa=(ln2-delta)/(ln2-delta/2) (if delta<ln2), so kappa<1 and deficit/kappa<=ln2-delta/2. At sufficiently late hard parameters s+xi< (1-kappa)/2, we have T0=s+kappa+xi <=1-zeta for zeta=(1-kappa)/2>0. Actual reference-penalized local optimizer satisfies
    KL(rho||d) <= (M_U-F_U(d))/kappa <= ln2-delta/2.
By data processing to the two banks, ln2-h(rho(X))<=KL, so both local bank masses >=r_*(delta)>0 (the smaller root of h(r_*)=delta/2). This holds regardless of how ancient all actual source/target labels are. Theorem (294.4) therefore gives local-native flow mass >=g0(delta)>0.

Transfer to original AP by actual same-carrier trimming, now with KL rather than tiny TV. For any L>1, mass of labels where rho_i>L d_i is at most (KL+1/e)/ln L (negative KL contributions sum >=-1/e using x ln x>=-1/e). Choose finite L so this is <g0/4. By true old feasible price directional comparison as in (294.2), local price w'_x<epsilon old w_x has rho mass<=epsilon; choose epsilon<g0/4. Delete these same physical endpoints of the local flow. Since the two banks are disjoint, total row+column loss <=sum of trimmed rho masses. Retained actual sign law has mass >=g0/2, unaries <=L D m^(1-Bs), pair cap <=epsilon^-1 L² D² K^-1 (m_x m_y)^(1-(B+1)s). The enormous constants L,epsilon depend only on chosen fixed delta, not p or atom age. We never infer an old singleton exponent from the new near-one entropy coefficient.

## 3. Strong necessary local score separation

Consequently for a family of original full R35 instances with s,xi→0, p→∞ and genuine same-bank AP width superpolynomially cold, for EVERY measurable balanced old-AP reference d on the specified two-bank union,
    **liminf (M_U-F_U(d)) >= ln2.**                     (294.5)
For each fixed delta>0, otherwise the preceding construction would give a fixed positive mass full AP on infinitely many instances with polynomial old cap coefficients; no full rate uniform in vanishing delta asserted. Proper actual U has M_U=0, hence F_U(d)<=-ln2+o(1) along any such cold family. The statement concerns the supremum of all local true rank feasible trials at the reference d, not just old-price score.

Unequal reference bank masses theta,1-theta: the minimal binary KL cost to concentrate on one bank is -ln max(theta,1-theta); replace ln2 by this constant (for theta bounded away from 0,1). The same proof using compactness of the binary KL sublevel set gives a robust positive lower mass of BOTH banks. In the balanced case this lower bound is the entropy cost of erasing a role, and is asymptotically exactly the standard full split cost for a pure separation, not a supertiny p-dependent artifact.

## 4. Gap

Nearcriticality is still not forced on the prescribed ancient union. In particular evaluating old score on a single narrow bank can lose s times its original log-width (or actual radius terms), so (294.5) is not in itself a contradiction. Need aggregate this measured entropy-scale deficit across synchronized role unions on the original prior, or prove that a relevant physical balanced reference must have deficit <ln2−delta from the full positive original comparisons. Unlike forcing rare-payer masks, this target is scale-free and uses genuine local rank optimization. No universal NRW/EH proof, Lean or new agents claimed.
