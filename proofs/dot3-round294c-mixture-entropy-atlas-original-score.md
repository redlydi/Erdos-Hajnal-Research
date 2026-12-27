# R294c — Aggregate the sharp cold-cut deficit on one original prior (overlapping physical atlases)

**PROVED, PARTIAL.** Turns the R294b near-ln2 local deficit into a quantitative original-score obstruction for an entire *actual mixture* of balanced role-bank priors. Different histories may overlap in their physical supports; no disjointness or repeated charging of their masses is assumed. The remaining requirement is to construct a low-information, low-radius-cost atlas of the prescribed incompatibilities from fixed H, rather than assume it.

## 1. Exact mixture identity for arbitrary physical histories

Use original R35 G, original m,u,v,p,eta>0 and original radius y=1/p. Let J be any finite actual probability experiment with weights lambda_j>0 summing to one. Each outcome is a physical prior d^j on its actual support U_j subset V; require the exact mixture

    sum_j lambda_j d^j = m.

No requirement that U_j disjoint, or that different role labels have the same meaning across histories. Each local graph in this theorem is the true ORIGINAL induced graph on U_j. Let y_j its actual radius under d^j, F_j=maximum local R35 score at d^j (all feasible local rank prices), M_j=max local score over all actual supports and priors inside U_j. Proper U_j gives M_j=0, full gives M_j=eta. Define delta_j=M_j-F_j>=0.

Let I=I(J;Z)=sum lambda_j KL(d^j||m), where Z is one sampled physical label. By true mixture, H(m)-sum lambda_j H(d^j)=I. With the same old feasible u,v restricted to each U_j, their weighted local fixed-prior score satisfies the exact identity
    eta = sum_j lambda_j Phi(U_j,d^j;u,v)
             + s I + xi sum_j lambda_j ln(y_j/y).
Since Phi<=F_j=M_j-delta_j, we get

    **sum_j lambda_j delta_j <=
       sum_j lambda_j M_j - eta
             + s I + xi E_J ln(y_j/y)
       <= s I + xi E_J ln(y_j/y).**                      (294.6)

This is the actual ORIGINAL global comparison and actual local scores, no independent re-rooting and no hidden replacement of conditional m. In particular large per-history deficit cannot be repeatedly charged: it appears only with its actual mixture weight. If every U_j proper, gain the additional −eta favorable term.

Every conditional radius y_j<= y L_j with L_j=max_{z in U_j} d^j_z/m_z: use the **one old chosen sparse orientation**, restricting true rows and atoms; the local min orientation can only improve this upper bound. Thus radius cost <=xi E ln L_j. Independently exact mixture gives d^j_z<=m_z/lambda_j, so L_j<=1/lambda_j and I<=H(J). Therefore a sufficient total overhead bound is (s+xi) H(J), but (294.6) is often much stronger for overlapping supports with small information and measured radius inflation.

## 2. Actual old AP atlas theorem

Suppose each j carries two actual disjoint role banks X_j,Y_j partitioning U_j and d^j(X_j)=d^j(Y_j)=1/2, d^j_z<=D m_z^(1-Bs) uniformly (or use measured branch caps with genuine polynomial common constants). A different requested sign e_j may be prescribed for each history. By R294b, for any fixed epsilon>0, at sufficiently small s,xi a branch with delta_j<=ln2-epsilon admits an actual polynomial (indeed positive fixed depending epsilon) mass FULL AP law on its exact two banks. The cap constants can be chosen uniformly over j. All original role memberships and prescribed signs are local to the same history; the theorem does not relabel an unrelated bank as the desired one.

Consequently writing Bad for branches where this fixed guaranteed AP law cannot be obtained (i.e. physical cap packing smaller than the R294b quantitative bound),
    **lambda(Bad) <=
       [s I + xi E ln(y_j/y)] / (ln2-epsilon).**          (294.7)
If an actual mixture is supported entirely on genuinely cold balanced branches, it forces overhead >=ln2-epsilon (and eta if all proper). Thus a low-entropy finite atlas of such failures is incompatible with a full positive global optimizer. In particular if H(J) is a fixed constant for a genuine covering mixture and s,xi→0, almost all mixture weight is paid by a true same-bank AP law. One may average the real outputs using original lambda weights; proper/full old caps survive without assuming different histories' endpoints independent. This is a local-to-global closure for an actual low-cost covering atlas, not just another local rank floor.

For a mixture of APPROXIMATE reference nu=sum lambda d^j not equal m, one may write the same identity relative to the old score evaluated at nu, obtaining
    sum lambda delta_j <= sum lambda M_j - Phi(V,nu;u,v)
                         +s I_nu(J;Z)+xi E ln(y_j/y_V(nu)).
Here y_V(nu) is the actual radius on the support (remove zero labels); nu need not be an optimizer. Its OLD score is measured or bounded by actual original Euler and radius, not automatically eta. Without a lower bound for that score the exact mixture conclusion cannot be transferred.

## 3. Balance and size-sensitive entropy

The reference d_j can be built from one actual weak sign law by using the average of its source/target probabilities. No weak law is required for the local extraction theorem itself. For a collection of such physical weak laws, exact mixture says the mean of their two genuine endpoints is the original m. This is a strong stationary-history condition. For one narrow cut with prior d concentrated on tiny U, the largest possible mixture weight can be as small as min_{d_z>0} m_z/d_z; the entropy term per branch can then be far larger than s, and (294.7) does not give AP for that particular cut. Nearfull old global mass coverage and modest *actual* radius-cost matter, not merely many individually compatible histories.

If some branches are unbalanced, the local no-AP gap is asymptotically >=-ln max(d^j(X_j),d^j(Y_j)) for fixed fractions bounded away from 0,1, as in R294b. Use the actual numerical threshold in (294.6) with its branch weights. In particular don't substitute ln2 for a tiny minority role. All comparisons retain old source and target priors.

## 4. Gap

What is not proved: fixed H + original global optimizer + absence of the desired full placement forces an exact mixture covering substantial old mass by cold, balanced actual unions with overhead below their weighted score deficits. Arbitrarily many local profiles/cofibers of tiny width may have huge conditional entropy or row inflation. Need structural control of those costs or a genuine same-cut conditional version of the atlas. This is now a precise quantitative global target: an atlas whose weighted local deficit exceeds s I+xi R, or an AP-positive branch on the actual desired banks. No use of polynomial Rödl or an assumed stationary common law. General NRW OPEN, no Lean/new agents.
