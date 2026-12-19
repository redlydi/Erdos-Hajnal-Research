# Round 8 companion — actual cut certificates

These are sufficient conditions in the prism-free complement. They are
not a proof of long synchronized arrays or the square step.

## 1. Purifying an already near-complete actual pair

Write \(G=\overline{J}\). Assume no induced set of order at least \(M\)
has maximum-degree fraction at most \(\delta\) in \(J\), or at most
\(\epsilon\) in \(G\). Let \(A,B\) be disjoint, with both directions
of the cross \(G\) maximum-degree fraction at most \(\xi\).
If both sides have order at least \(32M/\epsilon\) and
\(\xi\ll \delta\epsilon^3\), then there is an exactly
\(J\)-complete pair with sides in \(A,B\), each retaining
\(\Omega(\delta\epsilon^3)\) of the corresponding width.

For a set \(U\) of order \(\ge2M\), Markov degree trimming gives
\(e_J(U)>\delta|U|^2/8\) and \(e_G(U)>\epsilon|U|^2/8\).
For \(U\subseteq A\) of at least half the size of \(A\), at least
\(\epsilon |U|/8\) vertices have at least \(\epsilon |U|/8\)
\(G\)-neighbors within \(U\). Count \(J\)-edges among these neighbors;
there are \(\Omega(\delta\epsilon^3 |U|^3)\) incidences. Mark an
actual \(J\)-edge in \(A\) if its endpoints have at least
\(t_A=\gamma \delta\epsilon^3|A|\) common \(G\)-neighbors in \(A\),
for a small absolute \(\gamma\). Every such \(U\) has at least
\(\gamma'\delta\epsilon^3 |U|^2\) marked edges: unmarked edges
could account for at most \(t_A|U|^2/2\) incidences, and each
marked edge accounts for at most \(|U|\) incidences in \(U\).
Consequently at least half the vertices of each side have marked
degree \(\Omega(\delta\epsilon^3)\) times its width. (Otherwise
take a half-set of low-degree vertices and bound its marked edges
from above.) Call these high sets \(A^+,B^+\).

If there is no \(G\)-edge between \(A^+,B^+\), return them.
Otherwise select \(a_1b_1\) such an edge, take the marked-neighbor
pools in \(A,B\), and remove vertices seeing \(b_1,a_1\) respectively
in \(G\). Both pools retain \(\Omega(\delta\epsilon^3)\)
relative width. If there is a cross edge \(a_3b_3\) in \(G\)
between the pools, find common \(G\)-neighbors \(a_2\) of
\(a_1,a_3\) and \(b_2\) of \(b_1,b_3\) in their own sides.
Remove from the first pool all \(G\)-neighbors of \(b_1,b_3\)
and from the second all \(G\)-neighbors of \(a_1,a_3\); more than
\(\xi |B|\) second-side choices remain, so also take \(a_2b_2\)
to be a \(G\)-nonedge. The six vertices give the induced cycle
\(a_1 a_2 a_3 b_3 b_2 b_1 a_1\). The within-side closing
chords are precisely the marked \(J\)-edges. This is forbidden,
so the retained pools are exactly \(J\)-complete.

**Simultaneous use for actual centers.** In an array of \(k\)
pairwise near-complete sides with bidirectional \(G\) cross caps
\(\xi\), prechoose actual high centers \(a_i\), and trim each
marked-neighbor pool in its own side against all other centers,
losing at most \(k\xi|A_i|\) vertices. Whenever an actual
\(G\)-edge \(a_i a_j\) is present, the surviving pools are
exactly \(J\)-complete by the same induced-cycle test.
Thus contacts may be transferred on a specified actual center
graph without cascading the width loss. The argument does not
force the center graph to have a sufficiently large clique, or
assert purity for a nonedge of the center graph.

## 2. An actual pure pair inside adjacent anchors' private neighborhoods

Let \(x,y\) be adjacent in \(J\), and take disjoint
\(A\subseteq N_J(x)\setminus N_J[y]\),
\(B\subseteq N_J(y)\setminus N_J[x]\).
For any adjacent \(a,a'\in A\), the two opposite \(J\)-trace
differences on \(B\) are anticomplete: an edge across them with
the two actual anchors completes a prism. Choose an integer
\(1\le t\ll |B|\). Either there are two anticomplete \(t\)-sets
in \(B\), or one directed difference of every such adjacent
pair has size \(<t\). Bucket \(A\) by trace size on \(B\) in
intervals of width \(t\). The largest bucket has size
\(\Omega(t|A|/|B|)\); if this is at least \(2M\), the
no-sparse assumption yields a vertex \(a_0\) having
\(\Omega(\delta)\) of that bucket as actual neighbors.
Call those \(A'\). Each \(A'\)-row has both directed differences
with the trace of \(a_0\) of size \(<2t\).
Take the larger of that trace and its complement in \(B\), and
trim high-error vertices by averaging. This yields \(B'\) of
width at least \(|B|/4\) with both directed deviation caps
\(O(t/|B|)\) across \(A',B'\), from either a complete or an
anticomplete pair. Use §1 in the near-complete case.

For a near-anticomplete pair, at least half the vertices of
each side of order \(\ge4M\) have internal degree at least
\(\delta\) times the side width /8 (otherwise the low vertices
induce a forbidden sparse set). If the two high sets are
anticomplete, return them. Otherwise take an actual edge
\(a_1b_1\) joining those sets in \(J\), and keep
\(N_{A'}(a_1)\setminus N(b_1)\) and
\(N_{B'}(b_1)\setminus N(a_1)\). These pools have widths
\(\Omega(\delta)\) of their respective sides if \(t/|B|\ll\delta\).
A cross edge between the pools would close a prism with \(x,y\),
so they are exactly anticomplete. All witnesses are actual.

In the tilted setup, as one concrete rate choice, put
\(\delta=\epsilon=y^p\), \(p>1\), \(t=\lceil y^q |B|\rceil\),
\(q>4p\), and assume \(|A|,|B|\ge y^H z\). Choose fixed
\(D>H+q+5p+2\) and use the simultaneous stopping rule at
\(M=y^D z\) (choose \(c\) small). For \(y\) small this gives
an exact pure pair of widths at least
\(\Omega(y^{q+5p}|A|)\) and \(\Omega(y^{4p}|B|)\), or two
opposite-free \(t\)-sets inside \(B\). Rounding is paid by
\(z>y^{-(1-\eta)/c}\) and the strict inequalities. This still
requires both private-neighborhood sources wide, not supplied by
a general raw bank.

## 3. Weighted dual contact test on high banks

Let \(C_i,C_j\) be disjoint true cliques and \(Y_i,Y_j\) disjoint
banks, all four disjoint. Give each a vertex probability measure
\(\mu_i,\mu_j,\nu_i,\nu_j\) respectively. Let \(e\) be the actual
anchor–anchor cross density under \(\mu_i\otimes\mu_j\), and let
\(l_{ij},l_{ji}\) be wrong bank–anchor edge densities under the
respective product measures. Every bank row misses at most
\(p_i\) or \(p_j\) of its own clique measure. If the respective
cross-edge vertex covers on the anchor pair and bank pair all
have endpoint mass at least \(\tau\) and \(\sigma\), weighted
bipartite max flow gives a distribution of actual anchor edges
with marginals dominated by \(\mu_i/\tau,\mu_j/\tau\) and a
distribution of actual bank edges with marginals dominated by
\(\nu_i/\sigma,\nu_j/\sigma\). Independently sample a bank edge
and two anchor edges. These six vertices form a prism unless
there is an endpoint collision, a missed own edge, or an
unwanted cross edge. The sum of the failure bounds is
\[
  \frac{\max\mu_i+\max\mu_j}{\tau}
  +\frac{2(p_i+p_j)}{\tau}
  +\frac{2(l_{ij}+l_{ji})}{\sigma\tau}
  +\frac{2e}{\tau^2}.
\]
Thus if this is \(<1\), at least one of the two small *actual
covers* exists. The test allows unequal clique lengths and
controls row failures by measure rather than by a common
anchor count. It gives a pairwise alternative, not a way to
synchronize the cover type over many pairs.

## 4. A joint-activity criterion for independently pinned crown slots

Use round 7's pinned single-slot setup with \(k\) actual matched
nonedges between two cliques, and all cross edges between
distinct slots, joined to a fixed base clique. Choosing either
endpoint in each slot gives a true maximum clique. Two adjacent
clients cannot have opposite singleton signs at two different
slots. Let \(X,Y\) be client banks with at most \(\xi\) missing
cross-edge fraction. At a fixed slot write \(a,b\) for the
fractions of \(X\) with the two singleton signs and \(c,d\) for
\(Y\)'s fractions. Averaging the actual prism restriction gives
\[
   \sum_{\rm slots}(ad+bc)\le 1+\xi k .
\]
On a slot with \(a+b,c+d\ge\theta\), its best common endpoint
orientation incurs combined singleton-miss expectation
\(\min(a+c,b+d)\le4(ad+bc)/\theta\).
For equal dominant signs this follows since both dominant masses
are at least \(\theta/2\); for opposite dominant signs it follows
from the product of those two masses, since the smaller total
is bounded by the sum of the dominant masses. If at most \(m_0\)
slots violate activity and actual fixed-base plus zero-activity
defects are at most \(d_0\) per row, the chosen orientation gives
average misses in each bank at most
\(d_0+m_0+4(1+\xi k)/\theta\). Markov therefore gives at least half
of each bank high whenever the allowed miss count is at least
twice this bound. This uses actual joint activity, not merely
different labels. Opposite banks may have disjoint active
coordinate sets, on which the common-activity hypothesis
fails. Hence the displayed bound is a conditional orientation
rather than a solution of the high-bank case.

## 5. A new exact high-bank route for balanced missing incidence

Let the disjoint anchor cliques \(C=(a_i)_{i=1}^k,R=(b_i)_{i=1}^k\)
sit in opposite wide raw shores \(A,B\). The client sets
\(X\subseteq A\setminus C,\ Y\subseteq B\setminus R\) and anchors
are pairwise disjoint as needed. Suppose the actual missing
bipartite \(C\)–\(R\) graph \(H\) has max degree \(d\) and its
edges \(a_i b_i\) form a matching covering both sides. Put an arc
\(i\to j\) for each missing edge \(b_i a_j\). Assume this
directed graph is Eulerian (indegree equals outdegree vertexwise;
loops allowed), as happens for regular \(H\). Also assume that
\(X,Y\) have missing cross fraction at most \(\xi\), and every
anchor misses at most \(\xi\) of the *opposite* client bank.
Write \(u_i\) for the \(X\)-fraction missing \(a_i\), and \(v_i\)
for the \(Y\)-fraction missing \(b_i\). Assume every slot has
\(\max(u_i,v_i)\ge\theta\).

For each actual client edge \(xy\), set \(S=N_C(y)\setminus N_C(x)\),
\(T=N_R(x)\setminus N_R(y)\). The graph \(H[S,T]\) cannot contain
an induced \(2K_2\): its two disjoint missing rungs with opposite
client signs give \(C_6\) in the complement. A bipartite graph
without induced \(2K_2\) has nested row neighborhoods (and nested
column neighborhoods), so if its maximum degree is \(d\), at
most \(d\) rows and \(d\) columns are nonempty. Therefore
\(e(H[S,T])\le d^2\), and at most \(d\) of the original diagonal
matching edges lie there. Averaging over uniform \(x,y\), and
charging each excluded event \(xy\notin E(J)\), \(y\not\sim a_j\),
\(x\not\sim b_i\) by at most \(\xi\) per arc, gives
\[
  \sum_{i\to j}v_i u_j\le d^2+3\xi dk,\qquad
  \sum_i v_i u_i\le d+3\xi k .
\]

Prefer endpoint \(b_i\) if \(u_i\ge v_i\), and \(a_i\) otherwise.
The mean singleton defects for the two banks on this preferred
orientation combined are at most
\(\sum_i\min(u_i,v_i)\le\sqrt{k(d+3\xi k)}\); add at most
\(\xi k\) opposite-anchor defects in each bank. A forbidden
orientation cross arc goes from a \(b\)-preferred vertex to an
\(a\)-preferred vertex. Every reverse arc has weight
\(v_i u_j\ge\theta^2\). Balance gives exactly as many forbidden
as reverse arcs:
\[
    \#\text{forbidden}\le F=(d^2+3\xi dk)/\theta^2 .
\]
Deleting at most \(F\) endpoint labels leaves an actual
near-maximum orientation clique (known deficit), regardless
of expansion.

For an exact maximum, suppose additionally a fixed base clique
\(C_0\) is complete to all anchors, \(|C_0|+k=\omega(W_0)\) in
the reservoir \(W_0\) containing anchors and clients, and each
strong component of the Eulerian digraph satisfies
\(|E(S,\mathrm{component}\setminus S)|\ge
g\min(|S|,|\mathrm{component}\setminus S|)\) for all subsets.
Eulerian balance implies no arcs between components: any source
of the condensation has no outbound arcs by summing balance.
Round each component to whichever preferred sign is in the
majority, changing at most \(F/g\) labels by the expansion
hypothesis. This chooses a true maximum after adjoining \(C_0\).
If all clients miss at most \(d_0\) base vertices, each bank's
mean defect is at most
\[
 d_0+\sqrt{k(d+3\xi k)}+\xi k+F/g .
\]
An allowance of twice that gives at least half the actual bank
by Markov. This covers expanding strongly connected obstructions
in the balanced, covered-label regime. It does not derive
Eulerian balance, joint coverage, or the required anchors from
tilted criticality. Removing conflicted labels alone gives a
near-max clique, not a true maximum in the full reservoir.

## 6. Simultaneous exact cuts of either color from dual marked centers

In §1 one can also require the marked actual \(J\)-edge \(av\) to
have many common \(J\)-neighbors within its own block: every vertex
\(a\) has fewer than \(M_1\) neighbors \(v\) whose own-block
\(J\)-codegree with \(a\) is at most \(\delta M_1\). Otherwise the
set of these neighbors has maximum degree \(\le\delta M_1\)
and is a forbidden \(J\)-sparse set, provided \(M_1\ge M\).
Thus the high sets still have a positive fixed multiple of
\(\delta\epsilon^3\) marked degree if
\(M_1\ll\delta\epsilon^3\) times the raw width.

Take \(k\) raw blocks of common width \(w\) whose pairwise contacts
can each be declared near-complete or near-anticomplete, with
symmetric relative maximum degree \(\xi\) in the corresponding
defect graph; the declared color need not be the same across
pairs. Pick one high center per block and retain its dual marked
neighbor pool. Trim each pool against all foreign centers in
the corresponding defect orientation (loss at most \(k\xi w\)).
If \(k\xi\ll\delta\epsilon^3\), \(\xi w\ll\delta M_1\), every
pair whose centers form an actual defect edge becomes an exact
pair of its declared color on the simultaneous residual pools.
The near-complete case is §1. For the near-anticomplete case,
the center edge and a hypothetical residual defect edge give
the two cross rungs of an induced square with two within-block
\(J\)-edges. Each inside edge has \(>\delta M_1\) common
\(J\)-neighbors; choose one roof on each side excluding the
neighbors of both opposite endpoints and then the other roof,
at cost at most \(3\xi w\) per choice. This yields an induced
prism. The roofs are outside witnesses and need not survive
the simultaneous trimming. A pair with no defect anywhere
already stays pure. There is still no guarantee of witnessing
enough of the intermediate pairs by one choice of actual centers.

## 7. Two other conditions that distinguish real contacts from label tables

**Spectral variant of §5.** Suppose \(H\) is \(d\)-regular on
the equal marked sides and its centered adjacency operator
has norm \(\Lambda\). For \( \bar u=k^{-1}\sum u_i \),
\(\bar v=k^{-1}\sum v_i\), mixing gives
\[
  dk\bar u\bar v-\Lambda k\sqrt{\bar u\bar v}
  \le \sum_{i\to j} v_i u_j .
\]
This follows from the centered norm bound and
\(\sum u_i^2\le k\bar u,\ \sum v_i^2\le k\bar v\).
Combining with §5 yields
\(\min(\bar u,\bar v)\le \Lambda/d+\sqrt{d/k+3\xi}\)
without any covered-label condition. If \(H\) is also \(C_4\)-free,
a Ferrers rectangle has at most \(2d-1\) edges (at most one
row of degree at least 2, all nonempty rows share a neighbor);
the term \(d/k\) can be replaced by \(2/k\).
If \(C,R\) are themselves true local maxima, a sufficiently
small right-hand side gives a real high bank for one of them
by Markov. No spectral bound for arbitrary \(H\) is used.

**Complete-join zones cannot carry arbitrary light connectors.**
Suppose two raw zones are each complete joins of modules of size
at most \(S\) (module interiors arbitrary), and their cross
max degree is at most \(d\) in both directions. Greedily choose
a cross edge, then remove its two endpoint modules and the
neighbors of each endpoint in the opposite zone. If a third
edge survives two such steps, the two triples of endpoints
are triangles (different join modules), with an induced
matching as their cross edges: a prism. Hence deleting at most
\(2(S+d)\) vertices per side makes the zones anticomplete.
For \(k\) equal-width \(w\) such zones intersect these cuts
on the original zones: when \(k(S+d)\le w/4\), \(k\) exactly
anticomplete residual zones of width \(\ge w/2\) remain.
Tilted heredity contradicts this if \(k(w/(2z))^s>1\).
This explains an obstruction to repairing complete-join
padding examples by adding sparse interzone matchings: whenever
the contact degrees and module widths are small enough in this
test, added connectivity does not repair actual inherited
criticality.

**A one-client inverse for actual missing profiles.** In the same
two-clique missing graph \(H\), fix an outside client \(x\), let
\(S=C\setminus N_J(x)\), and let \(U=N_H(S)\cap N_J(x)\subseteq R\).
For a vertex \(c_0\in C\setminus S\), the nonempty traces
\(N_H(r)\cap S\), for \(r\in N_H(c_0)\cap U\), are nested.
Otherwise take \(r,r'\) and opposite differences \(a,a'\) in the
two traces. In \(J\), \(\{c_0,a,a'\}\) and \(\{x,r,r'\}\) are
triangles and their only cross edges are \(c_0x,ar',a'r\),
a forbidden prism. Thus the traced \(r\)'s share one actual member
of \(S\) if their family is nonempty, and
\[
 e_H(U,C\setminus S)
 \le\sum_{c\in C\setminus S}\max_{a\in S}\operatorname{codeg}_H(c,a).
\]
In a \(C_4\)-free \(d\)-regular \(H\) the right-hand side is at
most \(|C\setminus S|\). If \(x\) sees all but \(\xi k\) of
\(R\) in \(J\), regularity then bounds
\[
 |N_H(S)|/k\le q+(1-q)/d+\xi,\qquad q=|S|/k.
\]
With centered norm \(\Lambda\) the matching lower bound from
Cauchy–Schwarz is \(|N_H(S)|/k\ge
q/[q+(\Lambda/d)^2(1-q)]\). For \(d\ge6\),
\((\Lambda/d)^2\le p/2\), and \(q\ge p\), comparison gives
\(1-q\le 6\xi\): each such client is either \(p\)-high on its own
anchor clique or sees at most \(6\xi\) of it. If two almost
complete raw banks each had many of the latter clients, select
an actual cross edge between them. The corresponding Ferrers
rectangle from §5 then has side densities \(\ge1-7\xi\),
so contains \(\ge dk(1-14\xi)\) missing edges by regularity;
for large \(k\) this exceeds the double-star bound \(2d-1\).
Thus the dispersive case gives a high bank when the two cliques
are actual maxima and sufficiently many clients see their
opposite cliques (as by Markov from a bidirectional raw cross
cap). The nested-trace conclusion itself requires neither
regularity nor the spectral assumption.
