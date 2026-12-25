# R197 — All labeled Cartesian motif corners from one paid history, without balanced-witness assumption

**PROVEN. Narrow-role width OPEN.** R191 constructs simultaneous binary signed Cartesian grids on a full-paid actual state. R195/R196 give one-coordinate motif refresh and exact labeled balancing under an extra witness certificate; Dot2 R83 CP04 gives nearfull labeled one-coordinate sub-Markov refresh, and R84 CP06 gets two simultaneous signed histories with projection control. Here every column can be an arbitrary fixed EH-certified motif, *every mixed transversal* is a literal legal original state, and every labeled transversal marginal is dominated by the SAME original measure, with arbitrarily small controlled loss. This avoids the nontransitive balanced-witness obstruction completely for a fixed finite schedule. The full-paid initial state, not just proper projections, is still essential.

Sync: Dot1 5cf152df07b82f7f67bc4c349c17e535c9feefa8, Dot2 db7087dbaa25a6e3ffce53e838f67218e6c3cace, Dot3 2e00074dda5e2dd2376fdd69d6eb8fe2356bd90d, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. Read actual Dot2 R84 CP01/02/04/06 and Dot1 R98 CP06. CP02 rigorously precludes obtaining balanced witnesses of prime nontransitive F merely by substitution starting with F; no such step below. CP06 gives a useful distinct R35 native cross-corner theorem; this R64 age-scale argument supplies ALL cross-corners of arbitrary fixed certified columns. No transfer of R35 score.

## 1. Quantitative actual certified-motif Cartesian boxes

Actual graph G has old probability m, M=max m, max(alpha(G),omega(G))<=W (in R64 this follows from both old unit-feasible prices >=1/W). Let S be ANY actual relation of distinct tuples on h fixed physical role banks; they may overlap. All bona fide original induced signs or other support tests of a state are part of membership in S. Write
    d(S)=sum_{x in S} prod_i m_xi.
Choose a fixed set of coordinates to expand into labeled motif columns F_i, each EH-certified, f_i=|F_i|>=2. Others are singleton columns. A legal grid has f_i distinct actual labels in each expanded column (inducing exactly the labeled F_i), and every one of K=prod_i f_i (singletons counted as 1) transversals belongs to S. In particular every required inter-column bit holds between ALL actual labels in the respective columns. All grid labels are distinct: any cross-column equality would occur in a transversal and violate S. This does not require the nominal banks disjoint.

For each motif F_i fix an actual EH certificate max(alpha,omega)>=c_i N^delta_i on every induced-F_i-free graph. Take
    N0=max_i max(f_i, floor((W/c_i)^(1/delta_i))+1),
    s=max(2,max_i f_i), C=2^(s+1) N0^s.
These depend on W by fixed powers; no EH certificate for the unknown forbidden H is used. If b<=d(S), put
    D_*= b^(s^h) C^(-(s^h-1)/(s-1)).
Assume M<=D_*/(2N0²). Then the total old ordinary product mass of actual LABELED legal grids is >= D_*.

Proof: at any stage, freeze all variables except a still-single coordinate i. Its eligible physical candidates C0 are precisely those for which all previously formed transversals satisfy S and all previous column conditions. Write r=m(C0). If r>=N0² M, draw N0 independent real labels from m restricted to C0 and normalized. Probability of any collision <= N0(N0-1)M/(2r)<1/2. Every collision-free draw contains induced F_i because otherwise its cardinal and old homogeneous rank upper bound W contradict its certified EH estimate. Union bound over at most N0^f_i injective ORDERED index tuples shows the product probability of the specified labeled induced F_i on f_i independent candidate labels is >=1/(2N0^f_i). This counts all legitimate isomorphism labelings; no transitivity is used. Therefore unnormalized product mass of allowed column copies is >=r^f_i/(2N0^f_i).

Let d_t be total old product mass of the actual partial grids after t expansions, so integrating candidate r over all frozen choices (product mass<=1) gives d_t. Good r>=d_t/2 retains integral >=d_t/2. Provided d_t>=2 N0² M, the preceding copy bound and Jensen on the good portion give
    d_(t+1) >= (d_t/2)^f_i/(2 N0^f_i) >= d_t^s/C.        (197.1)
All previous tests preserved by definition of C0; no confidence transfer between independently selected guards. Induct d_t>=b^(s^t) C^(-(s^t-1)/(s-1))>=D_* for t<=h, making the displayed finite atom condition sufficient at every step. This extends R191 binary doubling to arbitrary fixed certified columns, including nontransitive labeled motifs.

## 2. Nearfull actual grid law with every LABELED corner dominated by one original P

Let P be a genuine law of mass g>0 on actual legal states of the fixed h roles, with FULL ordinary point cap P(x)<=B prod_i m_xi, B>=1; 0<epsilon<g. Fix a layer of certified motif columns. For each labeled actual grid G with all K corner states in supp P, let mu(G)=prod_{actual grid labels}m (total over ordered grids <=1). We seek a grid law X(G)>=0, X(G)<=L mu(G), and for EACH particular labeled corner index k and each state x,
    sum_{G:x_k(G)=x} X(G) <= P(x).
There is such a law of total mass >=g-epsilon, with the explicit constants
    N=(1+ceil(4K/epsilon))^K,
    b=epsilon/(2 N B), D_*=b^(s^h) C^(-(s^h-1)/(s-1)),
    L=8/(epsilon D_*),                               (197.2)
provided M<=D_*/(2N0²) as in section 1. In R64 these are fixed age powers for fixed motifs and number roles if g>=a^A, B<=a^-B0, epsilon a fixed deep inverse age power. N0,C also fixed inverse powers of a since W is. Then M=a^(1/s0) satisfies the explicit condition late.

Proof: finite LP maximizing total X subject to those inequalities has dual nonnegative costs a_{k,x} and t_G with
    sum_k a_{k,x_k(G)}+t_G>=1
on every literal grid, objective sum_x P(x)sum_k a_{k,x}+L sum_G mu(G)t_G. Bounded feasible primal and feasible dual. Suppose optimum<g-epsilon, so for a dual witness sum_x P(x)c(x)<g-epsilon, where c(x)=sum_k a_{k,x}. The actual state set with c(x)<=1-epsilon/2 has P-mass>=epsilon/2: outside that set the objective contribution is >=(1-epsilon/2) times outside mass, so its complement has mass >=(epsilon-(epsilon/2)g)/(1-epsilon/2)>=epsilon/2. On this set each a in [0,1]. Partition by K-dimensional mesh epsilon/(4K), at most N nonempty cells. One actual cell S has P(S)>=epsilon/(2N), hence d(S)>=b by FULL P cap. For every actual grid all of whose corners lie in S, pick one x in S. Every coordinate cost differs from a_{k,x} by at most epsilon/(4K), so sum_k a_{k,x_k(G)}<=c(x)+epsilon/4<=1-epsilon/4. The grid dual cost t_G is >=epsilon/4. Section 1 gives mu-mass >=D_* of those literal grids. Therefore objective >=L D_* epsilon/4=2, contradicting g<=1. This proves the claimed all-labeled-corner sublaw. No role symmetry, exact labeled marginal equality, common pointwise min-marginal equality or balanced J is required. The construction permits a fixed menu of layers by building one such sublaw for each against the same base P (not claiming the resulting marginals identical). 

## 3. Compose all labeled roles with one old state law and a fixed finite loss budget

For any prescribed root corner k and actual state x with P(x)>0, sample a grid according to X(G)/P(x) over G with x_k(G)=x. This is a true sub-Markov kernel by section 2. A missing row mass is an honest failure, not repaired by renormalizing an unrelated law. For original root measure P, total row failure <=epsilon, and for ANY other fixed labeled corner k' the successful output marginal <=P exactly. Thus starting from any input sublaw <=P, every fixed selected child corner has marginal <=P. This also applies when globally rejecting outcomes in a previously sampled branch.

For any 0<delta<g, declare original bad roots P(x)<delta prod_i m_xi (P mass <=delta). For other roots the actual joint conditional law of ALL introduced grid labels has full point cap
    (L/delta) prod_new m_y,
since dividing mu(G) by the true P(x) cancels the actual root product. Integrating out any omitted introduced labels proves all partial caps, without multiplying bounds on unrelated marginals. The property is for any chosen labeled root and fixed layer; no stationary assertion for arbitrary state-adaptive choice.

Take a finite predetermined rooted tree of Nstep grid operations, each selecting a genuine already attained corner and a fixed layer/root index. Use the actual conditional sub-Markov law on that parent's fixed physical labels, reject the run if the operation fails or visits an original bad root. Inductively each attained state marginal (subprobability) <=P: the transition from a dominated input is dominated by the one from P; discarding later paths cannot increase any marginal. Therefore total original mass lost to failures and bad roots is <=Nstep(epsilon+delta), NOT a new factor at every branch. This does not require different layers to share identical marginals, and solves R196's nontransitive-role issue for a fixed finite horizon.

Let Rnew<=h(s-1) per operation. Reject any unwanted coincidence of a new logical label with an existing differently named physical label. Each new coordinate cap conditional on the entire previous actual tree is <=(L/delta)m_y on a good root (sum genuine other coordinates using the ordinary product upper bound). Hence total accidental collision cost <=Nstep Rnew (h+Nstep Rnew)(L/delta) M times original mass. Deliberately inherited roles are the same actual vertex, not new labels. Distinctness within each grid was already proved. Every surviving complete trajectory has full ordinary point cap
    B (L/delta)^Nstep prod_all_distinct_logical_labels m_y
(use max L over the finite menu), and by true summation every proper projection has same cap factor. All actual within-column motif signs and all inter-column prescribed state signs hold for every mixed transversal; unrelated grids in different branches have only the signs that were tested. Choose epsilon,delta deep fixed age powers and Nstep fixed to retain mass>=g/2 late. Apply R185 all-context actual-width pruning if desired.

Thus arbitrary fixed certified motifs (including all proper induced subgraphs of minimal bad H) can be used as labeled multi-coordinate replacements with all corner membership and paid full finite histories. This is stronger than one-coordinate motif replay and two-corner vertical refresh; it directly avoids assuming balanced nontransitive labels or relying on exact global stationarity where an approximate dominated law suffices.

## 4. Limits and comparison

If actual balanced J_F witnesses from R196 are available in each expanded column, one can also obtain exact common stationary marginal as in R191. Use actual J grids, with upward weighted corner incidence A(x,G)=product of transported pi_i on the corner choices, and impose common Q<=P equality by the R191 dual. The lower bound of section 1 applied to every set of P-mass at least epsilon/(2 ell) for ell fixed layers supplies the same contradiction: every corner in the high-charge stock has average high for ANY such probability A. Thus with D_* from that lower bound and L=4 ell/(epsilon D_*), obtain mass>=g-epsilon; sampling independently actual labeled F subcopies conditionally on the SAME J grid gives every labeled corner marginal Q exactly. This optional strengthened version uses actual certificates for J, not a fictional prime substitution witness.

Crucially NONE of these arguments force the starting full product cap P, which is unavailable for arbitrary weak proper-only histories. The exact R188 missing implication remains: from fixed H, full old R64 comparisons and the genuine weak legal pair on two arbitrary actual pinned cofibers, derive age-power ordinary required-sign conditional product density or strict old-score violation. Section 1 does not lower-bound d(S) from unary/proper caps of an arbitrary law; the full P cap in section 2 does that work. Nor do prescribed inter-column bits arise if they were absent from the initial state relation. Do not equate any finite replay theorem with general EH or full NRW closure.

Analytic audit: ordered distinct draws, union bound over ordered index tuples, conditional Jensen, finite LP with one nonnegative cost per LITERAL labeled corner, actual sub-Markov transitions and full/proper cap calculations checked directly. No independent new worker, Codex or Lean. 
