# R52 — Entropy forest exact tester and a direct same-bank old-price relay

**PROVEN.** Distinguish two new-law mechanisms. Fixed input pair can always be extended by a real distinguishing tester, with exact old pair and additional tagged caps. Separately, actual required-sign native coldness forces a fully guarded same-bank fork/common-opposite-neighbor experiment on prescribed X,Y. Neither by itself forces the missing cross-edge.

## 1. Exact pair-specific tester cap, including arbitrarily unequal atoms

Use physical unordered pairs e={x,y}, d_e≥0, combined endpoint incidence≤m, no comparability. Orient e from lower (m_z,id) to higher. Put
    f_e=(m_x+m_y)h₂(m_x/(m_x+m_y)),
    r_e=θ d_e/f_e, 0<θ≤2log2,
    W_θ(z)=m_z+κ_z/[(1−s)θ].
Since f_e≥2log2 min(m_x,m_y), summed r_e over outgoing edges at each actual lower vertex≤1. For each lower vertex independently choose at most one outgoing actual e with probability r_e. Selected undirected graph is a forest: a cycle in this ordered orientation would have a vertex with two outgoing edges (e.g. minimum on the cycle). This is only a cover proof device.

Consider arbitrary pair subfamily F and pooled tester cover E plus pair-specific tester marks P_e (exclude e's endpoints) whose union for each e covers every real external distinguishing tester. For active edges delete D=E∪union active P_e. Any remaining whole edge has twin endpoints in the actual G[V\D]. Components of surviving forest are literal homogeneous modules: intersecting genuine twin pairs force identical cross bit, induct along connected component. Radius ≤K^{-1}M^{1−s}. Entropy on each such component satisfies
    μ(U)H(μ_U)≥Σ_{surviving e in U} f_e
by merging forest components one edge at a time; the two-part entropy merge (A+B)h(A/(A+B)) increases separately in A,B, hence at least the merge of the two endpoint atoms. Θ(U)≥(1−s)H and actual R99.2 yields (1−s)Σ f_e≤κ(D).

Weighted demand entropy before deletion: E Σ_selected f_e/θ=Σ_F d_e. Loss from pairs meeting D bounded by μ(E)+Σ_{e∈F} r_e μ(P_e). Indeed for each z, summed incident expected weights r_e f_e/θ=d_e at most m_z. For deletion by selected P_j containing z, j cannot be incident z. Other edges selected from different lower endpoints independent; if they share the same lower endpoint, they are mutually exclusive (so conditional expected incident weight only decreases). Union bound. Thus
    Σ_F d_e ≤ W_θ(E)+Σ_{e∈F}r_e W_θ(P_e).
This is precisely the layered mincut condition for source→actual pair (d_e)→actual eligible tester (r_e W_θ(z))→sink (W_θ(z)). Obtain EXACT full record d_e and per-(e,z) cap
    r_e W_θ(z)=d_e[θm_z+κ_z/(1−s)]/f_e.
No e^{-1} factor or layercake loss. θ may be tuned, e.g. θ≈t=s+ξ to keep pooled W_θ total O(1). The entropy denominator f_e improves by large actual endpoint mass ratio, but does NOT pay arbitrary mixed full atom-product caps automatically. For a true supplied pair law Q with paid unaries, recordwise scaling d_e=Q_e/max(1,σ_x/m_x,τ_y/m_y) makes old endpoint incidence bounded (disjoint shores; if not, use factor 2). Restoring per-record factors keeps exact Q and conditional cap proportional to Q_e/f_e; pooled restoration needs its actual grade bill. No false global μ domination.

Audited by coordinator and global worker. The simpler general bounded-tuple Hall is in companion R52 proof and gives a stronger universal role-count extension, but this pair entropy forest yields finer conditional tariffs.

## 2. A fixed actual common apex does not consume every request's old capacity

For one fixed real x, input star demands v_y≤min(m_y,m_x) at actual distinct y; no total mass cap at x, provided only tester labels external to each {x,y}. For ANY leaf subfamily F, union E of all true distinguishing testers NEVER contains x. Surviving leaves and x are actual homogeneous twin module U, automatically small. If x is maximum, sum leaf demand≤μ(U)−m_x; if a leaf is maximum, its load≤m_x while others≤their masses, so same upper bound. Hence μ(U)Θ(U)≥(1−s)log2· surviving demand. Records hit at y cost μ(E) only. Exact ordinary Hall gives each v_y fully with pooled W*=m+κ/[(1−s)log2]. In particular for actual proper pair cap d_xy≤p^A m_x^(1−ds)m_y^(1−ds) and fixed coarser x, fine leaf grade m_y∈(a exp(−1/s),a], set q_x=p^A e^d a^{-ds} m_x^(1−ds), v_y=d_xy/q_x. Then exact d_xy preserved and true mixed (x,z) tester cap ≤q_x W*_z; on noncoarse tester sector m_z≤a, atom-power paid. This pays ONE anchor–tester mixed cap. Repeating separately for other endpoint does not imply a common law. General tuple/common core extension in companion theorem.

## 3. Price-ordered same-bank native relay on the originally prescribed pair

Fix old real X,Y, genuine legal weak Q(x,y), paid marginals σ,τ, required sign e. Use four actual sectors by one endpoint attaining the overall largest of u_x,v_x,u_y,v_y (ties fixed) and its price type j. Suppose selected sector mass g>0 with expensive endpoint x∈X and globally maximal old price w_j(x); conditional marginals k≤σ/g, t≤τ/g. In particular every z on this actual X-sector marginal has w_j(z)≥w_{1−j}(z). No mass comparability or age restriction.

Use original R69 one-stock native fixed-word maxflow on this real k stock for sign j: F(x,z) has both unaries≤k and true sign j, with cap
    L k_x k_z / max(w_j(x),w_j(z)),
mass ≥1−1/L−4 max(k/w_j) in its stated old atom-paid regime. (R69 proof uses literal energy/mincut and removes diagonal.) Here max k/w≤p^O K^-1 M^{1−O(s)} is negligible on polynomial g. Attach its actual subkernel F(x,z)/k_x to the ORIGINAL conditional Q(x,y), no redraw y. Then before rescaling back,
    P(z,y) ≤ L k_z t_y / max(w_targetActual(z),w_targetActual(y))
on each literal cross sign: denominator max(w_j(x),w_j(z)) dominates BOTH actual possible price types at y and at z. Also P(x,z)=F (actual j sign). z distinct from x by true nonloop kernel, z∈X unlike y∈Y. Any genuine cross e event of mass b in this experiment yields old original unit native at least g² b/L after scaling, with actual original unaries σ,τ. Thus if direct native superpoly cold, nearly all retained true records have z-y WRONG sign 1−e. Two honest cases:
- j=e: z actual same-bank required-sign neighbor of x and opposite to y, a real splitter;
- j=1−e: z a real common opposite neighbor to x and y.
Both new mixed faces at their TRUE consumed signs are paid, not just wrong sign billed at desired price. Old pair xy remains actual e but only its previously established proper caps are claimed. For the other expensive sector swap roles. This is a genuine rewire/forced-ineligibility test on the ORIGINAL BANK, not an external receiver.

## 4. Actual induced proper motif within the same fork cell

On cold j sector define real per-record subkernel t_r(z)=F(x,z)/k_x·1_{G(y,z)=1−e}, r=(x,y). Its total average is as above, and all literal signs to both roots fixed. If a target J is already justified EH (e.g. proper induced graph in least-order bad H argument), can select whole actual J in THIS SAME signed physical cell with true unary kernels and all fresh proper faces paid, not multiplying independent marginal success. At every actual record, grade t_r by real m_z∈(a exp(−1/s),a], discard grade mass γ<a^{K_1 s}, total ≤M^{K_1 s}/(1−e^{-K_1}); conditional ν≤poly(p)m^{1−Ds} by actual t_r cap and old floors (conditional grade factors included). Actual hom cardinal ≤e K^-1 a^{-s}=L_a. Let n=(2L_a/c_J)^{1/δ_J}+|J| and N=ceil(p^C n) iid ν labels. Unless collisions, every remaining n labels contains J by its actual justified hereditary EH property, so greedily pack vertex-disjoint actual copies until <n remain. Take each selected true labeled copy with mass |J|/N, total ≥1−p^-C−N²maxν; averaging gives each leaf role conditional unary ≤|J| ν and each fresh j-face ≤N^j product ν by actual sample slots. Multiply by ORIGINAL grade mass γ and pool on true records, not separately normalized histories. The new roots-to-each-leaf native bills retain the earlier L times fixed |J|. Fixed-size fresh-face atom exponents absorb grade count only through actual geometric bounds; for projections omitting one old pin use its actual unary and conditional fresh cap. No statement all old pinned pair faces paid if missing in input. All induced internal J signs literal, but orientation across X/Y fixed as above; H with no matching cut can survive this pattern. The price-ordered opposite sector does not yield a universally desired positive return.

## 5. End point

Exact old pair splitter transport and exact price-ordered internal relay remove the need for endpoint age comparison or hypothetical shared tester. The next step is force an actual same-bank *correct* cross return, or contradict positive optimizer by robust simultaneous patterns (not a path or unmarked quotient). In the cold regime the literal native wrong-direction patterns are precisely established. There is no universal theorem that these patterns force arbitrary fixed H.
