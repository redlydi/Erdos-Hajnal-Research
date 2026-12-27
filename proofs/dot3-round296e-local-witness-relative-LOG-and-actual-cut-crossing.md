# R296e — Relative Hall–LOG IS exact with a common local witness; actual crossing and near-maximal coupling stability

**PROVED, PARTIAL.** R296 CP01 refuted replacing absolute rank gains by relative ones while retaining an arbitrary fixed ORIGINAL saturated witness. The correct repair is to choose a common saturated witness of the SAME local rank optimizer on the actual two-bank union. Unlike a global exterior witness, this actual witness lies entirely in the two prescribed banks, so a paid two-hop path through it necessarily contains a genuine DIRECT required-sign crossing. This gives another constructive sharp relative-rank criterion, and a real joint packet consequence of coldness. It does NOT force the requisite relative gain gap from the full old R35 optimizer.

## 1. True local reference and exact relative transport budget

Take actual disjoint X,Y, balanced prior d=(sigma+tau)/2 on U=X∪Y, each marginal <=D m^(1-Bs). Desired sign is conflict for original rank w=u (red) or v (blue). Let b be the TRUE single-rank fixed-prior optimum on U at d. Let b_X,b_Y be true local optima on respective banks at sigma,tau. Write

    Delta = [f_w(X,sigma)+f_w(Y,tau)]/2 - f_w(U,d) in [0,ln2].

The range follows restriction (>=0) and feasible split prices b^0=b_X/2 on X and b_Y/2 on Y (<=ln2). For any actual b-saturated compatible packet I in U, let c(z)=b_z on I, probability. Apply Astra63 fixed-witness Hall argument with b as the local feasible reference: for a bank j with prior d_j and optimal price b_j, draw its actual saturated packet S. For every subset A of S the union of closed conflicts of A inside I has b-capacity at least b(A), because replacing all those actual I labels by A yields a real compatible packet and b is feasible. Weighted Hall match all b(A) demands into actual c. Average and divide row by b_y to get unit kernel K_j(z|y) with actual conflict/equality support, point cap b_z/max(b_y,b_z), and reference-column bound
    sum_y d_j(y) b_y/b_j(y) K_j(z|y)<=c(z).
Let r_j=d_j K_j. Exact log-sum using that reference subprobability gives
    D(r_j||c)<=E_dj ln(b_j/b).
Average over the two tags. Sum of gains is EXACT Delta:
    **I(J;Z)+D((r_X+r_Y)/2||c)<=Delta.**                 (296.10)
No absolute original G(d) term here; the reference price and SAT are local on U, not arbitrarily selected old I. This follows the known fixed-witness Hall LOG proof with its actual reference changed consistently, not a transfer of global old optima.

## 2. Common column -> true DIRECT crossing of specified banks

Assume Delta<=ln2-epsilon, epsilon fixed positive. For every actual local I, let F_I=sum_z min(r_X(z)/2,r_Y(z)/2), the Bayes error for the equally likely binary tag. By conditional binary entropy H(J|Z)<=h(F_I), equation (296.10) gives h(F_I)>=epsilon, hence F_I>=c_epsilon>0. Couple actual posterior x|z from X plan and y|z from Y plan with common weight min(r_X/2,r_Y/2). Each positive record x,z,y has real allowed contacts (conflict or equality) x–z and y–z; x,y distinct by disjoint banks. **Since I is a subset of U=X∪Y, z is itself in exactly one of the two banks.** If z∈X retain (z,y); if z∈Y retain (x,z). This is a genuine cross-bank required-sign edge/pair (equality cannot occur on that crossing). No claim that the original two endpoints x,y were directly related.

Average over an actual local b-saturated packet distribution at d, whose inclusion Pr(z∈I)=d_z/b_z by fixed-prior KKT. Before selecting the crossing, any edge face from a bank j input to z is bounded by
    (1/2) d_j(y) d_z/max(b_y,b_z)
by actual unit kernel and original averaging. Thus each retained direct crossing has pair cap <=sigma_x tau_y/[2 max(b_x,b_y)] (sum both possibilities), in the EXACT physical banks. The root marginals from X/Y inputs before retaining crossings sum <=d. The middle distribution is dominated by the mixture rbar=(r_X+r_Y)/2 averaged over I. Data processing in the joint (I,Z) KL against (local SAT law, c_I) gives
    D(averaged rbar || d) <= E_I D(rbar_I||c_I)<=Delta.
In particular its middle density can be trimmed to <=L d_z at loss <=(Delta+1/e_math)/ln L. Fixed-prior optimum b on U against original feasible w yields E_d w/b<=1, so physical labels with b<gamma old w have d mass<=gamma. Their loss as input endpoints <=gamma, as middle <=(Delta+ln2)/ln(1/gamma) via the same actual binary KL grouping. Choose constant L huge and gamma tiny depending only on epsilon so total lost mass <c_epsilon/2. All retained labels satisfy b>=gamma old w and middle density <=L d. Thus the resulting actual direct cross law has
    **mass >=c_epsilon/2, marginals <=(1+L)D m^(1-Bs),
       pair cap <=(D²/(2 gamma K))(m_x m_y)^(1-(B+1)s).** (296.11)
Every constant independent of original absolute bank width and atom age. This is a constructive sharpened proof of the one-rank relative criterion implicit in R294e; unlike old fixed-witness two-hop communication, the necessary crossing lives in the exact specified banks. If AP cold, Delta must approach ln2 (already consistent with R294e). No local union nearcritical score required.

## 3. New joint packet stability when the relative cost is near its maximum

When Delta approaches ln2, define epsilon0=ln2-Delta>=0. Compare the true local fixed-prior optimum b to the feasible split-price vector b^0 (half separate bank optima). Then
    E_d ln(b/b^0)=epsilon0,
    E_d (b^0/b)<=1
by genuine fixed-prior first-order optimality towards b^0. Hence with r_x=b^0_x/b_x,
    **E_d[r_x-1-ln r_x]<=epsilon0.**                    (296.12)
This gives explicit closeness to the split prices in relative log/price, rather than only local rank maxima. For example E_d |r_x-1| <= 2 sqrt(epsilon0)+2epsilon0 (elementary generalized Pinsker inequality for a subprobability r d; use E_d r<=1 and KL(d||rd)=epsilon0). More sharply TV(d,rd) <=sqrt(epsilon0/2) with cemetery, so sum |d-rd|<=sqrt(2epsilon0), and 1−E r<=sqrt(2epsilon0).

Take the actual local b-SAT packet law at d, and its actual compatible restrictions I_X,I_Y within each bank; they are mutually compatible ACROSS the prescribed cut in every realized packet. Their separate local-price weighted incidences are
    E[b_X(x)1_{x in I_X}]= b_X(x) d_x/b_x = sigma_x r_x,
    E[b_Y(y)1_{y in I_Y}]= tau_y r_y.
Each restricted packet is feasible in its own local b_j rank. Thus these TWO genuine separate-bank packets are jointly realized on one actual compatible union and their incidence references differ from the desired marginals by total L1 <=2sqrt(2epsilon0) summed across the two banks. Their expected normalized rank sums are individually 1-o(1) if the cut is superpoly cold with explicit epsilon0 bound from R294e (here entropy max gap tends to 0). This is stronger than a bare statement about max rank nearly additive: it gives a true jointly sampled packet law with near-exact separate local marginals on the originally fixed banks. The local price vectors remain new comparison variables, with old-price transfer only by actual comparison (as in section 2), never alleged to be old global weights.

## 4. Handoff and residual gap

The fixed-witness relative LOG obstruction of CP01 teaches that one cannot just subtract a local baseline gain while retaining arbitrary old global SAT I. Sections 1–2 show exactly how to replace that step: use the ACTUAL local optimizer on the union of the prescribed banks, whose saturation makes the path cross the required cut. This proves an unconditional implication from relative score cost strictly less than binary entropy to direct full AP, stronger measured target than absolute local nearcriticality of R294. CP03 local packet coupling above provides a concrete structural consequence if even that route is cold.

The missing implication is still to force Delta<=ln2−constant (or a polynomial gap with appropriately quantified price-trim costs) from full positive ORIGINAL R35 and fixed forbidden H on any given weak sign cut, or to exploit the near-exact jointly compatible local packets of section 3 in a strict original score comparison. The actual original exterior may pay all price gains on narrow banks, and local witnesses in U do not include it. Do not equate compatible local packet law with old global saturation. A binary near-maximal cost is a true physical structure but not a full score contradiction. NRW OPEN; no new agents or Lean.
