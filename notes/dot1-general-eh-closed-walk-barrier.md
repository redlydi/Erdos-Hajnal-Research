# Closed-walk saturation survives a finite list of motif-rank tilts

**REFUTED:** no saving of a fixed power of the sparsity follows for induced C4 or for general closed-walk budgets from the full tilted degree floors, product inheritance, and even any fixed list of hereditary EH-motif packing ranks, if the fixed forbidden H is not used. This amplifies [Astra's Theorem C](https://github.com/redlydi/Erdos-Hajnal-Research/blob/5ef1c8c5750c218da876626a619170a26f27f5fa/notes/simultaneous-paths.md). **There is no assertion of a single fixed forbidden H in the examples.**

## Statement

Fix a finite list of graphs K_i with the EH property. There is a sequence of graphs G with n→∞, P=αω=n^o(1), y=min(Y(G),Y(complement G))→0, 1/y=n^o(1) and exponents s_n,t_n→0 such that for every nonempty U, u=|U|/n,
$$
P(U)/P(G)\ge u^{s_n},\qquad \min Y(U)/y\ge u^{t_n}.
$$
For each K_i let μ_i be the maximum size of a pairwise anticomplete family of vertex-disjoint induced K_i copies. The ratios of 1+μ_i in **either orientation** are also at least u^{o(1)} for every U, with a bound independent of U. Nevertheless every fixed complete multipartite graph with at least two parts has labelled induced density at least y^{h-1+o(1)}, where h is its order. In particular induced C4 density is y^{3+o(1)}, the spanning-tree upper scale, and triangle density is y^{2+o(1)}. A diagonal sequence suffices; no uniformity over growing h is claimed.

## Construction and inherited ranks

Use Astra C's parameters with c→0 in place of its fixed s. Thus b=c/8, d=bc/16, D=ceil(2/c), C=ceil((D+2)/d), u0=d/(2C). Replace its N=M^(D+5) by M^(D+L), for fixed L large enough for the EH motifs considered below, and choose a fixed number q of coordinates at each c with q u0>2(D+L)+2 and q>D+L+1. As in Astra, give each vertex independent uniform (group in [M],label in [B]) per coordinate, B=ceil(M^u0), and add W~G(N,M^(-1+b)). Distinct vertices are adjacent in J if for some coordinate they share a group and either have different labels or their pair is a W-edge.

The same six estimates in Astra C hold: α(J)≤2M, maximum degree O_c(N/M), P(J)≤O_c(M^(1+d)); for the clique estimate replace D+6 by D+L+1 and the constant intersection threshold by D+L+3. Indeed the union bound at r=D+L+1 coordinates and ℓ=D+L+3 vertices is at most O_c(M^(r−ℓ)); u0(D+L+1)≤d for all sufficiently small c. The heavy group argument is unchanged with |U|≥M^L: ≥C prescribed heavy coordinates have mean ≤N M^(-D-2), and exceeding N M^(-D-1) has probability exp(−Ω(M^(L-1))), beating the number of tests. In particular in every U of |U|=N M^(-z), z≤D, their proof supplies an ACTUAL V⊆U of size at least M^(-d)|U|, whose edge density is O_c(M^(-1+2d)) for z<1/2, or O_c(M^(-1+b)) for z≥1/2. Their argument applies to V itself, not just α(U).

Trim half of V by degree to the corresponding maximum-degree bound Δ′≤O_c(|V|M^(-1+2d)) or O_c(|V|M^(-1+b)). In this trimmed set greedily take vertex-disjoint induced K_i copies until the residual is K_i-free. For fixed EH K_i and P(J)≤M^(1+d+o(1)), that residual has order ≤M^{O_{K_i}(1)}, negligible compared with |V|≥M^(L-d) by taking L large initially. Conflict graph on the vertex-disjoint copies (adjacency if any cross edge) has degree at most |K_i|Δ′. Greedy stabilization gives μ_i(J[U])≥Ω_c(M^(1−2d)) or Ω_c(M^(1−b)) respectively. Greedy stable sets in trimmed V give the same lower bounds for α(J[U]). No lower bound is needed for packing ranks in the complement because each factor there is ≥1.

Minimize the exact potential
$$
P(U)|U|^{-c}\min(Y(U),Y(\overline U))^\eta
   \prod_i \bigl[(1+\mu_i(U))(1+\overline\mu_i(U))\bigr]^\beta,
\qquad \eta=\sqrt c,\quad \beta=c^{1/4}.
$$
Here α on the original ambient is ≤2M, on the complement ≤O_c(M^d), and μ≤α. Write B_o for the sum of weights β over original-side factors, B_b for the sum over complement factors; both tend to zero. At a minimizer of size N M^(-z), use P·minY≥1 to get
$$
P(U)^{1-\eta}\prod_i [(1+\mu_i(U))(1+\overline\mu_i(U))]^\beta
\le O_c(M^{1+d-\eta+B_o+dB_b-cz}).
$$
The lower bound 1 on the left first gives z≤D for all large M (at fixed sufficiently small c). The lower rank estimates for z≥1/2 then imply cz≤d+b(1−η+B_o)+dB_b+o(1)<c/2, excluding that regime. The remaining z<1/2 estimates imply cz≤d+2d(1−η+B_o)+dB_b+o(1)=O(c²), hence z=O(c). In particular the sparse orientation is original, with M^(-1−O(c))≤y≤O_c(M^(-1+O(c))). By comparison with subgraphs, monotonicity of every rank factor and minY(W)≤y/(|W|/|U|), each factor inherits the asserted ratio: exponents c+η for P, (c+η)/β for each packing rank, and c/η for minY (the latter uses only monotonicity of other factors). All tend to zero.

## Exact induced moment lower bound

Fix a complete multipartite target of h vertices in j≥2 parts of sizes p_1,...,p_j. Two additional whp events suffice. Intersections of any prescribed two coordinate groups have size ≤2N/M² (binomial + union). Every within-group W-degree is O_c(pN/M) where p=M^(-1+b) (condition on groups, Chernoff and union). Thus the graph induced within any one (group,label) has maximum degree ≤O_c(N/M^(2-b)): the given coordinate contributes only W-edges, and any other coordinate only edges in doubly shared groups.

For any U of order ≥N M^(-D)=M^L, in some coordinate at least |U|/(2q) vertices are outside the top j−1 most frequent labels of U in their own group. Otherwise >|U|/2 obey simultaneous top-(j−1) label rules in all q coordinates. There are ≤B^((j−1)qM) possible rules, each giving an ambient binomial mean N((j−1)/B)^q≪1. Chernoff gives probability exp(−Ω_c(M^L log M)) of ≥M^L/2 vertices, so none of these rules works. For that coordinate retain the groups with outside-top mass r_g≥|U|/(4qM); their summed r_g is ≥|U|/(4q). Within such a group discard labels containing fewer than r_g/(2B) vertices, losing <r_g/2. After excluding any j−1 already used labels at least r_g/2 eligible vertices still remain. Choose one different label for each part (via a first vertex with ≥r_g/2 choices), then choose the other p_i−1 vertices of that part in its label, avoiding all its earlier neighbours there. In the actual tilted U of size N M^(-O(c)), its within-label degree bound is o(r_g/B). Each such extra vertex has ≥r_g/(4B) choices for all large M. Across distinct labels within the group all edges are present. This constructs *exact* induced copies, including all nonedge bits, not just walks. By convexity the total ≥c_h |U|^h M^(-(h−1)) B^(-(h−j)). As c→0, log_M B→0 and log_M(1/y)→1; diagonalize M large enough for each finite list of patterns. This gives the claimed y^(h−1+o(1)) lower bound.

In particular no amount of adding a fixed finite set of these hereditary ranks alone can justify throwing away connected-core codegree moments as o(y^3), and they can survive at the full forest exponent with exact negative signature bits. The missing tool must actually use one fixed forbidden pattern, more than small homogeneous ranks and multiscale sparsity. No claim is made for all monotone ranks, growing lists, or fixed-H counterexamples.


## A whole-cell sampled edge law can retain high codegrees

The same construction does not only saturate an unrooted density. Take j=3 in the balanced-group argument. In every retained group choose three distinct labels L1,L2,L3 each containing at least r_g/(2B) vertices (after discarding smaller labels, excluding any two labels still leaves ≥r_g/2 mass). In that group choose actual adjacent ordered roots (a,b) from L3×L1. The sets
$$
S_{10}=L1\setminus N[b],\qquad S_{11}=L2
$$
are subbanks of two **actual distinct exact profile cells** on that pair. The within-label degree bound above leaves each subbank of order at least a constant times n/(MB), where n is the retained order. Every edge between them is present and has codegree at least |L3|≥c n/(MB). Root pairs over the disjoint coordinate groups have total distinct ordered mass ≥c Σr_g²/B² ≥ c′ n²/(M B²), hence probability at least y^(1+o(1)) along the diagonal. Example parameters can be made uniform at each stage before diagonalization.

This phenomenon survives sampling from the *full* profile cells, not just choosing two points inside favourable subbanks. Use a common stable size a≥floor(α(G)(c/(2MB))^{s_n})→∞. Pack stable a-sets first in the indicated subbank until half that subbank is covered, then continue if needed until half the full cell is covered. Both steps are permitted by α inheritance. The probability a uniform packed set comes from the designated subbank is at least |subbank|/(2|full cell|). Both full cells have width at most y because of the required positive contact to a, so the two independent sample probabilities multiply to at least y^{o(1)}. For such a choice the cross graph is complete and every maximum matching has size a and codegree at least c n/(MB) on each edge. Normalizing the expected whole-cell maximum-matching counting measure therefore puts at least y^{o(1)} mass on edges of codegree n y^(1+o(1)), since the maximum size never exceeds a. The normalized codegree moments for any fixed power ℓ≥1 can consequently exceed the random-scale (y²n)^ℓ by y^(−ℓ+o(1)). In the two designated subbanks, two copies of that same mixed job have conditional cross conflict one. No argument here excludes compatibility elsewhere in the full cells or supplies a fixed H excluded by these sequences. The point is that real common cores, substantial profile widths and smooth whole-cell role laws do not by themselves remove the saturation.
