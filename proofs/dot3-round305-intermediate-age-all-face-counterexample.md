# R305 — exact obstruction to intermediate-age all-face repair, even with complete legal pair banks

**PROVEN.** The universal extension of R304e from its two paid age regimes to arbitrary histories is FALSE under the supplied-law/proper-face/matching-moment hypotheses, even in a fixed forbidden-graph class, with literal physical guard banks, true unit old ranks, positive LOG and hard numerical scales. This is a new obstruction to the history-composition mechanism, NOT a refutation of the stand-alone two-bank theorem with full R35 least-support optimization.

## 1. External combinatorial input (established)

Alon–Moitra–Sudakov, *Nearly complete graphs decomposable into large induced matchings and their applications*, JEMS 15 (2013), Theorem 2.6, https://ems.press/journals/jems/articles/11869 ; full proof https://people.math.ethz.ch/~sudakovb/induced-matchings.pdf#page=6.

For each fixed a0>0 there exist arbitrarily large simple graphs on 2N vertices missing at most (2N)^(2-delta0) edges, whose edges partition into at most (2N)^(1+a0) induced matchings, for some delta0>0. Restrict to cross edges of an arbitrary equal bipartition. Each restricted matching remains induced on the two shores; the missing cross-pair count is at most the original total missing edges. Absorb constants and replace a0 by a smaller parameter. Thus for each fixed epsilon>0, along arbitrarily large N there is a literal AUXILIARY bipartite graph D on equal N shores with

    |(X times Y) minus E(D)| <= N^(2-delta),      delta=delta(epsilon)>0,
    E(D) partitioned into at most N^(1+epsilon) induced matchings.

We may shrink delta if needed. No claim is made that D itself is H-free. Discard its matchings of size <N^(1-2epsilon). This removes at most N^(2-epsilon) edges; the kept union D' has |E(D')|=(1-o(1))N^2. The fixed auxiliary missing mask Z=(X times Y) minus E(D) is NOT enlarged by these discarded edges. Each retained matching M_j is induced in ORIGINAL D, so its endpoint rectangle has all foreign pairs in Z, not merely absent from the retained D'.

## 2. Parameters and actual physical graph

Take epsilon=epsilon_j->0. For its delta>0 choose s=s_j>0 with s/epsilon->0 and s/delta->0, xi=sqrt(s), a=2epsilon/s->infinity. For each j take N sufficiently large from the preceding sequence to satisfy all late estimates below, and s^2 log N->infinity. Let t<=N^(1+epsilon) denote the number of retained matchings. For each matching introduce R=ceil(N^a/t) distinct real history vertices carrying its index. Their total number is M=tR=(1+o(1))N^a. The history is just one actual vertex h, not an abstract matching identifier.

The ACTUAL graph S on three disjoint banks H,X,Y is constructed as follows.

* X,Y have N literal vertices each; make EVERY physical X-Y pair an edge.
* Each physical history vertex h tagged by M_j has actual positive edges to exactly the X and Y endpoints of M_j, on the respective shore. Thus requiring h-x+, h-y+ fixes the literal banks X_h,Y_h to their respective matching endpoint stocks. All x-y pairs in those fixed conditional banks are actual legal edges, even the auxiliary Z pairs.
* Inside the three banks choose graphs without induced C7 and with both ordinary homogeneous numbers <=exp((ln bank size)^0.99), from the external independently kernel-verified Theorem 1.2 (R301). This does not change any of the prescribed cross signs. There are arbitrarily large stocks of the required sizes by the eventual-n theorem.

For a fixed forbidden graph, take F=C7[C7[C7]], the threefold lexicographic power of C7 (343 vertices). Every vertex 3-coloring of F contains a monochromatic induced C7. More generally the k-fold power has this property for k colors: in the top-level seven fibers, either some fiber uses at most k-1 colors (apply induction), or all colors appear in every fiber and one can choose a transversal of one fixed color inducing C7. Since each of the three actual banks is C7-free, S is F-free. F is connected (base cycle is connected), so the disjoint union G of k=ceil(N^(s/10)) actual copies of S is also F-free.

Put an original measure m on G, uniform across components and across the three banks of each component, then uniform within each bank:
    m_h =1/(3kM),   m_x=m_y=1/(3kN).
These are the original physical masses, no subsequent normalization. All supplied histories and endpoints below belong to the FIRST actual component only.

The actual maximum red (edge) open row mass lies between 1/(3k) (complete X-Y) and 1/k (one component). The actual maximum blue row mass is at least 1-1/k (foreign components). Thus for large k the true sparse sign is edge, and the original R35 radius is y between 1/(3k) and 1/k (the atom max is no larger), so define its actual p=1/y:
    k<=p<=3k,  log p=(s/10)log N+O(1).

Hence p->infinity, s,xi,s/xi->0, s log p/log(1/s)->infinity by choosing N huge for each j (possible since the AMS graphs exist on arbitrarily large N at fixed epsilon). The largest atom is 1/(3kN), so M_max^s <=p^{-(1+o(1))} (indeed a much stronger exponent near 10).

## 3. Old rank numerical assumptions, deliberately not full original optimization

For every fixed j, choose N so huge that the three internal banks' homogeneous numbers have logarithms <=(s/100)log N. This is possible even for history size M approximately N^a because (ln M)^0.99 <=(1+o(1)) a^.99 (ln N)^.99, with a fixed for this choice of j. Intersect any stable set or clique in S with the three banks. Then log(alpha(S)omega(S)) <=(s/40)ln N for sufficiently large N. Across k disjoint copies, alpha(G)=k alpha(S), omega(G)=omega(S), so log(alpha(G)omega(G)) <=(s/5)ln N late.

Take uniform actual old prices u=1/alpha(G), v=1/omega(G). Their two original weighted ranks are exactly one, m_i<=u_i,v_i<=1, and
    u_i v_i >= N^(-s/5) >= K m_i^s,   K=exp(-xi)p^(-xi),
since even the maximum m satisfies m^s<=N^-s. The literal R35 objective is positive at these old prices:
    LOG(G,m;u,v) = s H(m)-log(alpha(G)omega(G))+xi log p
                >= (2s/3)log N-(s/5)log N >0,
using H(m)=log k+log 3+(2 log N+log M)/3.

The original fixed SIGN moment required by R304b is trivial on every relevant conditional X_h,Y_h: every actual crosspair is a legal edge, so a genuine induced cross-edge matching has at most one pair. Its q^r moment is <=1 for any fixed r>0 and feasible t=uv<=1. Thus the counterexample does not exploit absence of the R304 matching theorem.

No stationarity, unrestricted prior optimization, or full proper-support comparison is asserted for these prices. Indeed the actual single component S already has positive score at its own normalized constant prices:
    LOG(S, m_S, 1/alpha(S),1/omega(S))
       >= (2s/3)log N - (s/40)log N >0.
The fixture is therefore explicitly NOT a full minimum-positive-order R35 owner. The old inherited floor also fails on that component: P(S)=1/k, m(S)=1/k, and log(K m(S)^s/P(S))=(1-s)log k-xi(1+log p)>0 eventually. This is the exact limitation of the result.

## 4. A supplied weak W with ALL proper AP faces

Let W choose an edge of D' uniformly, and then one of the R actual history vertices tagged by its unique retained matching uniformly. Record that h and the two literal endpoints x,y. In the actual graph these are all genuine triangles h-x+, h-y+, x-y+; no virtual labels. W is a probability, and hence is the literal weak-history law required to start R304.

Write L_D=|E(D')|=(1-o(1))N^2. Then
    W_XY(x,y) <= 1/L_D <=2/N^2,
    W_HX(h,x),W_HY(h,y) <= 1/(R L_D)
                       <=2t/(M N^2)<=2 M^-1 N^(-1+epsilon),
    W_H(h) <= N/(R L_D)<=2 M^-1 N^epsilon,
    W_X(x),W_Y(y)<=2/N.

The H-X and H-Y bounds use the genuine induced matching property: in one h's matching a given endpoint appears in at most one record. They are NOT a conditional product argument.

Since M^s>=N^(2epsilon), the displayed bounds are all dominated by the uniform proper-face AP caps D0 product_{face} m_i^(1-s), with for example D0=32 (3k)^3, polynomial in the actual p. Indeed multiplying a proper-face original AP product by D0 absorbs the constants and all component factors; its extra M^s is at least N^(2epsilon), enough to absorb the N^epsilon factor in all history faces. The old X-Y bound already has the requisite exponent (and the singleton bounds too). Thus B=1 and a fixed polynomial multiplier work on every original proper face, not only the two history+endpoint faces. All record coordinates are distinct.

The intermediate-age inequalities hold on EVERY record:
    E=log(3kM), A_x=A_y=log(3kN),
    E/max(A_x,A_y)=(1+o(1))a -> infinity,
    s E/(A_x+A_y)=(1+o(1))epsilon ->0.

Consequently neither age regime of R304e applies for any fixed L late. The law sits entirely in the exact formerly unresolved intermediate regime.

## 5. All-face repair is impossible at ANY fixed AP exponent

Let Gamma be ANY nonnegative law on true legal triples on the SAME fixed historical banks, not necessarily a restriction of W or preserving its true marginal ceilings. Assume only its full record AP bound and its XY proper-face AP bound with arbitrary fixed B',C' (different fixed exponents can be replaced by their maximum):
    Gamma(h,x,y) <= p^(C') (m_h m_x m_y)^(1-B's),
    Gamma_XY(x,y) <= p^(C') (m_x m_y)^(1-B's).

Partition all its possible physical records into two disjoint types.

**Diagonal type.** A pair (x,y) is an edge of the original retained matching M_j tagged by h. This is the only type which belongs to E(D), since M_j was induced IN ORIGINAL D. There are at most M N such actual tuples. Their sum is bounded by the full cap:
    Gamma_diag <= M N p^(C') (27 k^3 M N^2)^(-1+B's)
                <= p^(C') N^(-1+ B's(a+2)+o(1))
                = p^(C') N^(-1+o(1)).
Here sa=2epsilon->0. Factors of k in denominator can only help when B's<1.

**Foreign type.** Every other actual legal pair in h's rectangle is in the single GLOBAL auxiliary missing mask Z, because M_j is an induced matching in D. These are still actual legal graph edges. The total foreign mass, including all histories, is bounded by the XY projection cap:
    Gamma_foreign <= |Z| p^(C') (3kN)^(-2+2B's)
                   <= p^(C') N^(-delta+2B's).

Since s/delta->0 and log p=(s/10)log N+O(1), BOTH quantities are p^(-omega(1)) for every fixed B',C'. Explicitly their negative log divided by log p tends to infinity (at least order 1/s and delta/s respectively, after subtracting the fixed C'). Their sum is also superpolynomially small.

Thus no polynomial-mass Gamma can satisfy even these TWO AP faces simultaneously. A fortiori no complete all-face repair of W exists at any fixed cost/exponent. This argument allows arbitrary history-dependent rerouting, discarding histories, and all actual legal X-Y edges. It uses no artificial pair eligibility mask in the physical banks; Z is only an auxiliary global set to bound the required XY projection.

## 6. Consequences and audit

* R304b's intrinsic relative flow theorem and R304c's near-full FULL-record cap remain true, consistent with this example. Their output necessarily overloads the forgotten-history XY face here. The extra proper-face constraints are genuine; their absence cannot be corrected for arbitrary histories, even though each conditional pair graph is complete with matching moment 1.
* R304e's intermediate age gap is therefore a real impossibility of the proposed **general supplied-law all-face upgrade**, not merely a missing estimate. Any successful all-face theorem must use a further constraint beyond the exact stated old numerical assumptions, e.g. a measured cross-history mixed projection payment or full original optimization.
* This does NOT refute the stand-alone 2-bank full-optimizer NRW gate. There is no claim of a genuine full original least-support optimizer in this example. The exact violation is recorded in §3. It also does not refute the established two-bank edge gate even on this F-free graph: every conditional X-Y bank is complete, and its individual two-bank gate works.

The independent actual Astra 6.2 MAX lane found the nearly complete induced-matching construction for this intermediate regime. Coordinator independently checked the published AMS Theorem 2.6, bipartite restriction, discarded-matching mask distinction, every physical sign, fixed forbidden F via three-color lexicographic pigeonhole, true original sparse radius, hard scales and old unit ranks, every proper face, the two-part AP impossibility and the exact proper-support comparison violation. No new Lean formalization asserted; the externally used no-C7 stocks come from the R301 independently kernel-checked theorem. No general affirmative EH claim.
