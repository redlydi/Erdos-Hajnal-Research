# Dot-2, first pass: induced C₆

**Status:** the single-forbidden-graph case is not proved here. The sparse orientation below already follows from the literature. The density profile in §3 is an exact benchmark for a specific family, not a bound for all C₆-free graphs.

## 1. The sparse orientation in a critical graph

Write κ(G)=α(G)ω(G). A graph is c-critical here if κ(G)<n^c and all nonempty proper induced subgraphs meet the corresponding inequality. This is equivalent to considering a vertex-minimal failure of the product bound, which suffices for the original max bound with exponent c/2.

Use Nguyen–Scott–Seymour, [Induced subgraph density III, Lemma 7.2](https://web.math.princeton.edu/~pds/papers/density3/paper.pdf#page=15), with H=C₆ and s=t=2. The two palms and the two induced length-three paths in the handset alternative form an induced C₆. Thus only sparsification is possible: from Z with |Z|≥y^ρ n and Δ(G[Z])≤y|Z|, at a sufficiently small y and c, one obtains Z′ with |Z′|≥y^36|Z| and Δ(G[Z′])≤y²|Z′|. The proof of Lemma 7.2 chooses its small upper bound on y in terms of s,t only, before choosing d and δ; we may therefore fix the initial scale before choosing ρ. We use the revised author manuscript, not arXiv v4. In the revised proof η=2^(-1500), ξ=73, and c≤1/[256(73+ρ)] are safe choices for this specialization.

Fix ρ≥36. Start with any y₀ below that threshold and a qualifying Z₀. If y_(i+1)=y_i², then |Z_(i+1)|≥y_i^(36+ρ)n≥y_(i+1)^ρ n. For sufficiently large n, stop at the first y_i≤1/(2n^c). Then y_i>1/(4n^(2c)). When c≤1/[4(ρ+1)], we have y_i|Z_i|≥y_i^(ρ+1)n≥1 for sufficiently large n. Greedy independence gives α(G)≥ |Z_i|/(y_i|Z_i|+1)≥ 1/(2y_i)≥ n^c, a contradiction. Any bounded exceptional n can be excluded by choosing c smaller. In particular any fixed initial relative mass ζ>0 is enough after choosing ρ with y₀^ρ≤ζ.

Rödl followed by degree trimming supplies a linear initial set at the fixed small scale **in one of the two colours**. The above contradiction is immediate when it is sparse in G. The other orientation gives a sparse seed in the *prism-free complement*, not a C₆-free graph. This is the remaining obligation for this route. The bound αω is invariant under complementation, not the forbidden pattern.

## 2. What deletion can and cannot do

Let P be the triangular prism, the complement of C₆. Let G be induced-C₆-free, q_P(G) its number of unlabelled induced prisms, and 0<η≤5. If q_P(G)≤n^(6−η), choose vertices independently with p=(1/2)n^(−1+η/5), then delete a vertex from every surviving prism. The expected number left is at least pn−p⁶q_P(G)≥(1/2−1/64)n^(η/5). Consequently the resulting {C₆,P}-free graph has a homogeneous set of polynomial size by [Chudnovsky–Scott–Seymour–Spirkl, Theorem 1.9](https://doi.org/10.1112/plms.12504). In particular, in any asymptotic counterexample with homogeneous number n^o(1), every induced piece of polynomial order m has m^(6−o(1)) induced prisms (comparing fixed η and fixed polynomial scale). This is a necessary structure, not a contradiction.

Linear-sized prism-free extraction is false. Both C₆ and P are prime for graph substitution: in C₆ a proper nontrivial module must have size ≤2, since some outside vertex sees it and has degree two; no pair has identical neighborhoods outside the pair. Complementation preserves modules. Thus in lexicographic powers P^{∘k}, C₆ is absent, while each prism is either contained in one top cell or uses one vertex from each of the six cells. So the maximum size of a prism-free induced set is exactly 5^k, by induction. This is sublinear in 6^k but polynomial, and is not an EH counterexample.

## 3. Exact two-colour density profile for a lexicographic benchmark

Let F be a fixed graph on d vertices with α(F)=ω(F)=a, 1<a<d. Put G_k=F^{∘k}, n=d^k, and β=log_a(d/a). For 0<ε<1, the largest order M of an induced subgraph of edge density ≤ε or ≥1−ε (density normalized by binomial(m,2); singletons allowed) satisfies

    M = Θ_F(max(a^k, n ε^β)).

The same order holds when the restriction on the selected colour is maximum degree at most ε times the subset order, instead of edge density. The statement is uniform in k and ε.

**Upper bound.** Write q=1/β, r=2+q, L=r(r−1), and C=min(1,2/(Ld^q)). For every probability vector z on V(F),

    sum_i z_i^r + L sum_{ij in E(F), unordered} z_i z_j ≥ a^(1−r) = d^(−q).

To prove the inequality, take adjacent vertices with positive weights u,v. Merge the two weights at one endpoint, selecting it with respective probabilities u/(u+v), v/(u+v). Each weight has unchanged expectation. The edge sum drops in expectation by uv, since all other changed terms are linear in the two old weights. The power sum increases by at most Luv, by integrating the mixed derivative r(r−1)(s+t)^(r−2) over [0,u]×[0,v] and using u+v≤1. At least one choice does not increase the sum of the two terms in the displayed inequality. Repeat until the support is independent. Convexity at the final support size at most a proves the bound.

For W⊆V(G_k), put m=|W| and Q(W)=m+2e(G_k[W]). Inductively Q(W)≥C m^(2+q)/n^q. At k=0 this holds because C≤1. For a nonempty W at the next level, let z_i=m_i/m be the fractions in top cells. The internal Q terms are bounded inductively below by C d^q m^(2+q)/n^q times the sum of z_i^r. The cross contribution is 2m² times the edge sum, whose coefficient is at least C d^q L m^(2+q)/n^q since m≤n. Combine with the probability inequality. Apply the same proof to the complement, since lexicographic powers commute with complementation. If one colour has density at most ε, then C (m/n)^q≤ε+1/m. For ε≥a^(−k) and m≥1/ε this gives m≤(2ε/C)^β n. For m<1/ε use 1/ε≤n ε^β at these scales. Smaller ε follow by monotonicity at ε=a^(−k). A maximum-degree restriction implies Q(W)≤m+εm², so the same upper argument applies.

**Lower bound.** Restrict the first s=min(k,ceil(log_a(1/ε))) symbols of a word in the lexicographic power to an independent a-set. This retains a^s pairwise anticomplete cells of size d^(k−s). If s<k, the maximum degree relative to the retained order is ≤a^(−s)≤ε; the edge density is also ≤a^(−s). If s=k, the retained vertices are independent. The retained order is at least (a/d) max(a^k,n ε^β).

For F=Paley(17), differences in {1,2,4,8,9,13,15,16} are edges. Multiplication by 3 complements it, the vertices 0,1,2 form a triangle, and the graph on the neighbors of 0 is an eight-cycle with antipodal chords and is triangle-free. Therefore α=ω=3. A direct C₆ certificate: all ordered nonedges are equivalent to (0,3) under translation and multiplication by a square. The exclusive sides are X={8,9,13,15}, Y={5,7,11,12}. The X-row neighborhoods in Y are {7,12}, {5,7,11}, {5,11,12}, {7,11}, respectively. For the only three nonadjacent pairs in X, namely (8,13), (8,15), (9,15), the two exclusive Y differences are ({7},{5,11}), ({12},{11}), ({5},∅) respectively. Each pair of differences is complete to the other, forbidding closure of an induced C₆. Since C₆ is prime, the powers remain induced-C₆-free. Independently enumerating all 12,376 six-subsets confirmed zero induced C₆; all 2,380 four-subsets gave zero K₄.

Thus a universal polynomial Rödl guarantee ≥c₀ ε^D n in this class cannot have D<log_3(17/3) (take ε→0 and k large enough that a^k≤nε^β). This obstructs excessively cheap sparsification, not a polynomial guarantee with larger D. The Paley power example for the ordinary homogeneous-size obstruction was already recorded in the [Erdős #61 working report](https://www.erdosproblemaday.com/report/61); novelty of the density-profile argument is not asserted.

## 4. Next target

An induced square in a prism-free graph yields an exact local anticomplete pair: assign its opposite edges to two groups and collect their private triangle extensions (adjacent to both endpoints of the assigned edge, neither of the opposite). An edge between the extension groups would complete the forbidden prism. The open task is to extract quantitatively useful pairs, or a family of them, without already assuming the required edge distribution. Neither observation closes the dense orientation on its own.

### A quantitative matching certificate in the prism-free orientation

Let M be a matching of m edges in a prism-free graph. Call two members compatible if their four endpoints induce C₄. Suppose at most ε binomial(m,2) pairs are incompatible, with 0≤ε≤1/4. Then there exists a set S of at least m/2 vertices with Δ(G[S])≤8ε|S|.

Pick an anchor meeting at most ε(m−1) incompatible partners. Retain the anchor and all compatible partners and orient each edge left-to-right using the bipartition of its square with the anchor. Any compatible pair among these partners must have the aligned orientation: otherwise on the three rungs there are two triangles (each using an anchor endpoint and two same-side partner endpoints) joined exactly by the three rungs, an induced prism. Accordingly an edge among the retained left endpoints can come only from an incompatible pair. The degree sum on at least (1−ε)m such endpoints is at most εm(m−1). For ε>0 remove vertices of degree greater than 4εm; fewer than m/4 are removed, leaving at least m/2. For ε=0 this set is already independent. The unproved prerequisite is a matching of the right mass with almost all pairs compatible; the certificate does not guarantee its existence.

### Separate square-count obstruction

Let D be the prism minus one rung. In a prism-free graph on n vertices let Q be the number of unlabelled induced squares. Each D has exactly one induced square: any four-cycle in a prism must traverse two rungs, and only two rungs remain in D. Its opposite edges are the two triangle edges of that square. Thus the number of unlabelled induced D copies is the sum of the products of the two private triangle-extension sizes over Q squares and their two choices of opposite edge pair. This local identity cannot alone force nonzero products from abundance of C₄, C₆ and triangles: for fixed d≥3, lexicographic powers of the d-cube have all three patterns at positive densities as k tends to infinity, and contain neither prism nor D. Indeed their complements C₆ and the domino (C₆ with an added edge joining two opposite vertices) are connected twin-free bipartite graphs, hence prime. Any proper module with an outside neighbor in a connected bipartite graph lies on one side and consists of twins. The cube is triangle-free, has induced squares and an induced six-cycle, and the lexicographic powers produce triangles using an edge in one cell and a vertex in a neighboring cell. Their maximum degree relative to order is less than d/(2^d−1), while their homogeneous number is polynomial in their order. This example rules out that motif-count shortcut, not the conjecture.

## Independent checks

The single-colour sparsification application, deletion estimate, lexicographic density proof and finite Paley certificate were checked by the coordinator and the audit agent. The model was GPT‑6.2 Astra Ultra in all six slots; no Lean verification is claimed for this pass.
