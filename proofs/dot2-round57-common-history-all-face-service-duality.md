# R57: common-history service duality, including all mixed projection caps

PARTIAL, same physical labels; independent information worker and audit. This is a joint-law reduction, not a proof of universal one-wing progress.

## 1. General finite service partition theorem

Let Hcal be the finite set of actual allowed planted histories, with k prescribed further donor roles. For each i, let P_i be a compact convex downward subset of nonnegative history vectors containing zero. In the application P_i is the projection onto the history marginal of sublaws F_i(h,y) on actual legal arcs y in the literal signed cell A_i(h), with any fixed nonnegative upper face capacities, actual old receiver quotas, and optional linear homogeneous inequalities

 F_i(h,y) <= B_i q_i(y) sum_z F_i(h,z).

All retained roles use original labels and original q_i (e.g. q_i(y)=m_y/w_y). Downward closure follows by thinning an entire row by the same factor. All face caps only decrease, and the displayed conditional constraint is invariant under row thinning. A further P_0 may be the admissible planted history polytope, with original proper caps on every history projection, not a particular supplied law. This allows NEW admissible history laws, with no law-repair quantifier. Denote the number of polytopes by l (k or k+1).

Define f_i(T)=max sum_h x_h over x in P_i supported on T. Let g=max sum z over z in intersection P_i. Then

 g <= min_partition sum_i f_i(T_i) <= l g.                 (CH)

Proof: introduce x_i in P_i, z>=0, z<=x_i. By downward closure this is equivalent to common service. Relax only z<=x_i with multipliers lambda_i(h)>=0. Finite LP strong dual gives
 g=min_{lambda_i>=0, sum_i lambda_i(h)>=1} sum_i support_{P_i}(lambda_i).
One may decrease multipliers to sum exactly 1 (all supports monotone). In a minimizing dual put S_i={h:lambda_i(h)>=1/l}; these cover histories. A maximizing service supported on S_i gives support>=f_i(S_i)/l, by nonnegativity. Assign each actual h to one admissible S_i to form a partition T_i. Monotonicity proves the upper inequality; every common feasible z restricts to feasible service on each T_i, proving the lower. No independence, product law, or cardinality bound on histories is used.

If P_0 is included, T_0 carries at most l g under EVERY admissible history law. All remaining histories belong to a fixed failing-wing class, chosen independently of a later permissible law. If instead a fixed probability r bounds every P_i coordinatewise and f_i(T)>=a whenever r(T)>=1/k, then g>=a/k; if f_i(T)>=a r(T)^beta for all T, beta>=1, then g>=a/k^beta by Jensen. Thus the missing robust theorem can be asked for ONE wing on arbitrary actual adaptive history subsets, with the original unrenormalized costs, not independent whole-history reruns.

## 2. Simultaneous all-face replay

Let z common feasible of total g>0. Thin realizing F_i down to exactly z. Conditional on the SAME h with mass z_h, choose each further donor according to F_i(h,y)/z_h. The outcome is a real signed law whenever required signs are those from h to each new role and the different donor cells are disjoint within each h; unspecified donor-donor bits remain free. If foreign signs required they must be paid or checked separately. By the linear homogeneous inequalities all conditional donor kernels <=B_i q_i(y). Thus for a history face C and new role subset S its joint mass at (h_C,y_S) is <=z_C(h_C) product_{i in S} B_i q_i(y_i). If the desired full cap is native (mass <= poly times product q over all retained coordinates times minimum old grade), keep the actual cap on a mixed face consisting of C and the one role i with smallest grade when that minimum belongs to S. Bound all other kernels by B_j q_j. If minimum belongs to C, keep the history cap instead. For atom-power faces apply q_i<=K^-1 m_i^{1-s}, or the exact old floor used in the given owner. This proves polynomial replay losses for fixed k provided each service LP contains ALL needed mixed one-donor face caps with fixed original cost, and has the displayed self-normalized conditional constraints. Receiver unaries alone cannot ensure these mixed caps. In particular a warm common service suffices for arbitrary star extensions with free foreign signs, not arbitrary cycles or already prescribed donor-donor edges.

## 3. Classical Hall special case and genuine obstruction

With history capacities r_h, donor quotas b_y, arc caps c(h,y), the service rank on T is exactly
 f(T)=min_{B subset T} [r(T minus B)+sum_y min(b_y,sum_{h in B} c(h,y))]
by finite network mincut. It is submodular: receiver summands are monotone submodular truncations of modular weights, and convolution with r(T minus B) preserves the union/intersection inequality (take minimizing B on each of two given sets, use their union and intersection). The entire service polytope is the polymatroid x(T)<=f(T), by the same mincut applied to demands x_h. These statements require actual arcs. For k=2, classical polymatroid intersection yields exact partition formula; (CH) itself never requires that theorem.

Factor 1 in (CH) is false for three wings. Three histories h1,h2,h3 have respective single allowed donors (a1,b1,c1),(a1,b2,c2),(a3,b2,c1), all donors and histories have capacity 1, each role set physically disjoint. Real joint service inequalities x1+x2<=1, x2+x3<=1, x1+x3<=1 give g=3/2. Every partition of histories into failing wings has total service >=2 (no one donor shared by all three), and a partition of cost 2 exists. This is a finite service counterexample, not an EH optimizer counterexample.

## 4. Exact signed physical donor invoice

For one sign w, let Pi be one original w-saturated packet law with incidence m, so Pi(I|y)=Pi(I) w_y/m_y for actual y in I. Given ANY actual legal donor law Q(h,y), couple I by that exact Palm kernel. Writing q_y=m_y/w_y, compare triple density to Q_h Pi(I) times counting measure on y in I. Chain rule gives the exact equality
 E_Q log[Q(y|h)/q_y]
 = D(Q_{hI}||Q_h tensor Pi)-H(Y|h,I)
 = I(h;I)+D(Q_I||Pi)-H(Y|h,I).
Data processing D(Q_I||Pi)<=D(Q_Y||m). No positive lower bound for signed debt follows merely from high information if the posterior entropy H(Y|h,I) is also high. If Q_Y=m, redesigning the conditional code while keeping the same Q cannot change the left side.

If under r tensor Pi one true packet I hits every one of k literal donor cells A_i(h) with mass P, let f(h)=Pi(I hits every cell). Then q(A_i(h))>=f(h) for each i by the same original incidence. Hence E_r product_i q(A_i(h))>=E f^k>=P^k. A law supported on the hit event with finite KL<=B relative r tensor Pi forces P>=exp(-B) by binary data processing. This is a genuine common packet criterion, not a way of obtaining that law from separate one-wing witnesses.

## Status

Independent audit of network and partition steps passed. Worker finite checks on 240 instances (99,840 submodularity and 479,520 LP vertex checks) support the analytic proof; not used as proof. General (CH) handles mixed nonlaminar caps by convex downward service, and P_0 keeps the correct new-law quantifier. Still missing: robust polynomial one-wing conditional service in every actual adaptive large class under full old optimizer, and required signs among new donors. Neither EH nor arbitrary fixed-bank width is closed.
