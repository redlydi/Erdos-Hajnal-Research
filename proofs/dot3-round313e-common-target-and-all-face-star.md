# R313e — exact specified common-target receipt LP and all-face paid physical star

**PROVEN.** A quantified common-target criterion for several actual narrow fixed banks and arbitrary AP priors, with mixed required apex signs. It uses exact real receiver partition duality and the original target score debt, then constructs one genuine physical apex law with all faces paid (including distinct donors even if source banks overlap). Conditional on measured source receipts and target debt; does not force these on arbitrary narrow roles, nor control additional donor–donor signs.

Use the actual original full R35 owner, old prices u,v, proper support debts B_T(rho) as in R312, K=e^-xi p^-xi, original t=s+xi>0. Fix an actual PROPER target bank B with actual supplied prior tau and k>=1 actual source banks A_j with supplied priors sigma_j. Each desired sign e_j on A_j x B is literal and may differ by j, with selected opposite homogeneous rank c_j=u (desired EDGE) or c_j=v (desired NONEDGE). Each actual flow excludes identical physical labels. Let all priors have AP caps with common D0>=1, fixed B0>=0. Choose L>=1. Native source and target unary caps are f_j=L sigma_j,f_B=L tau; native arc cap f_j(x) f_B(z)/max(c_j(x),c_j(z)). Denote
    C_j=C_{A_j}^{c_j}(L sigma_j),
    Delta_j=sum_{x in A_j intersect B} f_j(x) f_B(x)/c_j(x).
All these are literal old packet capacities, not chosen nominal widths.

## 1. Exact common receiver LP and physical partition

For each arm j let P_j be its downward-closed compact convex polytope of achievable actual receiver marginal vectors in B, under its given unary and native arc caps. Downward closure follows by erasing corresponding real receiver records of a feasible flow. Define
    Theta=max{ sum_z nu_z : nu belongs to intersection_j P_j }.
This is the actual common receiver mass; for each j a legal native flow into the SAME receiver law nu exists by its very definition. No marginal synchronization hypothesized.

Finite LP duality (enforce nu<=nu_j with nu_j in P_j, nonnegative dual prices) gives
    Theta=min_{lambda_j(z)>=0, sum_j lambda_j(z)>=1 for each z} sum_j h_{P_j}(lambda_j),
where h is support function. At an optimal dual partition actual z∈B by choosing an index j with lambda_j(z)>=1/k. This produces real disjoint receiver classes Z_j. Let F_j(A_j,Z_j) be its exact legal native maxflow with target caps f_B restricted to Z_j, not a renormalized receiver prior. Then h_{P_j}(lambda_j)>= F_j(A_j,Z_j)/k, since any feasible flow restricted to that target class is a true P_j vector. Hence
    sum_j F_j(A_j,Z_j)<= k Theta.
Conversely for any actual receiver partition the common marginal restricted to those classes gives Theta<=sum_j F_j(A_j,Z_j). Therefore the common mass is sandwiched within factor k of the minimum true physical partition receipt. This is not a reduction from pairwise marginal consistency and uses actual min/max LP.

## 2. Original score pays the SAME target partition

For a nonempty class of prior mass t_j=tau(Z_j)>0 (classes of zero prior mass can be omitted), let tau_j=tau|Z_j/t_j. Its original f_B restriction is L t_j tau_j. Capped old rank receipt on this target class satisfies
    C_{Z_j}^{c_j}(L t_j tau_j) >= exp[-G_j-1/(e_math L t_j)],
where G_j is its actual selected-rank local log gain at tau_j. The R313 clipping proof works for every positive L t_j, not just >=1; same log clipping bound. Proper comparison on the actual class gives G_j<=B_{Z_j}(tau_j).

By the exact two-bank clipped maxflow inequality, including actual identity overlaps,
    C_{Z_j}^{c_j}(L t_j tau_j)
      <= 1-C_j+F_j(A_j,Z_j)+Delta_j
      <= 1-C_j+k Theta+Delta_j = R_j.
Hence B_{Z_j}(tau_j)>=-ln R_j-1/(e_math L t_j). If R_j=0 for a nonempty class, infeasibility is immediate since clipped target income positive. Any zero R_j in an empty class contributes zero below.

On the SAME actual proper B and original prior tau, the exact debt formula from R35 yields
    sum_j t_j B_{Z_j}(tau_j) <= B_B(tau)+(s+xi) H({t_j}).
Indeed KL to original m adds exactly H({t_j}), the actual local radius satisfies y_{Z_j}(tau_j)<=y_B(tau)/t_j (both sign bounds and atoms), and active original means average back to E_tau theta. No unmeasured transfer or hidden conditioning cost. Combining and applying finite Gibbs log-sum
    sum t_j ln R_j + t H({t_j}) <= t ln(sum_j R_j^(1/t))
gives the exact original target constraint
    sum_{j=1}^k (1-C_j+k Theta+Delta_j)^(1/t)
        >= exp[ -(B_B(tau)+k/(e_math L))/t ].               (313e.1)
If all arms select the same homogeneous rank c, one can sharpen B_B by subtracting G_{other}(B,tau): on actual partitioned classes G_c+G_other<=B_class, and sum t_j G_other(Z_j,tau_j)>=G_other(B,tau) by feasible restriction. Mixed signs use the stated bound.

This is an actual same-target invoice for arbitrary supplied AP and ancient priors, mixed source signs, and identity overlaps explicitly paid. It gives a quantitative conditional common receiver gate: for instance if all C_j>=gamma>0, all Delta_j<=gamma/4, and
    B_B(tau)+t ln k+k/(e_math L) < gamma/2,
then Theta>gamma/(4k). Otherwise putting Theta<=gamma/(4k) into (313e.1) would bound its left by k(1-gamma/2)^(1/t)<=k exp[-gamma/(2t)] strictly below its right. This conclusion needs measured receipts and target score debt. No proof they hold universally for every arbitrary fixed narrow target.

## 3. Actual all-face AP star with one common physical apex

Suppose k fixed, L,D0 polynomial in p, K=p^-o(1), hard largest original atom M=p^-omega(1), B0 fixed and the common native mass Theta inverse-polynomial. Choose actual legal arm flows Gamma_j with exactly the common physical receiver law nu of mass Theta. Trim receiver labels with nu(z)<beta f_B(z) where beta=Theta/(4L)>0; cost <=beta sum f_B=Theta/4, and restrict every arm by the SAME actual receiver mask. Then on each retained actual z with positive nu, conditional arm law is
    p_j(x|z)=Gamma_j(x,z)/nu(z)
              <= f_j(x)/(beta max(c_j(x),c_j(z)))
              <= (L D0/(beta K)) m_x^(1-(B0+1)s).
The inequality uses actual native arc cap and the measured retained denominator; no hidden independence of different apex laws. Draw z with retained original nu submeasure and, at this SAME z, draw donors x_j independently from these ACTUAL conditional arm laws. Every prescribed apex sign is literal, and no x_j=z by the legal arcs. If sources overlap, for each fixed z and distinct j,l the probability x_j=x_l is <=the largest conditional atom cap
    (L D0/(beta K)) M^(1-(B0+1)s)=p^-omega(1).
Union bound over fixed k pairs, then erase colliding records. Thus actual distinct donors, apex and all required apex signs retain at least Theta/2 mass late. No prescribed donor–donor edge or nonedge is guaranteed.

Every projection, including the full record, has original raw AP cap with exponent 1-(B0+1)s and one fixed polynomial multiplier: for subsets containing z use nu(z)<=L D0 m_z^(1-B0s) and each kept conditional donor cap; for subsets forgetting z use those uniform conditional caps and total nu mass<=L. Summing out any other donors costs exactly their conditional probability sum one before deletion; erasing records only decreases projections. Scale the entire joint law by 1/L to restore supplied original unary ceilings tau,sigma_j, since the corresponding pre-deletion marginals are bounded by f_B,f_j. The resulting genuine joint law has mass >=Theta/(2L), original unary ceilings, all original AP faces paid, exact fixed banks, distinct vertices and literal required apex signs.

This is a legitimate conditional multi-role width step on ONE common old target, not an inference from pairwise marginals and not an arbitrary induced H. If donor roles must satisfy further signs, they remain additional unpaid requirements. If the measured inequality (313e.1) permits Theta superpoly small, the above construction gives no polynomial conclusion.

## Scope and audit

The exact physical target partition debt in (313e.1) extends the broad-target failure-partition entropy mechanism of Astra R35 §3 to its actual specified-target original score debt and arbitrary AP priors, using R313 exact real cut payment and capped-KL packets. The actual all-face star uses one verified common target marginal and explicit denominator/collision payment, not a new unconditional common-apex theorem. Universal narrow-role same-fixed-pair or full joint law is still OPEN. General EH remains independently kernel-refuted.

Independent retained lane proposed and audited the common-target dual and target-partition entropy invoice; coordinator verified clipped small t_j classes, duplicate bills, actual conditional gluing and AP face/identity estimates. No Lean compilation claimed.
