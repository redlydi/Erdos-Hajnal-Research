# Round 43 — true simultaneous receiver overlap and exact contraction tests

**PARTIAL.** A receiver entropy inequality forces two or more physical stocks to overlap when their actual complement debits are sufficiently tight. This combines with the list-free receipt test; it does not produce the debits from general H-freeness. All comparisons are at the same old owner and (2) from Astra Round 35. No Lean call was made.

## 1. Multilayer entropy forces one actual common receiver

Fix k>=2, independent of parameters. Let real receiver stocks X_i have original masses w_i>0; let O_i be true excluded holes disjoint from X_i. Suppose actual T_i=V minus (X_i union O_i) are proper nonempty, with *proved* old score gains at least g_i (e.g. alpha_u(T_i)omega_v(T_i)<=exp(-g_i)). Let z_i=w_i+mu(O_i). Apply (43.3) at each actual complement:

    L_i=(1-z_i)(g_i+eta)-s z_i-xi pi(O_i)
                +t[z_i-(1-z_i)log(1/(1-z_i))] <= xi pi(X_i).

No lower bound is assumed just from possessing a receipt. Put W=sum_i w_i and define nested **actual sets**

    U_j = {x : x belongs to at least j of the X_i},  j=1,...,k.

The sum of their true masses is W, and the sum of their active masses is exactly sum_i pi(X_i). With theta_j=mu(U_j)/W the real original active envelope yields

    sum_i L_i <= xi W+t W log(1/W)+t W H(theta).                     (43.8)

Thus the physical common intersection U_k has constant relative width as soon as the left-hand side, minus xi W and t W log(1/W), divided by t W, exceeds log(k-1) by fixed positive slack. Indeed H(theta)<=h_bin(theta_k)+(1-theta_k)log(k-1). This forces theta_k bounded below; any bound larger than permitted by the known w_i instead contradicts the supplied data. For k=2 the entropy is precisely h_bin(mu(X_1 intersect X_2)/W), not the weaker separate bound on the union. Empty layers use the continuous zero conventions.

**Tight hard scale.** Suppose t->0, w_i=c_i exp(-1/t) with c_i bounded above and separated from zero, g_i=w_i(1-t gamma_i+o(t)) for bounded gamma_i, and the true total i-hole penalty s mu(O_i)+xi pi(O_i)+g_i mu(O_i)=o(t w_i). Positive eta and the last curvature term only help. Since w_i^2=o(t w_i), (43.8) gives

    H(theta) >= log(sum_i c_i) - 1 - sum_i(w_i/W) gamma_i + o(1).     (43.9)

In particular log(c1+c2)>1+weighted gamma with fixed slack forces a constant-relative actual intersection of those TWO specified stocks. If k=3 and log(sum c_i)>1+log 2+weighted gamma with fixed slack, it forces the triple intersection, not merely some pair. Ordinary width transfers to real incoming laws by restricting their verified lower densities on the common physical labels. This meets the receiver-overlap premise of the curtailment theorem when X_1,X_2 are the actual common and B-private receivers. It also shows why the old loose inequality g_i/w_i>=constant<1 is not enough: the first-order gap is order W, while the entropy slack is only tW.

**Three receipts directly.** Here is an explicit application with no marker income or reweighting, using already recorded three real first receipts. Suppose the common overlap X lies in D minus U and all three receipt laws, with native old pair caps and true source unaries tau_A,tau_B,mu_U, have receiver densities >=ell_A,ell_B,ell_U times mu there. Restrict/scale each receiver until its density is exactly that lower bound; all original caps only decrease. Let w=mu(X), D_X(y)=mu(N(y) intersect X), and use the exact F(y) of the curtailment proof. At each actual y, use the two original first private laws, restrict both donors to N(y), and require each guard to miss y. Their available masses m_i(y) satisfy

    (ell_i D_X(y)-tau_i(N(y)))_+ <= m_i(y) <= ell_i D_X(y).

Use the two actual branches at y, then charge each foreign marker-to-donor edge by the TRUE opposite guard's leakage outside U. This gives
    F(y) >= m_A(y)m_B(y)-epsilon_*[ell_A m_B(y)+ell_B m_A(y)].
Indeed the raw foreign defect is paid by true receiver density ell_i mu (times that same y branch's mass), and after these tests the native pair and unary caps give the stated private clip for every fixed guard. Thus
    integral_X F dmu >= ell_A ell_B integral_X D_X(y)^2 dmu
             -(epsilon_*/p)[ell_A+ell_B+2w ell_A ell_B].
This uses D_X<=1/p and integral_X tau_i(N(y))dmu<=epsilon_*.
Use the actual common Gamma_U on X and pay both missing q bits by its original source unary, as in (43.6) without curtailment. The resulting j is at least the positive part of
    mu(U) ell_U {ell_A ell_B integral_X D_X^2 dmu
                  -(epsilon_*/p)[ell_A+ell_B+2w ell_A ell_B]} -2epsilon_*.
On a true polynomial-width X original row recurrence and actual maximum-open-row peeling give integral_X D_X dmu >=(w/2)^(2+lambda)/(ep), since atoms cannot supply the threshold there. Cauchy therefore gives integral_X D_X^2 dmu >=(w/2)^(4+2lambda)/(e^2 p^2 w).
For example w=p^-o(1), ell_i>=p^-1/8, mu(U)>=p^-q and d-q>=6 imply j>=p^(-q-3) eventually. This is the actual intersection of THREE real inputs, not an independence assertion. The new input from (43.9) is a way to force that intersection in the stated tight measured window.

## 2. Original full minimum-order owner is prime

Assume t<1 and eta>0. If the owner decomposes into actual nonempty disconnected components with masses w_i, then sum alpha_u(component)<=1. Thus the original stable price gains on those actual supports sum, weighted by w_i, to at least H(w). Averaging their proper comparisons gives at most t H(w)-eta (the original active terms cancel and p y_i<=1/w_i). Contradiction. Apply the same proof to clique and complement components.

Now take a genuine nontrivial module partition with proper actual induced transversal quotient Q. Both quotient signs are connected, since contracting modules preserves each connectivity. Let w_i=mu(M_i), A_i=alpha_u(M_i) and B_i=omega_v(M_i). Those are true feasible old normalized prices on Q by concatenating real witnesses in homogeneous quotient groups. In each sign each group has a neighbor group, so the maximum quotient row already covers the largest compressed atom. Each quotient row is on an actual vertex's union of genuine groups; hence y_Q(w)<=y_V(mu). The exact entropy and log-price decomposition bounds the old positive score above by
    [sH(w)+sum w_i log(A_i B_i)-xi log y_Q(w)]
       + sum w_i [sH(mu_Mi)+E_mu_Mi log((u/A_i)(v/B_i))].
The first bracket is a proper transversal score, at most zero. Each local bracket is at most xi log y_i<=0 by the actual local proper comparison, since there is more than one group. Thus eta<=0, impossible. In particular exact blowups of the finite Paley13 instance are not full original owners in this regime. This is stronger than primeness of an abstract forbidden type.

## 3. Simultaneous near-twin score toll after ONE true deletion

Let disjoint actual pairs S_j be modules after removing ONE true disagreement set F, disjoint from all these guards. In particular all their inter-pair 2x2 blocks must be genuinely constant. Suppose each pair weight w_j<=1/p, for example because it has a true common positive neighbor. Set epsilon=mu(F), r=1-epsilon. Compress each pair to one of its original labels after deleting F, and treat others as singletons. Cross rows of the proper induced transversal have actual original mass at most 1/p, and the compressed positive atom has the same upper bound. Its conditional radius <=1/(pr); the pair prices A_j,B_j of the preceding section are genuinely feasible. Conditional entropy decomposes into quotient entropy and the internal entropies H_j. On an isolated two-vertex module one of its normalized prices is a probability vector, the other at most 1, so its original local log-price income D_j is at least H_j by the log-sum inequality. Original pointwise stationarity then gives a score on the proper transversal at least
    eta+t log r+xi(pi(T)/r-1)+(1-s)/r sum_j w_j H_j.
Pay pi(F)-epsilon using original (2) on the SAME physical F, with G_F its measured maximal local old-price gain. Thus necessarily

    eta+(1-s)sum_j w_j H_j+epsilon G_F
       +xi epsilon log[1/(p epsilon y_F)] <= t h_bin(epsilon).       (43.10)

Use limits at epsilon=0; the extra radius term is nonnegative. Every disagreement is deleted once and each pair contains two DISTINCT guards. More generally the entropy term can be replaced by sum w_j(D_j-sH_j) for larger actual modules under the same compressed atom bound.

If ONE actual F covers all disagreements of allowed actual bipartite marker pairs, and a real sublaw gamma on them has both unaries <=C mu, then x_ab=gamma_ab/[C max(mu_a,mu_b)] is an actual fractional matching. Weighted matching integrality gives disjoint pairs gathering realized entropy at least
    C^-1 sum_ab gamma_ab (mu_a+mu_b) h_bin(mu_a/(mu_a+mu_b))/max(mu_a,mu_b).
The corresponding actual proof still needs the common F. Per-guard trace errors p^-d do not pay its union over superpolynomially many physical labels; a polynomial list covers only polynomially many ultratiny atoms.

**Reduced combinatorial no-union model.** Take two real guard stocks, both complete to U, internally and mutually anticomplete. Each actual guard has independently rare positive leaks only to its own private donor macro, with probability q approximately p^-d; make the two donor macros and U pairwise anticomplete. Then actual apex placement can be made absent by having only common contacts in U-side, so the off-U positive patterns themselves do not force J. For a fixed collection of at least C/q disjoint guard pairs, half of them touch one guard stock, enough independent trials that a donor in that macro avoids all pair disagreements with probability <=exp(-C/4) for small q. A Chernoff bound and union bound over all short collections give a hard physical disagreement union of constant width for every such collection if the macro sizes are superpolynomially large and their size dominates (log n)/q. Use bounded degrees or ordinary Chernoff uniformly to keep two-thinness. Fewer pairs cover negligible ordinary mass under tiny atoms. This model is for trace thinness and packing only; it has not passed the original rank floors or proper-score comparison.

## 4. A single deleted-guard price shift that retains the original owner

Let two actual guards a,b be NONADJACENT. On T=V minus {a}, try old stable prices u'_b=u_b+g u_a, u'_x=u_x-g min(u_a,u_x) for x in the literal W=N(a) minus N(b), other prices unchanged, 0<g<1. They are genuinely feasible: on any actual witness containing b, try adding a and pay all actual cheaper conflicts (or delete a once); the convex average with keeping the old witness bounds the trial weight by one. Without b the price only decreases. Apply proper (2) at the literal conditional mu_T, retain v, and use -log(1-g h)<=-h log(1-g) for h in [0,1]. It gives

    [-log(1-g)] u_a sum_{x in W} mu_x/max(u_a,u_x)
         >= mu_b log(1+g u_a/u_b) - s mu_a - xi pi_a + eta(1-mu_a).

There is no artificial sparse-radius expansion from transferring prior mass to b; only a is deleted. This certifies a nontrivial explicit private-word bill on correctly scaled original guards when the right side is positive and any true W outside D is separately paid. The raw atom ratio mu_b/u_a can still be superpolynomially tiny, and the bill alone does not force material income or a direct third edge.

## 5. Maximal native flow can certify, but cannot be replaced by a small subflow

Let an actual original stable packet have expected income b and exactly weighted inclusions b sigma(q), where sigma is its actual normalized incidence prior (take any old capped packet and DEFINE this sigma, not another prior). Its physical source bank is disjoint from target Q, whose real ordinary complement mass is g0. On positive arcs give the native flow source cap sigma, sink cap mu and actual pair cap sigma(q) mu_y/max(u_q,u_y); denote its maximum by m. Write one true minimizing cut as
    m = sigma(S^c)+w_X+c_edge,
where X is the receiver set on the source side, w_X=mu(X), T=Q minus X, and c_edge is summed native crossing capacity from S into T. No equality arcs occur. All receiver sink arcs in X are saturated in EVERY realizing maximum flow, because they cross a minimum cut.

Compare the actual packet restricted to S to an independent original globally matched stable packet restricted to T. Expected incomes are b(1-sigma(S^c)) and mu(T); actual cheaper deletion costs at most b c_edge by the two true caps. Hence
    (1-b)w_X >= b(1-m)-g0.
If m=b+e, w_X<=b+e and partial cut terms sum at most (e+g0)/(1-b). On the same literal T, compare instead to its true local stable-optimal clipped packet under mu_T with cap R mu_T/u. Then
    exp(-G_s(T)-1/(euler R))
            <= 1-b(1-sigma(S^c)) + R b c_edge/mu(T).
This follows from the same real crossing bill and the genuine clipped packet lower income. Thus if b has hard scale c exp(-1/t), mu(T) stays positive, and the ACTUAL maximal budget verifies m=b+o(t^2 b), g0=o(t^2 b), optimizing R makes the error from clipping and crossing O(sqrt(b c_edge/mu(T)))=o(tb). Then w_X=b+o(tb) and G_s(T)>=w_X-o(tw_X). This is a true measured source of the debit needed in (43.8), with exact receiver density mu on its actual X.

The q-free proof links this to one U receiver: after curtailing U' for safe q and clipping an actual old packet of income b with cap R0 mu_U'/u, sigma<=R0 mu_U'/b. Every actual native sigma flow into F-ready Y yields, by (43.6), mass at most O(R0/(bp)) if j<p^(-d-1) since mu(U')r>=4epsilon_*. Thus m<=mu(Q minus Y)+O(R0/(bp)). In the hard window with R0=p^1/16, b>=p^-1/4 and t sufficiently larger than p^-fixed, the second term is o(t^2 b). A verified tight ordinary width of the ACTUAL F-low pool then supplies one debited true receiver. No polynomial j or maximal-flow upper bound for the B receiver has been derived from this argument.

It is not legitimate to choose some b-sized subflow and now assert minimal-cut tightness of a maximal flow. In the actual reduced-data graph of N disjoint K_{L,L}, uniform measure and real saturated old weights u=1/(NL),v=1/2, stable witness S can occupy bL vertices of one shore of every component. Its exact old weight is b and sigma=mu_S. Let Q be all opposite shores, width 1/2. The actual native flow may fill ALL of Q with the within-component product, even as b->0. Each original matched normalized law is genuine, sparse p=2N up to the atom convention. It fails the full proper-score/hereditary conditions; it shows why true arc-and-marginal data alone do not control maximal-flow excess.

**An exact obstruction inside a full owner.** With old u,v>=K mu^s, any one actual saturated stable I and saturated clique C have mu(I union C)<=2 M^(1-s)/K. Delete their actual labels from each chosen receiver. Existing true coordinate density lower bounds and original arc caps persist; widths change by at most this tiny amount. Yet the new complement contains BOTH literal old saturated witnesses and hence has product rank one. Thus receipt existence plus measured width cannot *automatically* give a stable/clique rank deficit on its complement, even inside a fully optimal owner. It remains meaningful to construct special receiver stocks with a verified deficit and to use their particular true holes.

**Optional sharpening of (43.8).** For every nonempty proper real layer U_j, (2) bounds its active mass by the same envelope less
    mu(U_j)[eta+G_Uj+xi log(1/(p mu(U_j)y_Uj))].
Keeping all such nonnegative corrections strengthens the required layer entropy, as do the exact positive curvature terms already retained in L_i. For orientation, two balanced c_i=2 and gamma_i=0 force shared width at least 0.12995 W asymptotically; k=3 balanced c_i=2.2 forces common width at least 0.06422 W. These numbers verify scalar implications only.
