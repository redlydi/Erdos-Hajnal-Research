# Round 170 — Stochastic history payment and actual local cold split

**PROVEN stochastic extension of the R169 hereditary ledger, and a polynomial-D cold-split extraction from the newest Astra normalization. Narrow-role width OPEN.** A real history trim does not have to be a disjoint partition of physical labels: the same vertex can occur in kept and rejected histories. This round proves that arbitrary such overlapping history branches can be incorporated with only the old exponent d times their branch entropy as debit, by a fractional reference on the TRUE original vertex law. This allows actual cold-split rank income to be charged on the original prior even after overlapping history selection. Imported Astra's finite packet arguments, but NOT its R35 score/radius. The remaining issue is to force enough such actual cold-split gains or the direct required-sign native return.

Sync Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 ed28074496ee64f05486bbdd120130dcd55c137f; Astra NEW 00b272003b8a163c0ebfb0a067d0e8a8dd326e21. Read actual proofs/astra-global-eh-final-synthesis.md sections 1–7 (new checkpoints 1–8). Sections 4–5 supply the finite packet domination and simultaneous history minimization; section 7 remains forest-only with marked-chord gates. Use our actual R64 logcard hereditary floor, not Astra's R35 t=s+xi or R35 stationarity. No new agents, Codex or Lean.

## 1. Stochastic physical history trees

Use the original actual probability m, original unit-feasible u,v and true hereditary floor P(C)=alpha_u(C)omega_v(C)>=K m(C)^d on EVERY real stock C, as in R169 (e.g. original logcard d=3epsilon). Fix an actual stock W and a prescribed probability sigma on W. A finite history tree has nodes indexed by actual histories, with each node C carrying a nonempty actual stock S_C subset W. Root stock is W, and a child stock is an actual subset of its parent's stock. Repeated/overlapping stocks are allowed. There is one genuine joint law of an ORIGINAL vertex z~sigma and a terminal history A, supported only where z belongs to every actual stock along that history. Write r_C for the probability of traversing node C, p_C(D)=r_D/r_C for child probabilities. Ignore branches of probability zero (or use limits). No use of independent marginals here: the actual joint law is provided, for example by selecting a role of a real old record and revealing one actual history event.

At each internal node choose scalar local code factors l_C(D)>0 and t_C>0 with sum_D l_C(D)^(1/t_C)<=1. Define the actual average telescoping debt
    L_C=sum_D p_C(D) log[P(S_D)/(P(S_C) l_C(D))].
The factors may be genuine locally feasible products on an actual representative quotient (as in R169), or the scalar history choice in section 2 below, which does not assert any graph adjacency. The finite Gibbs inequality and telescoping along the REAL joint history law give
    sum_internal r_C [t_C H(p_C)-L_C]
        <= log P(W)-sum_terminal r_A log P(S_A).       (170.1)
This is the same algebra as R169, except probability flows are genuine history probabilities, not original masses of disjoint stocks. In particular stocks reused on two branches do not silently double their prior.

The key is the terminal reference. Disintegrate the actual joint law into the conditional terminal-history probabilities k(A|z) at each z with sigma_z>0. For every other original label put all reference transition mass at one separate exterior symbol *. Define
    a_A=sum_z m_z k(A|z),   a_* the remaining reference mass.
This is a genuine probability on the terminal histories plus exterior, constructed from the SAME original m. Since k(A|z)>0 only when real z lies in S_A, a_A<=m(S_A); no need for the S_A to be pairwise disjoint. The actual history mass is r_A=sum_z sigma_z k(A|z). Finite log-sum (the same stochastic kernel on both measures) gives
    sum_A r_A log(r_A/a_A) <= D(sigma||m).
Indeed the joint relative entropy of sigma_z k(A|z) against m_z k(A|z) is exactly D(sigma||m), and forgetting z cannot increase it. Exterior actual mass zero is harmless. Hence
    sum_terminal r_A log P(S_A)
       >= log K+d sum_A r_A log a_A
       >= log K-d H(r_terminal)-d D(sigma||m).
The first inequality uses the HEREDITARY ORIGINAL floor on actual S_A and a_A<=m(S_A), never a floor for a new measure. The terminal entropy chain is H(r_terminal)=sum_C r_C H(p_C), irrespective of overlaps. Thus we prove:

Theorem 170.1 (overlapping stochastic physical history payment). Under precisely these hypotheses,
    sum_internal r_C [(t_C-d) H(p_C)-L_C]
         <= log(P(W)/K)+d D(sigma||m).                 (170.2)
The root probability, actual reference and all original price vectors are unchanged. This generalizes R169 to stochastic history trees with overlapping physical banks, without charging the same vertex's reference mass repeatedly. The fractional terminal reference is only a comparison and never a new optimizing prior.

## 2. Arbitrary history revelation has only d times entropy as debit

For any node that merely reveals a real history choice (conditioning, mask, retained/rejected event, or other stochastic branch), no structural split of its physical stock is needed. Choose the scalar factors
    l_C(D)=p_C(D) P(S_D)/P(S_C),   t_C=1.
Because every child is a real subset, P(S_D)<=P(S_C), so sum_D l_C(D)<=1. They are genuine scalar probability-code factors; no virtual graph or claimed physical sign is used. Their exact average debt is L_C=H(p_C). Thus their contribution to (170.2) is
    -d r_C H(p_C).                                   (170.3)
This is an exact entropy toll, even if child stocks coincide and the chosen history reveals no actual vertex. It is not a one-unit charge per stochastic trim, and it does not depend on the narrowest atom. One may insert infinitely growing finite numbers of actual history refinements with total exact toll d times their average branch entropy. This is the NEW payment mechanism: no loss of disjointness or renormalizing after every trim. True structural split nodes can use R169's genuine local quotient factors, so their signed gains add with their original path probabilities.

If the starting sigma satisfies sigma_z<=D m_z^(1-a) as in R169, the available total budget is still
    log(P(W)/K)+ d[log D+a H(sigma)]/(1-a).
All arbitrary history selection tolls enter the left side only once via (170.3). This does not imply they are always affordable, but is a precise accounting of their accumulated cost.

## 3. Astra simultaneous normalization on our original hereditary floor

Fix two disjoint actual prescribed cofibers X,Y with a genuine weak pair law f of total one on the FULL required literal sign e. Its unaries sigma_X,tau_Y satisfy <=D m with D>=1. Let w be the original conflict price for e (stable u for required edges, clique v for required nonedges). Define native maxflow Gamma with endpoint caps sigma_X,tau_Y and arc caps sigma_X(x)tau_Y(y)/max(w_x,w_y) on the true required-sign pairs. No arbitrary extra pair masks are included.

Take actual mincut. It deletes actual labels costing total unary <=Gamma and leaves an actual rectangle whose raw native arc sum under the original unaries is <=Gamma. The full old weak law survives with mass b0>=1-Gamma, because its two exact marginals pay the two actual deleted stocks. Condition to this retained history law f0, with unaries <=D0 m, D0=D/b0. Let X0,Y0 be its actual projections (possibly smaller than the mincut rectangle). No sign or endpoint is substituted.

Fix alpha with 2d<alpha<1. Over all subsets I of positive f0-history mass minimize
    P(B_X(I)) P(B_Y(I)) / f0(I)^alpha
where B_X,B_Y are its actual projection stocks. Existence is finite. Put b1=f0(I), X'=B_X(I),Y'=B_Y(I), and let sigma',tau' be the measured conditional marginals. Since m(X'),m(Y')>=b1/D0 by the actual unary cap, comparison with all f0 histories and (169.1) give
    b1 >= [K^2 D0^(-2d)/(P(X0)P(Y0))]^(1/(alpha-2d)).
In particular if Gamma<=1/2, total ORIGINAL history mass beta=b0 b1 satisfies
    beta>=B:=(1/2)[K^2 (2D)^(-2d)]^(1/(alpha-2d)).     (170.4)
Note K<=1 via the full-stock floor. This is polynomial in D with explicit exponent 2d/(alpha-2d), no atom ratio or comparable grades.

For ANY real S subset X' with sigma'(S)>0, restrict the SAME I by the event x in S. The other actual projection's rank cannot increase; minimization thus gives
    P(S)/P(X') >= sigma'(S)^alpha.
Likewise for every actual subset of Y'. Because each individual rank ratio is at most one, BOTH stable and clique ratios individually satisfy the same lower bound. This is exactly Astra §5's finite minimization argument translated only through our true inherited rank floor.

## 4. Native packet law and actual cheap rank split

Recall the finite packet fact (Astra §4, direct proof). Let q_z be the actual compatible price on a bank divided by that bank's actual rank. If its true compatible ranks on S are >=sigma'(S)^alpha for every real S, then there exists an actual random homogeneous packet J with E[q_z 1_{z in J}]=(1-alpha)sigma'_z. To prove this, the convex hull of weighted packet indicators is downward closed in the nonnegative orthant by thinning actual packets. Test a nonnegative separating vector g; let M=max_J sum_J q_z g_z. Every level set S_t gives M>=t sigma'(S_t)^alpha. Thus E_sigma' g <=integral_0^M 1 dt+ integral_M^infinity (M/t)^(1/alpha) dt=M/(1-alpha). This proves the claimed hull membership by finite separation (negative coordinates may be discarded by downward closure). No clipping or small atoms.

Apply this on both X',Y' for the conflict price w, with their actual ranks R_X,R_Y. Write W'=X' union Y', R=R_W' for that same price. Draw the two old packets INDEPENDENTLY as auxiliary packet choices, not as independent physical histories. Normalize vertex capacities by R. For each realized pair of packets the bipartite graph of true conflicts (literal required sign e) admits a flow of mass at least w(J_X)/R+w(J_Y)/R-1: any vertex cover removes all conflicts and leaves a real compatible union of normalized weight <=1. This is genuine finite maxflow/mincut, including the case the bound is negative. Average such flows. Their unaries are <=(1-alpha) R_X/R sigma' and similarly on Y'. The original arc x,y is used only when both actual labels lie in their independent packets and carries at most min(w_x,w_y)/R. Its average is therefore at most
    [(1-alpha)^2 R_X R_Y/R] sigma'_x tau'_y/max(w_x,w_y)
       <= sigma'_x tau'_y/max(w_x,w_y)
since R_X,R_Y<=R<=1. Thus this is a TRUE old-native law with conditional unaries and feasible old arc caps, mass at least
    (1-alpha)(R_X+R_Y)/R-1.                          (170.5)
No attempt to preserve the original pair law's other joint projections is made.

By starting with the genuine mincut and retaining the SAME old history subset of total mass beta, sigma'<=sigma_X/beta and tau'<=tau_Y/beta. Hence their native raw sum on X',Y' is <=Gamma/beta^2 (actual subset of the original retained rectangle). If Gamma<gamma B^2, 0<gamma<1, with B from (170.4), then (170.5) gives
    (R_X+R_Y)/R <= (1+gamma)/(1-alpha).                (170.6)
This is true rank ADDITION on the original conflict-price vector. There is an ACTUAL opposite-sign cross pair between X',Y': otherwise the native raw sum is at least one since all cross pairs would have required sign and w<=1. Choose that true representative pair as a binary quotient. Its compatible-price sum is R_X+R_Y in the conflict price, and its other-price maximum is at most the real parent other rank. Thus exact R169 physical rank debt satisfies
    L_W' <= log((1+gamma)/(1-alpha)).
The conditional actual root prior within W' is rho'=(sigma'+tau')/2; its binary split has exactly equal probabilities. By the universal q=1 binary factor inequality the gain term in (170.2) on this node is at least
    g=(1-d)log 2-log((1+gamma)/(1-alpha)).            (170.7)
For example alpha=1/10, d<1/40, gamma=1/100 give g>0.55; all constants explicit. We have therefore proved a genuine density-polynomial alternative on the specified two-bank cut: either Gamma>=min(1/2,gamma B^2) (true native width), or a real old history subset of probability beta>=B has simultaneous relative-rank inheritance and a cheap physical binary split of gain at least g. This is not yet a strict optimizer contradiction in the second case.

## 5. Exact insertion into the original history tree, no lost prior

Use original vertex prior rho=(sigma_X+tau_Y)/2 on W=X union Y, obtained by drawing the actual old pair f and independently choosing which of its two roles to observe. Reveal whether that same actual pair belongs to the retained event from sections 3–4. Retained probability beta is the exact original probability, independently of the observed role index. The actual stocks of retained and rejected histories can OVERLAP; no assumption of disjoint physical cells is made. Apply the free history branch (170.3) to this revealed event, costing exactly d h(beta). In its retained child W', apply the genuine binary role split from section 4, paying original weight beta. Terminate the rejected branch (if beta=1 omit it), and terminate its retained child roles if desired. Equation (170.2) gives the rigorous SAME-original-prior inequality
    beta g - d h(beta) <= log(P(W)/K)+d D(rho||m).     (170.8)
Any further genuinely paid actual split/trim on either child can be attached with its original path probability as in (170.2); no need to have the original crossing pair law inside both children, but one must actually supply the new true weak laws if using this extraction again. Since rho<=D m (in fact <=D m/2 on disjoint banks), the right side is at most log(P(W)/K)+d log D. A violation is a bona fide strict original contradiction. In a long history the only additional cost of stochastic conditioning is d times its actual entropy, not a double-paid old-label deletion or a complete loss of the rejected prior.

For ancient D, beta may be tiny and (170.8) alone need not contradict. The trace of its trimming cost is exact: h(beta)<=beta[1+log(1/beta)], so the paid gain from a retained split is at least beta[g-d(1+log(1/B))]. It may fail to be positive when log D is very large. No assumption of affordable repeated trimming or independent retained histories is hidden here.

## 6. Audit and first remaining gap

Finite check of stochastic ledger: 1,000 seeded arbitrary six-vertex graphs, positive original feasible ranks, arbitrary positive original priors/reference, and hereditary constant K computed as the minimum exact P(C)/m(C)^d over every actual nonempty subset. Random history bit probabilities depending on the actual original vertex yield two partially overlapping child stocks (983 examples with real overlap); each nontrivial child subsequently split into true binary physical banks using actual representative sign. Checked exact (170.2) with the history toll and local rank debts, no violations. This tests deterministic finite arithmetic, not existence of an optimizer nor a proof of the extraction from arbitrary H. Analytic audit checks the SAME original kernel on sigma and m for terminal relative entropy, legal treatment of zero sigma labels through exterior, no transfer of the R35 stationarity hypothesis, finite packet expectation cap with the crucial actual R_X R_Y/R factor, and actual opposite-sign representative existence from gamma<1. No Lean/independent worker.

The first missing implication is now sharper: on every true cold prescribed-cofiber history either get direct native width, or prove that enough of these genuine cheap-split gains can be forced (with actual repeatable weak-law obligations), and that their path-weighted sum exceeds the explicit relative-entropy budget PLUS the actual stochastic history toll (170.3). R158 still obstructs naive reuse of the same crossing obligation within both children; Astra's new simultaneous relative packet normalization does not supply that missing recurrence. Stronger accounting alone does not close general EH. Narrow-role width remains OPEN.
