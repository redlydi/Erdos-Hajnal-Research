# Round 125 — Original-score tangent test and exclusion of broad mandatory compatible-packet blocks

**PARTIAL / Narrow-role width OPEN.** R124 showed that paying a whole opposite-packet pair with atom-power density is fundamentally too expensive. We now use the FULL original score to rule out a distinct local obstruction: broad stocks on which almost-saturated compatible packets have deficient trace span, especially bilateral compulsory donors on the very same designated cut. No matching certificate for arbitrary H is assumed. The proof gives a direct original feasible price perturbation, rather than a new locally optimized rank or an independent packet assembly.

HEADs synchronized: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 582a679389c3aec04c45e5dfe8a0d9ba2f70a101, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R104/R105/R106 actual radius-deletion comparison and random mask method; R123 compatible occupancy; R124 old packet laws. No new agents or Lean.

## 1. General actual price-tangent test

Use the full original hard optimizer with m>0, u,v, eta>0, p=1/y, 0<s<=1/2, xi>0, t=s+xi<=1, original active field R=pi/m, E_m R=1, and
    log(uv)=s log m+eta-xi log p+xi(R-1).
Every actual induced support has score <=eta at every feasible trial; on every proper support score <=0. Fix one of the ORIGINAL homogeneous price types w (u or v), and an actual stock B all atoms <=a<1.

Let L be any real linear matrix supported on B-by-B, self-adjoint in L2(m), satisfying L 1=0, ||L||_(2,m)->(2,m)<=1, ||L||_infty->infty<=1. These are test-matrix assumptions, not a Markov transition or required adjacency. Define
    V_L=sum_x m_x sum_z L_xz^2,
    A_tau(L)=max_{J:w(J)>=1-tau} || L ( (w/m)1_J ) ||_(1,m),
where J ranges only over actual w-homogeneous packets, 0<tau<=1. This is measured in the original carrier and prices. Let 0<eps<=min(1/2,tau), delta>0, beta=exp[-delta^2 y/(2 eps^2 a)].

**Theorem 125.1 (direct price tangent).**
    (1-s) eps^2 V_L /[2(1+eps)]
       <= log(1+eps A_tau(L)) + xi delta + 8 beta.        (125.1)

Proof. Draw independent fair signs zeta on B, set h=L zeta with zero exterior entries. Self-adjointness, L1=0, and the infinity norm imply E_m h=0 identically and |h|<=1. Also E_zeta h=0, E_zeta E_m h^2=V_L. For any actual near-saturated packet J its original weight change satisfies
    |sum_J w_x h_x|=|<L((w/m)1_J),zeta>_m|<=A_tau(L).
On every other packet the perturbed weight is <=(1-tau)(1+eps)<=1. Hence the actual trial price
    w'_x=w_x(1+eps h_x)/(1+eps A_tau(L))
is feasible on the entire original graph, simultaneously for EVERY actual homogeneous packet. The other rank price is not changed. This is the new ingredient compared with simply drawing a high-contrast packet in R105/106.

Put rho_x=m_x(1+eps h_x), a genuine probability. For any actual original atom or chosen open sparse row l with m(l)<=y, the random change of its expectation under rho is eps sum_z zeta_z m_z(L l)_z. Its squared coefficient sum without eps is
    sum_z m_z^2 (L l)_z^2 <= a ||L l||_(2,m)^2 <= a y,
since l is binary and L is a contraction. Therefore the chance the actual row exceeds (1+delta)y is <=beta, by the elementary Rademacher exponential tail. Delete each real label where its atom OR its chosen open row fails. Denote the actual deleted set F, A=V minus F, r=rho(A). Each label deletion probability <=2beta, so E rho(F)<=3beta, E pi(F)<=2beta. No union bound in |V| is used. On retained actual support under rho|A/r, the radius is <=(1+delta)/(p r) if r>0.

Use the actual restricted trial weights, original stationarity and its retained comparison against eta. Direct substitution yields
    r score_A >= r eta + xi sum_A rho_x(R_x-1)
        +(1-s) sum_A rho_x log(1+eps h_x)
        +t r log r -xi r log(1+delta)
        -r log(1+eps A_tau(L)).
Since score_A<=eta and -r log r<=rho(F), this gives, after restoring the full rho sums,
    (1-s) KL(rho||m)
      <= -xi eps E_m(R h) +log(1+eps A_tau(L))+xi delta
          + [(1-s)log(1+eps)+t] rho(F)
          +(1+eps)xi pi(F).
For r=0 the same inequality follows directly using KL<=log(1+eps) and rho(F)=pi(F)=1. The expected active linear term is zero. Since t<=1, eps<=1/2, xi<=1, the total expected deletion charge is <=8beta. Finally (1+z)log(1+z)-z>=z^2/[2(1+eps)] on |z|<=eps, giving E KL>=(eps^2/[2(1+eps)])V_L. This proves (125.1). No stationarity or rank inheritance of a reoptimized retained prior was postulated. QED.

Taking L0=log(1/a), delta=2 eps sqrt(a p L0) gives beta=a^2. In particular any EXACT near-packet annihilator A_tau(L)=0 satisfies
    V_L <= 12 xi/eps sqrt(a p log(1/a)) +48 a^2/eps^2.    (125.2)
Here 2(1+eps)/(1-s)<=6 and delta=2 eps sqrt(a p L0). In the hard regime a<=p^(-(1-o(1))/s), s,xi->0, and any fixed C with tau>=p^-C a^(Cs), select eps=min(1/2,tau). The latter bound is a^(1/2-o(1)), since p and eps^-1 are at most a^-o(1), and log factors are subpower. Thus no broad near-packet tangent direction with variance >=p^-A a^(Bs) for fixed A,B can have zero actual trace defect. The error estimates hold uniformly at this atom scale and do not assume an upper bound on log(1/a).

## 2. Arbitrary partition test and compulsory-packet equivalence

Take any disjoint actual cells C inside B (partition of B), c_C=m(C), a_C=max atom in C. On each cell let L=(I-E_C)/2, with E_C conditional expectation at the ORIGINAL normalized m on that one cell. This matrix has all the required properties and
    V_L=(1/4) sum_C [c_C - sum_{z in C} m_z^2/c_C]
         >= (1/4) M,   M=sum_C(c_C-a_C).
Its measured defect is exactly
    A_tau(L)= (1/2) max_{J near} sum_C
          sum_{z in C}| w_z 1_{z in J}
                        -(m_z/c_C) w(J intersect C) |.   (125.3)
Thus (125.1) also yields a quantitative global trace discrepancy for any real disjoint collection of code cells, not just for equivalence classes or equal grades. No count-of-cells factor appears.

Define x~_tau z iff every actual old w-homogeneous packet of weight >=1-tau either contains both or contains neither. This is a true equivalence relation, and every vertex lies in a genuine saturated old packet (old fixed-prior KKT). Within a class the saturated-law inclusion probabilities are identical, so m_z/w_z is constant on that class. Restrict its classes to the actual stock B. For each of these cells and each actual near-saturated packet, the vector in (125.3) is identically zero: the packet uses the whole restricted cell or none, and m is proportional to w there.

Consequently
    sum_{classes in B} (m(C)-max_{z in C}m_z)
       <= 48 xi/eps sqrt(a p log(1/a)) +192 a^2/eps^2.    (125.4)
All quantities are original. No lower bound on the smaller mass or comparability of atoms in a cell was used. This is a strong version of the bilateral compulsory-packet obstruction: even if tiny cells have enormous cardinalities, their aggregate residual mass outside their maximal representatives must be a^(1/2-o(1)) under the hard scales. It is not a statement that every two individual labels have distinguishable near packets; the tiny residual stock is explicitly allowed.

### Application to the specified two-bank required cut

For each literal required-sign pair xy of X by Y, use the compatible rank w and define the two TRUE single-label exclusion gaps
    k(x->y)=1-max{w(J): x in J, y not in J, J compatible},
    k(y->x) similarly.
If BOTH gaps exceed tau, then x~_tau y. The strict >tau rather than >=tau matters at the boundary. This requires actual exclusions on the full owner and is not inferred just from a marginal weak law.

Let Q be any actual weak pair sublaw, disjoint banks X,Y, marginals <=D m. Take B=X union Y or its support and a=max atom therein. The mass of Q on pairs with both gaps >tau is <=D times the left side of (125.4). Indeed such a pair lies inside one actual equivalence class; at least one endpoint is not that class's chosen maximal representative. Charge it to one such actual endpoint, and the two banks are disjoint, so the sum of the two unary bills on all nonrepresentatives is at most D M. This gives
    Q{bilaterally compulsory pairs}
       <= D[48 xi/eps sqrt(a p log(1/a))+192 a^2/eps^2].    (125.5)
For the grade-scale D<=p^A a^(-Bs) and tau>=p^-C a^(Cs) of R62.5 with fixed A,B,C, the bound is a^(1/2-o(1)). In particular a genuine broad weak matching cut with two-sided compatible occupancy >tau at every endpoint would contradict full original optimization IF its required-sign neighbors on the specified bank are unique at each endpoint (then excluding the unique donor is exactly the same old rank gap as excluding the bank). Otherwise (125.5) gives a genuine near-packet distinguishing alternative for almost every such record. In no case do we infer that the weak cut itself has bilateral gaps, or that a distinguishing packet furnishes a new legal native partner. One-way compulsory structures remain possible under this lemma. This uses full score, unlike a fixed-prior KKT fixture, and applies to the actual designated cofibers without moving a bank.

## 3. Bounded actual trace blocks: a more general rank-deficiency obstruction

The same test is not limited to all-or-none equivalence. Suppose disjoint actual cells C of size at most r0 (fixed integer) have m_max(C)/m_min(C)<=D0, D0>=1. Call a cell deficient if the span in R^C of all binary restriction vectors 1_{J intersect C}, over actual w-homogeneous packets with weight >=1-tau, is a PROPER subspace. This does not assume any special structure of H. In particular an actual packet grammar with missing independent trace directions can have deficiency without making any two labels equivalent. Let c_def be the total m-mass of deficient cells.

**Theorem 125.3.** With the same eps as above,
    c_def <= r0^2 D0^2 [12 xi/eps sqrt(a p log(1/a))
                                  +48 a^2/eps^2].         (125.6)
Thus in a fixed comparable-age grade (or whenever D0<=p^A a^(-Bs) for fixed exponents) a polynomially broad family of such rank-deficient packet blocks contradicts the full original score.

Proof. On each deficient cell take the m-inner-product orthogonal projection T_C onto the orthogonal complement of the span of the scaled real restriction vectors (w/m)1_{J intersect C}; positive diagonal scaling preserves rank deficiency. This kills the constant vector: the exact old saturated law average of those scaled restrictions is 1 on every label. It also kills every near-packet vector on that actual cell. On all other labels use the zero operator. In Euclidean coordinates by conjugating T_C with diag(sqrt(m)), T_C becomes a symmetric idempotent Q_C. Its L2(m) operator norm is at most one; each row's infinity-operator bound is
    sum_z |(T_C)_xz|
       <= sqrt(sum_z (Q_C)_xz^2) sqrt(c_C/m_x)
       <= sqrt(r0 D0).
Scale the entire block diagonal operator by 1/sqrt(r0 D0) to get L. It satisfies Theorem 125.1 with EXACT A_tau(L)=0. Its variance on cell C is
    (1/(r0 D0)) sum_{x,z in C} m_z (Q_C)_xz^2
       = (1/(r0 D0)) sum_z m_z (Q_C)_zz
       >= c_C/(r0^2 D0^2),
since Q_C has rank >=1 and each m_z>=c_C/(r0 D0). Sum over the disjoint deficient actual cells and use (125.2). This proves (125.6), no reliance on a formal graph quotient or on counting packet profiles. QED.

A missing individual Boolean pattern is NOT the same as deficient linear trace span. For instance two binary roles can lack 11 while traces 10,01 already linearly span both roles. Thus this result excludes broad linear locks but not every true forbidden higher-order record. Likewise a cell with extremely unequal atom ages falls outside the bounded D0 corollary (125.6); the equivalence case (125.4) itself has no such age-ratio assumption.

## 4. Audit, limits, and next implication

This new direct original-price tangent method differs from R106's paid packet exit: it supplies an explicit original feasible perturbation on EVERY packet, uses actual radius deletion to get original score payment, and rules out simultaneously all deficient trace blocks (rather than concluding merely that some physical distinguishing exit exists). Its first two-bank application excludes bilateral compulsory compatible matching arcs at grade scale. This is a concrete structural consequence inside the full optimizer. It does not bound the native density of all remaining legal arcs. In particular neither missing full rank profile nor a substantial two-sided occupancy is forced by a weak law, so (125.5) cannot be called a solution of G(C).

Finite deterministic JS checks on actual 5–7 vertex graphs: 160 graphs, 2,845 actual homogeneous packets, 256,416 feasibility inequalities of globally scaled perturbed prices, 12,640 exact centered masks, 160 exact variances, 155,456 actual packet-defect bounds, 974 row-proxy checks, 865 saturated inclusion/equivalence comparisons and 98 bilateral membership checks. Additional 160 genuine weighted multipartite fixtures, variable old label prices and actual saturated stable laws: 544 deficient cells, 25,195 weighted self-adjointness comparisons, 1,881 infinity-norm bounds, 800 L2 contractions, 160 variance lower bounds, 7,104 annihilation checks and 800 exact signed trace cancellations. Proof of the general projector assertion is analytic; fixtures test special projections, not full optimizer existence. No Lean/new independent worker.

First remaining implication: from a true weak required-sign law on a specified cofiber of the full fixed-H hard optimizer, force polynomial native product-arc-cap mass (R62 G(C) or R78 weaker gate) or a strict score violation. The new result eliminates the linear/compulsory version of a cold-cut packet lock at grade scale; surviving one-way locks or full-span higher-order narrow structures remain unexcluded. No transfer to another owner, no proof of Strict Overlap or Cyclic Consistency, and no general EH claim. Narrow-role width OPEN.
