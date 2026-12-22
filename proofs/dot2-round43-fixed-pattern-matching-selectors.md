# Round 43 — Hereditary fixed-pattern certificates on the original matching

**PARTIAL.** These are literal, finite matched-array theorems, not a proof of the arbitrary two-bank gate. They strengthen [Round 42](dot2-round42-final-two-bank-gate.md) §7 and distinguish the structural approach from genuine original-score arguments.

Starting observed heads: Dot-1 `375538e47220ab7e82a0f0c84c3fbffdfedec3be` (R64 constant clique debit), Dot-2 `5d5b7ff9141bf5ab764f3b87a113650d187ffd7e`, Dot-3 `8f94b83f5f6ee905f33cba3f95e7f1caa3035835` (R54), Astra `3f57003eabbe45e4b75e6a8659ae20d1cc0e314c` (R37). Six independent Astra 6.2 MAX investigations. No other branch changes.

## 1. Robust roots and the bridge certificate

A true positive matched array has distinct physical labels x_i,y_i (1<=i<=n), xy edges precisely x_i y_i across the two shores. Write A,B for the actual shore graphs on the common index set and h for the maximum of their four homogeneous numbers. No relationship between A and B's internal bits is assumed.

**Robust-root lemma.** Let J be a finite graph with a specified root r and a verified homogeneous-set bound c n^delta on J-free graphs (c>0, 0<delta<=1). In either actual shore the number of labels at which a rooted J-copy can be blocked by deleting at most k other labels is at most (2k+1)(h/c)^(1/delta).

Indeed, for each such label i choose one blocker S_i of at most k other labels. On the bad labels form the undirected graph of directed incidences i->j for j in S_i that are also bad. Every induced subgraph of this auxiliary graph has at most k times its order many edges; hence it is 2k-degenerate (average degree <=2k on every subgraph), and has a proper coloring with 2k+1 colors. Any one color class containing a literal J-copy in the actual shore would root J at its indicated index i while avoiding all S_i, impossible. Each class therefore has size <=(h/c)^(1/delta). This argument does not require the auxiliary graph to be a subgraph of either shore.

**Bridge theorem.** Suppose H consists of rooted nonempty J,K and exactly one edge between their distinguished roots. If J and K have homogeneous bounds c_J n^delta_J and c_K n^delta_K, every positive matched array in an induced-H-free graph satisfies
n <= (h/c_J)^(1/delta_J) + (2|J|-1)(h/c_K)^(1/delta_K).
Indeed remove unrootable J indices in A and K indices in B that fail robustness to |J|-1 other indices. If an index i remains, choose J in A rooted at x_i; choose K in B rooted at y_i avoiding every other index of this chosen J. Thus the literal x_i y_i edge is the only selected cross edge, and every internal edge/nonedge is correct. This constructs H, contradiction. In particular with delta=min(delta_J,delta_K), C=c_J^(-1/delta_J)+(2|J|-1)c_K^(-1/delta_K), we get h >= (n/C)^delta, and the same for every restricted matching.

By R42.1(b), choosing q>1/delta bounds the original weighted ledger R_q by [q/(q-1/delta)] C (using c_0=C^-delta), with no grades. Choosing L>=max(2R_q,R_q/epsilon) gives a genuine rebuilt law on the same prescribed cut of mass >=1-epsilon with the old unary caps and arc cap L K^-q sigma_x tau_y (m_x m_y)^(-qs). For old atom-power unaries <=p^D m^(1-ds), the full cap is p^(2D)L K^-q (m_xm_y)^(1-(d+q)s); for ordinary-flat input the R54 ordinary matched-certificate amplification also gives a native old-sign cap. A negative matching may be treated by taking the complement of the entire physical graph and of the forbidden pattern. This pays whichever of these sign-specific hypotheses actually holds.

If H is chosen of least order among all hypothetical ordinary EH failures, both proper pieces J,K satisfy EH by that choice, not by using the conjecture on H. More generally the proof works in any hereditary class where the needed two relative omission bounds hold (actual shore restriction remains in that class). R54 §8 already recognized cut-edge motifs using WR; novelty here is the elementary hereditary cardinal certificate and exact weighted conversion without any replay or orientation loss.

## 2. A selector covering clean subdivided ears, including a shorter replicated root

Let H consist of a core R with distinct vertices a,b, plus an ear a-v1-...-vk-b with k internal vertices and no other edge incident with those k internal vertices. The old core R retains ALL its bits, including the possible edge ab. We give an actual selector J of order <|H| with this property: there are fixed distinct indices i and b in J and two induced selections in J. In the first selection we see R plus a pendant arm from its a-role to i of length k-2; in the second we see R plus such an arm of length k-3. In both selections b is the same actual vertex and i is the same endpoint. An arm of length zero means i IS the a-role.

Construction:
* k>=5: use R plus path a=w0,w1,...,w_(k-2)=i appended only at a. Add z adjacent precisely to w0 and w3. Selecting the path or its shortcut w0,z,w3,...,i gives lengths k-2 and k-3. All other path chords are absent. |J|=|R|+k-1=|H|-1.
* k=4: replicate a as a0,a1, keeping their signs to R-a identical to those of a. Add j,i, isolated from R-a. Set a0-j-i an induced P3 and a1-i an edge. a0a1 and a1j are arbitrary; at most one a replica is selected, and j is used only in the long arm. Thus the same i and b support a long arm of length 2 or short arm of length 1; each choice employs the correct copy of the core. |J|=|R|+3=|H|-1.
* k=3 and a has at most one neighbor in R, not b: if none, add i, with a0i an edge, no edges from i to R-a0. Use a0 as core a for long arm, i as core a for zero arm. If sole neighbor r != b, replicate r as r0,r1 with its signs to R-{a0,r0} unchanged. Add i with edges a0i and ir1, no edge ir0 and no edges from i to the common R-{a0,r0}. In the long selection use a0,r0 plus i as arm, and in the short selection use i,r1 as core a,r. The chosen core edges and nonedges are literal; unused replicas impose no further constraints. Order is at most |R|+2=|H|-1. No assertion for k=3 with arbitrary a-neighborhood, or k=2.

**Ear theorem.** Assume J has a verified bound c n^delta on J-free graphs. In any positive matched array in an H-free graph, choose an index c0 of maximum B-degree at least n/h-1 (greedy independent set bound). Put U=N_B(c0). If A[U] contains J, use its fixed terminal indices i,b. When B(i,b)=1 select the long core-arm in A and a genuine B edge y_i y_b. The two diagonal edges x_i y_i,y_b x_b extend the arm by three edges. When B(i,b)=0 select the shorter core-arm and B-induced path y_i y_c0 y_b, extending by four edges. Both constructions have exactly k+1 ear edges. c0 is outside U, so it cannot make a foreign diagonal to any chosen A vertex. All other cross pairs are nondiagonal except the two chosen joins (one A index per physical vertex); hence are real nonedges. The core is induced with its original bits, and no new chord into the ear is possible. This is a true H. Contradiction.

Thus A[U] is J-free. Either n<=2h or |U|>=n/(2h), and in the latter h>=c(n/(2h))^delta. Consequently a hereditary homogeneous certificate is
h >= min{1/2, c^(1/(1+delta)) 2^(-delta/(1+delta))} n^(delta/(1+delta)).
Applying R42.1(b) gives the genuine signed gate with this exponent, exactly as in §1. The proof is symmetric if b is the end admitting the k=3 construction.

All selectors are strictly smaller than H. Thus for **globally least-order** potential EH failure H the sign-specific matched certificate is automatic. This does not follow merely from omission of H-minus-one types for an arbitrarily selected owner, since J need not be an induced subgraph of H. In particular for C_l, l>=6, choose a long clean ear as allowed above (C6 with k=4 and core ab; C7 and larger with k>=5). This generalizes the previous C6,C7 structural argument under the least-order regime; it does not assert an independently known general selector EH theorem for every l or both signs of C_l. For the all-path theorem, a checked recent primary source is [Tung H. Nguyen, arXiv:2610.24887v2, Theorems 1.2–1.3](https://arxiv.org/abs/2610.24887v2). We do not use that paper to claim that arbitrary shortcuts or arbitrary ears have EH.

## 3. Exact obstruction to a purely structural certificate for individual H

Call a partition of a graph J into two nonempty parts a matching cut if all edges joining the parts form a matching (possibly empty).

If J has NO matching cut, the following are equivalent:
(i) ordinary EH(J);
(ii) some c,delta>0 uniformly give the above hereditary either-shore homogeneous bound in every true positive matched array of a J-free graph.

(i) implies (ii) by applying the ordinary theorem to either shore. For the reverse, take an arbitrary J-free graph F, two actual copies F_X,F_Y, and exactly the diagonal matching between them. A J-copy inside a shore is impossible. A spanning J-copy would define a nonempty matching cut of J, also impossible. So this is J-free and both shore homogeneous numbers equal hom(F); apply (ii). The argument is finite, with identical exponent. For negative matchings apply it to the complement of the forbidden graph.

For instance complement(C_l) has no matching cut for l>=7: each vertex has only two nonneighbors, and at most one cross edge in the proposed cut, so its opposite part has size at most three. Both parts at most three contradict l>=7. Thus purely structural closure of the **negative** matching tariff in arbitrary C_l-free graphs would already prove ordinary EH(C_l), even though our positive sign admits a smaller-order selector in the least-order regime. This is a sharper individual-target method barrier than only a meta-equivalence over all H. It is not a counterexample to any exact full-optimizer theorem: the constructed graph is not claimed to be a positive minimal-score owner. The original variational comparison remains essential on that regime.

## 4. Scope

This proof never changes the prescribed banks, does not claim that a matching or an induced path is a direct edge, and obtains fixed exponent/constant bounds only for the precise sign-and-pattern cases stated. The general prescribed two-bank gate, both signs, remains OPEN. Independent checks of the ear construction by scope/cycles workers; the k=4 replicated root and k=3 variant were separately derived and exact sign lists checked against the proof.
