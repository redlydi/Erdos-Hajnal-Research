# R195 — One exact hard history, all certified motifs, all old-price projections

**PROVEN. Narrow-role width OPEN.** R184 gives a nonstationary local motif packing, R194 exact ordinary binary refresh on a common critical subset, Dot1 R96 CP04 exact hard state from measured residual box witnesses, and R97 CP02 interleaved original-fiber peels. Combining their ACTUAL inequalities gives the following stronger R64 replay: on one nearfull literal subset of a viable legal history, every designated coordinate admits every motif in an arbitrary fixed finite menu of EH-certified graphs with exact common root incidence and ALL subset caps, at the original tariffs, with no division by the mass remaining in any individual fiber. No local criticality or radius minimization is required. All proper induced subgraphs of a minimal bad H may be used, but not H itself by the same certificate. This does not force a paid initial seam on arbitrary distinct banks.

Sync: Dot1 59b57f84f3303e427ca3c6144478d18affebe6d3, Dot2 66e3d7c43138612e2bc3b3f363435fbdd8f6d5a6, Dot3 04fff3e985ec423a63acf8f4b63d1236390edc7f, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. Read actual Dot1 R97 CP02/04, R96 CP04, Dot2 R82 CP03/09/10, and R184/R194. R82's sampled exterior Hall reduces the projection loss but remains a foreign tester result; no LOG to LOGCARD transfer is made. Here the motif certificate and finite subset LP suffice.

## 1. Certified actual motif caps on every residual

Let rho be a probability on one finite physical candidate stock. For each motif F in a finite menu, f=|F|>=2, let 0<ell_F(x)<=1 be old physical tariffs with the property
    every actual F-free stock U has sum_U ell_F <=1.      (195.1)
R184 proves this for EH-certified F, for example ell_F=(uv)^k/C_F with k>1/delta_F and C_F chosen there. The proof uses the actual old feasible u,v and the established EH property for F only. For F a single positive or negative edge, one can take the corresponding conflict price u or v directly. F=K1 is the identity operation.

Fix 0<epsilon<1. Assume for ALL physical labels and all motifs
    2 rho_x/(epsilon ell_F(x)) <=1.                     (195.2)
For each nonempty subset S of at most f actual labels define FIXED original projection capacity
    b_F(S)=min_{x in S}ell_F(x) prod_{x in S} rho_x/ell_F(x).
This is a budget on all injections of that actual subset into a motif, not a budget on unrelated copies of the same role.

On any actual residual U of rho-mass r>=epsilon, R184.2 applied to tau=rho|U/r gives genuine unordered F-set packing of mass >=a_F=1/(3^f-1), with all nonempty subset incidences <=b_F(S)/r^|S|. For completeness, LP dual covers each actual F-set by nonnegative costs d_S on its nonempty subsets. If sum d_S b_tau(S)<a_F, mark S when d_S>=a_F 2^|S|. Independently sample labels at 2 tau_x/ell_F(x)<=1; expected ell-mass 2. Delete one minimum-price label from each marked fully sampled subset, charging it at most once in the actual removed union. Expected removed weight <=sum_marked 2^|S| b_tau(S)<1. Some actual remaining stock has ell-mass>1 so contains F; none of its subsets marked, and its dual cover sum <a_F(3^f-1)=1, contradiction. No assertion of EH for the ambient forbidden H. Scale witness down by r^f. Every original b_F(S) is now obeyed, and mass >= a_F r^f >= c_F r, c_F=a_F epsilon^(f-1). This supplies the entire residual-witness hypothesis, rather than assuming it.

## 2. Exact finite hard peel with full projection prices

There is one actual U* of original rho-mass at least
    1 - epsilon sum_F (2|F|-1)                         (195.3)
such that for EVERY F there is actual nonnegative F-set mass X_F(E) supported on sets entirely in U*, satisfying
    (1/f) sum_{E containing x} X_F(E)=rho_x (x in U*),
    sum_{E containing S} X_F(E)<=H_F b_F(S),             (195.4)
where H_F=4 f (2^f-1)/c_F. These are simultaneous ORIGINAL projection caps; no rescaling by individual retained fiber mass in their statement.

Proof: at any current U where a prescribed layer F is infeasible, finite separation/LP gives real f_x and nonnegative t_S with
    avg_{x in E} f_x <= sum_{nonempty S subset E} t_S
for every actual F-set in U, yet sum_U rho_x f_x > H_F sum_S b_F(S)t_S. This is the dual of exact incidence equalities and upper subset constraints; free f_x and nonnegative t_S are essential. Put d_f=2^f-1. For u>0, I_u={x:f_x>u}, R_u={x:f_x<-u/[2(f-1)]}. Any available F-set touching I_u and avoiding R_u has average >u/(2f), so contains some marked S with t_S>u/(2f d_f). Put B(u)=sum of original b_F(S) over marked subsets. Exact layer-cake identities
    int [rho(I_u)-rho(R_u)/(2(f-1))] du = sum_U rho_x f_x,
    int B(u) du = 2 f d_f sum_S b_F(S)t_S
yield a u with
    rho(I_u)-rho(R_u)/(2(f-1)) > H_F B(u)/(2 f d_f).
Delete the actual I_u union R_u, cost <(2f-1)rho(I_u); charge I_u and the marked subsets to this layer. In particular I_u is nonempty and B(u)<(2f d_f/H_F)rho(I_u).

For a fixed layer let C_F be the union of ALL its charged I pieces; any actual F-set inside C_F lies in the residual at its earliest touched deletion, meets its I and avoids its R, because the deleted R pieces never appear in any charged I later or earlier. It must hit some recorded marked subset. If rho(C_F)>=epsilon, section 1 gives an actual witness supported entirely there with all b_F subset caps and mass >=c_F rho(C_F). By a true union bound over recorded marks its mass is <=sum B(u)<(2f d_f/H_F)rho(C_F)=c_F rho(C_F)/2, contradiction. Thus total charged I mass<epsilon per layer. Sum deletion costs to prove (195.3); finite termination follows from nonempty deletions. The final U* simultaneously satisfies all constraints for all layers. Exact equalities in (195.4) give total motif mass rho(U*) and make the randomized uniform incident label exactly the retained old marginal.

This proof also permits arbitrary interposed deletions from DIFFERENT mechanisms, as long as all later charges are disjoint from previously deleted labels. A layer's own chronological charge bound is unchanged; the extra deletions must be charged separately. This property is what enables the common history below.

## 3. Exact simultaneous original-history replay, no renormalization leak

Let P be a genuine legal h-role sublaw of mass g>0 on actual distinct tuples, and k designated coordinates i. For each coordinate and frozen actual history z (all other labels) let rho_{i,z}=P(i|z) be its ORIGINAL conditional prior. Good original histories have mass >=(1-e_i)g and satisfy (195.2) with the same fixed epsilon and motif menu. A bad history is marked, not required to have any new motif. Use one literal current subset of original records. Interleave failed peels from section 2 on arbitrary current good fibers, always with FIXED original rho_{i,z}; charge deletion to the actual (i,z,F) key weighted by original P(z). Other coordinates' removals only reduce the current stock, so the earliest-deletion argument applies within each fixed key. Sum P(z)<=g for each i. Final common record subset P* has mass
    g* >= [1-k epsilon sum_F(2|F|-1)]g.                  (195.5)
All original proper and full caps remain inherited as restrictions. For every current nonempty good fiber and every F, (195.4) gives an actual F-set law with exact row ORIGINAL rho_x restricted to that fiber. The repeated history measure is NOT reoptimized. Zero fibers are ignored.

To refresh a coordinate of state r=(z,x) from P*/g*, sample actual F-set E containing x with probability X_F(E)/(f rho_x). This integrates to 1 by the exact row. Rooted at x this contains f-1 real NEW choices in the same fixed original physical bank. Every outside label z retains ALL its originally prescribed signs to each member of E, and every new label is distinct from z and the other members of E. Each member can replace x in the original state. Choosing a uniformly random member, or another member uniformly excluding x, is stationary on the same conditional state; indeed the joint mass of (E,root) is X_F(E)/f before normalization, and conditional on E the root is uniform. Fixed nonuniform choices of a graph-theoretic role of a nontransitive F need not be stationary. In particular arbitrary fixed labeled role equality is NOT asserted. For homogeneous sign motifs all orderings have the same actual sign pattern; uniformly order the other f-1 members in this case, or retain the actual F adjacency matrix in the general case.

For any nonempty actual subset S of additional distinct labels (|S|<f), the rooted conditional incidence is bounded by
    Pr(S subset E minus {x}|z,x)
       = sum_{E containing S union {x}} X_F(E)/(f rho_x)
       <= (H_F/f) prod_{y in S} rho_{i,z}(y)/ell_F(y).    (195.6)
This is the actual full and EVERY introduced-subset cap. No 1/r penalty from the small surviving mass r of a fiber! If one retains any one of the f motif labels and arbitrary old history coordinates, its uniformly ordered projection in the resulting motif record is precisely the corresponding old P* projection (after ordering uniformly over actual labels, not fixed isomorphism roles). Each such label may thus serve as a new root without moving the conditional carrier. Integrate (195.6) against that exact retained projection to get the corresponding old-root-plus-new-subset caps. A fixed finite rooted branching update schedule using uniformly ordered slots is stationary at each visited existing root state. Visits to original bad histories cost at most (g/g*) sum e_i over scheduled updates; reject actual collisions with all previously used distinct logical labels, with probability per new slot at most max_y (H_F/f)rho_{i,z}(y)/ell_F(y) times their count. Additional foreign signs between unrelated branches require separate tests.

## 4. Explicit R64 age-power scale and limit

On actual R64 with W from R188, u,v>=1/W, a=M^s0, use good original conditionals rho<=D m, D<=a^-A. For a finite menu choose k_max exponent Kappa and constants C0 such that every ell_F>=C0^-1 W^(-2 Kappa); homogeneous binary tariffs also satisfy this after enlargement. (195.2) follows from
    2 D M C0 W^(2 Kappa) <=epsilon.
This holds late for fixed age-power epsilon, D and W since M=a^(1/s0). The conditional introduced-subset cap (195.6) is at most (H_F/f) (D C0 W^(2 Kappa))^|S| prod_S m. All factors are fixed age powers for fixed menu, number roles and epsilon=a^B (or fixed epsilon). No assumption that the pair of endpoint atoms themselves are comparable in ratio; only actual R64 global envelope is used. On an existing full paid original record law, a fixed finite branching extension therefore retains all introduced face caps and is again paid at the R188 sufficient scale. If original Q has only proper caps, a face retaining an already unpaid full base is not magically paid.

This is stronger than R194 for multi-slot refreshes: an arbitrarily high fixed menu (all certified motifs, not just binary signs) gives one exact nearfull state rather than a collection of unrelated nearfull root laws or a constant-mass critical subset. It preserves all old-price projection capacities of the introduced labels, with no count of history cells, no denominator loss from later peels, and no unknown initial motif existence on each residual. The general F replay is unordered/mixed actual role labeling; a specific prescribed internal graph-theoretic root still requires a rooted feasibility theorem.

First unresolved implication remains R188: on *arbitrary two distinct pinned cofibers* with only a weak legal joint law and proper atom-power caps, derive ordinary required-sign conditional product density >=a^C or strict original comparison violation. Neither exact replay inside already viable single-coordinate fibers nor simultaneous unrestricted motifs provides that missing condition. In particular an arbitrary weak law may have single-coordinate full conditionals supported on individual atoms, failing (195.2). No new workers, Codex or Lean. Analytic audit checks the LP sign, earliest-deletion charge, original fixed per-fiber incidence, physical root symmetrization and the distinction between nontransitive graph roles and uniformly ordered slots. No claim of full EH or NRW closure.
