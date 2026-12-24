# Round 144 — Exact two-sided native smoothing and a frozen-history matching obstruction

**PARTIAL / Narrow-role width OPEN.** R66 has a strong exact-prior self-return and a one-sided weak-pair repair that selects a price orientation. There is a second, orientation-free native repair: simultaneously smooth BOTH old endpoints. With exact column domination on each side, the two inverse prices do NOT multiply after dropping both old endpoints; the full new cross cap has the native denominator max(w_z,w_y), not the product. This yields a quantitative no-return obstruction valid for arbitrary weak required-sign pairs with only proper faces. A separate conditional sampling argument shows polynomial-age coldness forces actual matching-cut records on the SAME retained history, with paid transversal projections and optional proper EH motifs. Neither result forces a correct edge in an arbitrary cold specified bank.

Synchronized HEADs: Dot1 e639cc7f0a5749aba00d5ee6310662d2d6cdcce3; Dot2 7ad3579cd4bef9ec8ce2ab74e02ea2baabd6f94b (R66); Dot3 a3aee9ddb28eba5bc8bfc2f3f6fc9b1c163d54bf (R143); Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read all three new R66 full proofs: grade-free conditional native stationary law, ancient eligible directional/common cells, weak pair native smoothing/erased-word star. R66 self-return requires honest sigma/w small; true all-age fully-paid pair cell result does NOT itself upgrade weak pair. No new agents, no Lean.

## 1. Setup and exact native value

Let X,Y be actual disjoint prescribed cofibers for one fixed actual history h, disjoint from all guard labels. Every required sign between a vertex in its designated bank and the guard tuple holds pointwise. Given any actual weak required-sign b pair probability f on X×Y, its marginals sigma,tau are genuine. Use original unit feasible price w whose compatible sign is OPPOSITE b, so b is actual conflict sign. Native value Gamma is finite maxflow with row sigma, col tau, and actual required b arc cap sigma_x tau_a/max(w_x,w_a). All prices w<=1 (singleton budget). No full pair cap assumed.

The true ordinary product required-sign area
    E_b=sum_{(x,a) actual b} sigma_x tau_a
satisfies E_b<=Gamma: the restricted product law itself meets every native cap, since max(w)<=1. This elementary observation is useful under coldness without restricting the old weak pair or conditioning to a selected mincut.

## 2. New orientation-free simultaneous exact-prior smoothing

**Theorem 144.1 (double native smoothing).** Suppose both actual same-bank self-return kernels Q_X, Q_Y for sign b have row and column marginals dominated by their own exact sigma,tau, mass >=1-delta each, and respective caps
    Q_X(x,z)<=L sigma_x sigma_z/max(w_x,w_z),
    Q_Y(a,y)<=L tau_a tau_y/max(w_a,w_y).
Here x,z in EXACT X and a,y in EXACT Y; internally labels distinct, literal sign b. R66 proves these for arbitrary original exact priors if both max sigma/w, max tau/w<=delta/4 and L>=16/delta². For completeness its descending-price greedy picks largest w in an actual stock of low native row visibility, removes its real conflict neighbors (whose weights<=pivot), collects compatible packet with total old w<=1; stock mass<=visibility+max sigma/w. Any true self-mincut of deficit>delta has intersection mass>delta, contradicts greedy after removing rows of visibility>delta/4. R66's caps, not globally stationary unrelated priors, are the hypotheses here.

Attach BOTH kernels to the SAME weak pair f:
    P(x,a,z,y)= f(x,a) K_X(x,z) K_Y(a,y),
    K_X(x,z)=Q_X(x,z)/sigma_x, K_Y(a,y)=Q_Y(a,y)/tau_a.
Zeros ignored; these are substochastic (no normalization by served row). Independence is only chosen conditional on the true old pair. Actual original label identities retained. Total mass >=1-2delta by union bound on the two true row losses under weak f. All four vertices distinct (banks disjoint, self arcs literal distinct), all guard bits actual. Internal xz and ay both sign b.

Drop BOTH old roots x,a. Let P_new(z,y)=sum_{x,a}P. Then both unary caps exactly sigma_z,tau_y, and
    P_new(z,y)<= L sigma_z tau_y/max(w_z,w_y).           (144.1)
**Proof, key point:** use only K_Y(a,y)<=L tau_y/w_y to pull this factor out, and pay the remaining column via actual old marginal:
    P_new(z,y)<= (L tau_y/w_y) sum_x sigma_x K_X(x,z)
               <=L sigma_z tau_y/w_y.
Reverse sides to obtain <=L sigma_z tau_y/w_z. Take smaller. There is NO product of inverse prices. Separate old pair marginals do not imply independence, but are exactly sufficient here because the other chosen kernel's column is genuinely dominated by the same prior. This is stronger than naive independent-internal-product cap and than R66's price-oriented single replacement when both endpoints may be rebuilt. No price ordering needed.

Hence if new cross bit zy=b occurs in this actual law on mass u, restrict and divide by L to get a genuine DIRECT same-X,Y native law of mass >=u/L, true unaries no greater than original. If it is cold, u<=L Gamma. The replacement does not preserve old full joint f, but it does preserve either one replaced role's old marginal domination.

For the other two cross pairs use
    P(z,a)<= L sigma_z tau_a/w_z,
    P(x,y)<= L sigma_x tau_y/w_y.                     (144.2)
The original weak pair x,a has exactly the required bit. If w_min=min_{labels in X union Y}w>0, either law restricted to required cross b is a native sublaw after scale w_min/L (unaries originally dominated; max(w)<=1). Hence masses of correct b cross at z,a and x,y are each <=L Gamma/w_min. R66 one-sided orientation gives a stronger bound on the branch of actual old tags with correct price order, but here no orientation or equal grades ever assumed. All three extra cross bits can simultaneously be restricted to NOT b, losing total at most
    L Gamma (1+2/w_min).
Thus theorem also gives a literal bridge-only four-label record on mass
    >=1-2delta - L Gamma(1+2/w_min).                   (144.3)
Cross bits are b ONLY on x-a; internal x-z,a-y b. This is an induced P4 for b=edge and its complement for b=nonedge (same isomorphism class). Required signs are real without an independence assertion on old endpoints. The full four-role cap retaining both x,a is NOT claimed.

## 3. Forest version, exact caps on all fresh cross pairs

For each bank choose any fixed rooted tree of new roles with ALL its tree edges of sign b; root is old x or old a. Use corresponding same exact-prior kernel K on each parent→child, chosen independently conditional on actual earlier labels. Substochastic tree construction gives total root-conditioned mass<=1 and each true new-vertex marginal under original root prior<=that prior by stationarity/column domination; an edge costs at most delta in global mass (parent marginal dominated by original prior), exactly as R66. For each fresh vertex z, its conditional marginal given original root label is <=L sigma_z/w_z: along the path to z every previous transition substochastic, final K upper as above; omitting other branches contributes mass<=1. Similarly on other bank. Call numbers of new roles r_X,r_Y, r=r_X+r_Y.

Conditional on SAME weak old pair combine the two actual tree laws. Total mass before collisions >=1-r delta. A repeated label within a tree costs at most L R per ordered comparison with earlier role, where R=max of the two prior/price pointwise ratios, since each step child cap <=L R. Total collision rejection <=(r+2)^2 L R. Across banks or guards no collision by actual disjointness. All prescribed within-tree signs literal; non-tree internal chords remain free.

For EVERY fresh role z in X and fresh y in Y the true cross marginal obeys (144.1), by exactly the same conditional marginal bound + unconditional column argument. Each old-root/fresh cross obeys (144.2). Hence the literal event with b on original x-a but all other cross bits opposite b has actual retained mass at least
    1-r delta-(r+2)^2 LR
          -L Gamma [r_X r_Y+(r_X+r_Y)/w_min].          (144.4)
Or choose any cross occurrence of required b of measured mass u, keep the corresponding actual projected law: native mass >=u/L for fresh-fresh, >=u w_min/L otherwise. This gives many simultaneous actual fresh returns with native pair accounting and no grade-angle assumption. It does NOT turn tree-edge-only into arbitrary induced motif. Does not assert any additional old/new internal adjacency.

## 4. Frozen original history, exact proper-face accounting

Now original input f(h,x,a) a sublaw mass G<=1, ALL old proper faces paid, full (h,x,a) may be arbitrarily correlated and have no full cap. Let p(h)=sum_{x,a} f and conditional f_h=f/p, sigma_h,tau_h actual normalized marginals. Original chosen logcard R64/R65 owner has lower atom m_i>=c1/n, upper M<=n^-theta with theta=(zeta-chi)/E>=.8, price floor w>=K m^d, d=3epsilon. Let k be fixed |h|, proper face caps L_old prod m_i^(1-alpha), alpha=O(epsilon), constants fixed/parameter-paid. Drop p(h)<eta0 prod m_guard, with total lost <=eta0 by actual product m (eta0>0). On remaining histories
    sigma_h, tau_h <= D_n m, D_n=(L_old/eta0)(n/c1)^((k+1)alpha).
This uses actual full proper (h,x),(h,a) face estimates only. Consequently R_h<=D_n K^-1 M^(1-d), small on the stated ancient scale, so R66 self kernels both exist for any fixed delta>0. All prior comparisons on original labels; no transfer to a reselected owner. Take appropriate good histories if explicit inequality required.

Apply sections 2 or 3 CONDITIONAL ON EACH REAL h, never couple different histories. Output mass integrated with p(h). Old unaries with exactly one endpoint role and history dominated by the corresponding original proper face. For new role any conditional bound <=L D_n K^-1 m_z^(1-d). Convert n^A<=m_z^(-A/theta), A=(k+1)alpha, yielding absolute exponent d+A/theta=O_k(epsilon), explicit parameter constant L L_old/(eta0 K c1^A). For arbitrary subset of new roles conditional on fixed old tags, product of these bounds for included roles follows by sequential integration from last child, omitted kernels substochastic. Therefore EVERY face retaining at most one original root x,a is paid from the corresponding actual old proper face; if both old roots retained but at least one original guard omitted, use that actual old proper face after summing omitted guard, because all new-role factors uniform in h. Faces retaining the entire old weak tag still unproved. No old full cap introduced implicitly. In particular P_new(h,z,y) has all-face width and exact same-bank native coefficient L; success on prescribed b cross is a valid direct return in EXACT original cofibers. If wrong, P_new is paid but opposite bit, and old-price native bound for wrong sign not automatically transferred.

Quantitative measured dichotomy: choose actual g>0. Histories with Gamma_h>=g supply direct required-b native sublaw mass >=g sum_{warm}p(h), by actual maxflows themselves. On cold histories Gamma_h<g, (144.4) supplies the indicated same-h bridge-only obstruction with explicit loss; e.g. for g=n^(-B epsilon) and B>3, fixed r, all cross losses O(n^(-(B-3)epsilon)) on old scale. For fresh-fresh cross tests alone no w_min loss, parameter-native. This is a more symmetric smoothing/no-return alternative than R66's one-sided selection. It is not a proof Gamma_h has a positive polynomial lower bound.

## 5. Stronger polynomial-age cold obstruction: actual SAME-history matching atlas, proper EH motif

**Theorem 144.2.** Let one actual normalized weak pair f_h on disjoint cofibers X_h,Y_h have priors sigma_h,tau_h as above. Pick any fixed number r of actual matched records to retain, optional disjoint blocks of their indices in which one designated side is required to induce an arbitrary fixed EH-valid motif F (e.g. any proper induced subgraph of a minimal bad H). No joint pair face cap. If actual native value Gamma_h<g, there exists a sublaw on real labeled records (x_i,a_i), i=1,...,r, ALL same physical history, such that EVERY diagonal cross bit x_i a_i=b and EVERY foreign cross bit x_i a_j=opposite b (i!=j), all labels distinct, guard bits literal. In chosen motif blocks the designated actual side induces F. Quantitative mass/projection bounds below. It is exactly a true matching cut, not only failure of an arbitrary eligibility predicate across different histories.

Take N independent draws of actual f_h (conditional only on SAME known h). If no motif requested N=r. Otherwise allot disjoint blocks of draw positions for each requested motif F with positive EH exponent delta_F. For each block length N_F require N_F^{delta_F}>K^-1(n/c1)^d, and N total (plus isolated pairs if needed). Then on distinct draws every such physical block includes an actual labeled induced F, since any homogeneous set therein has cardinal<=K^-1(n/c1)^d by original singleton unit price floors. This uses EH only for fixed F; if H chosen minimal bad and F proper it is legitimate. Choose a deterministic first such labeled F within each block. Complementary endpoints attached from SAME selected sample pairs. No assertion simultaneous two different motifs on same set of indices; disjoint sample blocks allow arbitrary fixed motifs on designated sides.

For i!=j actual off-diagonal cross b probability in sample exactly sum sigma_x tau_a 1_b=E_b<=Gamma_h<g, since draws deliberately independent conditional h. Thus bad foreign cross bits cost <=N(N-1)g. Actual collisions within either bank cost <=binom(N,2)(max sigma_h+max tau_h). Across banks and guards impossible. The retained physical matching system law has mass
    >=1 - N(N-1)g - binom(N,2)(max sigma_h+max tau_h).   (144.5)
Crucially NO mincut pruning of weak f_h required: native value dominates ordinary product area by section 1. Old priors used exactly. On success select labeled motifs/records as stated, not arbitrary independently chosen vertices. Signs between distinct motif blocks INSIDE one bank unspecified.

**Exact projection law.** For any nonempty face of the 2r returned roles, let I_11 index pairs with both endpoints retained, I_10 only X member, I_01 only Y member, l=|I_11|+|I_10|+|I_01|. Pointwise on distinct actual fixed labels the conditional output law is bounded by
    N^l prod_{i in I_11} f_h(x_i,a_i)
            prod_{i in I_10} sigma_h(x_i)
            prod_{i in I_01} tau_h(a_i).               (144.6)
Indeed union bound over injections of the l represented pair indices into the N actual sampled record positions. Distinct sample records chosen independently given h; no assumption on dependence inside each sampled pair. Even chosen motif positions depend on the whole sample; the union bound remains valid. This is strictly stronger than generic unary caps on the new matching records and identifies the precise unpriced faces: one factor of true old weak joint for each COMPLETE diagonal pair. It is NOT a full law with all faces paid.

If N=r fixed, take any parameter g small enough vs r², collision loss tiny under atom-paid proper faces. Thus cold parameter-native failure yields arbitrarily large FIXED actual matching system with true shared history and fully paid all transversals, not induced matching abstractly indexed across unrelated histories. If proper EH motifs requested, choose N<=C_F n^(C epsilon) for fixed C>3/min delta_F and finite number of blocks; uniform actual old price bound guaranteed as n huge. Choose g=n^(-B epsilon), B>2C+2. Then (144.5) is 1-o(1) because max sigma_h,tau_h<=D_n M and theta>=.8, A=(k+1)alpha=O(epsilon), sufficiently small epsilon and parameter constants. This is a polynomial-age alternative.

On integrating SAME p(h) over cold histories (after only earlier tiny history prune), all transversals I_11=empty with ANY guard subset have paid caps: (144.6) <=(N D_n)^l prod m_label, convert n^{C epsilon+A} to each retained atom power with exponent (C epsilon+A)/theta, sum actual p(h) over omitted guards. Can also pay any face with exactly ONE full diagonal pair I_11={i} provided it omits at least one old guard: multiply p(h)f_h(x_i,a_i)=old f(h,x_i,a_i), bound other factors uniformly, use genuine old proper face when summing omitted guards. For h empty, no guard omission possible, so this exception does not assert an unproved full cap. With multiple complete pairs, or one complete pair and all guards, (144.6) remains only a relative weak-joint bound.

Warm-vs-cold assembly: for actual threshold g=n^-B epsilon and retained original history mass G' >=G-eta0, choose any eta1>0. If warm histories carry >=eta1, attach actual native maxflows on exact original banks to get fully paid required pair mass>=eta1 g and old unary caps, full joint bound via conditional density and original w floor. Otherwise at least G'-eta1 histories (mass) admit the matching atlas with mass 1-o(1) per retained h, all transversal caps as above. This is a sharp structural obstruction, not a payoff that can be confused with the native branch. In particular the entire matching atlas cannot be assumed paid just from its transversals.

## 6. What remains / audit

Graphs with no matching cut in either orientation can occur neither across the two sheets of such a matching system nor by claiming those sheets freely realize arbitrary H; R66 already identifies this obstruction. If H has an appropriate bridge, actual rooted proper motifs yield special-case returns (R65), but arbitrary fixed H cannot be reduced to bridge or forest here. The matching atlas sits on a possibly arbitrarily narrow cofiber, so one cannot directly use R143 Hardy broad-covered-mass comparison or R65 global dense discriminator as a rank contradiction. A fully paid old pair is precisely the hypothesis missing for R66 directional/common-cell test. We have not proved the full paid pair from its proper faces. Neither two-sided smoothing nor native cold sampling transfers any measure to another owner.

Analytic audit: exact original f marginals, two explicit substochastic chosen kernels, cap (144.1) from MIN of two actual column estimates (not product of independent old marginals), unilateral cap and native scaling w_min, tree conditional maximum via last edge and omitted-branch subprobability, actual collision/guard signs, proper old face summation, ordinary product area bounded by true native maxflow, fixed-history iid weak-pair sampling, actual distinct positions/motif selection by proper EH, projection bound counts COMPLETE old-pair factors. Supplementary finite algebra audit on 5,000 random pair matrices and 100,882 actual double-smoothing cell inequalities, zero failures. Not hard optimizer or Lean verification. No external API.

**Prescribed two-bank gate: OPEN.** New direct exact-native coefficient L when both endpoints are smoothed, no orientation; true polynomial-age cold alternative gives actual same-history matching atlas.

**All-role width: conditional.** All proper old faces with replaced roles and transversal new faces paid; no full cap retaining arbitrary complete weak pairs, unknown extra signs not supplied.

**First unpaid implication:** show that actual bridge-only and same-history matching-cut cold obstructions under full original optimizer force strict original score improvement OR a correct fully paid required-sign return on those SAME physical banks. This requires actual structural use of arbitrary fixed H or a same-owner payment beyond all proper caps and matching transversals. No general EH proof.
