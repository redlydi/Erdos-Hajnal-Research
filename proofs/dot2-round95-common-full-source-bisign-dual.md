# R95 CP04 — common almost-full source dual on all original neighborhoods
PARTIAL. A genuine common source and two families of actual witness incidences, not a simultaneous signed embedding. Original R35 LOG only. Strengthens CP03 7e0bc9e3d2c02182cb7bec0eef4db104bd5cbe28.

In CP03 replace the marker packet I by ALL actual labels a with any fixed positive reference c_a summing to one, and take D(x)=N_red[x]. There is no need for the reference marker family itself to be stable. For either old price w=u or v, use the actual compatible sets of that sign as T, column constraints sum_{x in T}w_x q(a|x)≤c_a C_a, and Ctot=sum c_a C_a. The precise proof of CP03 is unchanged: column support lies in the same actual red closed neighborhood N_red[a], hence D_a≥P-o(1); trial price is w q/(c_a C_a) and the other original price is unchanged. For the residual column use both old weights. Activity cancels under the original barycenter. The all-marker dual has the stated actual incidence r_a^w and f^w≤L m where L=p^{1/2}.

In fact the routed mass R in an optimal primal is o(1), not just <1/2. For R>0 (the R=0 case is immediate), Ctot≤L from the trivial solution. The CP03 necessary inequality implies
  R[(1/2-s)P] ≤ xi P - R log R + s(1-R)log(1/(1-R)) + o(1).
Use R log R≥-1/e and (1-R)log(1/(1-R))≤1/e, including boundary values by continuity. Thus R=O(xi+1/P). Strong duality gives F_w=sum f^w≥L[1-O(xi+1/P)]. Both signs have common physical old m, so the pointwise minimum f=min(f^u,f^v) has
  f≤Lm, F=sum f≥L[1-O(xi+1/P)].
Consequently rho=f/F is an actual common probability with rho≤(1+o(1))m, and for EVERY physical a and EVERY x∈N_red[a] both actual old-sign incidence laws dominate F rho_x:
  r_a^u(x)≥f_x, r_a^v(x)≥f_x.
Each family member is a mixture of actual stable or clique packets, with total mixture mass ≤1. The proof does not couple the random choices of those packets, and says nothing about a specific tuple of required distinct endpoints appearing together.

One can also take L=p^{1-delta} for a fixed delta∈(0,1) (or delta→0 with delta≫s+xi+1/P); the identical estimate gives R=O((xi+1/P)/(delta-s)) and the appropriate near-full f. In the stable dual x↦f_x/u_x is clique-feasible: in any actual nonempty clique C choose a∈C, so C⊂N_red[a], sum_{x∈C} f_x/u_x≤sum_{x∈C} r_a^u(x)/u_x≤1. This price is not generally profitable: f≤Lm and the original Euler floor imply (f/u)/v≤L K^{-1}M^{1-s}, which tends to zero in the hard ancient hierarchy for L=p^{1-delta} and fixed delta>0. More generally the lower bounds on neighborhood incidences do not exceed the old rank floor at the near-full-source parameter cost.

This eliminates the need to align the diffuse SOURCE separately for the two signs or separately for each chosen marker, but does not eliminate HISTORY or positive contact/chord alignment. Dot-1 R112 CP05 (e2278e0e973cd5abf2fc054aee96e760de8e418d) avoids lists of comparable-age peers in near-full rooted packets; it does not let us insert a prescribed positive donor into one of these dual packets while preserving its original prices and all other signs. Exact failure to prove a joint law persists.
