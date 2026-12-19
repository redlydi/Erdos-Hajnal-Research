# Round 7 — exact-width switch barrier, including band expansion

**Proved countermodel to a proposed intermediate inference, not to the
conjecture.** Both round 6 export and its ordinary band expansion hold at
the correct raw width in the following graph. The graph fails inherited
criticality on coarse shores. For the switch test, as throughout this
project, the two roots are on opposite shores of the **same raw frame**.

## 1. Construction before adding expansion

Take many copies of any fixed simple cubic bipartite graph, for example
\(K_{3,3}\). Its edges furnish \(N\) coarse indices. The three edges at
a left vertex give one red triple; those at a right vertex give a blue
triple. Within each color these are disjoint triples partitioning the
indices; no red triple equals a blue triple (simplicity suffices).
There are \(Q=\Theta(N)\) copies. Set \(y=1/N\), fix \(0<\lambda<b<1\)
and \(B>1+\lambda\), put \(W=\lceil 2 y^{-b}\rceil\), and take an
integer \(R\asymp y^{-B}/(2N)\).

First give each coarse frame \(i\) two shores, each with \(W\) vertices
labelled \(1,\ldots,W\), with exact complete own join and no internal
edges. For each red triple and label, join the three vertices of that
label on the first shores into a triangle. Do the analogous operation
on the second shores for blue. Then replace every labelled vertex by
a clique of size \(s\) divisible by \(R\). Write \(S=Ws\) for the
coarse shore size and \(z=2N S\). Split each label clique into \(R\)
equal slices and align slices arbitrarily over the two shores of one
coarse frame into \(R\) new raw frames of width \(w=S/R\). These cover
all vertices and \(w\asymp y^B z\).

In the quotient before clique substitution, all triangles are
monochromatic and use a local colored triple and a single label:
a mixed triangle would require an internal edge in one coarse shore.
Within one color the triangles lie in distinct disjoint \(K_3\)
components, so cannot form a prism. Across colors the three matching
edges of a prism must be own joins, so both triangles would use the
same coarse triple. This is impossible. Clique substitution
preserves the conclusion since no two vertices of an induced prism
are adjacent true twins. Maximum degree is at most \(S+3s-1<yz\)
for large \(N\). Every induced nonempty set \(U\) has at least
\(|U|/(2NW)\) vertices in some one clique; with \(b<1\), this is
\(>2y^2|U|\) for large \(N\). Thus at any fixed width
\(|U|\ge y^D z\), choosing \(s\) sufficiently large in \(y,D\) absorbs
the additive 1 and prevents a \(y^2\)-sparse set.

For each label represented among the roots \(A\) in one raw shore, take
the \(s\) disjoint same-label pairs between the other two coarse shores
of that colored triple (all \(s\) endpoints in each shore are
available). Since a raw shore has at most \(s/R\) vertices of each
label, this gives at least \(R|A|\) disjoint actual exterior witnesses.
Each witness sees at most \(s/R \le y^b w\) vertices in each other
occupied full original raw frame. Every good triangle in fact uses
three distinct coarse frames: two vertices in the same coarse frame
would see the entire opposite raw shore there, violating the cap.
Thus an opposite switch for one raw source would require identical
two exterior coarse indices via the two opposite-color own rungs,
which is impossible by disjointness of red and blue triples. This
satisfies, and strengthens, the good-link conclusion even for small
source sets; \(R/y^{-\lambda}\to\infty\).

## 2. Add genuine vertex expansion, without giving a switch

Now also fix \(a>2\lambda\) and \(\lambda<d<b\). At the labelled
quotient level choose a random bipartite graph on a balanced split
of the \(Q\) copies, with probability \(Q^{d-1}\) independently for
each potential edge. For each edge choose one coarse shore at each
end independently uniformly from that copy's fixed palette, and add
exactly the same-label edges between these two shores. These are the
only inter-copy edges.

The resulting graph on coarse shores (only new contact edges) has
maximum degree \(O(Q^d)\). With probability tending to one every shore
set \(I\) of size at most \(C Q^{1-a+\lambda}\) has at least
\(10N^\lambda|I|\) exterior neighboring shore nodes, for any fixed \(C\).
To see this, one side of the bipartition contains at least \(|I|/2\)
of its shores. Choose one designated such shore in each of the
corresponding copies, keeping \(\Omega(|I|)\) source copies.
If expansion fails, the target copies containing all the neighboring
shores or input shores number at most \(O(Q^\lambda|I|)=o(Q)\).
For a fixed source \(I\) and such a candidate target-copy set, the
probability of no edge with the designated source shore to the
remaining opposite copies is at most \(\exp(-\Omega(Q^d|I|))\);
the edges involve distinct random trials. The logarithm of the number
of tests with a prescribed size is \(O(Q^\lambda |I|\log Q)\).
This is smaller by a diverging factor, and summing over sizes gives
the claim. The degree bound is a Chernoff union bound. Fix such a
choice, then perform the same clique substitution and raw slicing.

For a real set \(U\) of size at most \(y^a z\), suppose its actual
outside neighborhood has size \(< y^{-\lambda}|U|\).
If \(U\) hits \(t\) coarse frames the own joins contribute at least
\(tS-|U|\) exterior vertices. Thus \(t\le
(1+y^{-\lambda})|U|/S=O(Q^{1-a+\lambda})\).
For each label, let \(I\) be the coarse shores with that label active
in \(U\), so \(|I|\le2t\). Its exterior neighboring shore nodes in
the new contact graph add \(s\) actual vertices per node, all outside
\(U\). Sum over labels, whose contributions are disjoint. The result
is at least \(10N^\lambda s\) times the number of active
shore–label pairs, hence at least \(10y^{-\lambda}|U|\), a contradiction.
This gives ordinary band expansion uniformly down to one vertex.

The new max degree is still at most \(S+O(Q^d s)+3s-1<yz\).
There is no new quotient triangle spanning two copies, since each
vertex has at most one neighbor in any other given copy; a triangle in
three copies would project into the bipartite contact graph. A prism
with its two triangles in different copies cannot obtain its three
rungs: one contact between those copies uses only one shore at either
end, whereas each triangle uses three distinct coarse shores.
Thus prism-freeness and goodness of the original exports persist; no
new good witness triangles or opposite switches occur. The argument
against \(y^2\)-sparsity is unchanged.

## 3. What inherited criticality rules out

Use just one coarse shore per index. The graph of nonempty contacts
between them has degree \(O(N^d)\), counting all colors and connector
edges. It has a stable family of \(\Omega(N^{1-d})\) indices by the
greedy bound. The corresponding whole shores are truly anticomplete.
If a product-\(c\)-critical graph on these \(z\) vertices were possible,
the sum of their \(c\)-powers would be at least
\(\Omega(z^c N^{1-d-c})>z^c\) for \(c<1-d\). The same obstruction
holds with local relative exponent \(s<c+(1-d-c)=1-d\) in place of
\(c\). Thus both link covers and ordinary small-set expansion miss an
actual constraint at coarse scale.

A second convenient all-scale test uses real matching mass. Given \(k\)
disjoint equal-width \(w\) groups and fixed maximal cross matchings
\(M_{ij}\), select \(\ell=\lceil 3(2z/w)^s\rceil\le k\) groups
uniformly and discard the endpoints of every chosen pair matching.
The expected discarded mass is at most
\(2\ell(\ell-1)\sum |M_{ij}|/[k(k-1)]\).
If this is \(<\ell w/4\), some choice leaves at least \(\ell/2\)
groups of width \(\ge w/2\) with no cross edges, contradicting
\((\ell/2)(w/(2z))^s>1\) by local heredity. Therefore
\(\sum |M_{ij}|=\Omega(k^2w(w/z)^s)\) in the appropriate range.
This applies to any refinement into true vertex groups, not a
selected-side label graph. The countermodel's coarse quotient
violates the criterion by a power at small \(s\).

**Direct pointwise rejection.** Let \(A\) be an entire inflated base
copy of the fixed cubic bipartite graph (all of its coarse frames
and labels). It has mass \(\Theta(yz)\) and its outside boundary
has mass \(O(N^d S)=O(y^{1-d}z)\) by the connector max-degree bound.
The tilted pointwise inequality
\(b_A\ge (|A|/z)^\sigma-|A|/z\), with local exponent \(\sigma\),
would require \(\Omega(y^\sigma)\) boundary fraction. Thus the
actual copy already violates it for every \(\sigma<1-d\); the
argument does not depend on recognizing individual twin modules.

### Optional: full band-parameter refinement

The assumption \(a>2\lambda\) in the simple equal-label proof can be
replaced by any \(a>\lambda\). Take
\(W=\lceil 2N^{b'}\rceil\) with \(\max(b,\lambda)<b'<1\) and choose
\(\lambda<d<b'\). On each connector use an independent uniform
bijection of the \(W\) labels, instead of matching equal labels.
Each vertex still has at most one quotient neighbor in a connected
copy. Thus the prism, good-link, no-switch and degree proofs remain
valid; the no-contraction argument uses \(b'<1\).

Here are the additional probability estimates. In the coarse graph
with high probability all shores have degree at least \(c_0 N^d\)
for a fixed \(c_0>0\). Simultaneously, between every source side set
of \(h\) shores and every target side set of at most \(C N^\lambda h\)
shores, for \(h\le 1+C' N^{1-a}\), there are fewer than
\(c_0 N^d h/2\) contacts. For fixed sets the mean is
\(O(N^{d-1}h\cdot N^\lambda h)=o(N^d h)\); independent copy-pair
trials give tail at most \(\exp(-\Omega(N^d h))\) at the indicated
threshold. The logarithm of the number of tests is
\(O(N^\lambda h\log N)\), so the assertion follows by a union bound;
the minimum-degree assertion uses an ordinary Chernoff bound.
Fix such a coarse instance. For a test set of \(u\) quotient vertices
in one copy side, \(1\le u\le C'' N^{1-a}W\), test a possible
opposite neighbor set of size at most \(10N^\lambda u\). At most
\(20N^\lambda u/W\) target shores contain more than half their labels
in that set. Take \(h=\max(1,\lfloor u/(4W)\rfloor)\) in the coarse
estimate. Fewer than \(h\) source shores can have at least half the
minimum degree into these bad target shores; these source shores
carry fewer than \(u/4\) active labels (none if \(h=1\)).
On every remaining source shore each of at least \(c_0N^d/2\)
connectors goes into a target with at most \(W/2\) allowed labels.
A permutation maps \(r\) distinct specified labels into that target
with probability at most \(2^{-r}\). Independence of the connectors
makes the probability of passing the whole test at most
\(\exp(-\Omega(N^d u))\). Union-bound over tests, whose log count
is \(O(N^\lambda u\log(NW))\). Thus the quotient expands by
\(10N^\lambda\) on either copy side up to that size.

For a real set \(U\) of width at most \(y^a z\), use the side of
copies having at least half its mass. It occupies at least
\(\lceil |U|/(2s)\rceil\) distinct quotient vertices there; choose
exactly that many, still within the allowed size with a fixed
constant. The expansion test supplies whole neighbor cliques
on the other copy side. Subtracting \(|U|\) from their combined
mass still gives a boundary larger than \(y^{-\lambda}|U|\).
The concrete pointwise failure on a whole copy is unchanged.
