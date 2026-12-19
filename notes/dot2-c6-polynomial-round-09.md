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
