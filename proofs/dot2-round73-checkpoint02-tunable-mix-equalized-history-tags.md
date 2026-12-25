# R73 CP02 — tunable global witness mix and exact small-coverage history comparisons

Synthesis of R73 CP01 and R72 CP18 to attack Tomon blockades with tiny coverage, without whole-owner constant loss. All physical labels/prices are original.

## 1. Tunable two-price form

In CP01 use lower floor γ_c w^c, 0<γ_c<1, and mix survivor with old saturated witness with fraction ζ_c∈(0,1) of survivor (old fraction 1−ζ_c). Let e_c=Σ_{i∈E_c}q_i, the actual mixture mass of eligible tags. KKT gives local packet inclusion (1−γ_c)ρ_i/a_i^c ≤[(1−γ_c)/γ_c]ρ_i/w^c. Expected physical deletion cost at old prices is ≤[(1−γ_c)/γ_c]^2 Σ_{i<j} b_ij C_ij^c, including equality as in CP01. In the ideal mixture f*/r and true f/r both ratios≥1−ζ_c, so log loss≤[ζ_c/(1−ζ_c)](f0−fS)/r pointwise. For the posterior Jensen step, eligible bracket≥ζ_c(1−γ_c)(b_i/q_i) w/a_i, ineligible bracket=1−ζ_c. Local combined log gains remain bounded by the same B of CP01. Therefore the exact necessary comparison is
Σ_c Σ_{i∈E_c}q_i log(b_i^c/q_i)
≤ B + Σ_c [e_c log(1/[ζ_c(1−γ_c)])+(1−e_c)log(1/(1−ζ_c))]
+ Σ_c [ζ_c/(1−ζ_c)] [(1−γ_c)/γ_c]^2 Σ_{i<j} b_ij^c C_ij^c.          (T73)

All signs simultaneous in the original comparison; for one sign omit the other summands and use its old price. This is important when selected tag mass is arbitrarily tiny: choosing ζ=e yields entropy h_bin(e)+e log(1/(1−γ)), rather than a fixed log4 loss. No assertion that this choice always optimal.

## 2. Equalized stochastic tags on true disjoint physical stocks

Let D_1,...,D_k be pairwise disjoint actual stocks, m(D_i)=r_i≥r>0, k r=b<1. Set q_i=r, ρ_i=m_{D_i}, and complement weight q_*=1−b, prior ρ_*=(m−Σ_i r ρ_i)/(1−b). This is an exact stochastic partition of original m, even if r is smaller than every individual atom in some D_i. No physical splitting or cloned output labels; complement may overlap selected tags, but is NOT selected in this witness. Original references satisfy
I=Σ q_i KL(ρ_i||m) ≤Σ_i r log(1/r_i)+(1−b)log(1/(1−b)),
and the same upper bound for Σ q_i log(p y_i) by actual sparse original radius and max atom (ρ_i≤m/r_i and ρ_*≤m/(1−b)). Therefore B≤t[b log(1/r)+(1−b)log(1/(1−b))] (dropping favorable η).
Select ALL k tags for stable witness, not the complement. Use γ fixed, ζ=b in T73, so after subtracting the binary mix costs and dividing by b obtain
log k ≤ t[log(1/r)+1] + log(1/(1−γ))+1
+ ((1−γ)/γ)^2/(1−b) Σ_{i<j} Δ_ij/(r_i r_j),          (E73)
where Δ_ij is the original actual native wrong-red cost summed over D_i×D_j with base m. We used (1−b)log(1/(1−b))≤b. Same proof for clique with actual negative charges. The selected stock priors are not replaced by priors on abstract tags; only the total tag mass is throttled.

A more flexible variant with selecting each eligible tag independently at probability β (or using correlated subset and counting its exact pair probabilities): log k becomes log(kβ), and the cross error term multiplied by β². In particular selection law can tune the entropy/information tradeoff at actual error scale.

## 3. What this does for CP13

For Tomon anticomplete stocks of relative width≥k^-1/c0 of a real broad core C, choose r= m(C) k^-1/c0 /2 (reducing further if needed to ensure b<1). Then log(1/r)≤O(log p)+(1/c0)log k for polynomial-broad C. E73 pays arbitrarily small *coverage* at the right entropy scale, and if Σ Δ_ij/(r_i r_j) is sufficiently smaller than log k for large k, yields strict old-score violation (provided log k dominates t log p). The difficult issue remains actual native error normalized by the possibly arbitrarily tiny r_i r_j. A global bound Δ≤p^-A alone does NOT give that ratio for superpolynomial k. CP13's exact zero-error old relative-critical rank proof applies even when t log p large or k small; E73 is a different tunable quantitative receipt, not a proof of robust comparability for arbitrary fixed ports.

Next: derive a weighted conditional/block selection theorem that meets the actual error conditions, or use large normalized native errors to obtain a genuine full-face mixed-sign defect on the SAME fixed history.
