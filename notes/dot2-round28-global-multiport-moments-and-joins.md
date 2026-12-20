# Round 28 — higher-order physical moments and paid genuine joins

PROVEN under explicit inherited-rank and pattern hypotheses below. These estimates do not settle the closure for general H.

## 1. Direct information inequality for strict overlap (no probe transcript)

Use D,A,B, alpha, pi,rho and the absent physical corner of the companion strict-overlap note. Let nu=mu restricted to D and normalized. Assume all actual x in D have h_A(x)=pi(N(x)) in [a,2a], h_B(x)=rho(N(x)) in [b,2b], with a,b>0. Draw X from nu; independently given this *same actual X* draw A' from pi conditioned on N(X) and B' from rho conditioned on N(X). Set W(a',b')=nu(N(a') cap N(b')). Assume the exact inherited stable floor on D with exponent theta in (0,1). Then the probe-free bound (R28.1) gives E_{pi rho} W^theta <= C(a+b).

For P the real pair law just defined,

    W/(4ab) <= dP_AB / d(pi rho) <= W/(ab),
    E_P W^(theta-1) <= C(a+b)/(ab).

These follow by integrating 1_{X in C_ab}/(h_A(X)h_B(X)); no independent unconditional pair assumption. W>0 almost surely under P. Jensen for log gives

    KL(P_AB || pi rho)
       >= log(1/(4ab)) - [log(C(a+b)/(ab))]/(1-theta).                     (M1)

Let Y_A=max_{a' in A} nu(N(a')), Y_B analogously. Since P_A'/pi<=Y_A/a and P_B'/rho<=Y_B/b, the chain identity for KL yields

    I(A';B') >= log(1/(4Y_A Y_B))
                          - [log(C(a+b)/(ab))]/(1-theta).                (M2)

In particular if a,b,Y_A,Y_B are all within fixed factors of a common eta tending to zero, then I(A';B') >= (1-O(theta)) log(1/eta)-O(1). Since I(X;A')<=log(1/a) and I(X;B')<=log(1/b), conditional independence at the same real donor implies

    I(X;A' | B'), I(X;B' | A') <= O(theta log(1/eta)+1).                  (M3)

A concrete reassembly gain follows: draw B' from its actual marginal, then independently conditional on it draw X from its actual posterior and A' from its actual posterior. This decoupled law realizes the true edge XA' with probability at least exp(-I(X;A'|B')). Indeed under the original joint law the edge event has probability one; its relative entropy against the decoupled law is I(X;A'|B'), at least minus log of that event's decoupled probability. Thus the same-marker posterior permits positive transport at cost eta^O(theta) in the saturated balanced case. It supplies positive edges only, not the two exclusive bits of the strict overlap. In the hard window theta log(1/eta) may diverge. Even zero conditional information is consistent with identical token channels; interpreting (M3) as physical near-purity of a quotient or as a strict rank gain is unjustified.

## 2. Arbitrary fixed profile patterns with independent missed roles

Let k=|S| be fixed and r>=2 watched guard banks. All are actual disjoint sets: donor stock D and guard banks A_1,...,A_r with distributions pi_j. We assume no tuple consisting of x in D, distinct y_1,...,y_k in N(x) cap D, and one real a_j in each A_j missing x, with exact prescribed k by r incidence matrix T at (y_i,a_j). The y_i-y_i' bits are free. This is the independent-missed-role relaxed lift interface ONLY once the other exact roles have been verified on the same product. No arbitrary H claim.

In the original normalized owner suppose max stable rank<=1, original max atom M=p^(-omega(1)), f_x=u_x v_x>=K mu_x^s, u_x,v_x<=1, s,xi=o(1), K=e^(-xi)p^(-xi). For real subset C the floor alpha(C)>=K mu(C)^s supplies an equalized stable packet law with

    u_x Pr(x selected)=(1-s) K mu(C)^s mu_x/mu(C).                       (M4)

Proof: for any nonnegative prices h_x, restriction to upper level sets and rank floor give max stable sum u_x h_x >= K mu(C)^s sup_{0<t<=1} t^s h_down(t), where h_down is the decreasing rearrangement under normalized mu on C. Integrating t^-s shows this dominates the scalar product with the RHS incidence vector; separation of the downward-closed convex hull of actual stable incidences proves (M4). In particular the individual inclusion probability is <=mu_x^{1-s}/mu(C), using u_x>=K mu_x^s. This is a true physical packet on original weights, not a local reoptimization.

Fix arbitrary polynomial-length probe lists in the r banks. Assign donors with exactly one hit per list to the corresponding disjoint coordinate cell. Consider any subfamily of cells with mu(C)>=p^-D0, for fixed D0, with represented coordinate counts n_1,...,n_r and product L0=prod n_j. A cell is strongly touched by x if it contains >=k distinct actual neighbors of x. Delete coordinate values belonging to x's own code. The resulting local strongly touched hypergraph contains no complete 2 by ... by 2 box. Otherwise choose a positive and negative slot in each coordinate and use the exact word T_i to pick a neighboring donor in its corresponding box cell. For repeated words choose distinct donors from the >=k real neighbors. Exact-one gives the required nonedges to each chosen positive guard, and deleting x's coordinates gives all missing apex-guard edges. Distinct slots in an occupied box correspond to distinct actual marker vertices. No y-y edge constraint was used.

Elementary box bound: if a subset of [n_1]x...x[n_r] has density delta and no full two-value box, then delta<=C_r n_min^(-1/2^(r-1)). For r=1 density<=1/n_1; for r>=2 the average common density of two independently chosen first-coordinate slices is >=delta². Coincident slices contribute at most delta/n_1, and distinct slices' intersection is box-free in r-1 coordinates. Induction using delta²<=delta/n_1+C_{r-1}n_min^(-1/2^(r-2)) proves the bound, with constants dependent only on r. Deleted coordinate slices cost <=L0 sum_j 1/n_j. Hence x strongly touches at most L=C'_r L0 n_min^(-1/2^(r-1)) selected cells.

Activate independent physical packets (M4) at probability 1/(ceil(L)+1). Remove x if any strongly touched foreign cell is active. For weakly touched cells remove x only if at least one of its <k actual neighbors in the foreign cell belongs to the selected packet. Conditional on x being in its own packet, all foreign packet laws remain independent. The union bound on weak collisions is at most k L0 M^(1-s) p^D0=p^(-omega(1)); here L0 is polynomial and D0 fixed. Strong survival is >=exp(-1). The retained union is an actual stable set. Thus

    sum_C (1-s)K mu(C)^s <= O_r(L+1),
    #wide cells <= p^(o(1)) O_r(L0 n_min^(-1/2^(r-1))+1).               (M5)

For the strict 110/011 case r=2, k=3 and three distinct words, use the sharper star-forest count O(n_1+n_2) and no weak-neighbor correction, as proved in companion note.

### True unsampled common-neighbor moment

Suppose D has mass w>=p^-beta, beta<1, original maximum open mu-degree 1/p, all guard stocks have original measure priors, and their donor hit fractions h_j(X) lie in [a_j,2a_j] with p^-A0<=a_j (fixed A0). Draw independent probes of m_j=max(1,floor(1/(2a_j))) in each bank. Set L0=prod m_j. Each donor has probability bounded below by a constant depending only on r of surviving every exact-one test. Every coordinate fiber lies in one actual marker neighborhood of mass <=1/p. A cell with mass <p^-D0 contributes in total at most L0 p^-D0; choose fixed D0>r A0+beta+2. The expected retained wide-cell mass under nu is >=c_r. Any outcome retaining mass >=c_r/2 has each represented coordinate count >=c_r w p/2 >=p^(1-beta-o(1)); such outcomes have probability >=c_r/2. For those outcomes (M5) bounds number of wide cells by p^(o(1)) L0 p^(-(1-beta)/2^(r-1)). Cauchy on actual disjoint cells gives expected probability that two independent nu-donors choose the same occupied code >= p^((1-beta)/2^(r-1)-o(1))/L0.

For X,X' actual independent nu donors, the chance of their choosing the same unique-hit slot in list j is at most m_j pi_j(N(X) cap N(X')). Independent probe lists imply the product upper bound. Integrate over X,X' and then over one independent actual marker per bank. For W=nu(intersection_j N(a_j')), this gives L0 E W² >= the preceding collision lower bound. Meanwhile E W is between prod a_j and 2^r prod a_j, comparable to 1/L0. Hence absence of the full physical tuple forces

    E W²/(E W)^2 >= p^((1-beta)/2^(r-1)-o(1)).                            (M6)

This is a necessary high-variance condition on actual unsampled marker banks. It covers arbitrary fixed overlapping profiles in the stated free-replacement setting. It does NOT allow replacing fixed internal induced edges by free edges, and it does not prove concentration cannot occur. For the balanced strict overlap, the local P4-free bound improves the exponent to 1-beta (use #cells <=p^o(n_1+n_2) and m_j>=n_j>=p^(1-beta-o(1)) on successful outcomes).

## 3. A different same-owner rank payment: absence of literal joins

Let A,B be disjoint actual banks. Let F_A,F_B be fixed nonempty motifs with h_A,h_B vertices and explicit positive exponents c_A,c_B such that any actual motif-free stock U satisfies sum_{x in U} (u_x v_x)^{c_A}<=1 or the analogous c_B inequality. (For example this is the weighted inherited EH norm assumption for a fixed justified smaller motif. It is an assumption and cannot be supplied by an arbitrary unproved EH instance.)

PROVEN. If there is NO literal complete join of an induced F_A in A with an induced F_B in B, then for a constant gamma>0 depending only on the two motifs and exponents, for sufficiently small s,

    sum_{xz actual edge, x in A,z in B} mu_x mu_z/max(u_x,u_z)
                                      <= K^(-O(1)) M^gamma.             (M7)

Proof. Partition A,B into dyadic atom bins (a/2,a], (b/2,b] with upper endpoints <=2M. Deal first with a>=b. In the A-bin any F_A-free subset has cardinality <=L_A=C K^(-c_A)a^(-s c_A); similarly L_B. Increase these bounds to integers >=h_A,h_B with constant factor. Let n_A,n_B be bin cardinalities, U_A,U_B their masses and delta their true edge fraction. Every subset of A-bin of size >L_A contains F_A. Counting h_A-tuples in random (L_A+1)-subsets of a set of size d>=2L_A shows the #ordered induced F_A records is >=c_h(d/L_A)^h_A. If delta n_A<4L_A, the contribution to (M7) is <=C K^(-1-c_A)a^(1-s(1+c_A)) U_B, using n_A>=U_A/a and u_x>=K(a/2)^s. Otherwise consider B-bin vertices of actual A-degree >=2L_A. Their degrees total >=delta n_A n_B/2; convexity and the motif count imply >=c_h n_B (delta n_A/L_A)^h_A pairs of a B-vertex and a true F_A record in its neighborhood. Each record admits at most L_B common B-neighbors (else yields the prohibited join). Thus delta<=C L_A (L_B/n_B)^(1/h_A).

Multiplying by the bound C U_A U_B/(K a^s) for the weighted full-bin edge bill gives at most C K^(-O(1)) U_A b^[1/h_A-s(1+c_A+c_B/h_A)] since a>=b and U_B<=1. For fixed motifs and sufficiently small s this exponent is >=1/(2h_A). Sum b<=a geometrically, then sum a using sum U_A<=1. For the low-degree case sum U_B<=1 and sum the dyadic powers of a geometrically. Exchange A,B to handle b>a. Taking gamma<=min(1/(2h_A),1/(2h_B),1/2) proves (M7). Every counted tuple is induced in its own bank, and every cross edge is literal. In the normalized asymptotic owner the RHS is p^(-omega(1)).

By independently sampling genuine stable packets in two disjoint polynomial-width banks, the expected deletion cost for their true positive errors is bounded by (M7) divided by the product of their physical masses (delete the cheaper actual selected endpoint on each wrong edge). The complemented version exchanges stable/clique weights and positive/negative errors. Thus if a whole polynomial collection of tested pairs lacks such joins, their total error bill is superpolynomially small and the rank sum can be composed. Conversely on pairs with enough actual true edge mass one obtains genuine prescribed *complete joins*, including undivided K_{l,r} when the motifs are stable sets. A complete join is not an arbitrary cyclic mixed pattern. Existing Dot-3 forest coupling and rainbow cyclic splices still require common port laws and correct foreign bits; (M7) alone supplies neither for arbitrary profiles.

## 4. Status

M1–M7 are finite proofs with explicit hypotheses, inherited ranks and actual physical cells. The missing general implication is a global rank/degree argument ruling out simultaneously the high-variance donor channels and the compatible but sparse token return systems, or constructing an alternative complete lift. No unconditional delta(H) is derived.
