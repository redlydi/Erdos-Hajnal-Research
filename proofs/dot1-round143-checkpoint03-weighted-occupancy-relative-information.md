# R143 CP03 — weighted occupancy: full numerical J on simultaneous relative-information regime

**PROVED further full-J activation, PARTIAL overall.** Parent db668373c2c16665c9879e193db99b84e269164a. Rank lane's weighted occupancy argument, coordinator proof below. Original R35 LOG only. Actual U, rare degree bands δ_A,δ_B∈[p^-h,p^-c] and e_A,e_B as CP143.1; reference σ=m|U, true original pair R. Auxiliary rare-pair law Rhat only for counting. No pair joint-density bound. This closes a regime of independent *relative conditional information* even if joint reference density very high.

## 1. Simultaneous small relative intersection

Write S_a={q∈U:qa has rare sign e_A}, S_b analog, C_ab=S_a∩S_b. Assume fixed r>0 and fixed c0>0 such that
 Rhat{ σ(C_ab)≤p^-r σ(S_a) AND σ(C_ab)≤p^-r σ(S_b) }≥c0.    (143.4)
Then full original E_R J≥p^-C', for both RED or MIXED rare signs. (For both blue, use small GLOBAL σ(S_a),σ(S_b) as CP143.2; separate below.) No extra constraint on τ marginals or Rhat joint ratio. This adds full-J branch when marker source refinement is strong simultaneously on THE SAME pair, not merely two averaged conditional infos.

Proof. Pick fixed ε with 0<ε<min(r/4,c_A/2,c_B/2), k_i=floor(p^-ε/δ_i). Independent panels from actual τ_A,τ_B. Literal exact-one rare cells T_ij as CP01. Keep cells whose corresponding pair is good (143.4), total weight Z=Σ w_ij, w_ij=σ(T_ij). Since k_iδ_i≈p^-ε, expectation Z≥c1 p^-2ε by CP01 counting. Lose superpoly on repeated marker labels; drop cells w_ij<p^-D with D deep fixed, total ≤k_Ak_B p^-D=o(p^-2ε). Retained cells all ordinary-normalized cap poly. For every retained cell w_ij≤σ(C_ab)≤p^-r min(σ(S_ai),σ(S_bj)). Weight each occupied cell at x by its actual w_ij, not by unit count. Use CP143.1 true native transport from each cell into whole V, delivered width≥1/(3L), common L=p^o. Delete x outside D and occupied cell when x sees its row or column marker. Unlike CP01 row-deletion count, for weighted proof own cell deletion suffices PROVIDED chosen markers come from some selected occupied cell. For both red, L-corner (i,j) supplies chosen a_i,b_j and survives own deletion. For mixed or both blue, guard handling instead delete ALL occupied cells in any row/col with bad x; see the weighted bound below. Total expected occupied weight before deletion ≥c p^-2ε/L.

For full row/col deletion in ANY rare combination, its weighted cost is bounded directly: for each fixed panel, cells partition U, so total row weight is ≤σ(S_ai), but m{x red to a_i}≤1/p. Integrating deleted occupied weights and summing all bad rows costs ≤(1/p)Σ_i Σ_j w_ij=Z/p, and same for cols. Outside D cost ≤Z m(D^c). Thus expected surviving total weight over panel,x still ≥c p^-2ε/L (since E Z≈p^-2ε upper as well, or use same ∫ per panel lower Z/(3L) and relative loss). No need count factor or minimum atom.

At a fixed x, if no Q/P/R corner among surviving cells (chosen markers x-negative by FULL row/col filtering), use following weighted caps:
- both red: each occupied edge in bipartite row/col graph has degree-one end (otherwise 3-cell corner), choose that end for charge, each such endpoint charged at most once.
- mixed: if each positive-rare-side row has at most one occupied cell, charge each row; otherwise any other row gives SO as CP02, so only one row can be occupied, charge distinct columns. Mirror e_A=blue,e_B=red. These also are star-forest cases.
- both blue: avoiding a matching of 3 occupied cells means edges covered by endpoints of a maximal matching of size≤2. For relative-small test (143.4) this alone does not give degree-one cap! DO NOT silently apply star-forest bound to BOTH BLUE. Use instead the global-small test of CP02, or use a direct rectangle bound for star decomposition if separately measured. Thus theorem (143.4) as stated applies to BOTH RED and MIXED rare cases. For both BLUE use §2 below.

In proved red/mixed cases, actual surviving weight without corner ≤p^-r (Σ_i σ(S_ai)+Σ_j σ(S_bj)). Panel expectation of rare-set sum ≤2k_Aδ_A+2k_Bδ_B≤4p^-ε. Thus expected no-corner active weight≤4p^{-r-ε}≪p^-2ε/L. Total active weight≤1, so positive polynomial measure of (panel,x) with genuine SO corner. All chosen donors from distinct cells and x negative chosen markers; inventory each≥poly by native cap and source ordinary normalization. Q donor cell heavy ⇒ original R(a,b)/(τ_Aτ_B)≥poly. Sum original J over panel positions and integrate; since panels drawn independently from actual τ_i, E_R J≥poly via union bound exactly as CP01. No conditional marker reselection, no replacing q law by rare law in final scalar.

## 2. Both-blue version: global-small miss profiles, direct independent-panel proof

For e_A=e_B=blue assume CP02's global spread test
 Rhat{σ(S_a)≤p^-r, σ(S_b)≤p^-r}≥c0.
Use same weighted panels, k_i≈p^-ε/δ_i, same true flow and full row/col filtering. Without a matching of 3 active cells, endpoints of a maximal matching of size≤2 cover all edges; each cover endpoint's active weight sum ≤its actual σ(S)≤p^-r. Hence active weight≤4p^-r≪p^-2ε/L. Matching gives original Q,P,R bits by CP01, reference payment unchanged. This recovers CP02 correlated misses with independent panels and no requirement of low joint rare density.

## 3. Entropic interpretation and hard synchronized case

On rare degree bands, genuine q posterior given (a,b) within constant factor σ|C_ab; one-marker posterior within factor2 σ|S_a (and mirror). Consequently
 I(q;b|a)= E_Rhat ln[σ(S_a)/σ(C_ab)] + O(1), and
 I(q;a|b)= E_Rhat ln[σ(S_b)/σ(C_ab)] + O(1).
This follows by comparing actual conditional densities pointwise with the normalized σ restrictions; difference of log likelihood ratios bounded by ln8. Individual logs nonnegative. It is not enough that EACH expectation is large: they may be large on disjoint pair histories (nested A-finer/B-finer components). Need simultaneous large logs on same positive rare-pair mass. If original SO fails superpolynomially, for both-positive/mixed rare bands (143.4) cannot have constant good mass for ANY fixed r>0; thus original ambiguity is almost always one-directional nesting in measured relative width, not necessarily exact set containment. Both-blue case instead uses global-small test; high synchronized rare-negative code with mutual profile widths small gives diagonal/matching and already closed.

First unpaid branch remains near-full relative overlap (one log small) across positive-root code, or private donors beyond D′. In a perfectly synchronized positive code, C_ab=S_a=S_b on supported pairs, so (143.4) fails exactly, original Q-root source cannot generate private P/R internally. Need same-owner exterior/rank payment to break that nesting, no assertion full SO. 
