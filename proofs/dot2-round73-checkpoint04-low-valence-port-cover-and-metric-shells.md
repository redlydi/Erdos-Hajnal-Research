# R73 CP04 — actual sparse nominal support with bounded chromatic complexity; metric shell rigidity

Independent Glue direction, extending R72 CP17 beyond globally synchronized codes. These are true original rank consequences, not general cyclic compatibility.

## 1. No sparse exact polynomial-chromatic port atlas even at unbounded atom age

In R35 let T have original mass b≥p^-a, any fixed a<1. Partition actual T into ANY finite number of nonempty physical cells C_i, mass q_i. Suppose nominal simple graph J on these cells contains EVERY actual red cross-cell adjacency (no claim it is an actual induced graph), and its closed row mass w_i=Σ_{j∈N_J[i]}q_j≤A/p for fixed A≥1. Suppose χ(J)≤p^B (in particular max degree≤p^B−1 suffices). No assumption on minimum q_i or total number of cells. Then these hypotheses are impossible in sufficiently hard R35.

Proof. Each independent family of actual cells in J is literally anticomplete, so union their actual old stable maxima has weight≤1. Proper comparison gives α_u(C_i)≥K q_i^s, K=e^-ξ p^-ξ. Color J; sum over color classes yields Σ_i q_i^s≤χ(J)/K. For L>B+a+2 fixed, put W=p^-L. Total thin cell mass ≤W^(1−s)Σq_i^s≤p^{-L(1−s)+B}/K=o(p^-a), so heavy mass≥b/2. Independently sample actual cell clocks at rates q_i and select local minima under J (an independent family), each with probability exactly q_i/w_i. Union their true old stable maxima. Its expected weight ≥K Σ q_i^(1+s)/w_i≥(K p/A) W^s b/2→∞, strict contradiction to old α(V)≤1. No edge edits, no rank normalization after restricting T, no bound on code count. Also quantitatively without chromatic condition one still has Σ q_i^(1+s)/w_i≤1/K, forcing high entropy of any exact sparse refined-cell system.

**Application.** Any broad complete-port physical code atlas refined jointly so every cell has polynomially many partner cells total (including actual within-token partners, if these are represented as nominal edges), and genuine closed neighbor masses≤A/p, is impossible, even if pair-specific permutations have nontrivial holonomy or giant connected orbit. The hypothesis on refined valence (or χ) is substantive. Pairwise rectangular interfaces do NOT automatically bound refined degree, and within-token cross-cell edges may be arbitrary. Do not silently drop them. If joint-refinement cells have superpolynomial valence the result doesn't automatically apply; that is the new structural target.

## 2. Metric shells of actual intertoken positive graph

Under the true token assumptions of R72 CP17, let P retain only real positive edges between distinct actual tokens. For any integer function f on physical vertices with |f(x)−f(y)|≤1 along actual P edges (e.g. actual distance to a nonempty source set within a component, assign other components any fixed values), fix W=p^-c, 0<c<1. Let S be union of levels f^{-1}(j) having original mass≤W, and b=m(S). Choose parity of levels retaining at least b/2. Distinct retained levels have no intertoken positive edge; group whole retained levels into bins of mass≤2W, ≤1+ceil(1/W) bins; consequently across distinct token AND bin true positive edges absent. Fractional matching of token×bin cells from CP17 gives
1≥K/(4W) (b/2)^(1+s) [n(1+ceil(1/W))]^-s.
Thus b≤2[4W K^-1 (n(1+ceil(1/W)))^s]^(1/(1+s))=p^{-c+o(1)}.
No claim level index bounded by p^c, only that at most p^c levels of mass>p^-c carry almost all actual mass. This is true for every real distance labeling, with no age condition. A giant orbit can have distant giant shells or internal bottlenecks; short signed returns not yet forced.

## 3. Age-adaptive full metric growth

For the REAL original positive graph (not nominal token graph), write B_r(x) actual closed radius-r ball. For any θ∈(0,1), integer r≥0, old rank floor α_u(S)≥K m(S)^s on all actual S gives
m({x:m(B_{2r+1}(x))< θ K m(B_r(x))^s})≤θ.
Indeed greedily choose a maximal set of such bad centers mutually dist>2r+1. Their radius-r balls literally anticomplete and disjoint, so Σ K m(B_r)^s≤1; their enlarged radius-(2r+1) balls cover all bad centers, giving mass<θ. Full V floor harmless since α(V)=1. Iterate r_0=0,r_{j+1}=2r_j+1 on the intersection of good center events (mass≥1−Jθ) to get
m(B_{2^J−1}(x))≥(θK)^{(1−s^J)/(1−s)} m_x^{s^J}.
This is original-price atom-adaptive finite-depth growth, not a polynomial p lower bound for arbitrarily ancient m_x. Nor can full-graph paths substitute for designated intertoken paths/required edges. Useful as a measured actual growth certificate to combine with short-cycle extraction if appropriate closure signs appear.

Remaining universal gap: force polynomial complexity of actual compatible port refinement OR one original-price paid mixed-sign defect that breaks the required no-short-return obstruction. Neither giant orbit, thin-shell exclusion, nor full-graph growth guarantees the prescribed signed cycle.
