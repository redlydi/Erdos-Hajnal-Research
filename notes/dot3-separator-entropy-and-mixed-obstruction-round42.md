# A failed mixed-defect payment produces a real separator obstruction, not just rungs

**General Erdős–Hajnal OPEN.** On the same prime entropy owner, Dot-2 [equation (7)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/29083408cb8b66d3d6bac35b838b871934c9f714/notes/dot2-round23-entropy-prime-cover-lift.md) pays for a literal lifted partial quotient if its true discrepancy entropy is o(log p). Here we derive additional structure in the obstructing SIGN of the actual error graph. We do not assert that a graph of wrong bits is itself H-free.

## 1. Exact separator entropy with actual original labels

Let E be any true discrepancy graph on a physical stock of normalized prior ν, and B the bank index, with no E-edge inside a bank. For an actual set X of mass d and literal components C of E−X, choose one bank independently inside each component according to ν(B|C,X^c), keeping the whole bank intersection in that component. This is genuinely independent in E−X: different components have no E-edges and so do labels inside one chosen bank. On X itself choose one bank with ν(B|X). Mix these two real set-laws with probabilities 1−d,d; then the entropy of inclusion is at most
    h_bin(d)+(1−d) H(B|C,X^c)+d H(B|X).                   (1)
Neither error signs nor sample marginals were transferred. In particular disjoint actual matching components cost at most log 2, however large the matching is and however tiny the atoms. A high-entropy error graph cannot be explained by that matching alone.

More generally split an active actual U by a bank-index cut, and remove an actual true vertex cover X_U of its crossing E-edges. The two actual children are now anticomplete in E. At this node choose only X_U with probability ν(X_U)/ν(U), using its bank law; otherwise independently choose from BOTH children and unite. At a terminal leaf use the bank law. This is one actual independent-set distribution on all labels: disjoint children of any common node are anticomplete and all other choices are alternatives, not merged records. Its exact entropy bound is
    Σ_nonterminal ν(U) h_bin(ν(X_U)/ν(U))
       + Σ_nonterminal ν(X_U) H(B|X_U)
       + Σ_leaf ν(U) H(B|U).                            (2)
Inclusion probabilities along a path multiply for THIS constructed law, not for correlated physical choices. A real removed label is charged at the one node where it is removed. Formula (2) also works if a node adds further actual labels to X_U, because anticompleteness survives further deletion.

## 2. P-wide actual obstruction to balanced bank cuts

Assume k≤p^A banks, h(E,ν)≥c log p, A,c>0 fixed, and the original physical stock has old μ-mass ≥p^-D. Put K=floor(p^{c/4}), d=p^{-(A+3)}, and L=ceil(log(1/d)/log(3/2))+2. Stop a node if its ν-mass is <d or if at most K nonempty physical bank intersections remain. A bank cut is admissible if both children before deletion have mass ≤(2/3) of the parent, EXCEPT that a larger child is allowed when it is a SINGLE BANK. An admissible cut always exists at nonterminal nodes: separate an overlarge single bank (which is terminal); otherwise either a bank or a greedy union of banks is between one third and two thirds. After deleting a cover the nonterminal child masses can only get smaller. The tree therefore has depth at most L (a possible large single-bank child ends at once).

For ε=c/(32(A+1)L), suppose every nonterminal stock encountered has SOME admissible cut whose true wrong-cross vertex cover has mass ≤ε ν(U). Choose such cuts and pay them with (2). There are at most k leaves since a bank index is never reused on two branches. The terminal entropy from the tiny leaves is at most kd log k; other terminal entropy is ≤log K. At each depth the live masses sum to at most 1, so the two internal terms total at most
    L h_bin(ε)+L ε log k.
For large p this is <c log p/2, since L=O(log p), ε=O(1/log p), and h_bin(ε)=O(ε log(1/ε)). Thus the assumed paid recursion would contradict h(E,ν)≥c log p. There is one REAL nonterminal residual U with:
* ν(U)≥p^{-(A+3)}, hence old μ-width ≥p^{-(D+A+3)};
* more than K actual bank intersections;
* for EVERY admissible cut of its banks, the actual crossing E has no vertex cover of ν-weight ≤ε ν(U).

If each individual retained intersection must be p-wide, remove a bank at its first drop below an additional absolute ν-threshold p^{-(A+5)}. At most k such events cost ≤p^-5 mass total. Charge these removals as additional separator pieces at their physical nodes: (2) increases by o(1), from the conditional binary entropy of making those choices and at most p^-5 log k label-selection entropy. One can equivalently use on each depth their total discarded masses and concavity of binary entropy, summing over at most L depths. The preceding strict contradiction persists. Thus all surviving bank intersections can be made genuinely p-wide, no hidden label-sharing.

For every admissible cut in the obstructing U, weighted bipartite LP duality gives a true opposite-bank fractional matching of mass at least ε ν(U). This is one common physical stock challenging EVERY permissible cut, not many disjoint small rungs from inconsistent scopes. For tiny old atoms and p-wide U it also gives superpolynomial ordinary matching cardinality across each cut: a cardinal vertex cover of m labels has ν-mass ≤m max_atom(ν). It does not force cycles or prescribed internal signs.

## 3. Application and guardrails for a real lifted atlas

Given a polygonal-size atlas with actual relaxed lift and polynomial index entropy H(B), equation (7) of the entropy-prime argument forces h(E_+)+h(E_-)≥c log p (when stock is p-wide, s→0 and ζ/q→0). So at least one SIGN of the actual error graph obeys §2. This goes beyond the bank-distinct matching alternative of [R41](dot3-entropy-quotient-degree-round41.md): no sequence of suitably cheap real separators can break the obstructing sign into low-index-entropy components. Pure lane cliques can still have high discrepancy entropy; no claim that this separator structure is already forbidden by H.

An explicit near-maximal entropy guard against trying to pay by mean density alone: choose k comparable stable banks of size m=N/k, no within-bank edges, and independent cross edges of probability N^{-a} with 1−1/L<a<1 for fixed L. Choose N grows far faster than any power of k. For any fixed η>0, a set of size j≥(1+η)m must test at least j(j−m)/2 cross pairs (each bank contributes ≤m). A union bound at j≈(1+η)m excludes such stable sets with probability tending to one, since N^{-a}m≫log k. Expected cycles of length ≤L are O((N^{1−a})^L)=o(m) if k grows sufficiently slowly, so delete one real label per such cycle and equalize the banks; their size stays (1−o)m. This creates a true H-free graph for every fixed cyclic H of order ≤L, cross error density arbitrarily small against nominal empty, yet h(E,uniform)≥log k−o(1): for any independent inclusion law Jensen gives h≥−log(max independent mass) and max mass is at most (1+o)/k on a diagonal η→0. It is NOT a hard-owner example: every retained bank is a broad actual stable set, violating the inherited degree floor after tiny-atom normalization. It is a counterexample to replacing the true rank/degree hypotheses by H-freeness and average wrong density.

The precise remaining task is to turn the SAME residual balanced-cut obstruction into an actual forbidden H or a different genuine score gain. Arbitrary H-freeness has not yet been shown to enforce a paid separator tree, and the sign error graph need not inherit arbitrary H-freeness under nominal flips. No Lean compilation.
