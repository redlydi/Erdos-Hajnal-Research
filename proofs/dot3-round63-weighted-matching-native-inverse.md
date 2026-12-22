# Round 63 — Weighted induced-matching inverse to the same-cut native gate

**PARTIAL / OPEN.** A marked induced-matching inverse gives a direct quantitative route from a verified weighted matching-book obstruction to the full narrow-role grade transfer, without even the original radius fingerprint. The either-shore cardinal certificate of R62 implies the new weighted certificate, but the latter can in principle be proved by an entirely different original-price argument. A conditional same-fixed-H matching overlay shows why constant-factor inherited rank/radius floors alone do not exclude the cold gate for targets with no matching cut. It explicitly fails the full proper-support comparisons.

Synchronized inputs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 bdf89b54c71d4ecea27c83a60e737cc999584e50; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Astra R40 §5.2 imports the R62 atom-or-row fingerprint and obtains a stronger three-shore literal matched-path obstruction on its moderate planted regime. It does not prove a general fixed-H shore certificate. Here we use only narrow-role two-cofiber input. Compare Astra R39.6's weighted alteration on two independently chosen cliques, and Dot2 R41's grade and guarded matching-book obstruction.

## 1. One genuine weak law, arbitrary original marks

Fix disjoint physical banks X,Y, nonnegative unary ceilings sigma,tau of total <=1, actual whole required-sign relation E, old positive prices w_x,w_y. Native m is the maxflow with those unaries and entry cap sigma_x tau_y/max(w_x,w_y). Let q be ANY genuine weak law on E of mass g>0 with those unary ceilings; exact unaries are not needed. Take a positive mark l_e for each true edge e=(x,y) in this relation, with
    l_(x,y) >= max(w_x,w_y)/Lambda,   Lambda>0.              (63.1)
Marks only measure extracted matching weight; they do not replace the old native tariff. Define M_l to be the maximum sum of marks on a literal induced matching across X,Y: all matched pairs have sign E, all foreign cross pairs have the opposite sign, all endpoints distinct. Within either shore no internal sign is required.

**Theorem 63.1.** On the very banks of q,
    m >= min(g/2, g^2/(32 Lambda M_l)).                      (63.2)
For a full true sign relation this is an induced matching of that sign. For an extra arbitrary allowed-pair mask the proof only yields a matching of the mask; missing actual sign arcs cannot be declared opposite.

Proof. If m>=g/2 done. Otherwise take an actual minimizing native cut with unary bill u and residual entry bill C, u+C=m. Restrict q to the surviving banks; call its mass g'>=g-u>=g/2 and keep the original (not renormalized) ceilings. C>0 because a nonzero surviving real q uses an arc with positive unary caps. For any real N>0 independently select each surviving pair e with probability min(1,N q_e/l_e). The expected selected mark is at least
    N g' - N^2 sum_e q_e^2/l_e >= N g' - N^2 Lambda C.       (63.3)
Use min(l,Nq)>=Nq-(Nq)^2/l, q_e<=both corresponding unaries, and (63.1).

Conflict means two distinct selected pairs repeat an endpoint or have a foreign required-sign contact. Repeated endpoints also have such a foreign contact. For each unordered conflict delete the smaller-mark pair, breaking ties in a fixed order; take the union of deletions. The remaining records are a true distinct induced matching. The expected lost mark is at most
    N^2 sum_{unordered conflicts e,f} q_e q_f/max(l_e,l_f)
        <= N^2 Lambda sum_{x,y:xy in E residual}
                      (sum_{e:x_e=x}q_e)(sum_{f:y_f=y}q_f)/max(w_x,w_y)
        <= N^2 Lambda C.                                   (63.4)
Charge each unordered conflict to one ordered foreign E contact; (63.1) gives the correct denominator on that contact even with very unequal endpoint or pair prices. The chosen probabilities are <= their linear unclipped values, so the bound is valid also at selected probability one. Summing the two endpoint loads uses genuine weak unaries once, not independence of coordinates. The only independence is between the random choices of distinct whole records in the alteration.

Expected surviving mark is therefore >=N g'-2N^2 Lambda C. Set N=g'/(4 Lambda C), a real sampling intensity. This gives
    M_l >= g'^2/(8 Lambda C) >= g^2/(32 Lambda m),
which proves (63.2). No counting of integer or repeated vertices as disconnected copies. QED.

The same proof with any positive per-record mark works by using the exact two quadratic bills in (63.3)–(63.4) rather than the common Lambda bound. In particular with l_e=max(w_x,w_y), cold native implies a large old-price marked matching, linear in 1/m, as opposed to a cardinal iid sample of order 1/sqrt(m). This does not imply a matching of large ORIGINAL mu-mass: marks w and m can differ by arbitrarily large factors. That distinction is essential for widths.

## 2. A weighted matching certificate more directly aligned with the old objective

Use the original owner with stable/clique weights u,v, each homogeneous budget one and u_i v_i>=K m_i^s, K=e^-xi p^-xi. For q0>0 define, on actual pairs, the mark
    l_(x,y)=min((u_x v_x)^q0,(u_y v_y)^q0).
A weighted matching certificate on the reached cofibers is the assertion
    M_l <= B_H,                                            (63.5)
for fixed positive constants q0,B_H depending only on the target and fixed role interface. Marks are original actual products; no weight moved to a different owner. Any actual induced matching of that interface must obey the estimate. This is an OPEN candidate in general, not a consequence of merely excluding H.

The verified either-shore cardinal certificate of R62 implies (63.5). Indeed suppose every such matching of N pairs has a homogeneous set of size >=c N^delta on one of its shores (the shore may depend on the matching). For any threshold t in (0,1] keep its pairs with mark >=t; these are a literal matched subarray. On both shores each retained old u and v is >=t^(1/q0), since both <=1 and their product is >=t^(1/q0). A homogeneous set of N_t retained pairs' labels on a shore therefore costs >=c N_t^delta t^(1/q0) in its corresponding old price, which is at most one. For every q0 delta>1 we have
    N_t <= c^(-1/delta) t^(-1/(q0 delta)),
    sum_e l_e = integral_0^1 N_t dt
              <= c^(-1/delta)/(1-1/(q0 delta)).             (63.6)
This includes a certificate whose designated shore changes for each subset; no one-shore log-grade condition. Alternatively any verified relative EH weighted omission moment can give (63.5), without first proving a cardinal bound on these arrays. The weighted statement is the one needed in the next step.

## 3. Constant grade mass and full projection replay from (63.5)

Keep the exact P, h, chosen finest role X, partner Y, actual separator trims and ALL retained grades of R62 §4. Write d,A,E=d(h-1)+1,L<=p^A as there. For each retained grade a, every label of the reached two-bank priors has old atom >=a exp(-1/s); the finer X-label is <=a. Thus l_(x,y)>=K^q0 e^-q0 a^(q0 s) on the entire actual residual pair relation, and
    Lambda= max(1,e^q0 K^(-q0) a^(-q0 s))
gives (63.1) since old w<=1. If (63.5) holds on these cofibers it holds on every actual trimmed pair. This needs only the original singleton product floor and the genuine original homogeneous budgets, not the original radius lower bound.

Apply an enlarged native network with arc multiplier 128 Lambda max(1,B_H). Every cut with unary bill <1/2 leaves weak q' mass g'>1/2 on the residual. Apply (63.2) to that law with original unnormalized restricted unaries, on the surviving banks; its native maxflow is at least min(1/4,1/(128 Lambda B_H)), thus its residual total arc bill is at least that amount. This is precisely the old residual arc bill of the cut. The multiplier is enough to make this cut pay at least 1 (and cuts with unary bill >=1/2 already suffice). Hence obtain a true same-grade flow of mass >=1/2 with its measured unaries and enlarged pair tariff. There is NO grade-dependent retained mass loss. If B_H<1 enlarge it to 1 without harm.

Now (62.5) gives sigma_a(x)<=D(a)m_x with D(a)=2h e^[d(h-1)] L a^(-Es). Using old w_x>=K m_x^s, we obtain
    F_a(x,y) <= const B_H L K^(-(q0+1))
                     m_x^[1-(E+q0+1)s] tau_a(y).
Here a^(-s)<=m_x^(-s). When Lambda's max chooses 1 the same upper estimate still holds because K<=1,a<=1. Restore beta(b) gamma_a and integrate as in R62 §4: each projection missing X or Y is inherited from the true input proper face; each containing both pulls out the displayed power of m_x and sums the corresponding actual proper face missing X. There is again an output of mass >=1/(8h) on the original banks with ALL projections <=p^A1 prod m^(1-d1 s), where for example
    d1=max(d,E+q0+1),   A1=2A+2(q0+1)+2.
All fixed factors B_H,h,d,q0 are absorbed for sufficiently large p using K^-1<=p^2. The atom upper bound is used ONLY to discard the summable low-mass grades gamma_a<a^s; the ratio estimate needs no old-grade comparison or bounded score scale. The no-tested-pair case uses product as in R62.

This is a stronger conditional transfer: a marked old-price obstruction (63.5) suffices even without the full density-parametric gate for arbitrary D. In the verified R62 cardinal-certificate regime it supplies a shorter proof at any grades with explicit exponents. The missing structure for arbitrary H has not been supplied.

## 4. Why the actual stronger original comparisons are indispensable

This is a CONDITIONAL construction, not an actual counterexample to EH or full optimization. Suppose a fixed H has no matching cut: there is no nontrivial partition of V(H) on which all cross edges have maximum degree <=1 (Dot2 R41 universal-role atom barrier gives an explicit fixed H with this property, and stronger immunity to a few uniformly signed pins). Suppose hypothetically there is a hard H-free original owner J with parameters mu,u,v,p,s,xi, with all the genuine raw old rank, radius and atom bounds used in R62. Form two actual copies of J as X,Y, adding precisely a positive matching between corresponding labels. This graph G is H-free: any induced H meeting both copies would give the forbidden matching cut of H. Any wholly in one copy was absent in J.

Give the copies half their old mu masses and set each actual old stable and clique price to half its old value. These are feasible on G, since a true homogeneous set restricts to homogeneous sets in each shore. No claim these are jointly optimal. Call the resulting parameters mu_G,u_G,v_G,p_G=1/y_G. In the original positive sparse orientation,
    1/(2p) <= y_G <= 1/(2p)+M/2,
since same-shore row or atom lower bounds for both signs pass with factor 1/2, and the added positive matching contributes at most M/2 to each open positive row. Thus p_G=(2+o(1))p and max atom remains in the hard regime. For any nonempty actual T⊆G, one shore T_i has actual mu_G mass >=mu_G(T)/2; its original J mass is >=mu_G(T). Each homogeneous rank on T is at least half the corresponding old rank on that shore. Consequently the raw product floor satisfies
    alpha_G(T) omega_G(T) >= (K/4) mu_G(T)^s.
The singleton product likewise satisfies u_G(x)v_G(x)>=K m_G(x)^s/4. The conditional share of that shore is >=1/2, so the real two-sign radius satisfies
    y_T(mu_GT) >= (2 e p)^(-1) mu_G(T)^lambda.
These are the old raw floors up to fixed factors, not the sharp (1-o(1)) full-optimizer proper-support bounds. All labels and row masses are physical.

The actual prescribed banks X,Y have conditional priors equal to the original J's mu on corresponding labels, hence D=2 relative to mu_G. The diagonal matching gives a true exact weak law. On its ENTIRE literal required-positive relation the paid native mass is at most
    sum_i m_i^2/(u_i/2) <= 2 K^(-1) M^(1-s) = p^(-omega(1)).
Its actual marked matching at any fixed q0 has total
    sum_i [u_i v_i/4]^q0 >= 4^-q0 K^q0 M^(q0 s-1) = p^(omega(1)),
using sum m_i=1, q0 s<1 eventually. Thus BOTH candidate sufficient conditions G(C) and (63.5) fail on this overlay at constant D, if such a base hard owner exists. This proves an exact conditional limitation of using merely fixed H and constant-factor inherited floors. It is not a new unconditional hard-optimizer construction. Indeed the proper induced support X is an actual copy of J with its original feasible probabilities and weights having positive original score, so G CANNOT satisfy the defining proper nonpositivity comparisons. The raw nominated prices/mass do not repair that failure. Describing this as a counterexample to the full hard optimizer would be false.

For the same matching-immune H, a proof of universal G(C) just from the inherited constant-factor floors and tiny atoms would already imply EH(H), by applying this overlay to a hypothetical hard owner. That is a genuine dependency warning in the further search. The construction uses the very same fixed forbidden H, not a growing omitted graph and not an artificially masked warm relation.

## 5. Remaining mathematical implication

Either show from fixed H and the exact FULL original comparisons that the specific reached two-cofiber weighted matching sums (63.5) are bounded (or that a large such marked array yields an actual strict original improvement), OR prove the direct density-uniform G(C) of R62/another sufficient native bound. R63 supplies a clean numerical route from the former condition to all-role grade transfer, with same original prices and no radius fingerprint. Neither the full-score exclusion of all marked matching obstructions nor G(C) is proved. The existence of the initial true full record law and proper caps remains an independent input to the transfer. No arbitrary-H narrow-role closure or EH proof is claimed.
