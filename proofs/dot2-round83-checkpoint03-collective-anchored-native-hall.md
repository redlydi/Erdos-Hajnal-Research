# R83 CP03 — collective true anchored native disagreement transport

Status: PROVEN quantitative collective extension CP01 (independent audit of CP01 passed; root checked collective expectation and price comparison, additional independent audit requested). It retains original actual source labels/demands, arbitrary distinct source ages, one physical receiving capacity. It does NOT force the receiver into another named bank.

R35 setup and D0,sigma,C as CP01 927348f80ab6ff4f8db50650f9fa875a95009721. Let A_i be pairwise disjoint actual stocks, m(A_i)<=1/p, each contained in its own age tier [exp(-2T_i),exp(-T_i)] of actual m atoms. True source priors nu_i<=p^B m^(1-gs), demands q_i, sum q_i nu_i<=m, total Q0>=p^-D. Fix one genuine anchor z_i in each A_i. Use fixed epsilon=p^-C, hard age/diffuse margin as CP01 following any relative epsilon/4 trim, h=2g+3 (or larger fixed) with hs<1. There exists one actual flow G(i,x,y) on distinct labels satisfying

- row <=q_i nu_i(x), total mass >=(1-epsilon)Q0;
- common receiver <=sigma_y;
- bit(x,y)!=bit(z_i,y) literally, zz diagonal convention blue;
- arc <= L* m_x^(1-hs) m_y^(1-hs), with L*=p^O(1) depending only on fixed exponents and debt margins.

This atom-power pair cap is genuine on the original labels. One may enlarge it by division by original max price if a weaker native tariff suffices; no stronger smaller cap than the displayed one is asserted here. No individual lower bound on q_i.

## Min-cut and actual local cells

If mass fails, one cut B_i subset A_i, receiver labels K0, actual weighted wrong-arc area Delta=sum over x in B_i,y outside K0, x!=y and disagreement, of m_x^(1-hs)m_y^(1-hs), gives

sum_i q_i nu_i(B_i minus K0)> C(K0)+L* Delta+epsilon Q0.

Drop cells retaining nu_i mass<epsilon/4 (source loss <=epsilon Q0/4). Let C_i=B_i minus K0 of retained tags, b_i=m(C_i)>= (epsilon/4)p^-B exp(-2gsT_i), hence

sum_i b_i >= C(K0)+3epsilon Q0/4,   1/b_i <= (4/epsilon)p^B m_x^-2gs (x in C_i).

All these cells actual disjoint; local conditional old priors are sufficiently diffuse CP01. Also if underline w=min(u,v), U_i=sum_{x in C_i}m_x/underline w_x, then U_i/b_i <=K_old^-1 exp(2sT_i) <=K_old^-1 m_x^-2s on every x in C_i. K_old=e^-xi p^-xi.

## Random actual representatives and radius

Independently choose r_i from m_Ci. Write d_i(x,y)=1[bit(x,y)!=bit(z_i,y)]. For actual y outside C_i, E_i(y)=sum_{x in C_i}m_x 1[bit(x,y)!=bit(r_i,y)]. Pointwise expected E_i(y)<=2 sum_{x in C_i}m_x d_i(x,y), by triangle inequality. Set E(y)=sum_{i:y outside C_i} E_i(y). Then E_random sum_{y outside K0}m_y E(y)<=2Delta, since weighted area dominates ordinary area. Conditional on r_j, independence of other reps gives also E_random sum_j b_j E(r_j)<=2Delta. Set tau=min(1,d epsilon/(400sp)). Uncontract (leave as actual exterior labels) cells whose rep E(r_i)>tau Q0, expected old mass <=2Delta/(tau Q0). Delete actual exterior labels with E(y)>tau Q0, expected old mass <=2Delta/(tau Q0). This includes uncontracted cells but excludes surviving cells. On any outcome, actual representative quotient OPEN red radius <=(1/p+tau Q0)/w, w retained old mass: dropping cells only reduces the possible row inflation; largest pushed atom <=1/p in old units. Anchor z_i need NOT serve as chosen representative; it is used only as fixed discriminator in the arc graph.

## Expected true original-price conflict receipt

For a fixed rep outcome, let Eerr be the sum of actual native mismatch areas (old denominator max sign price) divided by b_i on a cell–exterior pair and by b_i b_j on cell–cell pairs. For each cell–exterior y, expectation <=2 sum d_i(x,y)m_xm_y/(b_i underline w_y), hence <=p^O times corresponding weighted Delta. This bound includes all actual y outside the ORIGINAL C_i, so cells later uncontracted can become exterior without new invoices.

For cell pair i,j, bit(x,y)!=bit(r_i,r_j) implies at least one of actual d_i(x,y), d_i(r_i,y), d_j(y,r_i), d_j(r_j,r_i). For first three terms use 1/max(sign prices)<=1/underline w_y; integrate actual x if absent from the predicate and independent reps. Resulting old area terms are of type m_xm_y/(b_i b_j underline w_y) on genuine d_i or d_j pairs, with the appropriate actual endpoints. For the fourth term, integrate over x,y first: mean reciprocal max price <=U_j/b_j. Then rep integration contributes m_{r_i}m_{r_j}/(b_i b_j) times d_j(r_j,r_i). The displayed age bounds absorb 1/b_i,1/b_j and all reciprocal-price powers (h>=2g+3). Thus

E_random Eerr <= p^O Delta.

There is no tag count factor: original C_i disjoint, each term counts true pairs in the cut with at most fixed multiplicity; each endpoint's age exponent is charged only on that endpoint. Dropping cells changes some pair denominators to cell–exterior, already included in the latter all-exterior bound.

Let beta=min(1,D0 epsilon Q0/2), gamma=delta=gamma0=beta/1000, f*=(beta/10000)^2. Because Delta<=Q0/L*, and tau,epsilon,Q0,beta inverse-polynomial, choose L*=p^C* with large fixed C*. Markov and union bound give ONE actual representative outcome with uncontracted mass <=epsilon Q0/100, bad actual exterior deleted mass <=f*, Eerr<=beta gamma² gamma0 delta/100. All conditions on the same representatives.

## Strict old-score contradiction

Actual T0 removes K0 and bad exterior labels, w its mass. Actual Q replaces retained cells by their actual reps, leaves all other labels actual. Auxiliary T0 floor prices, local floor prices in each retained cell, and Q floor prices as CP01. For Q choose baseline (1-gamma)tilde on exterior and distribute total gamma across representatives (feasible on all actual homogeneous quotient witnesses). Lift true quotient packets using independent genuine local packets conditional on witness, pay each actual conflict by cheaper tilde endpoint; joint selections of a pair of collapsed cells bounded by 1, each genuine local inclusion <=m_x/(b_i gamma tilde_w_x), and exterior inclusion <=m_y/(w gamma(1-gamma)tilde_w_y). CP01's residual normalized fallback and Jensen give

w L_Q >= w eta+t wlog w+xi(f-pi(D))+D0 sum_ret b_i -xi wlog(1+p tau Q0)
         +4wlog(1-gamma)+2wlog(1-delta) - 2 Eerr/[gamma² gamma0 delta(1-gamma0)],

where D=K0 union bad exterior, f=m(D). Same old Euler and conditional entropy chain. Charge actual deletion K0 by D0 C(K0); retained mass margin >=.74 epsilon Q0. Additional deletion old pi cost <beta/100 by CP01 old activity bound, radius <=D0 epsilon Q0/400, logs/conflicts <beta/10. Strict positive score on proper actual Q (any surviving diffuse cell nontrivial), contradiction.

## Remaining gate

If y lies in a named target bank and the fixed anchor z_i has opposite sign to y, the actual x-y disagreement has the correct required sign. The theorem may send all mass elsewhere; never infer prescribed location from common receiver capacity. Also A_i disjoint and polynomial total source demand are real hypotheses here; arbitrary-overlap CP02 uses different source sampling and does not by itself preserve these exact latent rows. Further guard-face control requires genuine measured history law. Universal cyclic consistency remains OPEN.
