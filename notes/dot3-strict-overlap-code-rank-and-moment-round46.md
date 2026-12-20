# Round 46: strict overlap forces global code sparsity and high physical codegree

**PARTIAL.** This addresses the first strict overlap \(110/011\) from [the prior exact corner reduction](https://github.com/redlydi/Erdos-Hajnal-Research/blob/20acf6adfb58226e49e6aa13eb002464dca0ff4e/notes/dot3-threshold-misses-and-twin-port-probes-round45.md), on the old u,v,μ, with no transfer between different apex records. The result is a genuine lift-or-rank dichotomy in the nondegenerate code regime. In the remaining regime it proves an actual global constraint, not just local absence of a corner.

## 1. Premises and the physical excluded corner

Use the old normalized original owner: \(p=1/y\), \(f_x=u_xv_x\ge K\mu_x^s\), \(K=e^{-\xi}p^{-\xi}\), original stability cap one, \(s,\xi\to0\), largest atom \(M\le p^{-(1-o(1))/s}\). Fix an exact p-wide Cartesian product for a fixed unliftable J with independent failed roles \(S=\{1,2,3\}\). The two relevant guard banks A,B have demands \(\{1,2\},\{2,3\}\); all other outside demands are empty or their actual common negative defaults supplied. Let D be a true exterior scope of old mass at least \(p^{-\beta}\) (\(\beta<1\) fixed), with:
* true missed S banks (or each has positive fraction <1/4 on every such row, so four rows have one genuine common negative default there);
* each nonmiss role hit, and actual common negative guard condition for the other outside roles;
* actual positive fractions into A,B in fixed-power dyadic intervals \([d_A,2d_A]\), \([d_B,2d_B]\). One can select these intervals at only a polylogarithmic old mass loss from fixed-power hits. Actual probes and banks are disjoint from D.

Choose independent lists of \(L_A,L_B\asymp 1/d_A,1/d_B\) actual markers from their own old conditional priors (with \(L=1\) for large d). Keep exactly one positive occurrence in each coordinate. A retained true cell \(C_{ab}\) is all old donors having the corresponding two ONE-hit marker indices. For \(x\in C_{ab}\) and other cells whose two indices differ from \(a,b\), let E_x contain every edge (i,j) for which x has ANY actual neighbor in \(C_{ij}\). If E_x contains three edges (i,j'),(i,j),(i',j) with distinct indices as shown, pick one actual neighbor in each TRUE cell and use actual markers i,j as defaults. Their bits are exactly 110 and 011 and x misses both chosen markers. The other defaults and replacements are as in the actual Cartesian lift proof. Hence no lift implies every such E_x is a forest of stars: any bipartite graph with an edge joining two vertices both of degree ≥2 contains that ordinary three-edge path. No assumption about y_i–y_j bits is used because the negative relaxed lift does not require them.

## 2. A global weighted code degeneracy bound

Fix any subfamily \(\mathcal E\) of nonempty TRUE cells from one probe history, not necessarily every cell and not necessarily with equal masses. Write \(n_{\mathcal E}\) for the total number of its used indices on the two sides. In each cell use the actual equalized stable packet law with expected old rank \(b_e=(1-s)K\mu(C_e)^s\). Then absence of the lift gives the necessary bound
\[
           \sum_{e\in\mathcal E} b_e \le C n_{\mathcal E}.              \tag{1}
\]
Proof: pad the two coordinate alphabets of \(\mathcal E\) to size N equal to their larger size, choose one uniform random bijection, select the cells on it, then independently activate each selected cell with rate 1/4. Independently sample the actual packet law in each cell. Conditional on the fixed own cell of x being selected and activated, every other selectable cell is disjoint from both its indices. The truly touched ones form E_x, a star forest on at most \(2(N-1)\) vertices. Each such cell is selected and activated with probability \(1/[4(N-1)]\) under this one shared bijection (N=1 trivial). Thus their total activation probability is at most 1/2 by a union bound. Keep x in its original packet only if no truly touched other cell is active. The result is a true stable set on the original labels, and its expected old weight is at least \(\sum_e b_e/(8N)\). This proves (1), with C=8, from the original unit cap. In particular NO compatibility is inferred from marginal marker counts.

For cells above any fixed power width, \(b_e\ge b_*=p^{-o(1)}\). If the code support has average degree a fixed power of p (even only in one subfamily), (1) is a strict rank contradiction. Conversely the actual global support of retained p-wide cells is \(O(1/b_*)\)-degenerate. In detail the weighted graph in every subgraph has average incident weight ≤16, so peel vertices of incident weight ≤16, orient each edge from the removed end to its still present end, and obtain outgoing count ≤16/b_*. Split by tail side and local outgoing index: at most \(2\lceil16/b_*\rceil\) genuine star-forest layers with at most one outgoing cell per tail. In each such layer the second coordinate is a deterministic function of the tail coordinate (the direction is fixed by the layer). Some physical layer retains at least a \(p^{-o(1)}\) fraction of any retained old mass. This is a genuine GLOBAL correlation consequence. It does NOT give an exact old module: marker functions on one retained domain say nothing yet about foreign rows.

## 3. Correlation is expensive enough to force a physical codegree scale

Let W denote the old mass of the dyadically binned D. Draw both probe lists as above. For each row its probability of exactly one hit in each list is ≥\(c>0\), uniformly; choices are independent across the two old banks conditional on that same row. Thus expected retained code mass ≥cW. Discard cells under \(w_*=cW/(100L_A L_B)\), losing at most \(cW/100\) in each history. By (1), the number of remaining cells in any history is at most \(C(L_A+L_B)/b_*\), with \(b_*=(1-s)K w_*^s=p^{-o(1)}\). In particular all but \(cW/10\) of the expected one-hit mass lies in genuine cells of size at least
\[
        h_*=c' W b_* /(L_A+L_B),                            \tag{2}
\]
with absolute small \(c'\) (one may replace the fixed exceptional fraction by any fixed \(\eta>0\) and scale \(c'\) accordingly). This is a counting bound on labels in one actual probe history at a time, not an independence statement.

For actual \(a\in A,b\in B\) put \(Z(a,b)=\mu(D\cap N(a)\cap N(b))\), measured in the ORIGINAL prior, and let Q denote independent \(\mu|A,\mu|B\). For any fixed integer \(r\ge2\),
\[
 \mathbb E_Q Z^r \ \ge\
   c_r b_*^{r-1} W^r d_A d_B\,\min(d_A,d_B)^{r-1},
 \qquad
 \mathbb E_Q Z\asymp W d_A d_B.                              \tag{3}
\]
For a single history every cell mass is at most \(Z(a,b)\) for its actual pair of markers. Convexity on the bounded code-cell count gives
\(\sum \mu(C)^r\ge b_*^{r-1}(\sum_{\rm kept}\mu(C))^r/[C(L_A+L_B)]^{r-1}\).
Take expectations and use the exact expectation of one-hit mass. Each of the \(L_A L_B\) marker pairs has real independent law Q BEFORE one-hit conditioning. This proves (3). Moreover (2) yields high codegree for most pairs in the law obtained by first choosing a true row x in D and then independently choosing its two actual positive markers conditional on x. Indeed the one-hit weighting per x and per such marker pair differs by factors bounded above and below by constants on the two dyadic hit intervals. Modulo those fixed factors the \(c'\)-exception mass in (2) is therefore also the exception in this specific real common-row law. Large overlap here need not be near equality.

For example, if it had been proved that all these actual overlaps are at most \(W\min(d_A,d_B)p^{-\epsilon}\) for some fixed \(\epsilon>0\), (3) with r=2 would contradict no lift in the full hard window. This cleanly distinguishes “both guard rows mix separately” from the required normalizer-sensitive **collision bound on common neighborhoods**. Such a bound is not known and can be false outside the optimizer. Also (3) does not say that the two exclusive cells can be joined to the same apex as the overlap; that is the bit which the corner requires.

## 4. Remaining theorem

One must force coordinate innovation beyond a \(p^{o(1)}\)-layer code, or convert the genuine high-codegree/deterministic layers in (1)–(3) into a paid old-rank descent. Treating a layer as a global module would silently assume its cross bits outside D; mere large overlap or similarly named profiles is insufficient. Neither the global mixed law nor an arbitrary p-wide exact product supplies the additional signed relation. The companion polarity construction shows why even a full *global* grid and many distinct actual neighbor codes do not enforce a corner without the inherited rank bound. No Lean compilation or general proof.


## 5. Arbitrary fixed independent-miss demands: all-dimensional code-box versus rank

The preceding argument has a higher-dimensional extension, not restricted to the two-coordinate corner. Keep an arbitrary FIXED independent S (of r missing roles), and q≥1 fixed nonempty demands \(T_j=N_J(j)\cap S\) at real guard banks j. They may overlap in any pattern. Use one-hit actual probes per coordinate as above, and all other common-negative guard requirements; both cases exact misses and the weak threshold <\(1/(r+1)\) on S work. For a true x, a foreign code cell (all its coordinates different from x's) is strong if it supplies at least r DISTINCT actual neighbors of x. Or require each motif for the groups of identical membership vectors; omitting one such fixed present motif gives the same weak-edge accounting below by the usual true omission norm and atom cap.

If its actual strong code hypergraph contains a complete q-dimensional box with 2 indices in EACH coordinate, this ONE x gives the lift. Designate one actual marker positive and the other negative in each coordinate of the box. Assign role i to the box cell with bit \(1_{i\in T_j}\) in coordinate j and choose distinct actual neighbors for identical membership vectors from their strong cell. The SAME positive marker in each coordinate has precisely the demanded bits to all selected y_i and is missed by x. For j∈S use actual common negative defaults, valid because S independent; for empty outside demands use the supplied common negative test. Thus overlap in ANY of the indicated independent-miss demands is physically consistent inside a box. No replacement-to-replacement signs are demanded by the negative relaxed lift. These assertions are not true for an edge internal to the miss set.

A q-partite hypergraph of at most N indices on each side with no such box has at most \(C_qN^{q-\delta_q}\) edges, \(\delta_q=2^{1-q}\). Proof by induction: q=1 admits at most one element. For q≥2, each two first-coordinate indices have a common (q−1)-code hypergraph without a box. Sum these intersections over the pair, and apply convexity to the degrees of the \(N^{q-1}\) remaining index tuples. If m is the edge count this bounds \((m^2/N^{q-1}-m)/2\) by \(\binom N2 C_{q-1}N^{q-1-\delta_{q-1}}\), giving the asserted exponent. There is no density-to-cover inference.

**Old rank payment.** For ANY fixed real subfamily of the cells with all widths at least a fixed inverse power, pad each coordinate to N. Choose a uniformly random actual matching of q-code positions by independent bijections from the first coordinate to each other one. Select the real cells on it, then independently activate at rate
\[
  \lambda=\min\{1/4,(N-1)^{q-1}/(4 C_qN^{q-\delta_q})\}.
\]
N=1 can be handled directly by one packet. Each cell has selection probability \(N^{-(q-1)}\); conditioned on its selection, any selectable foreign cell has all DIFFERENT coordinates and selection probability \((N-1)^{-(q-1)}\). Thus the union bound for actual strong neighbors of a fixed x in activated foreign cells is ≤1/4. Sample the whole equalized stable packet in each actual cell independently of the selections. A weak cell contributes fewer than r actual neighbors of x, so over polynomially many cells the expected weak block cost is \(p^{-\omega(1)}\): conditional on x's own packet label, every foreign label has inclusion ≤\(p^{O(1)}M^{1-s}/K\). If weakness means omission of an optional fixed motif, use \(\sum_{z\,\text{weak in cell}}\mu_z/u_z\le K^{-(b+1)}M^{1-s(b+1)}\) as in the paired-probe theorem. No independence of distinct selections under the global permutation is assumed. The actual surviving union is stable. Its old expected weight is bounded below by \(c\lambda N^{-(q-1)}\sum b_e\). It follows that absence of a literal lift implies
\[
                     \sum b_e\ \le\ C'_q N^{q-\delta_q}.              \tag{4}
\]
One may replace the box bound by the true extremal count of any sufficient code pattern on the same alphabets. In particular (1) is stronger than the generic q=2 box estimate for the strict 110/011 corner.

Thus for ANY fixed family of overlapping independent-miss demands, no-lift forces polynomial sparsity of ALL sufficiently diffuse observed code supports. If a probe family yields a real support of \(N^{q-o(1)}\) p-wide cells with \(N\ge p^\epsilon\) fixed ε>0, (4) gives a strict original rank contradiction in the hard regime. Equivalently, when all q probe-list lengths are comparable up to subpower factors, repeat the mass-packing argument of (2) to see that almost all weighted common-row marker tuples (up to any fixed exceptional fraction) have actual old common neighborhood at least \(\mu(D)b_* N^{-q+\delta_q}\) times a fixed constant: a polynomial enhancement over the independent scale \(\mu(D)N^{-q}\). This does not claim that sparsity creates arbitrary coincidence or that the universal mixed supply already ensures dense code; the latter addresses the marginals, and strongly correlated code families evade (4). The non-independent missed case is also still open.

