# R303 — a signed width separation on the actual rotation-free counterexample class

**PROVEN (scoped).** The R301 fixed-bank edge gate extends to graphs excluding two consecutive fixed induced holes, provided the indicated shorter path has the established EH property. In particular it applies to the actual no-rotation hosts in the external C7 counterexample, without assuming these hosts are C6-free. In the opposite sign, even the induced matching norm used to prove the gate fails on this very same rotation-free hereditary class. This separates the two signs precisely; it does not refute full-optimizer NRW for the opposite sign.

## 1. Polynomial cross-edge matching bound from two consecutive holes

Fix L>=5. Assume the graph G avoids both induced C_L and C_{L+1}. Assume a known exponent delta>0 and constant c>0 such that every induced-P_{L-2}-free graph A on N vertices has max(alpha(A),omega(A))>=c N^delta. The theorem below depends only on L,c,delta.

Consider distinct actual labels x_i,y_i (1<=i<=n), disjoint shores, with cross edges precisely x_i y_i. Identify the two shore graphs A=G[X] and B=G[Y] on the common index set. Put k=max(alpha(A),omega(A),alpha(B),omega(B)). If n<2k the desired polynomial bound is trivial. Otherwise Turan's bound applied via alpha(B)<=k yields average degree of B at least n/k-1>=n/(2k).

Choose two independent uniform B labels with replacement; let U0 be their common-neighbor indices. Then E|U0|>=n/(4k^2). An unordered pair of indices with at most L-4 common B-neighbors lies in U0 with probability at most ((L-4)/n)^2. The expected number of these bad pairs is at most (L-4)^2/2. Delete one endpoint for each bad pair (union of all marked labels); some outcome gives U with

    |U| >= n/(4k^2) - (L-4)^2/2

and every pair of distinct indices in U having at least L-3 common B-neighbors in the original B.

Suppose A[U] contains an induced path P_{L-2}. Its endpoint indices i,j are distinct and it has L-3 edges and L-4 internal indices (since L>=5). If y_i y_j is an edge, take the actual A path, its two end rungs, and y_i y_j. They induce precisely C_L: A path has no internal chord, and the only cross edges are the two end rungs.

Otherwise y_i y_j is a nonedge. Their L-3 common B-neighbors contain a label y_z whose index z is NOT any of the L-4 internal indices of the A path. This label is distinct from the endpoints as well because it is a common open neighbor. Take the actual path y_i-y_z-y_j and the same A path and end rungs. They induce exactly C_{L+1}, with no foreign cross chord and no y_i-y_j chord. Both cases contradict G's hypothesis.

Therefore A[U] is induced-P_{L-2}-free. Thus k>=c |U|^delta, and

    n <= 4 k^2[(k/c)^{1/delta}+(L-4)^2/2]
      <= C_L k^{d_L},       d_L=2+1/delta,

for fixed C_L (and increasing it for n<2k or empty U). This owes nothing to full EH for the class forbidding C_L,C_{L+1}.

## 2. Exact same-bank, all-age width consequence

For each genuine induced cross-edge matching in any induced subgraph of G, take feasible old unit stable/clique weights u,v and q_i=(u_{x_i}v_{x_i})(u_{y_i}v_{y_i}). Restrict to q_i>=z: all four individual old weights are >=z (each is <=1), so each shore's ordinary homogeneous maximum is <=1/z. From §1, count <=C_L z^{-d_L}, hence

    sum q_i^r <= C_{L,r}=C_L r/(r-d_L),      fixed r>d_L.

Apply the already proved R301 weighted matching-to-AP mincut lemma, with no change of carrier or original price. It follows that if fixed actual disjoint X,Y have a genuine edge probability W with both prescribed unary caps sigma_x,tau_y<=D m^(1-Bs), under the original singleton floor u_xv_x>=K m_x^s and hard tiny atoms, there exists a genuine edge sublaw on EXACTLY X,Y, respecting the original unary caps and full arc cap

    (m_x m_y)^{1-(B+2r)s},

with mass at least

    min{1/4, K^(2r)/(64(C_{L,r}+1)D^2)}.

This is polynomial in p under the original parameters. All age, legal-pair and fixed-bank qualifications of R301 §3 apply. In particular no pair-specific foreign eligibility mask can be introduced afterwards.

For L=7 the path input is P5, established by Nguyen–Scott–Seymour, *Induced subgraph density. VII. The five-vertex path*, https://doi.org/10.1112/plms.70133 (preprint https://arxiv.org/abs/2312.15333). Thus the result is unconditional for simultaneous exclusion of C7 and C8. The general L statement only uses the indicated path theorem as input and no unverified general EH theorem.

## 3. Application on the externally verified rotation-free hosts

A rotation is a cyclic permutation of three independent physical tokens by moving one token at a time along an actual edge while retaining independent distinct positions. The pinned external Lean project proves that its main counterexample graphs admit no rotation; for their induced subgraphs this persists (rotation lifts along induced embeddings).

Both C7 and C8 admit a rotation. C7 has the sequence recorded in R301. C8 has literal sequence of labeled positions, in cyclic vertex order modulo 8,

    (0,2,4) -> (0,2,5) -> (0,2,6) -> (0,3,6)
    -> (0,4,6) -> (1,4,6) -> (2,4,6)
    -> (2,4,7) -> (2,4,0).

Every move is along an actual cycle edge; all positions are distinct and pairwise nonadjacent at every stage; the final triple is the cyclic permutation of the initial one. Hence a rotation-free graph excludes both C7,C8. Its true original hard owner in the original orientation satisfies the edge gate of §2 on every fixed two-bank instance with a legal weak law. If the sparse orientation has instead complemented the graph, this statement swaps to the nonedge sign. It is not a two-sign statement.

## 4. Opposite sign: exact structural obstruction in the same class

Take the actual externally verified rotation-free G_n with alpha(G_n),omega(G_n)=n^{o(1)} from Theorem 1.2. Form J_n from two physical copies X,Y of G_n, making every cross pair an edge EXCEPT the n diagonal nonedges x_i,y_i.

**Claim: J_n is rotation-free.** Any independent triple must lie entirely in one shore: if two of its vertices lie in one shore, a single vertex of the opposite shore has at most one nonneighbor in that shore, so cannot be independent of both. Starting with an independent triple in one shore, a legal move cannot transport a token to the opposite shore, because it would need to remain nonadjacent to the two unmoved tokens there. Thus every entire token walk stays in one actual shore, where no rotation exists. This directly uses the physical definition, not an inference from pair marginals.

Also J_n has alpha,omega<=2 max(alpha(G_n),omega(G_n))=n^{o(1)}, by intersection with the two shores. The diagonal NONedges form a literal induced cross-matching of that sign. Thus no polynomial rank bound analogous to §1 for the opposite sign follows even from the exact rotation-free class. Equivalently, no fixed q^r matching norm follows: with constant unit-normalized old rank prices u=1/alpha(J_n),v=1/omega(J_n), the sum over its n diagonal nonedges is n^{1-o(1)} for every fixed r.

This example also avoids every induced cycle of length >=7: a cycle meeting both shores has at most three vertices of either shore, since every selected vertex has at most one cross nonneighbor but induced-cycle degree exactly two. A longer cycle must be internal. The rotation obstruction excludes every length l>=7: the C7 sequence is already recorded; for l>=8 move token 4 successively to l-2, token 2 successively to 4, token 0 to 2, then token l-2 to l-1 and 0. At each step the cyclic gaps remain >=2, and the final triple is (2,4,0).

The stronger exact-Euler stationary fixture from R302b has the same interpretation in the rotation-free class: in R302b choose F=co-C7 and Q_n=co-G_n for these specific no-rotation hosts. Complement its G_T. Each component becomes precisely the complete-minus-diagonal join above on two induced G_n[T] shores, and distinct components are completely joined. Such a complete join preserves rotation-freeness by the same independent triple argument. Complementing the old weights, the actual low-radius sign, and the weak law gives exact Euler, saturated old prices and a superpolynomially cold NONedge gate on the genuine fixed banks of a rotation-free graph, with positive LOG and hard atoms. The proper-support comparison still explicitly fails as in R302b. Therefore this is NOT a full original optimizer counterexample.

## 5. Status

The external result supplies actual non-EH rotation-free hard owners. The edge-side width theorem is proved on that class (and on the more inclusive {C7,C8}-free class). The opposite-side weighted matching-norm mechanism is rigorously impossible on the same class even though a weak legal law exists in the stationary counterfixture. The remaining stand-alone full-optimizer NRW issue is whether proper-support optimality can force a polynomial opposite-sign AP upgrade, or a full-optimizer-specific counterexample. No attempt to prove the already refuted general EH statement is made here.

## 6. Independent verification

The retained actual Astra 6.2 MAX barrier-audit lane independently verified the DRC bad-pair expectation, literal path lengths, all foreign chord exclusions, and a second C8 rotation sequence. It separately derived the opposite-sign rotation-free construction by the independent-triple argument. Both the positive theorem and negative scope were checked by the coordinator. No Lean formalization of this new matching calculation is claimed; only the external nonrotation/EH-negative input was independently kernel-checked in R301. The lane did not alter any repository branch.
