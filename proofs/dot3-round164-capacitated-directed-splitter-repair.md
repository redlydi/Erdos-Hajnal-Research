# Round 164 — Capacitated directed splitter repair on the original carrier

**PROVEN price-sensitive arc-cap Hall theorem; Narrow-role width OPEN.** R162–163 established exact directed unary Hall. We now allow actual remaining directional splitters in the original comparison, and repair simultaneous transfers by a true weighted conflict cover. The resulting mincut theorem controls each individual splitter arc by its original compatible price, including an explicit mate-interaction term. This is stronger than union Hall; it is NOT the required ordinary-prior native product cap. The exact gap between the two caps is identified below.

Sync Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 e5530b63cbf6eca22da3f2036dec29ee2ba1fd34; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R162 (162.1), R163 (163.2)–(163.4), actual R64–R65 owner. No new agents, Codex or Lean.

## 1. Original graph and physical tariff

Let M be a family of pairwise vertex-disjoint actual oriented pairs i=(s_i,t_i) of chosen literal signs e_i. For each pair let w be the corresponding old compatible price (v for positive, u for negative). In any formula indexed by i, all w-values use that pair's price vector, even at exterior vertices.
Let D_i={z distinct from s_i,t_i: sign(s_i,z)=e_i and sign(t_i,z) differs from e_i}. Put b_i=min(m_si,m_ti).
For z in D_i define
    h_iz = min(1,w_z/w_ti)
           + 1_{z=s_j for another tag j of the SAME sign}
                          min(1,w_tj/w_ti).
Put h_iz=0 otherwise. The mate term is intentional: it pays conflicts between two simultaneously appended mates, not just conflicts with the original packet. All quantities are evaluated on original labels and original weights. For any actual deletion F let H_i(F)=sum_{z outside F} h_iz. Computing h on the whole initial family (including subsequently discarded tags) only overpays.

### Lemma 164.1 (robust simultaneous compatible-price transfer)
For any retained actual graph T=V minus F and any subfamily R of pairs with both endpoints retained, transfer an amount
    0 <= a_i <= w_ti max(0,1-H_i(F))
from t_i to s_i on its compatible price vector. Both resulting price vectors are simultaneously unit feasible on T.

Proof. Test one sign, any true compatible packet J in T. Consider only active tags of this sign with a_i>0, s_i in J and t_i not in J. Append their distinct missing mates as candidates, forming a real vertex set L. The original J has no conflict edges. Each conflicting candidate–original pair (t_i,z) has z in D_i, since s_i is compatible with every original label, including the case z=s_i (then no conflict). Charge min(w_ti,w_z) to the FIRST term of w_ti h_iz.

For a conflicting candidate pair t_i,t_j, if t_i is incompatible with s_j, then s_j belongs to D_i (s_i,s_j are both in J). Charge min(w_ti,w_tj) to the SECOND term of w_ti h_{i,s_j}. Otherwise t_i belongs to D_j: it is compatible with s_j and incompatible with t_j. Charge min(w_ti,w_tj) to the first term of w_tj h_{j,t_i}. In this latter case t_i is not in J and hence that first term was NOT already charged for an original–candidate conflict. Each charged term is used at most once: original conflicts determine their ordered pair uniquely, and a second term or candidate-only first term determines its two candidate tags uniquely. No other conflicts exist.

Delete the cheaper endpoint of EACH conflict edge, taking the union of deletions. The resulting actual compatible set has old weight at least
    w(J)+sum_active w_ti - sum_active w_ti H_i(F)
    >= w(J)+sum_active a_i.
Its old weight is at most 1. The transferred value of J is no larger than this bound, because pairs entirely in J cancel and mate-only transfers decrease weight. This proves feasibility for the tested sign; test the other sign independently using its own old price. A given label participates in at most one transfer. No graph edit, fictitious mate or external measure is used. QED.

## 2. Capacitated Hall without a reference shift

Assume original fixed-reference Gibbs comparison (162.1), 0<S<=1/2, and the canonical occupancy direction on each tag:
    m_si/w_si >= m_ti/w_ti.
For every tag subset I and every actual tester mask F (not necessarily the union of D_i), we have the exact cut bound
    sum_{i in I} b_i <= (1+8S) m(F)
                       + 2 sum_{i in I} b_i sum_{z outside F} h_iz.   (164.1)
In particular a SINGLE actual directed law has exact rows b_i, tester columns <=(1+8S)m_z, AND individual arcs <=2 b_i h_iz.

Proof. Discard tags hit by F, paying their b-mass at most m(F) by disjointness. For remaining tags with H_i(F)>1/2 charge b_i<=2b_i H_i(F). For all remaining cheap tags simultaneously transfer a_i=w_ti/2 by Lemma 164.1. Put q=1/S>=2. Their old Gibbs partition gains are
    m_si[(1+w_ti/(2w_si))^q-1] + m_ti[(1/2)^q-1]
    >= m_ti[q/2+2^(-q)-1] >= m_ti q/8.
The first inequality is Bernoulli and the canonical direction. The second follows since 3q/8-1+2^(-q) is zero at 2 and has positive derivative thereafter. By (162.1), multiplying total partition gain by S shows sum_cheap m_ti/8<=T_F<=S m(F). In particular sum_cheap b_i<=8S m(F). This applies also to F empty via full fixed-reference comparison; F=V is trivial. Summing the disjoint charges proves (164.1).

In a literal finite flow network place source capacities b_i at tags, tester-to-sink capacities (1+8S)m_z, tag–tester capacities 2 b_i h_iz (zero off D_i). Every cut is specified by tag subset I and tester subset F on the source side, and its capacity is total b minus b(I) plus the right side of (164.1). Hence maxflow/mincut supplies total b, saturating each row. This is an actual jointly funded signed triple distribution (after normalization), not a claim that arbitrary separately selected witnesses may be combined.

## 3. Wider measured-direction gate with full variable reference

The R163 measured gate also admits true individual arc caps. Assume the original hypotheses and constants gamma, Delta, C_T, E,c,xi of R163, including Delta<=1/2. Suppose each desired orientation satisfies (163.5) with margin g>0:
    r_i log(1+z_i) >= E r_i log(1+m_ti/m_si)+(3c Delta^2+g)m_ti,
where r_i=m_si+m_ti and z_i=w_ti/w_si (this scalar z_i is not a tester label).
Set
    d_i=max(2, 4 r_i z_i/[g m_ti(1+z_i)]),
    g'=g/2,
    B0=min(gamma/2,1/2,g'/(4 C_T xi)),
    L=max(1/B0,1+2S/g',4S/(g' B0)).
Assume each mate atom <= B0/2 as in R163. Then for EVERY I,F,
    sum_{i in I} b_i <= L m(F) + sum_{i in I} d_i b_i H_i(F).       (164.2)
Thus a single actual law has rows b_i, old columns <=L m_z, and arcs <= d_i b_i h_iz.

Proof. Discard hit tags as above. Charge every surviving tag with d_i H_i(F)>1 to the last term. For cheap tags use transfer a_i=(1-H_i(F))w_ti, legal by Lemma 164.1 because H_i<=1/2. Delete each actual mate and move its original m and lambda to its surviving source exactly as in R163. The old score expansion and radius Taylor estimate are IDENTICAL to (163.2)–(163.4), except that log(1+z_i) is replaced by log(1+(1-H_i)z_i). The mate's remaining old compatible price is removed by actual vertex deletion, not by an infeasible transfer. The substitution costs at most
    r_i[-log(1-H_i z_i/(1+z_i))] <= 2 r_i H_i z_i/(1+z_i)
                                  <= g m_ti/2.
So the compensated inequality has remaining margin g'. For m(F)>=B0 all b<=1<=m(F)/B0. Otherwise, when total cheap mate mass B<=B0, (163.4) gives g' B<=S m(F)+C_T xi B(m(F)+B)<=S m(F)+(g'/2)B. When B>B0, the same actual F and greedy subfamily with B' in [B0/2,B0] give m(F)>=g' B0/(4S). This proves (164.2) with the stated L after hit tags and costly tags are included. Empty cheap family is immediate; no need to evaluate the radius at an empty retained graph. The flow argument is exactly section 2 with changed arc and column caps. QED.

## 4. Price cap versus required native cap

For both theorems any given weak tag law f_i bounded by D m_si^(1-a) and D m_ti^(1-a), 0<=a<1, has an EXACT f-tag projection by multiplying each flow row by f_i/b_i. Under R65 c1/n<=m<=C1/n the old tester unary cap becomes L D(C1/c1)^a m_z^(1-a), where L is the column constant in the relevant theorem. The arc cap becomes respectively 2 f_i h_iz or d_i f_i h_iz.

The first component of h is precisely w_z/max(w_ti,w_z), not m_z/max(w_ti,w_z). If z is itself a source of another same-sign pair, even the mate component must be paid. E.g. if for all pertinent tester labels w_z<=J m_z and corresponding mates obey w_tj<=K w_z, K>=1, then h_iz <=(1+K) J m_z/max(w_ti,w_z), by monotonicity of min and the ratio bound. This yields product-type arc domination in this additional measured regime. No uniform polynomial bound for J or K follows here from the full owner, and no eligibility in a specified opposite bank follows from these splitter signs. In particular do NOT call either arc cap a native G(C) cap.

The improvement over R162–163 is a genuine extra edge-cap constraint against every partial tester cut F, not just an old union-neighborhood Hall estimate. The same proof allows nonzero physical defects and explicitly accounts for mate interactions, while both price vectors remain feasible on one original carrier. The next missing implication is **ordinary-prior native cap (and prescribed cofiber eligibility) from this old-price capacitated law, or a full original score contradiction from that disparity**. Narrow-role width and general EH remain OPEN.

## 5. Audit

Finite arithmetic/feasibility test: 3,000 seeded arbitrary eight-vertex graphs with three disjoint oriented real pairs, random positive feasible compatible prices (normalized by actual maximum compatible packet weight), random actual deletion, both signs separately. Exhaustively checked every retained compatible packet after transfers w_t max(0,1-H). 6,000 tests, 3,248 positive transfers; largest feasibility excess 2.22e-16 (floating-point rounding). This tests Lemma 164.1 only, not the existence of the hard optimizer or universal EH. Analytic audit checks the two distinct sorts of mate–mate charge; a first term cannot pay both an original and candidate-only label since these are disjoint; all gain sums use true disjoint pairs, all mask charges use the actual F once, and the R163 comparison retains only genuinely surviving source labels. No independent worker or Lean check claimed.
