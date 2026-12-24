# R56: Native all-face packing as real random-mask matching

Status: PROVED representation and score certificate; fixed-bank gate OPEN. Same R55 actual owner m,u,v; p=1/y, score eta=s H(m)+E_m log(uv)+xi log p, t=s+xi. Actual original proper-support comparisons assumed throughout the score part. No new optimizer on a restricted bank is assumed.

## 1. Multirole mask equivalence

Let k be fixed, disjoint actual role banks, arbitrary nonnegative unary budgets nu_i and grades 0<w_i<=1 (one prescribed grade per physical role). Let E be ANY family of legal k-tuples, with all prescribed signs enforced literally. Define Gamma as the maximum sublaw F supported on E with every nonempty projection S bounded pointwise by C_S=(product_{i in S} nu_i/w_i) min_{i in S} w_i. Zero-budget labels can be discarded. Put r_i=min(1,nu_i/w_i), b_i=max(nu_i,w_i). Then the feasible system is exactly the system C'_S=(product_S r_i)min_S b_i. Indeed C'_S<=C_S. To get the reverse implication, among S let U be its unsaturated labels. If the smallest b is at an unsaturated coordinate, use the original U-projection, with min w there; if it is at a saturated z use U union {z}, since w_z<=nu_z=b_z<=all unsaturated w. The case U empty follows from the singleton caps. Projection monotonicity completes the proof.

Draw ONE independent Bernoulli mask retaining each physical label i with probability r_i. Let M(U) be maximum fractional hypermatching of legal records entirely inside that actual mask, with vertex budgets b_i and no other cap. Then
[
  Gamma/[1+k(2^{k-1}-1)] <= E M(U) <= Gamma .
]
For the upper bound average the actual mask-optimal hypermatchings: for a fixed face S, all labels must survive, and its load is at most min b. For the lower bound take original optimal F, put T_e=F_e/product_{e}r_i whenever e survives. T_e<=min_e b. For each surviving e and label z in e, define Z_z=sum_{e' neq e,z in e'} T_e'/b_z over surviving records. Allocate T_e/(1+sum_{z in e} Z_z). The row sum at z is <=b_z because each denominator is at least the raw total at z divided by b_z. Conditional on retaining e, classify competing e' by their EXACT proper nonempty intersection S with e. Expected raw mass from that class is at most F_S(e_S)/product_{S}r <=min_S b, so E Z_z <=2^{k-1}-1. Conditional Jensen now proves the lower bound. This uses all proper projections, not just unaries. For k=2 the constant is 3 exactly.

The dual on each actual mask is the fractional role cover; threshold its fractional coordinates at 1/k to obtain an integral actual cover of cost <=k times optimum. This gives a literal legal-pattern-free remainder when the original all-face Gamma is cold. For repeated physical banks, independent random assignment of each label to one role loses at most k^k for injective records; then use disjoint colored physical banks. This does not claim simultaneous inconsistent sign-dependent grades on one role. The desired two-bank sign fixes the grades.

## 2. Annealed original comparison on one mask

On original V let any independent inclusion vector r>0 be used. Actual unnormalized retained prior rho_z=1_U(z)m_z/r_z, T=sum rho, q=rho/T on nonempty masks. Expose a real sign-pure binary hierarchy on W subset U, all leaves proper in V, with normalized leaf masses lambda. Put W0=rho(W). Then
[
 (1-t)E[W0 H(lambda)]+eta+s E[T log T]
 <= s sum m_z log(1/r_z)+xi E[T log(p y_U(q))]+t E[T h(W0/T)].
]
At T=0 use zero contributions. Proof: combine proper-support score upper bounds at physical leaves. For an exact sign-pure cut homogeneity forces additive rank budget in the compatible homogeneous sign; price log cost at least the binary entropy, whereas the s-entropy and xi-radius terms increase by at most t times it. Thus the score upper bound on W is -(1-t)H(lambda); splitting off exterior U\W costs at most t h(W0/T). On U the old restricted feasible prices give the score lower bound sH(q)+E_q log(uv)-xi log y_U(q). Multiply by T and average. E rho=m, E T=1, and E[T H(q)]=H(m)+sum m log r+E[T log T]. Rearrange using eta. No duplicated sampling entropy, no fresh price, no assumption mask independent of later chosen hierarchy. Exterior need not be paid by the hierarchy; the last term is essential.

## 3. Orient residual physical cut defects

For an actual old native mincut with unary deletions D and residual required-sign arcs E0, repair on the mask by removing each actual selected unary-deleted label and the cheaper Horvitz endpoint of each remaining selected bad edge. By the union bound expected repair mass <=m(D)+sum_{xy in E0}min(m_x r_y,m_y r_x). Assign every bad arc to one sampling endpoint i. Let d_i=sum m_j for arcs ij assigned to i. Then the repair budget <=m(D)+sum r_i d_i. Optimizing sampling debt plus lambda times this latter term yields exactly
[
 min_{0<r_i<=1} [s sum m_i log(1/r_i)+lambda sum r_i d_i]
 =s sum m_i psi(lambda d_i/(s m_i)),
]
psi(v)=v for v<=1 and 1+log v otherwise; use r_i=min(1,s m_i/(lambda d_i)). Only actual incidence ratios are charged, not absolute label age. A grade-comparable bounded degree matching/forest with d_i<=K m_i costs O(s log_+(K/s)) per mass even on microscopic atoms. Does not bound the foreign/coarse exterior bill in arbitrary fixed banks.

## 4. Donor masks with true old invoice

Given actual history h and disjoint prescribed contact wings A_i(h), q_z=m_z/u_z (take the appropriate consumed price), n_i=sum_A q. Define Z=E_h product_i min(1,n_i). One independent Bernoulli mask with inclusion min(1,q_z) hits all disjoint wings with probability between (1-e^-1)^k Z and Z (if q_z>1, deterministic inclusion is used). Its successful event information cost is exactly minus log probability, by Gibbs conditioning; chain rule splits into prior history KL, mask KL and joint MI. This is a joint physical event, not multiplication of independently selected histories.

For an actual donor Y and actual compatible packet C through Y, write q=m/u. The exact conditional invoice identity is
E log(P(Y|h)/q_Y)=E log(uv/m)+E D(P_{Y|h,C}||v 1_C)-I(Y;C|h)
(where the last divergence is against a subprobability, nonnegative). Thus cheap invoice may require high conditional packet information. Old floor implies subtraction of that information is essential, not a free resampling.

Let F be EH-certified with r fixed labels and exponent delta; F-free actual stocks satisfy sum m^{bs}<=C_F K^{-b}, b>1/delta, from dyadic old price lower floors u,v>=K m^s and homogeneous set budgets. Choose mask inclusion theta_z=L q_z m_z^{-bs}<=1 in the hard atom regime and selected budgets d_z=m_z^{bs}/L. At a fixed actual history, greedily allocate literal F copies in each wing until the residual stock is F-free or total allocated mass reaches one. Its leftover d-mass <=delta0=C_F K^{-b}/L when not capped; with W=sum d_z 1_z, allocated mass >=min(1,(W-delta0)_+/r). E W=n, E W^2<=n(n+d*) (d*=max d_z). Cauchy applied to W/(r+W) gives expected mass >=n/(r+n+d*)-delta0/r >=min(1,n)/(r+1+d*)-delta0/r. For any prescribed nonempty face S its projected cap <=min_S d_i product_S theta_i, hence all old conditional unary caps and explicit atom-power caps on greater faces. Across disjoint wings conditional independence of the masks is justified, but foreign donor-donor signs must be free. Averaged simultaneous motif law >=Z/product_i(r_i+1+d*)-sum_i delta0_i/r_i. Conversely a simultaneous conditional law with every donor unary<=q requires Z>=mass^k by Jensen. No proof that Z is polynomial for arbitrary prescribed histories.

## Audit
Information worker tested 195 weighted bipartite instances, 16,640 original mincuts, 5,402 sampled masks and 395 saturated coordinates; no failures of Gamma/3<=EM<=Gamma. 270 weighted 3/4-role instances, 5,271 masks and 37,059 projection checks supported constructive proof. Motif checks: 150 graphs/750 signed cases/72,000 masks/63,108 allocations/17,249 caps. Computation diagnostic only. The missing implication is control of the TRUE joint information/exterior debt by the ORIGINAL optimizer. Cold native flow implies small sampled cover, not full-bank contradiction by itself.
