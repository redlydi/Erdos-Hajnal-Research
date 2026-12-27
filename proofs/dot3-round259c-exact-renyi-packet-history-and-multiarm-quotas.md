# R259c — exact Rényi packet budget and simultaneous original-history multiarm receipts

Parent 30e2df4593c8989ad1cf37810d45d0d20b60dc81. **PROVED exact global full-optimizer capacity and original-history flow theorem; PARTIAL for pinned SO, arbitrary mixed NRW/CC and EH.** Actual independent Astra 6.2 MAX worker r259_robust_induction_audit supplied the Hölder-dual and integrated-cover refinements; full R35 comparisons used exactly, not a local reoptimization. No Lean. Other heads as R259.

## 1. Exact packet congestion on the original full optimizer

For w=u (actual stable compatible witnesses) or w=v (actual clique witnesses), and any true probability σ on ORIGINAL V (zero outside its desired stock permitted), define

    gamma_w(σ)=min sum_T lambda_T
      where lambda_T>=0, sum_T lambda_T w_x 1_{x∈T}=σ_x.

It is a finite packet decomposition into ACTUAL compatible sets, exact equality of every original label's paid row. Empty set allowed. Downward closure makes >= constraints equivalent for the optimum: independently thinning each actual packet coordinate by a fixed factor σ_x / covered_x (if covered_x>0) gives exact equality with same total coefficient. No movement of m, w, or labels. LP dual of the >= form:

    gamma_w(σ)=max_{a'≥0, rank_w(a')≤1} sum_x σ_x a'_x/w_x. (259c.1)

Indeed dual constraint on each actual packet is sum_T a'_x<=1. Downward closure also assures positivity by limiting from positive prices; zero entries can be approached by tiny positive convex mixture with old price. Finite feasibility and compactness (singletons) guarantee extrema. In particular gamma>=1 because averaging feasible old weights on compatible sets bounds mass by sum lambda.

**Exact full R35 bound**
    
    gamma_w(σ) <= K^-1 ||σ/m||_{L^{1/(1-s)}(m)}
                = K^-1 exp(s D_{1/(1-s)}(σ||m)),           (259c.2)
    K=e^-xi p^-xi.

Proof: on the SAME original full support V the full optimizer comparison with arbitrary prior ρ and globally feasible rank price a' replacing only w, holding other original price fixed, gives (R35 (2), omit -eta for the full support)

    E_ρ log(a'/w)
       <= s D(ρ||m)+xi log(p y_V(ρ))+xi(1-p E_ρθ)
       <= s D(ρ||m)+xi log p+xi.

Use actual y_V(ρ)<=1 and θ>=0, no old radius claim for ρ. For positive a' this is for all actual probability priors; Gibbs variational identity with F=(log(a'/w))/s yields

    [E_m (a'/w)^{1/s}]^s <= e^xi p^xi=K^-1.

Take nonnegative a' by continuity (finite set). Hölder at conjugate 1/s and 1/(1-s) bounds (259c.1) exactly as claimed. 0<s<1 late. This is a true consequence of FULL original global prior+price optimality, not an assumption that all shifted priors remain optimizers. The bound also applies to the L^{1/s}(m) norm of (a'/u)(b'/v) for any two simultaneous genuine global feasible prices by the same comparison, but we do NOT infer a product bound on the two gamma optima (different dual witnesses can weight different labels).

For ordinary density σ<=A m, gamma<=K^-1 A^s exactly. If only a real L^r density norm L is known, r>=1/(1-s), interpolation with L^1=1 gives gamma<=K^-1 L^{sr/(r-1)}. No atom minimum, epsilon residue or count of histories. For arbitrary σ without a measured Rényi bound it may be huge; no promise of polynomial congestion for arbitrary pinned priors. An elementary version using just hereditary floor is also useful: greedy maximal stable or clique packets, choose min residual/u coefficient and exhaust one label at each step. If z residual mass and σ<=A m, packet rank>=K(z/A)^s; step consumes Δz at coefficient <=A^s Δz/(K z^s), summing the increasing integral bound gives exact gamma<=A^s/[K(1-s)] even without full R35. (259c.2) is sharper and applies to genuinely tilted priors. 

## 2. Individual exact signed history quotas, no low-residual packet threshold

Let ν(h,q) be ANY true law of full old physical contexts h and distinguished actual label q, normalize total W>0 if necessary; let σ=ν_Q/W. Fix a physical signed target requirement at each exact (h,q). For required RED use original stable w=u, for required BLUE original clique w=v. Target may be a genuine bank X(h,q) cut out by actual predetermined signs. To implement the original same-cut comparison, choose one physical exceptional stock E containing all distinguished labels (can also contain other allowed-to-drop labels). Define allowed target edges to be all genuine required sign in the actual acceptable sets outside E, plus all genuine required sign to E. In the temporary flow INCLUDE identity q→q with edge cap m_q in E as bookkeeping only. Identity is NOT a graph edge; it will be removed with E. Set

    e(h,q)=sum_{y distinct q: required sign but not allowed}
                    m_y/max(w_q,w_y).

This is the actual rejected-sign native row inventory on the original labels, not a separate convenient cut, and not ordinary density. It is an input to the quantitative theorem and may be large.

**Exact quota theorem.** There is an actual joint signed sublaw on the SAME original (h,q), before the drop of E with the temporary identities, having literal allowed edge or identity, with

    P_HQ(h,q) = ν(h,q)[1-e(h,q)]_+,
    P(h,q,y)<=ν(h,q) m_y/max(w_q,w_y) for true distinct edges,
    P_Y(y)<=W gamma_w(σ) m_y.                               (259c.3)

Identity edge cap is ν(h,q)m_q/w_q (matches same-denominator case). After dropping E, still P_HQ dominated by same exact quotas, total at least

    W - sum_h,q ν(h,q) min(1,e(h,q)) - W gamma_w(σ)m(E).    (259c.4)

This works with arbitrary cardinal/atom ages, all true conditioning and original-price caps. The correction using E identity is optional; without identity an extra duplicate loss <=η_M W, η_M=K^-1 M^{1-s}, is enough. Prove actual original context, no synthetic common source.

Proof. For deterministic actual history assignment h(q) (one for each actual q) and a true compatible packet T, build actual bipartite flow from source slots q∈T with capacity a_q=w_q[1-e(h,q)]_+, target m_y, edge capacity w_q m_y/max(w_q,w_y) for allowed distinct sign and m_q for temporary identity. Cut A⊂T,B arbitrary targets. It suffices to restrict to rows in A of positive quota. Original matched law I is globally saturated in w and w_x Pr(x∈I)=m_x. Delete B and duplicates A∩I, append A and delete cheaper endpoints on all still-conflicting edges. Expected B loss<=m(B). Duplicate loss on A minus B <=sum_{q∈A\B}m_q, paid precisely by temporary identity arcs crossing THIS cut, since q∈E. Wrong disallowed conflicts cost at most sum_{q∈A}w_q e(h,q) by actual matched inclusion, all other conflicts at their actual allowed edge capacities. Since old rank budget 1, every cut pays >=sum_{q∈A}a_q. Rows of zero quota add nothing; edges from them in a cut can be dropped for lower bound. Thus true maxflow saturates ALL source quotas exactly. Temporary identities only on preserved-source labels and never delivered as actual edges.

Use exact physical decomposition (259c.1) of σ, scale each actual T-flow by its coefficient, and sum. All source quotas retained (the exact same factor for a given q for every slot containing it), target cap gamma_w(σ)m and edge cap σ_q m_y/max. Conditional h(q) sample independently for each actual q from ORIGINAL ν(h|q), not an assumption that distinct row histories coexist in one original record. For each realized assignment use the one actual collective flow just proved, and lift each edge to its chosen whole context. Averaging the real assignments and multiplying W gives (259c.3) with target paid once after the exact top-level packet decomposition. Each row*history quota is exact because it held for every assignment, not a selection of separately successful posterior rows. Drop all exterior E (including all temporary identities); loss ≤W gamma_w m(E). Remaining signs and distinctness actual. This proves (259c.4). 

### Better collective pay-once cover instead of rowwise overcount

For any actual compatible T in deterministic history assignment, and actual saturated global I for this rank, form the true bipartite graph of DISALLOWED required-sign conflicts between T and I (respect the row's assigned exact history, no fictitious arcs). Let τ_bad(T,I) be minimum weighted vertex cover using original w weights (separate slot copies if necessary). In the cut proof, deleting that ONE real cover restricted to A×(I minus B) covers all disallowed conflicts at cost≤τ_bad(T,I). Identity still pays duplicates. Therefore for a network with full source capacities w_q the total actual flow mass can be ≥w(T)-E_I τ_bad(T,I) by mincut, not just w(T)−∑w_q e_q. Mixing exact packet coefficients and the true conditional history assignments preserves row domination ν, ordinary target cap and all physical pair caps as before. Total lost before exterior deletion at most

    W E_assign sum_T lambda_T E_I τ_bad(T,I).              (259c.5)

This pays a concentration of errors on a single physical vertex once, rather than adding independent edge losses. It may be much smaller than the sum of row inventories. This version asserts total capacity and row domination, not the exact individual quota equality (259c.3). No small cover has been established on arbitrary requested rare histories.

## 3. Simultaneous finitely many signed arms on the SAME real history

For any fixed h_0 arms (index it by j to distinguish user history h), each has its actual required sign, its own original rank w_j=u or v, physical allowed target and exception E_j. Let e_j(h,q), gamma_j=gamma_{w_j}(σ) as above. Apply exact quota theorem independently as an existence step for each arm on the SAME original full ν(h,q). Each resulting actual law after removing its E_j is a sublaw dominated by its own exact quota ν(h,q)[1-e_j]_+. Their genuine COMMON source marginal is pointwise minimum, with

    common mass >=
      sum_{h,q}ν(h,q)[1−max_j e_j(h,q)]_+
        − W sum_j gamma_j m(E_j).                         (259c.6)

Indeed before drop the minimum of quotas has exactly the displayed sum, and each true exterior deletion submeasure loses total ≤W gamma_j m(E_j); min of nonnegative marginals decreases by at most sum losses. The minimum refers to exact same physical history labels, not coinciding abstract indices. Thin each law to that common marginal and then disintegrate conditional arms at the SAME retained actual (h,q). One may draw conditionally independent endpoints as an explicit new joint choice: this preserves all verified arm signs to the retained history, but does NOT assert new cross-arm signs. If minimum conditional ratio P_common(h,q)/ν(h,q)≥τ>0, each normalized endpoint kernel has cap ≤m_y/[τ max(w_j,q,w_j,y)], where w_j,q is the original source weight in that sign. Delete histories violating τ at mass cost≤τW; endpoint collisions or reuse of finitely many old labels can be rejected with probability ≤poly K^-1 M^{1-s} times number of label pairs for fixed h_0 and polynomial τ. The actual complete history here is never replaced by one with separate independently selected markers.

This simultaneous criterion strengthens R259b's common-positive path: exact decomposition and exact quotas, true same-label maximum-of-debits rather than separately fitting unrelated high-success records; no min-atom, no ε residue, both original rank signs. It directly accepts a pinned Dot-1 or Dot-2 history as input whenever the required native e_j or collective cover receipts are proved small on that SAME prescribed cut. We have not shown those receipts for original ultraancient mixed wings with original q-root and numerical J. The displayed explicit gate must NOT be called unconditional Strict Overlap, Narrow-role width or cyclic composition. It does not impose arbitrary missing inter-arm chords. Pinned J, arbitrary prescribed mixed profiles and all three general barriers / EH remain OPEN.

Independent MAX worker audit, no Lean.