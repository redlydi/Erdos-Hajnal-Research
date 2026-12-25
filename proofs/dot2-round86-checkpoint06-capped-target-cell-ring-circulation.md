# R86 CP06 — native ring circulation with per-label target-cell caps

PROVEN gluing lane + root checked. Strengthens CP21 R85 to control actual conditional destination-cell concentration, not global single-lap closure. Actual old price CP15, no LOGCARD transfer.

Assume fixed k≥3 disjoint original banks A_i, each pair old width w_i and balance as in R85 CP21. Fix d≤.1, integer K≥1, and for each actual A_i one common physical partition into cells C each μ_i(C)≤b≤d/(800K); μ_i=m|A_i/m(A_i). Require max μ_1 atom≤d/20, t≤.02, and
```
t[log(24K/(d w_i))+1] ≤ h_*/2 ,   h_*=h_bin(.02 d/K)
```
for every seam. Put c_*=h_*^4/(2·10^7), L=300 K/(d² c_*). Then actual prescribed-sign conserved flow exists of mass g≥1−d on each seam, common exact submarginals b_i≤μ_i, native point cap L μ_i μ_{i+1}/max(original required-sign prices), AND for each actual source x and any one target cell C,
 Σ_{y∈C}F_i(x,y)≤μ_i(x)/K.
Thus after removing source rows whose throughput b_i(x)<μ_i(x)/2 (lost marginal mass≤d), conditional per-target-cell probability ≤2/K. Repeated finite history may exclude any h fixed cells at cost ≤2h/K, always on actual labels with same source history.

Proof. Encode by a finite directed circulation network with actual vertices of throughput ceiling μ_i; for each source x and target cell C insert intermediate node (x,C), edge x→(x,C) of capacity μ_i(x)/K, and actual prescribed-sign pair arcs (x,C)→y∈C of native capacity as stated. Only these arcs admit physical sign. Maximize common seam mass g; conserved actual throughput gives same mass and marginals. If g<1−d, restrict residual network to positive residual actual throughput and positive residual arcs. It is acyclic (a directed cycle increases legal circulation, including intermediate nodes; simple cycle increments each actual vertex once). Topological cut at half residual mass at role1; same progression as R85 CP21 yields actual X⊂A_i suffix, Y⊂A_{i+1} prefix each μ≥d/3. For any actual x∈X,y∈Y desired arc, at least one of its star or pair arc is saturated since otherwise the residual path would violate order.

For every x, at most K stars saturated, by throughput≤μ_i(x). Select target cells independently with probability θ=1/(4K). Y' is intersection Y with selected cells; X' retains x for which NO saturated star is to a selected cell. Expected loss of μ_i(X)≤μ_i(X)/4, so Pr[μ_i(X')≥μ_i(X)/2]≥1/2. For Y', mean θ μ_{i+1}(Y), variance≤θ b μ_{i+1}(Y), so Chebyshev failure probability at half mean ≤4b/(θ μ(Y))≤12b/(θ d)≤.06. One realization satisfies μ_i(X')≥d/6, μ_{i+1}(Y')≥d/(24K). All actual desired arcs X'→Y' then use unsaturated stars and hence their individual pair arcs are saturated. Their total actual capacity ≤g≤1.

But old union width≥d w_i/(24K) and normalized faction EACH ≥.48 d/(24K)=.02d/K. CP15 final global native seam inequality with γ0=1/2,γ=δ_floor=h_*/100 yields E_σ(X',Y')>c_* by exactly CP20 algebra. Thus total saturated actual capacity >L (d/6)(d/(24K)) c_*=300/144>1, contradiction. No edited edge or virtual pair: every intermediate arc path simply encodes ONE literal physical edge. Composing many seams into single directed cycle still needs the initial closing event; intermediate caps may favor fresh cells rather than closure.

Audit: bound only for COMMON destination partition, not row-specific history guard masks. Arbitrary small old-mass masks can carry most native area on ultraancient labels. The entropy threshold tightens as K grows and must actually hold. It does not assert an arbitrary fine partition or arbitrary inverse-polynomial d allowed by original R35. No loss of distinctness across disjoint roles. Next exploit per-label cell diffusion with actual separator and history entropy, rather than decode independent marginals as joint ring.
