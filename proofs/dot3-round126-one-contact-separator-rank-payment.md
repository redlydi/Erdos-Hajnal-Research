# Round 126 — Same-cut separator payment for compulsory one-contact packet systems

**PARTIAL / Narrow-role width OPEN.** R125 excluded broad bilateral mandatory single-pair locks and linearly deficient small packet trace blocks inside the FULL original optimizer. Here the actual legal bipartite graph on the specified two banks may have large connected components. A genuine physical vertex separator that breaks its packet-conserving components now has a directly quantified original-score cost. In particular every bounded-treewidth required-cut graph, of arbitrary component size and arbitrary atom/price-age ratios, is excluded at grade scale if both banks have substantial compatible occupancy and the old near-saturated packets have only one compatible contact on each side. This is a new restriction on possible cut obstructions, not a restriction assumed on the forbidden H.

HEADs synchronized: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 fc1f1070438be1c15beab3ad0f7a2815bce9d7a8, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R125 original score perturbation with R104/R105 actual radius-deletion comparison, R123 original compatible gaps. No extra agents or Lean.

## 1. Direct original-price payment after a real cut separator

Use exactly the original full optimizer m,u,v,p=1/y, eta>0, 0<s<=1/2, xi>0, t=s+xi<=1, original R=pi/m, E_m R=1, and
    log(uv)=s log m+eta-xi log p+xi(R-1).
Every actual proper support has score <=0 for all its feasible trials; every full support trial has score <=eta. Fix one old compatible rank w. Let 0<tau<=1 and 0<eps<=min(1/2,tau).

Let F be ANY specified real vertex deletion, and let disjoint nonempty actual cells C_i contained in V minus F have largest old cell mass <=b<1. They need not be all atoms or all of V. Choose on each cell an actual direction g_i, supported only there, with |g_i|<=1. Assume the following true local price cancellation for every actual retained near-saturated packet (NOT an assumption about a nominal quotient):
    sum_{z in J} w_z g_i(z)=0 for every i,
    whenever J is w-homogeneous, J subset V minus F,
                                    and w(J)>=1-tau.      (126.1)
Set
    W=sum_i sum_{z in C_i} m_z g_i(z)^2,
    B_i=sum_z m_z g_i(z).
Write Delta_F=m(F)+xi pi(F).

**Theorem 126.1 (separator and cell-size bill).** For any delta>0 put beta=exp[-2 delta^2 y/(eps^2 b)]. Then
    (1-s) eps^2(1-b) W/[8(1+eps)]
      <= (eps/2) sqrt(b W)+xi delta+2 Delta_F+8 beta.     (126.2)
The square-root term is a global centering bill, not a sum of per-cell rank errors. The theorem does not require each g_i to be m-centered.

Proof. Draw independent fair signs zeta_i, set g=sum_i zeta_i g_i, Bbar=E_m g=sum_i zeta_i B_i, and h=(g-Bbar)/2 on ALL original labels including exterior and F. Then |h|<=1, E_m h=0 identically, E_zeta h=0. By Cauchy B_i^2<=m(C_i) sum_Ci m g_i^2, so E |Bbar|<=sqrt(b W), and
    E E_m h^2 = (W-sum_i B_i^2)/4 >= (1-b) W/4.
On every true near-saturated packet retained after F, (126.1) shows its price change is -Bbar w(J)/2; its perturbed weight is <=1+eps |Bbar|/2. Every other retained actual packet has weight <=1-tau, so after perturbation weight <=(1-tau)(1+eps)<=1. Hence the actual price
    w'_z=w_z(1+eps h_z)/(1+eps |Bbar|/2)
is feasible on V minus F, and on every further actual induced restriction. The other price is left unchanged. This is a true feasible vector, independent of how many cells or packets were used.

Let rho=m(1+eps h). For any original atom or chosen open sparse row l of m-mass <=y, the test E_m(lh) is the sum of independent signs with coefficients
    A_i(l)=(1/2) sum_Ci m_z g_i(z)(l_z-E_m l).
By Cauchy and disjointness,
    sum_i A_i(l)^2 <= (b/4) sum_i sum_{z in C_i} m_z(l_z-E_m l)^2
                  <= b y/4.
Thus the chance its rho-mass exceeds (1+delta)y is <=beta. Delete all actual centers with a failed atom or chosen open row, calling the additional unwanted label set E. Each center probability <=2beta, E_zeta rho(E)<=3beta, E_zeta pi(E)<=2beta. Put A=V minus (E union F), r=rho(A). Its actual normalized radius is <=(1+delta)/(p r) if r>0. Since E h=0, E_zeta rho(F)=m(F); the two deletion bills add only as an upper bound on the actual UNION.

Apply the actual retained trial score comparison. As in the explicit R125 substitution (here the trial is first feasible after F), multiplying by r and restoring the full rho sums yields
    (1-s) KL(rho||m)
       <= -xi eps E_m(R h) +log(1+eps |Bbar|/2)+xi delta
          +[(1-s)log(1+eps)+t] rho(E union F)
          +(1+eps)xi pi(E union F).
This follows from s r log r and the true radius correction xi r log r, then -r log r<=rho(E union F). If r=0, KL<=log(1+eps) gives the same inequality directly. The old active linear term has expectation zero. Bound the mean centering logarithm by (eps/2)sqrt(b W). The deterministic-deletion expected contribution is <=2 Delta_F and the random-row contribution <=8beta, using eps<=1/2, t<=1. Finally pointwise KL>=eps^2 E_m h^2/[2(1+eps)], and the above variance estimate proves (126.2). All comparisons remain on actual induced subsets of the original graph; there is no quotient-radius or rank transfer. QED.

When b<=1/2, take delta=eps sqrt(bp log(1/b)) so beta=b^2. The left side of (126.2) is >=eps^2 W/48. Using
    24 sqrt(b W)/eps <= W/2 +288 b/eps^2
and rearranging yields
    W <= 576 b/eps^2 +96 xi/eps sqrt(bp log(1/b))
            +192 Delta_F/eps^2 +768 b^2/eps^2.            (126.3)
This is uniform in cell cardinalities, individual atom ratios, and price variation. Unlike the independent-label trace test, its radius energy is controlled by the ACTUAL cell width b and the exact joint direction on each cell.

## 2. A required-sign separator lower bound for real one-contact cuts

Take the actual disjoint X,Y, B=X union Y, and required literal sign e; E_cut is the true unmasked required-sign bipartite graph on X,Y. Let w=v for e=1 or u for e=0. For every z in X or Y assume a true compatible outside gap >=kappa>0 when the OPPOSITE bank is forbidden:
    1-max{w(J): z in J, J compatible, J avoids other bank}
                                                            >= kappa.
Choose 0<tau<kappa. In addition suppose every true near-saturated compatible packet (weight >=1-tau) through B contains at most one label from each of X,Y. It then contains EXACTLY one from each, since avoiding the other bank violates the measured gap. These two labels form a literal edge of E_cut. A concrete sufficient hypothesis for that upper count is absence of any compatible sign-e triple with two labels from either bank and one from the other: a true compatible packet through both cannot have three bank labels. No graph H assumption is hidden in this extra hypothesis. We do not infer it from native coldness.

There is also a useful price floor with no age comparison:
    w_z >= kappa for EVERY z in B.                        (126.4)
Indeed choose an actual old saturated packet containing z, guaranteed by original KKT. It has exactly one bank label on each side. The OTHER bank label has gap >=kappa when excluding z's bank; deleting z alone from this packet leaves a true packet through that other label avoiding z's bank. Thus 1-w_z<=1-kappa. This proves (126.4), even when z is an atom at a radically different age from its partners.

Now choose a real F subset B, paying its original Delta_F. Suppose every connected component C_i of E_cut[B minus F] has mass <=b. On each choose ell_i=min_{z in C_i} w_z >=kappa and let
    g_i(z)=+ell_i/w_z on X intersect C_i,
           -ell_i/w_z on Y intersect C_i, zero elsewhere.
By old w<=1 and (126.4), every active |g_i(z)| is between kappa and 1. Thus W>=kappa^2 m(B minus F). Any actual retained near-saturated compatible packet either avoids both banks or contains its two real bank labels connected by an actual required arc; these lie in one same component. Their old weighted g_i values cancel exactly. Hence (126.1) holds. Theorem 126.1 gives the exact separator alternative
    kappa^2 [m(B)-m(F)]
      <= 576 b/eps^2 +96 xi/eps sqrt(bp log(1/b))
           +192 [m(F)+xi pi(F)]/eps^2 +768 b^2/eps^2      (126.5)
for eps<=min(1/2,tau), b<=1/2. This is a *lower bound on the old paid separator bill*, not merely the number of crossing pairs. If all the other terms are small, any actual separator into narrow components must have a genuinely large paid old mass. Equivalently a proposed tiny separator in this setting would produce a strict original-score violation by the explicit feasible perturbation above.

The theorem concerns the whole literal required-sign cut; if there is an extra arbitrary pair mask, one cannot silently treat untested actual arcs as absent from E_cut. Both signs work by using their own compatible old w; the radius always uses the originally chosen sparse orientation even when e is the opposite sign.

## 3. Elimination of bounded-treewidth one-contact cut obstructions

Assume E_cut has a finite tree decomposition with bags of size <=k+1, fixed k, whose running-intersection and edge-coverage properties are verified. No bound on size or degree of its connected components is needed. Let a=max_{z in B} m_z, 0<a<=1/4.

Elementary weighted separator fact: such a real graph admits an actual F subset B such that every residual connected component has old mass <=b and
    |F| <= (k+1) b^-1 (1+ceil(log_2(1/b))).
Proof: assign every label to one bag containing it with weight m_z. A finite weighted tree has a vertex whose removal leaves every branch of mass <=half the total (move to a branch heavier than half until none; the backward branch stays below half). Delete the bag of that vertex. By running intersection each undeleted graph vertex's bags lie entirely in one remaining branch; adjacent undeleted labels lie in a common branch. Hence residual graph components have at most half the old mass. Recurse on actual induced components of mass >b; restricting all bags preserves a tree decomposition. There are at most b^-1 such disjoint components at each depth and at most 1+ceil(log_2(1/b)) depths, because mass halves. Summing the real deleted labels gives the bound (overlap can only reduce it). QED.

Take b=sqrt(a). Then
    m(F) <= (k+1) sqrt(a) (1+ceil(log_2(1/sqrt(a)))),
    Delta_F <= (1+xi p) m(F)
using original 0<=R<=p. Set tau=kappa/2, eps=min(1/2,tau). At the hard scales a<=p^(-(1-o(1))/s), s,xi->0, if k is fixed and kappa>=p^-A a^(Bs) for fixed A,B, every term on the right of (126.5) is at most a^(1/4-o(1)), since the separator bill is a^(1/2-o(1)) and eps^-1,p are a^-o(1). It follows necessarily that
    m(B) <= a^(1/4-o(1)).                                 (126.6)
In particular a grade-wide stock with m(B)>=p^-C a^(Ds) for any fixed C,D is impossible under the stated one-contact and TWO-SIDED occupancy hypotheses. The quantitative fixed-H exponent is not assumed; the exclusion works for every H and indeed any original owner with the stated full comparisons. It includes a real matching, arbitrarily long paths/cycles of legal arcs, and arbitrary fixed-treewidth legal graphs, with very unequal old atom ages. The old price floor (126.4) removed a separate price comparability requirement.

Bounded treewidth is NOT known on an arbitrary cold required cut. A constant-degree expander can have tiny native product measure on ultrafine labels and no small paid separator; (126.5) explains why sparsity alone is not enough. This is a precise surviving structural alternative, not a proof that such expanders occur in a full optimizer. One-sided gaps, many-contact near packets, and legal graphs with no affordable separator are all unexcluded. No extra assumption about the structure of H itself was made.

## 4. Audit, relation to earlier rounds and exact gap

R125's label-level tangent excludes broad small linearly deficient trace cells. Here the components may contain unbounded numbers of real labels, have unequal age profiles, and require an actual cut deletion before the near-packet trace conservation applies. The price perturbation is only claimed feasible on that actual retained support. Global centering is charged in (126.2), the separator cost in (126.5), and radius changes via actual row deletion. The proof does not transfer local rank optimality, does not use a fictitious quotient, and does not infer a direct arc from a path in E_cut: each conserved near packet contains its one actual required edge.

Finite JS audit of 160 actual weighted tree-cut fixtures (both signs, old compatible w=1/2 and m supplied by an actual saturated edge packet law), with random actual separators: 2,152 retained actual packet sets, 10,318 feasible perturbation comparisons, 874 exact centered masks, 160 variance/centering checks, 1,436 row-proxy and old-price checks, and 463 weighted centroid separators. These check actual finite feasibility and algebra; fixtures are not full optimizer examples. The general tree-bag separator proof above is analytic. No Lean/new independent worker.

First remaining implication remains the full R62 G(C)/R78 native gate: from a true weak required-sign law on a specified physical cofiber, force polynomial product-arc-cap mass or a strict original-score violation. This round excludes the entire separator-cheap one-contact two-sided-occupancy regime rather than a fixed matching pattern. It does NOT prove the occupancy, one-contact or paid-separator conditions from arbitrary fixed-H freeness. In particular the no-cheap-separator possibility needs a new mechanism, not the same estimate with larger constants. Narrow-role width OPEN; general EH OPEN.
