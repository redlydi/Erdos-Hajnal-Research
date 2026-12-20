# Near-full true tilings and forest Cartesian products at the t scale

Status: PROVEN quantitative branch theorem. No claim of full EH for the products or arbitrary H; the large induced-P3 case remains. No Lean compilation.

## 1. Near-full tiling without a mean-degree hypothesis

Let original order be z, d0=Delta(G), d0+1=z/p, with p->infinity and p=z^o(1). Assume the original actual closed positive max-degree floor on every nonempty S:
    Delta(G[S])+1 >= (d0+1)(|S|/z)^(1+lambda), lambda=o(1).
Let W count induced unordered open wedges (an induced P3 with its determined center), and W<=z d0² p^-mu. Pick rho,a'>0 such that rho<a', 2rho+a'<mu, with these gaps and rho times log p tending to infinity. For the applications take rho=mu/10, a'=mu/3 and mu bounded. There is a true partition of all but
    O(z[p^(-rho/(1+lambda))+p^(-mu+2rho+a')])
labels into homes of size between c d0 p^-rho and d0+d+1, in which every vertex has at most d=d0 p^-a' true disagreements (negative within its own surviving home plus positive to all foreign surviving homes).

Proof. The set L of degree <d0 p^-rho has size O(z p^(-rho/(1+lambda))) by applying the floor to L, since the closed +1 changes the comparison by a bounded factor. Retain the high-degree labels for partitioning, but assign each of them the least name in its FULL original closed neighborhood under one random ordering of all z actual names, including L. For an adjacent retained pair the chance of different names is the symmetric difference of their neighborhoods divided by the union size; for a nonadjacent pair the chance of equal names is intersection over union. All denominators are >=d0 p^-rho. In the sums of numerator counts a true wedge contributes at most three times (once for its nonedge and on each of its two edges). There is therefore a real realization with <=3W p^rho/d0 wrong unordered pairs. Delete the high-degree labels X with >d incident disagreements. This costs |X|=O(z p^(-mu+rho+a')). Every remaining label has at most d disagreements on the remaining stock. Incidences from removed L+X are at most |L|d0 p^-rho+|X|d0. Thus at most O(|L|+p^rho |X|) labels originally high lose >=d0 p^-rho/2 real neighbors. Every other retained label has >=d0 p^-rho/2 neighbors in the retained stock and <=d of those outside its cell, so its home size is >=c d0 p^-rho. Delete only the small whole homes; their labels belong to the preceding exceptional set. The upper bound on a surviving home follows by comparing its degree to d0 and paying the at most d missing internal labels. No true rank was transported to a modified graph.

## 2. A fixed forest supplies disjoint literal rainbow rows

Let F be a fixed forest on r>=2 vertices. Choose a fixed rooted bounded-height, sufficiently bushy tree T such that, after forbidding any matching of its edges, T contains induced F using no forbidden edge. To see the claim, connect the components of F by paths of length two through new intermediate vertices, giving a tree with F an induced subgraph. Embed this fixed larger tree greedily in T, with more child slots than needed at every node: every parent loses at most one candidate edge of the forbidden matching. The embedding uses actual tree vertices and omits the intermediate vertices when restricting to F.

Use [Chudnovsky–Scott–Seymour–Spirkl, Pure pairs I, Theorem 1.4](https://arxiv.org/abs/1809.00919), in the exact form that a T-free graph on more than one vertex either has max degree >=xi times its order or two genuinely anticomplete sets each of size >=xi times order. Fix xi<=1/4 furnished by T, and put kappa=log(2)/log(2/xi)>0.

Suppose offered actual homes have size b (trim them equally), missing and external degree cap <=d<=b, and true inherited stable rank alpha(S)>=A(|S|/z)^t. The proof still works after any offered homes are trimmed to >=b/2. For use below take
    k = ceil(C_F (z/b)^(t/kappa)),
with C_F sufficiently large absolute for F, and assume at least k homes. Fill each offered home internally with edges in an AUXILIARY graph; do not edit the physical one. If the physical stock contains no rainbow induced F, the filled graph cannot contain T. Indeed an induced T has at most two labels from any auxiliary home clique, and each repeated-home pair is a literal tree edge; different repeated homes give a matching. The induced F avoiding that matching uses distinct homes and all its true bits survived filling.

The auxiliary closed degree is at most 2b+1. Repeatedly split each node into two truly anticomplete child subsets and shrink each child to floor(xi times parent size). Stop at depth q=floor(log_(2/xi)(xi k/8)). Starting with >=kb/2 labels, each leaf then has >=4b/xi labels: at each cut the children are at least xi/2 times the parent, and every split is above the high-degree alternative. The leaves are pairwise anticomplete also in the original graph because the auxiliary graph only added edges. Summing true inherited stable ranks gives at least
    (xi k/8)^kappa / 2 * A (4b/(xi z))^t > A
by choosing C_F large. Hence any such survivor stock contains actual rainbow F.

To concentrate on a single home tuple, fix one labelled ordering of F roles. If every eligible ordered r-tuple had fewer than M=floor(c_r b/k^(r-1)) vertex-disjoint actual rainbow copies, delete the union of physical vertices of a maximal pack for each tuple. There are at most r k^(r-1) ordered tuples involving any home, and each pack costs at most M vertices there. With c_r small this leaves >=b/2 labels in every offered home and hits all rainbow copies, contradiction. Thus some fixed role tuple has M disjoint real rows.

## 3. Cartesian product and the exact excluded deficit range

For fixed s>=2, greedily choose s whole rows. Require new vertices in the same home as an old vertex to be adjacent and all foreign-home pairs among different rows to be nonadjacent. Under actual row cap d, any old label disqualifies at most r(d+1) rows, by injectivity along every role. Thus M>(s-1)r²(d+1) suffices. The resulting graph is the literal Cartesian product F square K_s: fixed-row bits are those of F, between rows the only positives are equal-home pairs. We do not infer F itself from a subdivision or an index-only template.

Consequently, in a normalized sparse owner with the above actual degree and stable-rank floors, suppose t=o(1) and t log p -> infinity. If G is (F square K_s)-free, its true induced P3 count cannot be <= z d0² p^(-L_F t) for a sufficiently large constant L_F. Proof: apply §1 with mu=L_F t, rho=mu/10 and a'=mu/3. There are Omega(p) true homes and select k=p^o(1) of them after uniform shrink to b=floor(c d0 p^-rho), with d/b=O(p^(-a'+rho)). In §2 the available row width M is Omega_F(b p^(-(r-1)(1+rho)t/kappa)), with fixed constants. Taking 7L_F/30>(r-1)/kappa plus fixed slack gives M/(d+1)->infinity, since t log p->infinity, b=z^(1-o(1)), and k=p^o(1). The old stable-rank floor was never renormalized on a selected home. Applies also if G is any owner already realizing these literal hypotheses; the opposite orientation of a general H-free counterexample and the higher-W regime are not treated.

## 4. Verification

The minhash error identities and bound were checked against direct enumeration over all 1,024 labelled graphs on five vertices, all 120 label permutations and three retained-degree thresholds: 3,072 graph/threshold instances (368,640 order instances), no violation. This merely checks the finite counting identity independently. SHA checkpoints: original Dot-1 97ef59a; Dot-2 07864631; Dot-3 4408b010; Astra f155391. The full mathematical arguments are given above.
