# R72 CP18 — original-price invoice for arbitrary correlated cell selection

Late Rank result improving C16 with a direct integrated log repair, removing bad-label thresholds. Same old R35 optimizer, γ=1/2 floor packets of CP15. This is a general test on actual partition and selection law, not universal extraction.

Partition V into proper actual cells C_i, q_i=m(C_i), eligible E. Pick ANY random subset of eligible cells with inclusion probabilities b_i>0 and pair inclusion b_ij. Independently sample floor-optimal packets as CP15 §1 on each cell before selection, at γ=1/2, with actual inclusion m_x/(2q_i a_x)≤m_x/(q_i u_x), and g_i=E_{m_C}log(a/u)≥0. Define Δ_ij=Σ_{x∈C_i,y∈C_j,xy positive}m_xm_y/max(u_x,u_y), actual unordered cross native cost. Initial selected inclusion f0_x=b_i m_x/(2q_i a_x). Delete a smaller-u endpoint of every actual cross positive conflict; fS survivor inclusion, d=f0−fS≥0. Actual loss satisfies
Σ u_x d_x≤Σ_{i<j∈E} [b_ij/(q_iq_j)]Δ_ij.
This follows from genuine local packet independence before arbitrary correlated selection (selection independent of local packet draws), and each endpoint deletion only once. If selection depends on packet draws, this receipt is not presumed.

Let r=m/u old saturated witness inclusion. Actual half-half mixture f=(r+fS)/2 with feasible stable witness law, ideal comparison vector f*=(r+f0)/2. Both ratios f/r,f*/r≥1/2, so log(f*/r)−log(f/r)≤2(f*−f)/r=d/r pointwise (log derivative bound). Weighted integrated loss ≤Σu d. On eligible x, log(f*/r)≥log(b_i/q_i)−log(a_x/u_x)−log4; outside E, ≥−log2. As in CP15, sum eligible q_i g_i≤tH(q)−η from actual proper comparisons. Global original witness Jensen E log(f/r)≤0. Combining, all actual partitions and selection probabilities must satisfy

Σ_{i∈E} q_i log(b_i/q_i) ≤ tH(q)+log4−η+Σ_{i<j∈E} (b_ij/(q_iq_j)) Δ_ij.          (C18)

This is the desired nonlinear original-price selection test for arbitrary correlated subsets, no nominal graph, min-cell age, or individual bad-label mass estimate. Exact repair on original physical vertices; no unproved common marginal coupling. In CP16 selection (independent nominal local minima plus common dummy W), b_i/q_i≥1/(2W) for eligible and b_ij/(q_iq_j)≤2/W² on nonadjacent pairs, zero on adjacent. Thus eligible mass b must satisfy b log(1/(2W))≤tH(q)+log4−η+2Δ/W². Directly recovers the approximate code result, with quantified coverage instead of thresholding. Need construct a violating selection from arbitrary cyclic incompatibility; this is not supplied by an individual pairwise maxflow or its common unaries.

Late handoff: C18 may allow Tomon blockades of variable lengths by using cell-selection probabilities tuned to genuine cross native errors instead of a uniform W and global error threshold. No such universal choice proved. R72 final remains PARTIAL.
