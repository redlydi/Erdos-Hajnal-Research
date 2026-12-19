# General Erdős–Hajnal: simultaneous private leaves in the sparse orientation

**PROVEN.** A genuine common-root extension for private leaves, plus a two-orientation reduction. This is not a full EH proof. The leaf/co-leaf consequence below is already implied by the stronger finite-family result of [Nguyen–Scott–Seymour, Induced subgraph density IV](https://arxiv.org/abs/2307.06455), also stated as [Theorem 1.7 and Corollary 1.8 here](https://arxiv.org/html/2606.06258v1#S1.Thmtheorem1.7). The point of this note is the finite common-stable-set extension and the conditional density accounting, not a new EH case.

Let G have n vertices, A=α(G), (1+Δ(G))/n≤y<1 and r=√y. Suppose α(G[U])≥(|U|/n)^s A for all nonempty U, with 0<s≤1. Fix integers k,j≥1, and assume rA≥j and kA/(rn)≤1/8. Let E be any event of distinct ordered k-tuples, of mass λ, under independent uniform draws from banks of width ≥wn. There is no independence assumption on the tuples *conditioned on E*. Put
$$
C_k=4+8k(k-1),\qquad D=r^{-(j-1)}(C_kr)^{1/s}.
$$
If kD/w≤λ/4, some tuple of E has j distinct private neighbours per root, all on one stable set and outside the tuple. A private neighbour sees its own root and no other root. In fact the joint success over the initial tuple draws and the stable-set draw below has probability ≥λ/2.

**Proof.** Let a=min_{|U|≥(1−r)n}α(G[U])≥(1−r)^s A≥(1−r)A. Pack disjoint stable a-sets until at least rn vertices have been covered, and uniformly sample one packed set S. For every vertex v, Pr(v∈S)≤a/(rn) and E|N(v)∩S|≤ra. For each fixed distinct tuple, except with probability ≤1/4, all roots are outside S and all traces there have size ≤8krA (union bound and Markov).

For fixed S and all tuple coordinates but i with small traces, let T be the union of those other traces; |T|≤8k(k−1)rA. Uniformly choose C⊆S\T of size min(|S\T|,⌈2rA⌉)≤3rA. Any specified set of at most j−1 extra neighbours lies in C with probability ≥r^(j−1): unless all of S\T is chosen, successive conditional inclusion ratios are at least (⌈2rA⌉−j+2)/A≥r. Put U_C={v∉S: N(v)∩S⊆T∪C}. Adjoining S\(T∪C) to a stable subset of U_C shows α(U_C)≤A−a+|T|+|C|≤C_krA. Consequently |U_C|≤n(C_kr)^(1/s), also if U_C is empty. Averaging over C bounds the number of v∉S with at most j−1 neighbours in S\T by nD. Hence the probability for an original independent bank draw of any such failed coordinate, restricted to the small-other-traces regime, is ≤kD/w. The good joint probability is at least 3λ/4−kD/w≥λ/2. Private sets of different roots are disjoint, and the leaves are all in S.

**Density consequence.** For one prescribed pendant extension, an independent extra uniform vertex realizes the extension together with E with probability at least λr/(2a). Indeed, for each successful tuple with a private S-leaf, charge an eligible private vertex; each eligible vertex belongs to S with probability at most a/(rn). Sum over the initial tuples and divide by n. If A≤y^(−K) for a fixed K, the density loss ≥y^(K+1/2)/2 is polynomial in y, allowing finitely many successive pendant attachments (or isolated vertices, with probability ≥1−ky) when the starting core is polynomially abundant. With arbitrary A the existence lemma suffices for arbitrary bounded simultaneous *private independent leaves* on existing roots, but does not guarantee polynomial abundance of the resulting pattern.

Above, in the tilted-sequence regime and for a fixed viral Q, j may even tend to infinity as floor(min(1/r,1/(4s))). Greedy A≥1/y gives rA≥j, and C_kr≤sqrt(r) eventually gives D≤r^(1/(4s)), smaller than any fixed power of y. If the labelled core event has density λ≥y^B, averaging the joint bound finds a single stable S that works for at least λn^k/2 labelled core embeddings, with j mutually independent private leaves per root within each of those embeddings. This does not claim that extensions of different embeddings are disjoint.

## Alternative proof of the known two-orientation reduction

**PROVEN implication.** Let H have a leaf x and a vertex z of degree |H|−2. If H−x and H−z each have EH, then H has EH. Consequently a minimum-order failure of EH cannot have both a leaf and a co-leaf. This is a relative reduction; no assertion here that either deletion has EH for an arbitrary H. A one-orientation hypothesis alone does not suffice.

Suppose H fails and use the tilted sequence in Astra [§2](https://github.com/redlydi/Erdos-Hajnal-Research/blob/5ef1c8c5750c218da876626a619170a26f27f5fa/notes/simultaneous-paths.md#2-application-to-arbitrary-forbidden-h). Write G_j for the extracted sparse orientation, n_j for its order, y_j=min(Y(G_j),Y(complement G_j))=Y(G_j), with Y=(1+Δ)/order. Then y_j→0, 1/y_j=n_j^o(1), A_j=n_j^o(1), and the hereditary rank condition holds with exponent s_j=c_j+η_j→0, where c_j/η_j→0. By discarding a subsequence one orientation is used consistently: the absent target F is either H or its complement. In either case remove its leaf to make a proper core Q with EH, using H−x or the complement of H−z.

The minimum-potential inequality also gives, on every U within the extracted graph,
$$
\min(Y(U),Y(\overline U))\ge y_j(|U|/n_j)^{c_j/\eta_j},
$$
since the αω product is monotone. By Bucić–Fox–Pham [Theorem 4](https://arxiv.org/html/2403.08303v2#S1.Thmtheorem4), Q is viral. In particular with ε=y_j², if there were less than a fixed power of y_j times n_j^|Q| induced copies, there would exist a subgraph W of width at least a fixed power of y_j with one-sign edge density at most y_j². That orientation of W, after removing at most half its vertices by a high-degree cutoff, has normalized maximum closed degree O(y_j²), using |W|=n_j^{1-o(1)}. This contradicts the preceding lower bound y_j^(1+o(1)). Thus the true labelled Q-tuple event under independent uniform draws has probability ≥y_j^d for some fixed d and all large j. For Q of one vertex this abundance is direct.

Use the finite extension lemma with w=1 and one leaf per specified root (one can ignore extra leaves). Its conditions hold: A_j≥1/y_j by greedy selection, A_j/(√y_j n_j)=n_j^(−1+o(1)), and (C_k√y_j)^(1/s_j)≤ y_j^(1/(3s_j)) is smaller than every prescribed fixed power eventually. This realizes F, contradiction. More generally the same proof works when in each orientation the corresponding forbidden graph is obtained by attaching an independent private leaf set to an EH core that persists as a proper induced subgraph in that orientation.

**OPEN.** A new vertex with two or more prescribed positive contacts to the core may need the intersection of several neighbourhoods rather than a private trace. The argument above gives no lower bound for such intersections. It therefore neither excludes a general minimum forbidden graph nor solves Astra's full matching-role synchronization problem. No Lean check is claimed for this proof.


## A second route: near-linear private neighbourhoods

Independently, let G satisfy product inheritance P(U)/P(G)≥(|U|/n)^s, 0<s≤1/2, and set y=(Δ+1)/n and A=α(G). Fix r0≥1 with w=r0 y≤1/16. For any at most r0 predetermined roots, let W be the union of their closed neighbourhoods. Put D=s w³ n/(512A). Then at most n(8sw)^(1/s) vertices have ≤D neighbours outside W.

Indeed, with E the set of such vertices, E\W has induced maximum degree ≤D, so |E\W|≤(D+1)A. Singleton inheritance gives A≤n^s≤√n, while greedy A≥1/y, hence A/n≤y≤w. As |W|≤wn it follows that B=V\(E∪W) has relative size b≥1−3w. The disjoint shores E,B have cross density at most 2D/n. Apply the robust two-shore sparse transfer from [general-eh.md](general-eh.md) with trimming fraction a=w/8 and stable-rank error bound λ=sw/4 (the density is at most a²λ/A). Product inheritance gives
$$
(|E|/n)^s\le [(1-\lambda)(1-2a)^s]^{-1}-b^s\le 8sw .
$$
For the last inequality, the logarithm of the reciprocal factor is at most sw, its excess over one is at most 2sw, and 1−b^s≤−s log b≤4sw. The empty E case is immediate.

In the tilted sequence n→∞, y^(−1),A,s^(−1)=n^o(1) (the explicit choice s=c+η gives s^(−1)=O((log n)^(1/4))), so D=n^(1−o(1)) for fixed r0. For a polynomial-in-y tuple event under independent bank draws of polynomial-in-y widths, condition on all but one root and apply the exceptional bound with the other roots, then take a union bound. There is a tuple in the event whose every root has >D private neighbours. For a single specified root one may replace its single pendant vertex by any fixed graph F with EH: the private neighbourhood contains F, since its size is n^(1−o(1)) while total P(G)=n^o(1). For several roots simultaneously these large private regions need not be anticomplete to one another; the one-stable-set argument in §1 does give independence across private leaves without that extra requirement.


## Private edges rather than private vertices

Let μ(U) be the maximum size of an induced matching in G[U]. The private-leaf proof can use this rank instead of α. In a hypothetical failure sequence, put
$$
F(U)=P(U)(1+\mu(U))(1+\mu_{\overline G}(U)).
$$
Both extra factors are monotone and are at most 1+P(U), because one can take a stable transversal of an induced matching in either orientation. Thus F(V)=n^o(1). In the two-sign tilt of Astra §2 replace P by F, using p=log_n F(V), c=√p, η=√c. Because F≥P≥1/min(Y,Y complement), the ambient order lower bound and inverse sparsity control still hold. Rödl still makes y tend to zero: on restriction to the large sparse/dense set the factor F cannot increase, so the drop in the sparsity term dominates the vertex-width loss. Restricting to any subset of the minimizing graph and bounding min Y there by yz/|U| yields F(U)/F(Z)≥(|U|/z)^(c+η). By monotonicity of the other factors this lower bound holds for each of the two induced-matching rank factors individually. The choice of orientation is made after minimization. The two-sign lower bound for proper-core virality also continues to hold.

In the resulting sparse orientation let M=μ(G). A maximal induced matching leaves a stable set outside the closed neighbourhood of its endpoints; therefore M≥(n−α(G))/(2yn)≥1/(4y) eventually. Let a be the minimum μ(U) over |U|≥(1−r)n for r=√y, so M−a≤r(M+1). Pack families of a induced matched edges on disjoint vertex supports until at least rn vertices are covered, then choose one family S uniformly. Each vertex is sampled with probability at most 2a/(rn). Interpret the trace of v on S as the carrier *indices* on which v has at least one neighbour. Its expected size is at most 2ra. For a fixed tuple of k actual distinct core vertices, except probability ≤1/4 they all avoid the carrier vertices and each trace has size at most 16kr(M+1), by the same union bound once 2kA/(rn)≤1/8 (A=α(G)).

Now keep all other roots fixed with small traces whose union is T. Sample a uniform subcollection C from S\T of size min(|S\T|,ceil(2r(M+1))). Any ≤j−1 extra carriers are all captured with probability at least r^(j−1) provided r(M+1)≥j. For U_C outside all carrier vertices with traces contained in T∪C, an induced matching on U_C can be appended to the carriers outside T∪C (all cross contacts absent). Hence
$$
1+\mu(U_C)\le 1+M-a+|T|+|C|\le (5+16k(k-1))r(M+1).
$$
The rank inheritance bounds its vertex width by the 1/s power of the latter relative factor, s=c+η. Average over C and sum over all k coordinate choices as in the leaf proof. Since r(M+1)≥Ω(1/√y), s→0 and inverse sparsity is subpolynomial, every polynomial-in-y event of true core tuples in polynomial-width banks admits a member with j private *actual edges* per root, jointly forming one induced matching and avoiding every other root. This works for each fixed j, and for j slowly growing, e.g. floor(min(r(M+1)/2,1/(4s))) eventually.

Each private edge sees its assigned root at exactly one endpoint or at both. Thus with 2j such edges at each root one can select j of a common type for that root; the overall result is a simultaneous collection of private length-two arms or private triangles, with the type possibly changing by root. This is a genuine multiple-endpoint construction. It does **not** make an edge attach to two different prescribed roots, or allow the caller to choose which of the two nonempty types is realized.
