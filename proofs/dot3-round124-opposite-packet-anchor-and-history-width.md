# Round 124 — Opposite old-packet anchor gluing, overlap charge and exact packet-density obstruction

**PARTIAL / Narrow-role width OPEN.** R123 supplies genuinely distinct same-sign records if there is measured old compatible occupancy on a prescribed cut. Here we permit both signs at one actual anchor, overlapping fixed role banks, and arbitrary anchor-dependent literal masks. One shared law controls all old-price projections, with an additional collision-moment estimate that does not require each occupancy to exceed the largest permitted receiver price. We also obtain an exact impossibility theorem for paying the entire opposite-packet pair by an atom-power density cap. This identifies a necessary distinction between controlling physical RECORD projections and controlling the much larger packet-level coupling. The native cap itself is not derived.

Synchronized HEADs, other branches unchanged: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 290f31b8fb9e7acab380ddcf9f6a54bbcbc969f7, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: actual old saturated laws, R123 hard high-price tail, Dot2 R53 common old-packet minimax (which concerns one rank), R114 original deletion bills. No new agents or Lean.

## 1. The canonical simultaneous anchor law is exact

Use the original actual graph, positive prior m, feasible stable/clique weights u,v and genuine saturated old packet probability laws lambda_-,lambda_+:
    u_x Pr_lambda-(x in S)=m_x,
    v_x Pr_lambda+(x in C)=m_x,
    u(S)=v(C)=1 on support.
Any real stable S and clique C intersect in at most one label. Under product lambda_- x lambda_+, the event S intersect C={x} has mass
    b_x=m_x^2/(u_x v_x).                                 (124.1)
These events are mutually disjoint. They do not have to exhaust the product probability.

Sample x with its original probability m_x. Given x, sample independently S and C from their respective original packet laws conditioned to contain that actual x. This independence is explicitly a CONSTRUCTION, not an assertion about a preexisting motif system. The resulting Q on (x,S,C) satisfies
    Q(x,S,C)=1_{S intersect C={x}} lambda_-(S)lambda_+(C)
                    u_x v_x/m_x.                        (124.2)
The two packet marginals are EXACTLY the original laws. For example, summing over actual C containing each fixed x in S gives lambda_-(S) sum_{x in S} u_x=lambda_-(S). Similarly for C. The common anchor identity is automatic and physical. No other stable-clique label collision can occur even if the role banks overlap.

## 2. Simultaneous signed role placement with measured compatible outside gaps

Let B be an actual stock of anchors, c=m(B), and fix any finite number of named receiver roles i=1,...,r, each with a sign e_i in {0,1}, original actual bank Y_i (banks may overlap), and an arbitrary actual mask E_i(x) subset Y_i minus {x}, consisting ONLY of labels with literal adjacency sign e_i to x. Such a mask may already enforce all other fixed guard pins. Write w_i=u for e_i=0 and v for e_i=1, and for each x in B assume
    1-max{w_i(J): J an actual compatible packet through x,
                    J disjoint from E_i(x)} >= kappa_i > 0.      (124.3)
All kappa_i <=1; these are measured true original rank gaps, NOT consequences of a weak input law. By deleting its E_i(x) labels, every original saturated compatible packet through x has w_i(J intersect E_i(x))>=kappa_i. This statement refers to EVERY such packet, so multiple role demands can be met on one packet without a probabilistic independence hypothesis.

Choose price thresholds t_-,t_+ in (0,1]; let F_e be all labels of the union of the Y_i of sign e with corresponding w_e>t_e, and h_e=m(F_e). Drop from Q pairs where the corresponding sign packet meets F_e. By the exact original packet marginals the discarded probability is <=h_-/t_-+h_+/t_+. Use only anchors in B.

**Theorem 124.2 (real signed packet records).** There is an actual sublaw P on (x,y_1,...,y_r), all labels distinct, x in B, y_i in E_i(x) minus F_{e_i}, with every stipulated anchor sign and every WITHIN-sign pair sign literal. Opposite-sign cross pairs are not prescribed by this theorem. For each sign choose an order of its roles, write j_i for the number of earlier roles of the same sign. Then
    |P| >= [c-h_-/t_- - h_+/t_+]_+
                    prod_i [kappa_i-j_i t_{e_i}]_+.       (124.4)

Proof. For each retained (x,S,C), give a legal ordered injective list y_i the product weight prod_i w_i(y_i), multiplied by Q. For a same-sign role the earlier chosen labels remove at most j_i t_e of the available weight in its real mask inside the single true sign packet. The other-sign roles cannot remove any label there: S and C intersect exactly at x, which all masks exclude. Weighted sequential summation yields the product bound (with zero if any lower factor is nonpositive). Sum over retained original anchor law. This constructs a genuine sublaw (total mass <=1 because the sum of weights for any role within its sign packet is <=1). All mask pins and intra-packet signs follow from support; labels are injective. For the best lower bound within each sign sort kappa_i in increasing order: exchanging an adjacent inversion only increases the product of the two untruncated positive factors, and never decreases the truncated product. QED.

There is an alternative, useful when roles are very narrow compared to a global light-price threshold. Do NOT discard any packets and initially permit same-sign repetitions in the list. Define A_ij=union over x in B of E_i(x) intersect E_j(x) for two distinct roles with the SAME sign. After constructing that list law reject all collisions. Then the resulting true injective sublaw has
    |P| >= c prod_i kappa_i
              - sum_{i<j:e_i=e_j} sum_{z in A_ij} m_z w_i(z).
                                                               (124.5)
Use zero if the right side is negative. Indeed the unconstrained list mass on each true anchor is >=prod kappa_i. The mass with the same actual label z in roles i,j is at most w_i(z)^2 times the probability its sign packet contains z, because all other free role weight sums are <=1. That probability in Q is exactly m_z/w_i(z), so the bad mass is <=m_z w_i(z). No opposite-sign collision is possible. This is a union upper bound on the actual repeated-label loss, not an independent collision assumption. The exact finer collision charge for this pair of roles is at most
    sum_J lambda_e(J) sum_{z in J} w_e(z)^2
                  sum_{x in J intersect B}
                    w_e(x) 1_{z in E_i(x) intersect E_j(x)}.
It follows by using the exact (x,J) marginal before summing the other role slots. Thus (124.5) also applies with the smaller actual charge in place of each coarse sum. With all atoms <=a, R123.1 bounds the coarse term by
    t_e m(A_ij)+E(a,t_e).
In particular disjoint same-sign masks have ZERO collision cost irrespective of their absolute width. When mask overlap is genuinely small, (124.5) need not require kappa_i>t_e. Large overlap at very small gap can still be a genuine Hall obstacle; no universal positivity is asserted.

## 3. Every projection is controlled on the original labels

For either version of P, projections cannot increase after throwing away additional real records. In a projection let L be the set of fixed receiver positions, and T=prod_{i in L} w_i(z_i) (empty product one). For an ANCHOR-FREE nonempty projection the cap is
    P_L(z_L) <= min_{i in L} (m_{z_i} T/w_i(z_i)).        (124.6)
This includes projections involving BOTH signs. For an anchored projection at x, all the following ceilings hold:
    P_{x,L}(x,z_L) <= m_x T,
    P_{x,L}(x,z_L) <= w_e(x) m_{z_i} T/w_i(z_i)
                                              (i in L, e=e_i),
    P_{x,L}(x,z_L) <= (u_x v_x/m_x)
              m_{z_i} m_{z_j} T/(u_{z_i} v_{z_j})
                              (i,j in L, e_i=0,e_j=1).   (124.7)
Take the minimum of the applicable ceilings. Unlike a product of independent endpoint marginal laws, these all refer to the SAME physical record law. To see (124.6), after fixing the receiver labels the total free-slot weight sum inside each (S,C) is <=1; the fixed product T times the probability of including any specified receiver in its original sign packet bounds the projection. For (124.7) the first cap follows from Q_x=m; the second from Q(x,J)=w_e(x)lambda_e(J) 1_{x in J}; the last from (124.2) or from the explicitly constructed conditional independent packets through x. All caps also hold when actual masks are anchor dependent or outside guards are fixed, since they only shrink admissibility. This uses no transfer to a locally reoptimized rank.

If a prescribed template also fixes cross signs between opposite-sign roles, reject records violating any of those actual signs. An explicit sufficient mass budget is the sum over such pairs (i,j) of
    sum_{a in Y_i,b in Y_j, bad literal sign}
       min(m_a w_j(b),m_b w_i(a)).
It follows from (124.6) and union bound; the exact measured P-pair bad mass is a sharper bill. If this total is strictly below either positive lower bound above, a true fully signed record remains with that positive difference and all caps. The bound is NOT known to be small in general from the original owner. The projection bounds are old-price caps, NOT the R62 atom-power/native product caps; no assertion that a particular arbitrary H is obtained.

## 4. Sharp barrier to paying the full packet pair density — even with exact shared anchor

It is tempting to first fund the WHOLE pair of opposite old packets with only an atom-power density blow-up, and then project to receiver labels. The hard singleton floor gives a rigorous obstruction to precisely that approach.

Given any function D_x>=0 and anchor ceiling rho_x>=0, consider sublaws M on actual packets (S,C) whose intersection is a singleton x, subject to M(anchor=x)<=rho_x and pointwise
    M(S,C)<=D_x lambda_-(S)lambda_+(C).
The exact optimum mass, with only these two restrictions, is
    max |M| = sum_x min(rho_x, D_x b_x),                 (124.8)
where b_x is (124.1). Necessity follows by summing in the disjoint intersection cells. Sufficiency follows by taking on each such cell the fixed constant multiple min(D_x,rho_x/b_x) of the actual product law (omit zero denominator). If rho<=m, the maximizing construction is pointwise <=Q, so BOTH original packet marginal caps are ALSO satisfied; no extra loss is needed. This is an exact joint mass formula for arbitrary atom ages.

Under the original hard singleton floor u_x v_x>=K m_x^s and m_x<=a on an anchor stock B, for any fixed constants A,d>=0 an atom-power packet density constraint D_x<=p^A m_x^(-ds) implies
    |M| <= p^A K^-1 sum_{x in B} m_x^(2-(d+1)s)
         <= p^A K^-1 a^(1-(d+1)s) m(B)                  (124.9)
when (d+1)s<1. Hence at the hard scales a<=p^(-(1-o(1))/s), xi,s->0 and K=exp(-xi)p^-xi, this is at most p^(-omega(1)) times m(B). It fails to give polynomial aggregate width even if no required receiver masks or cross signs are imposed. The conclusion is valid for EVERY actual full hard owner if it exists. It is not a counterexample to narrow-role width: the physical record projections can be far smaller than whole packet density. It shows a necessary limitation of using whole-packet density as a proxy for the target native budget. In particular (124.7)'s possibly huge factor u_x v_x/m_x is not an algebraic error that could be removed merely by optimizing an alternative same-anchor packet coupling under a comparable pointwise packet ceiling.

There is also an exact information certificate. For any probability law M on actual intersecting packet pairs with anchor marginal sigma, the anchor is determined by the pair, and KL chain rule on the disjoint intersection cells gives
    D(M || lambda_- x lambda_+)
      = D(sigma || m)+ E_sigma log(u_x v_x/m_x)
        + E_sigma D(M_{S,C|x} ||
                         lambda_-|x x lambda_+|x).        (124.10)
Here x in a conditional law denotes the same actual label; all reference packets have positive support when the KL is finite. Thus Q (or its canonical sigma-reweighting) uniquely minimizes the last nonnegative term for fixed sigma. In particular at the exact original prior this canonical pair law has original marginals and mutual information
    I_Q(S;C)= E_m log(uv/m)
            =(1-s)H(m)-xi log p+eta
in the original stationary hard score notation eta=s H(m)+E_m log uv+xi log p. This is an exact old-price calculation, not a local entropy replacement. More generally the lower bound logK+(1-s)log(1/a) applies to E_sigma log(uv/m) for any sigma supported on the actual fine stock. No choice of a more clever coupling can eliminate this packet-level information cost. To get native width, one must pay actual record projections directly or obtain a strict score improvement; attempting to couple WHOLE packets with only the desired physical-record density budget is ruled out.

## 5. Audit and first remaining implication

The new lower bounds (124.4),(124.5) are for actual common signed-anchor records with multiple overlapping narrow masks. R123 has a single compatible sign; here the sign-packet intersection property prevents all opposite-sign collisions without needing disjoint role banks. Moment collision accounting avoids requiring large relative gap in low-overlap masks. Dot2 R53's common availability concerns one sign's shared packet, whereas (124.8)–(124.10) concern the actual two-sign coupling and its exact unavoidable density cost. We do not confuse it with cyclic/mixed full-pattern closure.

Finite deterministic JS checks on real complete multipartite fixtures, whose old u,v, m and saturated laws are explicit products (part probabilities v and within-part probabilities u): 140 graphs, 25,145 actual opposite packet pairs, 9,985 exact marginal/intersection comparisons, 140 exact density-clipping optima, 140 KL identities; variable true adjacency masks and 1–2 roles of each sign gave 28,915 actual injective records, 127,781 projection-cap comparisons and 140 mass bounds (27 strictly positive certified lower bounds). A separate actual repeated-label list audit on 160 multipartite fixtures checked 320 fine and 320 coarse pair collision charges and 160 resulting mass comparisons (these particular random fine-bill lower bounds were nonpositive). Explicit nonvacuous example: a complete 3-partite graph with 3 labels per part, uniform m=1/9, u=v=1/3. At each anchor x the two negative masks are its two distinct other same-part labels, and the two positive masks are the two other whole parts. All four occupancy gaps equal 1/3, the same-sign masks are disjoint at each anchor, and the exact fine collision bill is zero. The actual four-receiver mass is exactly 3^(-4)=1/81, although the (124.4) lower bound with t=2/3 is zero. The collision moment proof is a direct finite union measure calculation. These tests are not full optimizer examples, and no Lean/independent worker was used.

First missing implication remains: from genuine weak prescribed-sign supply on the specified cofiber of a full fixed-H hard optimizer, force a polynomial product-arc-cap sublaw (R62 G(C) or the weaker R78 gate) or a strict score violation. Even if compatible gaps are given, neither (124.6) nor (124.7) forces the desired native tariffs, and (124.9) eliminates one possible packet-level density shortcut. Arbitrarily prescribed narrow masks need not have (124.3). Narrow-role width OPEN; general EH OPEN.
