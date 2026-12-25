# Round 166 — Opposite-rank copy comparison and dual-price splitter transport

**PROVEN complementary original-price arc gate, including overlapping pair tags; Narrow-role width OPEN.** R164–165 pay directed splitters by moving the price compatible with a literal pair. Here a DIFFERENT actual operation raises the other price at the mate by replacing it with its source in old opposite-compatible packets. It gives a second capacitated law using the opposite price and hence reciprocal grade dependence. This is a genuine same-owner gain without deleting the mate or changing reference. It does NOT prove that the two arc laws have a common law with the pointwise minimum cap, and neither is automatically the required native product cap.

Sync Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 c7bba00c081d676468e90db178c781295f9ffda6; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs original fixed-reference Gibbs comparison (162.1), R165 overlapping tag partition. No new agents, Codex or Lean.

## 1. Original prices and demand

Use arbitrary literal oriented pair tags i=(s_i,t_i) with pair sign e_i as in R165. Denote by w^i the old price COMPATIBLE with e_i and by r^i the old OPPOSITE price (u when literal pair edge, v when literal pair nonedge). The directed splitter set is again
    D_i={z distinct from s_i,t_i : sign(s_i,z)=e_i, sign(t_i,z) differs}.
Thus z is opposite-compatible with t_i and opposite-INcompatible with s_i. The given arbitrary overlapping demands b_i>0 obey both load bounds (165.1), and p_i=b_i/m_ti. All actual priors and both prices are original.

For z in D_i define
    k_iz = min(1,r^i_z/r^i_si)
          + sum_{j:e_j=e_i, j distinct from i,
                       t_j distinct from t_i, t_j=z}
                   p_j min(1,r^i_sj/r^i_si)
          + sum_{j:e_j=e_i, j distinct from i,
                       t_j distinct from t_i, s_j=z}
                   p_j min(1,r^i_sj/r^i_si).
Put k=0 off D_i. The two sums pay candidate conflicts via actual targets and candidate source identities. They are separate resources, not two independent physical witnesses. Use whole initial tag family in every subset cut. For a real deletion F write K_i(F)=sum_{z outside F} k_iz.

## 2. True opposite-rank copy repair

Lemma 166.1. On actual T=V minus F, select any family of tags with both endpoints retained, all mates distinct, and source-set disjoint from mate-set. Sources may repeat and use both signs. Define actual K_i^*(F) by the same tariff, using selected tags only with coefficient 1 (instead of p_j) in the two sums. Raise the opposite old price at t_i by any amount
    0 <= a_i <= [r^i_si (1-K_i^*(F))-r^i_ti]_+.
Keep all other price coordinates as before. Both resulting price vectors are genuinely feasible on T.

Proof. Test a real old-compatible packet J for one of the price vectors r. Focus on the selected tags for which r is the opposite price and whose t_i lies in J and a_i>0. Every s_i for an active tag is absent from J because s_i and t_i are actually incompatible in r. Remove all their distinct t_i from J. Make the actual s_i candidates for replacements, using indexed bookkeeping if several are the same physical label. Candidate i has value r_si; the kept original vertices have their old values. An opposite-incompatible pair of distinct candidates is a conflict, and two candidates with the SAME original label are also a conflict (the eventual packet cannot reuse an actual label). We will remove candidate indices and keep at most one copy of each actual label, so no fictitious vertex enters an actual packet.

For a conflicting candidate s_i and kept original vertex z, z is compatible with t_i in original J, incompatible with s_i, hence in D_i. Charge their smaller value to the first term of r_si K_i^* at i,z.
For two conflicting candidates i,j, if s_i is incompatible with t_j, then t_j belongs to D_i (t_j and t_i were distinct in J, and hence compatible); charge min(r_si,r_sj) to the second term for j at i,t_j. This covers the case of DUPLICATE s_i=s_j as well, since s_j incompatible with t_j. Otherwise they are distinct and s_i is compatible with t_j but incompatible with s_j, so s_i belongs to D_j. Charge min(r_si,r_sj) to the third term for i at j,s_i. Each per-tag summand charges at most one candidate pair, even when many candidates correspond to the same actual source. The chosen charge never uses a nonexistent adjacency and does not conflate first/second/third terms.

Remove the cheaper endpoint (candidate index or kept original) of each conflict and take the union of deletions. The remaining packet consists of distinct real labels with actual required sign. Its old weight is at least
    r(J)-sum_active r_ti+sum_active r_si-sum_active r_si K_i^*
    >=r(J)+sum_active a_i.
The old feasible packet bound is 1, proving the new price trial feasible. Other active tags with targets outside J do not change its weight. Distinct mates ensure at most one copy increment per endpoint in the whole selected family, and the proof is run independently for the second original vector. No graph edit, reference shift, substitute graph or virtual packet is used. QED.

## 3. Exact capacitated opposite-price law for arbitrary overlapping tags

Theorem 166.2. Assume the original (162.1) full fixed-reference comparison with 0<S<=1/2, T_F<=S m(F). Require the measured opposite-price gap on all desired tags,
    R_i=r^i_si/r^i_ti >=1+kappa, kappa>0.
Put theta_i=1-1/R_i>0. For every tag subset I and physical tester mask F,
    sum_{i in I} b_i <= (2+8S/kappa)m(F)
                    +sum_{i in I} (2 b_i/theta_i) K_i(F).       (166.1)
Therefore one actual law on all original tags and D_i has exact b_i tag rows, tester columns <=(2+8S/kappa)m_z and arcs <=(2b_i/theta_i) k_iz. Neither atom comparability nor disjoint pairs is needed.

Proof. Discard hit tags, charge sum b_i<=2m(F) by the two load inequalities. Expensive surviving tags with K_i(F)>theta_i/2 cost b_i<=(2 b_i/theta_i)K_i(F). For the remaining cheap family, use R165's random source/mate partition followed by independent selection of at most one eligible incoming tag per actual mate, of probability p_i. Each tag is eligible with probability 1/4. The choices have these exact probabilities conditional on the entire partition; tags with same mate cannot co-occur. On the selected family apply Lemma 166.1 with the maximal permitted increment a_i. Given a partition and eligible i selected, E[K_i^*(F)|partition,i selected]<=K_i(F) because each other tag with distinct mate is selected with probability at most p_j. Therefore
    E[a_i/r^i_ti |partition,i selected]
      >= R_i(theta_i-K_i(F))
      >= R_i theta_i/2 = (R_i-1)/2.
This compares actual deterministic price trials. Only increases occur, and mates are unique so each target changes on just one of the two prices. Bernoulli with exponent 1/S proves that the fixed-reference Gibbs partition excess times S is at least sum_selected m_ti a_i/r^i_ti. By (162.1) this is <=T_F for every realization. Average the inequalities: on cheap tags
    T_F >= (1/8)sum_cheap p_i m_ti (R_i-1)
         >= (kappa/8)sum_cheap b_i.
With T_F<=S m(F) this gives the cheap charge in (166.1). F=V trivial, F empty uses the full reference comparison. Adding hit and expensive charges proves the cut. In the actual bipartite tag/tester network, row supplies b_i, tester column capacities as stated, arc capacities 2 b_i k_iz/theta_i, this cut inequality is precisely the maxflow/mincut condition for saturating all rows. QED.

If f has source and mate unaries separately <=D m, take b=f/D and multiply the output by D, retaining EXACT full f-tag projection and giving arc cap 2 f_i k_iz/theta_i. Atom-paid unaries reduce as in R165 via R65 comparable atom bounds; no assumption that the proof itself restores arbitrary atomic histories.

## 4. Complementary price grades and precise limitation

R164–165's compatible-price first-term tariff is min(1,w_z/w_t); the new first term is min(1,r_z/r_s). On any fixed initial same-sign tag and original stock with a measured bound
    w_z r_z <= C w_s r_s
(e.g. product ratios of actual R65 original Gibbs with comparable old atom/reference ratios), it follows that r_z/r_s <=C w_s/w_z. For testers outside the entire tag endpoint stock, both augmentation sums vanish. Thus on such testers the product of the two first-term tariffs is at most min(1,C w_s/w_t), and their pointwise minimum <=sqrt(C w_s/w_t). This shows genuinely complementary control when compatible source/mate prices are very unequal and the opposite ratio gate holds.

There is NO theorem that the two full laws intersect with the pointwise minimum arc capacity: separate flow feasibility cannot be intersected edgewise. The abstract single-row/two-column example with row demand one, each column cap one, one law with arc caps (1,0) and the other with caps (0,1) already refutes that move. This is a flow counterexample to the inference, not an actual counterexample satisfying the optimizer. One may instead choose either valid mode for each entire original tag, apply the respective theorem to the two disjoint tag SUBFAMILIES, and add their column multipliers; this gives a genuine law with the chosen row mode, with no claimed edgewise minimum. Moreover even the pointwise minimum price tariff would not automatically achieve ordinary-prior native atom-power scale.

The exact missing step remains: force a true polynomial native product-capped law on the prescribed actual cofibers or a strict original score improvement when both price modes lack that capacity. This round adds a complementary OLD-rank receipt, not a proof of this remaining implication. General EH and Narrow-role width remain OPEN.

## 5. Audit

Finite repair test: 3,000 seeded arbitrary eight-vertex graphs; both signs; positive prices normalized by exhaustive true old homogeneous packets; real random deletion mask; distinct mates, possibly repeated sources; actual opposite-price copy increments permitted by Lemma 166.1. 1,678 samples had shared sources, 791 had distinct selected targets of a repeated same-sign source compatible in the opposite sign (duplicate-candidate conflict), and 2,870 increments were positive. Exhaustive retained-packet feasibility largest floating rounding excess 2.22e-16. This is a check of the finite lemma only. Analytic audit includes duplicate physical candidates (removed before testing actual packet), explicit separate charge for candidate/target and candidate/source conflicts, correct reference comparison (only original feasible prices raised), and conditional sampling across distinct actual mates only. No Lean or independent worker used.
