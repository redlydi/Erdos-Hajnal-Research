# R73 — Literal native-response dual, exterior Hall shadows and lossy profile payment

**PARTIAL.** All statements refer to real old weights on one graph. The R72 named lower-marker direct-positive receipt is not yet forced.

## 1. Exact native-response dual and its limitation

Recall R72.7's original price u, genuinely stable source incidence hull R_V and target response relaxation T_nat(T). For each true stable U set d_U=1-u(U) and
    phi_U(z)=[1-u(U∩N[z])/u_z]_+,
with closed true neighborhoods. Exact elimination is
    T_nat(T)={r>=0 supported on T: sum_z r_z phi_U(z)<=d_U for all true stable U}.   (73.8)
This independently agrees with Dot3 R102.1, now already in its branch, and is credited jointly.

For completeness, for fixed b and r the true bipartite flow cuts reduce to
    b(A)+r(D)-sum_{i in A,z in D,i∈N[z]} b_i r_z/max(u_i,u_z)<=1
for every A,D. Because the source hull is downward-closed, replace b by b|A; maximizing the affine test at a true stable incidence suffices (before maximizing D). Then maximize D by retaining positive summands. For source U, sum of min(1,u_i/u_z) has the same positive residual as sum u_i/u_z: if any ratio>=1 both residuals vanish. U empty bounds total mass by one. Saturated U has phi_U=0 everywhere by the genuine single-label replacement in U. This is equivalent finite elimination, not approximate matching.

For nonsaturated U put c_U(z)=phi_U(z)/d_U. The actual residual mixture dual is

    min_{r in T_nat(T)} D(rho||r)
       = max_{lambda probability over actual nonsaturated U}
              E_rho log(sum_U lambda_U c_U(z)).                 (73.9)

Proof on supp rho: zero other coordinates is allowed by downward closure, and a sufficiently small strictly positive r on supp rho satisfies all nonsaturated inequalities strictly. Minimize convex -sum rho log r, multipliers ell_U>=0 for constraints c_U·r<=1. At optimum r_z=rho_z/(sum ell_U c_U(z)); multiply stationarity by r_z and sum, then complementary slackness gives sum ell_U=1. The dual value is the right side. Conversely log-sum gives weak duality. There is also a direct feasibility interpretation which is not an LP artifact: u c_U is a globally feasible actual stable price vector. For any true stable I, take I' of labels z with phi_U(z)>0; U minus its actual neighbors together with I' is stable (closed equality is removed). Thus sum_{z in I'}[u_z-u(U∩N[z])]<=1-u(U), counting shared removed neighbors conservatively. Every convex mixture of these residual prices is also feasible.

The hull is a strict relaxation, even with both prices optimized at a prior, and all proper score comparisons valid. Simple independent fixture: L>=2 disjoint complete k-partite components, equal parts of size m0 (k>=2). Original probability uniform m=1/(L k m0), u=1/(L m0), v=1/k, p=L k/(k-1). Stable law chooses one uniform part per component, clique law one uniform component then one label per part, giving exact old fixed-prior packet identities; regularity gives stationary field R=1. Let K divide m0, 1<=K<=k, target T containing m0/K labels from each part. Its conditional probability r has per-component mass 1/L and r_i<=u. For any saturated old stable U, in each component first fulfill target mass in the selected part by true equality, then send all remaining demand from remaining source mass to other parts (all actual edges). Each edge cap is r_i because source vertex weight is u; thus no cap exceeded. A subsaturated source extends to a saturated one and loses at most its added weight on restricting; convex mixtures follow by the finite cuts. Therefore r is in T_nat, but true stable rank on T is 1/K; uniform averaging of actual stable target packets attains min KL=log K. This fixture is P4-free (disjoint union/join of independent sets). All true induced supports have sum of products a_i c_i<=1 for any feasible actual stable/clique trial a,c: in each component sum over parts is <=max_part sum a_i times sum_part max c_i; the latter <=1 by clique budget, and the sum of the former across components <=1 by stable budget. Hence original score <=-(1-s-xi)H(rho) for all supports with s+xi<=1, since y>=max atom and -log max atom<=H. Eta is strictly negative in the proposed growing regime. Full hard positive optimizer is NOT present. Dot3 R102 contains the stronger independent C6-free obstruction passing all clique and fixed-order local incidence tests, and exact recovery under all nearby feasible price trials. No claim T_nat=R_T or counterexample to EH.

## 2. Uniform residual tail and literal complementary Hall

For any feasible original stable multiplier f and clique multiplier g (one can be identically one), original proper/full comparison on T={fg>h} with h>1 gives log h<=t log(1/m(T))+xi by score stationarity and sparse radius after restriction. Hence m{fg>h}<=exp(xi/t)h^(-1/t). On any actual S of mass b>0,
    E_{m_S}(fg)^q <= (exp(xi)b^(-t))^q/(1-qt), 0<q<1/t.        (73.10)
Integrate the conditional tail min(1,exp(xi/t)h^(-1/t)/b); below the threshold exp(xi)b^-t use 1. In particular for old saturated I and U=I\B, d_U=u(I∩B). Use c_U when d_U>0, otherwise phi_U=0; (73.10) gives
    E_I E_{m_S} phi_U <= exp(xi) m(B) m(S)^(-t)/(1-t)
if t<1, with expectation over the true old packet law. This controls single residual prices and shadows, not the collective Hall deficiency of a correlated full packet.

Take real disjoint B,S; old GLOBAL saturated stable I independent of a genuine stable J⊂S with weighted incidence r_z<=L tau_z. Define
    H(I,J)=max_{D⊂J} [u(D)-u((I\B)∩N[D])]_+.
By actual weighted Hall, all J can be matched into I along literal closed-positive arcs (use old stable exchange). Among these full matches the least forced flow into I∩B is H(I,J): first maximize into I\B by capacitated Hall, then augment along the whole real network to full flow without decreasing total exterior flow. Augmenting paths can be taken simple and do not traverse reverse arcs out of the sink. Pairwise flow on I∩B,J is bounded by min(u_b,u_z); independent actual packets give average cap m_b r_z/max(u_b,u_z) and unaries m|B,r. For normalized sigma>=m|B and tau as above, this yields
    n(B,S) >= E H(I,J)/L                                      (73.11)
for L>=1 and old unit-native caps sigma_b tau_z/max(u_b,u_z). If m|B is only <=C sigma, use factor max(1,C)L. Equality cannot appear between disjoint B,S. Also H(I,J)>=sum_{z∈J}u_z phi_{I\B}(z) by choosing D of labels with positive residual and bounding their union neighbor capacity by the sum of individual ones. Thus true cold implies exterior-only approximate matchability, even for target subsets critical for Hall. It does NOT imply exterior availability is impossible.

A scalar version directly on R72's literal B_x*,S_x: let d_x=E_sigma min(1,sum_{S∩N(b)}m_z/u_z). For any genuine global old saturated J law with weighted incidence on S <=L m_z, let B_J=B\N(J∩S). The expected lost marker mass is <=L d_x (union bound capped at one). Write E=V\(B∪S). Then
    alpha_u(B_J ∪ (J∩E))=1-u(J∩S)
exactly: the old J∩(B∪E) is a lower witness, and each true stable subset of this union can be joined to J∩S. Every such stable set is closed-matchable into J\S by Hall. Biasing this old law by u(J∩S)/m(S) is valid when the law is the original exact KKT law and costs at most 1/m(S), but does not force any positive B--S contact.

## 3. Lossy exception-profile payment (new upon resumption)

Use an actual R72 dry side E of mass v, disjoint actual tiles E_j, leftover E_0. Let alpha be the fixed actual source probability, alpha<=D m. For each tile an exceptional marker set F_j was predeclared with alpha(F_j)=p_j. Suppose every a outside F_j has inverse-u row sum to E_j at most p d (as in R72's actual tiling). Let Ktiles be the actual tile count. Take ONE true stable target portfolio on E with original weighted incidence <=L m_z/v and old masses r_j on tiles; any remainder is dropped. It is independent of the source and does not change between tile profiles.

For an actual source draw a from alpha, define an erasure message C=(C_j): mark erased every j with a∈F_j, and independently erase a nonexceptional j with probability h_j in (0,1]. This is only auxiliary randomization of the message, not edge independence. Against the independent product reference Bernoulli(h_j) the average conditional KL is exactly sum p_j log(1/h_j), because only forced erasures pay. Thus
    I(A;C)<=sum p_j log(1/h_j).
For each message with positive mass, let A_C=supp(A|C) be its real marker cohort. Every a∈A_C is nonexceptional on all *nonerased* tiles. Pick a genuine maximum old stable K_C⊂A_C. The original unconditional rank floor supplies
    u(K_C)>=K D^-s alpha(A_C)^s,
where K=exp(-xi)p^-xi. For the common target portfolio restricted to nonerased tiles, each a∈K_C is hit by a positive conflicting vertex with probability <=err=min(1,L Ktiles p d/v). Delete true hit source labels. Resulting union is actual stable. Therefore
    1 >= sum_j r_j(1-p_j)(1-h_j)
        +(1-err)K D^-s exp[-s sum_j p_j log(1/h_j)].            (73.12)
Indeed average retained target mass exactly as shown; D(A|C||alpha)>=log(1/alpha(A_C)), so average alpha(A_C)^s>=exp(-s I(A;C)) by Jensen. No union of different target laws or separate entropy charge for each tile; all receiver rank terms use ONE target portfolio and the erased mass is paid once. All probabilities of actual source-target pair conflicts are accounted with the original inverse-u invoice. The fixed rank floor is used only on the physical source support.

In particular if h_j=h, write r_good=sum r_j(1-p_j), b=(1-err)K D^-s, a=s sum p_j; (73.12) says r_good(1-h)+b h^a<=1 for every h∈(0,1]. For 0<a<1 and ab<=r_good with r_good>0, optimize at h=(ab/r_good)^{1/(1-a)} and obtain
    r_good+(1-a)b(ab/r_good)^{a/(1-a)}<=1.
Endpoint cases use the original inequality. This strictly improves using the full profile entropy sum h_2(p_j) when many rare bad marker bits can be erased at measured low receiver cost. It is not a statement that b tends to one, and does not force the original contradiction in low-income regimes.

Taking C to be the exact exception profile instead is also valid: then entropy H(C)<=sum h_2(p_j), retained target r_good, no probabilistic erasure. Both variants remove the separate tiling-partition entropy penalty by always using one whole-stock target packet. Neither permits changing the named marker bank.

## First gap

On the exact original median history, full original positive optimality has not been shown to yield polynomial T_x (or a polynomial mean of T_x) plus the funded common q, nor a strict original gain if this fails. R73's new residual/dual and lossy-code bounds pay actual constraints but allow exterior-only responses or low named-bank income. No general EH claim.

### Sharp one-bit marginal rate-distortion

One can sharpen the information cost in (73.12) at a prescribed unconditional erased fraction q_j∈[p_j,1]. For nonexceptional labels use erasure probability (q_j-p_j)/(1-p_j) (deterministic conventions if p_j=1). Entropy subadditivity of C and exact independence of its bits conditional on a give
    I(A;C)<=sum_j [h_2(p_j)-q_j h_2(p_j/q_j)],
with zero conventions; the receiver term becomes sum_j (1-q_j)r_j. This formula is sharp if only the one-bit marginals are known: for independent exception bits F_j of means p_j, every superset code C has conditional entropy H(F|C)<=sum_j q_j h_2(p_j/q_j), since C_j=0 forces F_j=0 and conditioning on the whole C can only reduce entropy. Independent conditional erasures attain equality. This sharpness is for an abstract finite source profile, not a hard optimizer counterexample. As p_j→0 with q_j fixed positive, the cost is p_j log(1/q_j)+O_{q_j}(p_j²), eliminating the divergent rare-bit log factor.
