# Dot-2 round 9 — certifying contacts before trying to synchronize them

Start: 82a7d9270664eb266b6a2b4348e84e1c89f67430. Six Astra 6.2
Ultra. Only the remaining prism-free orientation is addressed.

## 1. One-defect exactness and several actual defects

An \(\eta\)-clean signed array consists of disjoint equal-width
blocks \(A_i\), of width \(w\), and a template graph \(H\) on their
indices. Between distinct \(A_i,A_j\), every vertex has at most
\(\eta w\) wrong incidences into the opposite block (a missing
edge if \(ij\in H\), an edge otherwise), in both directions.

**One-defect exactness.** If flipping a single pair \(ij\) in
\(H[S]\) for a six-index set \(S\) gives the triangular prism,
then the pair of blocks \(A_i,A_j\) is exactly of its template
color. Any real wrong pair can be fixed first. Choose the other
four representatives in their blocks in order: each earlier
representative excludes at most \(\eta w\) vertices by the
required base color, so there is always a choice if \(5\eta<1\).
The resulting actual induced graph would be the prism. This
requires **no trimming** of a certified pair. In particular every
induced \(\overline{P_6}\) in \(H\) has an exposed present edge:
delete the edge joining the endpoints of its complementary
\(P_6\), to obtain the prism. Its pair is thus exactly complete
in \(J\). If a set of indices is independent in the graph of
exposed-present pairs, its induced base template is
\(\overline{P_6}\)-free, so the existing path theorem applies to
that template (not automatically to its actual block union).
The source for the path input is
[Nguyen, Erdős–Hajnal for excluding paths](https://arxiv.org/abs/2610.24887).

**Matching of defects.** More generally let the pairs to be
flipped on a six-index template be a matching of indices.
Suppose each corresponding actual defect graph has a matching
of size at least \(\tau w\). Independently sample one actual
defect edge uniformly from each matching, and a uniform
representative for every leftover index. An endpoint has
marginal mass at most \(1/(\tau w)\). For each unflipped
pair its two checks use independent samples, so conditioning on
one endpoint bounds the chance of a wrong value by \(\eta/\tau\).
If \(15\eta<\tau\), at least one choice realizes the entire
modified pattern. For a prism pattern this rules out having all
designated defect capacities at once. One of the flipped pairs
can instead use an arbitrary fixed wrong pair: other samples
remain independent and every affected base check still has at
least one random endpoint. By using endpoints of a maximal
matching, at least one non-distinguished pair has a defect
cover of order \(<2\tau w\) when the hypotheses would otherwise
hold. If flips share an index, independence is lost; a pair of
large matchings may have disjoint support on that index.

The argument applies also to two base triangles that are
anticomplete to each other on six distinct indices. The broad
positive defect pairs between them cannot contain a three-edge
matching. This constrains actual matching capacity rather than
just the Hamming distance of the chosen representative pattern.
It still supplies no polynomial subarray of compatible labels
and no bound forcing a large independent set of exposed pairs.

## 2. A constant-width correction on witnessed sparse pairs

Suppose now that each \(A_i\) is actually an exact complete join
of three equal-width raw shores (center, pool, roof), with
\(\eta w\) cross caps between any two shores on distinct indices
in the declared defect orientation. Such a frame is available
from the exact-join viral construction, with changed fixed raw
width exponent, when its input hypotheses hold. For a pair
declared **near-anticomplete**, assume one prechosen center
vertex in each of the two center shores forms a genuine
\(J\)-edge. In each pool shore remove all neighbors of the
other center, costing at most \(\eta w\) per center. If a
crossing remains between pool shores, this crossing and the
center edge are the two rungs of an induced square with the
two own center-to-pool edges. Choose one roof vertex per
frame, complete to its own center and pool by the exact
three-shore join, and avoid neighbors of the foreign center,
pool vertex and then roof by the cross caps. This makes a
prism. Thus all witnessed sparse pairs become exactly
anticomplete simultaneously at widths \((1-k\eta)w\).

There is an analogous constant-width dense correction if a
common \(G=\overline J\) roof rail is available on each side.
One way to obtain roofs without changing the existing frames:
a dense \(J\)-target edge \(ij\) lies on a fixed induced target
square \(i-j-\ell-m-i\). If a \(G\)-edge between actual centers
in \(i,j\), plus an additional \(G\)-edge between the trimmed
pools, gives the two crosses, choose the \(G\) roof of the
\(i\) side in \(\ell\) and of the \(j\) side in \(m\). The
target relations make the two \(G\) roofs nonadjacent to
each other and to the wrong side, and adjacent to the
respective center and pool. Each greedy representative loses
only \(O(\eta)w\) by the clean-array assumption. This realizes
induced \(C_6\) in \(G\), so the additional crossing was
impossible. The conditional two colors now both have instances
where a small number of center witnesses purifies many pairs
without the earlier polynomial width loss **per pair**.
What is not provided is a distribution of actual centers
witnessing enough of the needed pairs at once.

## 3. Fixed target frame, generalized to two endpoint galleries

Use the notation of round 8 for opposing good exports from
one exact source frame, but allow first endpoints \(U=(u_r)\)
and \(P=(p_t)\) to occupy entirely different original target
frames. Let their matched tails be \(V=(v_r)\), \(Q=(q_t)\).
Assume first that the four exterior galleries are disjoint;
overlaps that make two triangles non-disjoint must be charged
separately. For each pair of exports whose four wrong root
incidences vanish, the actual two-by-two exterior matrix
\[
  \begin{pmatrix} u_r p_t & u_r q_t\\ v_r p_t&v_r q_t \end{pmatrix}
\]
cannot be a permutation matrix. A permutation matrix gives
the two exterior rungs and the exact own root rung. The
number of exceptional root pairs is at most
\(2y^b w(m_A+m_B)\), from goodness into the **full original
source** and the distinct roots. Consequently
\[
 e(V,Q)\ \le\ \overline e(U,P)+e(U,Q)+e(V,P)
       +2y^b w(m_A+m_B)
\]
where \(\overline e\) counts actual missing edges. Thus one
shared target is not necessary if its true complete relation
and the two opposite cross caps can be recovered between
different endpoint galleries. Merely purifying \(U,P\)
does not ensure those caps: each second endpoint was
originally good only into frames occupied by its own triangle.

Stronger exact version without degree bounds: for each actual
exterior edge \(f\), let \(R_A(f)\) be the true set of its
eligible roots in the first source shore, and define \(R_B(g)\)
on the second. If \(f,g\) are disjoint and their four ends
form a genuine switch, then either
\(R_A(f)\subseteq N(g)\) or \(R_B(g)\subseteq N(f)\),
where \(N(g)\) denotes the union of the neighborhoods of
the two endpoints. Otherwise choose a root outside each
opposite union; a prism results. This is a containment about
actual supports, not an independence assumption. It induces
a bounded-outdegree orientation on the switch graph of
root-disjoint exporter families, but without a further root
reuse constraint it recovers only the round-8 density upper
bound, not an overlap lower bound.

## 4. A simultaneous bank cut from common wrong contacts

Take exact raw frames \((C_i,Y_i)\), each shore width \(w\)
(\(C_i\) need not be a clique). Choose roots \(x_i\in Y_i\)
which are pairwise nonadjacent and each have at least \(d w\)
neighbors within its own \(Y_i\). For each pair \(i,j\), suppose
there are nonadjacent actual anchors \(a_{ij}\in C_i\),
\(b_{ij}\in C_j\), both seen by **both** chosen roots.
Assume opposite root-to-bank degrees and the degrees of the
specified opposite anchors to each bank are at most \(\theta w\).
Keep the actual internal neighborhood of each \(x_i\) in
its own bank, deleting every other root's neighbors and the
neighbors of each selected opposite anchor. Cost per bank is
at most \(2(k-1)\theta w\). If a surviving crossing \(uv\)
between banks \(i,j\) exists, the triangles
\((x_i,a_{ij},u)\), \((x_j,b_{ij},v)\) have exactly the rungs
\(x_i b_{ij},x_j a_{ij},uv\), a prism. Hence the residual is
an actual anticomplete array with width at least
\((d-2(k-1)\theta)w\).

In the tilted setup this directly gives a contradiction when,
for example, \(k\asymp y^{-A}\), \(w\gtrsim y^Bz\),
\(d\gtrsim y^D\), \(\theta\ll y^{D+A}\), and
\(A>(B+D)s\), by summing \(s\)-powers of the retained
widths. This is a genuine all-scale closure of the conditional
case: the cuts are made on the original neighborhoods, with
no sequential loss of \(d\) at each pair. The assumption is
on **the same** pairwise nonadjacent roots, not merely large
total spill in a table. A simple noncritical separation:
take mutually anticomplete anchor cliques, and a bipartite
root graph. Let each anchor clique have neighbors on only
one of its two root sides (own bank on that side); arbitrary
spill within that side and arbitrary other-side root contacts
do not force the shared-root condition. This graph is prism-free:
each triangle contains at least two anchors from one clique,
two triangles on the same anchor clique have at least four
cross edges, while for different cliques cross edges are
incident to the at most two root vertices and cannot give
three disjoint rungs. Inherited \(\alpha\) rejects broad
same-side anticomplete banks in a long tilted array.

## 5. Verified limits and corrected bookkeeping

- Exact three-shore joins in §2 do not need a new viral graph:
  get one exact pair by the known localized \(\overline{P_6}\)
  argument and get a second exact pair inside one side,
  retaining the opposite first side. There are only two
  fixed polynomial width losses; absence of two-sided
  contraction must cover that larger fixed exponent.
- In the round-8 two-bank path proof, if an initial exterior taboo
  already occupies the allowed \(zt^s/16\), use total budget
  \(zt^s/8\) in the breadth-first recurrence to leave room for
  greedy disjoint interiors. The recurrence
  \(x\mapsto x^s-2t-t^s/8\ge(3/4)x^s\) still holds for small
  \(t\) and \(x\ge t\). No fixed path length is obtained.
- A variable connection between two wide opposite banks does not
  produce a required \(P_4/P_5\): in the independent blowup
  of \(P_6\), the end banks have many endpoint-\(P_4\) exports
  yet their mutual distance is exactly five. This is not a
  two-sided stopping counterexample (it is bipartite).
  Also, an induced \(P_5\) in \(J\) cannot be completed by
  one vertex into a prism: deleting any prism vertex gives
  the six-edge house, not a five-vertex path. The orientation
  and exact traces of a useful short connection are essential.
- Neither exposed-pair exactness nor the matched-defect test
  proves that a long sufficiently clean signed array exists
  in an arbitrary tilted host. The simultaneous correction
  condition in §4 is not supplied by current export bounds.

## 6. Averaged width transfer, and a union cut from actual houses

The synchronized-root test of §4 has a version that only controls
average pair losses. Fix actual roots \(x_i\) and actual protected
neighborhoods \(T_i\subseteq N_{Y_i}(x_i)\). For pair \(ij\) mark
failure if the roots are adjacent or the required two nonadjacent
anchors cannot be found. On each successful pair fix such anchors
and let \(L_{ij}\subseteq T_i\) be exactly the vertices to remove
for the prism test (neighbors of the foreign root or anchor;
in a near-complete own join also own-anchor nonneighbors).
Set \(b_i=(|T_i|/z)^s\), and set \(e_{ij}=1\) on failure,
\(e_{ij}=|L_{ij}|/|T_i|\) on success. Then for arbitrary
selection probabilities \(p_i\), tilted criticality forces
\[
  \sum_i p_i b_i\ \le\
   1+\sum_{i\ne j}p_i p_j b_i e_{ij}.
\]
Indeed sample indices independently, discard the endpoints of
every failed selected pair, and remove the union of the retained
pairwise losses. The remaining sets are exactly anticomplete
by §4. Fractional losses bound the loss of \(s\)-power since
\(u^s\ge u\) for \(0\le u\le1\); take expectations and use the
same inequality even where its lower bound is negative. The
same bound can then be averaged over any distribution of chosen
roots, keeping the root-dependent losses and widths inside the
expectation. In particular with equalized width \(t z\),
\(k\ge2/t^s\), and average failure/trim rate smaller than
\(t^s/16\), sample at \(p=2/(k t^s)\). The left hand side is
2 and the right hand side is at most \(1+1/4\), a contradiction.
This repairs the loss budget to an **average** \(y^{(B+D)s}\)
scale rather than requiring every pair succeed. It does not show
that many pairs have simultaneous mutual exposure at this rate.

A separate union lemma uses actual short cross triangles instead
of synchronized matching choices. Fix adjacent \(x,y\) in \(J\).
Take \(A\subset N(x)\setminus N[y]\), \(B\subset N(y)\setminus N[x]\),
\(C\subset N(x)\cap N(y)\), and a region \(W\) anticomplete to
\(\{x,y\}\), all disjoint from the anchors. Let \(W'\) consist
of vertices \(w\in W\) with an **actual** edge \(ab\) between
\(N_A(w)\) and \(N_B(w)\). Then for any such witnessing edge
\[
     N_C(w)\subseteq N_C(a)\cup N_C(b).
\]
Otherwise a vertex \(c\in C\) seeing \(w\) but not \(a,b\)
would give prism triangles \((w,a,b)\), \((c,x,y)\), with
rungs \(wc,ax,by\). In particular if each potential \(a,b\)
has at most \(\eta|C|\) neighbors in \(C\), **every** vertex
of the union \(W'\) has degree at most \(2\eta|C|\) into \(C\).
A reverse Markov trim of half of \(C\) yields symmetric
\(O(\eta)\) relative cross caps without any common choice
of \(ab\). Equivalently a high-\(C\) vertex in \(W\)
cannot have an edge between its two actual private-neighbor
sets. The lemma requires a large union of actual roofs; two
large neighbor frontiers alone can contain no such actual
A–B edge, so it is not an unconditional cut.

## 7. Eliminate shared-root reuse by keeping a third exact tail

There is a stronger version of §4 if each frame has three
exact mutually joined shores \(A_i,R_i,T_i\), of equal width.
Freeze the entire thick tail \(T_i\). For pair \(i,j\), suppose
there are witnesses \(a\in A_i,x\in R_i\), \(b\in A_j,z'\in R_j\)
whose actual cross graph is an induced \(2K_2\), and each of the
two witnesses on either side has degree at most \(\theta w\)
into the opposite \(T\)-shore. The choices of \(x,z'\) can now
depend on the pair, with no reuse requirement. Delete neighbors
of \(b,z'\) in \(T_i\) and of \(a,x\) in \(T_j\), at cost
\(\le 2\theta w\) per tail. The four witnesses form a square
(their own edges are exact). Any remaining tail edge forms a
prism as the third rung with that induced cross matching.
Thus every successful pair has an exact anticomplete cut on
the **same** original fixed tails. The average-loss inequality
of §6 applies, with \(e_{ij}\le 2\theta\) at successful pairs,
and gives a long forbidden anti array as soon as the average
failed fraction plus trims is \(< (w/z)^s/16\) with
\(k(w/z)^s\ge2\). This removes the need to recover the same root
for every pair, and does not lose an internal-neighborhood
factor in the tail width.

For example, after filtering actual rows with excessive degree
into the relevant foreign tails, two disjoint strong cells
in the real two-by-two \((A_i,R_i)\)-to-\((A_j,R_j)\) contact
matrix supply such a \(2K_2\): insist on actual matchings of
size \(\tau w\) in the two cells, and cross max caps
\(\eta w\) in the two off-cells with \(2\eta<\tau\).
Independent sampling from the matchings avoids the two chords.
For one fixed tail high-to-tail rows number at most \(yz/\theta\)
by averaging. This quantifies filtering but does not ensure the
two disjoint strong cells often enough.

**Why mere heavy contact on every pair is insufficient.**
For \(k\) exact three-rail frames, choose one ordered rail contact
independently uniformly among the nine possibilities on each
unordered frame pair. In the chosen cell put an actual perfect
matching of structural vertices, and no other contact. Choose
these matchings as cyclic shifts, with distinct powers of two
\(2^{e_{ij}}\) on oriented low-to-high frame pairs and modulus
greater than three times the largest shift. A rainbow triangle
would give a signed sum of three distinct powers of two equal
to zero, impossible even modulo the chosen modulus. Within two
frames a triangle cannot use the unique contact cell twice
while having an internal edge (each original rail is stable).
All triangles therefore live within single frames. The graph
is prism-free: two triangles in one frame have extra crossings,
and two triangles from different frames have at most one rung.
Equal clique substitution preserves this and gives each
contact cell an actual full-width matching; its cross
relative degree can be arbitrarily small. For a fixed choice
of \(l\) frames and one rail per frame the probability of exact
anti is \((8/9)^{\binom l2}\), and a matching cannot disappear
under trimming less than half of both sides. A union bound over
\(\binom{k}{l}3^l\) choices excludes \(l\gg\log k\)
such anticomplete selections for some instance. This is
noncritical: in particular there are no ordinary rainbow
triangle witnesses at all, so the round-7 large-array tests
already exclude it at the relevant retained widths. It refutes
only the shortcut from large pair matching mass to two-cell
synchronization, not the use of inherited witness abundance.
