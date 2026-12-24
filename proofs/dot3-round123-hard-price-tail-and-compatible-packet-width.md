# Round 123 — Hard singleton price tail and required-cut compatible packet width

**PARTIAL / Narrow-role width OPEN.** Unlike R122's stationary obstruction, the following quantitative deductions use the actual hard singleton inequality, and optionally the full proper-support comparison. They eliminate the R122 mechanism on a broad matching cut at its *relative-to-s* gap scale, and give a simultaneous actual packet law on the designated banks when a larger compatible gap exists. Neither is a native product-arc bound.

Synchronized HEADs (other branches unchanged): Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 06301642aabdd653e53273aecb6d5a3928f72069, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R75's actual singleton moment method, R114.1 actual proper-score deletion bill, R120–122 sign-compatible occupancy. No new agents or Lean.

## 1. Uniform high-price tail from the hard singleton floor

Let m be the actual probability prior, u,v individually feasible stable/clique weights, and
    u_z v_z >= K m_z^s,  0<K<=1, 0<s<1.
Let w be either old price. For any actual stock S all of whose atoms are at most a, and any t in (s,1] put k=floor(1/t). Then
    m({z in S : w_z>t}) <= E(a,t)
      := (2 exp(1)/K)^k a^(1-sk)/(1-sk).                  (123.1)
This counts mass, not vertex count, and requires no bound on the number of grades. It also holds with >=t in the heavy set.

Indeed, for each b in (0,a] the labels of that set with m_z>=b have no w-homogeneous set of size k+1. The opposite homogeneous set has at most L=floor(K^-1 b^-s) labels: the opposite individual price is >=K b^s because w<=1 on each singleton. The elementary Ramsey recursion (split at one vertex into its neighbors and nonneighbors, with base R(1,l)=R(k,1)=1) gives R(k+1,L+1)<=binom(k+L,k). Their cardinality is therefore at most binom(k+L,k) <= [exp(1)(1+L/k)]^k <=(2 exp(1)/K)^k b^(-sk), since k,L>=1. Integrate this cardinal bound in b from zero to a. Each actual selected atom contributes exactly its own length m_z. Since sk<1, (123.1) follows.

For the hard scales K=exp(-xi)p^-xi, s,xi->0, p->infinity, a<=p^(-(1-o(1))/s), take t=2s (eventually <=1). Then
    E(a,2s) <= exp[-(1-o(1))log(p)/(2s)].                (123.2)
Indeed sk<=1/2, k<=1/(2s), the denominator is >=1/2, and k log(2e/K)=o(log(p)/s). More generally for fixed eps>0, t=(1+eps)s,
    E(a,t) <= exp[-(eps/(1+eps)-o(1))log(p)/s].
These errors beat every fixed power of p^-1 and s, even if s itself is smaller than every inverse polynomial of p: log(1/s)=o(log(p)/s). There is no comparison of two individual atom ages. In particular w<= (1+eps)s off a superpolynomially small actual stock, in each price separately or in both by a union bound. This is stronger at the hard scale than removing a fixed constant-price tail; it does not assert an atom-power upper bound w<=m^c.

## 2. Real same-cut compatible homogeneous packets without a native input

Fix disjoint actual banks X,Y. Required sign e is 1 (edge) or 0 (nonedge), with compatible price w=v or u respectively. A packet means a true clique or stable set in that sign. Assume the original fixed-prior optimum has an actual saturated law lambda on such packets J with
    w(J)=1, w_x Pr_lambda(x in J)=m_x.
No weak required-sign input is needed here. Let
    A_x=max{w(I): x in I, I compatible, I subset V minus Y},
    kappa_x=1-A_x,
    B={x in X:kappa_x>=kappa},  c=m(B), 0<kappa<1.
Let Y_H={y in Y:w_y>t}, h=m(Y_H). Under (123.1) we may use h<=E(a,t) when the Y atoms are <=a.

**Theorem 123.2.** For any integer r>=1 there is an actual sublaw P on distinct records (x,y_1,...,y_r), x in B and y_i in Y minus Y_H, with all pair signs equal to e, and
    |P| >= [c-h/t]_+ [kappa-(r-1)t]_+^r.                (123.3)
For every nonempty projection I of the r+1 positions, its actual point cap is
    P_I(z_I)<= min_{j in I} m_{z_j} prod_{i in I minus {j}} w_{z_i}.
                                                               (123.4)
Each original physical unary is <=m, each source remains in B, and each receiver stays in the original Y. If the heavy set on X is also removed, replace c by the remaining mass; then every role price is <=t. No assumption of separate independent root witnesses.

Proof. Drop all actual packets J meeting Y_H. The lost probability is at most sum_{y in Y_H} m_y/w_y <=h/t. Thus retained expected w(J intersect B) is >=c-h/t because the total w(J) is one. For each remaining J and x in J intersect B, w(J intersect Y)>=kappa: deleting its Y vertices gives a genuine packet containing x of weight <=A_x. Give each ordered distinct r-tuple from J intersect Y the weight prod w_{y_i}, and x the weight w_x, multiplying by lambda(J) and adding across actual J. The total ordered tuple weight is >=prod_{i=0}^{r-1}(kappa-i t) if all factors positive, otherwise use the zero lower bound. At each step the already used labels remove at most i t total weight, and the same J supplies every sign. This proves (123.3). For any fixed nonempty projection and fixed chosen label j, the product weight summed over the other FREE roles inside J is at most one; constraints can only reduce it. The fixed product times the probability that J contains all fixed labels is at most that product times Pr(j in J)=m_{z_j}/w_{z_j}. Taking the best j proves (123.4). This counts actual physical repetitions correctly (none in the support), without a native pair assumption. QED.

In particular for a polynomially broad B, kappa>=p^-C and kappa>=2(r-1)t, any fixed r obtains polynomial total genuine homogeneous port mass on the specified cut. When r=1, the result recovers a genuine actual pair flow; with both banks light, its arc cap is <=t min(m_x,m_y). For r>1 the new feature is same-record multiplicity, not separately supplied wings. It remains much weaker than R62's native cap m_x m_y/max(w_opposite(x),w_opposite(y)), since m_y can be much smaller than t and the opposite price can have a much older grade. It is not a solution of a mixed prescribed pattern.

## 3. Exact large-gap exclusion on bounded compatible-packet incidence

Write the original sign-compatible log invoice
    G_X=sum_{x in X} m_x log(1/A_x).
Assume every original saturated compatible packet J through an X vertex has at most d actual Y labels, and every such packet through a Y vertex has at most d' X labels. Here d,d' are fixed nonnegative integers; the case of either zero is trivial (G_X=0 by saturation), so take d,d'>=1. These count true compatible vertices within each packet; a bounded-degree required-sign cut is sufficient, but not necessary.

If d t<1, then
    G_X <= -log(1-dt) m(X) + [log(d')+1/exp(1)] h/t.    (123.5)
For d'=1 the coefficient of h/t is 1/e. The mirror inequality for G_Y uses d' in the logarithm and the high-price tail on X.

Proof. Put X_bad={x:A_x<1-dt}. On its complement the log invoice is at most -log(1-dt) per unit old mass. Every saturated J containing a bad x must meet Y_H; otherwise its deletion of Y leaves weight >=1-dt. Within each saturated J assign each bad x to one actual y in J intersect Y_H. Each such y is charged by at most d' distinct x; moreover the sum of their w weights is <=1. For a subprobability vector of length at most d' and mass q, its sum of w_x log(1/w_x) is at most q log d' - q log q <=log d'+1/e (using normalized entropy <=log d'). Since A_x>=w_x, the exact old law pays the entire bad invoice by
    sum_Xbad m_x log(1/A_x)
       <= E_lambda sum_{x in J intersect Xbad} w_x log(1/w_x)
       <= (log d'+1/e) E_lambda |J intersect Y_H|
       <= (log d'+1/e) h/t.
This charge is to actual distinct labels, once per assignment, independent of how tiny each x atom is. Combining proves (123.5). QED.

Taking t=(1+eps)s with eps>0 fixed, hard (123.1), and fixed d,d', yields
    G_X <= [(1+eps)d s+O_d(s^2)] m(X)
            + exp[-(eps/(1+eps)-o(1))log(p)/s]/((1+eps)s).
In particular for polynomially broad X the last term is o(s m(X)). For a literal matching required cut (d=d'=1), the sign-compatible log demand per unit source mass is at most (1+eps+o(1))s. This excludes the R122 corona/matching mechanism at its original relative gap kappa=64s on a bank of mass >=1/(4p), if one tries to make that mechanism satisfy the full hard singleton floor plus old saturated packets. This exclusion uses an actual hard hypothesis and is uniform even at R122's superpolynomially small s. It does NOT force the compatible demand to be nonzero; at demand <=s, or on cuts supporting many compatible labels per packet, the estimates do not exclude coldness. In particular the R120 balanced bank entropy bill need not be smaller than the available compatible gain.

## 4. Original proper-score strengthening without a reverse degree bound

Use the full proper comparison of R114.1 with eta>0 and original pi=m R, 0<=R<=p. Delete the actual heavy receiver set F=Y_H. For each x in X let d_x be the maximum number of Y minus F labels among ALL compatible packets in V minus F containing x (not merely saturated ones). The actual rank maximum on that retained graph satisfies
    R^w_{V minus F}(x)<= A_x+t d_x.
Indeed deleting the remaining Y portion from any such packet gives a real packet counted by A_x; no price or vertex is moved.

For 0<kappa<1 and any integer d>=0 with dt<kappa, set X0={x:kappa_x>=kappa, d_x<=d}. Applying R114.1 to this actual deletion gives
    m(X0) [-log(1-kappa+dt)]
       <= (s+xi p) h.                                  (123.6)
If F is nonempty this right side can be replaced by the sharper original bill
    s m(F)+xi pi(F)-(1-m(F))eta.
If F is empty, the saturated law forces R^w_V(x)=1, so X0 is empty; (123.6) still holds. In the nonempty case the score comparison pays every x from the same real support V minus F, without reverse degree or repeated deletion. All other rank terms in R114.1 are nonnegative. This proves (123.6).

For dt<=kappa/2, (123.6) bounds m(X0) by 2(s+xi p)h/kappa, which is superpolynomially small at hard scales for polynomial kappa. Thus either a broad prescribed stock with such a gap violates a strict original comparison, or almost all of it has compatible packets meeting the very same light receiver bank in more than d simultaneous actual vertices. This is a more localized original-score consequence than just an aggregate separator or a degree sum. It does not say those packets realize any foreign signs.

## 5. Audit and exact remaining implication

The R75 moment lemma concerns actual F-free sets with fixed EH-certified F and native income already paid. (123.1) instead allows the homogeneous bound k to grow with 1/s, (123.3) starts without native income, and (123.5) bounds the measured COMPATIBLE log invoice with all exceptional ages integrated, not merely the maximum atom or a small marginal. The proper-comparison step (123.6) uses precisely R114.1, not a local reoptimization assumed to inherit the old budget.

Finite deterministic JS checks on real complete multipartite fixtures, both compatible signs, exact old saturated packet laws, and randomly chosen disjoint physical banks: 175 graphs, 1,400 high-price tail comparisons, 1,400 distinct-record mass checks (124 strictly positive certified lower bounds), 15,904 actual projection caps, 888 integrated log invoice checks. Analytic Ramsey and old-price proofs above carry the general quantifiers. Finite tests are not evidence of hard-optimizer existence. No Lean or new independent worker.

First remaining implication: from a true weak required-sign law on a fixed cut of the full hard owner, force a polynomial product-arc-cap sublaw (R62 G(C), or weaker R78 gate) or a strict original-score violation. Sections 2–4 only constrain one possible compatible-gap mechanism; they give same-cut real homogeneous multiport records rather than native arc prices, and a weak law need not create substantial compatible occupancy. Neither arbitrary-H mixed extensions nor other research barriers are addressed. Narrow-role width OPEN, general EH OPEN.
