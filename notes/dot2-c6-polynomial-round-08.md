# Dot-2 round 8 — prescribed endpoints, clean arms, and adaptive rebasing

Start: f683a6b657baa53951cfbb77f7d0e4ff5a0720cd. Six Astra 6.2 Ultra.
Only the unresolved prism-free orientation is targeted. No Lean run and
no full density contraction. We use the tilted minimizer from round 7:
order \(z\), chosen oriented graph \(L\), \(\Delta(L)+1=yz\),
and local exponent \(s=c+\eta<1/2\). For any pairwise anticomplete
nonempty sets \(A_i\), \(\sum_i(|A_i|/z)^s\le1\); a single set of
relative width \(u\) has external boundary at least \((u^s-u)z\).

## 1. Every small root set has many induced paths with the root at an endpoint

Fix \(\ell\ge2\) and assume \(\ell y\le1/32\). For every nonempty
\(A\subseteq Z\) with \(|A|\le z/16\), form the \((\ell-1)\)-uniform
link of actual induced \(P_\ell\)'s with exactly one vertex in \(A\)
and that vertex an endpoint. Its vertex-cover number is at least
\[
  \frac{z}{64}(|A|/z)^s .
\]
In particular a maximal matching yields at least this quantity divided
by \(\ell-1\) pairwise disjoint exterior completions. Roots need not be
distinct across those completions. If \(A\) is a singleton this does
give the stated number of completions for that particular vertex.

Proof: let \(R\subseteq Z\setminus A\) have size less than the displayed
bound, and \(U=Z\setminus(A\cup R)\). Whenever at most \(z/8\) vertices
are removed from \(Z\), its remaining graph has a unique component of
size \(>z/2\). Otherwise one can take a component of size in
\([z/4,z/2]\), or accumulate smaller components to reach that interval;
the other components have total mass at least \(3z/8\). The resulting
two anticomplete groups violate \(2(1/4)^s>1\).
Let \(C\) be the giant component in \(U\). If all of \(A\) misses it,
the set \(Z\setminus(R\cup C)\), of relative mass \(t\le1/2\) and
containing \(A\), has outside boundary contained in \(R\). But that
boundary must have order at least \((t^s-t)z\ge
(1-2^{s-1})(|A|/z)^s z\), a contradiction. So some \(x_0\in A\)
touches \(C\). Delete the neighbors of \(x_0\) in \(U\); the new giant
is inside the old one (their widths both exceed \(z/2\)). A crossing
edge inside the old connected giant has an endpoint \(x_1\) in the
removed neighborhood with a neighbor in the new giant. Repeat, deleting
the current path vertex's neighborhood from the current reservoir.
The cumulative deletions stay below \(z/8\). The invariant excludes
all earlier nonconsecutive adjacencies, yielding an actual induced
\(\ell\)-vertex path ending at \(x_0\), with all later vertices in
\(U\). Thus \(R\) cannot be a cover. This argument does not require
original frames, and does not provide degree-good witnesses.

**Composition across many source blocks.** Let \(k\le y^{-a}\)
disjoint source blocks have width \(w\asymp y^Bz\), and assume
cross degrees between source blocks are at most \(\delta w\),
where \(\delta=y^b\) and \(b>a>0\). Suppose
\[
    1-a-b>Bs,\qquad B-a>Bs .
\]
Then we can choose induced \(P_\ell\)'s, one rooted in each source
block, with the paths pairwise anticomplete. All exterior vertices
can be required to avoid an extra fixed set of size
\(o(y^{Bs}z)\). Indeed the total number of vertices high to any
source block (degree \(>\delta w\)) is at most \(k yz/\delta\), by
summing degrees into each source. Put this set outside the sources
on the exterior taboo list, together with the whole source union
outside the currently eligible source subset. At each step also
forbid previously used path vertices and their neighborhoods
(outside that subset), costing \(O(k\ell yz)\). The eligible part of
the current source, disjoint from all earlier paths, loses only
\(O(k\ell\delta)w=o(w)\): earlier roots are light by assumption and
their arm vertices are light by the taboo condition. The entire
exterior forbidden mass is \(o(y^{Bs}z)\), below the endpoint link
cover. This proves an actual simultaneous selection, including both
chosen edges and nonedges, but never forces edges between the far
ends of distinct arms. A similar light-source condition suffices
for two arms starting at fixed anchors: remove their neighborhoods
from the continuation core, and use the boundary inequality to
choose light first neighbors reaching its giant. Without that
condition the private source pools may be cross-dense.


**Two prescribed endpoint banks (variable length).** Two disjoint
banks \(A,B\), each of width between \(tz\) and \(2tz\) for small
\(t>0\), can also be connected through an arbitrary exterior
taboo set \(R\) of width at most \(zt^s/16\). More precisely,
there is an \(A\)-to-\(B\) path with all internal vertices in
\(Z\setminus(A\cup B\cup R)\), of length \(O_s(1+\log\log(1/t))\);
it is induced except for the possible edge between the endpoints.
In particular for anticomplete banks it is induced, and for
complete banks it closes an induced cycle (possibly a triangle).

Indeed, run a breadth-first search from all of \(A\), avoiding
\(B\cup R\). For any reached fraction \(x\ge t\), pointwise
boundary gives the next reached fraction at least
\(x^s-(|B|+|R|)/z\ge(3/4)x^s\) for small \(t\), independently
of the distribution of sizes of components. The same holds
starting from \(B\). After \(O_s(1+\log\log(1/t))\) layers
each reach exceeds half of \(Z\), by the logarithmic recurrence
\(L_{j+1}\le sL_j+\log(4/3)\) with \(s<1/2\).
They meet in the allowed common exterior; choosing a shortest
such connection eliminates all chords other than the endpoint
edge, which is not an allowed path step in this minimization.
Thus even after forbidding exterior vertices of total order
\(zt^s/16\) there is such an actual connection. Greedy deletion
of previous internal vertices gives
\(\Omega_s(zt^s/(1+\log\log(1/t)))\) such paths with mutually
disjoint interiors. This result pins both endpoint banks but
does not guarantee a prescribed constant length or cross-free
paths—the absence of extra chords is within each path only.

## 2. Degree-good endpoint paths in a fixed raw bank

Here retain the complete raw frame setup of rounds 6–7, each
frame of width \(w\asymp y^Bz\) per shore, covering \(\ge3z/4\).
A path is good if every vertex has at most \(y^b w\) neighbors into
each *other* original frame occupied by the path. Crucially, later
vertices **may repeat an original frame**. Define its exterior link
with one root in the source shore, at an endpoint, and the remaining
vertices outside that source frame. For any fixed \(0<\delta<\lambda\),
\(b>\delta\), \(\tau,\kappa>0\) with
\[
 \lambda+\tau+b+\kappa<1,\qquad B>\lambda+\tau+\kappa ,
\]
the residual after less than \(y^\tau z\) deletions can have the
following simultaneous property: every source fragment of size
\(\ge y^\delta w\) has cover number \(>y^{-\lambda}|A|\) in this
endpoint-good path link. The local exponent \(s\) must be small in
these fixed choices and \(\ell\). Matching size follows by dividing
the cover threshold by \(\ell-1\).

Peel a small cover and its whole original frame as in round 6, record
the source subset and its chronological index. A good path with
root in an earlier recorded piece and every other vertex in strictly
later pieces would meet the deleted cover. If loss exceeds \(y^\tau z\)
there are \(\Omega(y^{\lambda+\tau}z/w)\) records. Equalize to
\(\lceil y^\delta w\rceil\), sample \(\lfloor y^{-\kappa}\rfloor\)
records in their chronological order, and delete sampled vertices
high to any other sampled original frame. For each vertex, the
conditional bad probability is \(O(y^{1-\lambda-\tau-b-\kappa})\)
by the ambient degree bound. Retain at least half the sampled pieces
of at least half-width after deletion, then equalize. Thus for small
\(y\) there is an ordered array of \(D\gtrsim y^{-\kappa}\) blocks of
width \(u\gtrsim y^\delta w\), symmetric cross relative degree
\(\gamma=O(y^{b-\delta})\), and no such early-endpoint path. Here
“later” requires only strictly later than the endpoint block, not
that the other positions use distinct blocks.

**Ordered splitting lemma.** If \(D\ge128\ell\) and
\(\gamma\le 1/(128\ell)\), split the list at half into \(X,U\).
Its maximum degree is \(\le u+D\gamma u\); \(\ell\) neighborhood
deletions cost \(<|U|/8\). Either there are two anticomplete subsets
of \(U\) of width at least \(|U|/4\), or every such deletion in \(U\)
leaves a unique giant of size \(>|U|/2\). In the latter case the
giant-path construction above implies \(X\) is anticomplete to the
initial giant, because any vertex touching it would be the forbidden
early endpoint. Thus in either case there are two anticomplete sets
of width at least \(Du/8\). Each intersects at least \(D/16\) blocks
in at least \(u/16\) vertices: otherwise bounding all other
intersections by \(u/16\) contradicts \(Du/8\).
Extract \(\lfloor D/16\rfloor\) blocks of width \(\lceil u/16\rceil\)
in each set; cross fraction increases by at most 16. The same
no-endpoint condition persists, with the induced graph and original
relative order unchanged. Repeat for
\(\lfloor \log_{32}\min(D/(128\ell),1/(128\ell\gamma))\rfloor\)
levels. The resulting \(\gg y^{-\min(\kappa,b-\delta)/5}\)
pairwise anticomplete leaves have width at least \(u/D\gtrsim
y^{B+\delta+\kappa}z\). This contradicts local heredity for \(s\)
sufficiently small. All statements here are valid even if the two
children use different subsets of the same original block, since
the two children themselves are exactly anticomplete. This is a
genuine fixed-endpoint version of round 7's forest export; it is not
a fully transversal induced path statement.

## 3. A quantified adaptive rebasing target

If a partition into at most \(y^{-K}\) cells is specified, one can
re-pack exact raw frames inside individual cells, discarding at
most \(y^E z\), for any fixed \(E>0\), using a sufficiently large
fixed width exponent \(B'\). Indeed discard the last remainder
in each cell below \(y^{K+E}z\) and apply localized virality on every
larger current remainder; its polynomial width loss adds to \(K+E\).
Use the same width \(w'\asymp y^{B'}z\) after trimming. The underlying
two-sided stopping condition must be imposed for the larger fixed
exponent, and the critical exponent chosen accordingly.
Marking \(d\le K\log_2(1/y)\) actual vertices and partitioning by their
traces is allowed. Each marked vertex sees all or none of any
rebased frame disjoint from it, so it cannot make a good export.
This alone protects only \(d\) vertices, which can all be discarded
by the \(y^\tau z\)-loss peel. Conversely any source collection
occupying total raw mass \(\gg y^\tau z\) cannot all be lost.

A sufficient cover criterion after rebase is as follows. In a source
cell \(S\) all of whose actual vertices have a *shared* exception set
\(T\), suppose each \(v\in S\) is uniform (complete or anticomplete)
to every other cell off \(T\); the choice can depend on \(v\) and
the cell. Every good exterior endpoint for any root in \(S\) lies
in \(S\cup T\), or in a frame with at least
\((2-y^b)w'\) members of \(T\). The latter frames occupy at most
\(2|T|/(2-y^b)\) vertices, by disjointness. Thus all link edges
have a shared cover of size at most \(|S|+3|T|\); omit \(|S|\)
if every root is high to every other frame inside \(S\). Many such
source cells covering raw mass \(\gg y^\tau z\) with cover size
\(o(y^{\delta-\lambda}w')\) would contradict the round-6 good-link
bound (or its local variant) whenever the latter hypotheses hold.
Actual per-root exception sets cannot replace the common \(T\):
a union over the roots may be much larger than the threshold.

One can also take a prototype triangle \((b,p,q)\) on the opposite
shore of an exact source frame. After deleting neighbors of \(p,q\)
from the source shore and neighbors of \(b\) from the target region,
any surviving actual link edge \(uv\) cannot have reciprocal singleton
traces to \(p,q\): the two triangles would give the forbidden prism
using the own rung and the two reciprocal rungs. This survives
repartitioning of the target region. With \(d=O(\log(1/y))\)
such prototypes the losses are at most \(2d y^b w\) on the source
and \(d yz+O(d)\) on the target, and the trace partition still has
polynomial size. The difficulty is that all prototype tests vanish
on an all-zero exterior cell of mass at least \(z-O(d y z)\); there
is no existing bound putting the link mass outside that cell.

The previously saved exact-width model visibly fails uniformity
over eligible rebases: make full exact frames inside its individual
large clique modules (take their size arbitrarily larger than
\(w'\)); contacts between modules are pure. Every triangle across
distinct new frames then fails the degree-good cap. Thus that
countermodel does not refute using the rebase quantifier itself.

## 4. One common exterior frame suffices for an actual low-density cut

Take exact original frames \(i,j\), and two root-disjoint collections
of good triangles. The roots \(a_r\) of the first collection lie
on one shore of \(i\), with a first endpoint \(u_r\) on one shore
of \(j\) and a second endpoint \(v_r\) in any other frame. The
roots \(b_t\) of the second collection lie on the opposite shore
of \(i\), with a first endpoint \(p_t\) on the opposite shore of
\(j\) and a second endpoint \(q_t\) in any other frame. Within each
collection all used vertices are distinct, and goodness includes
the degree into every other occupied full original frame.
Write \(m_A,m_B\) for the two collection sizes.

Both \(a_r b_t\) and \(u_r p_t\) are guaranteed rungs of a prism.
If \(v_r q_t\) is an edge, its pair must have at least one of the
other six cross incidences, or else it already is an induced prism.
The four wrong root-to-exterior incidences cost at most
\(2y^b w(m_A+m_B)\) pairs: fix the exterior endpoint and use
its good degree into the whole source frame and distinct roots.
The remaining two wrong incidences \(u_r q_t,v_r p_t\) cost
at most \(y^b w(m_A+m_B)\), by the good degree of the second
endpoint into the full common target frame and distinct first
endpoints. Thus the number of ordered actual tail edges satisfies
\[
  |\{(r,t):v_r q_t\in E(J)\}|
     \le 3y^b w(m_A+m_B).
\]
The only possible cross-collection vertex coincidence is between
the two tails, and such a coincidence cannot give a counted edge.
There is no requirement that the second targets coincide, nor a
degree cap into any unused frame. For comparable family sizes
\(\gtrsim y^d w\), \(d<b\), this gives a genuine
\(O(y^{b-d})\) cross-density cut, and a symmetric max-degree
bound of the same order after constant-proportion trimming
(if the tails overlap, first take disjoint subfamilies of at least
one third of the smaller size and apply the same bound). It is not
a \(y^2\) contraction in general. The remaining support question
can now target **one** common frame with opposite used shores
and \(\Omega(y^d w)\) distinct roots on both sides, rather than a
common prescribed triple. The fixed-bank obstruction still has
disjoint such supports.

## 5. Conditional source-good exports inside the low-independence branch

For fixed \(r\ge3\), let \(R\) cover all exterior \(K_{r-1}\)'s
extending at least one root in \(A\). In \(U=Z\setminus(A\cup R)\),
each root has a \(K_{r-1}\)-free neighborhood, hence at most
\(Q\le C_r\alpha(L)^{r-2}\) neighbors there by the elementary
Ramsey recursion. Put \(t=|A|/z\) and
\(t_0=\min(t,(4Q)^{-1/(1-s)})\).
Take \(A'\subseteq A\) with relative order \(t'\) between \(t_0/2\)
and \(t_0\) (where rounding permits). Its outside boundary lies in
\(R\), in \(A\setminus A'\), or in the at most \(Q|A'|\)
exterior neighbors. Pointwise inheritance yields
\[
  |R|/z\ge (t')^s-Q t'-t .
\]
When \(t\le (t_0/2)^s/4\), this is \(\Omega(t_0^s)\).
In particular, suppose \(\alpha(L)\le y^{-K}\) and
\(|A|\asymp y^E z\), with \(E\) larger than
\(r_0=\max(Es,K(r-2)s/(1-s))\). Then for small \(y\) the link
cover is \(\Omega(y^{r_0}z)\); the tilted lower bound on \(z\)
absorbs rounding by choosing \(c\) small. No deep-scale condition
on \(y\) is needed in this branch.

For a fixed source frame of shore width \(w\asymp y^Bz\), take
unused root sets of size at least \(y^\delta w\). In the triangle
case \(r=3\), if
\(\max((B+\delta)s,Ks/(1-s))<\min(1-b,B)\), the bound allows
forbidding every exterior endpoint of degree \(>y^b w\) into the
full source frame (at most \(2y^{1-b}z\) vertices by averaging),
and all previously used exterior endpoints (only \(O(w)\)).
The cover estimate for larger unused root sets follows by testing
a subset at the minimum width. Greedily gives distinct actual
root-disjoint exterior pairs until fewer than \(y^\delta w\)
unused roots remain. These have the required degree cap **into
the source** on all scales in this branch, not necessarily
between exterior frames. Thus the ordinary switch upper bound on
such a source is available even when general all-frame goodness
is not. It does not force any lower bound on opposite contacts.

