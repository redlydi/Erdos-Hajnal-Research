# R89 CP02 — One reversible original payer law for ALL source histories and packet replacements

**PROVEN.** Strengthens/clarifies Dot3 R230 9f86e7410a08e508017720793b19bf7d1e388b55 exact compatible-payer hull by explicit construction from the SAME saturated Nash witness law. Valid for original R35 at fixed m with no transfer of LOGCARD/ENERGY constants. It also supplies actual conflict records; not yet arbitrary pinned cycle closure.

Fix either sign and original positive feasible price w (u for stable, v for clique). At the log optimum for prior m, there is a law of genuine compatible saturated packets I with w(I)=1 and w_a Pr(a∈I)=m_a, as in R35 §1. Define actual symmetric pair law
 F(a,z)=w_a w_z Pr(a,z∈I),
on compatible pairs allowing equality. Its two marginals equal m by saturated packet normalization. Set K(a,z)=F(a,z)/m_a=w_z Pr(z∈I | a∈I), an exact reversible stochastic kernel on all original labels. In particular K(a,a)=w_a. Unlike generic native flows, F is NOT asserted bounded by product m_a m_z / max(w_a,w_z).

## 1. Universal simultaneous payer, no optimization of a new source price
For ANY physical anchor a, ANY actual sign-compatible random receiver packet J_a (arbitrary dependence on a and supplied physical history h, but draw independently of old witness conditional on a,h), define b_a=E w(J_a), g_a=(b_a−w_a)_+. If b_a<w_a choose J_a={a}. For z≠a compatible with a define
 c_{a,z}=E min(w_z,w(J_a∩C[z]))/w_z,
where C[z] is actual incompatible closed neighborhood INCLUDING equality z; set c=0 at z=a and incompatible a,z as R230. For each actual saturated witness I containing a, remove a and append J_a. Delete either old z or all incompatible/equal appended labels for every z in I∖{a}, whichever costs less. The old witness was saturated; final genuine compatible union has rank≤1, so even pointwise in I and J_a,
 w(J_a)−w_a ≤ Σ_{z∈I∖{a}} min(w_z,w(J_a∩C[z])).
Overlap of deletions only makes the actual bill smaller; every equality is paid. Average on conditional old I to get
 **g_a ≤ Σ_z K(a,z)c_{a,z}.**
This holds for every a and for every possible packet/historic tag h separately, on ONE universal kernel K. It implies R230's payer hull:
 h_a=m_a g_a/w_a ≤ Σ_z m_z c_{a,z} Pr(a∈I∖{z}|z∈I).
For arbitrary collection of distinct anchor/tag tests, choose the SAME actual J_z=I∩A∖{z} conditional on z∈I; its law never depends on h. Equality for one requested load can be obtained by thinning inclusion of each anchor with the corresponding factor, as R230; simultaneous lower domination for all tags is stronger and does not permit summing repeated tags as if they were distinct anchors. Actual compatible sign of a,z and original budgets are explicit. This certificate follows already from fixed-m saturated optimality, so its existence alone cannot improve the original objective.

For any nonnegative weights ℓ_{a,h} with Σ_hℓ_{a,h}≤1, or any finite test family with a verified per-receiver aggregate bound, integrating this same universal inequality yields
 Σ_{a,h} m_a ℓ_{a,h}g_{a,h} ≤ Σ_{a,z} F(a,z) Σ_hℓ_{a,h} c_{a,h,z}.
In particular if one anchor's tags have pairwise disjoint actual payer territories and unit coefficients, then Σ_h g_{a,h}≤1−w_a (since all debts lie off diagonal). More generally if at most d tag costs nonzero at every z, then Σ_h g≤d(1−w_a). This uses the shared kernel rather than independent local budgets.

## 2. A real stationary paid conflict-return law
For each a,h let π_a(y)=w_y Pr(y∈J_a) be actual old weighted packet incidence. For z compatible and distinct, c_{a,z}≤U_{a,z}:=Σ_{y∈C[z]} π_a(y)/max(w_z,w_y), by min-of-sum ≤sum of minima. Distribute F(a,z)c_{a,z} over actual conflicting labels y with weights (π_a(y)/max(w_z,w_y))/U_{a,z}; if U=0, c=0. Thus a real triple sublaw Γ(a,z,y) obeys
 Γ_az≤F(a,z),   Γ_a≥m_a g_a,   Γ_z≤m_z,
 Γ(a,z,y)≤ F(a,z) π_a(y)/max(w_z,w_y).
If π_a=b_a ν_a is an actual flat native packet incidence, this is the exact middle tariff using same reversible physical endpoints. For each a,y its projection ≤m_a π_a(y)/w_y (since K stochastic). Equality y=z explicitly allowed unless additional guard excludes it; in stable-return case J_a⊂N(a), z∉N[a] so equality impossible. Then actual ax? using z as apex: az−, ay+, zy+ is a genuine private P3. In clique sign complement analog. No product assumption on original endpoint F, no claim of arbitrary full native pair caps. If A is any actual anchor subset and only z in an allowed receiver region D are retained, loss≤m(D^c). Thus if ∫_A m_a g_a>m(D^c), actual return mass at least difference on original fixed D. More refined loss is Σ_{a∈A,z∉D}F(a,z). Same nearfull region can be used across histories; arbitrary small prescribed bank not forced.

Independent tagged payer hull extension from rank lane; explicit universal reversible law and triple construction by coordinator. Sources R35 56fa40b, Dot1 R106 94e3962, Dot3 R230 9f86e7410a08e508017720793b19bf7d1e388b55, R88 CP20/22/23, R89 CP01. Remaining obstacle: force high enough gain or bound forbidden payer capacity at the SAME designated profile (in particular several tag costs on one old physical z); universal law does not force overlapping supports of actual payments.
