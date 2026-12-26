# R250d — Exact conditional incidence interface from physical edge and motif junction trees

**PROVED, independent analytic audit PASS. PARTIAL for general cyclic consistency and EH.** Bridges actual forest/junction-tree composition to R250c arbitrary occupied-profile substitution, without imposing all one-coordinate conditional caps separately. Parent 0c74c4d9d76f1b0f81bea035b88d7461861b6f6b. Actual Astra 6.2 MAX worker r249_debt_audit independently audited both cases, coefficients, legal sublaw and separator argument. No Lean. Uses original m,u,v,K,s, unchanged actual signed edges. Synchronization: Dot1 R126 CP01/02 5ab77e34db6ea04dfffe7308f355284033833e28; Dot2 R109 CP01/02 0e575f3d1ce5736d15362c9dd3422fbd6e2230ca; Astra CP42 5fc24a5cfca968db4c0cf05554d88ad79b26578a; Grok 02608ab3b22116892de8d1c510f055d47477b3f9. In particular use CORRECTED Dot2 R109 CP01 opposite-corner ordinary vs alternative Hall-edge native caps, NOT the superseded claim that all four are ordinary.

## 1. Actual tree of native edges, every incidence cap on one law

Let T be fixed finite tree of r>=2 roles. For each adjacent i,j there is one actual probability pair law F_ij on true required sign (and prescribed real role banks) with exact shared vertex marginal mu_i at i and mu_j at j. Require original native cap

    F_ij(a,b)<=C m_a m_b/max(w^{ij}_a,w^{ij}_b),

where w^{ij} is original u or v for corresponding conflict sign, C<=p^C0. Edges may request different signs. No independence of original edges is assumed. The actual tree-glued law P exists by exact shared marginals (sample from root then true conditional kernels). Its joint point density on positive marginal labels equals

    P(q)=prod_{ij edge}F_ij(q_i,q_j) /
                        prod_i mu_i(q_i)^(deg(i)-1).

This law is not presumed legal on untested chords, guards, or collision constraints.

For fixed exponent D, filter out any actual q_i with mu_i(q_i)<p^-D m_qi, losing at most r p^-D in the genuine P (each mu_i is exact marginal; union bound). Then retain any actual sign/collision/guard legal subevent, or any dominated sublaw, of polynomial mass W>=p^-B. If the legal sublaw was given before trimming, choose D>B+desired precision+3 and the trim loss there is also <=r p^-D=o(W). Do not renormalize upward; if needed a normalized output costs only 1/W polynomial factor.

For each tested role i, delete it from the index tree. Every actual connected component adjacent at j has its true normalized marginal law Q_j (from the original glued tree). Via exact factorization,

    P(q)= [prod_{j adjacent i} Q_j(q_component(j))] *
          [prod_{j adjacent i} F_ij(q_i,q_j)/mu_j(q_j)]
          /mu_i(q_i)^(deg(i)-1).

The bracket of component laws is a true probability ceiling lambda_i(q_-i) because the index components are disjoint. On retained good roles,

    F_ij(q_i,q_j)/mu_j(q_j)
        <= C p^D m_qi/w^{ij}_qi
        <= C p^D K^-1 m_qi^(1-s),

by the original singleton floor u_x v_x>=K m_x^s and prices<=1. Also mu_i(q_i)>=p^-D m_qi. Therefore, writing d_i=deg(i),

    P_legal(q) <= C^{d_i} p^{D(2d_i-1)} K^{-d_i}
                   lambda_i(q_-i) m_qi^(1-d_i s).            (250d.1)

This is exactly R250c measured one-coordinate interface at EVERY role. Works with arbitrarily unequal atom ages and global chronology. Conditional on genuine h, use its own exact tree laws and integrate against the actual outer prior lambda_h, yielding lambda_i(h,q_-i)=lambda_h prod Q_j^h of total<=1, assuming uniform cap constants. For r=1 an initial root cap must be supplied separately.

Thus a true native edge tree and ANY polynomial-mass legal simultaneous return/chord sublaw feed R250c directly. It does not assert such return sublaw exists, rather shows that additional arbitrary fixed-many occupied-bank motif replay and cross-native accounting do not lose width after it exists.

## 2. Arbitrary multi-vertex separators, same conclusion

Let actual motif bags B indexed by a fixed tree satisfy running intersection (bags containing any role i form a connected subtree T_i). Actual local bag probability laws M_B on genuine labels share EXACT separator laws mu_S on each common separator S. Glue by disintegration along this tree; P is actual joint law on role labels, with exact bag and separator projections. Assume each bag enjoys inverse-charge-on-any-role full cap, for each i in B:

    M_B(q_B) <= C m_qi^(1-d_Bi s) prod_{a in B\{i}} m_qa,     (250d.2)

with d_Bi fixed, C polynomial. This is provided for common-band motifs by R250b, not from arbitrary proper-face AP caps. Actual local probabilities/finite configuration may be conditional on a common history with uniform constants.

Trim actual histories whenever a separator assignment has mu_S(q_S)<p^-D prod_{a in S}m_qa. The original P mass of each such event is <=p^-D because the separator marginal is exact and sum of product m<=1, even if physical role label assignments overlap. Use union over fixed separator count. Any genuine legal sublaw retains polynomial mass after deep enough trim.

Fix i. Let U_i be union of bags in T_i. Its actual marginal factorizes as product of these local M_B divided by separator mu_S on internal subtree edges. On retained assignments use (250d.2) with inverse power on i and the trimmed separator lower bounds. Running intersection implies for EACH role a in U_i the exact count #bags containing a minus #internal separator edges containing a is one, since intersection of the connected bag subtrees for i and a is connected. Thus

    P_Ui(q_Ui) <= C^{|T_i|} p^{D(|T_i|-1)}
             m_qi^(1-s sum_{B in T_i} d_Bi)
             prod_{a in U_i\{i}}m_qa                        (250d.3)

on these retained labels. Off-subtree components have boundary separators inside U_i NOT containing i (else they belong to T_i), and their remaining index roles are disjoint by running intersection. The exact actual conditional extension kernels off the core depend only on boundary labels already in U_i\{i}; no access to q_i is needed. Multiply their normalized laws with prod_{a in U_i\{i}}m_qa to obtain a genuine subprobability lambda_i(q_-i); summing first off-subtree conditional variables then core product m proves total<=1. Impossible assignments may receive zero or any normalized continuation without affecting valid records. Factorization of actual P and (250d.3) yields the full conditional incidence cap for every role simultaneously. Any retained legal sublaw inherits it. Conditional outer history handled as §1.

This proves precise multi-role motif tree interface to R250c, even with arbitrary separator overlaps, once a genuine common master law exists. It pays each shared coordinate exactly once in the incidence reference, avoids a divergent product of atom-power factors, and does not infer a common measure from cyclically consistent local marginals.

## 3. Handoff and remaining exact gap

R250, R250b, R250c and this interface now give: paid native tree edges or paid motif bag tree with true interaction law -> every conditional role cap on a polynomial legal event -> full arbitrary occupied-role substitution with all physical signs, all-face AP and old cross-role native caps at arbitrary ages. The legal event filtering can include any finite number of actual foreign signs and injectivity conditions, but must have PROVED polynomial mass. This is exactly where R49 one-lap return and the unoccupied mixed-word bank problems remain open. Neither original-rank optimizer nor H-freeness has been shown to force that event on a requested cyclic system; no general EH claim.

This is an independently checked handoff to Dot1 and Dot2 for attaching actual paid root/marker/apex histories and repeating motifs. A tree of true common separator laws is not a solution to arbitrary cyclic gluing; no silently assumed outer master law.
