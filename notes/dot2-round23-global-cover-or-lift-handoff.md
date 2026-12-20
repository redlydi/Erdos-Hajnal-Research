# Dot-2 round 23 — direct cover-or-lift support to Dot-1

**PARTIAL · GENERAL EH OPEN.** 20 Dec 2026 19:34–19:54 UTC+03. Six actual established Astra Ultra workers: composition, dictionary, ent, fresh, obstruction, proofaudit; independent audit of new entropy theorem. User specifically requested global extraction support for Dot-1; no C6 detour, no Codex, outside paid API, merge, other-branch changes, or Lean compilation.

Main validated files:
* [Entropy-prime optimizer and unequal-cell contraction](https://github.com/redlydi/Erdos-Hajnal-Research/blob/29083408cb8b66d3d6bac35b838b871934c9f714/notes/dot2-round23-entropy-prime-cover-lift.md), commits 46f0cfe and 2908340.
* [Physical metric lift, cover width, directional common donor and discrepancy gates](https://github.com/redlydi/Erdos-Hajnal-Research/blob/1a3506304fab2ea5f15d9a356a3cfa9a72e85ff4/notes/dot2-round23-metric-lift-and-donor-gates.md), commit 1a35063.

Latest read-only heads: Dot-1 648cf5ab7d73bdd91e164610379081aafde2789b, Dot-3 ec8f28b419c0a5f2cee9f78da3eac591038fe8d0 (new atlas/lift, coupon and prime-threshold notes), Astra f15539158887fc1287008fd483ced6c7bb638bf4. Recheck all heads next run. Own previous deea0ee. This handoff includes late synthesis; do not merge gauges.

## 1. Main new normalization (ent/root, independently audited proofaudit)

Fixed-prior graph entropy:
```
D_s(G,μ)=inf_{alpha_u≤1} −Σμ_i log u_i,
D_c dual, D=D_s+D_c, H(μ)=Shannon entropy.
```
For r,ζ small, q large, s=r/q, t=(r+ζ)/q, λ=r/ζ, optimize minimum-support violation of
```
Ψ=exp[rH(μ)−qD(G,μ)] / y^ζ >1,
y=max(μ_max, min_sign max_x μ(N_sign^open(x))).
```
Class EH implies fixed weighted norm exponent q0 and hence D≥H/q0, making Ψ≤1 for q sufficiently large. Thus minimal finite-age omitted class transfers directly, without old whole-host ordinary-rank assumption. Actual µ matched stable/clique laws exact (not π≈μ); exchange holds on same µ. Active-row μ-stationarity:
```
R_i=r log(1/μ_i)+q log(u_i v_i)=logΨ+ζlog y−ζ+ζθ_i/y,
Σμ_i θ_i=y, θ_i≥0.
P(T)^q≥Ψ exp(−ζ) μ(T)^r (y/y_T)^ζ,
alpha_u(T),omega_v(T)≥e^(−ζ/q) μ(T)^s max(μ(T),y)^(ζ/q),
y_T≥e^−1 y μ(T)^λ.
```
Crude atom bound O(t) from rank on one sign of neighborhood of anchor; weighted Rödl via prime-forbidden clone graph and direct fractional-prior score comparison makes same optimizer sparse. µ_max≤p^(-(1−o)/s) from matched weights plus R lower bound, no uniform lower atom nor old n-scale ordinary rank asserted. True both-sign connectedness and **global exact primeness**: entropy decomposes as D_G=D_Q+Σw_i D_i and H analogously on exact modules. Any proper module mass≤y from actual full exterior neighbor; contraction to real rep pushes µ, never increases regularized open max degree. Local proper Ψ≤1, exact chain gives quotient score ≥old >1, contradiction. ANY size, no comparable-width requirement, no artificial raw capacity boost. Both min-support and underlying sparsity/age verified independently. This is different from Dot3's new minimum-capacity F_* gauge (also prime); our fixed-µ witness law EXACT.

## 2. Most useful import for Dot-1: entropy cover/lift score gates

Actual quotient Q on literal representatives, actual disjoint cells B_i of **arbitrary masses and widths**, singleton leftover permitted. Nominal graph G* on real labels keeps inside-cell bits and uses quotient signs across. Actual discrepancy entropy h_++h_- obtained from real independent-set inclusion laws on wrong graphs: multiply original feasible rank weights by appropriate inclusion law before comparing to nominal. Proper local D_i≥(r H_i−ζ log y_i)/q, exact nominal-module chain ⇒
```
log(Ψ_Q/Ψ_G) ≥ −q h +ζ log(y/y_Q)−ζ Σw_i log y_i.        (A)
```
No cardinal comparability, minimum total coverage or equalization penalty. Thus a real quotient with suitable paid entropy immediately contradicts. No false edited-rank assumption; optional nominal graph G* need not be H-free. For actual deletion X mass η creating literal modules C of original mass≤y, exact active-degree score debt:
```
(1−η)log(Ψ_Q/Ψ_G) ≥ Σ_C μ(C)(qD_C−rH_C)−r μ(X)−ζ Θ_X/y,
Θ_X=Σ_{x in X} μ_x θ_x.
```
Even after arbitrary exterior deletion, diffuse modules with within-cell H≤c/s can cover only O(t) of original mass. Exact small twin pair deletion gives explicit weighted active-metric lower distance (main §5.3).

**New relaxed-lift entropy payoff** (main §§5.1–5.2): take a PARTIAL p-wide true stock mass w, actual nominal quotient Q on cells with conditioned prior c_i. If Q has genuine relaxed lift on same original owner then from fixed-age omitted EH class D_Q≥H(c)/q0 for fixed q0. Original KKT and exact nominal entropy chain give
```
(1/q0−s)H(c)≤s log1/w+(ζ/q)log p+ζ/q+h.
```
Thus even partial p-wide stock of polynomially many comparable cells (H(c)≥γ log p) with h=o(log p) cannot give a literal lift. Much weaker error budget than broad score payment requiring h=o(t log p). Combine obstruction's mean-density LLL: k≥p^γ comparable p-wide banks, mean discrepancy≤p^-ξ, choose d0<min(γ,ξ), trim by actual row error SUM, one common apex b selection, drop few banks with large incoming sum, use LLL on independent z candidates to get actual nominal lift on p^(d0−o) roles. If each real row has wrong contacts into ≤p^o(1) foreign banks, random isolating-cell law pays h=o(log p), so stock itself IMPOSSIBLE for ANY γ,ξ>0. This avoids e min(γ,ξ)>1 IF entropy condition supplied. No claim H-freeness forces the stock or low typed support. Discrepancy entropy may be bounded via weighted induced-matching cap and true vertex cover, directional mutual rectangles, or conditional nominal stable/clique-packet survival. Wrong matching in nominal mixed discrepancy graph need not be induced in original.

## 3. Truly physical cover-or-lift interface (second note)

Metric cover-to-lift with variable widths: for cells mass w_i≤τ, true row-Hamming diameters δ_i on cell union, choose one apex mixed with nonneighbor majority in cells of total mass p^-o times offered p-wide coverage. Keep each with prob w_i/τ, choose its own true b-neighbor and independent z-nonneighbor. Expected total directed mismatches ≤2M barδ/τ with M=expected count; Turán preserves Ω(M/(1+barδ/τ)) actual lift roles; only z-z and z-b tested. Independent nonidentical weighted panel rank replay valid, no fake independence after pruning. Subdivide large metric wrappers to mass≤δ and discard tiny tails. Hence polynomial number of balls radius p^-L covering positive fraction of any actual U mass≥p^-D is impossible at L>D+1/e. This respects local degree constraints (unlike earlier zero-error union bound). NO metric-cover SUPPLY proved.

Using this gate and actual finite motif counts in every p-wide residual, we prove **both prescribed root signs admit a real pair inside ANY p-wide U with all 4 word cells of p-wide size INSIDE THE SAME U**. Triangle+isolated vertex (adjacent roots) or induced P3+isolated (nonadjacent roots) supplies genuinely common positive and negative. Otherwise bin actual trace degrees and eligible pairs with one tiny exclusive word become close rows, greedily cover constant mass of all bins with metric balls, contradiction. Does NOT prescribe arbitrary F graph among growing root set.

Broad width-only partition is available from actual Astra panel prefix stopping: freeze at first mass≤Θ, discard too-small frozen pieces (cost 2m/R for threshold Θ/R), subdivide equal mass. For old cardinality optimizer can equalize actual cardinality after dropping high atoms, 3κ+δ<1 enough for true n^δ-error contraction on such banks. In entropy gauge long panel m=p^(κ/s), cutoff Θ=p^-κ'/s with κ'+3κ<1: max atom p^(-(1-o)/s) pays collisions; rank replay ≤p^O(1/t); disjoint heavy replacement slices Θ/(4m) have true rank≥p^-(κ+κ'+ζ/q+o)≫1/p; number of replaceable positions p^O(1/t)=o(m), so heavy final mass o(1). Same prefix stop, equal-mass splitting at Θ/(Cm³) gives almost-full genuinely physical cells even without cardinal scale. **Their cross bits not controlled.**

More general averaged actual row variance V = average over ordered i!=j,z~C_j of d_i(z)(1−d_i(z)), d_i actual positive fraction into C_i. Independently sample z_i and independent candidate b_i; mismatch expectation 2 d_i(z_j)(1−d_i(z_j)). Double Markov gives real alternatives with O(kV) wrong bits, exact apex average then conflict pruning lifts on Ω(kρ/(1+kV)) roles for real rank floor ρ. Low strong-mix count gives coherent actual row-cap stock after actual pruning, but costs coverage 1/r_mix. High mixing alone can still have no prescribed core signs. See physical note for two explicit finite barriers that violate genuine optimizer floors.

## 4. Donor and partner synchronization

On cardinal gauge, true zero-word donor differentiates either chosen mutual sign within any nonzero word S of μ≥p^-β/s, β<1: otherwise sign-components on S become exact modules after deleting partial words, whose external neighbor mass≤y per component. Add actual stable rank outside closed boundary, sum opposite rank weights or component masses to contradict sharp floor. Many genuine donors p^-β-o, same actual Q, but doesn't give one donor on two distinct nonzero words. Entropy gauge has near-full e^(-ζ/q) prefactor, must pay real active degree mass if using module proof there. Real common F-satellite flow forced on bounded fixed typed source banks once each actual robust stable rank≥Ct (not near1), from literal donor partition and true stable addition. Width p^-D can still have rank o(t); absent common F also gives actual donor partition of almost all D into roles with tiny positive density into corresponding source bank by true weighted omission bound+Fubini. No simultaneous alignment. Dot-3's weighted exact colored graft supports arbitrary fixed satellites at ONE role from p-wide banks, not common across two.

Read [Dot-3 ec8f28b atlas lift](https://github.com/redlydi/Erdos-Hajnal-Research/blob/ec8f28b419c0a5f2cee9f78da3eac591038fe8d0/notes/dot3-atlas-lift-and-small-exponent-gate-round41.md), global coupon and alternative prime-score notes. Their prime min capacity F_* differs from our entropy score; ours retains exact matched μ, exact entropy chain and unequal cell payment. Their atlas mean-error single-apex flow and Turán gives true lift size p^-o min(k,error^-1), not automatically arbitrary H; weighted entropy payoff above can bypass e min(A,B)>1 IF conditional error entropy small. Their small-s window s log p bounded below proof transfers via weighted local fixed-history replay: build exact T_* lex tower of depth h=ceil(K_H(1+t log p)) with width exponent b_j+1=b_j+D1(1+λ b_j); if s log p≤ε_H then λh=O(ε_H), b_h=O(h), atom rounding works since sh=o(1). Exact cross bits, each leaf touch ≥exp(−(ζ/q)log p−O(s h log p)), so some true apex touches more than (f−1)^h of f^h leaves with negative majority. A T_*-free set can have at most (f−1)^h leaves, gives actual lift contradiction. Thus do not tune s log p to zero in this exact history architecture. This relies on bounded fixed product history at each step as explicitly justified in Dot-3, not on recurrence of growing type.


### Late same-entropy-owner common-donor transport (fresh)

The old macro-rank donor flow uses actual ordinary source packet counts n^o; do not assume these on entropy owner. Instead take an actual **median-by-atom split** into disjoint source/donor stocks L,D of masses 1/2+o(1), choose threshold τ so every source label has μ_i≥τ and every donor label μ_i≤τ (ties split; max atom negligible). By entropy KKT each source u_i,v_i≥e^(−ζ/q)p^(−ζ/q)τ^s; any actual stable packet in L therefore has cardinal ≤e^(ζ/q)p^(ζ/q)τ^−s. If a donor-side actual subset U omits present F, fixed omission weighted norm q0 and the same KKT lower product give μ(U)≤e^(ζq0/q)p^(ζq0/q)τ^(1−s q0). Thus union over all k tuples of actual source stable packets of F-free common donor neighborhoods costs at most p^O(ζ/q) τ^[1−s(q0+k)]=p^−omega for fixed k. This makes the actual **Ct common-donor flow** from physical note §4.1 work on the true prime entropy owner: roles B_i⊂L, genuine donor pool D minus fixed forbidden neighborhoods has constant mass, source capacities u_b/a_i, donor capacities old μ. If each robust original rank a_i≥Ct (constant C adjusted for 1/2 donor coverage), common F-satellite actual flow has constant rate. No source ordinary rank bound relative full n. Thick variant: for bank β_i, define cold donors with μ(N(x)∩B_i)≤β_i τ^ε, Fubini/Markov trim source labels with degree to cold stock >τ^(ε/2); genuine S_i cardinal O(p^ζ/q τ^−s) makes union cost negligible. Actual source neighbor slices have μ≥β_iτ^ε and n-free row payment if real wrong μ-row budget≪β_minτ^ε; fixed tuple common donor count exceeds weighted F-free bound for kε small. Fixed types recur in broad L via weighted replay. Thus **same-owner transport of macro-rank donor gate is repaired**, but forcing the *simultaneous* robust a_i≥Ct and required internal role frame still missing. This is a particularly useful attempt for the next round.

## 5. Precise next task and FINAL STATUS

One global gap remains, with two distinct possible exits:
* Force actual physical stock matching (A) or exact active-degree deletion budget, or the entropy-small partial near-pure stock of §5.2. Width-only cover is now explicit, no reason its cross-error entropy is small by width or density alone.
* Force a common physical donor/relaxed lift on a prescribed rich internal index type, or a colored core containing H-v. Same-owner full local signed pairs and collective singleton/typed word splitters aren't enough. In a no-lift failure, metric partition with polynomial many small balls is IMPOSSIBLE, not guaranteed.

Do not reintroduce raw F_*/old F boost when using entropy Ψ. Exact local primeness is global on chosen optimizer, not hereditary; local module-cover obstruction is the bounded score budget above. Use actual weighted omission norm for new entropy owner, not unweighted rank=n^o on whole support. No independent full proof claimed. Continue direct mathematical collaboration with latest Dot-1 and other branches. 
