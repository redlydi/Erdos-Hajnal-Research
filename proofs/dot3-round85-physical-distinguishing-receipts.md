# Round 85 — Physical entropy-tariff distinguishing receipts from exact optimizer contraction

**PARTIAL / Narrow-role width OPEN.** R84 bounded the expected external distinguishing entropy required by true representative contraction. This round converts the required score payment into an ACTUAL nonnegative physical flow of distinguishing triples, with a precise original-carrier source/receiver invoice and an entropy-tariff arc ceiling. It works even when discrepancy edges join different nonrepresentatives and optional deletions change individual cell priors. A broad cold master with nonnegligible row entropy therefore supplies a polynomial aggregate actual distinguishing receipt. A polynomial fraction of this receipt returning as sufficiently fine genuine replacements would pay every projection. That fine eligibility (or another strict original comparison) is NOT proved from fixed H, and an entropy tariff is not a native price.

HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 b7350ba9e4e825c51a42d028b0c80db751d3b870; Astra ecf48ad81dbc9edee5c2f08eca4e3cd4695d16. Inputs R64 true representative quotient, R65 shared shields, R82–83 weighted physical ensembles, R84 directed star assignments and variance. Work solely on Narrow-role width.

## 1. Arbitrary vertex deletion with cell closure and exact rank loss

Use one actual full original optimizer, original atoms m, positive sparse radius y=1/p, s,xi>0, t=s+xi, active prior pi, positive full score eta and nonpositive optimized comparisons on every proper actual support. Fix actual partition into cells C of mass c_C<=y, including singleton leftovers. Write
    g_C = c_C (D_C-s H(mu_C)) >=0, G=sum_C g_C,
where D_C is the optimum sum of negative logarithms of the two rank prices on ACTUAL C. As usual g_C=0 for singletons. Set T_x=s m_x+xi pi_x.

Select representatives R_C independently with original conditional prior m/c. As R64, let B denote the union of mandatory deleted cells with pushed positive open row exceeding y+d. For each realized representative choice, the remaining actual error graph on the residual original labels has true positive-to-negative and negative-to-positive error edges. No edge between two selected representatives is an error.

R65 permitted optional deletion only of singleton leftovers. Here any actual residual label may be optionally marked for deletion. If its selected representative is marked, delete its entire cell; otherwise delete only that marked label. For S the set of optional marks, denote this physical closure by bar S. The surviving representatives remain the SAME actual vertices, with pushed masses decreased by the actual removed atoms. Their pushed open rows cannot increase and their largest atoms remain <=y. Thus the remaining quotient has radius <=(y+d)/w, w=1-mu(B union bar S). If at least one original cell was nontrivial, every retained quotient is proper (some contraction or removal occurred). The empty residual case has zero retained gain and is harmless. Within each surviving cell use its actual new induced stock, without claiming its old prior or local gain unchanged.

We first pay the possible loss of local gain rigorously. For a cell C with deletion set L and remainder C', put l=mu(L), c'=mu(C'), c=c'+l. From actual feasible optimized rank weights on C',L, scale each sign's weights in each part by c'/c and l/c respectively. Their union has actual homogeneous rank <=1, irrespective of interpart edges. This certifies
    c D_C <= c' D_C' + l D_L + 2 F(c',l),
where F(a,b)=(a+b)h_bin(a/(a+b)). Subtract the true entropy chain rule; D_L<=2 H(mu_L) by feasible prices equal to mu_L. For 0<s<=1,
    g_C-g_C' <= (2-s)[l H(mu_L)+F(c',l)]
                <= sum_{x in L} b_x,
    b_x=(2-s)m_x(1+log(c_C/m_x)).                         (85.1)
The last step uses c' log(c/c')<=l and the exact sum m_x log(c/m_x) over deleted labels. Degenerate sets are treated by continuous zero conventions. This is an upper certificate, not a local rank preservation assertion.

On the residual graph define the following actual optional-mark prices:
    k_x = T_x+b_x                         if x is not its representative,
    k_x = sum_{z in C}T_z+g_C             if x=R_C.
In a singleton the second price is exactly T_x. If S marks both a representative and some other labels in its cell, the double upper charge is safe: the actual cell is deleted only once. By (85.1),
    deletion cost on bar S + loss of surviving-cell gains <= sum_{x in S} k_x.
Use the actual quotient proper comparison (64.1) after closure of S and restriction of actual error-independent-set laws. For every choice of S and any certified sum mathcal E_res of the two actual residual error entropy costs, we get
    sum_{x in S} k_x + mathcal E_res
      >= G_surv - T(B) - xi log(1+d/y),                   (85.2)
where G_surv=sum of g_C outside mandatory B and T(B)=sum_{x in B}T_x. Indeed the full comparison also has the positive w eta term; dropping it and using w<=1 only weakens the inequality. If w=0, the gain loss of all cells has already been paid. Each actual selected quotient is proper, no nominal graph itself used as a comparison.

## 2. A bounded error-edge packing dual with actual star resources

Order the cells as in R84. For an actual error between C<D and labels a in C,b in D, inspect
    G(a,b) -> G(R_C,b) -> G(R_C,R_D).
Exactly one bit changes. If first: assign direct star center x=a, actual tester z=b. If second: assign indirect star center x=b, actual tester z=R_C (the leaf label to be corrected is a). In both cases r=R_cell(x) is a real label different from x, z lies in another physical cell, and G(x,z)!=G(r,z). The sign of the actual error equals G(x,z). No nominal or virtual test vertex.

Associate to each true residual error edge one resource:
* direct: resource (x,z) of price F(m_x,m_z), a literal one-edge star;
* indirect: resource (x,D') for the earlier leaf cell D', of price F(m_x,c_D'). Its assigned actual error edges are a star from x to actual labels of D'; the true tester z=R_D' is fixed in this realization. All these assigned errors have the same sign because the differing bit G(x,z) is fixed. Their total actual leaf mass is <=c_D'.

There is no multiple use of a resource within the packing budget. Let M_E maximize sum_e f_e over the actual residual error edges, with f_e>=0, incident edge usage <=k_v for each true endpoint v, and total usage assigned to any resource <=its specified F price. Finite packing LP.

**Theorem 85.1 (entropy-tariff payment).**
    3 M_E >= [G_surv - T(B) - xi log(1+d/y)]_+.          (85.3)

Proof. The LP dual has nonnegative vertex prices alpha_v and resource prices gamma_j, of total cost sum k_v alpha_v+sum F_j gamma_j, with alpha_a+alpha_b+gamma_resource(e)>=1 for each true error edge. Select every vertex with alpha>=1/3 and every resource with gamma>=1/3. Their original total quoted prices sum <=3 M_E. Delete the selected vertex labels by the physical cell closure in section 1. Any residual error now has both endpoint alpha<1/3, hence is covered by a selected resource. For each selected resource use the genuine one-star independent-set law (with only its actual remaining edges/labels as necessary) as in R84; its unnormalized entropy cost <=the resource F price. Independently intersect these laws separately for the two error signs. This pays all actual residual discrepancies without duplicate-counting concerns, and gives a valid rank-price correction for the nominal factorization. Equation (85.2) with this actual deletion and repair policy yields (85.3). No entropy bound via virtual quotient edges. QED.

In particular this is a true physical edge packing, not just lower bound on separate star costs. Its edge ceilings are entropy tariffs. F(m_x,m_z) can be far larger than the native tariff m_x m_z/max(w_x,w_z), for example on equal tiny atoms of a matching. We never infer a native flow from it.

## 3. Push the packing to a real three-label distinguishing receipt

For each representative realization take any attained M_E-optimal f. Push each actual edge's mass to its assigned triple (r,x,z) of section 2. Sum collisions and average over the SAME representative law, with mandatory bad-cell deletion as before. Let b(r,x,z) denote the result and |b| its total mass E M_E. Every positive triple genuinely obeys x!=r in one original cell, z outside it, and the actual difference of the two signed adjacencies. Denote C=cell(x), D=cell(z). This is a true receipt on original labels even in the indirect case, where the actual tester is the independently sampled representative of D, not the original erroneous leaf.

**Exact tag and source bounds.**
    b(r,x,z) <= (m_r/c_C) F(m_x,m_z),                    (85.4)
    sum_z b(r,x,z) <= (m_r/c_C)(T_x+b_x).                (85.5)

For direct assignments, conditional on R_C=r the single error resource (x,z) has cap F(m_x,m_z). For indirect assignments, both R_C=r and R_D=z must occur. The shared whole-earlier-cell resource (x,D) has cap F(m_x,c_D); its expected contribution conditional on this tester includes factor m_z/c_D from independent representatives. Since F(m_x,.) is concave and F(m_x,0)=0,
    (m_z/c_D) F(m_x,c_D) <= F(m_x,m_z).
For a given center/tester cell order exactly one case may apply; no sum of two inconsistent estimates. Any subsequent actual trimming or choice of optimal flow can only reduce the respective uniform resource ceilings. This proves (85.4), including indirect whole-cell sharing. The total assigned source on each realization is <=original vertex capacity k_x with x not a representative, which gives (85.5).

For an exterior singleton tester z the receiver bound is EXACTLY
    sum_{r,x} b(r,x,z) <= T_z=s m_z+xi pi_z.              (85.6)
Indeed direct or indirect assignment to a singleton uses exactly the true error endpoint z, whose capacity is T_z. For any tester z in a nonsingleton cell D, put H_D=H(mu_D), T_D=sum_{v in D}T_v. A sufficient bound is
    sum_{r,x} b(r,x,z)
      <= T_z+b_z + (m_z/c_D)[2 T_D+g_D+(2-s)c_D(1+H_D)].
When z is not selected representative only direct contributions to z are possible and bounded by k_z. When it is representative, all mapped tester contributions originating in D (including direct) sum to at most the sum of k over the true endpoints in D. This is <=2 T_D+g_D+(2-s)c_D(1+H_D) from (85.1). Average using unchanged m_z/c_D. This expressly does not assign an indirect tester the mass of a leaf from a much finer grade.

The R84 conditional bad-row probability beta and true active debit imply E G_surv>=(1-beta)G, E T(B)<=t beta. Therefore
    3 |b| >= (1-beta)G - t beta - xi log(1+d/y).           (85.7)
In particular for cells of fixed maximum arity h, T=sum c_C H(mu_C), kappa=(log2/log h)/2, s<=kappa, choose d=kappa T y/(4xi) and beta as in R84. If (84.5) holds, |b|>=kappa T/6. Unlike R84's prior result this is a physical distinguishing law with explicit tag/source/tester bounds. It is not assumed to be a legal replacement into the original cut.

## 4. Global cold ensemble pays a real aggregate distinction receipt

Here is a connection to the exact fixed-bank master, with no age/entropy condition on EACH individual row. Let P be a genuine proper-capped law of polynomial mass a0 as in R82, proper ceilings B prod m^{1-ds}, B<=p^A. Use one fixed target full LP with caps at least
    B^h prod m^{1-(d+q0)s}
for fixed q0>0. They may also be enlarged by any fixed exponents needed below. Let M be its optimum. Mark each row r by ell_r=c_r^(q0 s), c_r=sum of its actual role atom masses. This mark <=1 and inverse bounded by the product of inverse terms on ANY nonempty projection, since c_r>=every atom. Apply R82–83 with THIS SAME target LP rounded cover, deleting its proper selected masks. In the hard regime eventual no clipping holds from the proper unary cap at a maximum atom in the record. For Z=p^k fixed-power, this produces an actual full-isolated array ensemble and sublaw Q<=P supported on the cover-avoiding records,
    Q(r)=ell_r Pr(r retained)/Z,
    |Q|>=a0 - N M(1+h^h Z^(h-1)).
In particular if M is superpolynomially cold at these fixed enlarged exponents, Q differs from P in negligible mass.

For each realized array partition its disjoint physical cells into true dyadic grades by CELL MASS c, a_j/2<c<=a_j, a_j=h M0*2^-j (M0 original maximum atom). For a nonempty grade form the actual partition of the original owner using just those row cells, all other labels singleton. Let T_j=sum_{r in that grade} c_r H(mu_{C_r}). There is an actual averaged receipt of section 3 on this partition with mass
    >=kappa/6 [T_j - L_h a_j p^2(1+log(1/a_j))]          (85.8)
for fixed L_h, interpreting a negative RHS as just 0. To check: if T_j exceeds the displayed threshold, max cell mass<=a_j, T_j>=a_j, T_j<=log h and t<=2. Choose L_h large enough in terms of h so (84.5) follows from log[4(t+2T_j)/(kappa T_j)]<=const_h+log(1/a_j). Then (85.7) applies; below threshold trivial nonnegativity suffices. No assumed lower row entropy, no comparability of atoms inside a row, and no fixed grade conditional mass.

Keep the actual source row label r of each distinguishing record (within its grade partition). Multiply receipts with source row r by ell_r/(Z c_r), and average over the true array ensemble. Sum all grade receipts; their source row tags are disjoint within any one array. Call this resulting true nonnegative receipt R(r,r_C,x,z); it need not have total mass <=1 because the invoice is measured relative to cell mass. Its source bounds are
    R(r,r_C,x,z) <= [Q(r)/c_r] [m_rC/c_r] F(m_x,m_z),
    sum_z R(r,r_C,x,z) <= [Q(r)/c_r] [m_rC/c_r](T_x+b_x). (85.9)
These follow from precisely the conditional bounds (85.4),(85.5) on each realized partition and the actual same-row observation probability. All atoms and active terms still ORIGINAL. The receiver bounds in (85.6) apply to the unscaled actual grade/array receipt, not silently to the entire reweighted mixture; no shared global receiver cap is claimed.

As q0 s<1 eventually, inside a grade
    a_j^(q0 s-1)<=ell_r/c_r<=2 a_j^(q0 s-1).
Use the lower factor in (85.8) and the upper factor to compare T_j to the desired marked entropy. Average and sum the elementary geometric series. We get
    |R| >= (kappa/12) sum_r Q(r) H(mu_{C_r})
            - O_h,q0(p^2/(Z s^2)).                      (85.10)
The elementary age sum is sum_j a_j^(q0 s)(1+log(1/a_j))=O_q0(1/s^2) uniformly in initial a_0<=1, as in R84. If s^-1<=p^C with fixed C, Z can be chosen a sufficiently large FIXED power to make the error negligible relative to any hypothesized polynomial row entropy income. In particular with (a) a cold full LP, and (b) polynomial sum P(r) H(mu_{C_r}), which transfers to Q since H<=log h, we obtain an inverse-polynomial true entropy-tariff distinguishing receipt on the original reached master. No assumption of the low-discrepancy condition (84.7); this is its quantitative opposite-side witness instead. If weighted entropy itself is superpolynomially small or s^-1 uncontrolled, (85.10) may have no positive content, as explicitly recorded.

## 5. Exact interface to the R81 repair gate: sufficiently fine eligible testers

The following is conditional, not the desired final extraction. Assume s^-1<=p^C. For a supported receipt choose only literal eligible replacements: z lies in an original internal unexposed role bank of the SAME source record r, is distinct from retained labels, and gives EVERY prescribed actual sign to retained coordinates and pins. Check each of these, not just the two signs of the distinguisher. One may assign one eligible slot per receipt deterministically; no multiplication of marginal probabilities. Also require on that actual receiver
    c_r^-1 <= p^U m_z^(-D s)                             (85.11)
for fixed U,D. This says the receiver is sufficiently fine to absorb the entropy division by the physical source cell; note it is far stronger than ordinary polynomial width if cell atoms are very small.

Now F(m_x,m_z)<=m_z[1+log(1+m_x/m_z)]<=const m_z(1+log(1/m_z)). Since log(1/m_z)<=s^-1 m_z^-s, (85.9) and (85.11) give after summing possible own representatives (whose original m/c sum is 1) and at most h source labels:
    R_replay(r,{j},z) <= const h p^(U+C) Q(r) m_z^(1-(D+1)s).
Thus this is a true R81 single-slot conditional replacement law with fixed enlarged atom powers, using Q<=P on the ACTUAL cover-avoiding source stock. If a polynomial fraction of the actual receipt funded by (85.10) satisfies BOTH literal eligibility and (85.11), its mass gives the R81 global receipt and forces the original target LP warm. In this application use ONE target LP with exponents enlarged enough both for the array alteration and for R81's selected-resource payment, not two incompatible dual covers. The R81 proof uses exactly the proper masks that were removed before constructing Q; changed projections have the displayed conditional cap, unchanged selected ones avoid the original mask. No extra inference of native or full-law caps for the unfiltered R.

This provides a precise sufficient bridge from true score-induced mismatch to actual legal replay, or strict comparison. It has not been shown that the fixed-H optimizer forces eligible testers inside the assigned banks, the required fine grade, a polynomial-entropy portion, or another sufficient alternative. In particular a distinguishing tester can be entirely exterior, or fail a remaining sign, or have a much coarser original atom. An entropy tariff alone does not solve those cases; do not identify it with the native denominator.

## 6. Status and audit

The exact new outputs are the cell-closure deletion price (85.1), bounded physical edge-packing lower bound (85.3), true distinguishing triple invoice (85.4)-(85.7), broad cold-master receipt (85.9)-(85.10), and the precise conditional eligible-fine return. They use the full original proper-support comparisons, not only raw rank floors. They do NOT exclude the arbitrary-H high-complexity obstruction unconditionally. First unproved implication: from fixed H and the exact optimizer force polynomial paid legal replay on this SAME record stock (e.g. eligible-fine subset of actual distinguishing receipts), or a strict original score gain instead; polynomial row entropy or control of very low entropy rows is also needed for this particular receipt route.

Finite mathematical audit separately exercises actual directed assignment, optional cell closure, fractional cover rounding, and source/tag/receiver upper caps with very unequal original atoms; no claim of independent agent review or Lean formalization, and no general EH solution.
