# Round 165 — All overlapping pair tags, with actual shared-source rank transfers

**PROVEN capacitated directed splitter law for arbitrary overlapping weak pair laws, preserving EVERY original tag row. Narrow-role width OPEN.** R164 was for disjoint physical pair tags. Here remove this restriction. For canonical occupancies, no atom ratio or matching-width loss is required, even when both signs share source vertices. A second theorem handles the wider R163 measured gate on R65's uniform-atom owner without throwing away ANY original tag. The new arc tariff weights other source–mate interactions by their original sampling probability rather than charging all of them. These remain price caps, not ordinary-prior native caps.

Sync Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 6e715ffc6bc3732e30b5dfb8af1883b1be9f9dcd; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R162 (162.1), R163 measured gate, R164 robust actual repair and arc-cut theorem. No new agents, Codex or Lean.

## 1. Arbitrary literal pair laws

Let M be ANY finite indexed family of actual oriented pairs i=(s_i,t_i) with s_i distinct from t_i and prescribed actual sign e_i (positive or negative). Reuse of physical vertices across tags is allowed, as are both orientations; even repeated tags may have separate indices. As before w^i is the old compatible price vector v or u for sign e_i. Define real directed splitter set
    D_i={z distinct from s_i,t_i : sign(s_i,z)=e_i, sign(t_i,z) differs}.
Let b_i>0 be actual demands with
    sum_{i:s_i=z}b_i<=m_z,   sum_{i:t_i=z}b_i<=m_z       (165.1)
on the original prior. Thus p_i=b_i/m_ti and sum of p_i over all incoming tags at one mate <=1, across BOTH signs.

For z in D_i define the probabilistically weighted actual tariff
    h_iz = min(1,w^i_z/w^i_ti)
         + sum_{j:e_j=e_i, s_j=z, t_j distinct from t_i}
                       p_j min(1,w^i_tj/w^i_ti).
Set h=0 off D_i. The second term uses the same original price vector for each of its summands; since same-sign sources may repeat, the sum is genuine and not one imagined representative. For actual F let H_i(F)=sum_{z outside F} h_iz. Use tariffs of the full initial family in all subset tests.

## 2. Feasible shared-source transfers

Lemma 165.1. On actual retained graph T, take ANY selected family in which each mate is used at most once in total and no source is also a mate (sources can repeat arbitrarily and use both signs). Define actual R164 row charges H_i^*(F) on that selected family, with second term summed over ALL other same-sign tags having source z (not just one). For each i transfer any a_i between 0 and w^i_ti max(0,1-H_i^*(F)) from t_i to s_i on the compatible vector. Both actual new price vectors are nonnegative and feasible.

Proof. Test a genuine old compatible packet J of either sign. Append as candidates the missing mates of every active selected tag whose source is in J. Mates are distinct and outside J, even when many tags have exactly the same source. Each conflict between t_i and an original z costs min(w_ti,w_z) and is charged to the first splitter term at i,z as in R164. For candidate pair t_i,t_j with wrong sign, if t_i is incompatible with s_j then s_j belongs to D_i (the actual sources are compatible in J; if equal, the premise t_i incompatible with s_j cannot hold). Charge the individual j summand of the second term at i,s_j. Otherwise t_i belongs to D_j, so charge its first term at j,t_i. This t_i is absent from J and thus was not charged for an original conflict. Each individual summand is charged at most once, because candidates have distinct physical mates. Removing the cheaper endpoint of every actual conflict edge leaves a real old compatible packet with weight at least w(J)+sum a_i over active candidates. All other transfer contributions to the tested packet are nonpositive or zero. Hence the new compatible weight is at most 1. Nonnegativity follows because mates are unique and never sources. The other price has the identical genuine packet test. QED.

## 3. Exact capacitated Hall without disjointness, arbitrary signs

Theorem 165.2. Assume the original fixed-reference full Gibbs comparison (162.1) with 0<S<=1/2 and T_F<=S m(F). Require only the canonical occupancy direction on EVERY actual tag,
    m_si/w^i_si >= m_ti/w^i_ti.                         (165.2)
For ANY tag subset I and ANY real vertex mask F,
    sum_{i in I} b_i <= (2+32S)m(F)+2 sum_{i in I} b_i H_i(F).  (165.3)
Thus there is ONE actual directed splitter law with exact tag rows b_i, tester columns <=(2+32S)m_z, and each arc <=2 b_i h_iz. No atom comparability, minimum bank width, disjoint matching assumption or loss of the original tag law.

Proof. Tags hit by F cost at most 2m(F), by the two actual load bounds (165.1). For surviving expensive tags with H_i(F)>1/2 use b_i<=2b_i H_i(F). Fix the remaining cheap family R. Independently assign each original retained vertex to source-side or mate-side with probability 1/2. A tag is eligible only if s_i on source-side and t_i on mate-side; each survives this random partition with probability exactly 1/4. Conditional on the entire partition, for each mate t choose at most one eligible incoming cheap tag i, with probability EXACTLY p_i (leave it unused with the remaining probability). This is possible by (165.1). Choices are independent across different physical mates. Actual selected family satisfies Lemma 165.1, with arbitrary repeated sources and unique mates, and source/mate sets disjoint.

Transfer a_i=w^i_ti (1-H_i^*(F))_+ on each selected tag using its actual selected-family tariff. Conditional on the partition and on eligible tag i being selected, the selection probability of any other tag j with distinct mate is at most p_j; tags with same mate cannot be selected. Hence E[H_i^*(F)|partition,i selected]<=H_i(F)<=1/2. Convexity, or (1-x)_+>=1-x, gives E[a_i/w^i_ti|partition,i selected]>=1/2, and Jensen gives the conditional SECOND moment >=1/4. Every price vector in this randomized proof is a feasible deterministic trial on the SAME retained graph. We do not assume any independence of actual graph signs: independence is only for the auxiliary finite choices of which actual price transfers to make.

Let q=1/S>=2. For a fixed selected family, sources can gain in either or both prices but never lose, and each mate loses in exactly one price and never gains. Thus at a source with nonnegative relative changes x,y, the product-power partition gain is at least q m_z(x+y) by Bernoulli and (1+x)(1+y)>=1+x+y. At a mate with fractional loss d=a_i/w^i_ti in [0,1],
    (1-d)^q-1 >= -q d + q d^2/2.
Indeed the residual equals q integral_0^d [1-(1-t)^(q-1)] dt >=q d^2/2. The source linear terms cancel or dominate all mate linear terms by (165.2), individually for each genuine transfer, even at a reused source. Therefore the TOTAL old fixed-reference Gibbs partition excess is at least q/2 sum_selected m_ti (a_i/w^i_ti)^2. Multiply by S and apply (162.1) to that particular feasible trial. Averaging the resulting deterministic inequality, not an alleged new optimized score on an averaged graph, yields
    T_F >= (1/2)(1/4)(1/4) sum_{i in R} p_i m_ti
         = (1/32) sum_{i in R} b_i.
The three factors are curvature, partition survival and conditional squared transfer. Using T_F<=S m(F), cheap mass <=32S m(F). For F=V no trial is needed; F empty uses the exact full fixed-reference comparison. Add the actual hit and expensive costs to prove (165.3).

Now build the literal finite tag-to-tester maxflow network with row supply b_i, column cap (2+32S)m_z, and arc cap 2 b_i h_iz (zero off D_i). Every cut (I,F) has capacity total b minus b(I) plus RHS of (165.3); maxflow/mincut supplies total b and saturates every original row. This is one law on original tags and actual directed splitters. No matching extraction discards a fraction of the demanded rows. QED.

If the starting weak law is any f_i with source and mate unaries separately <=D m_z, choose b_i=f_i/D, then multiply the entire resulting law by D. This preserves the EXACT f-projection, columns <=D(2+32S)m_z and arcs <=2 f_i h_iz. If the starting bounds use m_z^(1-a) instead, R65 atom ratio gives b=f/[D(n/c1)^a], hence column cap <=D(2+32S)(C1/c1)^a m_z^(1-a); original f still retained exactly. The weighted tariffs use the chosen b and hence p_i, all calculated from original masses.

## 4. Wider R163 direction gate, arbitrary overlapping tags

Theorem 165.3. Keep arbitrary b_i satisfying (165.1); assume R65 c1/n<=m_z<=C1/n and the measured R163 gate and size hypotheses of section 3 of R164 for every desired orientation, with constants d_i,L therein. Put B_i=min(m_si,m_ti), rho=c1/(16 C1), and q_i=rho b_i/B_i. For z in D_i define
    k_iz=min(1,w^i_z/w^i_ti)
       + sum_{j:e_j=e_i,s_j=z, t_j distinct from t_i}
                      q_j min(1,w^i_tj/w^i_ti)
and zero otherwise. Then EVERY I,F satisfies
    sum_{i in I} b_i <= 4L/(3rho) m(F)
                         +(4/3)sum_{i in I}d_i b_i sum_{z outside F}k_iz.
Consequently exact rows b_i can be achieved with tester column cap 4L/(3rho)m_z and arc cap (4/3)d_i b_i k_iz.

Proof. Select each tag of I independently with probability q_i and keep it only if no other selected tag shares either physical endpoint. At any vertex the total incident sampling probability is <=2rho C1/c1=1/8, by (165.1) and B_i>=c1/n. Thus conditional on a given tag initially being selected, probability of any conflicting other selection <=1/4 by union bound. Surviving family is an actual disjoint matching of tags, with P(i survives)>=3q_i/4 and <=q_i; joint survival of two different tags <=q_i q_j since initial choices were independent. Apply R164 (164.2) to this realized matching and SAME actual F, with original supplies B_i there and actual unweighted mate-augmentation terms of that matching. Take expectations: left side >=(3rho/4)sum_I b_i. Deletion tariff Lm(F) is paid once per comparison and is unchanged. The first arc terms have expectation <=rho d_i b_i times their row tariff; the second terms have expectation <=rho d_i b_i q_j times their individual mate terms. This gives the stated cut after dividing by 3rho/4. Maxflow/mincut gives exact b rows and the claimed arc and column caps. No claim that the randomly retained matching itself contains all tags; it is only a comparison device to prove a cut inequality on the ORIGINAL complete tag family. QED.

## 5. Remaining quantitative limitation and audit

Both arc tariffs still use min(1,w_z/w_t) rather than the needed m_z/max(w_t,w_z), and the probabilistic mate term is not a native product term. In particular a tiny p_i does NOT inflate the first term, unlike a naive fractional splitting of mate t into invented weighted copies. At cold fixed cofibers the disparity between w_z and m_z and tester eligibility remain the first unforced implication. This theorem handles all overlapping original weak pair tags, but it does not assert joint placement of several testers under additional prescribed cross-signs. No cyclic or strict-overlap closure claimed.

Audit of the shared-source step: each candidate is a distinct original mate, every original packet conflict and candidate conflict receives a separate actual cost term, repeated sources contribute one term per distinct selected mate; random side partition guarantees a label never both gains and loses, enabling the product-power inequality even when its two compatible prices both increase. Conditional expectation uses independence ONLY across different mates after fixing the random partition; it does not assert independent witnesses for a physical graph. Both full Gibbs comparison and maxflow cut use one actual graph and original m,u,v. No moved reference in Theorem 165.2. Theorem 165.3 imports the actual R164 full variable-reference comparison for each realized disjoint matching; union bound and expectation do not multiply physical edge probabilities.

Finite check: 2,500 seeded arbitrary eight-vertex graphs, both signs, actual feasible positive rank prices obtained by exact exhaustive homogeneous-packet normalization, arbitrary positive original priors, actual deletion masks, random source/mate side partition, selected canonical tags with distinct mates but shared sources allowed. 1,134 samples had repeated sources; 3,106 positive transfers; exhaustive retained-packet feasibility maximum floating excess 2.22e-16; no violation of the deterministic mixed-sign product-power gain inequality. These tests are checks of the finite repair/gain only, not a hard optimizer existence test. No Lean or independent worker used.

**First remaining implication:** derive polynomial ordinary-prior native product capacity on the specified original cofibers from these genuine signed laws, or strictly violate full original score if their old-price tariff cannot be converted. General EH and Narrow-role width remain OPEN.
