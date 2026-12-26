# R90 CP06 — Rank-light Hall lifts to genuine per-row original compatible packet hull
Proved (audit lane, coordinator checked finite LP and integration). Stronger than CP04 independent price arcs; does not force m-native arc caps.

Use CP04 hypotheses and actual Λ on pair rows s=(r,x), genuine D_s, original θ, δθ and cθ. For each s let Q_s be downward closure of conv{(u_z/u_x)1_{z∈J}: J actual stable subset of D_s}, intersect {p≥0, Σ_z p_z≤1}. Thus for every p∈Q_s there exists a distribution of actual stable packets inside this SAME private stock whose normalized old weighted incidence dominates p. Downward closure means coordinatewise truncation is allowed; Q_s is compact convex. Maximize Σ_s Λ_s |p_s| subject to p_s∈Q_s and Σ_s Λ_s p_s(z)≤cθ(z) for every physical z. Exact finite convex LP dual is
 min_{0≤f_z≤1} [Σ_z cθ(z) f_z + Σ_s Λ_s h_s(f)],
 h_s(f)=max_{p∈Q_s} Σ_z (1−f_z)p_z.
LP follows by finite polytope representation and ordinary LP duality. Dual multiplies receiver constraints by nonnegative f; can clip f>1 to 1 without increasing objective since downward closure lets optimizer set those coordinates zero. All source rows physical.

For f∈[0,1]^V define actual threshold Z_t={z:f_z>t}, t∈[0,1]. For any fixed s with α_u(D_s\Z_t)>θu_x, choose a real stable witness in D_s\Z_t of rank exceeding θu_x, and scale its incidence down to total θ≤1 (valid Q_s). It supplies h_s(f)≥θ(1−t). The set of good threshold t is an upper interval since Z_t decreases, hence h_s(f)≥θ∫_0^1 1_{good(s,t)}dt (taking boundary limits if needed). CP04 rank-light Hall gives Λ{not good at t}≤δθ+cθ(Z_t). Integrate:
 Σ_s Λ_s h_s(f)≥θ(a−δθ−∫ cθ(Z_t)dt)=θ(a−δθ−cθ·f).
Dual objective at least θ(a−δθ)+(1−θ)cθ·f≥θ(a−δθ). Therefore a true receiver-capped sublaw with row packet-hull representation has mass≥θ(a−δθ). This is a genuine stronger realization than per-coordinate old-price cap (each p_z≤u_z/u_x but joint support constraints reflect real stable packets). Mirror clique proof with v.

Transpose same pair law, use min row masses; scale each p row down to retained mass (downward hull property), choose two actual private witnesses conditional on SAME physical pair, all distinct by sign. Each arm's weighted source row representation still belongs to original compatible packet hull on its actual exclusive stock; both old receiver caps unchanged. Loss O(√s)a under CP04 hard choices, exterior cap O(√s)m. For arbitrary ancient bins keep actual absolute cap multipliers when mixing. No claim that two whole row packets are mutually compatible, or that selected witnesses meet every further required chord.

## Remaining native issue
The row packet law is normalized by old source u_x, not by original receiver m_z. CP05 explicit sparse fixed-m Nash fixture still satisfies this stronger row hull (a singleton high-price witness is a true compatible packet), yet native arc total tiny. Thus CP06 provides a new exact input for CP02 original payer / rank-sharing but cannot invoke CP35 native route contradiction alone. Need genuine global positive-score/hereditary structure to force a real native return or a different original contradiction. No R64 import.
