# Round 72 — A real opposite-sign native exit from the fair-mask ledger

**PARTIAL / Narrow-role width OPEN.** R70 forced cumulative exterior disagreement but did not show that the disagreement was in actual required signs; R71 demonstrated matching all old-price replay laws alone is insufficient. Here we replace abstract symmetric-difference debt by genuine opposite-sign native mincuts on particular actual posterior interfaces. Linear incidence clipping avoids a new square-root loss on the entire exterior at each stage. The resulting aggregate native lower bound is proportional to the whole star mass q, with the original exact incremental ranks charged once. Moreover on a positive fraction of the mass-weighted histories one obtains a literal ORIGINAL-price native receipt on a specified star-group/exterior cut with controlled density, not only a local-price receipt. This is a new necessary structural alternative for a cold R62 cut; it is NOT a native receipt on the original input two banks, and therefore does not close G(C).

HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 948b52ffcd3266959360b196445afcf404eacaff; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R68 actual bulk stars, R69 conditional price ledger, R70 fair masks including variable total mass, R71 fixed-H obstruction demonstrating that more than packet replay is needed. R66 divergence identity used below. No use of arbitrary-H matching certificate or other open EH gaps.

## 1. Physical opposite-sign interfaces at the two children

Use the actual fair-mask tree of R70, all notation there. For a history h exposing star C_i=G_i0 union G_i1, the groups are fully compatible for one homogeneous sign e (clique if original star E positive, stable if E negative). Let W_h be the original-price-optimized parent weight for sign e on S_h, and z_j,w_j,rho_j=z_j/w_j be its two children's measured final-trim posterior measures. If w_j=0, omit terms requiring this normalized prior. Otherwise a genuine saturated child packet law K_j uses child weights W_j, and its incidence vector a_j measured at the PARENT price W_h satisfies
    w_j a_j(x)=z_j(x) W_h(x)/W_j(x),
    D_j:=D(rho_j||a_j)=ell_hj^e/w_j.
Here ell_hj is the true incremental gain charged in (70.6). In particular |a_j|<=1, since every child packet is a real parent packet.

For each direction j -> k (k=1-j), define the actual source and receiver
    A_j=G_ij intersect S_hj,
    B_k=(S_hk \ C_i).
On A_j times B_k take ALL actual signs INCOMPATIBLE with homogeneous sign e; this is the opposite sign to the original center-leaf required E. No abstract mask. Define m_h^{jk} to be native maxflow on this real cut with unary caps the *subprobability measures* rho_j restricted to A_j, rho_k restricted to B_k, and actual arc capacity
    rho_j(x) rho_k(y) / max(W_h(x),W_h(y)).
If a child has empty support define its interface terms zero. These are local-parent-price capacities, not yet old-price transfers. Both groups and exterior labels are distinct actual vertices. Native LP with subprobability unaries is well-defined and has real mincut in exactly the same way as for probabilities.

## 2. Linear clipping and local true-sign price gain

For any positive probability rho and subprobability incidence a with D=D(rho||a), recall
    D=1-|a|+sum_x rho_x phi(a_x/rho_x),
    phi(t)=t-1-log t.
In particular
    sum_x (a_x-4rho_x)_+ <=2D.                             (72.1)
For t>=4, phi(4)>0 and phi'(t)=1-1/t>=1/2, so t-4<=2phi(t); on t<4 the positive part is zero. This linear bound is important: clipping exterior incidences at a constant multiple of their actual measured prior now consumes O(D), not O(sqrt D), so it can be paid across arbitrarily many exposures by the original telescope.

Sample independent actual child packets K_j,K_k (no common exterior hypothesis). Consider the union of ALL of K_k and the marked group trace K_j intersect G_ij. These are disjoint trace additions because the children choose opposite groups. All added marks internally homogeneous, and every added mark is compatible with every marked label of K_k by the star hypothesis. Thus the ONLY possible new incompatible pairs are between A_j and B_k. If one deletes labels of total parent-price weight cost C to repair all true incompatible pairs, the final set is a real homogeneous set on S_h. Feasibility at W_h gives, pointwise,
    C >= W_h(K_j intersect G_ij) - (1-W_h(K_k)).

Upper certificate of expected repair: clip ONLY marked source and exterior receiver incidences to 4rho_j and 4rho_k by random deletion within the two already sampled packets. Expected removed parent weight is the actual sum of the excesses, <=2(D_j+D_k) by (72.1). This thinning can be sampled separately in the two packets, preserving their independence. Take an actual minimizing native cut, delete its charged rows and columns, and for each remaining true wrong pair delete the cheaper actual endpoint. Count a removed physical label only once, which is bounded by the stated upper invoice. The expected unary cost is <=4 times the cut's unary bill. For remaining arcs the expected sum of smaller endpoint weights is <=
    16 sum_{xy remaining} rho_j(x)rho_k(y)/max(W_h(x),W_h(y)).
Indeed the clipped inclusion probabilities at the two endpoints are <=4rho/W_h and sampled independently. This is actual native mincut payment on the physical interfaces; no independence of graph bits or conditional role laws is assumed. The total is <=2(D_j+D_k)+16 m_h^{jk}.

The lower certificate and R66 (66.2) with r_j=rho_j(G_ij) give
    16 m_h^{jk} >= r_j-2D_j-2sqrt(D_j r_j)-D_k
                      -2(D_j+D_k).
Add both directions:
    16(m_h^{01}+m_h^{10})
       >= r_0+r_1-7(D_0+D_1)
                    -2sqrt(D_0 r_0)-2sqrt(D_1 r_1).        (72.2)
The price charge is entirely determined by ACTUAL child/parent incremental optimization; exterior discord from R70 has been replaced by ACTUAL incompatible sign pairs. A negative RHS is simply vacuous.

## 3. Global grade-uniform exit, with the original incremental ledger

Use kappa_h=min(w_0,w_1)/2 from R70. Zero-child terms set to zero as there. Let B=Bfair, R=E|w_leaf-1|, L the expected lost pushed marked mass. In R70 the actual local marked target M_j=z_j(G_ij) and S=sum Pr(h) kappa_h sum_j M_j/w_j satisfy q-L-4qR<=S<=q. Multiply (72.2) by kappa_h, sum over histories. Because kappa_h/w_j<=1/2, the sum of charged incremental cost terms is <=B by (70.6), and Cauchy bounds the square-root terms by 2 sqrt(B S). We obtain
    16 sum_h Pr(h) kappa_h (m_h^{01}+m_h^{10})
        >= q-L-4qR-7B-2sqrt(Bq)
        >= q[1-5beta-4sqrt(Amax q)]-7B-2sqrt(Bq).          (72.3)
This is a nontrivial grade-uniform forcing of native capacity, not just discord between arbitrary packet cores. In the exact original cold regime of R68/R70, t,xi<=1, s->0 and T=pD->infty, it is at least (1-o(1))q, with q>=1/(8D). Every local cut is physically determined by one of the actually selected star groups and the measured opposite child exterior. The old ledger charges incremental gain once across all stages. The capacities are at local parent prices, and one must NOT claim that they use the original old prices until transferred.

We have not implied a positive total native flow on the original X,Y cut: the exit sign is opposite to the cold star relation, and the receiver is a measured actual exterior, potentially outside both input banks. The result is a structural consequence to exploit with the true fixed-H/full hard comparisons, not a substitution of a more convenient cut for the required one.

## 4. Extracting a genuine old-price exit at its own density scale

The preceding local-price statement can be converted to an actual original-price receipt on some of the specified exit cuts. We explicitly pay the transfer.

Give each internal history h mass Pr(h)c_i/q, which is a probability law (every actual cell exposed once). Put
    J_h=kappa_h(m_h^{01}+m_h^{10})/c_i.
Both native flows are <=their source unary mass r_j. Thus J_h<=1 because kappa_h r_j<=M_hj/2 and M_h0+M_h1<=2c_i.

Write V_h=V_h^u+V_h^v for the full old-price objective at the posterior (R69). The conditional telescoping identity gives V_h<=E[V_leaf|h]. Since c_i is chosen measurably at h and all cells revealed exactly once,
    E_mass V_h<= E V_leaf <=B.
Similarly mass-weighted probability that min(w_h0,w_h1)<1/2 is <=4R by conditional Jensen on |w_j-1| and the sum of c_i=q, as in R70. Thus histories not satisfying BOTH w_j>=1/2 and V_h<=1 have mass <=4R+B.

For sufficiently large p and sufficiently small s in the hard cold regime, (72.3) yields E_mass J_h>=1/32 and 4R+B<=1/128. As 0<=J_h<=1, the mass of GOOD histories with J_h>=1/128 is at least 1/64. Select any such h. Both w_j<=2, so kappa_h<=1, and one direction has m_h^{jk}>=c_i/256. Denote the actual source and receiver priors for that local cut by A=rho_j|A_j and C=rho_k|B_k.

**Actual old-price conversion.** The parent posterior normalized prior rho_h=z_h/w_h, with w_h>=1/2 and <=2, dominates each child rho_j/8 because z_h=(z_0+z_1)/2. Each z_j<=2m pointwise: the untrimmed fair mask assigns at most 2m at any physical label, and the actual final trim only decreases it. Thus each child normalized prior rho_j<=4m.

For the compatible sign e, the exact old-to-parent optimization gain is V_h^e<=V_h<=1. First-order optimality of the parent optimizer on its positive-prior support gives
    sum_x rho_h(x) W_old(x)/W_h(x) <=1
(the original restricted price is a feasible competitor). With t_x=W_old(x)/W_h(x),
    sum_x rho_h(x) phi(t_x) <= V_h^e/w_h <=2.
Hence for Zbad={x: W_old(x)>L0 W_h(x)}, L0>=8, rho_h(Zbad)<=8/L0, since phi(t)>=t/4 for t>=8. Both cut unary measures of Zbad together are <=128/L0. Delete these ACTUAL labels from the exit cut. Choose L0=2^18/c_i, valid since c_i<=1. This discards at most c_i/2048 of the local parent native flow. At least c_i/512 of it survives on the actual trimmed cut.

On these surviving labels W_old<=L0 W_h; hence old native arc tariffs at the SAME unnormalized unary measures A,C are at least 1/L0 times parent tariffs. Scaling the surviving real flow by 1/L0 respects both old arc and unary caps. It has mass at least
    c_i^2 / 2^27.                                        (72.4)
Both surviving unary measures have total mass >=c_i/512 (they dominate the surviving parent flow), so normalizing them separately to probabilities only enlarges the caps and each normalized prior obeys <=(2048/c_i)m. Thus there is an actual ORIGINAL-price opposite-sign native receipt with density bound D'=2048/c_i, polynomial mass in D', on this specified selected group / opposite-history exterior cut. This holds on at least 1/64 mass of histories selected by c_i/q, in the precise sense above. The transfer is paid explicitly using the original-price objective and physical bad labels; no unbounded grade shift or hidden local normalization. The result does not say that D' is polynomial in the ORIGINAL input D: c_i can be extremely tiny. Also it does not place the receipt on a different earlier required bank. These limitations are essential to avoid a false solution of the original density-uniform G(C).

## 5. Remaining exact implication

The R71 countermodel has actual opposite-sign exterior connectivity and therefore is consistent with the new exit debt; it fails hard scores as previously audited. The next unproved step is to exploit fixed H and the full old comparisons to prevent a completely cold input required-sign cut whose bulk star histories force the physical opposite-sign exits (72.3),(72.4), or derive another strict same-owner score gain. In particular a chain of increasingly narrow exits with changed sign is not a native flow on the original designated cofibers. The exact gate G(C) and narrow-role width remain OPEN. No conclusion about general EH or other gaps asserted.

Finite audit: experiments/check-dot3-round72.js checks 300 actual cluster-graph fair-mask trees with exact analytic optimizing prices, 4,200 tree edges, 8,400 local drift comparisons, 31,927 exterior coupling tests, 1,031,320 actual native mincut enumerations, 4,200 old-vs-parent tariff transfer checks and 4,200 directed linear-clipping inequalities. It checks the aggregate inequality analytically coded from the measured data, not any hard-optimizer fixture. No independent proof agent or Lean in this scheduled round.
