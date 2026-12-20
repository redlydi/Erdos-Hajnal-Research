# Round 39: exact signed balancing and two-role word tests

**OPEN.** This is an independent arbitrary-H direction on the same real labels. Starting from [the colored finishing-word moment](dot3-colored-word-excess-round38.md), replace the two kernels by exactly balanced actual edge/nonedge kernels on one density-comparable measure. Also give a two-missing-role test and its exact obstruction in the prism frame. No Lean compilation.

## 1. Balanced kernels on the same actual degree core

Use the original normalized sparse owner Z, z=p^omega(1), true positive maximum closed degree z/p, two-sign old degree floor p^-1 beta^lambda. Serial maximum-degree peeling gives positive edge count Omega(z²/p), so peel current degree below c z/p (c small absolute). It removes at most c z²/p edges and leaves one actual set V with |V|=Omega(z) and all actual degrees d_x in V between c z/p and z/p. Set D=sum d_x, nu_x=d_x/D=Theta(1/z). All operators are on L²(nu), and Pi is the constant projection (kernel 1). Let A be the actual adjacency indicator and define
     
    K_+(x,y) = D A_xy / (d_x d_y),     T_+ = K_+ − Pi .
     
This is symmetric nu-bistochastic and supported on true positive pairs; K_+<=O(p). Need an actual negative kernel on the SAME measure. Put w_xy=d_xd_y/D=O(1/p), B'=(1-A-I)/(1-w) pointwise (I here is diagonal indicator). Then B' is supported on actual strict nonedges, and
     
    B'−1 = −[w/(1−w)] (K_+−1) − I/(1−w).
     
Expansion of w/(1−w) as sum of outer products of (d_x/sqrt D)^j shows
     
    ||B'−Pi||_S4 <= O(p^-1)||T_+||_S4 + O(z^-3/4).
     
Indeed each summand is a two-sided multiplication of T_+ with multiplication norm product O(p^-j); the last diagonal operator has entries O(1/z). Uniform absolute row L¹ deviation of B' from constant 1 is O(1/p), because E_y |K_+(x,y)-1|<=2 and w/(1-w)=O(1/p).
     
Let r(x)=E_y B'(x,y). Solve
     
    [r(x) Id + B'] f = 1−r
     
where B' in this equation is the actual kernel operator. The operator differs from Id+Pi in L∞ operator norm O(1/p), and (Id+Pi)^(-1)=Id−Pi/2; Neumann expansion yields an actual real solution ||f||∞=O(1/p). Then
     
    K_-(x,y)=B'(x,y)(1+f(x)+f(y))
     
is nonnegative symmetric and EXACTLY nu-bistochastic on actual strict nonedges. Centering at both ends kills fPi and Pi f terms. Consequently for T_-=K_−−Pi,
     
    ||T_-||_S4 <= (1+O(1/p))||B'−Pi||_S4.
     
This balances the original signs in ONE owner rather than choosing an independent complement minimizer. It does not infer a conductance bound on V from one on Z.

## 2. Positive fourth moment necessary in any minimum bad H

Fix missing v, ordered F=H−v with f roles and required word omega of k positives. With X_i iid nu put
     
    C(X) = E_{w~nu} prod_i K_{omega_i}(X_i,w).
     
All sampled witness labels are actual and distinct from each root on any nonzero term, by strict supports of both kernels. Thus C=0 on any actual ordered F in an H-free owner. The probability of that event is >=p^-E_F (nu comparable with uniform on this genuinely wide V, and F proper known EH; virality plus the old degree floor). Exact balance gives E C=1 and
     
    E C² = E_{nu×nu} (1+G_+)^k (1+G_-)^(f−k),
      G_sigma = T_sigma^* T_sigma.
     
The means of BOTH G kernels are zero. ||G_+||∞=O(p), ||G_-||∞=O(1/p): for G_- use column L² and the fact K_- differs from 1 by O(1/p) except on a true positive closed neighborhood of nu-mass O(1/p). Moreover
     
    ||G_-||_HS <= O(p^-2)||G_+||_HS + O(z^-3/2)
     
by the preceding S4 bound. Expanding the fixed polynomial and cancelling all linear terms, monomials with at least two G_+ factors have sum bounded by O_H(p^(k−2))||G_+||_HS² when k>=2. Mixed terms with just one G_+ are bounded by Cauchy and the HS bound; terms only in G_- are quadratic or higher after cancellation. The z term is negligible at any fixed p-power. Consequently, writing S=tr(T_+^4)=||G_+||_HS²,
     
    Var(C) <= O_H(p^(k−2)) S + p^-omega(1),    k>=2,
    Var(C) <= O_H(p^-2) S + p^-omega(1),        k=1.
     
For k=0 the same argument gives O_H(p^-4)S plus negligible error. Because Var(C)>=p^-E_F, for k>=2 absent H forces S>=c_H p^(-E_F-k+2), and for k=1 it forces S>=c_H p^(2−E_F), eventually. This is a genuine positive-walk operator test; there is no additive fixed O(1/p) error from negative imbalance. It is not a proof of the required mixing bound. The lower on S only forces an inverse-p nonzero deviation, rather than a macroscopic density increment.

One actual inverse is available: tr(T_+²)<=O(p), so ||T_+||op≥p^-O in this case. Interpolation between L¹→L∞ (bound O(p) for its actual kernel) and L∞→L¹ (at most four times the weighted rectangle cut norm for real kernels, a harmless absolute constant also for complex functions) gives a genuine weighted rectangle discrepancy ≥p^-O. Both shores have inverse-power actual width by the kernel upper bound. These rectangles are not approximate pure pairs at the needed inverse-rank scale. Another independent hard-rank obstruction on the ORIGINAL owner Z: for any S0 of cardinality <=z/2, choose r=ceil(A (|S0|/(2z))^t) and pack disjoint real r-stable sets covering half. Expected outside neighborhood of a uniform packet is at most 2r·e(S0,S0^c)/|S0|. Adding this real stable packet to an old stable witness outside S0 and its actual neighborhood gives a necessary outside neighborhood fraction ≥1-b−(1−r/A)^(1/t)≥c r/A (b=|S0|/z and t<=1/4; use (1-u)^(1/t)<=1-u and b/(r/A)<=2^-1/2). Thus every such cut has e>=c|S0|z/A, and true lazy-walk conductance on Z is Omega(p/A). This prevents nearly closed physical pieces only at inverse-rank scale. When hard A≫p this does not force fixed inverse-p mixing or a transportable spectral gap inside V.

## 3. Two finishing roles and a near-product ternary test

Generalization of the [one-role reference test](dot3-colored-word-excess-round38.md): fix real disjoint witness pairs (a_i,b_i) outside actual p-wide U, all with the required mutual bit for the two missing roles u,v, and let F=H minus {u,v} be a known-EH smaller target. A real label x∈U has an alphabet-four symbol (xa_i,xb_i) at coordinate i. On a correct ordered F tuple, NO coordinate may give the desired simultaneous list of f two-bit symbols, or the real selected pair and F form H. Thus for any law Q on coordinate words, if f independent Q rows lack the required column with probability <=exp(-S), the same physical capacity and KL tests apply. For product Q with true reference symbol vectors pi_i, S can be the sum over coordinates of the product of their f required symbol probabilities. No need for the witness pairs to live in different copies of the graph or to represent typed edges only in a quotient.

For prism this is concrete on one actual edge-and-isolate core. Fix a,b adjacent, w missing both, and true cells X=111, P=101, Q=011 into (a,b,w). For every actual positive u∈P,v∈Q, X⊂N(u) union N(v): any x∈X missing both yields triangles (a,b,x),(u,v,w) matched by a-u,b-v,x-w. Thus for any disjoint true P-Q matching edges (not required to be an induced matching), each row x∈X has ternary word (10,01,11) at every coordinate. An induced C4 in X ordered x1,x2,y2,y1 cannot have column 10,10,01,01: the triangles (u,x1,x2) and (v,y1,y2) give exact cross matches uv,x1-y1,x2-y2. The reversed pattern is equally forbidden. There are actually FOUR bad column assignments on each ordered C4 (two partitions into adjacent pairs and two P/Q orientations), each of probability pi_10² pi_01². The natural K_{2,2} count of R37 gives true ordered induced C4 density >=p^(-4-o) in any p-wide X here: first count real stable endpoint pairs in high-degree actual neighborhoods using the no-near-clique theta obstruction, square true codegrees, then use nonedge density p^-o in every remaining p-wide true common neighborhood. Thus the product-reference missing-column probability is at most exp(-4 sum_i pi_{i,10}² pi_{i,01}²). Applying the genuine truncation argument of the preceding note, if P_X is the trace law of uniform true X then
     
    KL(P_X || product_i pi_i)
       >= (1−a)[sum_i pi_{i,10}² pi_{i,01}²
                  − (E/4) log p + log a] − 1/e
     
for fixed a∈(0,1) (threshold E uses the width of the retained real row stock). At uniform symbols this forces a linear cost in matching order when it is much greater than log p. This is a physical *near-product* test, not a claim that one-coordinate marginals or even all allowed ternary words are enough.
     
**Literal recurring partial frame.** On the complement of the path x−v−a−w−b−u−y, with an added universal z0 in the original sign, the indicated true core and u-v edge have all three words 10,01,11 in X (x,y,z0). This fixed template is EH by the [all-paths theorem](https://arxiv.org/abs/2610.24887v2), complementation and join. Real recurrence and tiny-cell counting yield those three wide words around ONE true edge of the frame. Counting supplies in fact a simultaneous SAME-core dense pocket, a result valid in EVERY p-wide original scope U. Take the inverse-power abundant actual eight-label antipath-plus-universal type above. Discard cores with X count below |U| p^-K by freezing all other positions and counting the universal role (K large). Some fixed core (a,b,w) has >=|U|^5 p^-O actual remaining completions. Their true P–Q edge count is >=|U|²p^-O, as each such edge extends to at most |U|³ labels. A maximum real matching then has m>=|U|p^-O edges, by covering them with the endpoints of a maximal matching. Take k=min(m,floor(|X|/2)) and choose k complete matched pairs and 2k real X labels. Each latter label sees at least one endpoint of EACH pair, giving >=2k² true positive cross pairs on 4k vertices. Thus a genuine p-wide induced density >1/4 is forced, in a globally sparse normalized owner. This is a fixed density, not a near-clique conclusion. It does bootstrap to densities arbitrarily close to 1/2 from below. If every genuine p-wide scope contains a p-wide induced substock of density at least d<1/2, apply that statement INSIDE the actual X of a freshly frozen array. Trim the resulting X' by a uniform actual subset and keep whole matched endpoint pairs, choosing sizes polynomially large with ratio t=|X'|/(|X'|+|endpoints|)=1/[2(1−d)]+o(1); either side can be reduced to attain that fixed ratio. Some trimmed X' retains density at least d, and each true X' row still sees at least half the endpoint labels. The actual union density is at least d t²+t(1−t)−o=1/[4(1−d)]−o. Starting at d=0 gives d_j=j/[2(j+1)] in the limit. For any requested fixed epsilon only finitely many steps and negligible errors are involved (allocate fixed slack), so all scopes remain p-wide on original labels. The recurrence cannot exceed 1/2 by this cover alone; no near-clique subset or rank contradiction follows.
     
Arbitrarily large matchings plus full ternary support can also coexist with prism absence without the original rank floors: take P,Q stable with exactly k matched edges, and X stable having one actual label for every ternary assignment to those pairs; keep the exact core words above. A prism containing w would require its two nonneighbors a,b and a label of X missing both ends of a matched pair, impossible. Without w, any triangle with a or b and another triangle gives that anchor at least two cross neighbors (if a,b both in the same triangle, an X vertex of another triangle sees both). Two guest-only triangles contain their matched P-Q endpoints plus one X each; the two matched pairs are either equal (not disjoint) or disjoint, in which case there are no edges between endpoints and the two X labels cannot supply all four needed matching incidences. Thus the absence is literal. In this example X has no required C4, so it does not contradict the KL test or hard normalization.
     
## 4. Fixed-tolerance amplification past 1/2 without an unknown tree

The following actual motif improves the previous 1/2 limit to arbitrarily high FIXED density. It is not a polynomial sparsification. In the complementary sign define F_0 to be one terminal and define F_h by taking a genuine P5 and substituting F_{h−1} at BOTH endpoint roles, with the three middle roles single actual labels. Terminals are the 2^h specified leaves of this substitution tree. In the complementary graph every terminal pair is nonadjacent, and any pair has a true induced length-four path whose internal three labels are those of its first separating substitution node. Indeed at this node choose the two terminals as the endpoint representatives; their exact cross bits to the three named labels are the P5 template. Therefore in the original sign the terminals form a clique and any pair of terminals plays u,v of the edge-and-isolate prism lock, with actual a,w,b the three nonterminal labels of that node in order. Other pairs may use overlapping nonterminal pins; no disjointness of these locks is required.

For every fixed h the graph complement(F_h) plus a universal label is EH by P5, complementation, and genuine substitution; by virality it is inverse-p abundant in every actual p-wide U of the normalized sparse owner. Freeze the actual set of ALL nonterminals as one common core, with X the original U labels seeing all of them. One actual choice of this core has both p-wide X and polynomial-density terminal tupling: count and discard records with an X of size below an adequately small p^-K |U| by freezing all but the universal role; average over actual core tuples; a fixed terminal tuple takes at most |U| universal labels. Exclude the actual frozen labels and choose disjoint whole terminal tuples greedily: a previously chosen actual label belongs to at most O_h(|U|^(r-1)) ordered tuples, r=2^h, so polynomial count gives a p-wide union E of disjoint true donor cliques. A prospective x might belong to E because its type relative to the nonterminal supercore could allow it; in this particular template it cannot be one of the recorded terminal labels: each terminal misses at least its immediately neighboring internal P5 label in the original sign. Even without that observation, one can reserve disjoint polywidth stocks by keeping a polynomially small fraction of the disjoint tuples before trimming X, whenever needed. For every x in X and each whole donor tuple, x misses at most one of the r terminals: each pair of misses on it would close the same original-label prism lock. Thus any substock of X and any union of whole tuples have actual cross density at least q=1−1/r.

If a fixed density d<q is already guaranteed inside a real p-wide substock of EVERY real p-wide set, apply it inside X, then trim its result uniformly and keep intact tuples in E, so that the X proportion is q/(2q−d)+o(1). Size constraints are met by taking the smaller feasible real scale; both pieces stay p-wide. The induced density of a successful true draw is at least d t²+2q t(1−t)−o(1)=q²/(2q−d)−o(1). The successive ideal values starting at zero are q j/(j+1). For any fixed epsilon>0, take fixed h large enough that q>1−epsilon/3 and then a fixed sufficient number of steps with slack. Every original p-wide region of the normalized prism-free sequence therefore contains a real p-wide (1−epsilon)-dense induced subgraph. Actually trimming high complementary rows gives a real p-wide subgraph with relative complementary max degree O(sqrt(epsilon)). This is still NOT the fixed-power relative complementary sparsity required by the actual local theta contradiction. The width exponent can depend on epsilon and the count/template size can grow rapidly; no argument treats epsilon=p^-gamma as fixed. For comparison, a pattern with a missing whole endpoint module extends by a simple leaf of the top complementary P5 and remains C6-free by primeness and substitution, so iteratively assuming x sees the next internal pins is not valid.

The shared question across the spectral and ternary tests is whether induced H-exclusion forces an actual same-scope upper bound on the relevant centered mixing/overlap cost, or an exceptional structure paying global rank. None of the exact balancing, near-product gate, or private-module packet supply proves that further implication.
