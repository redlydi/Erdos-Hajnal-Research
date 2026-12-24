# R62 — Heterogeneous opposite-price Hölder gate and adaptive packet-tail dual

PARTIAL. Pin worker, root. Direct true banks and no mean-field independence. This improves the R62 deterministic packet cut bound without any cardinal-profile Markov threshold.

For actual disjoint X,Y, priors σ,τ, any actual disjoint partition X=⊔C_j with genuine positive opposite feasible β_j on each C_j, put
    Q=Σ_j |C_j|^c Y_Cj^xi [Σ_{x∈C_j}(σ_x/(w_xβ_j(x)))^(1/(1−s))]^(1−s).
Use only literal partition, no overlapping budget sum. For deterministic actual receiver packet subset S old weight h<1, r_x=Σ_{z∈S:e}min(1,w_z/w_x). Exact globally feasible mask w'=w(1−r)_+/(1−h). Proper ORIGINAL absolute power on each actual C_j with β_j:
    Σ_{C_j}(w'_x β_j(x))^(1/s) ≤ |C_j|^(c/s) Y_Cj^(xi/s).
This is original Gibbs score comparison (C_j proper since X,Y disjoint); stationarity cancels original m. Hölder with exponents 1/s and 1/(1−s) gives
    Σ_X σ_x (1−r_x)_+/(1−h) ≤ Q.
For h=0, Q≥1. Thus true per-packet Hall cut available Σσ min(1,r_x) ≥1−(1−h)Q, row deficiency ≤min(h,(1−h)(Q−1))≤δ=1−1/Q. For h=1 actual closed Hall singleton gives zero shortage, consistent. Inf over these real partitions and β allowed; no presumption optimum low.

For actual target packet law J, actual Hall row w_z, col σ_x and literal arc cap σ_x min(1,w_z/w_x) as previous R62. Each actual J yields ≥[w(J)−δ]_+, average:
    G_native≥ E[(w(J)−δ)_+].
If weighted incidence bτ, receiver≤bτ and native cap bστ/maxw; for adaptive actual incidence ρ≤Lτ, receiver≤ρ, native cap Lστ/maxw. This is stronger than b−δ for high target-rank tail. Can scale at most L (and preserve source cap) to get standard native ceiling if L>1. A measured Q≈1 can solve arbitrary ancient age even for tiny b; full optimizer not known to force it. For flat σ nearuniform m, normalized old opposite β, Q is true opposite rank residual against exact proper cardinal/radius floor.

## Exact LP dual for optimized adaptive high-packet tail

Let T_τ(L,δ)=max E_J[(w(J)−δ)_+] over actual packet probabilities on Y with weighted incidence ρ≤Lτ (empty packet allowed). Finite LP exact dual
    T_τ(L,δ)=min_{0≤f≤1}[L Eτ(1−f)+(H_Y(f)−δ)_+],
    H_Y(f)=max_actual J Σ_J w f.
Indeed dual penalty λ≥0 on physical incidence, optimize over packet gives max(0,H_Y((1−λ)_+)−δ) by downward closure of actual packets. Truncate λ≤1 without worsening objective, write f=1−λ. For actual cut levels t∈(0,1),q∈(0,1), lower
    T≥min{L(1−t)q, t inf_{τ(B)≥1−q}rank_w(B)−δ}
when latter positive: consider true f-high stock. Conversely if T<g and g<L, optimal dual has real B={f≥1−sqrt(g/L)} carrying >1−sqrt(g/L) of τ and rank≤(δ+g)/(1−sqrt(g/L)). This follows from L E(1−f)<g and H(f)<δ+g. All target selections actual subsets within original prescribed bank. No equal incidence hypothesis or marginal cross multiplication.

This is exact deterministic Hall and target-tail minimax; failure forces precise high-probability old-rank truncation relative source opposite-price/cardinal residual. It does not show strict contradiction for arbitrary fixed H.
