# R85 CP04 — actual junction-tree posterior initializer without age comparability

PROVEN by entropy lane; root checked. Strictly more general than CP01 true edge-tree initializer. Actual bag laws may themselves contain cyclic structures. This does not infer a common separator law from pairwise edge marginals.

## Theorem
Let a fixed finite collection of bags C of actual role sets form a junction tree (bags containing any role form a connected subtree). For each bag choose a genuine probability β_C on actual labels with all required within-bag signs, and for each tree link C,C' let separator S=C∩C' have EXACT shared marginal β_S (empty separator probability one). The ordinary true gluing law
 Q(z)=∏_C β_C(z_C)/∏_S β_S(z_S)
is normalized, with the original bag marginals. Ratios evaluated only on actual supported states, zero otherwise; proof by rooting and sampling child conditional on its actual shared separator. Assume every omitted-one conditional β_C(x_i|h_C) is ≤L m_x^(1−gs) outside measurable bad contexts of β_C probability ≤ε. The old m and atom-price assumptions are the same as CP15; no common age or full product density assumed. Exclude all such bad contexts of actual Q (loss ≤ total number of bag role slots times ε). For each i∈S also remove actual records β_S(x_i|h_S)<e m_x, loss ≤e for each role-separator incidence by summing conditional mass against m. Let A be any actual subrelation of surviving records with Q(A)=a≥p^-C, including additional literal constraints/distinctness. Then normalized Q|A has measured original omitted-one posterior for every role i outside omitted histories of total mass ≤δ/a per role, with point cap
 δ^-1 L^b_i e^(1−b_i) m_x^(1−b_i gs),
where b_i is number of bags containing i. Thus CP15 gives exact common all-corner native stationary replay on A's retained physical histories. All losses explicit in ε,e,δ and fixed bag counts.

## Proof
Deleting i from every bag and separator preserves running intersection for every other role; the original marginal consistency of β_{C\i} and β_{S\i} remains exact by projection. Therefore Qbar_i(h)=∏ β_{C\i}/∏ β_{S\i} is itself a normalized true junction tree probability (not claimed equal to Q's omission marginal). On supported actual labels,
 Q(x,h)=Qbar_i(h) F_i(x,h),
 F_i=∏_{C∋i} β_C(x|h_C) / ∏_{S∋i} β_S(x|h_S).
The bags containing i form a genuine subtree, so there are b_i numerator terms and exactly b_i−1 denominator terms. All denominators on retained records positive by pruning and all numerator caps hold by original bag-good contexts. Thus F_i≤L^b_i e^(1−b_i)m_x^(1−b_i gs). With R_i(h)=Σ_x 1_A F_i, the actual omitted marginal under Q|A is Qbar_i(h)R_i(h)/a. Consequently R_i<δ contexts lose ≤δ/a since Qbar_i sums to one. Others have posterior F_i 1_A/R_i with desired cap. Conditions before deleting R_i contexts are those of the ORIGINAL filtered law on A; CP15 handles the actual simultaneous good record trimming without re-estimating priors.

This subsumes CP01 when bags are literal edges, but also arbitrary overlapping multi-vertex separators whose full actual shared marginal is verified. For a chordal role system with true consistent bag laws this removes all further rare posterior/age losses. Nonchordal cycles may require missing initial bag or common separator; no new foreign chord appears merely from this gluing. A finite set of edge marginals with inconsistent cyclic holonomy cannot be inserted as a junction tree without proving larger bag laws. Dependencies CP01, CP03, R84 CP15 5a9e9f7, Dot3 R197 e4ea42aa (separate optimizer).
