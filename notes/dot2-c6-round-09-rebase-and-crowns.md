# Round 9 companion — what rebase and crown constraints really force

No unconditional square step. Throughout, "good" across distinct frames
is measured against each complete original raw frame, not against
surviving witness vertices only.

## 1. Polynomial-atom rebase with controlled resurrection edges

Start with exact joined pairs with both shores of width \(w\).
Partition each shore of each original frame into at most \(h\) actual
atoms. Uniformly permute each atom, cut it into chunks of width \(w'\),
omit its terminal remainder, and pair the chunks on opposite shores
within the same original frame. These opposite chunks may come from
different atoms: the old exact join gives their entire own join.
Omission (including unmatched chunks) is at most \(2h w'\) per old
frame. If \(\beta_{\rm new}w'\gg\log z\), with positive probability
every vertex with atom-relative degree at least \(4\beta_{\rm new}\)
has \(>\beta_{\rm new}w'\) neighbors in every chunk of that atom.
This follows from the hypergeometric lower tail and a polynomial in
\(z\) union bound over vertices and chunks. Atoms with no complete
chunk contribute nothing. Fix a choice satisfying this property.

Call an **actual directed neighbor edge** \(v\to u\) a resurrection
edge if the old frame of \(u\) is high to \(v\)
(\(d(v,F_{\rm old})>\beta_{\rm old}w\)) but the new frame of \(u\)
has at most \(\beta_{\rm new}w'\) neighbors of \(v\). In each old-high
frame all such surviving endpoints must be in atoms having relative
degree \(<4\beta_{\rm new}\) from \(v\). There are at most
\(yz/(\beta_{\rm old}w)\) old-high frames, so
\[
  \Delta^+(\mathrm{resurrection})
      \le 8(\beta_{\rm new}/\beta_{\rm old})\,yz .
\]
Deleting an extra \(\epsilon z\) vertices of highest incoming
resurrection degree bounds its remaining undirected maximum degree
by \(O((\beta_{\rm new}/\beta_{\rm old})yz/\epsilon)\).
Every new-good triangle across distinct new frames that was not
old-good uses at least one such actual edge: two occupied new frames
in the same old frame already fail goodness (each witness sees the
entire opposite chunk of the other frame in its original frame).
This proves approximate monotonicity with genuine polynomially many
atoms, not merely a bounded number of prototypes. It does **not** make
the resurrected link cover small: a graph of low maximum degree
may still have a large matching.

For \(h\le y^{-K}\) and \(w'\ll y^{K+E}w\) the omitted fraction
is \(O(y^E)\); no repeat of the viral width exponent is needed. A
slack margin in initial bank coverage pays this omission. In a tilted
minimizer the hypergeometric condition follows for fixed exponents
by choosing \(c\) small in \(z>y^{-(1-\eta)/c}\).

## 2. A positive inherited test on true correction edges

Suppose a partition or received-shore atom label prescribes a pure
template bit \(T_{ab}\) for contacts. Template-1 means complete;
a deletion is an actual missing pair against such a bit. Template-0
actual edges are called additions. Pack an eligible rebased bank
whose receiving shores lie in atoms. Assume on each prescribed
template-1 contact every sending vertex misses less than
\((1-\beta)w'\) of the receiving atom (it suffices to bound its total
deletions that way). Then any actual edge of a degree-good
**transversal** witness is necessarily an addition: otherwise its
receiving shore already contains more than \(\beta w'\) neighbors of
the sender. An actual induced transversal forest all of whose edges
are additions stays induced in the addition graph. Applying the
all-scale good-forest export to that eligible bank therefore forces
large actual link vertex covers for every fixed induced path in the
addition graph on the surviving source fragments: in particular an
addition graph of bounded induced path length cannot be a repair.
This assertion uses the distinct-frame forest version, not an
uncapped edge between repeated later vertices of the endpoint version.
An aggregate deletion budget also suffices when Markov first removes
a small exceptional fraction, followed by localized re-packing
inside polynomially many cells at an allowed width. This is a
real added-edge requirement, not just quotient contact counts.

For a protected source family there is a weaker target than uniform
rows. Declare an actual link edge \(uv\) trusted if the atom of
\(v\) has fewer than \((1-\beta)w'\) nonneighbors of \(u\), or
vice versa. Also allow a trusted root–target contact. A rebase
inside the atoms kills every trusted triangle by the receiving-shore
degree cap. It would therefore be enough if the **untrusted actual
old-good** link edges shared a small vertex cover across a
polynomial-mass family of roots, while resurrection edges are
controlled by additional paired geometry. Individual root exception
sets need not be small. By contrast, trying to approximate full
neighborhood rows is too strong: for a source group of width
\(t z\), a bounded or logarithmic union of true common-neighborhood
templates covers at most \(O(y\log(1/y))z\) vertices. Its fringe
would have to contain the uncovered boundary of order
\((t^s-t-O(y\log(1/y)))z\) in the tilted minimizer. For
\(t=y^E,\ Es<1,\ E(1-s)>\lambda\), this is much larger than the
\(y^{-\lambda}|A|\) target. Control must be about paired **good**
exceptions, not all neighbors.

For equal-width disjoint protected source regions \(P_i\) of width
\(w'\) with individual removable covers \(D_i\) disjoint from their
own regions and \(|D_i|\le Lw'\), choose uniformly
\(m=\lfloor h_0/(4L)\rfloor\) regions, where \(h_0\) is their
number. The union of the chosen covers costs at most \(h_0w'/4\).
The expected collateral loss among the selected source vertices is
at most \(m w'/4\), since a vertex in another chosen region is lost
only when both regions are sampled, a probability at most
\((m/h_0)^2\); sum over \(\sum |D_i|\le Lh_0w'\).
Thus this dispersal cost can be paid with a genuine surviving
protected source mass \(\gtrsim h_0 w'/L\) on the usual
\(h_0\gg L\) range. This is useful only after actual small covers of
the paired exceptions have been found.

## 3. Crown-centered \(P_4\): a four-client constraint on activation

Use a pinned crown of \(k\) slots, with exactly one nonedge in each
slot and all cross-slot pairs complete. The selected one endpoint
per slot together with a fixed base is a true maximum clique.
A client's slot is **BOTH** if it sees both endpoints, active if it
sees exactly one, and **NONE** otherwise. For an adjacent client pair
with opposite signs at slot \(i\), any induced client path \(x-u-v-z\)
centered on that pair and with \(x,z\) BOTH at \(i\) gives a prism:
the two nonadjacent slot endpoints have traces \(1101\) and
\(1011\) on the path (in the matching order).
Equivalently the two exclusive BOTH-neighbor sets
\[
 (N(u)\setminus N[v])\cap{\rm BOTH}_i,\qquad
 (N(v)\setminus N[u])\cap{\rm BOTH}_i
\]
are **exactly complete** to each other. This condition is not
implied by merely prohibiting two opposite slots on an edge.
For example an attempted construction assigning slot colors by a
strong edge coloring and making only the matching endpoints
singleton would violate it on every client induced \(P_4\):
the two endpoint vertices cannot belong to that same induced
matching class. Thus that construction does not embed arbitrary
prism-free client graphs.

Suppose no client has a NONE slot and the union of fixed-base
misses for each adjacent pair has size at most one. Every actual
edge then has exactly one opposition: if there were none, pick
an orientation seen by both and add the two adjacent clients after
dropping the at most one missed base vertex, enlarging the true
maximum. In a client bank of size \(m\), let \(T\) count ordered
minor paths \(x-u-v\) with \(uv\) an actual edge and \(x\) active
on its unique opposition slot. Every induced \(P_4\) has such a
triple on one end by the preceding four-client constraint.
A random sample at rate \(q\), followed by deleting a vertex of
each retained such triple, leaves a \(P_4\)-free induced bank of
size at least \(qm-q^3T\) for some choice. A cograph has
\(\alpha\omega\ge\) its order (use its disjoint-union / complete-join
recursion). Thus if \(m\) exceeds a large constant times
\(P(J[Z])=\alpha(J[Z])\omega(J[Z])\), then
\[
 T=\Omega\bigl(m^3/P(J[Z])^2\bigr)
\]
by choosing \(q=\min(1,\sqrt{m/(3T)})\).
In particular with max internal degree \(D\) some actual edge's
conflict slot has an actual active-neighbor count
\(\Omega(m^2/(D P(J[Z])^2))\). This is a real concentration
criterion, but the bound is only guaranteed to be a
polynomial-in-\(y\) fraction of raw width at deep scales where
\(z\) itself is bounded by a fixed power of \(1/y\).

**Complementarity of coverage and private mass.** Given a pinned
crown, choose actual pivots \(x_1,\ldots,x_r\) in one bank and
orient each slot by the first pivot active there. Every client
\(y\) adjacent to all pivots has at most
\(d_0(y)+r+|S_y\setminus\bigcup S_{x_j}|\) misses, where
\(d_0\) includes base and NONE misses. Charge a mismatch on a
covered slot to its first pivot (at most one per pivot).
Thus randomized actual pivots rapidly cover the portions of
the other bank's active masks that have constant or polynomial
activation frequency in the pivot bank; for a near-complete
raw cross, adjacency to pivots loses at most \(O(r\xi)\) mass
in expectation. Purely disjoint activation can escape this
test but localizes variability to private slot regions. An
exact separation—each bank has only its private active slots,
sees BOTH in the other private region, and the raw cross is
complete—splits the two augmented subdomains as a complete
join. Approximate separation does not make the crowns in
the children true maxima without further control of
correlated cross holes. Neither criterion derives low activity
entropy from tilted criticality on its own.

## 4. A positive mask-mobility case and a three-client transfer

Let a client bank of relative width \(t\) be partitioned into its
**actual** activation-mask classes \(Z_M\). Put an edge in the
mask quotient only when a real client edge joins the classes.
If this quotient has chromatic number \(K\), each color gives
an anticomplete family of real classes, hence
\(\sum_M (|Z_M|/z)^s\le K\) across all classes. Therefore
\[
  \max_M |Z_M|/z\ \ge\ (t/K)^{1/(1-s)} .
\]
This holds equally for any designated clustering, using the
chromatic number of its actual cross-contact graph.
In particular if every edge between different masks changes
at most \(r\) of the \(k\) slots, the quotient embeds into a
subgraph of the radius-\(r\) binary Hamming graph, and one can
take \(K\le\sum_{j=0}^r\binom{k}{j}\) by greedy coloring.
This condition concerns **true** changes on edges, not just
the unique opposition coordinate.

For any adjacent clients \(u,v\) in one mask class, orient the
pinned crown by \(u\) on its active coordinates, freely on
the others. Client \(v\) then misses at most \(d_0(v)+1\),
where \(d_0\) counts NONE slots and base defects. By the
local no-high-bank condition (for every true maximum orientation),
if this is within tolerance, the degree of \(u\) inside the
class is below the high-bank width \(h_{\rm high}\). The
same argument works for a Hamming ball of radius \(r'\):
add \(2r'\) to the miss allowance. Thus the large class
above is a genuine stopping set whenever its width exceeds
the required polynomial threshold and
\(h_{\rm high}\le y^p|Z_M|\). This closes the low-mobility case
with \(K\) polynomial in \(1/y\), for example fixed \(r\)
and polynomially many slots (or a suitable deep-scale
bound on \(k\)). It does not derive low mobility from the
prism condition.

A further actual trace restriction: let \(u,v\) oppose at slot
\(i\), and \(x\in N(u)\setminus N[v]\) be BOTH there.
Let \(M(x)\) denote the anchors missed by \(x\).
Then \(M(x)\cap M(u)\subseteq M(v)\).
Indeed a witness anchor \(a\) to its failure cannot be in
slot \(i\); the triangles \(\{x,u,\text{tip seen by }u\}\)
and \(\{v,\text{tip seen by }v,a\}\) would have a matching
as their cross edges, giving the prism. If there are no NONE
slots, on any position active at \(u\) but not at \(v\),
the client \(x\) must see the tip missed by \(u\). It sees
both tips except on at most one such slot (since \(x,u\) are
adjacent). The symmetric exclusive wing obeys the reverse
neutralization, and the two BOTH wings are exactly completely
joined by the four-client guard in §3. Hence these real cuts
can reduce activation coordinates rather than just relabeling them.
One unresolved rate issue is that guaranteeing many such splits
at a fixed polynomial width would require control on how many
coordinates are neutralized **per loss of raw mass**.

## 5. Bridging opposition to an actual pure pair via full-row distance

In the two-sided tilted stopping range, suppose neither orientation has
a \(y^p\)-sparse set of size at least \(M\), and all neighborhoods below
are restricted to one client reservoir \(U\). For any reference vertex
\(v\in U\) the Hamming ball
\(\{u\in U:|N_U(u)\triangle N_U(v)|\le \delta z\}\)
has order less than \(2\max(M,\delta z/y^p)+O(1)\).
Otherwise take the larger of its part in \(N_U(v)\) or its
part outside \(N_U(v)\). In the first part every row has
complement degree at most \(\delta z\), in the second every
row has graph degree at most \(\delta z\), giving the stopping
contradiction. The possible diagonal is not counted as an edge.

Fix \(x\) and a pool \(Y\) of actual neighbors with an opposition
at their respective slots \(i=i(x,y)\). Suppose more than
\(2\max(M,\delta z/y^p)+O(1)\) of these clients satisfy both:
their degree differs from \(d_U(x)\) by at most \(D_0\); and
both \(x,y\) have at most \(T_0\) neighbors into
\(U\setminus{\rm BOTH}_i\) at that corresponding slot.
Then some such actual \(xy\) has full-row Hamming distance
\(>\delta z\). Its two exclusive BOTH-neighbor sets each
have order at least \((\delta z-D_0)/2-T_0-1\).
By the four-client identity they are **exactly complete**.
For \(D_0,T_0\ll \delta z\) this gives an actual pure pair of
polynomial widths when \(\delta\) is a power of \(y\).
If the grade of the pool fails because many opposite edges
have high \(T_0\), there is real concentration into non-BOTH
slots, not merely a large abstract mask family. The test
does not force the low-contact branch without an additional
argument. Exact module padding often evades it because its
opposite clients have very small full-row distance; the
two-sided stopping input was essential to eliminate a
large such pool.
