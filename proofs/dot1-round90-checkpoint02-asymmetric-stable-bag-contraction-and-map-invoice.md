# DOT-1 R90 CP02 — actual one-sided stable-bag contraction and reversible rank transport

**PROVEN.** Original R35 LOG; same actual physical owner. CP01 sources, R89 CP07. Rank and Hall lanes, coordinator generalization to stable bags. Strict Overlap OPEN.

## 1. Stable bag contraction with exact asymmetric deletion costs

Let S be an actual stable set containing representative z with |S|>=2, w=m(S), and let F=N(z) minus the intersection of N(a) over a in S. Then F disjoint S. Delete F and S minus {z}, move their old masses in S to z only, and normalize by w0=1-m(F). On the remaining actual graph, every neighbor of z was a neighbor of EVERY member of S; hence no unnormalized open row increases. Thus if w<=1/p the new sparse radius is <=1/(p w0). Otherwise use <=max(1/p,w)/w0, paying the additional xi w0 log(max(1,pw)) below.

Let 0<delta<1, d_b=min(u_b, sum_{a in S\{z}, a~b}u_a) for surviving b outside S (set zero if b has no such neighbor). Define u'_z=(1-delta)u(S)+delta u_z, u'_b=u_b-(1-delta)d_b. This is feasible. For any actual stable I of the survivor containing z, start with S union (I\{z}); the only conflicts are between S and I\{z}. For each b in I\{z}, remove either b or all its neighbors in S, whichever has smaller total original weight. The sum of removals is at most sum d_b even with overlaps. The physical surviving independent set has old weight at least u(S)+u(I\{z})-sum d_b, which is <=1. Mix this bound with true u(I)<=1 to obtain u'(I)<=1. If I misses z only decreases occur. Set v'_z=max_{a in S}v_a, others old; on every true clique containing z replace z by the maximizing a, possible because all surviving z-neighbors see all of S. This proves true clique feasibility.

In the new LOG score, the merge entropy loss before normalization is s w H(m_S), while stable log gain is at least w H(m_S)+w log(1-delta) by Gibbs/log-sum on the old u_a and u(S). Clique log gain nonnegative. By convexity of -log(1-(1-delta)k) on 0<=k<=1, outside stable debit is bounded by
    L_delta = log(1/delta) sum_{b surviving outside S} m_b d_b/u_b.
From original R35 Euler equation, before the merge the restriction deleting F loses at most
    -w0 t log w0 - xi (m(F)-pi_act(F)) <= s m(F)+xi pi_act(F)
in unnormalized LOG units. After the merge the same radius bound holds (except the explicitly paid extra atom if w>1/p). The proper comparison forces
    w0 eta+(1-s) w H(m_S)+w log(1-delta)
      <= L_delta+s m(F)+xi pi_act(F)+xi w0 log(max(1,pw)).
No use of min atom, no increase in radius from a hidden edited edge, no loss from deleting sources' weights twice. If w<=1/p and delta=m(S\{z})/(8w), then w log(1-delta)>=-m(S\{z})/7. In particular for actual nonadjacent a,z with m_a<=m_z this is
    (1-m(F))eta+(1-s)(m_a+m_z)h2(m_a/(m_a+m_z))-m_a/7
    <= log(8(m_a+m_z)/m_a) sum_{b in N(a)\N(z)} m_b min(1,u_a/u_b)
       + s m(F)+xi pi_act(F),
where F=N(z)\N(a). This excludes actual false twins without any positive mass comparability assumption. It pays increasing-row discrepancy only through actual deletion, avoiding the earlier blanket xi p m_a radius charge. A near-twin pair under an exterior-only metric need not satisfy this bound with small RHS: internal E discrepancies are still real.

Multiple disjoint pairs on a SINGLE true stable witness can be merged simultaneously: remove union of all F, not a sum; each original stable target set uses the same weighted Hall allocation with source capacities u_a and receiver capacities u_b, and each conflict consumes min price only once. The proof of the many-pair variant requires the sources and targets all be mutually nonadjacent; arbitrary pairs cannot be pooled under that assertion.

## 2. Arbitrary coherent physical map: original-price feasibility
Let f be any random actual map V→V (one JOINT random map, not a fictitious choice of separate pair marginals). For stable price u put g_z=E sum_{a:f(a)=z}u_a. Orient every actual positive source edge aa' once. Let 
    B_z=sum_{a→a'} min(u_a,u_a') Pr(f(a)=z, f(a')=z or f(a')z−).
For an actual stable I, start with f^-1(I), delete the cheaper source endpoint on every true source conflict. Remaining set actual stable; expected loss at most sum_{z in I}B_z, since conflicts under I have precisely the counted destination relation. Hence g(I)-B(I)<=1 for all actual I. By downward closure T=(g-B)_+ feasible (apply inequality to the subset of I with positive difference), U=(u+T)/2 positive feasible. Fixed-original-prior optimality yields
    E_m log[(1+g_z/u_z)/2] <= E_m log[1+min(B_z/u_z,g_z/u_z)].
Indeed the ratio (1+G)/(1+(G-b)_+)<=1+min(b,G), and U feasible. The clique version exchanges source sign and destination sign, using collision as a conflict in either version. This exact log invoice avoids any requirement that linearized atomic debits be uniformly bounded.

If the actual map has reversible marginals K_az=m_a Pr(f(a)=z)=K_za, put r_a=m_a/u_a. Then g_z/u_z=E_{a|z}(r_z/r_a); concavity of log and reversal symmetry give
    E_m log[(1+g_z/u_z)/2]
       >= sum_{a,z}K_az log cosh[(log r_z-log r_a)/2].
The linear derivative also gives
    (1/2) sum_{a,z} K_az(r_z/r_a+r_a/r_z-2) <= sum_z r_z B_z.
Both original sign inequalities can be added (same original prior; two independent feasible price optimizations). This establishes measurable price dispersion payment for any actual coherent reversible map; using a symmetric edge law alone does NOT control joint source conflict B.

## 3. Collective defect shortcut
For each actual map f, suppose every source conflict of the stable type above touches a physical defect set T_f and f is identity on T_f. For a stable I delete T_f∩I from preimage; its rank <=α_u(T_f), all remaining labels stable. Thus g(I)<=1+c with c=E α_u(T_f), and (u+g)/(2+c) feasible. The exact reversible log dispersion is bounded above by log(1+c/2), regardless of number of atomic faults. Clique mirror uses true ω_v defect.

R88 CP06 gives α_u(E)<= (1+o)t on its precise free-marker fixed-q canonical absence hypothesis, so any actual reversible exterior transport preserving all old positive edges outside E, fixing E, and exhibiting constant log dispersion would contradict original optimality. This is a new concrete global invoice, not a proof of such map from CP21's pairwise switches. Pinned no-Strict does not alone imply the free-marker CP06 hypothesis.

## 4. Gap
R89 guard-blocker x often sees a but is adjacent to the proposed destination z (a−z), so CP07 fold a→z gives NO distinguishing debit at x. The remaining original invoice includes *all* external rows, and the gain depends on original incidence price ratios. Need coherent many-label assignment or actual stable bag with sufficiently low asymmetric full-boundary bill. Neither follows from moment bounds on the selected two donors. Do not equate complete local guard-blocked rectangle with true whole-owner twins.
