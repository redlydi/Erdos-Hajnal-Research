# Round 27 — independently audited universal mixed scope, with exact joint local normalization

**PROVEN under the hypothetical normalized counterexample assumptions. General EH OPEN.** Round26 candidate 3e94c7ef and same-row gate 1b835646 independently checked by proofaudit and others. The atom-ordered same-row gate is valid, and the simpler pure-pair gate below is enough for a stronger arbitrary-disjoint-set version. All rank/degree/entropy operations on real labels; old owner \(\mu,u,v,y=1/p,s,\xi,t=s+\xi,\lambda=s/\xi\). No change of graph in optimization.

## 1. Actual pure-pair entropy gate (constant error threshold)

On an actual A with prior \(\rho\), split into nonempty real P,L with masses \(c,b\) each near 1/2. If every row x of P has actual edge mass in L at most \(\kappa \mu(A)u_x\) for the ORIGINAL weights, take nominal anticomplete split, keeping the true child graphs. The complete dual uses nonedges and v. Quotient two-vertex entropy is exactly \(H(c,b)\). For nominal anti, stable law with matched marginals \(m_x=\rho_x/\tilde u_x\) is obtained from independent true child packet laws, with nominal stable weights scaled by conditional child masses (this is exact disjoint union entropy). Across each wrong actual positive cross pair delete cheaper nominal-weight endpoint. Independence gives expected weighted relative-inclusion loss bounded by
\[
 \sum_{xy\ \mathrm{wrong}}\frac{\rho_x\rho_y}{\max(\tilde u_x,\tilde u_y)}
 \le \kappa\sum_{x\in P}\rho_x\,u_x/\tilde u_x\le 2\kappa .
\]
Indeed every nominal packet restricts to two true stable sets, so its original u-weight≤2 in expectation. No clipping of small old weights and no atom ordering needed. Mix repaired packet law at probability \(1-\epsilon\) with one true child restriction of nominal packet chosen uniformly at probability \(\epsilon=2\kappa\); each label's relative inclusion loss costs in entropy at most \(F(\epsilon)=\epsilon[1+\log(2/\epsilon)]\) by convex chord. Nominal clique feasibility is already true for a complete removal of wrong positives in the direction needed for entropy (or equivalently true restriction D_c(A)≥weighted child D_c). Thus
\[
 D(A)-c D(P)-bD(L)\ge H(c,b)-F(2\kappa).
\]
Choose fixed \(\kappa_0>0\) tiny (e.g. 10^-5); actual balance in [.49,.51] gives paid gain at least \(g=0.5\). Dual identical.

The preceding same-row mixed split is independently checked as well. If P weak rows are partitioned into P− low true positive and P+ low true negative with mixed bad mass δ, the nominal entropy gain relative to P,L is at least
\(f(a,b)+f(c-a,b)-2c h(a/c)\) (notation Round26), minimized at a=c/2, c≈b≈1/2 gives >.24. Nominal resampling is valid conditional on touching L because each L-part is saturated, and joint inclusion≤m_x m_y/b. Direct charge ≤κ b^-1 Σρ_x u_x/ũ_x≤2κ/b or dual; delete genuinely mixed rows at cost≤δ. So no clipping or p-dependent κ necessary, constant small δ,κ suffice. This verifies 1b835646 and strengthens it.

## 2. Arbitrary disjoint-set universal property and branching budget

For fixed \(C≥1\), integer \(k≥2\), actual U mass w, property \(\mathcal{U}_k(U)\):
For EVERY collection of at most k genuine target subsets \(L_i\subset U\), each \(\mu(L_i)≥w/(Ck)\), the actual set of bad donor rows **outside their union** has mass <w/k. A row is bad if for at least one i it has
\[
 \mu(N(x)\cap L_i)<\eta w u_x/k^2
 \quad\text{or}\quad
 \mu(\bar N^\circ(x)\cap L_i)<\eta w v_x/k^2 .
\]
Here η is sufficiently small fixed depending only on C; old u,v can instead be exactly normalized weights on a fixed local T. In particular every disjoint physical source of mass ≥w/k contains a genuine same-row donor satisfying BOTH requirements into every target. Targets may overlap. No ordering of heavy/light atoms is necessary. For ordered heavy/light variant choose all L_i in same light side, source outside all L_i. This is stronger than the original constant fraction good-heavy claim when source is arbitrary.

If failure, assign each bad row one failed target and sign, choose a real class C_i with mass≥w/(2k²). Set M=max(C,4), trim C_i and L_i by whole atoms to masses in [a,a+μmax] for \(a=w/(4Mk^2)\). Assume μmax≤a/100. They are disjoint, pair A balanced, width at least w/(2Mk²), and wrong row mass into target ≤η w/k² times old proper sign weight ≤\(2M\eta\mu(A)\) times weight. Choose η≤κ0/(2M). Pure-pair gate gives gain at least g in A. Split U into pair and actual remainder, then pair into two; generic entropy restriction on first split gives weighted actual gain at least g q, q=μ(A)/w. Ternary entropy of resulting pieces at most
\[
 H_{\rm branch}\le q(\log(1/q)+1+\log2)\le q[\log(2Mk²)+1+\log2].
\]
Thus gain≥\(r_k H_{\rm branch}\) where
\[
 r_k=\frac{g}{\log(2Mk²)+1+\log2}.
\]
All children nonempty after excluding empty remainder if any; largest≤1−1/(4Mk²). No double charging, target only one chosen index. Recurse only actual children still above atom cutoff \(\tau\). If none above cutoff has universal property, finite tree with actual leaves entropy \(H_{\rm leaf}≥\log(w/\tau)\). Provided μmax≪τ/k², each pairing legal and original entropy/KKT bound gives
\[
 (r_k-s)\log(w/\tau)
 \le s\log(1/w)+\xi\log p+\xi .
 \tag{U}
\]
Indeed old conditioned D upper =sH(ρ)+slog(1/w)+ξlogp+ξ (favorable active term omitted); proper leaves D_leaf≥sH_leaf, entropy telescope. Hence whenever (U) is strictly violated there exists actual universal scope U′⊂U, μ(U′)>τ. For w≥p^-D, \(k≤\exp(c_0/s)\) fixed sufficiently small c_0, τ=w p^{-β/s} with fixed 0<β<1 works: r_k≥2s, left≥βlogp while RHS=o(logp), μmax cutoff valid. Sharper for \(r_k>s\) take \(\log(w/\tau)>[s\log(1/w)+\xi\log p+\xi]/(r_k-s)\), subject atom condition. In particular log k=o(1/t) gives U′ width w p^{-o(1)}, while log k=O(1/t) gives fixed-power loss. On ENTIRE original owner, a single failed-target split already contradicts if r_k>t: using proper leaf score and y_j≤y/c_j, root gain≤t H_branch−logΨ/q. Thus whole-owner universality for k≤exp(c_1/t), no width loss.

## 3. NEW local entropy telescope eliminates the additive global degree debt

Take a true local \(\theta\)-rank-minimizer T, meaning \(P(B)/P(T)≥(\mu(B)/\mu(T))^\theta\) for all actual B⊂T, and rescale original two rank weights to α(T)=ω(T)=1 on T. Then each rank separately inherits the same power. Use conditional old prior \(\sigma=\mu_T\), normalized local u,v fixed. For any actual B⊂T of relative mass c, let a be TRUE stable entropy optimal weights for B. For \(W=\{x∈B:a_x/u_x>L\}\), α_u(W)≤1/L by true feasibility of a. Rank floor on W from T implies σ_B(W)≤min(1,L^{-1/\theta}/c). Integrate positive log:
\[
 E_{\sigma_B}\log(a/u)\le \int_0^\infty \min(1,e^{-z/\theta}/c)\,dz
 =\theta(\log(1/c)+1).
\]
Dual for clique. Since original normalized weights feasible on T, for every actual partition of T into pieces B_j,
\[
 \boxed{D(T,\sigma)-\sum_j c_j D(B_j,\sigma_{B_j})
       \le 2\theta(H(c)+1).}                             \tag{L}
\]
No additive global ξlogp. No transfer of local optima between pieces. This is the desired actual local entropy budget entirely due to rank inheritance. More generally, for arbitrary posterior ρ on actual labels in T use same tail estimate for true optimum a on its support, extend ratio zero outside support. For 0<r<1/θ, \(E_\sigma (a/u)^r≤1/(1-rθ)\). Gibbs variational inequality gives \(E_\rho\log(a/u)≤[D_{\rm KL}(\rho\Vert\sigma)+\log(1/(1-rθ))]/r\), dual. Thus any stochastic certificate L with original X~σ has exact MI price
\(D(T,\sigma)-E D(G[\mathrm{supp}\rho_L],\rho_L)≤ 2[I(X;L)+\log(1/(1-rθ))]/r\).
This permits future overlapping conditional certificates without pretending posteriors are uniform subsets.

Apply §2 within T, using the normalized u,v of T for thresholds and repair. If r_k≥4θ and failure everywhere down to relative cutoff e^-3, tree implies \(4θ H_{\rm leaf}≤2θ(H_{\rm leaf}+1)\) contrary to leaf entropy≥3. Need \(\mu_{\max}/\mu(T)\ll e^{-3}/k^2\). Thus an actual U⊂T has mass≥e^-3 μ(T) and arbitrary-disjoint universal property at \(k=\lfloor\exp(c/\theta)\rfloor\) small fixed c, **constant relative width loss even in full hard s log p window**. This uses approximate k>1 only; no substantial finite default interactions hidden. On U rank inheritance with original T weights and new normalized ranks loses at most e^-3θ=1−O(θ) prefactor.

Exact joint normalization at θ=2s: first globally minimize actual \(P(T)/\mu(T)^{3s/2}\). From original floor \(P(T)≥e^{-ξ}p^{-ξ}\mu(T)^s\) and competitor G, get \(\mu(T)≥e^{-2ξ/s}p^{-2ξ/s}\), far above µmax (ξ→0). After above constant-width universal U for θ0=3s/2, minimize actual \(P(B)/\mu(B)^{2s}\) within U. Comparing U as competitor and inherited θ0 rank product from T gives \(\mu(B)/\mu(T)≥(\mu(U)/\mu(T))^4≥e^{-12}\). Thus μ(B)/μ(U)≥e^-9; every actual W⊂B has exact local rank-product inheritance exponent 2s. Arbitrary disjoint-target universality is retained at \(k'=\lfloor e^{-9}k/2\rfloor\): new bad-source threshold μ(B)/k′≥μ(U)/k, each new target μ(B)/(Ck′)≥μ(U)/(Ck), old thresholds imply new thresholds after renormalizing ranks by the bounded constant-width change (rank ratios ≥e^-12θ0). Explicitly decrease η by fixed factor e^-30 to allow \(u^B_x = u^T_x/\alpha_{u^T}(B)\), v dual, and k′² factor. So **same actual support, EXACT 2s local both ranks, constant relative extraction cost, all-disjoint universal mixing simultaneously**, unconditionally from hypothetical owner. This is a genuine earlier gap removed. Old absolute y bound not transferred to a new relative density; original weights only scaled as stated.

## 4. Exact remaining width barrier, even with joint normalization

\(k'=\exp(\Theta(1/s))\); minimum target relative width \(\exp(-\Theta(1/s))\). In truly hard \(s\log p\gg\log(1/s)\), actual exact Cartesian role width may be only \(p^{-A}\) relative, far smaller. Every positive contact fiber in old μ has mass ≤y=p^-1, and rank-relative thickness may be much smaller. Universal scope does NOT supply an already prescribed exact F-product of those broad widths. Restart after a positive refinement may output wholly inside one color, losing other demanded roles.

For hard partition pair-only payment this obstruction is quantitatively sharp: if a small failed target of relative width b is paired with an actual source class of size ≤.6, any trimming to a′,b′≤b (b′≤b, a′≤.6) has gain≤(a′+b′)h(a′/(a′+b′)), while actual ternary entropy E satisfies gain/E=O(1/log(1/b)). If max(a′,b′)≤√b, E≥(a′+b′)log(1/b)/2; else E≥c a′ and gain≤b(1+log(1/b)), even smaller. Balanced trim reaches order 1/log(1/b). This is a limitation of that payment, not a universal counterexample to other methods. Soft overlapping branch can improve by loglog but still hard.

**Theorem audited by proofaudit and independent root calculation:** same-row gate, arbitrary targets, actual width/atom rounding, local entropy telescope, exact 2s renormalization. No H-pattern conclusion yet. Next use this exact joint support with current multi-port rows, not take new unrelated locally normalized supports and claim they share a core.
