# Round 60 — Hall slack and the false exact-marginal bottleneck

**PARTIAL / OPEN.** The R58 rebuilding affinity with exact endpoint marginals is a sufficient certificate, but is not a necessary one, even for the full literal sign relation on fixed-H-free graphs. This is different from the R47 obstruction on a specially selected forest of an otherwise warm cut. We give a mass-tolerant harmonic dual and an exact Hall-slack bill for extending a protected partial record. The original fixed-H hard optimizer is NOT shown to force the tolerant certificate.

Inputs: R58 harmonic rebuilding (proofs/dot3-round58-hellinger-native-and-harmonic-master-dual.md), R59 fractional panels, Dot-2 R47 independent master resource, Astra35 original comparisons. Current four refs at synchronization: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 549f81c586294af8d81eaba72cbec2dfba0c86dc; Astra f60df377099b1212a245144d5326ab3b80939ce7.

## 1. Quantitative protected-record extension

Fix finite disjoint real banks X,Y, probability priors sigma,tau (positive on their supports), actual allowed relation E of the prescribed sign, and original feasible homogeneous price w. Assume a weak exact transport on E exists. For U subset X let N(U) denote its *entire actual E-neighborhood*, and slack d(U)=tau(N(U))-sigma(U)>=0. Let F be ANY real sublaw on E of mass g with unaries <=sigma,tau. It may have a specified attached master, history or other record which must be protected. For 0<=z<=1 define

    D(z,F) = max_{U subset X} [ z F(X\U,N(U)) - d(U) ].

The empty set ensures D>=0. There is a sublaw Q on E of mass exactly 1-D(z,F) with unaries <=sigma,tau, which retains all zF. No larger total mass is possible while retaining zF. If F carries real attached records, the protected labels and laws stay identical on those records; the additional mass may be assigned singleton masters. Additional restrictions on the NEW records must already be in E or be checked separately. No promise of retaining native caps on the added weak mass is made.

Proof: subtract zF from the two original endpoint supplies, leaving total supply 1-zg on both sides. The bipartite maxflow with infinite allowed arc capacities has deficit max_U[(sigma-zF_X)(U)-(tau-zF_Y)(N(U))]. All arcs from U end in N(U), so this is precisely D. Add the resulting residual flow without changing the protected records. This is an exact mincut identity on the named banks, with no transfer of measure. Necessity follows from that same cut for every extension. QED.

Consequences:
* A sublaw zF extends to exact prescribed unaries iff D(z,F)=0. Thus the exact maximum retainable fraction is min(1,min_{U:F(X\U,N(U))>0} d(U)/F(X\U,N(U))), empty min infinity.
* An actual arc is usable with positive mass in SOME exact transport iff it crosses no tight Hall cut, in the sense x notin U, y in N(U), d(U)=0. Necessity is immediate. For sufficiency choose a positive atom on that arc below both unary caps and the minimum positive slack of all cuts it crosses; finite hence positive. Such a law can be completed.
* For epsilon>0 let E_epsilon be the subset of literal arcs that cross no cut of slack <epsilon. Any protected F supported there with zg<=epsilon can be completed exactly. On other arcs no uniform positive retention can be inferred from mere weak feasibility. More generally D(z,F)<=zg, and can be evaluated by one genuine maxflow; there is no need to enumerate cuts. This statement does not assert that a warm native flow lies on E_epsilon.

## 2. A mass-tolerant harmonic dual

Keep the R58 orientation w_x>=w_y on actual arcs, and its old native m with caps sigma_x tau_y/w_x and unaries sigma,tau. Masters K are actual w-homogeneous subsets of X. Singleton masters are available. For q in [0,1] let mathcal Q_q consist of joint nonnegative Q(K,x,y) on literal E, x in K, with unaries <=sigma,tau, and |Q|>=q. The exact weak law makes every such set nonempty. Let

    A_q = max_{Q in Q_q,B probability on masters}
              sum_{K,y} sqrt(Q_KY(K,y) B_K tau_y).

Then m>=A_q^2/2 by the R58 constructive clipping proof, which only needs upper unaries. Exact rebuilding of R58 is q=1; the relevant direct paid-subreceipt gate needs only q=0 (or q<1 if near-full weak record supply is independently needed).

The exact dual for EVERY q is

    A_q^2 = inf ( E_sigma f + E_tau g - q h )
                   * max_K sum_{y:K cap E_y nonempty}
                                tau_y / min_{x in K cap E_y}(f_x+g_y-h),

where f_x,g_y,h>=0 and f_x+g_y-h>0 on every actual allowed arc, and E_y={x:xy in E}. For q=0 one may take h=0, so f,g are nonnegative. At q=1 this is equivalent by constant shifts to R58's signed-potential dual. No condition on wrong-sign pairs is used.

Proof: the same sqrt variational identity and compact convex minimax as R58 yield 2 A_q as the inf over positive t_{Ky} of the sum of (i) max_Q sum t_{Ky} Q_KY and (ii) max_K sum_y tau_y/t_{Ky}, ignoring empty eligible cells. Compactness of Q_q and B is literal finite; the identity also holds at zero entries by a limit, with uniform approximation on the compact primal using t in [1/R,R]. The first maximum is the transportation LP with nonnegative endpoint capacities and lower total mass q, edge objective max_{K containing x} t_{Ky}. Its dual has nonnegative f,g for upper caps and nonnegative h for the constraint -|Q|<=-q, objective E_sigma f+E_tau g-qh, arc constraints f_x+g_y-h>=t_{Ky}. This feasible minimum exists by finite LP duality. For fixed feasible potentials maximize t by setting it to that minimum across each real K,y; the reciprocal term decreases. Conversely every potential in the display gives admissible t. Both factors are positive: first dominates the positive expected sum on any exact transport, second has an actual nonempty term. Rescale f,g,h by a common scalar to optimize the sum and obtain the product. For q=0 eliminating h decreases the reciprocal objective without changing the first factor. At q=1 any signed R58 potentials can be made nonnegative by adding independent nonnegative constants to f,g and adding their sum to h; conversely shift -h into one potential. QED.

There is an exact quantitative link to protected mass. Suppose F includes arbitrary real masters, and a_F(B) is its Hellinger affinity against B times tau. For any z with D(z,F)<=1-q, complete zF using section 1 and assign actual singleton masters to the extra records. Keeping B fixed, coordinatewise monotonicity of square root gives A_q^2 >= z a_F(B)^2. In particular with any optimizing F,B for A_0, D(z,F)<=zg<=z, hence

    A_q^2 >= (1-q) A_0^2.

This loss may be improved by the measured Hall slack, and even eliminated when D(1,F)<=1-q. Thus polynomial tolerance in total weak mass costs at most a polynomial factor in the certificate. An exact common weak-law constraint is qualitatively different. None of these bounds assert that A_0 is polynomial in the full optimizer.

## 3. Fixed forbidden graph: full sign gate warm, exact affinity arbitrarily cold

For integers k>=1, r>=2, let n=kr. On each of X,Y take k disjoint cliques of size r, labels (j,c) with 1<=j<=r, 1<=c<=k, and index i=(j-1)k+c. For all actual cross pairs put the positive edge x_i y_l iff i<=l. This is the ENTIRE actual positive relation. Take sigma=tau uniform 1/n, and original feasible stable w=1/(2k) on both shores; every stable set meets each of the 2k cliques at most once. In fact stable rank is 1, using last-index layer X and first-index layer Y. If desired take feasible clique price v=1/(2r), since any clique occupies at most one clique per shore. No claim these are the two log-optimal prices. Orientation is equality, so R58 applies. The whole graph omits the fixed graph 2P3: any induced P3 must use both shores, hence has a cross edge, and any two disjoint cross edges have at least one cross edge between their endpoints unless already sharing an endpoint (the literal chain relation). Two induced anticomplete P3s are impossible.

Exact transports exist but are UNIQUE: on allowed arcs l-i>=0 and its expectation under the two uniform unaries is zero. Thus l=i almost surely. For any master assignment of this exact law, Cauchy on each K gives

    (sum_y sqrt(Q_KY(K,y) tau_y))^2 <= |K| Q_K(K)/n <= k Q_K(K)/n.

Summing and optimizing B as in R58 gives A_1^2<=1/r. Equality: use the master K_j={x_(j,c):all c}, which is a real stable set, assign each x in layer j to K_j on its diagonal pair. The r equal affinity coefficients give exactly 1/r. Equivalently all off-diagonal arcs cross tight prefix Hall cuts.

By contrast literal product restricted to E has mass (n+1)/(2n)>=1/2, valid old native cap and unaries. Assign each product record to its source layer K_j, with reference B uniform on layers. Its projected Q_KY<=B_K tau_y, hence affinity >= sum Q >=1/2. Therefore

    m>=1/2,     A_0^2>=1/4,     A_1^2=1/r.

In particular the exact rebuilding affinity can decay arbitrarily while the same full literal cut has a constant paid receipt. k can independently grow, making all old w tiny. This is a fixed-H countermodel to making *exact* rebuilding necessary for warm native capacity, not a counterexample to the actual hard-optimizer narrow-width implication or EH. For example under uniform original mu on 2n labels, u v=1/(4n) for the stated feasible prices and this fails the hard singleton lower bound K mu^s when s is small and the scales demand it. The sparse radius and full score also have not been established. Do not treat this fixture as a hard owner.

## 4. First open implication after this correction

The direct narrow-role target must NOT demand the exact q=1 rebuilding law unless indispensable so that its Hall slack is separately financed. A polynomial lower bound of A_0^2 (or actual native m) on the specified two-bank cut suffices for the R44/R41 downstream paid-receipt interface in its stated regime. If a near-full weak transportation law is needed as well, sections 1–2 preserve a polynomial affinity with inverse-polynomial allowed defect on the SAME banks; the added weak mass is not itself claimed paid. All actual signs fixed in E survive, original weights and unary ceilings are unchanged. Extra role pins, per-record caps and grade-free full-atom-power replay still require their own proofs. No full arbitrary-H result.

The first open implication remains: from fixed H and the full original comparisons on the reached physical cofibers, force a polynomial genuine direct receipt (or an adequately funded flexible master) OR a strict original-score violation. In particular do not spend a round trying to show a lower bound for A_1 simply from the existence of an exact weak transport. Tight Hall cuts remove genuine usable sign arcs from that optimization even on fixed-H hosts. The Hall deficiency is now an exact measurable invoice if exact or near-exact weak marginals are actually required.
