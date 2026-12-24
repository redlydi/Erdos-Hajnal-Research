# Round 119 — Group-correlated physical masks force a real weighted expansion alternative

**PARTIAL / Narrow-role width OPEN.** R118 circumvented the marginal-mask no-go of R117 with zero co-selection, but its entropy paid each individual source's log-degree. Here arbitrary actual source groups are activated together, so broad groups of overlapping receivers need pay only one union degree. The full original objective then yields a stronger obstruction than R118's average log-degree: in the measured cold and mandatory-occupancy regime, a genuine broad source stock remains on which **every** small actual subset has large weighted receiver expansion. An explicit fixed-H co-bipartite projective-plane construction shows why H-freeness and fixed-prior optimality alone do not eliminate such expansion, and exactly which full-optimizer hypotheses it lacks.

HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 bd2dfc3c16e028504f45ee40dac5c526753deca2, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Other branches unchanged. Inputs R118.1/.2 exact anticorrelated mask, R114.1 actual deletion rank upgrade. No new agents or Lean.

## 1. Grouped mask on the actual specified cut

Use exactly original m,u,v,p,s,xi, eta>0 and original R, pi=mR, old sparse radius y=1/p; write b_z=s m_z+xi pi_z. Fix disjoint actual X,Y, e, compatible price w, outside gaps k_x as in R118. Let B subset X nonempty, and take ANY finite partition of B into genuine nonempty disjoint physical groups C_i of m-masses c_i. No assumption of equal atoms, modules, or equal row profiles within a group.

For a fixed actual deletion F subset Y, Y0=Y minus F, define incidence of group i to an actual receiver z to mean at least one actual required-sign pair from C_i to z. Choose independent Bernoulli group activations of probabilities P_i>0, <=1 (strictly <1 whenever the group has any eligible receiver in Y0). Every old label x in C_i is initially retained iff its own group is activated, with trial weight m_x/P_i if retained. An original receiver z in Y0 survives iff NONE of its incident groups is activated; its probability is
    h_z=product_{i incident to z}(1-P_i)>0,
and its trial weight if retained is m_z/h_z. All other physical labels use their old mass. Every actual prescribed e pair from B to Y0 has zero co-selection. This is a true physical mask, not a quotient graph on group labels: actual labels remain distinct and all their old induced relations are unchanged.

The prior is unbiased, all nonzero multipliers>=1, and its exact expected entropy is
    L=sum_i c_i log(1/P_i)+sum_{z in Y0}m_z log(1/h_z).       (119.1)
If h_z>=exp(-H), set
    J=max_i [c_i/P_i+sum_{z incident to i, z in Y0}m_z/h_z].
Changing a single group activation changes any raw original binary row l by at most
    J_i(l)=m(C_i intersect l)/P_i+
                     sum_{z incident to i, z in Y0}m_z l_z/h_z.
As in R118, sum_i P_i J_i(l)^2<=J y(1+H exp(H)): the first contribution to sum_i P_i J_i(l) is exactly m(B intersect l), the second is <=H exp(H)m(Y0 intersect l), using sum of incident P_i<=-log h_z. This is a martingale variance bound for the independent GROUP choices, not independent receiver vertices. Conditioning on a retained actual source fixes one group to 1; conditioning on a retained actual receiver fixes all its incident groups to 0 and leaves all others independent. The same coupling changes its expected row by at most J or J H respectively. Hence under
    0<delta<=1, J max(1,H)<=delta y/2
the exact same conditional Bernstein bound as R118.1 holds:
    beta=exp[-delta^2 y/(16 J(1+H exp(H)))].
Delete F and real retained labels whose raw atom/open row fails (1+delta)y. Conditional failure cost per real label <=2beta m_z, even with arbitrarily many unequal atoms in one group. Every retained source has NO eligible receiver left in the original Y. R118.2's exact retained price comparison therefore applies without modification:

**Theorem 119.1 (grouped occupancy invoice).**
    (1-2beta) sum_{x in B}m_x[-log(1-k_x)]
       <= s L+b(F)+2beta(s+xi)+xi log(1+delta).              (119.2)
The proof uses the actual retained feasible price increase of R114.1 for each retained original source. No graph property of a representative or quotient group is needed. It follows directly from the unchanged exact raw gain ledger of R118.2. This removes the per-source atom-age price in the group entropy whenever legal receiver neighborhoods overlap within broad real groups.

## 2. Union tariff control

First choose an actual initial deletion F0 subset Y; initially compute group degree using ALL of Y minus F0:
    d_i=b({z in Y minus F0: exists x in C_i, G(x,z)=e}).
For t>0 take P_i=t c_i/(t c_i+d_i), deterministic 1 if d_i=0. Form h_z by the group incidence on Y minus F0. The total old tariff-weighted receiver congestion is
    sum_{z in Y minus F0} b_z log(1/h_z)
       =sum_i d_i log(1+t c_i/d_i)<=t m(B).
Thus actual additional deletion F1={z:log(1/h_z)>H} costs <=t m(B)/H for H>0. Keep the same P_i; deleting these receivers does not change any other receiver's h_z. On Y0=Y minus(F0 union F1), receiver entropy times s is <=t m(B), because b_z>=s m_z. Hence
    s L<=s sum_i c_i log(1+d_i/(t c_i))+t m(B),              (119.3)
    J<=max_i c_i+(1/t+exp(H)/s) max_i d_i.                 (119.4)
These are genuinely UNION degrees and source group masses, not sums of the individual neighborhood prices or virtual cofiber widths.

## 3. Cold native cut forces expansion on all small subsets of one real stock

Fix a genuine original source B_* subset X with c=m(B_*)>0, k_x>=kappa in (0,1) for every source there. Original priors sigma,tau with m|X<=D_X sigma, m|Y<=D_Y tau, D_X,D_Y>=1, give native optimum n with original required-sign arc cap sigma_x tau_z/max(opposite old price). All old prices<=1. Let bmax=s+xi p. Suppose
    n<=min(c/(4D_X), kappa c/(128 bmax D_Y)).               (119.5)
By the real native mincut, choose F_X subset X,F0 subset Y with m(F_X)<=D_X n, m(F0)<=D_Y n and surviving ordinary cross mass <=D_X D_Y n. We can keep F_X outside the mask itself; define B'=B_* minus F_X of mass>=3c/4. The fixed receiver deletion tariff b(F0)<=kappa c/128.

Set t=kappa/32, H=1. Choose any positive width and degree limits c0,d0 and 0<delta<=1 such that
    J0=c0+(1/t+exp(1)/s)d0 <=delta y/2,
    xi log(1+delta)<=kappa c/64,
    beta0=exp[-delta^2 y/(16 J0(1+exp(1)))]
                  <=min(1/16,kappa c/(256(s+xi))).          (119.6)
These are measured original scale conditions, not claimed for arbitrary large group widths. Define rstar=t(exp(kappa/(8s))-1)>0. An actual nonempty group C subset B' is cheap precisely if
    m(C)<=c0,   d(C):=b(N_e(C) intersect (Y minus F0))<=d0,
    d(C)<=rstar m(C).                                      (119.7)

**Theorem 119.2 (real expansion alternative).** Under (119.5)--(119.6) there is one actual B_bad subset B' of mass>c/2 such that for every nonempty actual C subset B_bad with m(C)<=c0,
    b(N_e(C) intersect (Y minus F0)) >
                             min(d0,rstar m(C)).           (119.8)
In particular on widths at most min(c0,d0/rstar), every source subset expands by factor rstar in the shared original receiver tariff on the very same designated Y minus F0. A native return and the expansion alternative are a quantitative dichotomy (when the original occupancy and influence hypotheses are present).

Proof. Suppose there were a pairwise disjoint family of cheap groups whose mass c' was at least c/4; use them as the actual partition of their physical union B. With the choices in section 2, J<=J0 and beta<=beta0, fixed F0 tariff<=kappa c'/32, actual high-congestion F1 tariff<=t c'. The cheap-group log-degree cost <=kappa c'/8 follows from (119.7) and the definition of rstar. Receiver entropy cost <=t c', radius term<=kappa c'/16, row deletion charge<=kappa c'/32. The total right side of (119.2) is at most 10 kappa c'/32, whereas the left side>=7 kappa c'/8. Contradiction to the exact original score. Hence EVERY such disjoint cheap packing has total mass<c/4.

Take a maximal disjoint family of cheap actual groups (finite, and may be empty). The remaining B_bad has mass>3c/4-c/4=c/2. If a surviving C within c0 failed (119.8), then d(C)<=d0 and d(C)<=rstar m(C), making it another cheap group disjoint from the maximal packing. This is impossible. All source labels and the receiver union are real original labels, and no subgraph carries a separately optimized measure. QED.

The theorem is stronger than R118.8's average single-label log-degree obstruction: it prevents all affordable group compressions on a broad remaining real source stock. For large kappa/s, the factor rstar grows exponentially in that ratio. If the original outside gap is near zero, the expansion information becomes weak; this exact dependence cannot be suppressed. Also an arbitrarily high weighted expansion at polynomial small widths does not, without structural constraints, imply a lower ordinary edge density: sparse large-degree expanders may meet it. We have not proved the needed arbitrary-H structural restriction under the entire hard optimizer.

## 4. Explicit fixed-H expansion obstruction to discarding the optimizer

For arbitrarily large prime q, use the actual projective plane over the finite field F_q: X consists of one-dimensional subspaces of F_q^3 (points), Y of nonzero linear forms up to scalar (lines). Each side size N=q^2+q+1, each point incident with d=q+1 lines, every pair of distinct points incident with exactly one common line. These follow directly by counting nonzero vectors up to a nonzero scalar, and from two distinct point directions spanning a two-dimensional subspace whose annihilator is one-dimensional.

Form actual graph with X and Y each a clique and cross edges precisely the incidences. H=3K1 is fixed and absent (any independent set hits each clique at most once). All cross signs are literal. Put old m_z=1/(2N). For fixed prior m use u_z=1/2 for stable price, v_z=1/N for clique price. Both feasible: stable size<=2, clique size<=N since no incidence K_{2,2}, and any mixed clique has one side singleton and at most d other labels, d+1<=N. Actual saturated laws with w_x Pr(x in packet)=m_x exist: for clique, uniform choice of whole X or whole Y; for stable, uniform actual cross nonincidence pair (regular nonincidence relation). Thus both prices are separately exactly optimal for fixed prior: for any true feasible w', E_m log(w'/w)<=E_m(w'/w-1)=E_packet sum w'-1<=0.

On required edge cut e=1 take sigma=tau uniform. True weak pair law uniform on all incidence edges has mass 1 and exact bank unaries. True native pair arc cap is 2/N^2 (opposite price u=1/2), and saturating all arcs obeys unaries once 2d<=N. Hence actual native optimum n=2d/N ->0. For every actual C of k points, incidence counts ell_z give sum ell_z=k d and sum ell_z^2=k d+k(k-1). By Cauchy,
    |N(C)|>= k d^2/(d+k-1).
This is >=kd/2 for k<=d and >=N/2 for k>=d, so for any uniform receiver tariff b_z=beta m_z, beta>0, the weighted expansion is at least
    min(beta d m(C)/2, b(Y)/2).
Thus even a fixed induced-H-free graph, with exact stationary-saturated fixed-prior rank weights, can have a cold required cut and arbitrarily high weighted expansion up to saturation. It explains why one cannot assert that arbitrary H-freeness forces a cheap grouping.

**Full-optimizer audit of this example.** It is NOT a counterexample to the complete theorem or to EH: every source has outside-compatible rank 1 already on its full own clique, so k_x=0. Moreover u_z v_z=1/(2N)=m_z, old radius is of constant order (both degree orientations have chosen max degree ~N on 2N labels), p stays bounded. When s->0 the hard singleton floor K m_z^s fails, and the full score (s-1)log(2N)-xi log y is negative for the hard xi->0 regime. It only refutes replacing the missing full-optimizer structural argument by a fixed-H or fixed-prior expansion argument. The exact finite base weights and signs are genuine.

## 5. Audit and open implication

Finite deterministic JS checks on actual grouped bipartite masks: 300 ten-label graphs, 3,000 unbiased physical marginals, 40,848 forbidden co-selection checks, 600 entropy and congestion bills, 24,000 conditional row-mean bounds, 2,400 martingale variance bounds. Explicit finite planes q=2,3,5,7 checked incidence degrees and pair common neighbors, with 931 subset expansion comparisons; the construction proof handles all primes. No independent new agent or Lean proof; these checks do not establish hard optimizer existence.

The new mechanism avoids paying deg/m per source when receiver unions overlap, and gives a genuine weighted expansion alternative on all small physical subsets in a single broad surviving stock. First remaining implication: show that arbitrary fixed H and the full hard optimizer force either sufficiently paid required-sign native return or prohibit (119.8) when the occupancy gap is present, and treat absent/very small mandatory occupancy by an independent score/replay argument. H-freeness and exact fixed-prior rank prices alone cannot do this (section 4). The full narrow-role gate G(C) from R62 remains OPEN, as does general EH.
