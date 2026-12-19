# General Erdős–Hajnal: moment growth, nonlinear variations, and rigorous barriers

**FULL PROOF STATUS: OPEN.** A new polynomial-loss lower-bound theorem is proved for an actual approximate hierarchy of sufficiently small measured error. Actual moment minimizers also satisfy nonlinear restrictions stronger than the previous paper. We found two reasons why isolated variational identities or a naive doubling recurrence cannot by themselves finish EH. No uniform bound on the minimizers is claimed.

Starting heads: [Dot-1 7b9e4a6](https://github.com/redlydi/Erdos-Hajnal-Research/commit/7b9e4a683eeb9c9660a9440814dff9b2e630a57a), [Dot-2 7a669f5](https://github.com/redlydi/Erdos-Hajnal-Research/commit/7a669f562f2675c0903e732a44a191fe96a9d75a), [Dot-3 6cfae76](https://github.com/redlydi/Erdos-Hajnal-Research/commit/6cfae76abf8c82f1471ef2b08a14e0cb4e3bc10f), [Astra 5ef1c8c](https://github.com/redlydi/Erdos-Hajnal-Research/commit/5ef1c8c5750c218da876626a619170a26f27f5fa). Notation and [earlier variational theorem](dot1-global-nongrid-proof-attempt.md): q_k=q_k^++q_k^− is the probability of a homogeneous k-sample from W. For nontrivial prime H, uniform q_k≥exp(−C_H k log k) for t_ind(H,W)=0 is equivalent to EH; finite graphs embed as genuine independent blowups because of primeness. Versions with approximate induced exclusion need separate proofs.

## 1. Actual approximate hierarchies suffice, even with highly unequal widths

Partition a real atomless graphon probability space by a finite rooted measurable tree. At each node advertise **one fixed 0/1 sign** for every distinct pair of its real children. They need not be correct on all labels. A true sampled pair in different terminal cells is wrong if its actual W-outcome disagrees with that sign at its first split. A terminal collision is declared bad regardless of sign. The total probability d of a bad pair can be computed without overlap: it is the sum of squared terminal masses plus the sum of actual wrong masses at first splits, counted on ordered pairs.

### 1.1 Bounded real templates

If all branching sizes are at most T, let p=max(1,log₂ T). A physical finite sample with no collision or wrong pair has exact bounded templates after interpreting the original real branches. Its rank product is ≥m^(1/p) on m surviving labels. Indeed at a true quotient normalize the weighted independent and clique optima to one, let c_i=a_i b_i. Each c_i≤1 and every c_i+c_j≤1, by the actual sign of their quotient pair. If max c≤1/2, Σ c_i^p≤T·2^−p≤1; otherwise with max c=h, convexity of h^p+(T−1)(1−h)^p over [1/2,1] gives ≤1. Recurse on the actual tree. For a sample of m=ceil((2k)^(2p)) labels, the expected bad pair count is binom(m,2)d. When d≤1/(2m), with probability at least 1/2 at most m/2 labels need be removed by deleting one endpoint per bad pair. The survivors contain a homogeneous k-set. Exchangeability and the union bound give q_k≥(1/2)/binom(m,k)=exp(−O_T(k log k)). No independence of bad pairs is asserted. In particular the required total error is on the order of m^−1, not m^−2.

### 1.2 Unbounded trees with a small average pruning cost (main lower-bound theorem)

Choose at each node, independently across nodes, a random support inducing a cograph in its **advertised** quotient. Let π_{ui} be the inclusion probability of child i of node u. Surviving leaves keep all their physical labels. Let Θ be the expected surviving mass, D the probability that a pair is BOTH in surviving leaves and bad, over pruning, labels and actual graphon edge outcomes. Thus D≤d, but may be much smaller when the pruning targets the expensive interactions. No change of the actual edge probabilities has occurred. Write

    Γ = E_uniform-label [ Σ_{u→i along its leaf path} −log π_{ui} ].

Then Θ≥e^−Γ by independence down a path and Jensen. If Θ>0 and

    D ≤ Θ²/(16 k²),                                        (A)

then with m=ceil(4k²/Θ),

    q_k(W) ≥ Θ/[4 binom(m,k)].                             (B)

Proof: sample m original labels and edge outcomes, prune once, then delete one endpoint per actual kept bad pair (including terminal collisions). The expected survivor count X is at least mΘ−binom(m,2)D≥(11/16)mΘ (use m≤5k²/Θ and the stated stronger margin). Always X≤m. Therefore Pr(X≥k²)≥EX/m−k²/m≥Θ/4. The retained induced graph is a cograph: it has at most one label per terminal, recursively substitutes actual homogeneous-decided cross signs on true retained cograph quotients, and contains no wrong pairs. Its rank product is at least its count, so it has a homogeneous k-set. Being a subset of the ORIGINAL sample, this gives (B) by a union bound, also after averaging over pruning. Consequently Γ≤C log k and D≤e^(−2Γ)/(16k²) suffice for the target exp(−O_C(k log k)), with no bounded arity hypothesis. This is a true physical strengthening, not a balance-of-widths calculation or an exact module substitution on approximate signs.

**Proper-target leaves, with no collision cost.** If the real retained terminal graphons instead have hereditary product exponent at least s∈(0,1] (in particular if each avoids some proper already-EH target), do not mark labels sampled in one terminal as collisions. A retained exact substitution on N labels through cograph supports has P≥Σ_l n_l^s≥N^s, using actual terminal counts. Use m≈4k^{2/s}/Θ and require true kept WRONG CROSS probability ≤Θ²/(16 k^{2/s}) in the same expectation proof. Then q_k≥Θ/[4 binom(m,k)]. More generally with the weighted p-template lemma, P^p≥Σ_l n_l^{sp}≥N^{min(sp,1)}, which uses concavity when sp≤1 and integer counts when sp≥1. Proper leaves need not have balanced or even small mass. The missing input would be a true hierarchy of proper-excluded leaves with polynomial kept mass and cross accuracy, not a decree that arbitrary leaves are proper-target-free.

**Template-exponent revision and boundary.** If every induced J of every advertised quotient has rank product P(J)≥|J|^s, then the preceding weighted proof can use p=1/s+ceil(log₂(64/s²)) rather than the earlier conservative 8/s. Indeed for c_i≥q use multiplicative bins of a_i with ratio 1+s. Each bin J has P(J)≤(1+s)/q; number of bins ≤1+2log(1/q)/s, hence tail count ≤e q^−(1/s)(1+2log(1/q)/s). Put Δ=p−1/s. For all c_i≤δ≤1/2 the sum of powers ≤ e(p/Δ)δ^Δ[1+(2/s)(log(1/δ)+1/Δ)]. Dividing by δ gives a function increasing to δ=1/2 and at most 12e/(s²2^Δ)<1 there; for a larger maximum handle the others using δ=1−max c. Thus Σ c_i^p≤1. This requires all induced bins, not just prime ones. Conversely a fixed bound on exact template order cannot describe all actual moment minimizers: already for triangle-free hosts all such graphons have i_k≥T^−k, since a connected triangle-free graph's proper modules in a nontrivial connected quotient are independent, so α≥n/T (or use max(T,2)). But for the K3-free moment infimum take G(N,N^−3/4), delete o(N) labels hitting its triangles, and retain α=O(N^3/4 log N) by first moment. Take N=k. In the actual independent-blowup graphon, q_k=i_k≤binom(n,A)(A/n)^k=exp(−(1/4−o(1))k log k). In particular fixed-width exact modules can miss true optimizers even in an easy EH class. This is why (A) uses averaged actual pruning and tolerates physical error.

No theorem currently gives either the tree of §1.1 at inverse-polynomial error with bounded templates, or (A) for all prime-H-free moment minimizers. This is the first open structural input on this route.

## 2. Analytic route: growth of the exponential moment and new obstructions

Let G_σ(s)=Σ_{j≥0}q_j^σ s^j/j!, for σ a fixed color and q_0^σ=q_1^σ=1. For 2≤k≤m,
       
    q_m^σ ≤ (q_k^σ)^(m/k).

Indeed the product over all k-subsets of the m-labeled homogeneous likelihood, each to power 1/binom(m−1,k−1), has exponent (k−1)/(m−1)≤1 on each pair likelihood, and is therefore at least the homogeneous likelihood on m labels. Generalized Hölder for the independent label coordinates bounds its expectation by (q_k^σ)^(m/k); the fractional weights of factors involving any single coordinate sum to one. This form of Hölder follows by successive integration of a coordinate and ordinary Hölder.

Thus the desired exp(−O_H(k log k)) uniform lower bound holds iff, for some c,β>0 independent of W and all sufficiently large s,

    G_+(s)+G_−(s) ≥ exp(c s^β).                            (G)

Forward from moments take a single term j≈small constant·s^{1/(C+1)} and use Stirling. Reverse: tail j≥k is ≤2 exp(q_k^{1/k}s) by the displayed monotonicity; choose s=D(k log k)^{1/β}, with D sufficiently large to dominate the crude j<k bound exp(O(k log s)). Rearrange q_k^{1/k}≥(c/2)s^{β−1}, which gives exp(−(1/β−1)k log k−O(k log log k+k)). For β=1 this is stronger than needed; β>1 is impossible by G_++G_-≤2e^s.

**Exact weighted lexicographic test.** On infinite substitution into one finite nondegenerate template Q with positive actual cell weights p_i, put S_σ(s)=max over σ-homogeneous index sets C of Σ_{i∈C}p_i^s. For a color with a pair, unique s_σ in (0,1] solves S_σ(s)=1. Then

    log q_k^σ = −(1/s_σ−1)k log k + O_{Q,p}(k).

For the lower bound recursively use a maximizing homogeneous C at each node. Stop when physical mass ≤τ=(2k)^−1/s, s=s_σ; the sum of s-powers remains one, all stopped cells have masses at least p_min τ, and there are at least 2k. Sampling in distinct stopped atoms yields ≥(k p_min τ)^k. For the upper bound f(z)=log G_σ(z) is between max_CΣ f(p_i z) and that maximum plus log(number of homogeneous index sets): expand G_σ by exactly the occupied first cells; the terms use G_σ(p_i z)−1, while all subsets of one homogeneous C already give its full product. Unroll maximizing choices until z times actual node mass ≤1. The s-potential is nonincreasing. Leaf weights are ≥p_min^s; a unary step consumes ≥1−p_max^s in potential since its pre-stop weight is >1; other internal nodes are bounded by the number of leaves. Thus f(z)=O(z^s), giving the matching coefficient upper at z=k^{1/s}. If Q has no pair of that color, q_k^σ=0 for k≥2. This helps analyze true coherent hierarchies and does not give one for arbitrary H-free W. Even coherent varying-level binary joins/unions can have oscillating rate; a fixed mean-pressure limit is an extra assumption, not automatic.

**Exact failure of pointwise doubling, despite H-freeness.** For W the union of k equal complete blocks (P4-free, and H-free whenever H is not a disjoint union of cliques), q_k=(k+k!)/k^k, q_{2k}=k/k^{2k}. Thus q_{2k}/q_k²=k/(k+k!)²=exp(−2k log k+O(k)). A bound q_{2k}(W)≥e^(−C_H k) q_k(W)^2 for ALL fixed-H-free W is false. This does not refute an inequality about the INFIMA at orders k and 2k, nor any polynomial homogeneous bound. It explains why multiplying two independently sampled homogeneous packets and paying just a constant exponential interaction loss is not valid in general. That infima-only recurrence or (G) would still settle EH; neither is proved.

## 3. What optimality actually forces

Recall the previous theorem at a true graphon minimum: rooted q constant, kernel K PSD, and for prime H the actual clone capacities B(x)=min(c_{k−1},i_{k−1}) obey B≥q and tr K≤∫B. We proved additional constraints, but they control different phenomena.

### 3.1 Fractional neighborhoods have a genuine proper induced exclusion

For any induced-H-free W and fixed v∈H, for a.e. y the real set U_y={x:0<W(x,y)<1} is induced-(H−v)-free. Indeed the full induced rooted count of H with y in role v is zero a.e.; on U_y each possible required cross factor to y is strictly positive, so any positive measure of legal H−v tuples in U_y contradicts it. Consequently

    q_k(W) ≥ μ(U_y)^k inf_{induced-(H−v)-free V} q_k(V).

The known proper-target EH exponent (in minimal-order induction) gives the exp(−C_F k log k) term in that last infimum directly by finite sampling, with no primeness assumption for this direction. Thus if a sequence of putative bad minimizers has q_k=k^{−ω(k)}, its essential maximum fractional-neighborhood mass is k^{−ω(1)} after a fixed polynomial factor. Rounding fractional edges to either allowed sign preserves exact H-freeness, and changes each row by at most that mass in L¹. A polynomial-width quasi-pure set can be transferred back at cost at most this row error divided by its physical width; arbitrary moments cannot be transferred by this additive estimate.

A stationary minimizer improves the exponent directly: q·μ(U_y)=∫_{U_y}r_k≥ μ(U_y)^k q_k(W|U_y). Therefore its essential maximum fractional-neighborhood mass is at most [q_k/inf_{F-free V}q_k(V)]^(1/(k−1)), with F=H−v.

**A quantitative deterministic approximation also preserves support.** Split the probability space into R equal measurable cells. Choose an independent uniform threshold for each unordered CELL pair, including its diagonal cell, and put W′(x,y)=1{W(x,y)>U_cellpair}. For every resulting graphon the allowed pair bits only SHRINK, so it is still H-free if W was. For k iid labels compare conditional edge experiments; if no two fractional edges share the same cell-pair coin, all relevant coins are independent and the homogeneous probability is unchanged. For edges sharing a label, a coin collision conditional on the fractional first edge has probability at most 1/R; for disjoint edges at most 2/R². With ρ=∫1_{0<W<1}, the difference in expected q is bounded by O(ρ(k³/R+k⁴/R²)); even the simpler label-cell-collision bound binom(k,2)/R works. Thus there are genuine deterministic support-subgraphons with q approaching the infimum to arbitrary additive tolerance. This does not impose hierarchical structure on them.

### 3.2 Spin variation: a truly nonlinear restriction on fractional triples

Augment each physical label x by an independent fair spin s∈{−1,1}. For bounded symmetric a supported on η≤W≤1−η set

    W_ε((x,s),(y,t)) = W(x,y)+ε a(x,y) s t.

For small ε of either sign this is induced-H-free EXACTLY: deterministic 0 and 1 bits have not changed. The homogeneous-moment polynomial averaged over the actual independent spins retains only perturbation edge sets with even degree at every vertex; flipping one odd spin kills its term. Hence no orders one and two. At order three only triangles remain, giving binom(k,3) times the integral of a_xy a_yz a_zx times the difference of the two rooted common-extension likelihoods with the three internal triangle edges OMITTED. At an exact minimum this cubic coefficient is zero for every a. Isolate three disjoint measurable anchor boxes, set a on the three product pairs in a factored way, and test against arbitrary bounded unary factors on the boxes, always masking to η≤W≤1−η. Their products separate the integrable signed kernel there. Exhaust dyadic disjoint boxes and η↓0: the two omitted-edge extension likelihoods must AGREE almost everywhere on fully fractional triangles. The fourth term gives a nonnegative weighted C4 expression (only Eulerian four-edge sets); it does not assert pointwise equality on four labels. This is stronger than the previous pairwise fractional derivative equation and is not an edit of deterministic links. By §3.1, the hard near-deterministic regime may make these tests almost empty.

A distinct null-mode constraint on the same minimum uses only honest reweighting. If f is bounded mean-zero with Kf=0 and g is bounded mean-zero, denote by T and U the three- and four-root homogeneous multilinear forms. Perturb density by 1+s f+s²g. The cubic coefficient on a pure sf path vanishes, and the quartic coefficient on the two-term path is

    binom(k,2)⟨g,Kg⟩+3binom(k,3)T(f,f,g)+binom(k,4)U(f,f,f,f) ≥ 0.

Here positivity of K gives zero mixed quadratic term with f, and root constancy kills linear terms. Optimize the scalar multiplying g to get |T(f,f,g)|²≤[(k−3)/(3(k−2))]U(f,f,f,f)⟨g,Kg⟩ for k≥4, and T(f,f,g)=0 for k=3. This constrains possible exact null modes; it is not an effective lower bound on q.

### 3.3 Safe deterministic pair changes and a separation example

For an exact minimizer and a.e. pure pair (x,y), call its opposite bit SAFE only if every rooted H-completion density with x,y assigned to roles requiring that opposite bit is zero. This is an actual completion condition, not simply low graphon density. Let F_alt(x,y) be the k-moment pair kernel with that opposite bit, K the actual kernel. Let D(x)=q+Σ_i λ_i e_i(x)^2 be the canonical PSD diagonal from the previous work and σ(x)=B(x)−D(x)≥0. Then at each such safe pair,

    F_alt(x,y) ≥ K(x,y)−√(σ(x)σ(y)).                        (S)

Proof: insert TWO tiny literal clone modules of masses δa,δb and set their connecting bit to the safe alternative; inside each choose the better of empty or complete. Reweight old bulk by a bounded mean-zero 1+δ f before normalizing its mass. Prime H ensures a copy using old and new modules would use at most one label from each clone, so would be a forbidden rooted completion. Quadratic expansion gives, after division by binom(k,2),

    ⟨f,Kf⟩ +2⟨f,a(K_x−q)+b(K_y−q)⟩
      +a²(B(x)−q)+b²(B(y)−q)+2ab(F_alt−q) ≥0.

For fractional outside rows one may sample a finite deterministic bulk conditional on the two distinguished endpoints x,y; retain the endpoints ONLY as clone modules, so there is no illegitimate duplicating of fractional edges. Original and altered sampled quotients are H-free a.s. by the rooted exclusions. Approximate rooted and vertex-weighted counts by this conditional sample (bounded U-statistics, with disjoint label tuples independent and overlap contribution O(1/n)); then take the small δ expansion. Equivalently use support-preserving deterministic rounding, for which a zero rooted opposite completion remains zero, and pass in integrated tests on the deterministic safe pair region. At the actual minimum first-order terms vanish. Minimize over finite eigenmode tests of f to subtract the square of a h(x)+b h(y), with h(x)=(√λ_i e_i(x))_i, then increase that finite set. This leaves a²σ(x)+b²σ(y)+2ab(F_alt−K)≥0 for a,b≥0, equivalent to (S). The same copositivity rule holds for m actual simultaneous clones only if the ENTIRE chosen quotient has all its relevant partial H-completion tests zero; pairwise legality alone is not sufficient. No measure of safe pairs in a hard extremizer is proved.

**Nonredundancy and limits.** Constant W=1/2 satisfies the entire previous root PSD/single-clone system for every k, with c_{k−1}=i_{k−1}=2^{k−2}q_k and K=q_k, but has q_k=2^{1−binom(k,2)} and contains every H. Hence isolated variational equations cannot yield EH. Even genuine H-freeness plus the OLD equations does not imply the new safe-pair constraints. Set H=P12 and W=infinite lex C5. This graphon is P6-free, and a single opposite pair flip is P12-safe: P12 has two disjoint induced P6s, so at least one would survive undoing the sole changed edge. The old kernel is PSD: for a homogeneous sample the first-symbol support has size ≤2, so the probability that two sampled coordinates share a first symbol is ≥(k−2)/(2(k−1))>1/5 for k≥3. By signed symmetry this makes the same-block average at least the common cross-block entry. Within a first-symbol cell, its kernel is a nonnegative sum of lower-order K_j plus a factor 5^{−(k−2)} of the same K_k; on the zero-mean subspaces a negative bottom Rayleigh value would be at least 5^{−(k−1)} times itself, impossible. K₂=1 is the base. Canonical trace is saturated: the diagonal cell averages over progressively finer equal prefix cylinders tend uniformly to B=c_{k−1}=i_{k−1}, since two roots in such a cylinder share all outside contacts, and with probability tending to one all other labels lie outside it. Thus D=B almost everywhere. For k=4 and adjacent top types, the actual paired extension equals 5^−2(a₃+2a₂²+a₃)=3/100, where a_j is one-color homogeneous moment, a₂=1/2 and a₃=1/8; the opposite extension is 5^−2 a₂=1/50 (their unique common nonneighbor top type). This violates (S), proving that W is not the true P12-free minimizer. This is an exact structural elimination of an admissible nonminimizer, not a proof excluding all extremizers with small q.

### 3.4 Trace saturation at EVERY random-free minimum

Let the two common-extension kernels be Hilbert-space Gram kernels F,G with feature maps Φ₊,Φ₋: the feature for x on the remaining k−2 labels is the product of the x–label edge probabilities times the square root of the common internal clique likelihood; use nonedges for the other color. Then K=W F+(1−W)G. Their squared norms c',i' are the single-root counts with x–label probabilities squared. For a fine finite partition ℘, the trace of the compression of K is the sum of its within-cell averages, one per atom. For F, the absolute error of replacing F(x,y) by ||Φ₊(x)||² in that sum is at most
       
    ||Φ₊||₂ · sqrt(2 ||Φ₊−E[Φ₊|ℙ]||₂²),

by Cauchy and the identity for the mean squared difference of two independent labels in each cell. The same holds for G; factors W and 1−W are bounded by one. Along refining generating partitions the errors go to zero. Consequently, writing d_ℙ(x) for the mean of W(x,·) within x's own partition cell, the true compressed trace is

    ∫ [d_ℙ(x)c'(x)+(1−d_ℙ(x))i'(x)] + o(1).

Hence tr K≥∫min(c',i'). For random-free W, c'=c and i'=i; the previous upper bound tr K≤∫B and pointwise D≤B force equality **pointwise a.e.**, D=B. Thus there is zero slack in (S) at EVERY true random-free minimizer. An allowable opposite bit can never strictly decrease its true common-extension pair kernel. For fractional W, the shared pointwise bound
       
    max(c−c',i−i')(x) ≤ (k−2)∫W(x,y)(1−W(x,y))dy

follows by telescoping the k−2 root factors of either color. Therefore ∫σ≤(k−2)∫W(1−W)≤(k−2)ρ/4. This is a true tiny-total-slack consequence on the near-random-free side, not an assertion that a large set of switches is legal. The missing step is now characterizing or controlling those rooted H-locks, or bypassing them with (A).

**Local imbalance forces real pure blocks, with an explicit feature-cover price.** Suppose x and y satisfy

    ||Φ₋(x)−Φ₋(y)||² < (i'(x)−B(x))+(i'(y)−B(y)).

Then the independent-extension Gram value G(x,y) is greater than (B(x)+B(y))/2≥√(D(x)D(y)), while PSD gives K(x,y)≤√(D(x)D(y)) a.e. If W=0 then K=G, and on genuinely fractional pairs F=G by the earlier first variation, again K=G. Thus W=1 on this tested pair region. The clique version forces W=0. In particular {i'>B} admits a countable actual partition into homogeneous complete blocks by gap levels and small balls in the separable L² feature space; the dual gives empty blocks. For RANDOM-FREE minimizers this means that any positive-measure imbalance c_{k−1}≠i_{k−1} forces a positive-mass exact pure block. A graphon with no such block must be rooted-color-balanced at that order. This dichotomy still has no general polynomial mass guarantee.

A possible precise target: on a real piece of mass m suppose the chosen feature norm ≤R, its squared gap ≥ηR², and an r-dimensional projection leaves residual norm ≤√η R/8 there. A Euclidean net of radius √η R/8 covers the projected piece by ≤(1+16/√η)^r balls; each true piece then has full feature diameter ≤√η R/2, so the pair criterion makes it genuinely pure. Some piece has mass ≥m/(1+16/√η)^r. Thus polynomial mass would follow from a polynomial-mass imbalanced piece with r log(1/η)=O(log k) and the stated residual control. Neither forced imbalance nor such a feature truncation follows from the trace upper bound alone. Likewise in the hard random-free branch a row-metric ball of radius r and physical mass m around a row with ≤d_f fractional positions contains a real piece of mass ≥(m−d_f)/2 and wrong density ≤2r/(m−d_f): remove those fractional positions and take the more numerous deterministic bit of the center row. No general polynomial lower bound for such ball masses is known here.

### 3.5 Higher-scale pricing and curvature: useful exact targets, not substitutions for exclusion

For the uniform-root law of the previous report, a separable packet transcript Q gives actual root law p_i in each leaf. Its Renyi order-1/2 entropy obeys H_{1/2}(p_i)≤log(P/q_i), by Cauchy on the two filtered actual packet inclusion vectors. Shannon is no larger. Therefore the exact physical information price is at least

    I(V;Q)+E log(1/q_Q) ≥ log(z/P),

not necessarily H(Q). In fact if A_i,W_i are true expected packet sizes after separate filtering in the leaf and ρ_i is the Hellinger affinity of their normalized vertex inclusions, direct substitution gives
       
    log(z/P)+E[log(A/A_i)+log(W/W_i)−2log ρ_i+H_{1/2}(p_i)−H(p_i)]

for the left side. Auxiliary transcript noise independent of the actual root pays nothing. Soft one-side acceptance does not beat the best hard rectangle for q_i Π(i): for fixed opposite weights the objective is a constant times numerator squared / row mass, a convex perspective, so an extreme Boolean row assignment maximizes; then repeat for columns. These are exact refinements, not an H-forced transcript.

For moments on one SAME graphon, condition an actual iid a-tuple (a≥2) on being homogeneous and carry its actual color. Let Y be the physical probability-mass kernel extending that color and let E be the wrong-sign pair mass inside the two extensions. Then
       
    q_{a+2}q_a/q_{a+1}²=1+[Var(Y)−E E]/(E Y)².

This is immediate from q_{a+1}/q_a=E Y and q_{a+2}/q_a=E Y²−E E. Between-color readout adds its nonnegative variance automatically. Summed log loss O(log a), in a sequence on the same W with uniform constants, would prove the desired moment lower. Pointwise curvature is not uniform: on the balanced a-partite clique quotient just before its clique support is exhausted, the ratio drops factorially (the complementary union-of-cliques formula in §2 supplies the exact numbers). Also the same conditioned recursion cannot be used across independently chosen minima of different orders. Actual covariance and actual wrong-sign mass must be measured together.

## 4. Sync, verification and precise remaining step

Start: [Dot-1 7b9e4a6](https://github.com/redlydi/Erdos-Hajnal-Research/commit/7b9e4a683eeb9c9660a9440814dff9b2e630a57a), [Dot-2 7a669f5](https://github.com/redlydi/Erdos-Hajnal-Research/commit/7a669f562f2675c0903e732a44a191fe96a9d75a), [Dot-3 6cfae76](https://github.com/redlydi/Erdos-Hajnal-Research/commit/6cfae76abf8c82f1471ef2b08a14e0cb4e3bc10f), [Astra 5ef1c8c](https://github.com/redlydi/Erdos-Hajnal-Research/commit/5ef1c8c5750c218da876626a619170a26f27f5fa). The Dot-3 centered covariance route gives a different possible source of measured density surplus; no inference that it supplies (A) on these graphon hierarchies was made. Six Astra 6.2 Ultra workers independently handled fractional/safe perturbations, moment growth, obstruction examples, module structure, mixed co-degrees and higher variations.

[Lean 4.19 file](../formal/EHMomentGrowth.lean) checks three local Boolean/spin identities, no sorry/admit. [Executable checks](../experiments/check-moment-growth.mjs) checked 33,866 finite perturbation edge sets and 2,131,016 spin assignments, 127 clique-cluster cases and 128 integral moment monotonicity comparisons. The analytical lemmas were checked separately, not formalized end-to-end.

**Independent late graphon-rate scope.** The entropy type test explains why some loss can be needed in weighting a SINGLE finite quotient. For weighted stable/clique normalized a,b put c_i=a_i b_i. If Σ c_i^p>1, choose empirical type x_i∝c_i^p among positive coordinates in the actual lex powers of the quotient. Each stable policy has total path-product a weight ≤1 (iterate the normalized stable bound); clique dual. The type has exp(LH(x)+o(L)) actual words with per-word product weights fixed by frequencies, so log P≤−L Σ x_i log c_i+o(L)<(1/p)log |type|. Thus exact transfer from a class-wide unweighted exponent holds when that entire class is closed under the relevant substitution (as for a prime exclusion), not just on induced subgraphs of one template. This is a quantitative obstruction to removing the dyadic loss merely by changing notation. It does not get a uniform prime-H exponent.

### Addendum: exact optimal exponent as a finite weighted template invariant

Let d(Q) be the least d≥1 such that Σ a_i^d≤1 whenever the SAME nonnegative vector a has both weighted clique and stable maxima ≤1 on Q. For a fixed prime H, the class of H-free graphs is closed under actual substitution. Its optimal asymptotic unweighted homogeneous exponent is exactly 1/sup_{H-free Q} d(Q), with 1/∞=0. One inequality uses uniform a_i=1/hom(Q). For the reverse, whenever p<d(Q) choose feasible a with Σa_i^p>1. In a long lex power take the actual empirical type of words with frequencies x_i proportional to a_i^p on its positive support. Both color rank weights using the product of a along a path are at most 1 (iterate each true weighted quotient bound). Within the type all path weights agree up to subexponential rounding, so log hom≤−L Σ x_i log a_i+o(L) < (1/p)log |type|, since H(x)+pΣx_i log a_i=log Σa_i^p>0. The type is a physical induced graph in the class.

Moreover the infimum of max(s₊,s₋) for stationary weighted lex graphons of a fixed Q equals 1/d(Q): if p<d(Q), use cell masses proportional to a_i^p (a tiny positive perturbation is allowed by preserving strict inequality), so the maximum homogeneous sum of cell masses raised to 1/p is <1; its critical root is smaller. Conversely at a critical root s, the powers of the masses are a feasible vector and their powers of order 1/s sum to 1, so 1/s≤d(Q). Single-vertex and single-color templates are immediate.

**Class-wide extremal limit (including the lower limit).** For fixed prime H with `|V(H)| ≥ 3`, put `h(Q)=max(α(Q),ω(Q))` and `c_*=inf_{Q:H-free, |Q|≥2} log h(Q)/log |Q|`. This infimum equals the asymptotic liminf finite exponent: the inequality in one direction is immediate, and the lexicographic powers of each Q stay H-free, have `|Q|^L` vertices, and have homogeneous maximum exactly `h(Q)^L`. Indeed, primeness makes any induced H in a substitution either lie in one module or use distinct modules only. Each monochromatic maximum multiplies because the occupied first-level cells form a homogeneous subset, and a largest such subset can be filled with maximum homogeneous sets of the same sign.

Write `I_k = inf_{t_ind(H,W)=0} q_k(W)`. Then in the extended real sense
$$
\lim_{k\to\infty}\frac{-\log I_k}{k\log k}=\frac1{c_*}-1.
$$
If `c_*>0`, take `m=ceil(k^{1/c_*})`. Every actual m-vertex sample from an H-free graphon is H-free almost surely and has a homogeneous k-set. Counting the k-subsets gives `I_k≥1/binom(m,k)`, hence the upper limit is at most `1/c_*-1` by `binom(m,k)≤(em/k)^k`. For the opposite inequality, fix any qualifying finite Q on N vertices and use its **uniform** stationary lexicographic graphon. It is H-free: sampled infinite words are distinct almost surely, and any finite sample is decided by some finite prefix, which embeds in a lexicographic power. For a sign whose maximum homogeneous first-level set is `h_σ≥2`, the critical root is `s_σ=log h_σ/log N`; a sign with `h_σ=1` contributes zero for `k≥2`. The two sign estimates above therefore give the coefficient `log N/log h(Q)-1` for this single graphon, with a genuine limit. Since `I_k≤q_k(W_Q)` for every k, the lower limit of the extremal coefficient is at least this value for every Q. Taking the supremum proves the claim, also when `c_*=0`. Uniform stationary templates suffice for this class-wide limit; nonuniform weights remain relevant to the optimal exponent of a fixed template. This is a characterization, not a proof of finiteness of the limit.

A uniform bound on d(Q) for arbitrary prime-H-free templates remains exactly the unresolved input. This addendum is a numerical characterization, not a purported new EH proof.

**First open implications.** Obtain a hierarchy with polynomial Γ-cost and the true measured error (A), or use exact H-exclusion in the near-random-free minimizer to force (G) (equivalently the uniform EH-scale moment). The fractional-neighborhood lemma reduces much of the hard extremal problem to random-free structure; the nonlinear tests rule out particular configurations but do not yet manufacture that structure. General EH remains OPEN.
