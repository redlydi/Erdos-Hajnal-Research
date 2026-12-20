# Round 26 late lead — same-row mixed directional gate on atom-ordered trees

**Derived entropy gate (ent; root algebra check, additional independent audit requested for next round). General EH OPEN.** Unlike separate sign flows, this uses the same heavier physical rows for both signs. The theorem below is a target for applying the fresh probe closure, NOT a proof of arbitrary higher-order compatibility.

At a true node A of an actual atom-ordered partition tree, split into heavier labels P and lighter labels L, each near half of original conditional mass ρ=μ_A (greedy rounding by atoms). Let c=ρ(P), b=1−c. Use old original weights u,v. Define a row x∈P genuinely mixed if BOTH positive degree into L is at least κ μ(A)u_x and negative degree into L at least κ μ(A)v_x, with κ=p^{-2K}, K fixed. All labels and bits are actual.

Suppose mixed rows have conditional mass ≤δ. Put all other rows in P− if the positive bound fails, P+ if the negative bound fails (choose either if both fail), assign mixed rows arbitrarily. Write a=ρ(P+), c−a=ρ(P−). Keep all actual bits inside the original P and L in a nominal auxiliary graph, join P+ completely to L, make P− anticomplete to L. Denote local actual D_s+D_c by D.

For f(x,y)=(x+y)h_bin(x/(x+y)) (continuous at zero), nominal rank feasibility implies
\[
 D_{\rm nom}(A)\ge \sum_{Z=P+,P-,L}\rho(Z)D(Z)+f(a,b)+f(c-a,b).
\]
Proof: stable ranks of P− and L sum≤1, hence logarithmic minimization of their true local rank scalings pays f(c−a,b); clique ranks of P+ and L sum≤1 pays f(a,b); other local ranks ≤1. This only uses actual internal graphs. Always
\[
 D(P)\le 2h_{\rm bin}(a/c)+\sum_{\pm}\rho(P_\pm)/c\,D(P_\pm)
\]
by scaling each local sign's feasible weights by its conditional piece mass (combined ranks ≤1 on any true set). Thus nominal gain over cD(P)+bD(L) is at least
\[
 g(a,c)=f(a,b)+f(c-a,b)-2c h_{\rm bin}(a/c).
\]
For fixed c this is convex and symmetric in a: second derivative in interior is
\(-b/[a(a+b)]-b/[(c-a)(c-a+b)]+2/a+2/(c-a)>0\).
Minimum at a=c/2. For c=b=1/2, value (3/2)h_bin(1/3)−log2=0.2616... nats, so for sufficiently near half a uniform gain >0.24.

Pay actual cross errors, not nominal rank transfer. Choose nominal stable optimum weights \(\tilde u\) at prior ρ, actual nominal matched packet law with incl m_x=ρ_x/ũ_x. Conditional on a nominal stable packet touching L, its L part is a saturated stable packet for L under restricted nominal weights: otherwise replace it by higher-weight part since all selected P labels lie in P−, anticomplete nominally to L. Its total L rank is constant U_L≤1; touching probability r_L=ρ(L)/U_L≥b. Resample the L part independently from its conditional law given touching L (same marginals, same nominal saturation). Then across a wrong positive P−–L pair inclusion probability ≤m_xm_y/b, without assuming independent P and L. The clique dual for wrong negative P+–L is identical. The nominal graph has the correct actual induced graph on each of P and L; restricting ANY nominal stable packet to the two children gives total original u rank≤2, hence Σρ_x u_x/ũ_x≤2, similarly v. Delete from the sampled nominal packet mixed heavy rows and all low-weight labels ũ_x<p^-K u_x, with relative inclusion-loss mass ≤δ+2p^-K. For all remaining wrong positive cross pairs, delete the cheaper nominal-weight endpoint. Conditional-resampling bound and common orientation toward P imply total further expected relative inclusion loss ≤b^-1 p^K κ: each P− row has literal wrong old mass≤κ μ(A)u_x. Negative dual same bound. All actual repairs are genuine deletions from packets, not conclusions about modified optimizer. Use mixture ε of one true child restriction of the original nominal packet (choose child with probability 1/2, prior matched marginals halved), 1−ε repaired packet, with \(\epsilon=\delta+2p^{-K}+b^{-1}p^{K}\kappa\). The log inclusion cost is ≤ε[1+log(2/ε)] by the convex chord argument of the hierarchical note. Thus for δ sufficiently small fixed and p large, both sign losses together <0.1. Actual gain
\[
 D(A)-cD(P)-bD(L)>0.1
\]
whenever the SAME-row mixed stock has conditional mass at most δ. All entropy comparisons use one actual old μ_A.

Telescope over the true atom-ordered, near-half binary tree stopped at mass τ=w p^{-β/s}, β fixed<1, original U mass w≥p^-D. Exact leaf scores and original KKT give total weighted true gain ≤sH(leaf prior)+slog(1/w)+ξlogp+ξ=O(log p). Every node has nonnegative gain by restricting feasible weights to true children. Tree depth ≍log p/s. Hence along a random old label path the expected number of non-mixed nodes is O(log p), i.e. weighted fraction O(s) of the common depths. At most other depths a positive conditional fraction δ of SAME actual heavier rows simultaneously have both positive and negative contact to the SAME lighter stock, at old rank-relative widths κ μ(A)u_x and κ μ(A)v_x. This is stronger than aggregating separate sign-rich rows. It is not a claim that one root works in every depth, nor that several such rows form a prescribed F. Iterating conditional typed stocks can lose the near-half and atom-order assumptions; prove those before attempting composition. Next: independently audit and exploit the same-row stock to force broad separated miss profiles under diffuse exact product packing.
