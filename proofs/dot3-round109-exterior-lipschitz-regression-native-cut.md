# Round 109 — Exact exterior Lipschitz regression dual and the native-cut obstruction

**PARTIAL / Narrow-role width OPEN.** R107–108 give paid near-saturated packet laws but not native product capacity. We return to actual cross-bank recombination, removing R101's requirement of IDENTICAL exterior packets. An exact finite LP identifies the strongest available gain from recombining real packet pairs after paying their OLD weighted exterior symmetric difference. Its primal is a genuine Lipschitz interval regression of bank-balance on physical exterior packets. Bounded-density profitable coupling implies a true native pair on the SPECIFIED cut; coldness forces a precise soft-regression certificate or a quantitatively correlated packet coupling. Two explicit fixed-graph weak-cut fixtures show why neither regression gain nor affordable synchronization can be inferred from fixed-prior optimality alone.

HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 bc2f437d5d1a3ad48977a4e5d55ffdefef1bfb47, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Other three unchanged since R108. Read R108 and previous actual R101 proof. No agent or Lean run in this scheduled round.

## 1. Literal old-price exterior exchange with unequal exteriors

Fix the real prescribed disjoint X,Y in a finite original graph, required sign e=1 or 0, and let w be the old rank type CONSUMED by sign e (stable u if e=1, clique v if e=0). Thus every actual old w-homogeneous set has NO e-conflict distinct pair, and old w-budget<=1. Let sigma,tau be actual bank probabilities. Let lambda be any finite actual probability law on true w-homogeneous packets I, with
    b_X(x):=E_lambda[w_x 1_{x in I}] <= B_X sigma_x (x in X),
    b_Y(z):=E_lambda[w_z 1_{z in I}] <= B_Y tau_z (z in Y),
where B_X,B_Y>=1. The paid near-saturated laws of R105–108 fit after normalization by their actual mass and verified original bank prior domination. NO near-saturation hypothesis is needed for this theorem: the real deficit d_I=1-w(I)>=0 is charged exactly.

Write
    C_I=I minus (X union Y), A_I=w(I intersect X), B_I=w(I intersect Y),
    D_I=A_I-B_I, d_I=1-w(I),
    dist(C_I,C_J)=w(C_I symmetric_difference C_J).
This is a genuine weighted metric on actual exterior label sets, with zero only for identical physical exteriors. All sets and weights are in the original carrier.

For each ordered packet pair (I,J) form the genuine nominal set
    K=(I intersect X) union (J intersect Y) union (C_I intersect C_J).
The only possible real e-conflicts are between its X and Y labels: within each original piece and to the actual intersection exterior the required opposite sign holds exactly. By elementary algebra,
    w(K)-1 = [D_I-D_J - d_I-d_J - dist(C_I,C_J)]/2.
Denote the bracket by psi_IJ. A real capacitated matching of e-conflicts between the two pieces, with vertex capacities w, has mass >=[psi_IJ]_+/2 by weighted bipartite maxflow/mincut: deleting the genuine conflict cover leaves an actual old homogeneous set of weight<=1. NO bound on exterior cardinality is used; its actual weighted symmetric difference is the exact debit.

Let M_IJ>=0 be any coupling of actual packets with row and column sums <=lambda, supported only where psi_IJ>0 (zero-payoff pairs can be omitted). Define its measurable profit F(M)=sum M_IJ psi_IJ. Averaging the real matching over M gives actual required-sign pair law Q(x,z) of mass g>=F(M)/2, with
    Q_X<=B_X sigma, Q_Y<=B_Y tau,
    Q_xz <= min(w_x,w_z) sum_{I,J} M_IJ 1_{x in I intersect X}1_{z in J intersect Y}. (109.1)
Old unary caps hold by coupling marginal caps and actual per-packet matching budgets. This is not an independently matched exterior law: intersections and conflicts are computed on the same ordered actual pair.

Write n for unit-native optimum on the SAME fixed cut: unaries sigma,tau and legal arc cap sigma_x tau_z/max(w_x,w_z). If R>=1 and M_IJ<=R lambda_I lambda_J pointwise, then (109.1) implies
    n >= F(M)/(2 R B_X B_Y).                                 (109.2)
Indeed Q's pair cap is <=R B_XB_Y times native (use independent PRODUCT of packet incidences only as an upper bound on this measured coupling). Divide the whole true law by R B_XB_Y, which also pays both unaries. No old score on a nominal edited graph is used.

For arbitrary coupling define on actual pairs
    G(x,z)= w_x w_z sum M_IJ 1_{x in I intersect X}1_{z in J intersect Y}
                    /(B_X B_Y sigma_x tau_z)
where reference priors are positive on the law support. Thinning Q by min(1,1/G) and dividing by B_XB_Y gives the alternative exact bound
    n >= [g/(B_X B_Y)] E_{Q/g} min(1,1/G).                   (109.3)
This is R101's true pair-density transfer without assuming a common exterior or conditional product coupling. Also E_{sigma tau}G<=|M|/(B_XB_Y) by actual side rank sums<=1. Therefore (109.3) implies the same binary-KL endpoint correlation diagnostic as R101 on the ACTUAL matched pair law; in particular a measured low E_{Q/g} log_+ G gives n>=g exp(-E log_+G)/(B_XB_Y).

## 2. Exact finite metric-regression dual

Let
    P_infty=max_{M>=0, row/column<=lambda} sum M_IJ psi_IJ.
Here and below negative-payoff pairs may be removed. Define P_R for R>=1 by adding M_IJ<=R lambda_I lambda_J to those constraints. All maxima exist (finite compact domains).

**Theorem 109.1 (exact exterior Lipschitz obstruction).** Let f vary over real 1-Lipschitz functions on the finite set of actual exterior packets C_I in the OLD metric dist. Then
    P_infty = min_f sum_I lambda_I dist_R(f(C_I), [D_I-d_I,D_I+d_I]),     (109.4)
where dist_R is ordinary real distance to the indicated closed interval. In particular P_infty=0 iff there is one Lipschitz balance decoder satisfying every near-packet interval with positive lambda. For any finite R>=1,
    P_R = min_{l_I,u_I>=0} [
         sum_I lambda_I(l_I+u_I) +
         R sum_{I,J}lambda_I lambda_J [psi_IJ-l_I-u_J]_+ ].    (109.5)
These are exact LP dualities, not a heuristic entropy bound.

Proof. The widening variables l_I,u_I>=0 are feasible for a Lipschitz fit iff
    D_I-d_I-l_I <= D_J+d_J+u_J+dist(C_I,C_J)   for all I,J,
equivalently l_I+u_J>=psi_IJ. Necessity follows from Lipschitz and the widened intervals. For sufficiency define on actual exterior set C
    f(C)=min_J {D_J+d_J+u_J+dist(C,C_J)}.
This is 1-Lipschitz, is <=D_I+d_I+u_I at C_I, and the pair inequalities force it >=D_I-d_I-l_I. For a fixed actual f the minimum widening sum is exactly the real interval distance; conversely feasible widening admits this f. The finite primal min sum lambda(l+u) subject to l_I+u_J>=psi is exactly the dual of the displayed uncapacitated transportation maximum, proving (109.4). Note that repeated exteriors are genuinely the same metric point, not just equal-weight tags. For the capacitated maximum introduce a nonnegative dual variable v_IJ for each entry cap; constraints l_I+u_J+v_IJ>=psi, objective sum lambda(l+u)+R sum lambda_I lambda_J v_IJ. Eliminate v by positive part to obtain (109.5). QED.

**Native consequence.** Equations (109.2) and (109.5) give
    P_R <= 2 R B_X B_Y n   for EVERY finite R>=1.              (109.6)
Thus a native-cold fixed cut forces a measured soft Lipschitz fit: for each R there are actual interval widenings with average old packet-law expense <=2R B_XB_Y n and average residual ordered pair violation <=2 B_XB_Y n. It does NOT force P_infty small: a sparse graph of severely violating packet pairs may carry very little product mass, although it admits a large coupling. The dual correctly distinguishes true geometric discrepancy from rare synchronization.

## 3. Quantitative concentration debt when true regression defect persists

Let M be an optimal uncapacitated coupling with all nonpositive-profit arcs removed, mass h>0 and profit P_infty. Define its actual packet-pair density K_IJ=M_IJ/(lambda_I lambda_J), ignoring zero-lambda rows and columns. Since each |D|<=1, positive psi<=2. For any R>=1, thin M to min(M_IJ,R lambda_I lambda_J). This preserves both coupling marginal caps and is a feasible P_R competitor. Therefore
    M{K>R} >= [P_infty-P_R]_+/2
              >= [P_infty-2R B_XB_Y n]_+/2.                 (109.7)
Reference product lambda tensor lambda places probability <=h/R<=1/R on this event. Under actual normalized coupling M/h, apply the binary logarithmic-sum bound, and subtract its two packet marginal divergences relative to lambda (each <=log(1/h)). This yields
    I_{M/h}(I;J) >= ([P_infty-2R B_XB_Y n]_+/(2h)) log R
                             -log 2 -2 log(1/h).             (109.8)
Here the variables are the two actual complete packet records, not arbitrary independently guessed exteriors; h>=P_infty/2. This information debt is separate from the endpoint information in (109.3). The regression defect may be positive yet the profitable packet coupling may encode extremely specific exterior overlap, hence still fail native capacity. To close the gate one needs a genuine structural upper bound on such debts or a rank comparison with a nonlinear exterior decoder. Merely charging packet symmetric difference by the number of labels loses the old-weight scale and cannot replace this argument.

## 4. Explicit audit fixtures for both branches of the remaining obstruction

Let N>=2. All old stable prices in these fixtures are 1/2, and bank reference laws uniform. They are genuine fixed-prior rank examples, NOT full positive hard optimizers and NOT counterexamples to EH.

(A) X,Y are equal N-cliques with only the matching x_i y_i as cross edges (required e=1). Choose actual stable packets uniformly on off-diagonal x_i,y_j, i!=j. Old weight 1, each old label marginal is uniform after weighting, hence w is exact fixed-prior log-optimal by saturation. Every packet has D_I=0 and empty exterior; P_infty=0. The native optimum n=2/N (N matching arcs each cap 2/N^2, row/col caps respected). This shows that a genuine broad weak matching and exact original fixed-prior optimal rank do not imply a positive regression defect.

(B) Add a third equal clique Z. z_i is nonadjacent precisely to x_i,y_i outside Z; X,Y cross matching as above. No actual stable triple, so w=1/2 feasible. Put lambda({z_i,x_i})=lambda({z_i,y_i})=1/(3N), and distribute the remaining 1/3 uniformly on off-diagonal {x_i,y_j}. Each true label incidence times old price is 1/(3N), giving exact fixed-prior optimal price. Every packet old deficit zero. At each same physical exterior {z_i} the two packets have D=+1/2,-1/2. Their minimum total absolute fit error is 1/(3N) regardless of f; f=0 fits the empty exterior packets and attains summed error 1/3. Hence P_infty=1/3 exactly. Its optimal profitable coupling matches the positive-balance packet to negative-balance packet at each same z_i with mass 1/(3N), density 3N relative to lambda product. The actual bank cut remains the same matching, native n=2/N. Thus positive genuine Lipschitz regression defect does not force low coupling density or native width. Here the exact rare-exterior synchronization cost is visible; no hidden assumption of common exterior affordability.

Finite JS audit of the algebra/duals: 160 small actual graphs with randomly selected true homogeneous packet families, 1,440 exact cross-exchange identities, 160 exhaustive uncapacitated and 160 capped transportation vs dual widening comparisons (integer-scaled finite tests), 160 real metric Lipschitz extension checks. These are not Lean or full-optimizer tests.

## 5. Handoff and first gap

This turns the R101 common-exterior requirement into an exact OLD weighted metric/transport alternative: arbitrary unequal exteriors are allowed with their literal symmetric difference debit, and the most profitable actual packet exchanges are exactly the bank-balance Lipschitz regression defect. It can be applied to the common near-saturated paid laws of R107 or masked laws of R108 once their original unaries are verified. No theorem states that those laws have large regression defect, and no theorem yet forces an affordable coupling if they do. Fixed H plus the full original comparison must rule out the joint soft-Lipschitz/rare-synchronization obstruction, or find some other true required-sign native law on the same fixed banks. The native pair cap is never substituted by a weak pair law or an exterior index law. Narrow-role width OPEN; general EH OPEN.
