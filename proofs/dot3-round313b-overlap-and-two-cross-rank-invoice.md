# R313b — overlapping-bank clipped flows, robust rank trims and SAME-source two-rank invoice

**PROVEN.** Extends the exact original clipped-packet maxflow of R313 to actual physically overlapping role banks (while enforcing distinct selected labels); provides an exact old-price trimming/boost certificate for a cold specified cut and a two-opposite-ranks receipt inequality on a common physical source, even with different historical marginal laws. No universal positive receipt or global EH assertion.

Use R313's selected old homogeneous rank c=u for desired EDGE or c=v for desired NONEDGE, original old feasible prices and atom-price floor c_x>=K m_x^s, K<=1. All capacities are actual original data.

## 1. Overlapping actual banks: pay identity conflicts explicitly

For possibly physically intersecting A,B, regard their two role copies as the two bipartite flow shores, but legal arcs require DISTINCT original vertices and literal required sign. Let f_A,f_B be actual unary capacity vectors. Give each legal distinct pair native arc cap f_A(x)f_B(y)/max(c_x,c_y), and put
    Delta = sum_{x in A intersect B} f_A(x) f_B(x)/c_x.
Then exact clipped income C_A,C_B defined in R313 obey
    F_native >= [ C_A(f_A)+C_B(f_B)-1-Delta ]_+.             (313b.1)
Same proof with genuine mincut: after independent actual packet draws, deleting the unary labels pays at most their true role capacity bill. Erase actual distinct cross e-conflicts by deleting cheaper old endpoint, expected sum <=residual arc native bill. Also whenever both role packets contain the same actual vertex, erase one of its two copies, counting cost at most c_x Pr_A(x)Pr_B(x)<=f_A(x)f_B(x)/c_x. Erasing all actual conflicts and repeated physical copies yields one actual unique-vertex homogeneous set in the original graph, weight <=1. Thus (313b.1), not an implicit treatment of the identity as a legal sign arc.

With f_A=L sigma,f_B=L tau and AP priors sigma,tau<=D0 m_x^(1-B0s), real overlap cost satisfies
    Delta <= (L^2 D0^2/K) sum_{x in A intersect B} m_x^(2-(2B0+1)s)
          <= (L^2 D0^2/K) M^(1-(2B0+1)s).
For hard original atoms M=p^-omega(1), fixed B0, polynomial L,D0 and K=p^-o(1), this is p^-omega(1). Thus R313 cubic direct same-bank raw AP gate remains polynomial even with arbitrary overlapping role banks, without deleting their overlapping physical stock or treating repeated vertices as distinct. For finite measured Delta, retain it as an explicit subtraction before claiming any width.

## 2. Robust actual old-rank supply and pointwise cold certificate

For sigma a probability on actual bank T and 0<theta<1 let
    kappa_T(theta)=inf { Rank_c(S): S subset T actual, sigma(S)>=1-theta }.
This is the minimum real old homogeneous rank remaining after ANY actual small marginal deletion. By (313.1) choose a dual minimizer z_x in [0,1] with
    C_T(L sigma)=Rank_{c z}(T)+L E_sigma(1-z).
As C_T<=1, for 0<epsilon<1 its actual good set S={z_x>=1-epsilon} has sigma(S)>=1-1/(L epsilon). On that SAME physical S,
    Rank_c(S) <= C_T(L sigma)/(1-epsilon).
In particular when L>=1/(theta epsilon),
    C_T(L sigma)>=(1-epsilon) kappa_T(theta).              (313b.2)
The primal is a real clipped packet with expected weight >=that value and inclusion c_x Pr(x in I)<=L sigma_x, not an asserted existence of a single uniformly distributed maximum witness. Thus if kappa_A(theta)+kappa_B(theta)>=1+g>1, choose epsilon=g/8, L=8/(theta g). The clipped sum >=1+3g/4 (each kappa<=1). By (313.2)/(313b.1) (subtract actual Delta if banks overlap) the raw AP flow at exact original unaries sigma,tau has, for disjoint banks, mass at least
    (3g/4) K/(L^2 D0^2)
at arc exponent 1-(B0+1/2)s. With overlapping banks replace 3g/4 by its positive difference with Delta. This is a true measured deletion-robust rank-input gate, no assumed local price optimum or rank packet supplied by caller.

Conversely if actual raw e maxflow F_raw at exact sigma,tau and full exponent 1-(B0+1/2)s is cold, scaling each native cap by K/(L^2D0^2) preserves the raw unary and pair caps. Hence
    C_A(L sigma)+C_B(L tau)<=1+Delta+(L^2D0^2/K)F_raw.
Take the two actual good sets via the dual threshold and remove only their indicated vertices. They retain >=1-1/(L epsilon) of each supplied prior and satisfy
    Rank_c(S_A)+Rank_c(S_B)
       <= [1+Delta+(L^2D0^2/K)F_raw]/(1-epsilon).          (313b.3)
This is a concrete SAME-BANK cold certificate in terms of actual maximum old ranks after small prescribed-prior deletions, not only an entropy average. Normalize old c on S_A,S_B by these actual rank maxima; each is a feasible SAME support trial (not a globally feasible boost). For any genuine supplied literal e-law W with these unaries, erase the bad endpoint records (cost <=2/(L epsilon), without claiming independence). On every surviving actual record their two local price boost factors multiply to at least
    4 (1-epsilon)^2/[1+Delta+(L^2 D0^2/K)F_raw]^2
by AM-GM. No claim that these separately normalized vectors may simply be installed on the entire owner.

## 3. Exact two-cross-rank invoice on a common physical source

Now on a TRUE original full R35 least-positive-support owner, let A be one actual proper bank with given source prior sigma. Take two actual prescribed receiver banks B,C and priors tau_+,tau_-. Desired literal EDGE A-B uses stable rank u, desired literal NONEDGE A-C uses clique rank v. The two receiver banks may overlap each other and their source incidences, with respective actual identity costs Delta_+,Delta_- as in §1. Suppose all relevant priors have AP caps with same fixed exponent B0 and multiplier at most D0. For given L>=1 abbreviate
    A_u=C_A^u(L sigma), A_v=C_A^v(L sigma),
    B_u=C_B^u(L tau_+), C_v=C_C^v(L tau_-).
The actual local optima for both ranks at the SAME original source prior sigma have G_u+G_v<=B_A(sigma), by one true proper support comparison with both feasible weight vectors. Hence the R313 clipped-KL bound yields
    A_u A_v >= exp[-B_A(sigma)-2/(e_math L)].
Let F_+,F_- be the respective actual raw AP maxflow values at exact unaries and arc exponent 1-(B0+1/2)s; put e_j=Delta_j+(L^2 D0^2/K) F_j. The genuine capped-native inequalities give A_u<=1-B_u+e_+, A_v<=1-C_v+e_-. Thus
    (1-B_u+e_+)(1-C_v+e_-)
       >= exp[-B_A(sigma)-2/(e_math L)].                    (313b.4)
Both factors on left are nonnegative by their actual source rank inequalities. This is an exact simultaneous two-rank old-source invoice; it may force at least one of the two literal desired contacts to have polynomial width if the measured receiver receipts are high, without claiming their joint simultaneous realization on one vertex.

Different source laws: suppose A_+,A_- possibly overlapping actual source supports have given priors sigma_+,sigma_-, and kappa=sum_x min(sigma_+(x),sigma_-(x))>0 on the actual common support T. Define the actual common prior sigma0=min(sigma_+,sigma_-)/kappa. Then L kappa sigma0<=L sigma_+ and <=L sigma_- pointwise, so original source capped incomes in the two inequalities each dominate the corresponding C_T(L kappa sigma0). If T proper, the product lower bound is exp[-B_T(sigma0)-2/(e_math L kappa)] from the two actual local optima on this very same common prior. Monotonicity transfers this lower bound into (313b.4) with that exact right side, retaining original actual per-cut native error and identity bill. For kappa polynomial and L polynomial adjusted, the loss can be small; no combining separate hypothetical vertices or replacing common source by marginal overlaps without a true overlap measure. If T=V, use nonnegative global original score debt relative to eta instead of proper debt, as in R35.

## Status

These are real physical, old-price, two-rank receipts for fixed sources (and projection-overlap when actually given). The missing universal step is to force enough measured clipped receiver supply and low actual common source debt for every prescribed cold pair or to pay it by another original-score contradiction. Neither arbitrary source overlap nor positive receiver receipts are forced in this proof. No cyclic or multi-role joint gluing claim. General EH remains independently kernel-refuted.

Independent lane audited R313's cheaper old endpoint cost and derived the same-source product invoice and robust actual rank trimming; coordinator extended overlap identity cost and checked the exact constants and common-support prior monotonicity. No Lean compilation claimed.
