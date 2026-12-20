# Round 25 — actual higher-word entropy and rooted completion certificates

PARTIAL, general EH OPEN. Companion: dot2-round25-full-private-words-and-wide-atlas.md. This gives higher-order obstructions and exact quantitative gates, not a proof of arbitrary mixed word.

## 1. Adaptive KL budget on genuine Cartesian roles

Let real disjoint role domains B_1,...,B_f have their actual normalized μ measures. Under base P independent labels X_i are sampled from B_i. Let E be event that the actual ordered tuple induces prescribed F with correct internal bits. Assume P(E)=d>0, typically d≥p^-C from uncolored weighted replay on one common physical domain (when justified; not for arbitrary colored role domains). Conditional law P_E is then a law on TRUE F-copies, not product. H-freeness implies no single true donor z realizes specified full binary word w on any of these actual tuples.

Use arbitrary adaptive actual donor queries z_j, selected only from earlier observed FULL column histories and fixed public random seed, with identical rule under P and P_E. Allow ternary symbol * when query label equals X_i, so forbidden binary word is genuinely disallowed also in this case. For any history h, base posterior factors into independent actual prefix cells C_i(h); each earlier query label was determined by earlier history, so conditioning on h is a literal product-cylinder event. Write
\[
 q_j(h)=\prod_i\mu_i(\{x\in C_i(h):xz_j=w_i\}\mid C_i(h)).
\]
Under P_E next column avoids w. Any law supported on the complement of an event of base probability q has KL ≥−log(1−q) relative to base by log-sum. Chain rule and data processing give
\[
 \mathbf E_E\sum_{j=1}^m[-\log(1-q_j(h_{j-1}))]\le\log(1/d),
 \quad\mathbf E_E\sum_j q_j(h_{j-1})\le\log(1/d).
\tag{3}
\]
Every posterior cell is actual. No independence of columns, or independence of the roles under P_E, assumed. Same for stopping rules by padding after stop. In particular if maximum eligible product≥ε until a stopping time, choose actual maximizing donor; E number of such tests ≤log(1/d)/ε. At terminal history after deterministic cutoff or stopping, low maximum product implies each donor fails at least one demanded role at relative fraction <ε^(1/f); negative-role failures are majority-complete to a true cell, and all such donors have μ≤2/p per role by degree double count. Every other donor belongs to an actual almost-anticomplete class for some positive role. This is an actual higher-order failure classification, NOT a proof of cheap fixed-prior entropy on the resulting extremely thin role cells.

Deterministic version on each actual product history: base next child volumes p_c, conditional F densities d_c, d=Σ p_c d_c, d_w=0. For any θ∈[0,1),
\[
\max_{c\ne w}(d_c/d)p_c^\theta\ge
   \big(\sum_{c\ne w}p_c^{1-\theta}\big)^{-1}.       \tag{4}
\]
Direct averaging. Thus a density-times-width potential improves if the denominator is <1. This is a true variable-tree test, with no product posterior assumption on actual F-copies. In basic sparse regime positive role fractions ~1/p, if w needs k≥2 positives, excluded child mass ~p^-k while Rényi overhead at θ=s is ~s log p /p, much larger in hard p,s regime. Even k=1 requires separate scale accounting. Cannot claim an entropy gain merely from eliminating one rare full word.

Concrete sharp sparse incidence fixture: two real source shores of m-bit strings with Bernoulli(1/p) measure; join an A to B iff supports are disjoint, and a third C-role joined to both. Actual typed triangles exactly disjoint support pairs. Real donor j has requested bits A_j,B_j,0 to C, so word 110 missing on every typed triangle. With m≈C p²log p, d=(1−p^-2)^m=p^-C+o and KL exactly −log d. New distinct queried coordinates have the same independent conditioned columns; source entropy per query ~log p/p, excluded child p^-2. Other donor buckets with C=1 and all A/B choices can supply all pair projections without 110. This is a genuine typed incidence obstruction, NOT a normalized H-free graph (there are untyped triangles and huge stable shores). Shows the entropy overhead in (4) is not just sloppy inequalities.

## 2. Minimax common-overlap certificate

Same base product P, same genuine E density d. For each actual donor z, let R_z be its demanded rectangle with P mass r_z>0 and P_E(R_z)=0. Consider v_z=1_{R_z}/r_z−1 as centered random variable on source product. For any convex combination v, E[v|E]=−1 and E v=0, hence ||v||²_2≥d/(1−d). In the finite convex hull minimum norm v*, projection inequality yields for EVERY included donor z:
\[
 {\bf E}_{z'\sim\nu}{P(R_z\cap R_{z'})\over r_z r_{z'}}\ge
 1+{d\over1-d},
\tag{5}
\]
where ν is a real probability law on actual anchors representing v*. If r_z≥p^-C then norms are polynomial-p bounded; approximation by sampled anchors in L² is legitimate, preserving half the gain if sufficiently many polynomially many draws. Each product intersection in (5) is a real joint set of source roles; it does not assert one donor simultaneously satisfies all roles of a genuine F-copy. Gain may be p^-C only and conditioning into successive joint neighborhoods loses width/colored F recurrence. Do not iterate as if fixed increment were independent of p.

## 3. Exact frozen positive-core completion hypergraph gate

Let H−v = F, positive role set P=N_H(v), negative set Q. Fix ONE actual induced P copy with its correct internal bits. Denote C_P its genuine common positive donor neighborhood excluding P. Form hypergraph F_Q on real ordered Q-completions of F preserving all actual bits to this P. If H-free, then for EVERY x∈C_P, actual N[x] is a vertex cover of this completion hypergraph: if a Q-tuple avoids N[x], x plus P plus Q is a genuine induced H. Therefore feasible fractional packing of completions with per-label capacity μ is at most y+μmax (count cover mass; repeated labels disallowed in a tuple).
Sufficient closure: any actual P with C_P nonempty and Q-completion fractional packing rate >y+μmax. In particular a genuine law on all Q-completions whose coordinate marginals ≤C μ with constant C would work for large p, because all x∈C_P have total chance of hitting the tuple ≤|Q|C(y+μmax)<1. This is NOT a law on each Q coordinate separately: it must consist of complete actual correctly signed tuples around identical P. Uniform F-supersaturation p^-C and forced fixed disjoint Q-completions do not give the needed packing because μmax may be far below y.

Equivalent exact rectangle: freeze all but one negative role j of an F-copy. Let W_j be actual common positive donor stock avoiding all frozen negatives. Any genuine replacement for missing negative role (preserving all F bits) is COMPLETE to all W_j, except identity labels excluded. More generally on an exact Cartesian product of negative-role banks after freezing positive P, every donor seeing P is complete to at least one whole negative bank. Otherwise pick a missed label in every bank independently, an actual induced H. These are true high-order conditional purity certificates, not global bank compatibility.

## 4. Top-light robust common donor gate without ordinary source-size assumption

Fix literal exact Cartesian F-product of role banks in the top quantile X of companion §1; choose actual negative role labels once. Let D⊂light L miss all their true closed neighborhoods, mass 1−p^-ε−O_H(y). For each desired positive role i select a true max-u stable packet S_i in its original bank B_i with a_i=α_u(B_i). Because B_i⊂X and each atom≥τ, every label u_b≥K τ^s; hence |S_i|≤(K τ^s)^−1. Assume no actual common satellite J (fixed justified present motif) in D for any tuple choosing one label from each positive packet. For each tuple true common D-neighborhood omits J, mass≤p^{O(ξ)}τ^{1−sq_J}; union over all possible source tuples has mass at most
\[
 (K\tau^s)^{-k}p^{O(\xi)}\tau^{1-sq_J}=p^{-\omega(1)}
\]
uniformly since τ≤μmax. Thus apart from supertiny donor mass, some S_i is wholly anticomplete to each donor (not just one chosen representative). Assign each donor to one such actual failure class D_i. Stable addition gives α_u(D_i)≤1−a_i. The floor α_u(D_i)≥e^-ξ μ(D_i)^t whenever μ(D_i)≥y implies
\[
 \mu(D_i)\le\max\{y,e\exp(-a_i/t)\}.
\]
Consequently if each a_i≥C_k t, C_k>1+log(4k), contradiction to nearfull D. This is the robust common donor theorem on entropy owner with no original ordinary support rank bound, and multiple positive roles simultaneously. Same actual F internal signs, negative guards, common satellite from true omitted-neighborhood argument. Quantifier: banks already form exact F-product in X, do not assert this robust ≥Ct automatically. For banks of width p^-D, the available worst floor is p^{-Ds−ξ}, may be tiny vs t. Thus this does not close hard scale. This is compatible with Dot3 previous factor transport, but eliminates original cardinality assumption by genuine top/light split.

For two roles on a real H−2 core, if missing target is positive then the exact two endpoint cells B,C are anticomplete. Therefore α_u(B)+α_u(C)≤μ(N[B∪C]) by exact matched addition on the remaining outside. A sufficiently overlapping actual neighbor union relative to both actual rank weights forces the target bit. Dual for missing negative. Tight overlap is extra hypothesis, not implied by individual private stocks.

## 5. Stronger shattering obstruction / finite overlap boundary

If actual core Q is FULLY shattered (with enough labels for finitely many distinct word witnesses), for ANY edge pair deleted from H, and ANY nonedge pair deleted from H, it cannot contain disjoint copies of the respective H−2 graphs J_+,J_−. Otherwise prescribe two full words on these disjoint actual cores to match the two deleted roles on each; the two true donor vertices must be anticomplete because otherwise J_+ completes H, and complete because otherwise J_− completes H, contradiction. Thus after deleting a bounded J_+ witness Q is J_−-free, or initially J_+-free.

More generally let K_j=H[X_j] be a fixed finite family such that every N-vertex graph has some induced K_j (e.g. maximum clique and maximum stable set via finite Ramsey). If fully shattered Q has disjoint copies of H−X_j for every injection of X_j into [N], prescribe N global words on these disjoint copies to match the respective deleted role patterns and choose distinct actual donors. The real graph on those N labels contains a K_j; corresponding fixed core completes H. Hence after deleting O_H(1) witnesses the cube core omits H−K_ω or H−I_α (one of them). All used motifs are strictly smaller than H. This is stronger than only F-free shattered core, but still does not ensure the growing cube contains the smaller motif, because size Ω(1/s) can be far below the ordinary rank replay p^{O(1)} threshold.

Two-overlap transport cannot be inferred even from near-universal macro rectangle reachability and exact marginals: source banks U,V,R,S are real d-dimensional cubes; donor domain X centers c sees Hamming balls radius d/5 in U,V,R, no S; Y sees balls around c in U,S and around complement c in V, no R. All source-source and donor-donor negatives. Uniform center + points in balls gives exact uniform role marginals; for constant-fraction subbanks almost every center hits each required stock by concentration of distance to set. But any shared U,V pair for X has distance≤2d/5 and Y requires≥3d/5. No true common pair of sources. This actual finite sparse bipartite graph has huge homogeneous shores (not normalized) but isolates higher-order overlap obstruction even with no foreign-negative payment. Pairwise coupling, single separator tree law and mere macro Hall do not glue two shared roles.

The exact adaptive KL, true rooted hypergraph cover, and top/light common-donor gate localize the missing step to rank resilience of SAME typed role completions or genuinely mixed conditional color profiles. No unconditional arbitrary-H closure.
