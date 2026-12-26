# R226b — Fractional physical independent coverage of flexible wrong endpoints; all mandatory representative errors paid for free at the same entropy threshold

PROVEN strengthened R226 collapse criterion and exact finite dual identifying a specific rank obstruction to profitable multi-bank contraction. PARTIAL for EH. Unlike R226 (226.3), no relative defect bound is needed for ANY mandatory representative hit, and we can mix actual conflict orientations rather than optimize one. This follows using the state mixtures already proven in R226.

Parent 5b2dc963d1360ba6eddd24b83e27efc92c43cb1c. Other branches unchanged from R226's verified synchronization. No new agents, no Lean. All original-score claims concern R219 ENERGY.

## 1. True flexible-conflict graph on nonrepresentative labels

Take the actual homogeneous-cell partition of R226 §4 and an independently sampled actual representative assignment r. For one rank sign take I_i=C_i for summing cells (stable cells for stable weights, complete cells for clique weights), and I_j={r_j} for nonsumming cells. For a summing cell put C_i'=C_i minus {r_i}, g_i=w(C_i') with its actual original sign-price w. Omit empty C_i' from the following coverage game. Define the finite graph F_r of flexible conflicts on the disjoint union of C_i' for summing cells: an edge xy with x in C_i', y in C_j' exists exactly when i!=j, r_i,r_j are compatible in the sign and x,y conflict in the original graph. No virtual pair; every edge is an actual wrong endpoint pair with both endpoints retained as physical labels. F_r has no edges within a C_i'. It is generally only a subgraph of the appropriate signed original graph, not necessarily an induced H-free graph. One must not apply a hereditary-class theorem to this masked graph without proof.

Define the exact simultaneous independent-coverage value
   theta_r = max_{P law on actual independent sets A of F_r}
                  min_{i:g_i>0} E_P[w(A intersect C_i')]/g_i.       (226b.1)
If there are no such cells set theta_r=1. This is a finite LP, an actual law on subsets of genuine labels, not a purported joint induced-motif embedding. If there are k active cells, selecting one whole C_i' uniformly gives theta_r>=1/k>0; no independence between cells is used. It is at most 1.

## 2. Exact dual and orientation repair with shared charges

The dual of (226b.1) is
   theta_r = min_{lambda_i>=0, sum lambda_i=1}
                max_{A independent in F_r} sum_i lambda_i w(A intersect C_i')/g_i.
                                                               (226b.2)
This is simply finite minimax of the matrix with rows independent sets and columns active cells, payoff w(A intersect C_i')/g_i. The simplex is compact and nonempty. Every rank quantity in this formula is the original w restricted to actual labels, with the displayed normalization; the chosen lambda is a new DUAL FIELD for this game, not a proof of an original optimizer on F_r.

Choose a maximizing law in (226b.1). For each realized A, its complement in F_r is an actual vertex cover. Orient every flexible conflict toward a label in that cover (at least one such endpoint exists). All other conflict orientations involving a representative can be directed toward that representative, including any summing-cell representative that is itself in an expanded packet. All mandatory old-to-new receiver hits are at representatives by definition. Exterior labels have only their own original receiver capacity. Therefore in FULL activation, for a summing group i the label-level charge (226.1) is bounded by the original w(r_i) plus the total original w of cover labels in C_i':
   b_{r_i}(A) <= w(r_i)+w(C_i' minus A).
The same actual label r_i, even when it belongs to its expansion, is charged at most once. Averaging over the one independent-set law gives
   E_A b_{r_i}(A) <= w(r_i)+(1-theta_r)g_i.                  (226b.3)
This is simultaneously valid for every summing cell in the given sign, including arbitrarily overlapping conflict neighborhoods. No restriction on how many mandatory arcs hit a representative, nor on summing packet cross-compatibility, is imposed. Nonsumming representatives and exterior labels have charges <=their original w, by the group cap.

For each sign mix its full-activation orientation law with probability 1/2, empty activation with probability 1/2. The actual representative graph is unchanged; all mixture price vectors are feasible by R226. At a summing representative,
   w'_r=w_r+(g_i-E b_r)/2 >= (w_r+theta_r g_i)/2>0;
at all other labels w'_z>=w_z/2>0. This proves an unconditional quantitative price receipt in terms of the EXACT flexible coverage LP. The laws for the two signs yield two genuine feasible prices on the SAME realized Q; no inference of common witnesses for those rank packets.

## 3. Strengthened strict original entropy payment

Use full R219 ENERGY owner, original positive m,u,v, eta>0 and d=1/p as R226. As before c_i=m(C_i), H_*=sum c_i H(m restricted / c_i), Cmax=max c_i and lambda0=1-s+tau-xi Cmax/d. For each r, sign sigma let theta_r^sigma be (226b.1), and write theta_i(r)=theta_r^sum for each cell.
Log-sum with coefficient 1/2 for w_r and theta_i(r)/2 for each other label gives on the summing sign
   c_i log(w'_r) - sum_{x in C_i}m_x log w_x
       >= c_i H(rho_i)-c_i log2+(c_i-m_r)log theta_i(r).
On the nonsumming sign the unchanged old price before discount averages to exactly the original log prices, and the discount costs at most c_i log2. Both exterior prices cost at most 2m(O)log2. Combining simultaneous actual feasibility, the entropy/energy identities of R224, and E_+<=Cmax H_*, R_Delta<=H_* for homogeneous cells yields the universal original-owner necessity
   eta+lambda0 H_* <= 2 log 2 +
               E_r sum_i (c_i-m_{r_i}) log(1/theta_i(r)).      (226b.4)

This is the SAME constant threshold as (226.5), but the earlier pointwise relative defect bound has disappeared. Only flexible wrong labels, not mandatory representative hits, appear in the quantitative term. If theta_i(r)>=theta0>0 for all active cells and representative draws, then RHS<=2log2+log(1/theta0). Thus polynomial coverage theta0>=p^-B implies a strict contradiction for any partition with lambda0 H_* >2log2+B log p, even if each individual bank lies below every inverse power of p and there are arbitrarily many shared wrong endpoints. More generally the displayed weighted log average, not minimum coverage, is sufficient. For every fixed finite k, always theta>=1/k on either sign, hence eta+lambda0 H_* <=2log2+log k. This bound alone need not contradict a hard optimizer with a huge number of cells.

The logical difference from (226.5) is real: all representative errors cost at most the constant half-discount even when w(r_i) is comparable to or larger than the total nonrepresentative gain. The log-sum includes the paid factor 1/2 on w_r. Fractional orientation laws allow weighted independent coverage from many actual sets without forcing one of them to hit every cell. Every endpoint in each separate rank-repair state has its actual legal rank meaning; averaging is linear for rank feasibility, not a claim that arbitrary adjacency conditions compose.

## 4. Exact obstruction and limits

A small theta in (226b.2) yields one explicit nonnegative probability vector lambda over physical cells, such that EVERY actual independent set of F_r has weighted coverage <=theta. This is a genuine sign-specific extremal obstruction on actual flexible wrong endpoints. The corresponding independent-set weight is lambda_i w_x/g_i on x in C_i'. It does not silently inherit the original normalized rank floor, and F_r need not be induced. Any actual compatible packet of the summing sign in the original graph restricted to these labels is independent in F_r, so its normalized weight is also bounded by theta. If all relevant representatives are mutually compatible in that sign, F_r is exactly the original incompatible-sign graph on the selected nonrepresentative labels (because each summing cell is homogeneous), and the min-max obstruction has literal hereditary structure in that special case. For arbitrary representative assignments this extra induced property is not automatic.

This gives a direct target for subsequent work: derive enough flexible independent coverage on a partition of sufficiently large internal atom entropy from full H-freeness / original optimality, or use the dual lambda obstruction to force a genuine relaxed lift or another strict original score gain. The exact averaged original rank invoice is now (226b.4); we have not proved that its right side must be smaller for a suitable physical partition in all hard owners. In particular do not conflate high conditional entropy of one ultraancient cell with weighted H_* of a broad partition or conflate F_r with an induced subgraph. No full EH closure, no R35 J claim.

Analytic audit only in this addendum: finite minimax, orientations of literal conflicts, single-label group cap, common positive mixture and both original rank signs, all checked. R226 already records 4680 finite state-feasibility tests for the underlying label-level theorem. No new numerical or independent-worker claim.

Narrow-role width OPEN; Strict Overlap OPEN; Cyclic Consistency OPEN globally; EH OPEN.
