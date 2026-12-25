# R85 CP01 — all original posteriors of a native Markov tree, even disparate ages

PROVEN. Audit lane, root checked. Initial sync Dot2 5a9e9f7 (R84 CP15), Dot1 42092152 (R99), Dot3 e4ea42aa (R197), Astra d4c0d12 (CP13), Grok 02608ab. R35 original weights only. Supplies CP15's posterior hypotheses from actual matched native tree, not mere unary marginals; arbitrary foreign closing events must still have measured success.

## Theorem
Let T be a fixed finite tree of distinct physical role banks; each bank i has actual probability σ_i≤P m^(1−gs). For each tree edge ij there is a literal prescribed-sign joint probability γ_ij with EXACT marginals σ_i,σ_j, and γ_ij(x_i,x_j)≤L σ_i(x_i)σ_j(x_j)/max(w_{ij}(x_i),w_{ij}(x_j)), with original feasible opposite-sign weight w_{ij}≥K m^s, K≥p^−O(1). P,L polynomial. Generate genuine tree law rooted arbitrarily by conditional edge kernels (one actual shared variable at shared roles). Then for each i, outside original omitted-one histories of total law mass≤δ, the ORIGINAL omitted-one posterior satisfies
 Pr(X_i=x | X_{−i}=h) ≤ (P/δ)(L/K)^deg(i) m_x^(1−(g+deg(i))s).
All roles can be made measured simultaneously with bad mass≤kδ; no assumption on age order or common ordinary density. Every nonempty unconditional physical face also has atom-power caps. For any event E of literal foreign signs/guards/distinctness of success probability b≥p^−C under that true law, q=law|E has every original omitted-one posterior measured outside q-mass O(kδ/b+kδ') with cap worsened by (bδ')^−1. Thus CP15 gives exact common stationary Cartesian cubes on one retained actual legally filtered history state, with every literal tested bit preserved. The event E is not claimed to have positive mass for arbitrary cyclic chords.

## Proof
The law on all actual variables is
  P(x)=∏_i σ_i(x_i) ∏_{ij∈T} γ_ij(x_i,x_j)/(σ_i(x_i)σ_j(x_j)).
Zero marginal labels suppressed. This is the actual rooted Markov sampler by conditional probabilities; any root gives same law, each σ_i exact. Given all omitted-one labels h, factors outside incident edges cancel, and posterior depends only on the actual neighbor tuple y. Write Z(y)=Pr(X_{N(i)}=y)/∏_{j∈N(i)}σ_j(y_j). Neighbors independent conditional on X_i by tree factorization. Therefore
  Pr(X_i=x | h) = [σ_i(x)∏_{j∈N(i)} γ_ij(x,y_j)/(σ_i(x)σ_j(y_j))]/Z(y).
All histories with Z<δ have P mass≤δ by summing the product reference. On retained ones bound each edge factor by L/w_{ij}(x)≤(L/K)m_x^−s. This avoids every inverse neighbor-age factor. Conditional bound asserted. Union over i yields simultaneous good histories, without assuming independent conditional events.

For all unconditional face caps, choose any root; each child conditional ≤(L/K)σ_child(x)m_x^−s uniformly in parent. Sample tree in parent-before-child order, use root cap when selected and point upper bound at every selected child, integrate all unselected slots using true kernel row sums. This gives per-face poly times product m^(1−(g+1)s), not a sum of loose inverse-age factors.

For literal event E of P-mass b, old bad histories have q mass≤δ/b for each i. Also q mass of omitted-one histories with conditional P(E|h)<bδ' is ≤δ' (integrate P(E|h) against P_h, divide by b). On others q(x|h)≤P(x|h)/(bδ'). This uses the ORIGINAL conditioned law q on actual E, not arbitrary independently thinned marginals. CP15 then uses the measured original q-posteriors and physical support; all resulting cube corners remain in the original event. If edge laws initially use overlapping banks, require distinctness as part of E; when banks disjoint this is automatic.

## Exact limitation and next step
Astra CP13 can give tree γ's of both signs, exact shared marginals, and zero probability for a closing sign. Therefore the theorem cannot be iterated with unproved positive P(E). It removes the posterior/age barrier for actual tree and successful polynomial foreign filters, but the first missing implication stays: force a polynomial closing event on same prescribed banks, or original-score contradiction. The new interface lets Dot1/Dot3 import CP15 on their genuine matched trees after a measured true sign event. Do not equate R35 with R64 LOGCARD.
