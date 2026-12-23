# R52 — Simultaneous anchored overlapping separator with three genuine joint receipts

**PROVEN.** Extends Dot3 R99.1 from class mass to exact first tagged donor, tag-specific donor-pair cap, and tag-specific physical tester cap in ONE law. This removes a real coupling obstruction, not the residual requirement that the tester be eligible on the originally prescribed cut. Actual original optimizer and R99.2 union-rebate/radius assumptions are indispensable.

## 1. Statement

Use R99 physical classes C_i inside one actual B of μ(B)≤y=1/p, c_i=μ(C_i)>0, t_i≥0, occupancy ℓ_z=Σ_{i:z∈C_i}t_i≤1. For every actual U⊂B containing a residual of some C_i of mass≥c_i/2, assume the measured original contraction increment Θ(U)≥Γ>0 and at least two labels, as in R99.1 (R50.B verifies this on genuinely paid grades). Original κ_z=s m_z+ξπ_z. Put
    W_z=κ_z/Γ+2 m_z ℓ_z,
    H_z=κ_z/Γ+4 m_z,
    V_z=2κ_z/Γ+5 m_z ℓ_z,
    b_i({a,b})=(H_a m_b+H_b m_a)/c_i.
Use actual **unoriented** splitters (i,a,b,z) with distinct a,b∈C_i, z outside C_i, actual adjacency bits G(a,z)≠G(b,z). Store which bit is which; a predetermined first-donor positive sign is NOT asserted.

There is one joint law with *exact* first tagged marginal F(i,a)=t_i m_a/5 and simultaneously:
- pooled incidence over three physical roles and all i at most V_z;
- class-tagged unordered donor-pair incidence F(i,{a,b}) at most 2t_i b_i({a,b});
- class-tagged actual tester incidence F(i,z) at most 2t_i W_z.
No class count, no tag count, no disjointness of C_i assumed.

## 2. Random-anchor physical cover inequality

Fix ANY subsets A_i of first-donor labels, any pooled label set E, class-specific marked donor pair sets J_i, and class-specific marked testers P_i⊂V\C_i which together hit all actual splitter triples anchored at a∈A_i. These are true cover resources, not invented graph edges. Set M_E=Σ_{z∈E}m_zℓ_z. Need show
    Σ_i t_i μ(A_i) ≤ V(E)+2Σ_i t_i Σ_{e∈J_i} b_i(e)+2Σ_i t_i W(P_i).      (52.A)

For each i independently activate with probability r_i=t_i μ(A_i\E)/c_i≤t_i. On activation choose a real anchor a from μ conditioned on A_i\E, and mark D_i(a)={b∈C_i\E: {a,b}∈J_i}. Let F=E∪union over active i of (D_i(a)∪P_i), a SINGLE real deletion set.

For every activated class ALL surviving actual labels b∈C_i\F have same sign as original a to every surviving outside label z. Indeed a∉E, b,z survive; if z distinguishes a,b and a≠b, the genuine original anchored triple was not hit by E, J_i, or P_i, impossible. Even if a is subsequently removed by another activation, its comparison to b,z in the original graph is still valid. Thus all residual activated classes are actual modules of the retained real graph. Contract unions of intersecting good ones (those retaining ≥c_i/2) as in R99.2. Poor classes lose at least half original mass, so the deterministic real inequality
    μ(union active C_i) ≤ κ(F)/Γ + 2Σ_active μ(C_i∩F)
follows: good union residual is paid by original proper-score comparison; good deleted mass costs once, poor original mass costs twice. If no good class, only latter term; if F exhausts V, same. Every good component lies inside B, so actual enlarged atom radius valid.

Let c0=1−exp(−1). Independent class activation and original occupancy ≤1 yield E μ(union active C_i)≥c0 Σ r_i c_i=c0 Σ t_i μ(A_i\E), because for each label probability included≥1−exp(−Σ_{i∋z}r_i)≥c0 Σ r_i. Original deletion cost Eκ(F)≤κ(E)+Σ r_i E_a κ(D_i(a)∪P_i). For occupancy:
for z∈E, E(number active classes containing z)≤ℓ_z. For z outside E deleted by a class j, conditional on that activation and its chosen anchor, expected active occupancy at z≤ℓ_z+1_{z∈C_j}; other classes independent. Union bound over deletion events gives
    E Σ_active μ(C_i∩F) ≤ M_E + 2Σ r_i E_a μ(D_i(a)) + Σ r_i Σ_{z∈P_i} m_zℓ_z.
(The extra diagonal term is absent for the actual exterior tester set.) Hence
    c0 Σ_i t_i μ(A_i\E) ≤ W(E)+Σ_i r_i E_a H(D_i(a))+Σ_i r_i W(P_i).
By direct summation, r_i E_a H(D_i(a))=(t_i/c_i) Σ_{a∈A_i\E} m_a Σ_{b:{a,b}∈J_i,b∉E}H_b≤t_i Σ_{e∈J_i} b_i(e). The sum of both directed orientations is exactly the unordered b_i. The exterior term has r_i≤t_i. Multiply by 1/c0<2, then add anchors already in E (at most M_E), proving (52.A).

## 3. One LP, exact first marginal

For arbitrary nonnegative objective λ_{ia} on first tagged loads, dual nonnegative prices on pooled three labels, class-tagged donor pair, class-tagged tester cover each actual splitter with sum≥λ_{ia}. At any threshold q>0 consider all anchored records with λ_{ia}≥q; taking price≥q/5 in the five resource positions gives an actual cover. Integrate (52.A) in q, obtaining
    Σ_{ia} λ_{ia} t_i m_a ≤5 [Σ_z V_z price_z + Σ_{i,e}2t_i b_i(e) price_{i,e} + Σ_{i,z}2t_i W_z price_{i,z}].
Finite LP duality plus compact downward closed set of attainable first tagged masses: all demands t_i m_a/5 simultaneously attainable; thin each tagged first marginal to equality. This is one actual joint law, not independently optimal marginal laws. Supports literal actual splitters.

## 4. Stochastic code corollary (R99.6 upgrade)

R99 actual stochastic input X∼σ≤D μ, actual tag i with mass λ_i, posterior k_i; clip k'_i=k_i 1_{k_i≤Tσ}. Drop levels of physical mass <δ/(TD), use actual C_{i,q}={k'_i/m≥q}, 0<q≤TD, t_{i,q}=λ_i dq/D, exact occupancy≤1 as R99. Apply theorem to finite stepwise levels then multiply by D. First tagged marginal is EXACT
    F(i,a)=(λ_i m_a/5)· length of retained q with a∈C_{i,q}.
Thus F(i,a)≤λ_i k'_i(a)/5, total≥(1−L−δ)_+/5 with L actual clipped mass; L≤(I(X;i)+1/e_math)/log T. In particular any old actual history conditional on (tag i,first donor a) can be attached verbatim and maintains all its true earlier projections under the paid submarginal. No redraw of a or the old tag. Per-tag unordered donor pair after merging levels is bounded by
    2 λ_i (TD/δ)( H_a m_b+H_b m_a ) min(k'_i(a)/m_a,k'_i(b)/m_b),
since c_{i,q}≥δ/(TD). Pooled physical incidence ≤D V_z (one global bill) and per-tag tester F(i,z)≤2λ_i TD W_z. For real fixed R97 grade D,T≤p^O a^{-O(s)}, m_z≤a, these are fixed atom-power caps on real labels; count of possible contexts never enters. Coarser z or non-eligible z does not automatically obey needed native/proper cap. Tag-tester cap alone plus same-tag donor pair does NOT imply mixed donor–tester pair cap, even with exact first tagged marginal.

## 5. Genuine prescribed colored rails (independent related extension)

For each C_i=A_i⊔B_i in one small physical stock, restrict actual splitter triples to a∈A_i,b∈B_i with true opposite external bits. Demands now d_i=t_i min{μ(A_i),μ(B_i)}. Any global physical cover E: if both rails survive, all residual donor vertices have identical external word (compare via a surviving point of the opposite rail). Hence complete real residual class is a module. If one rail wholly deleted d_i≤t_i μ(E∩C_i); poor residual <half also costs twice old removed mass; good residual overlap unions obey R99.2. Thus Σ_I d_i≤W(E) for all subfamilies. 3-resource layercake gives exact d_i/3 and pooled W caps. Same proof for any finite connected graph of rail colors, permitting actual differing endpoints on any adjacent color pair, demands minimum true rail mass. Does not impose a-b internal sign or prescribed orientation, or guarantee tester outside the entire frame unless all donors share identical frame word. Partition separate prescribed stocks into small actual total-width cohorts if applying to single-small-B restriction; don't infer simultaneous native projection merely from this partition.

## Audit and scope

Proof by coordinator; independently red-teamed by global and Orlicz workers, including the case a deleted by other classes, random occupancy covariance, and arbitrary tagged source objectives. Earlier signature-block proof is also valid but unnecessary. Random activation is only a cover-proof device; final LP uses actual joint records. This is a material removal of R99's tagged source and tag-specific tester/paired donor limitations, NOT the universal fixed-bank gate. Need eligible mixed pair and native cap on exactly the original bank labels.
