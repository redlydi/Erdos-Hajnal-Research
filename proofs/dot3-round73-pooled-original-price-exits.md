# Round 73 — Global original-price packet replay on pooled exit interfaces

**PARTIAL / Narrow-role width OPEN.** R72 obtained an opposite-sign native exit at local parent prices, then paid an atom-dependent conversion to original prices. This round avoids that conversion entirely by a bottom-up packet repair on a single common original price. It gives a pooled original-price exit of mass proportional to the whole marked stock, even when every individual cell is superpolynomially small. It does NOT force the missing required sign on the original designated banks. The pooled opposite-sign relation can be warm even in the R71 countermodel; its warmth is not the desired G(C).

Synchronized HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 a810712703a4c1a629283aef4ab059e6a750405c; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. No new neighboring proof since R72. Inputs: R66.1–2, R68 star extraction, R70.1–5, R72.1. No reliance on local optimizer price transfer, bounded grades, strict overlap or cyclic return.

## 1. General finite pooled-cut replay theorem

Let V be a finite actual graph, m a positive probability on V, W>0 a FIXED feasible homogeneous-set price (sum W over every actual packet of the chosen sign is at most 1). Let C_i (i=1,...,k) be disjoint nonempty cells of marked labels, each partitioned into two nonempty groups G_i0,G_i1 whose cross bits are all compatible with the chosen homogeneous sign. Internal signs of a group are arbitrary. Let M=union C_i. Choose independent fair bits l_i. For each full bit string l let z_l be an actual nonnegative comparison measure supported on the selected groups and the unmarked vertices, with z_l<=2m and E z_l<=m coordinatewise. We do not assume z_l has mass one. Suppose there is a probability law L_l on genuine homogeneous packets in its support such that its old-price incidence a_l(x)=W_x Pr(x in K_l) is at most 4z_l(x) pointwise. Empty packets are allowed.

Put A=E sum_x a_l(x), A_M=E sum_{x in M}a_l(x). Define a directed bipartite flow using the actual left labels M and a right copy of V. Allowed arcs xy have x in C_i, y outside C_i, and the actual sign incompatible with the homogeneous sign (x and y distinct). Row/column capacities are m_x,m_y, and each true arc has the OLD native capacity m_x m_y/max(W_x,W_y). Denote its maximum mass by N. Left and right copies are only bookkeeping for a flow, not distinct physical vertices in a graph embedding.

**Theorem.** For every such actual family,

    256 N >= [A+A_M-1]_+.                                (73.1)

Moreover any cut of unary price U and remaining arc price E obeys 8U+256E >= A+A_M-1. Thus this conclusion needs no lower bound on the width of an individual cell, no bound on number of histories, and no identical child packet traces.

### Proof: global deletion and actual packet recursion

Take an arbitrary minimizing flow cut (the argument works for every cut). Its unary price U is the sum of charged left and charged right original masses. Let Z be the physical UNION of these vertices, so m(Z)<=U. Delete Z once from every leaf packet. This decreases A and A_M by at most 4U each, by the assumed cap and E z_l<=m. Denote the resulting baseline A',A'_M. This global deletion is why a receiver reused by many histories is never repeatedly charged as a unary expense.

Reveal bits in fixed order i=1,...,k, and let z_h=E[z_l|h] for a prefix h. We now construct new actual packet laws bottom-up, starting at the pruned leaves. In a node h about to reveal bit i, independently draw two packets K_0,K_1 from the already reconstructed child laws. Choose j uniformly in {0,1}; retain all of K_{1-j} and add the entire trace K_j intersect G_ij. The trace and receiver packet are disjoint because they lie in opposite actual cell groups. New signs inside the trace and receiver are correct. New cross signs to the receiver's other group are correct by the physical cell hypothesis. Thus every conflict is a true opposite-sign arc from an added mark in G_ij to a label outside C_i. It lies among the residual arcs of the chosen global mincut since Z was deleted. Repair by deleting the cheaper OLD-price endpoint of each remaining incompatible pair (if either vertex already deleted skip the pair). The resulting packet is homogeneous on the parent support, with no duplicated physical label. It defines the parent law. No nominal graph or local price is introduced.

Write a_h for its W-incidence. At each node, for all labels not yet exposed in the bottom-up reconstruction, a_h<=4z_h; for all labels, a_h<=8z_h. More precisely, at a prefix after i-1 bits in forward order, cells indexed <i and unmarked vertices have cap 4z_h; cells indexed >=i have cap 8z_h. Induction: outside current cell, parent incidence is at most the ordinary half-sum of child incidences. In the current cell, parent can retain each selected child mark in both choices of j, and opposite children have disjoint group support, so incidence can double once relative to z_h. Both bounds propagate, including at a zero-measure child (its law is empty). Every add/repair accesses only real vertices. Since each z_h<=2m, source incidence in a child before its cell merge is <=8m, receiver incidence <=16m.

Let C_h be expected repair price at h, and T_h the expected uncorrected added trace price: T_h=(a_{h0}(G_i0)+a_{h1}(G_i1))/2. Independence of the two deliberately sampled child packets (not any independence of graph bits or conditional role laws) bounds expected cheaper-endpoint price for each specific physical conflict xy by
    a_{hj}(x)a_{h,1-j}(y)/max(W_x,W_y)
    <=128 m_x m_y/max(W_x,W_y).
This expression is multiplied by 1/2 for choosing its direction j. For any ordered xy only the unique level i of x can charge it, and only the direction j containing x; the prefix probabilities at that level sum to 1. Consequently, with P(h)=2^{-|h|},
    C=sum_h P(h) C_h <=128 E.                            (73.2)
The invoice bounds the actual greedy repair price even if a vertex is incident to many residual conflicts; the actual algorithm removes a physical label at most once in each merge.

The exact mass identity at each node is
    |a_h|=(|a_h0|+|a_h1|)/2 + T_h-C_h.
Let T=sum_h P(h)T_h. Telescoping gives |a_root|=A'+T-C<=1, original W feasibility. Crucially, T>=A'_M-C. To verify this last inequality, fix a mark x in cell i. Below its unique merge, it is never added; conditional averaging and actual repair deletions are its only incidence changes. Its expected contribution to the prospective added traces at its merge is therefore its leaf incidence (averaged globally) minus precisely the expected price of x removed in the levels strictly below its merge. Sum over x in M. Each actual deletion price at a descendant can be included at most once, namely for its label's own cell if that cell is above it. Hence all these losses sum to at most C, not kC. This is a labelwise affine telescope, not a local optimization argument.

Combining,
    1>=A'+A'_M-2C>=A+A_M-8U-256E.
Since U+E=N for a minimizing cut, (73.1) follows. This argument uses a single original-price global cut with one unary deletion, and pays each residual arc at the unique exposure level of its source cell. QED.

## 2. Turning R70 into the leaf input, at original prices only

Use exactly the R70 fair masks and radius trim. In its notation:
    q=m(M), L=E lost pushed marked mass<=beta q,
    w_l=|z_l|, R=E|w_l-1|<=sqrt(Amax q)+beta,
    E z_l<=m, z_l<=2m.
For the sign compatible with all the genuine cells (R68 star extraction), put B=Bfair. The actual original proper score comparisons (70.4) imply
    E V_l<= B,  V_l=w_l g_W(Q_l,z_l/w_l).
All W here are the original chosen price. For w_l>0 take the genuine optimal old-incidence law b_l in R66.1 for normalized rho_l=z_l/w_l; g_l=D(rho_l||b_l). Sample its packet with probability min(w_l,1), and the empty packet otherwise. For w_l=0 choose the empty packet. Its old-price incidence a_l^0=min(w_l,1)b_l.

From 1-|b_l|<=g_l,
    E |a_l^0| >= 1-R-B.
The R66 localized bound for marked stock, multiplying by w_l and applying Cauchy, gives
    E a_l^0(M) >= q-L-R-2B-2 sqrt(Bq).
In detail w_l b_l(M)>=z_l(M)-2V_l-2 sqrt(V_l z_l(M)); reducing the coefficient from w_l to min(w_l,1) costs at most (w_l-1)_+ since |b_l|<=1. E z_l(M)=q-L. This also handles w_l=0.

Clip a_l^0 to 4z_l by physical packet thinning at each coordinate independently conditional on inclusion. The total old-price loss per leaf is at most
    sum_x (w_l b_l(x)-4z_l(x))_+ <=2V_l
by R72.1. Thus the thinned actual laws satisfy all hypotheses of the theorem and
    A>=1-R-3B,
    A_M>=q-L-R-4B-2sqrt(Bq).
The genuinely original-price pooled native mass therefore satisfies

    256 N >= [q-L-2R-7B-2sqrt(Bq)]_+.                   (73.3)

There is no old-to-parent ratio, density grade, repeated conditioning cost, or local gain multiplied by number of cells.

## 3. Uniform-density consequence and literal disjoint exit banks

In R68/R70's original cold regime T=pD, M_native<T^-16, q>=1/(8D), Amax<=12 T^-8, B/q<=s log2+1/T, beta exponentially small or zero. Hence L/q<=beta, R/q<=sqrt(Amax/q)+beta/q=o(1) uniformly over D>=1 as p tends to infinity and s tends to zero. Equation (73.3) yields N>=q/512 eventually with constants independent of D and of individual cell ages. This improves the c_i-dependent transfer (72.4) for a POOLED exit, not the same-cut gate.

A real disjoint-bank law follows without treating the two bookkeeping copies as actual distinct vertices: split the original labels independently into A and B with fair probabilities; each directed flow arc xy has distinct endpoints and survives on A times B with probability 1/4. Some split retains native mass at least N/4>=q/2048, at the same old W. Its left bank is A intersect M, right bank B; use the actual flow's supported labels on each side. Each old bank mass is at least the retained flow mass, by the unary caps. Normalize the old m restrictions separately to probabilities; every arc and unary cap increases, and both priors are <=(2048/q)m <=16384D m. The flow itself is a genuine opposite-sign native sublaw on these disjoint physical banks of mass >=1/(16384D). All its arcs are actual required signs for THIS exit. Enlarging the masked relation to the full literal opposite-sign relation on those banks preserves its feasibility.

This density is polynomial in the ORIGINAL input D, rather than in 1/c_i as in R72. It is not a return to the original banks or the original sign. It may include many cross-cell marked/marked incompatibilities, and it need not have both endpoints outside or inside the old designated banks. In particular R71 remains consistent (the opposite-sign cross-shore mask is warm). The new lemma must not be used as if it established repeated re-entry on the same physical role.

## 4. Scope and first missing implication

The first open implication remains: from fixed H and the exact hard-owner comparisons, a cold designated original-sign cut plus its bulk compatible stars and (now polynomial-density) opposite-sign pooled exit must force either a genuine polynomial native receipt on that SAME designated cut or a strict original score improvement. The argument does not bound the complexity or forbid alternation of pooled exits. Treating the exit as a permitted replacement of the designated narrow role would be an invalid quantifier change. No arbitrary-H width gate proven.

Finite audit: check-dot3-round73.js, 480 actual graph/packet-tree cases, including 80 exact saturated clique-replay cases on the local R71 C9-plus-two-marks gadget, 1280 merges, 99012 independent actual packet-pair repairs, 22240 incidence/support cap checks, 84 cases with strictly positive generic A+A_M-1. Checks global native mincut or arbitrary physical cut, actual packet feasibility, one-time mark telescope, mass identities and aggregate arc bounds. Not a full optimizer fixture. Coordinator proof audit only; no Lean and no additional agents this scheduled round.
