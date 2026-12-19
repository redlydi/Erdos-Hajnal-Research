# Direct attempt: missing rooted splits, trace entropy, and exact cuts

**OPEN: unrestricted Erdős–Hajnal.** The direct attempt below uses a fixed forbidden H to constrain all traces in a genuine fibre. It identifies exactly what a balanced-probe or many-core proof would need to force. It does not show that arbitrary minimally excluded H supplies that input.

Throughout, G has n vertices and exact product inheritance P(G[W])/P(G)≥(|W|/n)^s for all nonempty W, where P=αω and 0<s≤1. This implies separate lower bounds for the two ranks' ratios, by monotonicity of the other rank. Write y=(1+Δ)/n in the sparse orientation.

## 1. PROVEN: failure of one rooted split costs entropy against the entire reservoir

Fix an actual induced tuple q. Let U be a disjoint bank of identical traces to q, of width w=|U|/n, and R an actual disjoint reservoir of allowable additional roots. Consider an extension by two vertices u,v in U and one z in R. The required uv bit is ε∈{0,1}; z must distinguish u and v. The two orientations of the distinguishing pair are interchangeable because u,v have the same old trace. If R has one exact trace to q, this is a fixed induced pattern. More generally the following conclusion requires only absence of the specified split for **every** z in the supplied R (not stated for a union of unrelated reservoirs unless the split is known absent on each).

If the split does not occur, set t(u)=N(u)∩R and partition U into actual full-trace cells C_i. Different cells interact entirely in sign 1−ε: otherwise a vertex of the symmetric difference distinguishes the endpoints of a wrong-sign pair. Each cell is an exact module relative to U∪R (uniform to R and to every other class in U). Adding the appropriate homogeneous invariant across the cells yields
$$
\sum_i (|C_i|/n)^s\le 1.
$$
This strengthens a single large homogeneous module to a normalized weight constraint for the **whole** partition. For p_i=|C_i|/|U| and s<1, Jensen gives true Shannon entropy in natural logs
$$
H(t(\mathbf U))= \sum_i p_i\log(1/p_i)
\le (1-s)^{-1}\log\sum_i p_i^s\le \frac{s}{1-s}\log(1/w),
$$
where \mathbf U is uniform in U. It bounds every finite adaptive decision tree whose probes ask adjacency of the current hidden vertex to any real vertex of R. The transcript is a deterministic function of the full trace; by the entropy chain rule the sum over visited nodes of reach mass times the binary entropies is at most this bound. In particular any rule that supplies a δ-balanced probe at every visited node until depth L forces success of the original split once L h_2(δ)>s log(1/w)/(1-s). Adaptive queries do not have to repeat the same ordered list across branches.

There is an alternative non-entropy formulation. For any width t0, the union of cells of width ≤t0 has width at most t0^(1−s), since Σ b_i ≤ t0^(1−s)Σ b_i^s on those cells. In the sparse tilted setting, if w≥y^D, use t0=y^(D+b) for any fixed b>0. All but a relative fraction y^(b−s(D+b)) of U are covered by at most y^(−s(D+b)) exact full-trace cells, each of width ≥t0. Thus a failed split cannot generate a polynomial number of sizeable distinct trace types in that one bank. There is no assumption of independence across tested vertices of R.

**Where this is a direct contradiction.** If R omits O(y^a)n ambient vertices for some fixed a>0 and w≥y^D, every class is anticomplete to R minus at most yn vertices (any one representative has degree ≤yn). Hence every class width is ≤[O(s(y+y^a))]^(1/s), by inherited stability of this near-full pure pair. Then the preceding small-cell estimate forces w to be smaller than every fixed power of y as s→0, contradiction. This recovers the open-ended near-full branch by an entropy calculation, not by treating different roots as independent. It does NOT apply when R is a narrow positive-trace bank: exact uniformity to R can exist without paying the inherited rank. In the actual minimum-edge-count fixed-H setup, a pure pair at polynomial widths only gives s log(1/y) bounded *below*, as recorded in [round 3 §5](dot1-general-eh-round-03-core-moments.md#5-verified-cross-team-constraint-on-a-prospective-scale-regime); one cannot silently suppose it small.

## 2. PROVEN: robust version with paid covers, not just error density

Use any finite signature partition of U, possibly formed by fewer probes and not exact. For each distinct pair of cells choose a vertex cover of the unwanted sign graph between them (ordinary edges if the desired cross sign is zero, or ordinary nonedges if it is one). For each i let L_i be the sum of cover vertices in cell i over all partners divided by |C_i|. Then
$$
\sum_i (|C_i|/(2n))^s (1-2L_i)_+\le 1.
$$
To prove it discard cells with L_i≥1/2. For each remaining cell, inheritance guarantees an induced stable set of size t_i=ceil(A(|C_i|/(2n))^s) in every half-cell if the desired sign is zero (cliques and ω for desired sign one). Pack disjoint t_i-sets until at least half of C_i is covered and draw a uniform one. Each vertex is drawn with probability at most 2t_i/|C_i|. Delete the sampled hits of the chosen covers. The surviving sets glue in the correct sign, and their expected total size is at least Σ t_i(1−2L_i). Divide by the ambient homogeneous rank. Thus the loss is paid in actual vertex-cover load; a small edge density without a cover or suitable rank information does not prove this bound's hypothesis. This formulation is also compatible with exact transcript classes when approximate trace information comes from sampled probes.

## 3. PROVEN: opposite split constraints force a uniform cell by a deterministic two-probe principle

Let the same U have two external trace maps a,b (e.g. to two independently pinned, genuine reservoirs). Suppose an edge of G[U] can differ in a only on at most an \varepsilon_a fraction of ordered pairs in U², and a distinct nonedge can differ in b only on at most \varepsilon_b. Put δ=\varepsilon_a+\varepsilon_b. Any pair differing in BOTH maps is then among those exceptions, so its ordered probability is at most δ. One of the two trace maps has a fibre of mass at least 1−δ−sqrt(δ/2). Indeed choose u0 whose probability of double disagreement is ≤δ. All but δ mass is in the row a=a(u0) or the column b=b(u0). If neither map has a fibre of mass 1−e, the two disjoint arms of that row/column have mass ≥e−δ each, and oppositely chosen arms always double-disagree. Hence δ≥2(e−δ)^2. In the exact case either all of U shares one a-trace or all shares one b-trace. That large fibre gives a genuine pure pair to at least half of its indicated R (or the near-full negative part when R itself is near-full in the sparse orientation).

**Genuine gap.** A single forbidden H does not automatically give both opposite split rules on the SAME U with compatible pre-pinned labels. Flipping only the internal sign of the role pair while fixing every other bit changes the edge count, so these two rooted extensions cannot both be isomorphic to H under that fixed specification. Any use of the two-map principle requires distinct anchored contexts and a proof that the SAME physical U satisfies both restrictions. Moreover on a narrow positive reservoir, a large fibre can coexist with the full tilt (§3 of the previous [heterogeneous-trace obstruction](dot1-general-eh-heterogeneous-obstruction.md)); a pure cut there is not necessarily a rank contradiction.

**Direct route tried:** freeze a true edge-flipped pattern H−uv and use it to create exact trace reservoirs; then try to obtain enough balanced probes, or opposite constraints on those same fibres, to force a desired role. The exact pure pair from edge extremality provides one pair of cells, but not these two joint conditions. The reduction above neither forces a balanced tree on a polynomial-width positive reservoir nor makes two separately selected core contexts agree. This is the point where the direct closure attempt stops. No full proof or Lean formalization.
