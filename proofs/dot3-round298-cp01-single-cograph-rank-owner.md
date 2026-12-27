# R298 CP01 — Alternative single cograph-rank LOG optimizer with BOTH-sign native Hall

**PROVED alternative normalization, NOT a proof of EH or of prescribed width in the existing R35 owner.** Parent 9f860d8e53686003cfd1c16810c03bb706f58b56. Motivated by the huge SAT-mask quotient of R297: using a rank budget on induced cographs makes the compensated packet entropy cancel the ENTIRE rank price, not just one of u,v. This is a separate genuine optimizer selected from EH failure, not a renormalization/transfer of R35 prices.

## 1. Cograph budgets and fixed-prior entropy

A cograph is obtained from a singleton by disjoint union and complete join; the empty graph is also allowed. Equivalently P4-free, but only recursive definition and closure under induced subsets/substitution needed here. Closure under substitution: by recursive union/join construction of the index cograph, replace each leaf by arbitrary cograph, giving cograph.

For actual G define R_cog(q)=max_{C induces cograph in G} sum_{i in C}q_i, q_i>=0. A feasible q has R_cog<=1. If old u,v are actual stable/clique feasible on G, the product q_i=u_i v_i is feasible on every cograph: for cograph disjoint-union decomposition, stable maxima add while clique maxima take maximum; for joins reverse. Inductively sum_{i in C}u_i v_i<=alpha_u(C) omega_v(C)<=1. In particular every cograph on n labels has alpha omega>=n (uniform u=1/alpha,v=1/omega), so lack of EH gives graphs with largest cograph below n^(2epsilon) for arbitrary epsilon>0.

Write D_cog(G,rho)=-max_{q feasible} sum rho_i ln q_i. All priors on actual finite labels. Positive support yields positive optimizing price on support and saturated budget (zero-prior labels may be dropped). As in ordinary stable/clique LP, log first-order optimality yields a law of actual saturating cographs I with
  q_i Pr(i in I)=rho_i.
Proof: gradient rho_i/q_i belongs to cone of tight incidence normals; dot with q makes multipliers sum one. No reconstruction of nonactual packets. At such a maximizer every other feasible q' obeys sum rho_i q'_i/q_i<=1. On a cograph itself D_cog=H(rho), since all labels form one cograph, constraint sum q<=1, optimum q=rho.

For an exact substitution G of cells G_i into actual quotient Q, R_cog(q)=R_cog^Q((R_cog^{G_i}(q))_i).
One direction: every literal induced cograph in G projects on a cograph of indices by selecting actual representatives; each within-cell intersection is cograph. Conversely choose actual maximizing cograph in each used cell of a cograph index subset; substitution yields actual cograph. Hence exact LOG optimum factorization
  D_cog(G,rho)=D_cog(Q,w)+sum_i w_i D_cog(G_i,rho_i),
where w_i=rho(G_i), rho_i normalized within each positive part. Proof by independent quotient/local scaling of feasible prices. Zero weights by support restriction. This is a one-rank factorization, even for noncograph whole G.

## 2. A new least-support optimizer from EH failure

Fix s,xi>0, s+xi<1. Use exact old radius convention y_G(m)=max(max atom, min over the two signs max open row mass). Define
  Lc(G,m;q)=sH(m)+sum m_i ln q_i-xi ln y_G(m).
If fixed proper hereditary class C fails EH, for any s take actual graph with both hom cardinal<n^(s/3). Uniform 1/(max cograph cardinal) price is feasible, score>0. Choose minimum order n with positive Lc over C union complement(C); maximize over ALL graphs at that order, priors and actual cograph-feasible prices. Compact upper semicontinuity as R216 (y>=1/n). Restricting zero prior labels cannot increase radius, so all original m positive; q positive and saturated. Choose sparse sign red and optionally minimize actual red edge count among maxima as R216. For finite absent family fix chosen orientation including all actual constraints.

Put eta=Lc>0, p=1/y, K=e^-xi p^-xi. Every proper actual allowed support/graph has score<=0, every same-order allowed trial <=eta. For original sparse active-row mixture theta, E_m theta=1/p and simultaneous prior Euler (same finite separation as R35) gives
  **s ln(1/m_i)+ln q_i=eta-xi ln p+xi(p theta_i-1).** (298.1)
Thus q_i>=K m_i^s. With B_T(rho) as original R35 but one price, same comparison for all feasible q' on proper T:
  sum rho_i ln(q'_i/q_i)<=s KL(rho||m)+xi ln(p y_T(rho))+xi(1-p E_rho theta)-eta.
For full support omit -eta. This is ORIGINAL to new owner, not R35 u/v.

For any actual x, remove from any original saturated cograph I all labels red-adjacent or equal to x. Union remaining cograph with isolated x is cograph; q_x<=q(I intersect N_red[x]). Average exact matched law:
  **q_x<=m(N_red[x])<=1/p+m_x<=2/p.**           (298.2)
Analogous blue by complete join. Consequently max atom M<= (2 e^xi p^{-(1-xi)})^(1/s), so hard tiny atoms as p->infty,s,xi->0. For every actual T of original mass w>0 put R_T=max actual cograph q-weight in T. Normalize q by R_T; proper comparison gives
  **R_T>=e^-xi w^s(p y_T)^-xi,   y_T>= (ep)^-1 w^(s/xi).** (298.3)
Both sign degree floors and ordinary fixed-proper-motif copy proof from R35 thus extend where atom condition applies.

For completeness p->infty can be arranged as in R35: if a proper optimizer atom has m_x=c and one sign cell of mass w>= (1-c)/2, every cograph inside that cell can adjoin x by join/union, so R_T<=1-q_x<=1-c. Apply (298.3), y_T<=1 and initial y bound: (1-c)^(1-s)>=2^-s e^-xi p^-xi. Since y>=c, p<=1/c; for any c bounded below, contradiction s,xi->0; hence M=o(1). For fixed epsilon, weighted qualitative Rodl on a fixed prime forbidden extension (via finite clone approximation as original R23) yields fractional restriction of mass w>=rho(epsilon)>0, sparse conditional open degree<=epsilon+O(M/w), largest atom<=M/w. Restrict exact prior on its physical support and compare unchanged q using (298.1); global comparison implies y<= e y_restr w^(-s/xi). Take parameters tending zero with s/xi->0 after fixed epsilon. Thus p->infty. Same weighted Rodl input as R35, no polynomial Rodl assumption.

## 3. BOTH actual sign kernels from THE SAME price and SAT law

Let A be any actual cograph packet, I any original saturated cograph packet. For every D subset A, D is cograph and I minus its closed desired-sign conflicts with D is cograph. Their union has all opposite sign across, so true original cograph by disjoint union or complete join. Thus q(D)<=q(N_e[D] intersect I). Weighted Hall supplies matching from full q on A to I using equality or actual e-pairs, with output capacity q on I and individual pair cap min(q_x,q_y). This works for **either sign on the SAME two cograph packets**; not claiming simultaneous sum of receiver loads for signs.

Take independent actual A,I from original saturated law. Both weight sums one, matching saturates both. Average: true stationary pair law with both marginals m and point cap
  **Q_e(x,y)<=m_x m_y/max(q_x,q_y)** (298.4)
because packet occurrence probabilities m_x/q_x,m_y/q_y independent. Symmetrize if useful. Diagonal cost <=sum m_i²/q_i<=K^-1 M^(1-s). Its removal gives actual desired-sign full+unary AP on whole carrier. General Hall/fixed-packet source comparison, signed conflicts between cograph packets and mincut extraction hold with this single old price, in both signs. NO claim that actual two requested edge kernels agree on arbitrary marker histories.

## 4. Allowed sparse edits, one-price repair and exact quotient comparison

Select minimum sparse-red edges among score maxima. If deleting any nonempty actual red mask leaves class and old q feasible, no conclusion; if deletion STAYS allowed and q stays feasible, old score nondecreases (radius nonincreasing), contradicting maximum/tie-break. Thus every sparse mask either creates genuine forbidden witness or a true overweight new cograph. Unlike stable rank, neither adding nor deleting an edge monotonically enlarges all cograph packets. But if edit only X–T, every edited cograph splits into two OLD cographs (within pieces unchanged), weight<=2; cover of every edited pair in it leaves an actual old cograph. Hence R296 linear repair LP, actual bipartite conflict matching, rare mask AP witness-cover method apply verbatim to SINGLE q and either sign (blue radius must be paid).

For nominal quotient with unchanged cells and literal representative signs, any nominal cograph packet splits into actual cograph pieces in cells, so old repaired q weight<=#nonsingleton cells+1 (outside singleton portion actual). Deleting discrepancy endpoints leaves a literal actual cograph; general fractional matching half-cover exactly R297 CP04. This works WITHOUT two separate rank bills. If internal cells are actual cographs, their fixed-prior entropy recovery is EXACT H, not just one sign's H. This is the new route for removing the balanced-rank price penalty in R297.

## 5. Scope

This provides a legitimate alternate problem: show no positive least-support cograph-rank optimizer exists for any fixed H. That would prove ordinary EH by the cograph cardinal bound above. No implications are asserted transferring existing R35 u,v optimizers, numerical J or solved/restricted prior laws. In particular (298.4) does not give a requested sign between two arbitrary tiny preassigned banks. Next exploit normalized old cograph packet unions and contraction; a full R35 Narrow-role-width theorem remains OPEN. No Lean compilation or extra agent run.