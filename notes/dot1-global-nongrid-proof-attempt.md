# General Erdős–Hajnal: three independent global attempts

**FULL PROOF STATUS: OPEN.** This round deliberately does not try to close general EH by repeatedly refining the same sparse grid. The strongest global new step is a variational theorem for extremizers of actual homogeneous graphon moments. Separately, genuine packet entropy and modular pruning give exact finite rank criteria without grids; examples delimit the information each retains. None gives an exponent for arbitrary induced-H-free graphs.

## 0. Synchronized proof map

Starting snapshots: [Dot-1 90edf8d](https://github.com/redlydi/Erdos-Hajnal-Research/commit/90edf8dd5de86d8c9a37c4966fa16b8f2d71015e), [Dot-2 7a669f5](https://github.com/redlydi/Erdos-Hajnal-Research/commit/7a669f562f2675c0903e732a44a191fe96a9d75a), [Dot-3 acb6b23](https://github.com/redlydi/Erdos-Hajnal-Research/commit/acb6b234fce78ce67c596ffad445caaa5c274967), [Astra 5ef1c8c](https://github.com/redlydi/Erdos-Hajnal-Research/commit/5ef1c8c5750c218da876626a619170a26f27f5fa). Reviewed the active-debit and simultaneous-audit notes; multicell rank and popular traces; Dot-2 rounds 11–12; Dot-3 rounds 14–16 and the Rado forest addendum. Late [Dot-3 round 17](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6cfae76abf8c82f1471ef2b08a14e0cb4e3bc10f/notes/dot3-trace-covariance-and-rank-round17.md) was read against these new attempts: its one-/two-sensor sufficient conditions avoid balanced shattering but still need genuine conditional covariance control in the same scope.

| Route | Real inputs | Exact first gap |
|---|---|---|
| Physical grids/forests | Paid guard decrement; true matching/subdivision routing; robust rectangles after physical trims; subtree root tests | Not arbitrary mixed edges. Out-of-cell arms and one-sign Hall do not produce enough paying nested children. |
| Exact traces and mixed completion | Rooted legal-law refresh; conditional odd rectangle and parity bounds; capacity, shared-anchor special regimes, proper-copy density test | H-freeness does not force the needed joint signed law or popular mixed profiles at the required width. The original universal-code parameter is asymptotically empty under full inheritance, by the singleton test plus the known loglog bound. |
| Independent global analytic | Compact extremal moment, variation, trace and clone conditions (below) | Need a k-log-k lower bound uniform at those actual extremizers; a spectral necessary condition is not that lower bound. |
| Independent global rank/structure | Actual packet-rectangle inequality, modular pruning, bounded-rank graph editing (below) | Need H-freeness to force measurable low-information packet rectangles, cheap modular pruning, or a bounded-rank conversion. No such input is established for arbitrary H. |

Established global auxiliaries are used only in their scope: [Bucić–Nguyen–Scott–Seymour](https://arxiv.org/abs/2301.10147) give the general loglog-scale homogeneous lower bound; [Bucić–Fox–Pham](https://arxiv.org/abs/2403.08303) give virality for patterns with EH, usable for proper patterns in a minimum-order failure, not for H itself. Prime-target reduction is by [Alon–Pach–Solymosi substitution](https://math.nyu.edu/~pach/publications/alon.pdf). Prior countermodels to raw capacity, pure-pair composition, and all-proper Walsh sufficiency were not full counterexamples to EH.

## 1. Independent graphon route: an extremal moment has more structure than its cut limit

Use symmetric measurable W:[0,1]^2→[0,1], with no assertion about pointwise diagonal values. For k≥2 write F_k(x₁,…,x_k)=∏_{i<j}W(x_i,x_j)+∏_{i<j}(1−W(x_i,x_j)), and q_k=∫F_k. This is the probability of one of the two homogeneous colors in an actual W-sample. Set r_k(x)=∫F_k with one point fixed, K_k(x,y)=∫F_k with two points fixed. For k≥3 write c_{k−1}(x), i_{k−1}(x) for the corresponding separate rooted clique and independent probabilities on k−1 labels.

### 1.1 Exact non-grid target, with quantitative scale

For fixed nontrivial prime H, EH is equivalent, up to constants, to

    inf_{W : t_ind(H,W)=0} q_k(W) ≥ exp(−C_H k log k).     (M)

Forward: draw m≥(2k)^{1/c_H} actual W-labels and edge outcomes. The sampled graph is H-free almost surely, so it contains at least binom(2k,k) homogeneous k-subsets; exchangeability gives the desired bound. Conversely use the equal-mass independent blowup step graphon of a true finite H-free G. This is H-free because intersecting a repeated cell creates a module and prime H cannot occur in a single empty cell. If G has maximum homogeneous size ≤r, its homogeneous 2r samples use at most r physical labels, so q_{2r}≤binom(n,r)(r/n)^{2r}≤(e r/n)^r. Compare (M), with r being the actual maximum. This gives an explicit positive exponent, e.g. any c<1/(1+2C_H) for sufficiently large n (adjust constants for small n). For a nonprime target, use substitution closure first; a plain independent blowup can otherwise create forbidden twins. The general known loglog lower bound via the same forward sampling gives only exp(−O_H(k(log k)^2/log log k)).

### 1.2 Variational theorem: constant root, PSD, clone inequalities and a trace bound

**Theorem.** A minimizer of q_k over induced-H-free graphons has r_k=q_k almost everywhere and integral kernel K_k positive semidefinite. For k≥3 and nontrivial PRIME H, at such a minimizer additionally, almost everywhere,

    c_{k−1}(x) ≥ q_k and i_{k−1}(x) ≥ q_k;
    tr K_k ≤ ∫ min(c_{k−1},i_{k−1}) ≤ q_{k−1}/2.          (1)

These are properties of the actual extremal law, not just of one chosen approximation. Attainment follows from [graphon cut compactness and counting continuity](https://lovasz.web.elte.hu/bookxx/hombook-almost.final.pdf), since the excluded induced density is continuous in cut distance. The class is nonempty for the target in question. Ordinary finite Ramsey sampling ensures q_k>0.

**Reweighting proof.** For any bounded real f of mean zero replace the underlying probability measure by density 1+s f. For sufficiently small s of either sign this is a genuine probability measure and no induced H can appear, by absolute continuity. Expand the actual k-fold expectation: coefficients of s and s² are k∫f r_k and binom(k,2)⟨f,K_k f⟩. Optimality gives zero and nonnegative respectively, so r_k=q_k. Constants are eigenfunctions of K_k with eigenvalue q_k. Orthogonality to constants gives full PSD (bounded functions are dense in L²). At an ε-near minimizer, for mean-zero |f|≤1 and ε≤q=q_k>0, the coefficient of order j has absolute value ≤q binom(k,j), because the underlying homogeneous indicator likelihood is nonnegative. Put τ=k|s|≤1. Comparing the sign of s against the minimum and using the second-and-higher tail ≤e q τ² gives |∫f r_k|≤(1+e)√(εq). Averaging the two signs cancels odd terms; tail beyond order two ≤e q τ⁴. Use τ=(ε/q)^(1/4) and binom(k,2)≥k²/4 to obtain ⟨f,K_k f⟩≥−4(1+e)√(εq). These are bounded-test statements, not an asserted uniform L² eigenvalue estimate for approximate minimizers.

**Literal clone proof.** Approximate the minimizer in cut distance by actual sampled finite H-free graphs, represented by 0/1 independent-blowup graphons. Prime H ensures legality of the approximation. Rooted counts converge in L¹ after cut relabeling: test their difference against any |g(x)|≤1 and telescope the finitely many graphon factors, leaving one cut-norm test with bounded endpoint factors at each step. This applies also to joint integration of K_k against a fixed f on one endpoint, followed by any g on the other. In each finite step approximation, choose a literal type x and insert an actual atomless clone module of mass δ, with precisely its deterministic outside adjacencies. The original vertex type can be considered together with the clone block; on that shared original type the old–new bit is 0, and inside the new module choose either a clique or an independent set. This larger same-type module is a disjoint union of an empty part and a homogeneous part, hence prime H-free. Across distinct original types the quotient is the actual sampled H-free graph. Thus the enlarged graphon is genuinely H-free. Do NOT clone a fractional graphon row directly and square the probability: its outside outcomes would be independent and need not form a literal module.

Let B(x)=min(c_{k−1}(x),i_{k−1}(x)), choosing the new module's internal bit to minimize the two-clone contribution. One clone contributes r_k(x); two contribute B(x), because a repeated deterministic outside adjacency is the same bit, not a second random trial. Also reweight the OLD bulk by 1+δ f, with bounded mean-zero f. At a stationary limiting W, the coefficient of δ² divided by binom(k,2) is

    ⟨f,K_k f⟩ + 2∫ f(y)(K_k(x,y)−q_k)dy + B(x)−q_k.     (2)

To justify the limiting inequality, if (2) were negative by a fixed amount on a positive-measure set for some f, then L¹ convergence of all the involved rooted counts would provide actual finite types on which it is negative and all first-order deviations are o(1). Expansion remainders for a fixed bounded f are O_k,f(δ³), uniformly over those finite approximations. Fix δ>0 sufficiently small, and only then pass to large approximants. This constructs a truly H-free graphon improving the minimum. Thus (2) is nonnegative a.e. for each f; taking a countable dense family of f, or rational linear combinations of a fixed finite set of bounded eigenfunctions, gives the simultaneous tests needed here. With f=0 get B(x)≥q_k.

**Trace without taking a measure-zero diagonal.** Scale f in (2) and use the quadratic discriminant:

    |∫ f(y)(K_k(x,y)−q_k)dy|²
        ≤ (B(x)−q_k)⟨f,K_k f⟩.

Let e_i be orthonormal mean-zero positive-eigenvalue modes with eigenvalues λ_i. Such e_i are bounded because K_k is bounded and λ_i≠0. Use f=Σ a_i e_i/√λ_i on finite collections; the above inequality for rational a_i and then real a_i implies Σ λ_i e_i(x)^2≤B(x)−q_k, a.e. Integrate and then increase the finite collection. Add the constant eigenfunction of eigenvalue q_k. This proves trace class and (1) without using any arbitrary diagonal of K_k. Independently, bounded symmetric perturbations of W on {ε≤W≤1−ε} preserve the support of allowed/forbidden outcomes, hence preserve t_ind(H)=0. Thus the ordinary clique and independent common-extension kernels F^+ and F^- in K=W F^+ +(1−W)F^- agree a.e. on genuinely fractional pairs at a minimum.

**What was tried, and where this route stops.** The trace bound is an UPPER bound on spectral mass in terms of the previous moments; it does not yield the needed LOWER recurrence q_k≥k^{-C_H} inf q_{k−1}. In particular just r constant + PSD does not do it: constant fractional W=1/2 satisfies both, with q_k=2^{1−binom(k,2)}, but contains every fixed H. Exact clone constraints do use primeness and exclusion in a different way, yet no argument ties them to (M) beyond this. For scale context: if every small ε has a real region of mass ≥ε^{C_H} which is ε-homogeneous, take ε=1/(2k²); a union bound after sampling k labels in that region gives q_k≥(1/2) ε^{C_H k}, proving (M). This would suffice **just at moment minimizers**, a narrower aim than demanding the region from every graphon. Existence of that polynomial region at minimizers is unproved; this is the first open variational lemma.

### 1.3 Two exact obstacles and an actual cross-density certificate

No positive-measure EXACT pure block should be required. Infinite lex C5 has none: martingale density in some prefix cylinder exceeds 4/5 for any positive-measure set, so all five next children meet the set and give both signs. Yet its log q_k is −log₂(5/2)·k log k+O(k). At depth ℓ=ceil(log₂ k), every projected homogeneous support extends to a binary branch choice, ≤5^{2^ℓ−1} possibilities per color with mass (2/5)^ℓ each; this gives the upper estimate. A fixed such support and all k sampled prefixes distinct give the matching lower up to exp(O(k)), using (2^ℓ)_k/(2^ℓ)^k≥k!/k^k. Taking R equal shores with W=1/2 across and lex C5 within each yields entropy 1−1/R and the same k log k coefficient (sum k_i log k_i≥k log k−k log R). It omits H=P6^{∘R}: in any R-coloring of that target, one color meets all top modules and gives P6 or one module omits a color and induction applies; no shore contains prime P6. Thus high graphon entropy and no exact pure locus coexist with exactly EH-scale moments.

Even **sparse cut topology and polynomially small samples can lose the exponent**. Use a triangle-free sparse quotient Q_M obtained from G(M,M^(−3/4)) after deleting o(M) vertices to hit triangles; large rectangles retain relative cut concentration by Chernoff, small sides are controlled with the maximum-degree bound. Fix 0<ζ<1, build identical top quotient and a common C5^(∘u) skeleton inside every top module, u≈ζM. Fill equal microcells with independent sets of size 5^(M−u) in one host or C5^(∘(M−u)) in the other. Both are bull-free by prime substitution. They have actual sparse scale x=Θ(M^(−3/4)), the same scaled cut limit 1, and order n≈M5^M. A k-sample can be coupled identically except when two labels lie in one microcell, at most binom(k,2)/(Θ(M5^u)) up to the without-replacement correction. It tends to zero for k≤n^{ζ/2−ε}. Yet the homogeneous exponents are 1−ζ+ζlog₅2 and log₅2, by the exact substitution rank rule. This is not a small-rank EH counterexample or a failure of moment counting; it shows that a proof must keep appropriate tiny-scale structure.

A positive cross-block route has an exact price. Partition H into proper nonempty arms F_i on ACTUAL blocks V_i; let d_i be their true internal copy densities. Suppose cross blocks are approximated in normalized product scope by constants p_ij∈[κ,1−κ], with centered integral L² operator norm σ_ij. Telescoping the required cross bits gives

    t_ind(H;V_1,...,V_r)
      ≥ (∏ d_i)[κ^E − Σ_{i<j}|F_i||F_j| σ_ij/√(d_i d_j)],

where E=Σ |F_i||F_j|. In a term fix all other labels; the two free variables' internal legal factors are one-vertex functions in [0,1]. Drop unneeded cross factors, use the actual operator norm on these functions, and average their square-root L² bounds by Cauchy. Other internal arms contribute their density factors exactly. Using a normalized cut norm instead gives ε_ij/(d_i d_j). Without approximation, 0<W<1 a.e. across every block plus all d_i>0 already embeds H: the legal product set has positive measure and all required cross factors strictly positive a.e. This falls short quantitatively: H-freeness alone supplies neither these calibrated errors nor such a genuine fractional partition. Under ordinary step graphon representation, all pairs can be deterministic.

## 2. Global entropy and rectangle pay, with no physical grid

Fix maximum stable S of size A in a true physical Z, W=ω(Z), z=|Z|. Let x=(Δ+1)/z≤1/2, L=log(1/x), D=xA. For a uniform physical vertex v, take closed trace T=N[v]∩S. Each entire fiber has α≤|T| by adjoining S\T, and E|T|≤D. Entropy decomposes EXACTLY as

    log z = H(T) + E log |fiber(T)|.

By subadditivity and concavity H(T)≤Σ_{s∈S}h(Pr(s∈T))≤A h(x), where h is binary entropy in natural logs. Ramsey bounds the fiber by binom(|T|+W,W); its log extends to the concave function Σ_{j=1}^W log(1+d/j) for d≥0. Consequently

    log z ≤ A h(x) + Σ_{j=1}^W log(1+D/j)
          ≤ D[L+2+log(1+W/D)].                            (3)

For the second use the decreasing integral over u∈(0,W] and A h(x)≤D(L+1). This is an actual global log(1/x) contact-charge improvement, not a support bound that inserts log A for each contact. For H-free Z one may replace the Ramsey sum by C_H (log(e^e+W+D))²/log log(e^e+W+D). Apply the general loglog homogeneous bound inside each REAL fiber and invert it; then use Jensen on the displayed function of W+d. Concavity follows by setting y=log(e^e+W+d), g=y²/log y: in y≥e, g''≤2/log y<g', so the second derivative in d is negative. Use the smaller of the two bounds. Still, (3) does not by itself prohibit a large W or force power-sized ranks. A real tagged-clique model can obey deficit-aware S-trace capacity for every nearly maximum stable S while losing full heredity on bulk clique fibers; it has large W, and is not an EH failure. Requiring BOTH polarities of exact singleton-inclusive capacity with exponent tending to infinity on a fixed-H-free sequence would itself already give subpower A and W, so should not be requested as a harmless counterexample hypothesis.

### Packet communication / exact rank price

From full inherited individual rank floors with exponent t<1, take fixed laws μ,ν on true stable and clique packets of exact flat inclusions a/z and b/z, where a=(1−t)A, b=(1−t)W. For completeness, at a weight threshold covering mass u of the uniform vertex law the weighted optimum is ≥ threshold·A u^t (dual W), and integration of the decreasing weight rearrangement uses ∫u^{−t}du=1/(1−t). Convex separation of the downward-closed convex hull of true packet indicators gives the exact marginals (or thin a dominating law). This holds for each sign independently.

Rooted law Π: take uniform actual v, then draw both packets independently conditional on containing v. The packets intersect in EXACTLY that v. Π is exactly μ⊗ν conditioned on intersection, event probability ab/z. Its packet marginals are size-biased and its mutual information is

    I_Π(S;T)=log z−E_Π log|S|−E_Π log|T|
      ∈[log(z/P), log(z/P)−2log(1−t)].

Indeed V conditional on either packet is literally uniform on its labels, V is determined by the pair, and conditional on V the two packets were independent. Jensen on the size-biased distribution gives E_Π log|S|≥log a (and analogous for T); ≤log A is immediate. Thus literal same-root laws are intrinsically highly correlated in a small-P host, not approximated by independent packet pairs.

For any actual packet rectangle R=U×V of positive Π mass, put q_R=Pr_{μ⊗ν}(intersection|R). Then

    q_R Π(R) ≤ P/z.                                       (4)

Let a_v=μ(U and packet contains v), b_v analogous. The unconditioned mass of intersecting pairs in R is e=Σ_v a_v b_v, each sqrt(a_v b_v)≤sqrt(ab)/z, and Σ_v sqrt(a_v b_v)≤sqrt(P μ(U)ν(V)) by Cauchy and genuine packet size caps. Hence e²≤(ab/z²)P μ(U)ν(V); substitute q_R=e/(μ(U)ν(V)), Π(R)=ze/(ab). In particular m actual rectangles, each of q_R≥q, covering ≥η of Π give the rank lower P≥qηz/m. For any transcript partition into true rectangles (one-side decisions conditioned on earlier answers, not pretend-independent rooted probabilities), average the logarithm in (4):

    H_Π(transcript)+E_Π log(1/q_transcript)≥log(z/P).

A stronger local interpretation: a dense rectangle cannot contain a diffuse root law unless P is large. Its root probabilities p_v^R satisfy Σ√p_v^R≤√(P/q_R) and max p_v^R≤1/(z Π(R)); beyond the K largest roots, the tail is ≤P/(q_R K). Either formulation identifies a global alternative not involving local grid payment. However an **H-free forcing theorem for low-entropy high-q actual transcripts** is missing. Finding low conditional losses without the Π mass and cost is not enough. This is about positive intersection rectangles under particular laws, NOT the classical task of separating disjoint cliques/stable sets (see [Bousquet et al.](https://arxiv.org/abs/1301.2474)).

### Direct fixed-pattern test requiring only first and second trace moments

One alternative to balanced trace words can use any single real stable reservoir S across a genuine family. Choose independent actual row labels in the f designated banks (or repeated single bank); the ordered copy event of proper F has true density d. For a prescribed sign word b and one supplier s∈S, let p_{i,s} be the marginal probability that row i gives the required bit. Let q_{i;st} be the marginal probability that this row gives both required bits to s,t (not a product assumption). The REAL supplier count Y_b satisfies

    μ_b = Σ_s ∏_i p_{i,s},
    Var(Y_b) = μ_b + Σ_{s≠t}∏_i q_{i;st} − μ_b².

Row independence only proves these identities; no column independence is needed. If r_b distinct suppliers for this word are needed and μ_b≥r_b, one-sided Chebyshev gives shortage probability ≤ Var/[Var+(μ_b−r_b+1)²]. If the sum over requested words is <d, one true F tuple extends to H using the shared stable reservoir. This supplies a new exact covariance target, not a guarantee of covariance decay. Agent and Dot-3's late results both converge on the first gap: neither entropy of T, large palette support, nor degree dispersion alone controls these joint actual codegrees.

## 3. Global structural alternatives without paying a local grid

### 3.1 Modular pruning, with an amortized ENTIRE-tree price

Take a rooted genuine substitution tree of a finite graph G: each node consists of disjoint actual modules for its children, with a quotient graph on child indices. Leaves are single vertices. For node u let π_{ui} be marginal inclusion rates of a random child support whose actual quotient induced graph is a cograph. Choose the node supports independently across nodes. Keep leaves whose path is selected at every step. Every outcome is a physical induced cograph, since cographs are closed under substitution (a cograph is recursively a disjoint union or complete join); its product rank is at least its size. Thus, writing V for a uniform literal leaf,

    P(G) ≥ Σ_v ∏_{u→i along v} π_{ui}
         ≥ n exp(E_V Σ_{u→i along V} log π_{ui}).           (5)

Zero probabilities can be read as a zero Jensen certificate. Conversely the maximum possible value of the first sum over these node choices is exactly the maximum induced cograph size for that given tree, because any actual cograph subset must also select a cograph support on every occupied quotient (take one real representative per used module). This verifies optimization on the true topology, not a claim that arbitrary H-free graphs have the required modular width.

For a concrete width-only statement take 0<c<1 and x_{ui}=|child_i|/|u|. Let B_u=max(1,Σ_i x_{ui}^c/2). One can select at most two children with rates x_{ui}^c/B_u: all such vectors are in the convex hull of size≤2 indicators (hypersimplex with variable size). A pair is always a cograph. Along any leaf, products of width ratios telescope to 1/n. Consequently

    P(G) ≥ n^{1−c} exp(−E_V Σ_{u along V} log B_u).

This permits very large branching on some actual paths provided the uniform-leaf **average** log cost is controlled. More generally optimize B_u over true cograph supports; its exact LP dual is the maximum of one and sup_{w≥0} Σ_i w_i x_{ui}^c / max_supported Σ_i w_i. No local loss multiplication assumption is needed. This is not forced by H-freeness: paths are arbitrarily large prime graphs, even triangle-free, so one cannot demand bounded-size exact quotients; arbitrary binary pruning alone sees just one high-cost root there, despite the true large stable rank.

A stronger distinct bounded-template theorem: if **every induced J** of every actual quotient template satisfies P(J)≥|J|^s, 0<s≤1, then P(G)≥n^{s/8}. For each template normalize its weighted stable and clique optima to 1 with nonnegative weights a_i,b_i and set μ_i=a_i b_i. In each dyadic a-bin with μ≥q, the two weights are bounded below by u/2 and q/u; the bin J has P(J)≤2/q, so |J|≤(2/q)^(1/s). Hence #{μ≥q}≤(2+log₂(1/q))(2/q)^(1/s). For r=8/s, integration over μ_i≤δ≤1/2 bounds their total μ_i^r by

    (8/7) 2^(1/s) δ^(7/s) [2+log₂(1/δ)+s/(7 log 2)] ≤ δ.

The ratio to δ increases up to δ=1/2 and there is strictly below 1. If max μ>1/2, every other μ≤1−max μ because the pair is either stable or clique under the normalized weighted bounds; their total powers are at most 1−max μ and the largest power is at most max μ. Thus Σ μ_i^r≤1, an exact no-factor rule for recursively combining products, giving the assertion. This proof requires the bound on ALL induced bins, not just the prime ones. If prime quotient order is bounded by T, standard Ramsey gives such s of order log log(T+3)/log(T+3) on ALL bins; complete/empty templates need no bound on order. The order of exponent is sharp up to constants by lex powers of a fixed T-vertex small-rank random graph. No universal transfer from a bound known only on prime induced bins has been proved here.

### 3.2 Low-rank local surgery

After actual local complementations and deletions on G, on surviving label profiles the XOR from each operation is the product of two at-the-time neighbor bits; hence total modification is a symmetric binary Gram form. If its rank after restricting to the span and quotient radical is r, a homogeneous certificate in the modified graph retains at least a 2^{−ceil(r/2)−1} fraction homogeneous in the original. Over F₂ the diagonal-even hyperplane is alternating; it has a totally isotropic subspace L of dimension ≥floor(r/2). On one coset c+L, the XOR between two labels is B(c,c)+B(c,l_x)+B(c,l_y). Choose a largest coset and one affine bit. For a pure bipartite pair in the modified graph do the same with L and L^⊥ in the two sides. This is a genuine transfer to the SAME surviving U. The r/2 loss scale is sharp: the symplectic graph on 2^r labels has α=2^{r/2}, ω≤r+1 and is a binary rank-r perturbation of an empty graph; the usual dimension bound on an isotropic span gives α, and the Gram matrix of a clique has rank at least its size minus one. Its XOR can be physically realized by three auxiliary local complements per coordinate pair and actual deletions.

The missing statement cannot be an unrestricted vertex-minor forbidden class. For every H of order at least five, H cannot be both bipartite and co-bipartite. Thus its induced-H-free class contains all graphs on one of those two sides. Every graph is a vertex-minor of a bipartite once-subdivision (local-complement independently at each original edge's degree-2 subdivision vertex, then delete them); the complement construction plus a universal vertex uses one additional local complement to recover that subdivision from a co-bipartite graph. Need an actual quantitative r≤(2cδ−ε)log₂ n conversion on a true surviving n^δ-scope into a known EH class of exponent c, or different structural control; this does not follow from the known vertex-minor EH theorem.

### 3.3 Proper-target induction and cyclic barriers

For a target admitting a partition with ONLY a specified induced matching as cross edges, counterpart index graphs on the two true shores are a useful **joint** resource. If they agree (or are complementary) on one sufficiently large index set, and the designated bridge-root pattern agrees correspondingly, glue the named roots of the two internal target pieces to obtain one actual graph of smaller order. One true *labelled* induced copy of that glued graph in the aligned index set lifts to H by the actual matching relation. In the approximate case, the true proper-copy density must beat the union of measured counterpart mismatches on the same labels. Separate proper-arm densities do not imply this.

Exact obstruction: take a lift of any connected cyclic H on q actual labels per role with a uniform matching permutation for each specified edge and all other cross signs empty. A spanning tree permits propagation from a root; each non-tree edge imposes a literal fixed-point condition on that root after composing its cycle permutations. Any prescribed subforest still propagates on q−O_H(1) roots after few actual deletions. Yet a random lift has only O_H(1) expected cycles of length ≤|H| (O_H(q^ℓ) paths, probability O_H(q^−ℓ) for compatible distinct permutation entries); delete a bounded number of labels hitting them in one outcome. This is a physical H-free host where all forest tests are abundant, even with omitted nonedges checked by avoiding a bounded number of actual matches between separate components, but the cyclic completion is impossible. No small-rank tilted claim. Moreover some prime targets have no matching cut in either orientation; one explicit seven-vertex target has edges 01,04,05,06,12,13,16,23,25,34. The overlapping triangles force one side in each orientation, then the remaining labels have two contacts to it; closure of each pair under adding a distinguishing exterior label checks primeness. Thus even a solved matching coupon theory is not the final arbitrary-H step.

## 4. Verification and decisive remaining work

- **Independent attempts conducted:** A: graphon moment minimization with literal mass and clone variations; B: entropy of real traces and stable/clique packet intersection, plus a two-column covariance criterion; C: global modular support distributions and bounded-rank surgery/induction, with exact limitations.
- **Strongest new theorem in this note:** (1)–(2) at all prime-H moment minimizers, and the averaged exact modular price (5). They are unconditional in their scopes, not a new unconditional EH exponent.
- **Exact first gap:** prove (M) for variational extremizers, or prove that a real H-free small-rank host supplies sufficiently low-cost genuine packet transcripts or modular selection (or the required common signed profile). The three routes have different inputs and none is assumed in the others.
- **Counterexamples:** fractional constant graphon to isolated stationarity, high-entropy lex graphons to exact pure macroscopic blocks, coupled sparse samples to identifying polynomial ranks from small sample laws, vertex-minor universality to unrestricted surgery, physical cyclic lifts to completing separate bridge tests. None is a counterexample to EH.
- **Cross-agent checks:** six Astra 6.2 Ultra workers in distinct roles. Independent root stationarity/clone audit required deterministic approximation before inserting an actual module; the bounded-template proof was corrected to require the bound on all induced dyadic bins. Other branch READMEs/notes were not modified.
- **Lean:** [finite file](../formal/EHGlobalBreakthrough.lean) checks three local identities on the true XOR/clone/calculus inputs, without sorry/admit. [Executable checks](../experiments/check-global-breakthrough.mjs) checked 1,536 clone/copy identities across 522,240 ordered tuple terms, 2,048 actual module constructions and 87,381 binary profile accumulation cases. These are not Lean statements of graphon compactness, the full rank lemmas, or EH.
