# Round 06 audit: deep link expansion does not itself produce a switch

**Status: PROVEN counterexample to the proposed implication without inherited
criticality; not a counterexample to the dense-side conjecture.** This
strengthens the countermodels in the companion note. We get a prism-free
(y)-sparse graph, a bank covering all vertices, good link expansion on both
shores of each frame, no opposite-shore switches at all, and no
(y^2)-sparse set of size (y^B |V|) for any prescribed fixed (B>0).

Fix (0<\lambda<\delta<1/4), (e>0) and
(\max(b,4\delta+e)<\nu<1). Take a large integer (K), set (y=1/K),
(W=\lfloor K^\nu\rfloor), and start with (K) pairs of shores of (W)
template vertices each. All parameters are fixed as (K\to\infty).

1. Color each unordered triple of distinct indices independently red or
   blue, with equal probability. Fix a coloring in which each index belongs
   to at least a constant times (K^2) triples of each color; Chernoff and
   the union bound give this. For each color separately, independently insert
   each permitted triple of template vertices on the corresponding three
   shores with probability (p=K^\delta/(KW)^2); a triple of indices
   permits only the shore of its own color.
2. With probability tending to one the following link property holds
   simultaneously: for every subset (A) of an individual shore with
   (|A|\ge K^{-e}W), and every exterior set (S) of size at most
   (10 K^\lambda |A|), there is an inserted hyperedge meeting (A) and
   avoiding (S). Indeed, before forbidden vertices there are
   (\Omega(|A| K^2 W^2)) trials; the forbidden vertices discard at most
   (O(|A||S|KW)), a vanishing fraction. The failure probability is
   (\exp(-\Omega(K^\delta |A|))), while for each fixed size of (A) the
   number of tests is at most (\exp(O(K^\lambda |A|\log K))), including
   the source shore. Summation over the sizes preserves convergence to zero.
3. Simultaneously, each vertex participates in (O(K^\delta)) edges
   overall, and (O(1)) edges going into any particular other frame. The
   first assertion uses a binomial upper tail and union bound; the second
   uses a constant-order tail with mean (O(K^{\delta-1})), choosing the
   order sufficiently large to union-bound over (O(K^2W)) pairs.
   The expected number of Berge cycles of lengths 2, 3 and 4 is
   (O(K^{4\delta})): for length (j) there are at most
   (O((KW)^{2j})) choices of intersection vertices and third vertices,
   and each has probability at most (p^j). Choose
   (4\delta<d<\nu-e). With high probability there are at most (K^d)
   such cycles. Disable one vertex per such cycle, removing all hyperedges
   through it but keeping the empty template position. For a surviving
   source set of size at least (K^{-e}W), the same link property with
   (9K^\lambda |A|) survives: add the disabled vertices outside its
   frame to the proposed forbidden set. The link's maximal matching
   therefore has more than (4 K^\lambda |A|) edges. Equivalently, one can
   test a set with disabled vertices by first discarding them and giving a
   factor of two in the cutoff and a fixed-factor slack in the bound.
4. Make a graph by taking the shadow of each remaining hypergraph, and add
   exactly all cross-color edges joining the two shores of one frame. In
   each one-color shadow every triangle is a hyperedge (a non-hyperedge
   triangle gives a Berge 3-cycle by linearity). There is no induced
   4-cycle in a shadow: its four edges have four distinct covering
   hyperedges (two adjacent edges in one hyperedge would give a chord),
   hence would give a Berge 4-cycle. Every triangle of the combined
   graph is monochromatic: a mixed triangle would require an edge inside
   one shore. In an induced prism the two triangles cannot have the same
   color, since each pair of matched rungs and the two corresponding
   triangle edges induce a 4-cycle. Opposite colors require the same
   three indices for the rungs; the disjoint color tables rule this out.
   The same argument for the exterior four vertices shows there is no
   opposite-shore switch, even ignoring all root–exterior incidences.
5. Blow up every template vertex, disabled ones included, to a clique of
   any integer size (m). Prism-freeness is unchanged: two vertices in
   one clique are adjacent true twins and the triangular prism contains
   no pair of adjacent true twins. Each raw shore now has width (w=Wm).
   Every vertex has degree at most (w+O((1+K^\delta)m)<y|V|), since
   (|V|=2KWm). Into another frame each vertex sees (O(m)\le y^b w),
   so all rainbow triangles on distinct frames are good in the sense of
   the main round note. For any raw source subset of size at least
   (2K^{-e}w), its occupied, non-disabled template positions have size
   at least (|A|/(2m)\ge K^{-e}W). A link matching in the template lifts
   to (m) disjoint exterior pairs per edge, each genuinely witnessed by
   some root of (A). Thus the good link contains at least
   (K^\lambda |A|) disjoint exterior pairs for every such source.
   Opposite-shore switches remain absent: outside the source frame their
   two cross-color matching edges would have to join corresponding
   indices of the opposite colored hyperedges. The index triple would
   have to have both colors.
6. In any (y^2)-sparse induced set (U) (using
   (\Delta(G[U])\le y^2|U|)), the clique above one position contributes
   at most (y^2|U|+1) vertices. Thus
   (|U|\le 2KW(y^2|U|+1)\le |U|/2+2KW) for large (K), giving
   (|U|\le4KW). Choose (m>2K^B) for strict failure at the prescribed
   width. Taking (m) sufficiently large also gives
   (\omega(G)\ge m>|V|^c) for any fixed (0<c<1). In particular this
   family does not have the global small clique–stable-set product of
   an inherited-critical counterexample.

The compatible-switch upper bound of the main note is therefore not
complemented by a lower bound from good link expansion alone. Further
criticality information relating opposite shores is necessary for that
route. This construction does not say that the other necessary
consequences of criticality hold.
