# Dot-1 Round 41 — charge the same two-thin receipt, not a surrogate source

**PARTIAL.** The full fixed-bank return for arbitrary original optimizers remains open. This round gives strict original-price exclusions in concrete energy/degree-consumption regimes, rather than a universal return theorem. All cuts below use the original physical carrier, `μ,u,v,π,p,s,ξ,η`, and the one original receipt. No new optimizer is selected.

Inputs at start: Dot-1 d3f005b; Dot-2 60f1b4f; Dot-3 3c3fb935776d12b270802b0220f8958cfaad08cc; Astra 56fa40b. Use [Round 40 §7](dot1-round40-original-rank-closure.md) only under its stated qualifying fixed two-thin / tiny-J / actual first U-return hypotheses. The original owner is in [Astra comparison (2)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/56fa40b5868f6d734115c2f08eca4e3cd4695d16/proofs/astra-round35-strict-overlap-full-optimization.md). Write t=s+ξ, λ=s/ξ.

## 1. Direct cold toll on the actual receipt, with no second packet trim

Let T be the genuine physical first-receipt stock, and use the exact decoder construction on each nonnegligible losing direction of T separately. Choose the losing direction once per actual x before decoding; real disjoint surviving stocks Y_i are still disjoint. Their actual retained marker stocks S_i are in the original marker banks, outside T. Set w_i=μ(Y_i)>0, w=Σw_i, a_i=α_u(S_i), and suppose the decoder has proved
```
 d_i = sup_{x in S_i} sum_{y in N(x) intersect Y_i} μ_y/u_y .
```
When two-thin arguments apply with superpolynomially small j, d_i can be taken below an arbitrarily fixed inverse power; almost all relative μ-mass of the qualifying broad assigned direction survives. This does NOT mean both directions are broad. Any negligible branch stays in the remainder.

For each i take one genuine maximum old stable I_i in S_i. Define h_i(y)=min(1,u(I_i∩N(y))/u_y) for y in Y_i. Its average on the original conditional μ_{Y_i} is at most e_i=a_i d_i/w_i by summation over the actual marker witnesses. For any stable packet K in Y_i, delete for each y the cheaper of y and its true I_i-neighbors, accounting for the union of deletions, to obtain
```
 sum_{y in K} u_y(1-h_i(y)) <= 1-a_i.
```
Thus for any 0<=b<1 the old stable trial price u_y(1-b h_i(y))/(1-b a_i) is actually feasible on the WHOLE Y_i. The original clique price is unchanged. The logarithm chord and optimization in b give G_i>=D_Ber^-(e_i||a_i), where the one-sided divergence is ordinary Bernoulli KL if 0<=e_i<a_i<1 and zero for e_i>=a_i. The boundary cases follow by limits; if a_i=1, every y has h_i(y)=1 since the singleton y is a true stable packet, so e_i<1 would itself contradict feasibility. This proof assumes no lower bound on individual marker prices and needs no extra packet trim of the receipt.

Put R=V\⋃Y_i. Summing the exact original score test using μ conditioned on each true part, including ONE actual remainder, cancels π exactly. If each nonempty part is proper (as it is when the selected receipts do not cover the owner as one part), absence in the decoder regime therefore implies
```
 Σ_i w_i D_Ber^-(e_i||a_i) + η
   <= s H((w_i)_i,1-w) + ξ Σ_{all parts Z} μ(Z) log(p y_Z(μ_Z))
   <= t H((w_i)_i,1-w).                                      (P)
```
A local alternative keeps the active concentration by omitting the remainder comparison: the right side is then Σ_i [s w_i log(1/w_i)+ξ w_i log(p y_i)]+ξ(w−π(⋃Y_i)), and η on the left becomes η w. When the (at most two) retained classes' relative widths are q_i=w_i/w, (P) gives
```
 Σ_i q_i D_Ber^-(e_i||a_i) <= t[log(1/w)+1+H((q_i)_i)] − η/w.
```
This is a full original-price necessary test with no double per-history decoder charge. Strict violation on the true classes excludes the tiny-J branch for those pinned banks.

## 2. A real exclusion criterion from marker-side average degree / common-wing consumption

The following uses [Dot-3 3c3fb93, original tilted energy](https://github.com/redlydi/Erdos-Hajnal-Research/blob/3c3fb935776d12b270802b0220f8958cfaad08cc/notes/dot3-round48-ultra-rank-and-decomposition.md). For clarity, write E_+(S)=Σ_{x in S}μ_x²+Σ_{unordered actual positive edges in S}μ_x μ_y, including atom contributions once. If s_i=μ(S_i), define the OLD internal average scale D_i=2p E_+(S_i)/s_i. Then
```
 a_i >= e^(η−ξ) s_i^t / [(1+λ/2) D_i]^ξ.                   (M)
```
To verify, optimize only a constant scalar trial on the **actual** marker stock: the feasible stable weight is u/a_i, and the feasible clique price is v exp(−ξp θ_x). On each actual subset F of S_i apply original (2) to conditional μ_F and restrict both prices literally. The active terms cancel and yield
```
 p y_F(μ_F) >= e^(η/ξ−1) μ(F)^λ a_i^(−1/ξ).
```
In the sparse sign on F the defining maximum closed row / atom is at least this lower radius. Delete such a maximizing actual label and charge its atom square plus all surviving incident positive pairs. Its cost is at least μ_x μ(F)^{1+λ} e^(η/ξ−1)a_i^(−1/ξ)/p. Sum over the genuine peeling, using the integral of z^{1+λ} over removed mass. This is exactly E_+(S_i) and rearranges to (M). No selected set's radius estimate has been transferred to another carrier.

Substituting (M) into (P) (use a fixed small upper bound on e_i, since a_i<=1) gives a sufficient original-price EXCLUSION of superpolynomially small j on the fixed slice. The substitution is monotone: D_Ber^-(e||a) increases with a and decreases with e on e<a. If the RHS of (M) exceeds 1 then the marker stock already violates the original comparison. Unlike a max-degree test this sees an exponential improvement of the true marker mean positive energy even when rare high rows exist.

A concrete physical way to force small D_i is actual near-saturation by the shared U. The qualifying two-thin guards are outside U and all have μ(N(g)∩U)>=μ(U)−ε0. Thus there is at most Δ/p internal mass in either whole marker bank row, with Δ=1−p μ(U)+p ε0≥0 under the original open-degree cap. Counting unordered internal edges gives D_i<=Δ+2pM; this whole-bank bound survives ANY retained marker subset without reweighting its row. More generally the same proof applies to any one verified external positive footprint using that much of EACH tested marker row.

**Quantitative hard-scale example.** Suppose s_i^t→e^{-1} for each nonnegligible chosen losing bank, w^t→e^{-1}, and the tiny defect yields e_i→0. If for some fixed b>log(e−1) one has D_i<=exp(−b/ξ) on every nonnegligible chosen marker direction, then each corresponding old a_i>=exp(b−1−o(1)) by (M). For b>1 this is impossible already; otherwise the weighted divergence in (P) has liminf >1, while its allowed upper bound has limsup <=1. Directions whose receipt proportion goes to zero can be assigned to remainder: this keeps w^t→e^{-1}; the strict margin on the surviving directions is unchanged. Consequently the tiny-J branch is actually excluded in this regime. For μ(U) within the stated exponential deficit of the ambient maximum this criterion is attained directly, with ε0 and the atoms suitably smaller. More generally in this hard-scale regime, failure forces excess INTERNAL marker energy: at least one losing marker stock with nonnegligible receipt fraction must have D_i above exp(−[log(e−1)+o(1)]/ξ), unless one of the decoder or scale premises fails. When ξ/t→1, a proportionately mixed internal marker would have D_i on scale s_i≈exp(−1/t); the needed energy concentration is a genuinely larger old scale. No theorem currently forces the favorable internal-energy inequality on all pinned two-thin slices.

## 3. Transport across the actual partition: exactly what the old-u cut removes

For any real private-first-reach edge law γ_i from S_i to the old owner, with source dominated by τ_i on that fixed marker stock and true old pointwise cap L τ_i(s) μ_z/max(u_s,u_z), the actual mass landing in the SAME color Y_i is <=L d_i. This follows by the stronger 1/u_z bound, with no division by an ultralight marker price. For an original untrimmed source, add the exact mass lost to the source-tail restriction. For any longer true record law dominated on its s,z projection by that cap, the SAME event has the same bound without counting anything twice.

In particular if almost all of the private first-reach z marginal is in this same receipt, almost all such positive paths must first land in the opposite color, or elsewhere outside the retained union. If their final x is in the designated color Y_i, the intermediate return z→x then uses the actual cross-color interface. Its mass is bounded by the REAL return projection of those records (or an original cap on that projection), not by independently picked successful arms. This is the precise point a closing proof must pay. The standard old optimizer has not yet been shown to put each private first-reach inside the common receipt, or to make the crossed return cheap enough for contradiction. Neither the old direct marker cut nor a matching of unrelated signs establishes that.

## 4. Check and status

Supplementary finite check: 3,600 combinations of original incumbent income a, covariance e and damping b satisfy the Bernoulli chord/optimization inequality by direct evaluation; the threshold log(e−1)=0.5413248546 gives exp(log(e−1)−1)=1−1/e. These verify arithmetic only. The original-price comparisons, physical peeling and proved decoder are the actual arguments. No Lean compilation.

**PARTIAL.** A fixed qualifying two-thin slice has a real strict exclusion under the explicit shared-footprint / average-marker-energy condition. The general marker-to-private-reach transfer and strict overlap remain OPEN, hence no complete EH proof.
