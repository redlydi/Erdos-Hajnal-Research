# R252 — age-relative layered guard receipts and heterogeneous congestion payment

**PROVED finite original-price results; PARTIAL for all three barriers and EH.** Parent f2ccafb454010a0bedde0ebb1dd348fb5ce0282f. Inputs actually read: Astra R35 full optimization §§1–2 (5fc24a5c), Dot1 R127 CP01 (c400126c), Dot2 R110 CP04 (23765fb5). This round attacks CP04's loss of a foreign guard at an arbitrarily ancient endpoint price, not abstract finite-lift forcing. It does not change the R35 owner. The old rooted normalization alone is already Astra R35 §2; the new price is a simultaneous heterogeneous rank-layer allocation with a real conflict congestion charge.

## 1. Exact relative slack test on a fixed physical guarded stock

Use a finite graph, original positive m,u,v, alpha_u(V)=omega_v(V)=1. For a sign w=u or v, "compatible" means stable or clique, respectively; incompatible pairs are actual edges or actual distinct nonedges, respectively. All prices below are original unless expressly constructed as a feasible comparison. Let E be a real deleted guard stock, U=V\\E nonempty, z=m(U), rho=m_U. Under R35 the one joint price budget for ANY positive feasible u',v' on U is

    E_rho log(u'/u) + E_rho log(v'/v) <= B_U(rho)
    <= B = [s m(E)+xi pi(E)]/z                         (252.1)

for proper U (in fact subtract eta from the last RHS). This is (2) of R35: py_U<=1/z, D=log(1/z), 1-p E_rho theta=(pi(E)-m(E))/z, log(1/z)<=m(E)/z. For U=V use the full comparison with zero B. No second charge for the other rank.

Define the true rooted deficiency

    d_w(x)=1-max{w(I): I subset U compatible, x in I}.

Fix ANY nonnegative g_w(x)<=d_w(x) (possibly zero on most anchors). Put S_w(t)={x:g_w(x)>=t}. For each t>0 choose ANY feasible nonnegative w-price b_t on S_w(t), extended by zero (unit compatible-set budget). Take these choices constant on the finitely many distinct level intervals, or measurable. Put

    a_x= integral_0^{g_w(x)} b_t(x) dt.

Then w+a is a feasible price on the actual U. Indeed for any real compatible I, for t<=max_I g the sum of b_t on I is <=1; outside it is zero. Therefore a(I)<=max_I g<=1-w(I). This also works for any arbitrary mixture of actual level-price families. In particular with A(t)=rank_w(S_w(t)),

    L_w(x)= integral_0^{g_w(x)} dt/A(t),   w'_x=w_x (1+L_w(x)),   (252.2)

using zero on empty levels. Apply (252.1) to BOTH vectors:

    E_rho [log(1+L_u)+log(1+L_v)] <= B.                 (252.3)

The denominator is the rank of the ACTUAL bad-anchor level stock, not rank of the old donor, nor the sum of its atom weights. No min age or number of levels enters. This also applies if g_w is lower than the true deficit only on a selected bad stock and zero elsewhere.

For any actual S subset U with g_w>=delta on S, use g'_w=delta 1_S instead. Then

    rho(S) log(1+delta/rank_w(S)) <= B.                 (252.4)

If g_u>=delta_u, g_v>=delta_v on SAME S, both positive, set b=B/rho(S). Then

    (1+delta_u/alpha_u(S))(1+delta_v/omega_v(S)) <= exp b,
    alpha_u(S) omega_v(S) >= delta_u delta_v/(exp(b/2)-1)^2.   (252.5)

The last identity follows by maximizing (exp r-1)(exp(b-r)-1) at r=b/2 (AM-GM on exp r+exp(b-r)); if b=0 no such positive deficits exist. For b<=1 gives rank amplification >=delta_u delta_v/b^2, independently of atom age. This is a genuine necessary rank gain on the same bad-anchor stock, NOT a strict global contradiction unless the numerical inequality is violated. In particular it cannot be iterated by simply relabeling this stock as an old common donor.

One can also take, independently for each sign, whichever gives larger objective between this layer price and the old R35 rooted price w_x/(1-d_w(x)). The latter is not new and may be better on some configurations. On a concentrated deficient stock of small rank (252.2) can be far stronger.

## 2. Actual guard-negative, root-negative Hall receipts

For each x in U fix ONE actual compatible maximum I_x containing x on U. This is independent of every later donor packet choice/history. For any compatible C subset E, put r_x(C)=w_x if x is incompatible with some label of C, zero otherwise. Remove x from I_x if r_x(C)>0. Make a bipartite graph between C and the retained I_x using actual incompatible pairs, with old row and column capacities w. Let F_x(C) be its max bipartite flow (min weighted vertex-cover price). Because removing the cover from the union leaves an actual compatible set,

    F_x(C) >= [w(C)-r_x(C)-d_w(x)]_+.                  (252.6)

This is the actual cut between the specified original donor C and one original guarded packet I_x. No fictitious receiver, no quotient. For stable C all seeing x, r_x(C)=u_x and every other target is negative to x. For clique C all seeing x, r_x(C)=0; the real targets in I_x other than x see x but are nonadjacent to their paired C label (x itself cannot carry any such flow). Every target lies in the same actual U. All members of C are disjoint from I_x.

For ANY history law supplying actual C=C(h,x) subset E, failure to obtain flow of mass theta w(C) (0<=theta<=1) implies

    d_w(x) >= [(1-theta) w(C)-r_x(C)]_+.

Thus take g_w(x) to be the maximum of these proved deficits over the failed actual histories at x, including zero if none. Apply (252.2)–(252.5) on the SAME U: either all these relative score tests pass, or strict original contradiction; otherwise on good histories (252.6) supplies an actual guard-preserving relative rank receipt. The maximum over failed histories is legitimate because d_w(x) is a property of the one U and does not depend on h. No sum of independent conflicting witnesses. A convex average of actual flows on different histories at x retains the column price w on I_x when the mixing law has total <=1; this is not a joint law realizing all the C at once. If several C have a compatible disjoint union, apply (252.6) to that real union directly.

For Dot2 R110 CP04, set U=D\\(N[a] union N[b] union {a,b}), C stable or clique actual common donors on fixed (a,b,q,x), and w(C)>=beta_w=(1-delta)K epsilon^s max(u_q,u_x)^{2s}. Then the stable Hall receipt after x is >=beta_w-u_x-d_u(x); the clique incompatible receipt is >=beta_w-d_v(x), in respective actual rooted packets on U. The latter is an actual nonedge to a common donor, not a private donor edge. If both deficits are low relative to beta_w the two receipts can be obtained on their respective sign-compatible packets. If either is high, use the level stock of **failed source roots** and (252.3)–(252.5). This is age-relative rather than comparing absolute beta_w against ordinary deletion cost 1/p, but the missing forcing of a favorable level-stock rank has not been proved.

## 3. Robust heterogeneous payer, allowing nonzero foreign conflict

For any actual anchors x in U choose compatible original C_x subset E; use C_x empty for unselected x. Let r_x=r_x(C_x) as above, g_x=[w(C_x)-r_x]_+. For distinct compatible x,y in U define

    c_xy=min(w_y, sum_{z in C_x incompatible with y} w_z),

zero for other pairs. For every compatible I subset U and x in I, h_I=1-w(I)>=0 satisfies

    h_I >= g_x - sum_{y in I\\{x}} c_xy.               (252.7)

Proof: remove x only if needed (cost r_x). For each remaining y delete it or its entire actual conflict set in C_x, whichever cheaper; take the union of deletions, charge actual vertices at most the sum, append C_x. This proves the claimed inequality by global original feasibility, also if g_x=0. Importantly (252.7) does NOT assert g_x<=d_w(x).

Use the same layer assignment b_t on {x:g_x>=t} with a_x=integral_0^{g_x}b_t(x)dt. For each x,y let ell_xy be the supremum of integral_A b_t(x) dt over measurable A subset [0,g_x] of length <=c_xy. Then ell_xy<=c_xy sup_t b_t(x). For choice b_t=w_x/rank_w(S_t), it is nondecreasing on (0,g_x]; hence

    ell_xy=w_x integral_{max(0,g_x-c_xy)}^{g_x} dt/rank_w(S_t).

Define the true one-label congestion

    D_y=max{sum_{x in J} ell_xy: J subset U\\{y} compatible,
                                      J union {y} compatible}.

No assumption sup_t b_t(x) is globally feasible. In fact it need not be: geometrically decreasing rank tails of a single compatible stock yield roughly one fixed charge per grade and arbitrary total.

The robust price w^*=(w+a-D)_+ is feasible. For any compatible I, first integrate over t<=h_I giving sum <=h_I. For each x in I the remaining interval (h_I,g_x] if nonempty has length <=sum_{y in I\\{x}}c_xy by (252.7); partition it arbitrarily into measurable pieces assigned to y of length <=c_xy. Its integral is at most sum ell_xy. Sum over x then y, obtaining a(I)<=h_I+sum_{y in I}D_y. Thus the raw w+a-D sums to <=1 on every compatible I. To take positive part, test the actual subset of I with positive raw values, itself compatible; no requirement that D_y<=w_y. This proof charges a label once in the constructed price, handles arbitrary age layers and shared receivers, and does not multiply conditionally dependent laws.

For each sign separately choose 0<lambda_w<1 and use the positive feasible blend (1-lambda_w)w+lambda_w w^*. Apply original (252.1) ONCE to both log ratios. More explicitly, on Core_w={x:a_x>=2D_x} the log gain is at least log(1+lambda_w a_x/(2w_x)); outside Core_w it is at least log(1-lambda_w). Hence a sufficient STRICT contradiction is

    sum_w E_rho[1_Core_w log(1+lambda_w a_x/(2w_x))]
       > B + sum_w rho(U\\Core_w) log(1/(1-lambda_w)).  (252.8)

Unlike a fixed global compatible anchor lottery, the independent feasible allocations at each level incur no number-of-grades cost and their pointwise sup need not fit the old rank budget. A large congestion on one exceptional real label is paid at most the log blend cost once. This is a robust same-owner, same-cut quantitative rank-payment test. No arbitrary-bank signed supply or low congestion follows automatically.

A concrete separation from a single globally feasible activation vector with the specified gain menu: let U={x_1,...,x_n} be stable, g_i=2^{i-n}/4, w_x=(1-g_n)/n. Let E={c_i} be a clique, c_i seeing exactly x_i within U, w(c_i)=w_x+g_i. Every old stable rank <=1, because at most one c_i can be appended and its own x_i must be removed. The actual C_i={c_i} has gain g_i and zero foreign conflict in U. Allocate unit compatible price to x_i on layer (g_{i-1},g_i], with g_0=0. The output spends exactly sum a_x=g_n; a_i/g_i>=1/2 for all i. No one feasible activation k on the stable U could realize these increments by k_i g_i when n>2. This only separates feasible construction directions on the given gain menu, not optimizer objective values: the true local deficiency on this toy is g_n at every root.

## 4. Static fixed-H ancient obstruction to a purely relative-price inference

A diagnostic stronger than an abstract small-price objection: it has actual physical guards, exact matched old witnesses for both signs, arbitrarily ancient labels, and arbitrarily large common packet rank relative to endpoint prices; nevertheless the entire fixed-prior optimized gain on U can be tiny and no substantial relative Hall return exists on that cut. It is NOT a full hard optimizer.

Base thin spider: X={x_i:1<=i<=n} stable, C={c_i} clique, x_i sees precisely c_i within C. Replace each x_i and each c_i by L stable twins (banks X_i,C_i; edges between distinct C_i complete). Choose 1/n<beta<1/2. Old stable prices have total u(X_i)=(1-beta)/(n-1), u(C_i)=beta, split equally over L. Stable saturated packets (X\\X_i) union C_i, i uniform. Old clique prices per clone are v(x)=1-1/n, v(c)=1/n. Matched clique packets: edge i (one uniform x_i clone and one uniform c_i clone) with probability (1-beta)/(n-1) for each i; with remaining probability (n beta-1)/(n-1) take one uniform clone from every C_i. One-coordinate matched masses in X_i,C_i are (1-beta)/n and beta/n, split uniformly. Every actual stable/clique has weight at most one by the spider structure. These witness laws prove exact fixed-m log optimality via Jensen (or KKT).

Take P disjoint copies of Q=C5^{[d]}[spider], with lexicographic substitution of d pentagons before the above spider. The old prices on each spider leaf are u divided by P 2^d, v divided by 2^d, original m the uniform product on copies and pentagon leaves with the inner m above. Uniform maximal stable pairs or clique pairs of the pentagon each include a label with probability 2/5; combine actual packets recursively, all components for stable and a uniform component for clique. Hence old price feasibility and both exact matched laws. Sparse open row y is between 2/(5P) and 1/P for d>=1, P>=3; atom max can be arbitrarily tiny, u,v upper bounds made small by d>=log_2 P. Fixed forbidden H=P5: P5 is prime (a module containing an adjacent pair expands along the path; for a nonadjacent pair a distinguishing path neighbor forces an adjacent pair), split spider base is P5-free because P5 contains an induced 2K2; C5 and stable clone graphs P5-free. Any induced prime P5 in a substitution either lies in one module or projects injectively to the quotient. Disjoint union also preserves P5-freeness.

In each component delete one entire deepest pentagon leaf, and in every other leaf delete all C_i. Let E be the union of these actual deleted labels, U the retained X clone banks. Write

    e=m(E)=5^{-d}+(1-5^{-d}) beta,
    R_u=n(1-beta)/(n-1), R_v=1-1/n.

Every retained macro leaf belongs to a maximal stable and a maximal clique of C5^{[d]} avoiding the one deleted macro leaf. Induct along the pentagons: at each top pair there are two possible partners in each sign; at most one is the forbidden branch; if the retained label is in the deficient branch, recurse there. Thus for every x in U rooted maxima are exactly R_u and R_v, respectively (all components for stable). Moreover the entire U has exact fixed-m_U optimal prices u/R_u, v/R_v: the uniform macro prior on surviving leaves has a matched maximum-packet law in each sign. At the deficient pentagon branch with mass w0, others equal w1 (w0+4w1=1, 0<=w0<=w1), choose adjacent edges of the relevant compatible-pair cycle with probabilities A=w0 on each edge incident to deficient branch, B=2w1-w0 on each next edge, A on the remaining edge. Sum=1 and vertex incidences 2w_i. Recurse within each branch, omitting zero branch; in each remaining spider leaf normalized prices match its uniform X clone prior (stable uses all X, clique one uniform label). This gives exact normalized price matching on U. By Jensen any feasible new prices have expected log ratio no larger than

    G_U=-log(R_u R_v)=-log(1-beta).

For x in X_i, true C_i in the same actual leaf is stable, entirely positive to x, has rank beta/(P2^d). A true singleton q in C_i is a clique of rank 1/(n2^d) entirely positive to x. A stable I_x on U sees C_i only from X_i, since all other selected modules are anticomplete to x's module; its compatible-target Hall return after removing x is <=(1-beta)/[(n-1)P2^d]. Thus the fraction of C_i returned is at most (1-beta)/[(n-1)beta], arbitrarily small. A clique I_x on U has no incompatible contact to q (every other selected vertex is in a module complete to x's module). Both native rank-receipt tests can fail. The source x ranges throughout U. Take beta and 1/n arbitrarily smaller than s 5^{-d}, with n beta arbitrarily large, so G_U=O(beta+1/n) << s e/(1-e) <= B. Choose L arbitrarily huge: max(u_q,u_x) tends to zero while both common ranks remain fixed, so the CP04 lower scale K epsilon^s[max(u_q,u_x)]^{2s} is below BOTH ranks, and their ratios to old endpoint prices are arbitrarily large. This even defeats a test using the entire fixed-prior price gain on the same U against the relaxed debit, not merely (252.2).

No full-optimizer counterexample: for fixed P,d,n,beta, uv on each clone is O(1/L) whereas K m^s is a positive constant times L^{-s}, violating singleton floor for s<1 as L grows. Also positive global optimization and every proper-support comparison have not been established. E is a real prescribed guard/deletion set, not asserted to be exactly the two pinned marker-neighborhood union or to carry the original marked R35 planting law. The obstruction is precisely to deducing sufficient payment from relative rank surplus, old matched witnesses, small atoms, fixed forbidden H and the relaxed fixed-prior guard budget alone. One cannot cite it against general EH, or infer fake closure from (252.8).

## 5. Audit and handoff

The proof of §§1–3 is finite, works for both actual signs, includes injectivity where the donor C lies in E and receiver lies in U; no old price transfer, no replacement of a required edge by a path. Multiple actual deletions accounted by their union E. Conditional histories sharing U may choose different C; taking a maximum of proved deficiencies is allowed, adding their rank gains is not. Independent real GPT-6.2 Astra MAX audit PASS on both layered tests, Hall cover construction, interval refinement, log blend, and the spider fixture including exact fixed-prior optimality. The interval refinement uses an actual partition by lengths, no independence. Finite diagnostic enumeration (JS deterministic seeds 20261226 and 252): 1,392 sign/support fixtures, 16,523 compatible-set feasibility checks of (252.2) (max numerical overshoot 2.22e-16), 793 fixtures with pointwise strict gain over basic rooted scaling, 11,448 explicit Hall min-cover inequalities (252.6). No Lean; finite tests not optimizer verification.

**First open implication:** under the full original R35 least-support optimizer and fixed forbidden H, force either a sufficiently large paid physical receipt on the original desired cut or a favorable bad-root level profile / low relative congestion with strict (252.3)/(252.8) violation. CP04 and the new price tests are compatible, but no proof forces the needed relative low congestion or rate of rank amplification independent of the atom age. In particular a Hall receipt to a negative-marker guarded packet is not the missing private donor or numerical J. The full fixed-bank native gate, actual one-apex private signs, q-root/J, and full induced cyclic completion remain OPEN. No claim of EH closure.
