# Diffuse exact products and simultaneous same-apex failure defects

**PARTIAL for arbitrary fixed H.** We can surround almost every actual old apex with a single simultaneous and chord-free family of real failure records; a family of these records still does not force the missing induced H. The construction uses no fresh rank optimizer and pays the narrowing of the Cartesian products by a dispersed law, not by rescaling old ranks.

Use the original entropy owner, prior μ, actual rank unit \(u\) in the working sparse orientation, \(y=1/p\), largest atom \(M=p^{-\omega(1)}\), floor \(\alpha_u(B)\ge K\mu(B)^s\), matched law and \(s,\xi\to0\), \(K=e^{-\xi}p^{-\xi}\). For a fixed present \(F=H-v\), the actual finite-age product/replay input in [Dot-2's amortized descent, §1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/e80da4cdce053b90a9b3dcc1ea071d99ce29030b/notes/dot2-round25-amortized-local-rank-descent.md#1-inputs) gives a genuine exact Cartesian F-product inside every p-wide old stock: disjoint banks indexed by F, every foreign bit exact, every bank of fixed-power width. Its finite repair histories and exponent are fixed; for any specified family of scopes of mass ≥p^(-B) the width bound is uniform. In the minimum-order EH failure F is a smaller graph. No exact product for H is presumed.

## 1. Packing the narrowed products retains diffuse original marginals

Fix \(0<\beta<1/4\) and \(k=\lfloor p^\beta\rfloor\). Partition the original labels deterministically into k comparable macro banks of mass \(W_i=(1+o(1))/k\), rounding by whole tiny atoms. In each macro bank greedily take vertex-disjoint actual F-products while residual mass is at least \(W_i/2\); true replay permits each such extraction. Trim each role to old mass in \([w_0,2w_0]\) with one common \(w_0=p^{-D}/k\) for D fixed sufficiently large using the product input. The original maximum atom permits trimming without any fractional labels. For \(f=|F|\), there are \(R_i\ge W_i/(4 f w_0)\) recorded products, since their real union covers at least half the macro stock.

Independently choose one entire product at random uniformly among the recorded products in each macro bank. A sample from any named role bank of that product under its actual normalized old mass has marginal at most \(4f\,\mu_x/W_i\); a fixed label is in at most one recorded product. Write \(\delta_{ir,js}\) for the actual positive density between the selected physical role banks from two different macros. Thus
\[
 \mathbb E\sum_{i<j}\sum_{r,s}\delta_{ir,js}
   \le C_f k^2 \sum_{x,z:\;xz\text{ real positive}}\mu_x\mu_z
   \le C_f k^2y.
\]
There is one simultaneous selection for which the displayed sum, denoted \(\Delta\), satisfies that bound. The sum is over ALL role pairs, so a future choice of failed roles need not be independent of this selection. The \(p^{-D}\) narrowing of each role is NOT a cost in this estimate. Products are literal for F, not a nominal quotient of their cross interactions.

## 2. Nearly every real apex has failures simultaneously in all the products

Assume no induced H. Suppose first that the desired role v has at least one positive incident bit (an isolated vertex in this orientation would immediately extend any real F by deleting f actual closed neighborhoods). Remove all selected banks (old mass \(O_f(p^{-D})\)) and the actual closed neighborhoods of one default vertex in each negative-role bank (mass \(O_f(k(y+M))\)). Optionally also remove all apices \(x\) with \(\mu(N(x)\cap B)>w(B)/2\) for some selected bank B: for each real B this has mass ≤2y by Fubini, so the total additional cost is \(O_f(ky)\). The retained actual donor stock D has original mass \(1-o(1)\). For every \(x\in D\), each of the k literal F-products has a positive role bank wholly anticomplete to x; otherwise choose a real neighbor in every positive bank and the preset default in every negative bank, giving H. Assign one such actual failed bank \(B_i(x)\) per macro. The choices use the SAME x; the density sum in §1 is still valid for the selected banks.

## 3. Simultaneous chord-free failure matching, with actual F gadgets

Inside each B use a true stable-set law with exact weighted marginals
\[
  \mathbb E[u_z1_{z\in I_B}]=b_B\mu_z/\mu(B),
          \qquad b_B=(1-s)K\mu(B)^s.
\]
Proof: for any nonnegative price h, the maximum price-weight of a true stable set is at least \(K\mu(B)^s t^s h^\downarrow(t)\) for every t∈(0,1], by the old rank floor on the true upper price level. Integrate \(t^{-s}\) to see that this maximum is at least \(b_B\mathbb E_{\mu|B}h\). Finite separation of the downward-closed convex hull of weighted stable incidence vectors gives the exact law, including atoms. The hull is downward-closed by thinning actual stable draws, not by splitting vertices in the final record.

Fix ONE x and its k failed banks. Let \(b_*=(1-s)K w_0^s=p^{-o(1)}\), and all \(b_B\le2^s b_*\). For each pair independently sample the two whole stable-packet laws and choose a true max fractional matching (vertex capacities \(u_z\)) of the bipartite actual edge graph on these two stable packets. By finite max-flow/min-cut its mass equals min u-weight of a true vertex cover. Denote the expected mass \(m_{ij}\). For EVERY index set L there is the inequality
\[
     \sum_{i<j\in L} m_{ij}\ge\sum_{i\in L}b_{B_i(x)}-1.             \tag{8}
\]
To see this, one can first independently draw one whole packet for EACH bank in L. Take a real minimum cover per interface and delete their real union. What remains is stable in the original graph; its old rank cap is 1. Take expectations, using only two-bank marginals for the individual cover costs. No cover is counted as an edge deletion. Subsets L of size at least k/2 admit a pair with \(m_{ij}\ge b_* /(2k)\) for sufficiently late p. Greedily taking such pairs and discarding their two bank indices gives at least \(\lfloor k/4\rfloor\) bank-disjoint pairs.

In a chosen pair retain only packet outcomes with realized matching mass \(m\ge m_{ij}/2\). Their **unnormalized expected flow mass** \(W'=\mathbb E[m1_{\mathrm{retained}}]\) is ≥\(m_{ij}/2\), since discarded flow is ≤\(m_{ij}/2\). Sample one retained whole record with probability proportional to its flow mass, then sample q repetitions from its actual normalized edge flow, all within this one stable packet pair. Different selected pairs use independent whole records; within one pair the q repetitions are independent only conditional on that whole record. Each endpoint's unconditional marginal is at most \(b_B\mu_z/(W'\mu(B))\le Ck\mu_z/\mu(B)\).

For endpoints in different selected pairs, the probability of a positive chord is therefore at most \(C k^2\delta_{ij}\) for the corresponding failed bank pair. For two draws within the SAME selected pair, within-shore edges are absent identically because they belong to the same actual stable packets. For a crossing chord the flow-tilted probability is at most
\[
   \frac{2}{W' m_{ij}}\
       \mathbb E\!\sum_{ab\ \mathrm{actual\ cross\ edge}}
                    u_a u_b\,1_{a\in I_i,b\in I_j}
       \ =\ \frac{2 b_{B_i}b_{B_j}\delta_{ij}}{W'm_{ij}}
       \ \le C k^2\delta_{ij}.
\]
The bound follows by writing the two conditional draws as products of flow row/column sums, each bounded by the proper vertex capacity, and using \(m\ge m_{ij}/2\) in the retained outcomes. A repeated endpoint also causes one such crossing positive edge, since each drawn pair is a true positive edge. Thus repetition is covered without any atom rounding.

Choose \(\gamma>0\) with \(4\beta+2\gamma<1\), and q=\(\lfloor p^\gamma\rfloor\). The expected **total actual** number of crossing errors is at most \(C_f q^2 k^2\Delta=O_f(p^{2\gamma+4\beta-1})=o(1)\). Additionally, one can take for each other role of every used F gadget a real representative independently in its role bank. All same-product interfaces are exact regardless of the choices; within the failed bank its q endpoints are stable. If desired, choose those other representatives from the actual nonneighbor stock of x in their own banks: the additional exclusion in §2 ensures each such stock has half the bank's width and its conditional law has marginal factor at most 2. The same cross-product union bound now uses \(q+f\) rather than q, and covers errors between these actual representatives and any other gadget's labels. There is therefore one real induced outcome with:

* at least \(\lfloor k/4\rfloor\) disjoint PAIRS of F-products, every product realized on one set of actual vertices;
* a real stable q-bank of clones of its chosen failed role in each product;
* between the two products of a pair, exactly a matching on the q clones and no other positive edges;
* no cross edges between different pairs;
* all clone endpoints nonadjacent to the SAME actual x; with the optional choices, x is also nonadjacent to all drawn defaults.

This holds for EVERY x in the one near-full stock D, with different own records allowed. It gives simultaneous wrong-interface defects without assuming their absence, and exact negative bookkeeping across polynomially many products. The final configuration does not silently identify different x-witness records.

## 4. Why this is not yet a full induced-pattern theorem

The surviving exceptions have real positive edges, not just missing labels, and the originals surrounding them have all their F bits. But the only paid inter-product positive bits are disjoint matching rungs. Selection paid the same-pair dependencies by sampling from one stable-record pair; it did NOT pay three different pair laws sharing a positive endpoint with its own F port requirements. In particular no prime target needing incompatible multi-port attachments follows from these records. The test creates a same-apex global defect family for arbitrary fixed H; it does not prove that failure forces rank improvement in the absent multi-port case. A first useful next condition is a law that splices at least two flow records through the same actual role vertices with simultaneously controlled induced nonedges, or a decomposition of all such records with the paid entropy of the preceding weighted audit. Neither follows from the per-pair exact marginals.


### An exact closure obstruction for iterating the isolated-port repair

Call a one-port join the union of two actual graphs with previously disjoint labels, adding only a matching between internally stable twin-port sets in the two sides. This is the two-gadget operation just obtained. **Repeating it cannot create \(C_5\) unless a base piece already has \(C_5\).** An induced cycle meeting both sides has at least two matching crossings. In either side, the segment between consecutive crossings must run between two nonadjacent twins and, being induced, has length exactly two: any longer path has a chord from the common first internal neighbor to the other port. If there are more than two crossings, that internal vertex has a chord to a further port on its own side. Thus the only possible crossing induced cycle has length six. A one-port join also creates no crossing induced antihole of order ≥7: in the complement each label sees all opposite-side cycle labels but at most one, so each side of a spanning induced cycle has at most three labels. These are intrinsic limits, not estimates of scarce cross edges.

There is also a direct weighted norm-1 closure proof when both base pieces have weighted norm 1, without using a perfect graph classification. Norm 1 implies that a clique-feasible vector v is the exact marginal of a true stable-set law by separation of the downward-closed stable-set polytope. On each side collapse its twin-port set to one surviving port label, and give it weight \(m=\max v_x\) over that port: the collapsed graph is an actual induced graph of the side, and these clique weights are feasible. Use a single shared \(z\sim U[0,1]\). On the left select each port x if \(z\le v_x\), on the right select y if \(z>1-v_y\). Whether ANY port is selected on each side has its correct marginal m. Draw nonport labels from the corresponding collapsed stable law conditional on this yes/no event. The set in each side is truly stable because ports there are stable twins. A matched pair cannot be selected since \(v_x+v_y\le1\) in the ACTUAL join. Nonport and port marginals are therefore the specified v on one true stable law. It follows that its weighted norm is 1. Induction, with exact substitution and disjoint union as well, gives the same norm at arbitrary recursion depth in this class.

In particular the new matching defects do not by themselves distinguish arbitrary H even when used simultaneously or recursively; a proof must force a genuine multi-port attachment or show that most of the ORIGINAL measure sits in pieces controlled by this hierarchy. Sparse independent skeletons of selected defects need not cover that measure.

No Lean compilation, proof of general EH, or writes to other branches.

