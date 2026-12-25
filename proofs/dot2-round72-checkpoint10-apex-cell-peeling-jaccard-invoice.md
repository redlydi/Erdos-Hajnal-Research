# R72 CP10 — exact arbitrary-arity apex-cell peeling and random-priority invoice

New Glue direction. This deals with the complete foreign profile of a relaxed lift (not just one triangle), via an exact necessary condition for failure on actual common-apex histories. It uses no cyclic gluing of pair marginals. R72 CP01/02 are separate admissible selectors; freezing their orders does NOT automatically meet the conditions below.

Fix a finite signed index graph Q on h≥2 roles, distinct actual disjoint role banks U_1,...,U_h, and a disjoint real possible apex stock A. All required signs of Q on an actual record z=(z_i) must hold. Consider any nonempty finite family F of genuine Q records with S(z)=A∩∩_i N(z_i) nonempty. The positive relaxed lift sought consists of an actual w seeing all original z_i and missing b_i∈U_i (b_i≠z_i), with all foreign z_j-b_i signs for j≠i equal to Q_{ji}. Own z_i-b_i and b-b signs free. All labels distinct due to the banks and b_i≠z_i. We may instead reverse all tested apex signs, using common nonneighbors (excluding equal labels); the argument is identical. No assumption Q is EH-certified for the logical lemma.

## 1. Deterministic peeling

Fix ANY total order of the actual apex labels A and let W(z)=first element of S(z). If a record z in a remaining family admits for every i a same-outside replacement record z^(i), changing only coordinate i, with W(z^(i)) later than W(z), put w=W(z) and b_i=z^(i)_i. Since w sees all original coordinates, including retained z_j, j≠i, it must miss b_i (otherwise it is an earlier common apex of z^(i)). Foreign signs follow from the literal Q replacement. Distinctness follows from W changing, and disjoint banks. This realizes the complete required relaxed lift.

Consequently, if no such lift exists, repeatedly remove a record with earliest W in the remaining family. Assign it a blocked role i (no later-W record in its same-outside fiber remains). For each i and actual outside tuple Y=z_{-i}, all removed records assigned i in this fiber have the same W: a later one with different W would have been a feasible later replacement when the first such record was removed. Thus for ANY genuine probability Q0 on F, assignment gives
1 ≤ Σ_i E_{Y_i} max_w Pr_{Q0}(W=w | Y_i).                 (P1)
This is a common-history concentration certificate, not a sum of independent single-role payments. The blocked role may vary by record; the partition is on actual tuples.

## 2. Same-order random clocks and true Jaccard collision

Choose positive rates a_w on all actual apex labels and independent exponential clocks of these rates, independent of the *preexisting* record law Q0. Order by clocks. Fix role i and a true conditional outside Y, draw X,X' independently from exactly the conditional law τ_i(·|Y) of the original record. Put S_X=A∩N(X)∩∩_{j≠i}N(Y_j), similarly S_X'. With the SAME random order the probability their first elements agree is precisely
J(S_X,S_X')= a(S_X∩S_X')/a(S_X∪S_X').
This is because the earliest exponential in a finite union has its rate-proportional distribution, and equality occurs iff that earliest label is in the intersection. No independence of W and W' is asserted. For a fixed order and Y, (max_w p_w)^2≤Σ_w p_w², the collision probability of the two independent conditional records under this same order. Average (P1) and apply Jensen:
1 ≤ Σ_i sqrt(E_{Y_i,X,X'} J(S_X,S_X')).                  (P2)
At least one actual role has conditional expected Jaccard≥1/h². This holds for EVERY rates choice and every supplied law Q0 fixed before clocks, uniformly over actual width/ages. Therefore if a genuine law has all these collision means <1/h², there exists a literal complete relaxed lift, simultaneously all signs as in §1. No need for exact measure lower bound of the common-hit stock.

## 3. A coefficient-free sufficient criterion and entropy debt

For fixed Y,X,
E_{X'} J(S_X,S_X') ≤ Σ_{w∈S_X} a_w Pr_{X'}(w∈S_X')/a(S_X)
≤ max_{w∈A} τ_i(N(w)|Y).
Here a(S_X)>0; no absolute-width threshold. Hence no lift implies some i has E_Y max_{w∈A} τ_i(N(w)|Y)≥1/h² (all other sign requirements already on Q0). In sparse original R35, m(N(w))≤1/p. If every genuine outside conditional in Q0 has uniform ordinary density ≤p^a m with fixed a<1 (or the weighted average of exceptions is negligible), then each such max≤p^{a−1} and P2 fails for large p. This supplies all mixed apex signs directly even when Q0 is not conditioned on any particular w. It does NOT assume individual marginal caps imply those full outside conditionals.

There is also an original-reference information invoice. For every Y, put q(Y)=max_{w∈A}τ_i(N(w)|Y) (actual finite maximum). By data processing in the actual set N(w), D(τ_i||m)≥q(Y)log p−h_bin(q(Y))≥q(Y)log p−log2. (If base m is restricted, use full original m as reference, unchanged.) Thus no lift yields some i with E_Y D(τ_i||m)≥h^-2 log p−log2. This is one actual role / same-history bill. It is not automatically a strict R35 score violation: original Q may have required positive constraints already charging this scale, and a bound on total entropy does not alone subtract that debt.

## 4. Interface and limitation

This equivalence of missing-lift dynamics to a genuine posterior-concentration obstruction generalizes first-hit two-core arguments to ANY fixed Q with all its required real foreign signs. CP08 sorted replay can preserve existing Q signs, but does not force low enough full-outside conditional row mass for arbitrary ancient narrow histories. CP01 clocks chosen before the adaptive construction of Q cannot be treated as independent clocks after conditioning on Q; the Jaccard step would then be invalid. Likewise if W is independently sampled separately for each role no P2 conclusion follows.

First unpaid step: derive a fixed-before-clock true Q law with all its common-hit collision means small, or pay its large joint posterior concentration from the exact original R35 objective. That is a higher-order gate; no universal closure claimed.
