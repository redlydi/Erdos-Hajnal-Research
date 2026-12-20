# Round 27 — direct transfer from entropy gain to actual original rank potential

**PROVEN auxiliary bridge, not an EH closure.** Obstruction worker's ratio-bin argument; root checked the exponential moments, signs, and width. Useful for future combined branching and probe/cylinder gains: genuine entropy improvement in an actual scope is not silently equated with its old-weight rank deficit.

Use original normalized entropy owner and weights, \(\alpha_u(G)=\omega_v(G)=1\), \(\mu\) exact matched prior, \(P(A)=\alpha_u(A)\omega_v(A)\), \(s=r/q,\xi=\zeta/q,p=1/y\). Rank potential \(E(A)=\log P(A)+\xi+\xi\log p-s\log\mu(A)\). For real B of mass w>0 put conditional prior \(\rho=\mu_B\), \(D_{\rm old}(B)=-E_\rho\log(uv)\), true optimal \(D(B,\rho)\), and entropy gain \(G_B=D_{\rm old}(B)-D(B,\rho)\ge0\). Then there is a real nonempty T⊂B satisfying
\[
 \mu(T)\ge c\,w(s/M)^3,\qquad
 E(G)-E(T)\ge G_B-s\log(1/w)-O(s\log(M/s)), 
 \quad M=\log(1/w)+2\log((e+\log(1/w))/s)+10,
 \tag{R}
\]
with absolute constants for small positive s, independent of p and width. Therefore if an entropy branch creates enough G_B to exceed actual entropy admission cost s log(1/w) by log(1/s), it yields a genuine large rank drop after small additional width loss, not an assumed new optimizer.

**Proof.** Let true entropy optimal weights on B at ρ be u′,v′ (not old weights inherited as optimum). R_x=log(u′_x/u_x), S_x=log(v′_x/v_x). Each expectation nonnegative by original feasibility, and sum expectation G_B. Original matched law on saturated stable sets I gives \(\sum_{x\in B}\mu_x u′_x/u_x=E[u′(I∩B)]≤1\), hence \(E_\rho e^{R}\le1/w=e^\ell\), \(\ell=\log(1/w)\), dual for S. Thus P(R>M)≤e^{ℓ-M}, \(E[R1_{R>M}]≤(M+1)e^{ℓ-M}\); similarly S. On union of upper tails contribution of positive R+S ≤O((M+1)e^{ℓ-M})=O(s) (if one not in its upper tail, its positive part ≤M). Mass of union negligible. Also \(E R^+≤\ell+1\) by integrating min(1,e^{ℓ-t}), and E R≥0 gives \(E R^-≤\ell+1\), dual. Discard R or S below −8M after upper-tail trim; weight discarded on these negative tails ≤1/4 and their R+S contributions nonpositive outside old upper-tail union. Partition remaining actual labels by mesh s in the square [−8M,M]^2, ≤N=O((M/s)^2) bins. Discard any bin of conditional mass <s/(100 M N) (positive sum loss ≤s/50). Retained mass≥1/2, normalized average R+S≥G_B−O(s). In bin C lower endpoints R_C,S_C yield α_u(C)≤e^-R_C, ω_v(C)≤e^-S_C by true local u′,v′ feasibility; hence −logP(C)≥R_C+S_C. Mesh loses ≤2s. Let q_C be bin conditional probabilities after retention and c_C original prior ρ bin mass. Average R_C+S_C+slog c_C≥G_B−O(s)−slog N because \(\sum q_C\log c_C=\log(\text{retained mass})-H(q)\). Some actual retained bin attains at least this. Its width w c_C is ≥c w s/MN≥c w(s/M)^3, and \(E(G)-E(C)=-\log P(C)+s\log \mu(C)\). This proves (R), no fake change of measure/rank.

**Converse/local accounting.** On actual rank-minimized T with \(\theta\)-inheritance, normalize old two ranks to1 and use actual conditional prior. For local entropy optimum a on whole T, \(\mu_T(a_x/u_x>L)≤L^{-1/\theta}\) by rank floor on that actual high-ratio set. Hence expected log positive ratio≤θ, dual; true D_old−D(T)≤2θ. Original unscaled expression differs by logP(T), so \(0≤G_T+\log P(T)≤2\theta\). This verifies near-equivalence of entropy and rank deficit for genuine local minimizers, and agrees with the separate partition telescope in 92c2824. All constants refer to actual weights.

## Remaining issue

A finite local pure rectangle at rare target width p^-A can supply true rank debit \(\log(1/s)\), but this can be smaller than its admission cost sAlog p in the hard window. Many disjoint narrow certificates do not automatically add. Equation (R) avoids losing another power of p when a large entropy gain DOES exist, but no universal method to force it established. A true multi-port or high-complexity failure-code payment is still needed. General EH OPEN.
