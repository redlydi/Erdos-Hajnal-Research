# Round 8 — good endpoint paths do not synchronize on one bank

A deterministic construction separates endpoint and clique export from
opposite alignment, at the exact raw width. It is not critical and
fails the **every eligible rebase** assertion. It only obstructs the
prism-side contraction, not two-sided polynomial restriction.

Fix \(0<\lambda,b<1\) with \(\lambda+b<1\); choose
\(d>\lambda,\ v>b,\ d+v<1\).
Take \(g=\lceil y^{-d}\rceil,\ W=\lceil y^{-v}\rceil\).
A local component has \(g^2\) frames indexed by \((a,b_0)\in[g]^2\)
(two shores and \(W\) labels per shore). Opposite shores of each
frame are exactly joined. On the first shore, equal labels within
one row form a clique across columns, and for each label there
is a single bridge per distinct row pair:
\((a,c)\)--\((c,a)\). On the second shore use the transposed rule,
with column cliques and analogous bridges. There are no other
opposite-shore contacts. Before clique substitution each shore of an
individual frame is stable.

Every triangle is monochromatic and remains in one row-clique or
column-clique. Indeed every vertex has at most one bridge, there is
only one bridge with the prescribed label between two distinct rows
(resp. columns), and a mixed triangle would require an internal edge
in a raw shore. A prism with two first-shore triangles or two
second-shore triangles is impossible: in the same clique there are
unwanted edges; distinct cliques have at most one edge between them.
Across colors three rungs must be own joins and the index triples
would have to be identical; no row triple equals a column triple.
Therefore the graph is prism-free. Substitute a clique of order \(m\)
for every label vertex; prism-freeness persists because the prism
has no adjacent true twins. Now the raw width is \(w=Wm\).

A fixed first-shore label root \((a,b_0)\) has, for every
\(c\notin\{a,b_0\}\), an actual induced endpoint path
\[
  (a,b_0),\quad(a,c),\quad(c,a),\quad(c,c)
\]
on the same label. The middle edge is its designated bridge and
the two end edges are row-clique edges. The three off-path pairs
are nonedges by the choice of \(c\). All occupied frames are
distinct and the degree into each other occupied raw full frame is
at most \(m\le y^b w\). Their exterior triples are disjoint as \(c\)
varies. The analogous transposed statement holds for second-shore
roots. Each active label in any source fragment contributes the
same disjoint collection of \(m(g-2)\) actual exterior triples, and
different labels are disjoint; this is at least \((g-2)|A|\) for an
arbitrary source fragment \(A\). Monochromatic clique witnesses
of any fixed order follow by grouping the other frames in a row
or column in constant-size groups, and are likewise good.
There is no opposite-root triangle switch: its crossing rungs
would have to be own-frame edges, requiring a row and a column
triangle to use the same two target indices. The existence of
the paths or even of large cliques does not change this.

For exact raw scale put \(T=\lceil4/y\rceil\) disjoint parent
graphs, each the complete join of
\(L=\lceil y^{-B}/(2Tg^2)\rceil\) local components; choose
\(B>\max(1+2d,1+d+v)\). Joins and disjoint unions preserve
prism-freeness (both the prism and its complement are connected).
Then \(z=2TLg^2Wm,\ w/z\asymp y^B\), and \(\Delta<z/T\le yz\).
Good triangles and paths described above stay within one local
component; any edge across two local components of one parent is
high to the entire other raw frame, and there are no edges between
parents. The independence number of the whole graph is at most
\(2TgW=o(y^{-2})\): each local has \(2gW\) row/column label
cliques, and a stable set in a parent lies in a single local.
Hence for any prescribed fixed \(D>0\), take \(m\) large enough
that \(1/|U|\) is negligible for \(|U|\ge y^Dz\); greedy gives
\((\Delta(U)+1)/|U|\ge1/\alpha(U)\), ruling out a
\(y^2\)-sparse set of that width in this orientation.

**Explicit same-width rebase killing every good path.** Within
each parent align the \(2gW\) row/column label cliques from the
different locals in the same order. Their aligned unions are
true cliques, and partition the parent. Inside each aligned
clique, take \(2w\)-chunks in round-robin order over the local
contributors; each contributor supplies at most
\(\lceil2w/L\rceil\le w/2\) vertices to each chunk for small \(y\).
Every chunk splits into an exact complete pair of width \(w\).
The discarded fraction is \(\le 2W/(Lg)=o(1)\), so this is an
eligible full bank at the *same* raw width. A vertex in the same
parent sees all of each new frame outside its own local
component, at least \(3w/2\); other parents have zero contact.
Thus no edge between new original frames can participate in a
good export. Restricting the new bank cannot change goodness
(this is measured on its full original frames). This shows
precisely why the construction does not refute the rebase
quantifier.

It also fails two-sided restriction: in a whole parent the
complement has max degree at most the order of one local
component, a relative fraction \(1/L\) (below \(y^2\) for
\(B>3+2d\)). The complete-join padding also has obvious broad
high banks. Thus this is a separation of fixed-bank tests,
not a hypothetical two-sided critical obstruction.
