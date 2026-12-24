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

## 4. A whole-partition mixed-cut entropy bill

Let V be partitioned into k>=2 actual nonempty cells V_i, c_i=m(V_i), entropy H_c. Choose any nominal sign template J on the k labels (not assumed itself an induced graph). Let n_ij be the true unit-native WRONG-sign minflow between actual conditional priors mu_i,mu_j, using old consumed u for positive errors on nominal nonedges and v for negative errors on nominal edges. No nominal graph is used as an optimizer. Define
    D_u=1+L² sum_{ij nominal nonedges} n_ij,
    D_v=1+L² sum_{ij nominal edges} n_ij,   L>=1.
For each sign let G_i^w be the exact original fixed-prior local rank gain (other sign not included). Draw actual optimal local packet, clip at L relative to old price. Old weighted income r_i^w>=exp(-G_i^w-1/(e_math L)), incidences <=L mu_i: this follows from E_mu(w/w*)<=1 and E log_+[(w/w*)/L]<=1/(e_math L) and Jensen. On any actual template-homogeneous index set combine its independent real bank packets, remove actual native mincut vertices and the cheaper endpoint on residual wrong edges; old expected error <=L² sum n_ij, since source unaries <=L mu_i and pair conflict cost <=L² mu_i mu_j/max(w_a,w_b). Every remaining union is genuinely homogeneous in V. Thus r^u/D_u and r^v/D_v are feasible template stable and clique prices.

If J is perfect, feasible prices on it have sum products<=1 (the clique feasibility polytope is the stable incidence hull, or use exact perfect-graph weighted duality). Gibbs then gives
    sum_i c_i(G_i^u+G_i^v) >= H_c-log(D_u D_v)-2/(e_math L).
True original proper partition comparison (R35) gives sum_i c_i(G_i^u+G_i^v)+eta<=t H_c, by cancellation of the actual active field over this partition. Thus
    (1-t) H_c+eta <= log(D_u D_v)+2/(e_math L).             (73.13)
Every graph on <=4 cells is perfect; alternatively the required product inequality for those finitely many graphs can be verified by their actual homogeneous set polytopes. Choose each nominal bit to minimize its wrong native bill, so the sum of errors is sum min(n^+,n^-). For k=2,3,4 let h=(1-t)H_c, 0<h<=log 4, L=2/h>=1. Since log D_u D_v<=L² sum errors,
    sum_{i<j} min(n_ij^+,n_ij^-) >= (1-1/e_math)h³/4.       (73.14)
This is a global genuinely mixed cut necessity even when local flat old rank incomes are small. For a cold B--S and E the rest of the owner, it forces at least one of the two literal exterior cuts to support both signs if the entropy is polynomial and B--S wrong-native tiny; it does not choose a useful shared exterior vertex. In the particularly narrow B,S case this conclusion may already follow by simple old packet exchange into the huge exterior, so do not equate it with new locality.

The exact R71 lower marker prior on B may not be comparable below to ordinary mu_B; before applying (73.14) use the measured scalar cold row trim B0={b:sum_{z∈S∩N(b)}m_z/u_z<=d}. If it retains constant alpha mass and alpha<=D m then m(B0)>=c/D. For ordinary mu_B0,mu_S the actual positive area is <=d/m(S) (sum all true pair caps using max(u_b,u_z)>=u_z). This justifies using the true partition in (73.14), not an implicit reverse density transfer.

### Arbitrarily many sparse broad cells and general template cost
For k>=2 arbitrary, every pair of template product prices x_i,x_j satisfies x_i+x_j<=1. For q_k=log_2 k>=1, max d=max x_i<=1/2 implies sum x_i^q_k<=1; else sum <=d^q_k+(k-1)(1-d)^q_k<=1 by convexity on [1/2,1]. Gibbs gives the variant of (73.13) with (1/q_k-t)H_c+eta in place of (1-t)H_c (same clipping and normalization errors). No assumption that the template avoids H.

There is a stronger sparse-sign version without any t log k restriction. For any partition into k<=p/4 actual cells with 1-max c_i>=p^-A, pool all microcells of width <2/p into one actual Y (omit if empty), width <=2k/p<=1/2. Every other broad cell i has actual opposite-sign unit-native capacity with any other cell >=1/2: choose the actual nonedge-restricted independent product prior as a subflow (v<=1), and use the real original sparse row m(N(z))<=1/p. Write M_mix=max_{i<j}min(n_ij^+,n_ij^-). If M_mix<1/2, all positive capacities on pairs touching a broad cell <=M_mix. The positive capacity between a broad cell and pooled Y is at most sum of the old genuine capacities to the pooled cells; restrict a pooled feasible flow to each constituent cell and observe its target prior there is at most the normalized conditional cell prior, so it remains feasible in that pair. Thus the merged REAL partition with edgeless perfect template has total wrong bill Q<=binom(k,2)M_mix. Its entropy H'≥-log max(max c_i,2k/p)≥min(p^-A,log 2). There are at least two merged cells because all cells cannot be micro (k<=p/4) and original partition nontrivial. Let h=(1-t)H', L=max(1,2/h). Applying (73.13) gives
    Q >= (1-1/e_math) h/L².
In particular for t→0 some original broad-touching pair has both signs at capacity >=c p^-3A/k² (or the trivial >=1/2 case), with an absolute c>0. This rules out a globally all-cold atlas of polynomially many original cells under the stated k<=p/4 and nontrivial width split. It does not follow that the pair is the named lower marker and S_x, or that a mixed exterior cut has a common useful endpoint.

### Localized mixed cut test
Let the cells cover actual U of width w>0, with remainder V\U unsplit and H_I=H(c_i/w). Use the same packet gluing on the covered cells only, and the original proper partition inequality for all covered cells plus remainder. The latter has entropy h_2(w)+w H_I and nonnegative remainder gain, so for a template with product exponent q (q=1 perfect, q=1/log_2 k general),
    (q-t)H_I-(t/w)h_2(w)+eta/w
                  <=2/(e_math L)+log(D_uD_v).
Thus two macroscopic dry sides E_A,E_B themselves force a mixed actual native interface when (1-t)h_2(m(E_A)/w)-(t/w)h_2(w)>0, w=m(E_A)+m(E_B), with a lower bound c min(h_*,h_*³) by optimizing L>=1. No need to attribute a mixed outlet to the large outside stock. If E0 dominates or one dry side is tiny this gate can fail. Even when it holds, the actual x--z cross interface does NOT supply b--z edges of the lower marker, or match the independent marker-conditioned z-marginals; it is not the missing scalar.

### Physical profile-code barrier and sharp all-subset floor-only limitation
Take k=d² and markers indexed by all d-subsets P of k labels, with anchors X_j and donors Z_j. All groups independent, true edges X_j--Z_j and A_P--Z_j iff j∈P, no other original-original edges. Actual two-hop exception profile on anchor X_j is exactly P if inverse-u threshold is below the positive full Z_j width. Uniform marker prior on d-subsets. For ANY superset code C containing P, H(P|C)<=E log binom(|C|,d). If E|C|<=q k this gives I(P;C)>=log binom(k,d)-log binom(qk,d)>=d log(1/q) (concavity and linear interpolation of log binomial, or using product bound at integer qk). Equality for the first difference at integral qk is achieved by uniform supersets. Since k=d² and p~d in the regular fixture below, this is much larger than O(log p) at a constant erasure fraction. All deterministic truly clean source rectangles obey alpha(L)<=binom(|C|,d)/binom(k,d)<=(|C|/k)^d; thus if s d>=1 and old floor coefficient b<=r, the floor-only proposed union certificate b alpha(L)^s+r(1-|C|/k)<=r<=1 for every such rectangle or mixture. No cunning rare-profile or nonlinear coding avoids this purely marginal floor obstruction.

The profile can be realized with fixed forbidden C5, exact old stationary KKT and ultrafine atoms (not hard positive score). Pick n0 a suitable multiple of d binom(k,d) and k. Left original A of n0/d uniformly distributed labels over P, X of n0 uniformly over j. Right original Z of n0 uniformly over j plus n0/d isolates, equal shore size n=n0(1+1/d). Every marker already has degree Delta=n0/d; each Z vertex degree 2n0/d²<=Delta, each X degree n0/d². Embed induced into actual Delta-regular bipartite graph on 4n labels: add n dummies per shore and distribute each old vertex's missing stubs cyclically to consecutive distinct opposite dummies. Total missing loads equal; start both cyclic shifts at zero to obtain identical balanced integer load sequences on dummy shores. Fill dummy-dummy degrees by circulant shifts 1..min residual, and by free diagonal edges on labels requiring one extra. This uses actual simple bipartite edges since residual<=Delta<n. No new marker neighbors (markers had no missing stubs). Original X marker two-hop profile is unchanged even if D includes every nonmarker, because all dummy-marker edges absent. Uniform m, u=2m, v=1/2 exact regular bipartite KKT; active rows uniform, stationary R=1. p=4(d+1), n0 can be arbitrarily huge. Positive hard eta fails, singleton floor fails, all proper tests nonpositive by elementary perfect-graph budget. This is a reduced obstruction to deriving cheap profile compression from fixed H, sparse rows and old KKT/stationarity alone. It does not refute full optimizer or EH.

If one has k polynomial tiles, there is nonetheless a precise source-profile alternative: for fixed h, either some h actual tiles realize every exception word at alpha-mass≥epsilon, or remove at most binom(k,h)epsilon mass by choosing one deficient word cylinder per h tuple. The remaining real profile family has VC dimension<h, hence at most sum_{j<h}binom(k,j) distinct profiles by Sauer's lemma. Taking epsilon=k^{-h-2}/2, the entire profile entropy is O(h log k) including removed labels (binary mixing entropy and their entropy at most k log 2). The alternative cube is only thresholded TWO-HOP tile bits; not an adjacency trace cube on one witness per tile. Converting that actual weighted exceptional cube into true forbidden signs or a sufficient original-price dividend remains open.
