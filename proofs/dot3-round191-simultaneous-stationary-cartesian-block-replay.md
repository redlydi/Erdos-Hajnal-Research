# R191 — Common stationary law for literal Cartesian block refresh in ALL finite signed update layers

**PROVEN. Narrow-role width OPEN.** An existing FULL-paid physical law can be retained almost entirely while supporting simultaneous stationary refresh of ANY fixed collection of role BLOCKS, with independently prescribed red/blue bit in each refreshed role. Each refresh is a true Cartesian box: EVERY one of its transversal old/new records belongs to the actual retained INPUT support. Thus all required cross signs are literal, not merely those along one update path. All layers share a single original state sublaw. Every box projection is paid, and arbitrary fixed trees of these block operations preserve actual age-power width. This is stronger than one-role stationary replay (R186, Dot2 R78 CP10) and sequential graph substitution that only preserves the target's signs (Dot2 R78 CP11). It is NOT a construction of missing required signs on arbitrary specified separate banks, or of a full law from mere proper faces.

Synchronized Dot1 955fd848049e52bed51cbcc8285923592c10e8c0, Dot2 5c61a6b7a9f9f23d270235d4a17a2815071a9cde, Dot3 189039e8aefe8e8610325f693c16676f9a9bf11c, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. Read actual Dot1 R93 CP01/02 and Dot2 R78 CP02/08/09/10/11. CP01 forces a specific safe splitter orientation if the corresponding candidate endpoint is in the receiving bank; CP02 preserves exact measured conditional columns, not a missing proper-conditioned full cap. Dot2 CP08 valid true separator gluing when there are no required cross signs; CP10 common one-coordinate old-state law via LP. CP11 real certified substitutions inside actual cofiber, not an arbitrary given support of whole joint records. The new proof uses only a literal BOX density inequality plus finite common-marginal LP. No R35 score imported to R64. No new agents, Codex or Lean.

## 1. Signed Cartesian boxes in an arbitrary actual relation

Let V actual graph, original probability m, M=max m, max(alpha(G),omega(G))<=W. In R64 W as in R188, by true original unit prices. Let h>=1 fixed, B_i any actual prescribed banks (may overlap). S is an arbitrary relation of DISTINCT physical h-tuples on these banks; can include any finite eligibility tests, not only pair signs. Define unnormalized genuine independent product mass
    d(S)=sum_{x in S} prod_i m_xi.
Fix a subset I of k roles (1<=k<=h), and a prescribed sign b_i in {red,blue} for each i in I. A signed Cartesian box has two distinct actual labels in bank i for i in I, one actual label in each frozen role, and:
* every one of its 2^k transversals belongs to S;
* the two labels of each doubled role have the prescribed literal bit b_i;
* all  h+k physical labels are distinct.
Last condition follows already from distinctness of the doubled pair and ALL transversals of S being distinct: any cross-role coincidence could be picked in a transversal. Thus disjoint banks not needed. If S support tests require a cross sign between two roles, every actual cross-copy pair of these roles has it.

Use ordered pairs for doubled coordinates, and old product weight on all h+k labels (frozen labels included once). Let d_t be signed box mass after doubling t chosen roles, with d_0=d(S). Then
    d_(t+1) >= d_t^2/W - M d_t.                           (191.1)
Proof: freeze all current variables except the next still single role i. The allowed actual set C of this role consists of labels for which ALL previously formed transversal records belong to S with their previous signs. Let f=m(C). Choose two labels of C with desired sign b_i and distinctness. The opposite compatibility graph on C has clique number <=W. By the elementary weighted clique simplex argument of R190.1, the unnormalized desired-sign distinct area is >= f^2/W - sum_{x in C} m_x^2 >= f^2/W - M f. Integrate with old product over frozen actual variables (total <=1). Jensen/Cauchy gives integral f^2 >= (integral f)^2. This is precisely d_t because the previous grid conditions are part of the definition of C and the frozen admissible set. All old required transversals remain true for BOTH choices of next label. No product of untested conditional witnesses.

Consequently, for d(S)>=b>0, put
    D_* = b^(2^h)/(2W)^(2^h-1).
If M<=D_* /(2W), every intermediate lower bound b^(2^t)/(2W)^(2^t-1) is >=D_*>=2WM, and induction using (191.1) gives
    ordered box mass >= b^(2^k)/(2W)^(2^k-1) >=D_*.       (191.2)
The fixed exponent 2^h does not grow with n, W, history size or original atom ages. It is essential that one only doubles a fixed finite set of roles: replacing 2 by a growing order and ignoring the resulting exponent would not be justified.

## 2. Nearfull common EXACT state marginals for arbitrary finite block layers

Let P be a genuine law (subprobability) of mass g>0 on actual records, with support S0 on fixed physical banks, satisfying FULL ordinary-product cap
    P(x)<=B prod_i m_xi, B>=1.
In R64 any fixed full generic atom-power cap of age-power mass becomes such a cap with B a fixed inverse power of a=M^s0 by R188. A merely proper-paid law is not assumed to satisfy this.

Take ell>=1 fixed update layers l. Each layer has a specified nonempty role subset I_l and a literal sign requested in each refreshed role independent of the current draw. For every unordered signed box G of this layer, require ALL its K_l=2^|I_l| corners to lie in actual S0. Set
    mu_l(G)=K_l prod_{actual labels in G} m_x,
    A_l(x,G)=1/K_l if x is a corner of G, 0 otherwise.
This is the actual old product of the ordered boxes summed over all orientations; sum_G mu_l<=1. Orient any box uniformly by independent flips of its doubled-coordinate pairs. Every given corner coordinate choice then has the same state marginal.

For 0<eps<g, set b=eps/(2 ell B), D_*=b^(2^h)/(2W)^(2^h-1) and L=4 ell/(eps D_*). Assume explicit finite M<=D_* /(2W). Then there exist a single actual state law Q<=P of mass >=g-eps, and one nonnegative box law R_l for EACH layer with
    R_l(G)<= L mu_l(G),
    sum_G A_l(x,G) R_l(G)=Q(x) for EVERY state x and EVERY l.       (191.3)
All corners of every positive box in every layer necessarily lie in supp(Q) (nonnegative exact incidence). Every oriented box point cap is L prod actual m over all distinct labels. Every transversal has exactly Q, not just approximately inherited marginals, and literal all-copy cross bits controlled. This is simultaneous common state stationarity even if the operations overlap in their physical roles.

Proof via explicit finite LP. Maximize sum Q over variables Q>=0,Q<=P and R_l>=0,R_l<=L mu_l, under the equalities (191.3). Feasible zero. A dual has nonnegative d_x with d_x>=1-sum_l k_x^l, free real k_x^l, and objective
    sum_x P(x)d_x + L sum_{l,G} mu_l(G) [sum_x A_l(x,G) k_x^l]_+.  (191.4)
Indeed attach d to P-Q, free k to A_l R_l-Q, and e_lG to upper grid cap; eliminating e gives positive part. Finite strong duality holds (bounded feasible primal, dual feasible by d=1,k=0).
Suppose optimum <g-eps. The dual witness satisfies sum P(1-d)>eps, so S0'={d<1-eps/2} (actual support only) has P mass >=eps/2, since outside contribution <=eps/2 and inside <=1. For each x in S0', sum_l k_x^l>eps/2, so some fixed layer has stock S={k_x^l>eps/(2ell)} of P mass >=eps/(2ell). The actual full-product cap gives d(S)>=b. EVERY signed box of this layer all of whose corners lie in S is a legal input-support box; on it avg k>eps/(2ell). By §1 sum mu_l of those boxes >=D_*. Its contribution alone to (191.4) is >L D_* eps/(2ell)=2, contradiction because the objective is <g-eps<=1 and all other contributions nonnegative. This proves (191.3). No assumption that separately chosen block layers share a stationary law: the LP forces one using an actual box lower bound on every sufficiently massive residual set of original states.

For k=1 this is a symmetric two-state refresh analogous to Dot2 CP10, but caps here are ordinary original product at AGE scale. For k>1 this is stronger than independently refreshing each coordinate: even corners mixing any subset of the old/new labels are actual admissible members of S0 and supp(Q). The entire box is paid by a single law. No additional within-box foreign chord is inferred unless it is required in S0 or within-pair requested sign.

## 3. Quantitative R64 regime and paid trajectories

In true R64 age envelope, let g>=a^D, B<=a^-A and W<=a^-K for fixed constants, a=M^s0, s0=3epsilon_original ->0. For eps=a^E0<=g/4 with fixed E0>D, b and D_* and L in §2 are fixed powers (up to constants) of the SAME a, and M=a^(1/s0) ensures the explicit size condition late. Written without asymptotic notation,
    L= (4 ell/eps)(2W)^(2^h-1)(2 ell B/eps)^(2^h).
All state laws and box measures refer to the unchanged original physical owner.

For each layer turn the uniformly oriented box law into a conditional transition from any specified corner x (e.g. all first labels). Marginal x=Q exactly. Draw the other available labels according to the actual conditional law R_l^ordered(box)/Q(x). Every other corner has marginal Q as well. If Q(x)>=delta prod_i m_xi, conditional point cap for the entire array of new labels is <=(L/delta) prod_new m_z. No illicit denominator: bad old states with Q(x)<delta prod m have total Q mass <=delta. This is uniform in the chosen root corner because all orientation marginals equal Q. Use any fixed delta=a^E1 with E1>D.

Apply a finite predetermined schedule/tree of grid operations to one initial state of law Q. At each vertex choose a specified already created corner as parent and a fixed layer; sample actual conditional box rooted there, attach all its corners as actual new states. One may branch at several previous corners; operations sample conditionally on the SAME parent physical tuple. Each node/corner individually has marginal Q by induction (the schedule/layer and corner choices are fixed, or chosen independently of state). We do NOT assert stationarity for a state-dependent arbitrary adaptive choice of the layer. The law of total mass |Q| has probability (unnormalized) of any tested bad root <=N delta for N operations because each has marginal Q. Remove tuples using bad roots; then the full trajectory point bound is
    B (L/delta)^N prod_all_logical_labels m_z,
where labels inherited intentionally across corners are counted once. This bound holds without independence of choices beyond the actual conditional law, by multiplication of the proved conditional cap. Only h plus sum |I_l| genuinely new labels occur; required distinctness inside each box already follows from §1. If different branches use equal physical labels for different logical variables, reject the collision. Conditional on the entire previous actual tree (and good root), each new-label marginal <=(L/delta)m_z, since integrating other new-coordinate products costs <=1. Hence total unwanted accidental collisions across different stages <=N h (h+Nh) (L/delta) M |Q| by a union bound (or use number of actual new labels <=Nh). This is o(a^C) for every fixed C in the R64 regime. No reuse of an old physical label for distinct requested roles.

All nonempty projections of the final surviving real trajectory obey the same ordinary-product cap factor, by summing omitted distinct logical labels over actual old m (sum<=1); hence all full/generic atom-power faces are paid. Mass >=g-eps-N delta-o(g) with eps,delta chosen fixed powers sufficiently deep, and R185/188 actual all-context pruning gives an all-orders viable support if desired. All signs within actual boxes or inherited record tests preserved; signs between vertices in different incomparable branches that never share a box remain unspecified. This construction removes any width cost from finite simultaneous block refresh of a FULL-paid input at the weaker R64 age scale. It does not construct an initial paid legal relation from arbitrary weak proper caps or solve separate cyclic incidences.

## 4. Interaction with prior rounds and exact limit

R190 can sometimes replace one role of an only-proper-paid weak record to obtain an actually full-paid record, with all retained foreign signs checked and one new prescribed cofiber bit possibly wrong. If that obtained law has the desired original signs, §2 now gives all fixed simultaneous block refresh grids and exact common stationary marginal, including freedom to retain arbitrary subsets of old/new coordinates. If R190 produces the wrong sign, §2 merely replays that wrong sign, not an absent required one.
R187/188's required two-bank ordinary density d>=a^C remains the first unmet implication. The present theorem is an internal replay result for actual FULL-paid supports, no assumption/claim that arbitrary weak input supports contain positive old-product mass. In particular a singular matching law can have all proper unary projections paid and zero old-product density on the age scale. Even a full-paid predecessor with all other signs checked can have the forbidden missing sign absent on its two exact cofibers. Cartesian replay of the predecessor cannot invent the forbidden opposite bit. The arbitrary finite H may be prime; adding twins or replacing same-profile labels is not an arbitrary-H proof. Narrow-role width and General EH OPEN.

## 5. Audit

1,250 finite random signed box doubling steps (orders h=2,3, actual random graph/prior and actual arbitrary relation of records) checked (191.1). Analytic weighted clique argument, conditional Jensen, finite LP dual and true orientation symmetry establish the assertions. Tests not an optimizer existence argument or Lean formalization. No independent worker. Every box corner belongs to actual original input relation and same common retained support; vertex identities and every claimed sign are checked by membership. No same-tier assumption, no reference change, no extra cyclic/gluing assertion. The result requires full ordinary-product cap and the displayed finite M condition, both automatically satisfied by already FULL-paid R64 age-power records, not by proper-only records.
