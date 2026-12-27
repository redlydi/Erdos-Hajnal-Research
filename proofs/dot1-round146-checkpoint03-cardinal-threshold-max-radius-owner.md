# R146 CP03 — cardinal-threshold max-radius owner, uniform hereditary degree and price floors

**PROVED independent optimizer reduction.** Parent 8d8ff0af5b340ea6c6a431dd993586d274acddb5, bypass lane plus coordinator exact deletion algebra, size and p-hardness. No transfer to R35. Dot3 fb0aead4b8c2599fb1b731983e1f570b40785e39 R291, Dot2 525a3c4e28bb4f3ab82fbf4f625e2a852a7f54ee, Astra main 5fc24a5cfca968db4c0cf05554d88ad79b26578a. Significant improvement over R145 slow sparse new owner: actual uniform degree lower floor at actual radius while marginal and cardinal measures remain close.

Assume fixed minimal bad H. Set s→0, δ=ξ/s→0, ε→0 with ε/δ→0 (e.g. δ=s^{1/2}, ε=s), κ=s(1−ε), σ=s−κ=sε, t=s+ξ. Actual objective on n-vertex graph
 Φ=s H(m)−κ ln n+E_m ln(uv)−ξ ln y_G(m)
with original two rank feasibilities and y=max(max atom,min of max open sign rows). EH failure gives positive owner by uniform trial, since σ>0 and α_card ω_card<n^{σ}. Choose minimum order among positive allowed graphs, full maximize on that graph. All proper allowed graphs/supports Φ≤0. Full m positive (if no positive mass outside support, cardinal penalty smaller on actual restriction, rank feasible, so smaller positive owner). Exact old log-price KKT, original active radius Euler with p=1/y, π_i=p m_i θ_i, ∑π=1:
 s ln1/m_i +ln(uv_i)=η+κ ln n−ξ ln p+ξ(pθ_i−1).    (146.1)

### 1. Uniform lower count comparison and uniform price floor
For T=V\{i}, w=1−m_i, same old feasible prices and normalized prior, y_T≤1/(pw). Euler gives actual
 0≥w Φ(T,m_T;u,v)≥wη+κ w ln[n/(n−1)]+ξ(m_i−π_i)+t w ln w.
Since w ln w≥−m_i,
 κ w ln[n/(n−1)]≤s m_i+ξπ_i.                      (146.2)
Let ℓ=ln[n/(n−1)]. Rearrange:
 n m_i≥(1−ε)nℓ/[1+δ pθ_i+(1−ε)ℓ]
       ≥(1−ε)/[1+δ pθ_i+(1−ε)ℓ].
Substitute into (146.1), use ln(1+x)≤x to cancel actual active-field penalty:
 **uv_i≥e^{η−ξ} p^{-ξ} n^{-σ}(1−ε)^s e^{-κℓ}**,    (146.3)
EVERY original label, independent of atom comparisons. κℓ rather than an unjustified κ/n. Summing (146.2) over ANY actual S, with count fraction c=|S|/n,
 **c≤[(1+(1−ε)ℓ)m(S)+δ π(S)]/(1−ε).**            (146.4)
Hence total variation of original m from ACTUAL uniform count prior ≤O(ε+δ+1/n). No change of old prices or KKT. Most nm_i near1 and typical pθ_i bounded by Markov, so products on measured bulk are common-scale in (146.3), though separate price ratios not fixed.

Size bound without assuming radius: for any feasible prices, products at every distinct pair satisfy uv_i+uv_j≤1 (use whichever compatible rank constrains pair), so at most one product>1/2. Gibbs upper sH+E ln uv≤s ln(1+(n−1)2^{-1/s}). Also −ξ ln y≤ξ ln n. If 2≤n≤2^{1/(2s)}, then Φ≤s ln(1+2^{-1/(2s)})−(κ−ξ)ln n<0 late. n=1 has Φ=0. Thus n>2^{1/(2s)}, so κℓ/ξ=o(1) with stated polynomial δ choice. This also makes count atom 1/n tiny.

### 2. True uniform rank/degree inheritance
Take ANY actual nonempty proper S of count fraction c, actual uniform prior there, normalize old prices by actual old α(S),ω(S). Uniform product floor (146.3) and full proper comparison give
 **α(S)ω(S)≥e^{η−ξ}(1−ε)^s e^{-κℓ} c^σ (p y_{S,unif})^{−ξ}.**  (146.5)
Same for S=V with overall η subtracted on proper score side (weaker lower floor without e^η for full). In particular uniform conditional radius
 **y_{S,unif}≥p^{-1} c^{σ/ξ} exp(−1+(η+s ln(1−ε)−κℓ)/ξ)**
for proper S, hence ≥(ep)^−1 c^{σ/ξ}(1−o(1)) late (η>0 favorable). No arbitrary conditional m-age loss, actual count measure on true physical set. Using weighted Rödl not even needed to show p→∞: ordinary cardinal Rödl on original H-free G gives actual S of fixed positive count fraction with one sign arbitrarily small uniform max row (uniform atoms negligible). If p stayed bounded, choose fixed degree parameter e.g. <1/(4ep_bound), contradict (146.5) since σ/ξ→0. For S=V the weakened full comparison works too. Thus p→∞.

Original sparse red max row bound 1/p, (146.4) gives actual uniform red neighborhood count <=[(1+(1−ε)ℓ)/p+δπ(N(x))]/(1−ε). Fubini Σ m_x π(N(x))=Σ_i π_i m(N(i))≤1/p. For fixed small β>0 trim actual x with π(N(x))>p^{−1+β}/δ; m mass≤δ p^−β, count loss O(ε+δ+1/n) by (146.4). On remaining actual nearwhole count stock, uniform max red degree fraction≤O(p^{-1+β}). Combine greedy stable size ≥c p^{1−β} (for n large; if pn order comparable account +1), and uniform floor (146.3) bounds old compatible cardinal size <=e^ξ p^ξ n^σ (1−ε)^−s e^{κℓ−η}. Thus p^{1−β−ξ}≤O(n^σ), i.e. uniform atom 1/n≤p^{-(1−β−ξ-o(1))/σ}. Actual density scale and genuine cardinal hardness recovered. Ordinary uniform prior is near original m but not a replacement original KKT law; no automatic transfer of conditional estimates.

### 3. Precise remaining obstruction
This owner resolves the **missing actual degree-scale floor of R145 slow sparse alternative** without dropping full old optimization. It uses effective exponent σ≪ξ≪s, but actual entropy costs in arbitrary prior/price changes still coefficient s, not σ. Uniform product floor only gives inverse prices ≤poly(p) n^σ, with n^σ potentially far larger than any power of p. Low-income factor p^-ξ may still be tiny. Need show threshold structure pays ordinary-direct vs native-only seam, or forces old rank/high-income in needed actual role subsets; same-age hidden n^σ can remain. Cannot combine this owner with original R35 old prices or promise full EH. No closure claimed.
