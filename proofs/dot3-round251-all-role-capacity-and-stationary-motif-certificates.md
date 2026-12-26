# R251 — All-role native capacity for arbitrary labeled motifs at every age; exact stationary submotifs from balanced certificates

**PROVED scoped all-role packing, and exact stationarity under the explicitly certified certificate hypothesis. Independent analytic audit PASS (actual GPT-6.2 MAX worker r249_debt_audit). PARTIAL for general EH, unoccupied-bank NRW, mixed cyclic consistency and original pinned Strict Overlap.**

This strengthens R250b in a substantive way: **every** role of an arbitrary labeled F, even non-transitive, can preserve the SAME original conditional input prior as a dominated marginal with near-full mass, coefficient 1 (not L). Thus a single physical motif creates simultaneous near-equal marginals for all its roles under all-face atom-power bounds. This includes arbitrary rooted F with designated root and all old measured native cap factors. We then derive exact stationary role transport from a finite balanced certificate when its omission exponent is independently available, and identify the nontrivial gap if it is not.

Starting HEAD R250d 434385ff07f0222f4dcc2895da3992f782653714. Synchronized Dot1 R126 CP03 b8d11335fce7b74446993b35758bbd1fbb0e2f04 and Dot2 R109 CP03–04 691add2f58d59ffa6adf2dfb8b55d99a3cedd12b; read actual proofs of exact conditional stationary apex law, binary reference bridge, packet recoloring, native containment, three-word extension, diffuse quantile seam. Also Astra CP42 5fc24a5cfca968db4c0cf05554d88ad79b26578a; Grok 02608ab3b22116892de8d1c510f055d47477b3f9. No Codex, no foreign branch writes, no Lean. All original measures/rank prices untouched.

## 1. Input / exact simultaneous all-role theorem

Keep the input of R250b (11bd3c2c8699e81adff13d49fa0b10fdf471fd1f), including original u,v,m and singleton floor uv>=K m^s with K=e^-xi p^-xi, old compatible budgets <=1, hard sequence M^s<=p^{-1+o(1)}, s,xi->0. Fix an arbitrary labeled graph F on f>=2 vertices with independently proved omission exponent c_F n^delta_F. For a minimal bad H one may apply this to proper induced F, not H itself. A more general relative certified omission theorem on the actual class is sufficient.

Let c range over literal actual histories, B_c fixed actual eligible bank excluding all previously named labels, every allowed label having required real history bits. Given an actual source sublaw H(c,y) on B_c with total W>=p^-B0 and

    H(c,y) <= A Lambda(c) m_y^(1-d0 s),     sum_c Lambda(c)<=1,
    A<=p^C0, d0 fixed,                                      (251.1)

we seek a law on one ordered, physically induced labeled F, with EVERY role marginal dominated by this SAME H. The history is not changed. This does not require F automorphisms to mix all roles.

**Theorem 251.1.** For every fixed E>0 and sufficiently late hard owners there is a genuine sublaw P(c,y_1,...,y_f) of mass at least (1-O(p^-E))W, supported on actual distinct labels in B_c forming precisely the labeled F. For every role i,

    P(c,y_i=y) <= H(c,y)                                     (251.2)

exactly. All roles use the same old capacity, not separately renormalized priors, and their deficits measured against H have the same total at most O(p^-E)W. For every physical record all motif labels lie in one dyadic old m^s age band z/2<m_y^s<=z, and

    P(c,y_1,...,y_f) <= A Lambda(c) z^-D prod_i m_yi,          (251.3)

where D depends only on fixed exponents, f and certified omission data, not minimum atom or a ratio of history ages. All nonempty motif faces have AP caps by placing the ENTIRE inverse factor z^-D on ANY retained motif label; omitted coordinates integrate first, and the actual history ceiling is unchanged. History-only projections are dominated by H_c. Thus every one-coordinate old native law and all its projections transfer with EXACT coefficient 1. If roles i,j are retained, their labeled joint law is a true physical pair law with marginal total variation at most O(p^-E)W between roles, also after retaining actual c. No exact equality or exact circulation is asserted here.

The result also holds at arbitrary effective scale Q>=p with A<=Q^C0, W>=Q^-B0 and all bank label m^s<=Q^-1, replacing p by Q in errors/coefficient. More generally the explicit residual band sum in the proof gives a direct criterion. No ordinary width or cheap-price grade of the bank is assumed.

### Proof: copy-count input from original actual old prices

Fix c with Lambda(c)>0 and scale demand d_y=H(c,y)/(A Lambda(c)). Fix one actual band z/2<m_y^s<=z, let d_total its demand. Then d_y<=2^d0 z^-d0 m_y<=z^{-(d0+1)}m_y uniformly eventually, d_total<=z^{-(d0+1)}. For a chosen fixed B ignore the band if d_total<z^B; the total discarded scaled demand over all bands is bounded by the geometric series sum_{z<=2M^s} z^B. Under the Q-scale atom hypothesis use z<=2/Q. On other bands we prove that at least 1-epsilon of d_total can be packed, with epsilon=p^-E' (or Q^-E'), choose E'>E+2 fixed.

As in R250b, every actual subset T of this band with m(T)>=z^b, b fixed, has actual ordered labeled F-copy product-mass >=z^C_F(b). Indeed pricing gives u,v>=K z/2; all compatible cardinalities <=2/(Kz)<=2 z^-2 because K^-1<=z^-1 late. Sample N=ceil(z^-a) from normalized original m|T with a delta_F>4. Collision probability <=N^2 z^{1/s-b}=o(1) uniformly in all bands. Any injective sample of that size must contain F by the certified omission bound. Union over ordered f-tuples of sample positions gives normalized labeled copy probability >=1/(2N^f); thus unnormalized m-product >=z^{f(b+a)+f+3}. No invocation of EH for the as-yet-unproved target H.

### Proof: exact multi-marginal LP, nonnegative dual prices and one low-vector cell

Consider every true ordered labeled F-copy T in this actual band, with all labels distinct. The finite primal packing maximum is

    max sum_T P_T,
    sum_{T:T_i=y} P_T <= d_y    (each role i, each real label y),
    0<=P_T<=cap_T=z^-D prod_{y in T} m_y.

Dual by ordinary finite LP:

    min sum_y d_y sum_i a_i(y) + sum_T cap_T b_T
    a_i(y),b_T>=0;  sum_i a_i(T_i)+b_T>=1 for every actual copy T.  (251.4)

An optimum exists, and all prices can be clipped to [0,1] without destroying feasibility or increasing cost (one price >=1 alone covers its constraint). This is an upper-cap LP, so no unbounded signed equality multipliers.

Suppose dual value <(1-epsilon)d_total. Put phi(y)=sum_i a_i(y). Nonnegative tuple prices imply E_d phi<1-epsilon. Hence low set U={phi<=1-epsilon/2} carries at least epsilon d_total/2, by the elementary Markov bound on its complement (indeed epsilon/(2-epsilon)). Partition U into actual cells by quantizing each of the f prices a_i in bins of width epsilon/(4f), at most (6f/epsilon)^f cells. There is a nonempty actual cell T0 with

    d(T0)>=c_f epsilon^(f+1) d_total.

Since d<=z^{-(d0+1)}m, d_total>=z^B, and epsilon>=z^{2E'} eventually (p setting z<=2M^s<=p^-1/2 or Q z<=2/Q with constant absorbed in fixed powers), its actual width >=z^b for b=B+d0+2+2E'(f+1)+O_f(1). Pick for definiteness b increased by 10+2f. The copy-count above gives m-product of ordered copies inside T0 at least z^C1, C1=f(b+a)+f+3.

For EVERY F-copy T wholly inside T0, compare to any fixed real y0 in T0: each a_i(T_i)<=a_i(y0)+epsilon/(4f), and sum_i a_i(y0)<=1-epsilon/2. Thus sum_i a_i(T_i)<=1-epsilon/4 and b_T>=epsilon/4. The total dual tuple-cap payment is consequently at least

    (epsilon/4) z^-D z^C1 > z^{-(d0+1)} >= d_total

for D>C1+d0+2E'+5 fixed. Contradiction! This tests each actual labeled copy, not some chosen orientation after price observation. Therefore primal optimum at least (1-epsilon)d_total in every retained band. No circular ordering of E',D: D is allowed to depend on the target deficit power E', which is fixed before the hard limit.

Scale back by A Lambda(c), sum over actual histories and real finite bands. Every role marginal is bounded by the SAME original H(c,y) separately, with output mass

    |P| >= (1-epsilon)[ W - A sum_c Lambda(c) sum_{z used} z^B ]_+ .  (251.5)

Choose B deep relative C0+B0+E'+5; actual geometric sum is <=(2M^s)^B/(1-2^-B) or <=(2/Q)^B/(1-2^-B). Hence relative O(p^-E) or O(Q^-E). Because each retained bank label determines z, full cap (251.3) projects exactly as R250b and pays no omitted history age. This proves Theorem 251.1.

## 2. Native and conditional-history applications

If c=(h,x) with fixed actual apex x, bank B_c within one true sign neighborhood of x plus any real guard restrictions, and

    H(h,x,y)<=C lambda_h m_x m_y/max(w0_x,w0_y),

then use (251.1) with Lambda=lambda_h m_x, d0=1, A=C/K, by old singleton floor. EVERY role of the resulting actual labeled F has its original (h,x,y) native cap with COEFFICIENT 1 relative to input, including designated q. Joint h,x,y_i or other faces obey (251.3) with inverse power on any retained new bank label. x-only has AP from the old native cap, not necessarily ordinary. This replaces the R250b donor multiplier in a one-bank invocation.

The only difference from R250b is that it solves simultaneous near-full demands by the LP rather than greedy root exhaustion; roots still retain their original marginal as genuine dominated sublaw. Thus the R250c age-ordered occupied-bank construction can use this stronger input instead of paying L on cross-bank one-label projections. To retain its true subkernel against the original specified root, first use the R250c small-root threshold trim, then apply (251.3); the trim and near-full LP costs are deep-polynomial small. Existing role-order induction unchanged. No new donor bank or mixed word created without the corresponding anchor/interface.

## 3. Exact stationary role transport via finite balanced certificates

Define a balanced certificate J for labeled F to be a fixed actual finite graph with a multiset of labeled induced F-copies in it such that every physical label of J occurs the same number of times in each role (it suffices that the distribution of label is the same in all roles under uniform certificate copy). Assume J itself has an independently certified omission exponent; this is a NEW precise input, not a consequence of F's exponent.

Apply Theorem 251.1 to the labeled J on the same bank and same demand H. On each actual J record choose uniformly one of its certificate F copies. For each F role, its actual (c,y) marginal is the SAME average (uniformly balanced version: 1/|J| times sum of J coordinate marginals), hence EXACTLY equal across roles, <=H(c,y), and mass unchanged. All physical F signs hold; full AP caps project from J with constant finite-factor sums over omitted labels (same band), as before. In particular any ordered pair of distinct chosen roles is a true exact stationary flow on actual labels, with the whole physical motif retained. This can be used conditionally at a genuine h,x history; stationarity is then true at that history, not only after pooling.

Combinatorial certificate exists for EVERY F without a size-dependent unknown construction. Pick an odd prime P0>=f (by elementary Bertrand, P0<=2f for f>=2) and in group (F_P0)^2 use offsets a_i=(i,i^2), i=0,...,f-1. For i≠j, a_i−a_j=(d,e) gives i−j=d≠0 and i+j=e/d; since 2 invertible, unique ordered pair. On group vertices define red edge when their difference equals some a_i−a_j for a red pair of distinct F roles; the generating set is symmetric. Each translate (g+a_i)_i is a literal induced F, since no prescribed negative difference can coincide with a positive one. Uniform translates put every role uniformly on the same physical group. J has P0^2<=4 f^2 labels. This proves a finite vertex-transitive role-balanced certificate. **It does not prove its EH exponent.** If global minimal bad H has |H|>|J|, J is independently certified by minimality; more generally apply any separately proved J omission exponent. In the stabilized relative-class approach, one cannot assume J is a PRESENT certified type merely because it was constructed abstractly; that is an extra proof obligation.

For exact stationarity of ONLY two designated F roles i,j there is a smaller certificate: take two copies of F with i,j glued to the same actual pair with swapped labels (the shared pair sign agrees since graph is undirected); all other labels distinct, choose all remaining cross-copy pairs nonedges. J has 2f−2 labels. Uniformly choose one of the two literal F copies; the i,j marginals averaged over the two positions are identical (1/2 of their J-role sum), while all other roles remain dominated by H but need not be equal across each other. If J's omission exponent is already certified, this gives exact true stationary transport of those two roles retaining the entire witness F. In global minimal bad H the sufficient condition is 2f−2<|H|. No general closure of EH under such two-vertex amalgamation is claimed.

Examples: homogeneous motifs are trivially balanced; P3 and its complement have the elementary vertex-transitive certificate C4 and its complement. C4 is a cograph and EH-certified. The substitution closure used here is the classical Alon–Pach–Solymosi theorem (see Nguyen–Scott–Seymour, Induced subgraph density VII, https://doi.org/10.1112/plms.70133); no unsupported new general amalgamation closure.

## 4. Why approximate balance alone is not exact stationarity

The equality-LP dual would have signed unbounded a_i, not the nonnegative capped dual (251.4). Histogram count is then not uniformly finite in the desired exponent. One must not silently reuse the dual proof.

Static transport counterexample: d uniform on n actual ordered labels, directed flow only successive pairs, each weight 1/n. Both marginals dominated by d and each total deficit 1/n, but no nonzero directed circulation because acyclic. Cap density vs d⊗d is n, polynomial in the same precision scale; all labels distinct, no cycle. Variants expand each layer into diffuse physical labels and use actual complete layer-to-layer product capacities, keeping same phenomenon.

Indeed for approximate stationary ordinary pair flow on a band with common ceiling d of mass D0, imbalance <=epsilon D0, and pair cap L d_x d_y, remove all cycles. Acyclic remainder, topologically ordered, partition into consecutive blocks of d-mass <=eta D0, treating oversized singletons separately (no loops). Internal arc mass <=O(L eta D0^2), and every boundary crossing paid by net positive divergence <=epsilon D0 (prefix has no incoming from later). There are O(1/eta) blocks, hence total uncycled mass <=O(L eta D0^2+epsilon D0/eta). This is useful only when epsilon L D0 is small; Theorem 251.1 full cap exponent depends on epsilon through the dual cell quantization, so one may NOT assume that inequality. A bounded trace functional, if supplied, can instead use approximate marginals directly, but unbounded ancient native trace totals require their own payment.

A more structural static obstruction to exact stationarity from F-copy abundance alone: take a prime F with two distinct automorphism orbits i,j. In its finite lexicographic powers, each induced labeled F either sits within a top-level module, or occupies exactly one label per top-level module (primality forbids a nontrivial intersection module). Order top labels with orbit of i before orbit j, and take lex order. In every actual labeled F copy role i precedes role j (at their first differing level). Thus no nonzero exactly balanced i,j law regardless of how rich the stock of copies is. This is not a full hard optimizer; F is EH-certified here, so finite lex powers have polynomial homogeneous sets. It explains why requiring a certificate or a separate exact stationarity proof is mathematically substantive.

## 5. Relation to latest actual root and phase results

Dot1 R126 CP03 supplies precise conditional stationary apex pair (x,z) at fixed a,b,original q, negative to both markers and red to q, both original ordinary unary caps, same old sampled packet (xz blue). Dot2 R109 CP03/04 supplies original packet max-entropy recoloring and native full-exterior containment, three words in same cofiber, local cross-order quantile representatives and native phase seam. These are compatible with R251 when a bank already carries a true conditional anchor or a balanced certified motif demand. R251 exact certificates give new conditional stationary role transports inside that SAME actual bank, including arbitrary-age asymmetric labeled F with certified J. They do not turn stationary apex pairs into stationary FORWARD PRIVATE marker flow across different prescribed marker/donor banks. Existing conditional ordinary and native cap distinctions retained.

Main remaining implication unchanged: actual constraints of ORIGINAL R35 must force the common paid private/opposite-word anchors or a strict original score gain despite cold profile separation. Once the actual roles are jointly occupied, R250b–d and R251 now provide all-age full motif replay, conditional incidence gluing interface and near-stationary same-profile motif rebasing with old native caps coefficient 1. Exact stationarity additionally uses certified balanced motifs. Do not equate any of these with forcing new unoccupied cofibers or cyclic one-lap return on disjoint banks. All three global obstacles and arbitrary H EH remain OPEN.

Independent audit PASS: dual clipping, low demand cell with fixed quantization, correct coefficient dependence on accuracy and age cutoff, labeled copy counting from certified omission (actual price budgets and collisions), finite LP and full-face cap preservation, exact balanced certificate combinatorics and Q-scale uniformity, explicit stationarity counterexamples. Analytic proof only; no Lean.
