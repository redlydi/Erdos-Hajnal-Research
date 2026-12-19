# Dot-2 round 7 — local criticality and forest witnesses

Start: 8408888427f2d86f5c517e83819a245b04a0e43d. Six Astra 6.2
Ultra agents. Focus: dense orientation (prism-free complement).
No complete square step and no Lean run.

## 1. A two-orientation hereditary reduction without ambient mass loss

Let \(J\) be a graph on \(n\) vertices with \(P(J)=\alpha(J)\omega(J)<n^c\).
Write
\[
 u(U)=\frac{1+\min\{\Delta(J[U]),\Delta(\overline{J}[U])\}}{|U|},
 \qquad
 \Phi(U)=P(J[U])|U|^{-c}u(U)^\eta
\]
for nonempty \(U\), with \(0<\eta<1-c\). Let \(Z\) minimize \(\Phi\),
let \(z=|Z|\), \(y=u(Z)\), and let \(L\) be the sparser orientation on
\(Z\). Then \(\Phi(Z)<1\), \(z>1\), and for every nonempty \(U\subseteq Z\),
\[
 \frac{P(J[U])}{P(J[Z])}\ge (|U|/z)^{s},\quad
 \frac{\alpha(L[U])}{\alpha(L)}\ge (|U|/z)^{s},\quad
 \frac{\omega(L[U])}{\omega(L)}\ge (|U|/z)^{s},
 \qquad s=c+\eta .
\]
Indeed \(u(U)\le yz/|U|\) because the maximum degree in the chosen
orientation cannot increase on restriction. Plug this in \(\Phi(U)\ge
\Phi(Z)\); monotonicity of the opposite invariant gives each individual
bound. Also \(P(J[Z])<z^c y^{-\eta}\) and \(P(J[Z])\ge 1/y\) by greedy
in the sparser orientation, so \(y>z^{-c/(1-\eta)}\).

**Starting scale.** Suppose \(J\) is prism-free (or \(C_6\)-free).
Fix a target constant \(y_*>0\) before choosing \(c\). Apply two-sided
Rödl to the minimizer \(Z\) at \(\varepsilon=y_*/4\), obtaining width
\(\delta z\) for a fixed \(\delta>0\). There is no circular dependence:
for \(|Z|>1\), \(P(J[Z])\ge2\) and
\(\Phi(Z)\ge P(J[Z])^{1-\eta}z^{-c}\) by greedy. Thus \(z>
2^{(1-\eta)/c}\) pays the additive 1 at this fixed seed scale for small
enough \(c\). The seed satisfies \(u(U)\le y_*/2\);
\(P(J[U])\le P(J[Z])\) gives
\(\Phi(U)/\Phi(Z)\le\delta^{-c}(y_*/(2y))^\eta\).
If \(y>y_*\) this is below 1 for \(c\log(1/\delta)<\eta\log2\).
A source for the constant two-sided seed is
[Nguyen–Scott–Seymour, §8.6](https://web.math.princeton.edu/~pds/papers/density3/paper.pdf).

**Stopping rule.** For fixed \(D>0,p>1\), no set \(U\subset Z\) of
width at least \(y^D z\) is \(y^p\)-sparse in *either* orientation if
\(c(D+p)<1-\eta\), \(\eta(p-1)>Dc\), and \(y\) is sufficiently small
in these constants. Indeed \(1/|U|\le y^p\), so
\[
 \Phi(U)/\Phi(Z)\le 2^\eta y^{\eta(p-1)-Dc}<1 .
\]
The lower-bound on \(y\) takes care of rounding; no condition of the
form \(z\ge y^\rho n\) is needed. A further exact degree test: for any
\(U\subseteq Z\) with \(|U|\ge(1-t)z\),
\((\Delta(L[U])+1)/(\Delta(L)+1)\ge (1-t)^{1+c/\eta}\).
This comes from \(\Phi(U)\ge\Phi(Z)\) using \(P(U)\le P(Z)\).
In particular, for \(0<a<1\), at least
\(1-(1-a)^{\eta/(c+\eta)}\) of the vertices of \(L\) have
\(\deg_L(v)+1>(1-a)(\Delta(L)+1)\), up to rounding.

**Forest blockade transfer.** In \(L\), \(k\) pairwise anticomplete
\(m\)-sets force \(k(m/z)^s\le1\) by the local \(\alpha\) ratio;
the same holds for pairwise complete sets by the \(\omega\) ratio.
The proof of revised NSS §8.5 therefore transfers verbatim using
§8.4, with \(s\) in place of \(c\) and \(z\) in place of \(n\).
Choose \(\eta\) small for the fixed forest and blockade exponents,
then \(c\) small relative to \(\eta\) and the desired stopping exponent.
This potential reduction does not prove a prism-side contraction.

In the prism-free orientation the stopping rule (with adequate fixed
\(D\) and \(p=2\)) and the virality of \(\overline{P_6}\) give exact
raw pairs covering at least three quarters of \(Z\), as in round 5,
omitting any ambient mass exponent. For completeness, on any remaining
reservoir of order at least \(z/4\), the viral restricted alternative
contradicts the stopping rule after standard degree trimming; otherwise
there are polynomially many induced \(\overline{P_6}\)'s. Pigeonhole
on the four vertices of its \(P_4\) core, and use the exact complete
sign pair proved in round 5. The viral input follows from
[Nguyen, the path theorem](https://arxiv.org/abs/2610.24887) and
[Bucić–Fox–Pham, Theorem 4](https://arxiv.org/html/2403.08303v2).
The local reduction itself applies equally to both orientations.


**Pointwise boundary, without a peel.** Put \(t=|A|/z\) for any
nonempty proper \(A\subset Z\), and \(b_A=|N_L(A)\setminus A|/z\).
The set outside \(A\) and its boundary is anticomplete to \(A\).
Adding the two local independence ratios yields
\(t^s+(1-t-b_A)^s\le1\), also when the outside is empty.
Consequently \(b_A\ge t^s-t\) since
\((1-t^s)^{1/s}\le1-t^s\). In particular a module of width at most
\(yz\) (its outside boundary is at most \(yz\) because all boundary
vertices see each member) has width at most \((2y)^{1/s}z\).
This is stronger than the round 6 macro peel and works even on
thresholds where a fixed-factor expansion assumption has no content.
It still concerns union of neighbors, not overlap of triangle links.

For a constant-size loss with a constant relative density gain, the
stopping test can be even weaker: \(|U|\ge \sigma z\) and
\(u(U)\le \xi y\) imply \(\Phi(U)/\Phi(Z)\le\sigma^{-c}\xi^\eta<1\)
if \(0<\xi,\sigma<1\) are fixed and \(c\) is small enough relative to
\(\eta,\sigma,\xi\). The extra \(1/|U|\) must be paid if a density
bound was stated without it. This is a separate open target, not a
claim that such a constant-mass drop exists.

## 2. All-scale disjoint actual forest witnesses

Fix any forest \(F\) of \(f\ge2\) vertices, and an exact raw bank of
width \(w\asymp y^B z\) covering \(\ge3z/4\). Start either with a local
minimizer as above or with the ambient product-\(c\)-critical setting of
round 6 and \(z\ge y^\rho n\). A good \(F\)-copy has distinct original
frames for all \(f\) vertices, and each witness has at most \(y^b w\)
neighbors in every other original frame occupied by the copy. A link
of \(A\) in one original shore is the \((f-1)\)-uniform hypergraph of
exterior tuples completing some member of \(A\) to a good **induced**
copy, in any role.

Take \(0<\delta<\min(\lambda,b)\), \(0<\tau\), \(0<\kappa\) with
\[
  \lambda+\tau+b+\kappa<1,\qquad B>\lambda+\tau+\kappa .
\]
There is a residual within the covered bank after deleting fewer than
\(y^\tau z\) vertices where every \(A\) of order at least \(y^\delta w\)
has link vertex-cover number \(>y^{-\lambda}|A|\); consequently it has
more than \(y^{-\lambda}|A|/(f-1)\) pairwise disjoint exterior witnesses.
For this claim the critical exponent must be sufficiently small in
the fixed exponents and \(F\); there is **no** depth or
\(\theta\alpha(L)\) restriction.

Proof: if a small cover exists, delete it and the entire source frame
and record \(A\). Cost is at most \(3y^{-\lambda}w\). If a loss of
\(y^\tau z\) is reached then there are \(h\ge y^{\lambda+\tau}z/(3w)\)
recorded pieces in distinct frames. Any good rainbow \(F\) on their
union would meet its first recorded piece at one vertex; the other
vertices avoid the deleted cover, which is impossible. Sample
\(l=\lfloor y^{-\kappa}\rfloor\) pieces, equalizing to
\(\lceil y^\delta w\rceil\). Given that a vertex's piece is sampled,
the probability that it is high to any other sampled original frame
is \(O(y^{1-\lambda-\tau-b-\kappa})\), since a vertex is high to at most
\(yz/(y^b w)\) frames and \(l/h=O(ly^{-\lambda-\tau}w/z)\).
Some sample loses at most one quarter of its mass after this deletion.
Retain at least \(l/2\) pieces, each of at least half the equalized
width, and equalize again. The cross degree fraction is
\(O(y^{b-\delta})\), hence every rainbow \(F\) would be good.
Set \(a=\min(\kappa,b-\delta)/2\); the retained array has length
at least \(y^{-a}\), symmetric cross sparsity at most \(y^a\), and
width at least \(y^{B+\delta+1}z\). Apply
[revised NSS §§8.4–8.5](https://web.math.princeton.edu/~pds/papers/density3/paper.pdf):
the absence of a rainbow copy would give an anticomplete array of
length at least \(y^{-a/(5\log_2 d)}\) and width at least
\(y^{B+\delta+1+a}z\) for a fixed \(d=d(F)\ge8\). The local version
contradicts §1 if \(s(B+\delta+1+a)<a/(5\log_2 d)\). The ambient version
has the corresponding condition
\(c(B+\delta+1+a+\rho)<a/(5\log_2 d)\).
Finally the vertices of a maximal link matching cover its hyperedges.
Roles may be split after the proof (one role has at least \(1/f\) of
the cover bound); fixing one role from the start would invalidate the
earliest-piece argument.

For \(F=P_4\) this supplies disjoint induced paths on all allowed
scales. It does not fix a shared ordered support, or promise any given
root is an endpoint. Neither this result nor round 6's triangle-link
condition alone gives the opposite-sided switch.


## 3. Large-band ordinary triangle links also work at all scales

**Unequal-width rainbow-free contraction.** Suppose a family of
disjoint pieces of maximal size \(W\) has total width \(T\) and its union
has no triangle meeting three pieces. Work in a tilted minimizer.
For each vertex \(v\), declare another piece \(A_j\) heavy if
\(d_{A_j}(v)>\theta |A_j|\). The actual heavy neighbor slices are
pairwise anticomplete: an edge joining two slices makes a rainbow
triangle. Thus \(\sum_{\rm heavy}(\theta |A_j|/z)^s\le1\) by local
inheritance and their total *piece mass*, not just their number, is
at most \(\theta^{-s}z^s W^{1-s}\). There are at most \(W\)
neighbors in the own piece, and at most \(\theta T\) neighbors
in the nonheavy pieces. Consequently the whole union has
\[
  \Delta/T\le W/T+\theta+\theta^{-s}z^s W^{1-s}/T .
\]
This needs no equalization, random sampling, or \(\theta\alpha\) bound.

**Ordinary links.** Take fixed \(p>1,\ q>p,\lambda>0,\ B>a\) with
\(a(1-s)>p+\lambda+q s\). Choose \(c\) small relative to \(\eta\)
so that the stopping rule applies with width exponent \(D=\lambda+1\)
and \(p\). Peel any \(A\) in the current residual of size between
\(y^Bz\) and \(y^a z\) whose ordinary triangle-link graph has a cover of
size at most \(y^{-\lambda}|A|\); delete \(A\) and its cover and record
\(A\). If at least half the mass is lost, the recorded pieces have
total width \(T\ge y^\lambda z/4\). Their union has no rainbow triangle
by the earliest piece. With \(W\le y^a z\) and \(\theta=y^q\), the
displayed bound is
\(O(y^{a-\lambda}+y^q+y^{a(1-s)-\lambda-q s})=o(y^p)\).
This contradicts the stopping rule. Thus a residual of size at least
\(z/2\) has every triangle link on the entire indicated width band of
cover number \(>y^{-\lambda}|A|\) and matching number more than
half that. The proof does not give the degree caps of good witnesses.
It avoids the earlier bound on the smallest block: only the upper
cutoff and total mass were used in the contraction.


**Stronger observation, and all fixed clique orders.** For a
rainbow-triangle-free array, the *entire* neighbor slices in all other
pieces are already pairwise anticomplete; no heavy cutoff is needed.
Thus the simpler bound \(\Delta+1\le W+z^s W^{1-s}\) holds.
The same reasoning iterates: let \(M_r(W)\) be the largest total
width of a disjoint array of maximum block size \(W\ge1\) in \(Z\)
with no rainbow \(K_r\) (\(r\ge2\)). Then
\[
  \frac{M_2(W)}z\le (W/z)^{1-s},\qquad
  \frac{M_r(W)}z\le
  \left(\frac{3 M_{r-1}(W)}{yz}\right)^{1/(1+c/\eta)}
  \quad(r\ge3).
\]
The base is local heredity on the pairwise anticomplete blocks.
For \(r\ge3\), take a maximizing array with vertex union \(U\).
A vertex's actual neighbor slices in the other blocks have no rainbow
\(K_{r-1}\), hence \(\Delta(L[U])+1\le W+M_{r-1}(W)\le3M_{r-1}(W)\);
the latter inequality uses the permissible single block of size
\(\lfloor W\rfloor\) (we may assume \(W\le z\)).
On the other hand, \(\Phi(U)\ge\Phi(Z)\) and \(P(U)\le P(Z)\) give
\(u(U)\ge y(|U|/z)^{c/\eta}\). Use \(u(U)\le(\Delta(L[U])+1)/|U|\)
to obtain the second bound.

For \(W=y^a z\), this gives \(M_r(W)/z=O_r(y^{e_r})\) with
\(e_2=a(1-s)\), \(e_r=(e_{r-1}-1)/(1+c/\eta)\).
For any fixed \(r,\lambda\), choose \(a\) to make \(e_r>\lambda\).
Peeling ordinary \(K_r\)-link vertex covers exactly as for triangles
now shows a residual of size at least \(z/2\) in which **every**
source set in the band \(y^Bz\le |A|\le y^az\) (any \(B>a\))
exports more than \(y^{-\lambda}|A|/(r-1)\) vertex-disjoint actual
outside \((r-1)\)-cliques, each completing some root in \(A\).
Indeed the recorded pieces would have no rainbow \(K_r\) and mass
\(\ge y^\lambda z/4\), exceeding \(M_r(W)\). This holds at all
scales and needs no raw bank or equal widths. It does not supply
degree-good versions of the exported cliques or synchronize their roots
across a full pair.



**Per-root corollary (without degree caps).** The pointwise boundary
inequality at a singleton gives \(d_L(v)\ge z^{1-s}-1\) for *every*
vertex \(v\). In particular the triangle-link cover at that root
has size at least \(d_L(v)-\alpha(L)\); by
\(\alpha(L)\le P(L)<z^{c/(1-\eta)}\) this is
\(\Omega(z^{1-s})\) when the fixed exponents are small.
Moreover, partition the host into blocks of maximal size
\(W\le z^{1-\gamma}\), where \(\gamma>s/(1-s)\). The neighborhood
outside the root block has size at least \(z^{1-s}-1-W\).
Any cover of its cross-block edges leaves pairwise anticomplete
slices with total width at most \(z^s W^{1-s}\).
As \(W+z^s W^{1-s}=o(z^{1-s})\), the cross-block link of each
individual root contains \(\Omega(z^{1-s})\) disjoint actual
outside pairs in distinct blocks. Arbitrary frame partitions may
be refined to this scale, but that gives no per-original-frame
degree cap, and refined width need not be polynomial in \(y\)
at shallow scales.

## 4. An independent actual-switch criterion using pinned blocks

In an induced reservoir \(W_0\), let \(C\) be a true maximum clique,
\(R\) a disjoint clique. The bipartite graph of missing \(C\)–\(R\)
edges has a matching covering \(R\): if some \(S\subseteq R\) has fewer
than \(|S|\) missed anchors, replace those anchors by \(S\) to enlarge
\(C\). In a fixed such matching write \(r_i\) for the row and \(c_i\)
for its paired nonneighbor. On matched indices draw \(i\to j\) when
\(r_i\) misses \(c_j\); mark a row if it also misses an unmatched
anchor. An index set can be flipped (replace its matched anchors by
its rows in \(C\)) precisely when it is closed under outgoing arcs
and contains no marked row. In particular every unmarked sink strong
component is an independently swappable block, and all choices across
different such blocks give maximum cliques. Both sides of any block
are complete to both sides of any other such block and to the
remaining clique \(C_0\); this follows directly from no outgoing arcs.

Let \(t=|C|\), let \(\ell_i\) be the number of anchors of block \(i\),
and let a client set \(Z_0\subset W_0\) be disjoint from the block sides
and \(C_0\). Suppose every client misses at most \(d_0\) vertices in
\(C_0\), and is an \(\varepsilon\)-singleton on all but total block
weight \(\delta t\): it sees at least \(1-\varepsilon\) of one block
side and at most \(\varepsilon\) of the other, \(\varepsilon<1/4\).
Two adjacent clients cannot give opposite signs on two common-good
blocks. Each block contains a matched nonedge realizing the two
reciprocal signs: at most \(4\varepsilon\ell_i\) labels are excluded.
In the complement these two matched edges and the two clients form
two induced length-three paths with the same ends and no chords:
an induced \(C_6\), equivalently a prism in \(J\).
For a fixed client orient every block where it is good by its sign.
Every client adjacent to it then misses at most
\[
  d_0+(\varepsilon+2\delta)t+\max_i\ell_i
\]
on the resulting **true** maximum clique of \(W_0\).
Thus if this is at most \(pt\) and \(W_0\) contains no width-\(h\)
\(p\)-high bank relative to any maximum clique, then
\(\Delta(J[Z_0])<h\). This is an actual raw-width sparse conclusion
when the assumed client set has polynomial mass and \(h/|Z_0|\)
beats the stopping exponent.

This criterion is conditional: even one miss in addition to the
prescribed matching can give a directed cycle on all the matched
rows (one giant switch block), or a directed path into a marked row
(no independently swappable block). The associated missing graphs
can be a single even cycle of length at least eight or a path, so
induced \(C_6\)-freeness of the two-clique missing graph does not rule
these out. Hall's theorem cannot substitute for finding many
independently swappable blocks with well-spread client traces.

## 5. What to force next

The companion exact-width construction shows that real triangle
witnesses are compatible with completely disjoint color tables at the
actual width \(w\asymp y^Bz\). It fails a hereditary test on much larger
coarse modules. The new local reduction and forest-link exports offer
two ways to impose an additional genuine condition, but a common
switch, or a replacement for it yielding the square step, is open.
