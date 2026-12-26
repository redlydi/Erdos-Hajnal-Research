# R212 — A fixed-target, both-orientation obstruction to ALL one-step substitution certificates of order at most |H|

STATUS: PROVEN combinatorial obstruction. PARTIAL for the EH programme. This is stronger than R208 (which allowed only proper-size substitution factors and used a completely empty optional layer). It now allows EVERY strict same-order supergraph, even every other graph of the same order, in both orientations. Hence choosing a maximal-edge minimal bad H does not in itself solve the literal-lift forcing step via the path-paper substitution method. It is not a hard-optimizer fixture or an EH counterexample.

Starting Dot3 7e9d0888963da95213deecd9d5f353c0e475a8af (R211); Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59, Grok 02608ab3b22116892de8d1c510f055d47477b3f9 unchanged. Read Dot1 R106 CP03: its (106.5) joint root/bias support inequality is not established by this result or by separate native laws. No new agents, no Lean. Literal lift terminology as in Huang–Zhou–Zhou, [The Erdős–Hajnal property for paths, arXiv:2611.01963v1](https://arxiv.org/html/2611.01963v1), §3, and R208–211. The following obstruction proof is self-contained.

## 1. Statement

Theorem 212.1. For all sufficiently large integers h there exists a FIXED h-vertex graph H with the following property, simultaneously for H and its complement.

Let C_H be the class obtained by arbitrary finite substitutions from all graphs of order at most h which are NOT isomorphic to H (include K_1). Then, for EVERY Q in C_H, there is an ordinary literal two-labelled lift of Q which is H-free. The optional b-b edges can be chosen by an explicit recursive rule on any substitution expression for Q. All z_i b_i diagonal signs may be arbitrary.

Moreover for EVERY Q in C_H there is also a sign-reversed literal lift of Q which is H-free. In the sign-reversed lift, the apex is anticomplete to z and complete to b, cross bits with a z agree with Q, and optional b_i b_j bits may be added to Q, rather than deleted. (This follows by applying the ordinary assertion for complement(H) to complement(Q) and complementing the entire actual lift.)

In particular no base graph in the indicated substitution closure forces H in every ordinary lift, or in every sign-reversed lift. The permitted generators include all proper induced subgraphs of H, all strict supergraphs on its vertex set, and all other h-vertex graphs. The conclusion therefore applies even to the larger generator menu than that available in the maximal-edge minimal-bad-target reduction R209.

## 2. Four robust properties of a fixed target

For sufficiently large h, put L=ceil(3 log_2 h), k=L^2, c=1/100. We will use H satisfying all of:

(A) max(alpha(H),omega(H)) < L.

(B) every vertex has more than k nonneighbors AND more than k neighbors among other vertices.

(C) for every subset D of at most k vertices, EVERY graph obtained by changing any set of pairs lying wholly inside D is prime, i.e. has no module of size between 2 and h-1.

(D) degree spread Delta(H)-delta(H) <= h/1000 (here delta(H) is minimum degree, not an EH exponent). For each nonidentity permutation pi of V(H) moving t vertices,
    |E(H) symmetric_difference E(pi(H))| > c t h.

These properties are invariant under complement (C permits arbitrary changes, the degree spread and symmetric-difference size are unchanged). We prove joint existence by the elementary fair random graph at one sufficiently large h. Then choose one realization H once and for all; H does NOT vary with any host size, atom scale, p, s, or xi.

Proof of existence:
- (A) fails with probability at most 2 h^L 2^{-L(L-1)/2}=o(1), by the clique/independent-set union bound.
- The degree of each vertex is a binomial sum of h-1 independent fair bits. Put D0=h/2000. Markov's inequality applied to the centered sum and cosh(lambda/2)<=exp(lambda^2/8), optimizing lambda, gives tail at most 2 exp(-2 D0^2/(h-1)) for deviation at least D0. Union over h vertices gives o(1). On the good event degree spread <=2D0=h/1000, and both degrees and codegrees exceed k, since k=O((log h)^2)=o(h). This pays (B) and the degree part of (D).
- For (C), union over all D with |D|<=k (at most (k+1)h^k choices) and all candidate modules A with 2<=m=|A|<=h-1. For m<=h/2, each vertex outside A and D must already be uniform to A if A is to be a module after changing only pairs inside D. There are at least h-m-k>=h/3 such vertices for large h. The tests on their incident pairs into A are independent, each of probability 2^{-(m-1)}. For m>h/2, all h-m outside vertices must already be uniform on A\D of size at least m-k, since these pairs cannot be changed. Again disjoint edge tests, probability at most 2^{-(h-m)(m-k-1)} <= 2^{-(h-m)h/3} for large h. The total failure probability is at most
  (k+1)h^k [ sum_{m=2}^{floor(h/2)} h^m 2^{-(m-1)h/3}
                + sum_{r=1}^{floor(h/2)} h^r 2^{-r h/3} ].
  The two sums are O(h^2 2^{-h/3}) and O(h 2^{-h/3}) respectively, by geometric summation. The prefactor is exp(O((log h)^3))=exp(o(h)), hence the bound tends to zero. This argument covers even changes of nonedges to edges and edges to nonedges, simultaneously for every D; no union over possible internal edits necessary.
- For the permutation part of (D), fix pi moving t>=2 vertices. Its permutation on unordered pairs moves at least
  F >= binom(h,2)-binom(h-t,2)-t/2 = t(h-t/2-1) >= t(h/2-1)
  pairs: a fixed unordered pair either has both vertices fixed or is a transposition pair. On the moved pair orbits, equating each random bit to its predecessor produces at least F/2 independent equality constraints (each cycle of length ell>=2 gives ell-1 independent constraints). Having at most c t h disagreements means all equalities except for a set of at most F/40 of the moved pair positions hold, for sufficiently large h, since c t h/F<=1/40. For a fixed exceptional set of size d, at most d independent constraints are lost, probability <=2^{-F/2+d}. The number of such exceptional sets is <=2^{F H_2(1/40)}, by the elementary binomial entropy bound (use the fair-independent bit count or sum the binomial probabilities with parameter 1/40 and compare each coefficient). Here H_2(x)=-x log_2 x-(1-x)log_2(1-x), and H_2(1/40)+1/40<1/4. Thus the failure probability for this pi is <=2^{-F/4}. There are at most h^t permutations moving t vertices, so summing over t>=2 gives at most sum h^t 2^{-t(h/2-1)/4}=o(1).

All four events hold jointly with positive probability for sufficiently large h. This proves existence with fixed parameters and no assumption on EH. QED.

## 3. A cograph retention mask for EVERY generator, including all strict supergraphs

For any permitted generator P of order <=h, choose a spanning subgraph T_P of P as follows. We will prove:

(i) T_P is obtainable by disjoint unions and complete joins of singletons (a cograph);
(ii) when |P|=h and P contains any spanning subgraph isomorphic to H, NO spanning subgraph isomorphic to H in P contains E(T_P).

If P has no spanning H-subgraph (in particular if its order <h), take T_P edgeless. Otherwise label P by one spanning copy of H, so P has E(H) plus a nonempty extra set E0; put d=|E0|>0 because P is not isomorphic to H. There are two cases.

If some vertex x has d_P(x)>Delta(H), take T_P to be the full star in P centered at x, together with all other vertices isolated. This is a cograph: the star is the join of its center with an independent leaf set. No spanning H-subgraph can contain this star since its center would have degree exceeding Delta(H).

Otherwise every vertex has P-degree <=Delta(H), and the original extra-edge graph E0 has maximum degree
    D <= Delta(H)-delta(H) <= h/1000.
Take a maximal matching M in E0. Since its endpoints cover E0, d<=2D |M|, hence |M|>=500d/h. This matching (plus any isolated vertices) is a cograph. Consider ANY spanning H-subgraph pi(H) of P. Since both H and pi(H) are subgraphs of P with exactly |E(H)| edges, their symmetric difference has size <=2d. Property (D) implies the number t of moved vertices of pi is <=200d/h, also valid for the identity. Because |M|>=500d/h>t, at least one matched edge ij has BOTH endpoints fixed by pi. This pair lies in E0, not in H. Consequently ij is not an edge of pi(H). Thus every spanning H-subgraph of P misses some edge of M. Set T_P=M. This proves (i),(ii).

The important point is uniformity over ALL possible H embeddings in a generator, not just its originally designated added edge. Edge effects from permutations are paid by the proportional edit separation (D). If extra edges concentrate at one vertex, the high-degree retained star pays them; otherwise the matching has more edges than the number of moved vertices. This eliminates the earlier restriction to one added edge, even if a generator is a very dense strict H-supergraph.

## 4. A single physical optional mask on every substitution expression

Write Q as a finite rooted substitution expression: leaves are actual indices; at each internal node with k' children, the generator P has k' vertices and between distinct child stocks the Q-sign is the corresponding P-bit. Empty factors may be omitted. For each node use the single T_P chosen in §3. Define M_Q on actual indices recursively by taking the child masks inside children, and between two distinct children put every edge iff their T_P-bit is 1. Equivalently, for a pair of different indices use the T_P-bit at their first divergent node. Since T_P is a spanning subgraph of P, M_Q is genuinely a spanning subgraph of Q. No nominal signs.

The graph M_Q is a cograph: compositions of disjoint union and complete join with other such expressions still have disjoint-union/join expressions, just replace their singleton leaves. Every induced subgraph R of M_Q satisfies
    alpha(R) omega(R) >= |R|.                          (212.1)
Proof: for disjoint union, alpha=sum alpha_i and omega=max omega_i, so the product is at least sum alpha_i omega_i. For complete join, alpha=max alpha_i and omega=sum omega_i, same. Induction from singleton leaves, with the empty graph harmless. This proves the needed hereditary ranking bound without citing an EH theorem for any target.

Construct the actual ordinary literal lift L(Q) using the b-layer M_Q, cross bits with a z-label exactly prescribed by Q, apex complete to z and anti to b, and arbitrary diagonal signs. This graph has exactly 2|Q|+1 distinct vertices. It is a legal two-labelled lift.

Suppose it has an induced copy of H. Consider two exhaustive possibilities.

Case A: the copy contains the apex o. Its nonneighbors among the remaining roles all have b-labels, as o has no z-nonneighbors. By property (B) there are more than k such roles. Their actual induced graph is a subgraph induced in M_Q, so by (212.1) it has rank product at least their cardinality > k. But as an induced subgraph of H, both ranks are less than L by property (A); product < L^2=k. Contradiction.

Case B: the copy omits the apex. Write B for its b-labelled roles. Again by (212.1) and (A), |B|<=k. Restore ONLY the b-b pairs between different indices to their original Q-signs. This is an edge-addition operation INSIDE B on this abstract copy of H, used only to analyze its projection; no edits to an original optimizer or assertion that the changed graph exists on the same host is made. Call the resulting graph K. By (C), K is prime.

If any two roles share an index, these must be the two distinct labels z_i,b_i. After restoration their signs to EVERY role at a different index are identical by literal lift equations. They form a 2-vertex module in K, forbidden since h>=3 and there are at most two labels per index. So all h roles use distinct indices. The restored graph K is therefore isomorphic to the GENUINE induced subgraph of Q on these h indices.

Analyze the substitution expression at the first node with indices in more than one child (descend through single occupied children from the root). Every occupied child block is a module of the induced K. Since K is prime, each occupied child contains exactly one selected index. Hence at least h children are occupied; generators have order at most h, so the node's generator P has exactly h vertices and every child is occupied. Our K is P on those h roles. The selected original H is thus a spanning H-subgraph of P, with possible deletions only between two b-labels. But every T_P-edge between occupied children is present in the selected original copy, whether its labels are both b (the actual retained mask) or at least one z (the actual prescribed P-edge). This says E(T_P) is contained in the selected spanning H-subgraph, contradicting (ii) in §3.

Both cases impossible. This proves the ordinary assertion. The complemented graph satisfies all four properties, and complementation commutes with substitution. Apply the same proof to complement(Q) in C_complement(H), then complement the resulting actual graph. The sign-reversed assertion follows with every sign verified by the definition, not an unproved optimizer transfer. QED.

## 5. Meaning, cross-team interface, and limits

- R208 excluded single-step forcing for certain robust prime targets when generators were only of order <h. R209 attempted to use ALL strict supergraphs after maximal-edge minimal-bad selection. Theorem 212.1 rules out a UNIVERSAL forcing theorem of that form for one step even if every same-order graph other than H were allowed as a generator. It even supplies separate H-free lifts in both orientations for every Q in that larger closure. We do NOT assert that the desired H is a minimal bad target or that any bad target exists.
- In the path-paper proof, the forcing seed Q is in a substitution closure of smaller certified graphs, and a single lift around a physical apex suffices to produce the forbidden path. Theorem 212.1 gives a fixed-target obstruction to simply generalizing that finite combinatorial move to all targets by replacing the path with arbitrary H and adding the maximal-edge supergraph menu. More powerful original-rank exploration, a different actual finite seed with a prime node of order >h, or a genuine iterated lift chain is needed.
- The theorem leaves R210/R211 intact: actual finite lift chains may leave C_H. It neither proves nor refutes universal finite-depth adversarial lift forcing. It also does not contradict the existence of larger H-free marked seeds not in C_H (R211 §4).
- The masks are explicit and use actual finite graphs. No weighted optimizer, positive EH exponent, or hard singleton constraints are assumed. In particular NOT a counterexample to the full original R35/R64 assumptions, nor to EH.
- Cross-team priority unchanged: force literal native receipts / common master on the actual specified physical cofibers from FULL original optimization, or a strict score contradiction. Dot1 (106.5) and R188/R204 remain OPEN. The finite target obstruction shows why a one-step substitution-only proof is insufficient even if that extraction were available for all standard small EH-certified motifs.
- Analytic audit: checked permutation action on unordered pairs, constraint rank after exceptions, star/matching dichotomy even for arbitrary dense supergraphs, no index repeats after restoration, child-module use, both signs, and positive existence probability with a fixed target. No numerical random graph claims, no Lean or new independent worker. Narrow-role width OPEN; Strict Overlap OPEN; Cyclic Consistency OPEN globally; EH OPEN.
