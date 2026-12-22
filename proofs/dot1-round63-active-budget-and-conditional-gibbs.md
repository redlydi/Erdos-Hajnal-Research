# Round 63 (continued) — original active-budget common receiver and conditional Gibbs switch

**PARTIAL.** This uses the same original full optimizer and the same marker planting as R62–63. Main advance: the conditional marker-history entropy debt of a common-spoke law can be bounded by \(\log(1+t/b)\) instead of \(\log(1/b)\), with \(b\) the actual lower common-source income. A simultaneous Gibbs copy of the one genuine common arm makes **both** missing positive spokes automatically exact at original price exponent one. Only the two foreign negative signs remain. The remaining analytic obstruction is now conditional marker redundancy on this unchanged common plant, not arbitrary unary drift or unconditional marker correlation. We do not claim that redundancy is impossible.

## 1. Mixed reference common receiver

Keep \(\kappa=s\mu+\xi\pi_{\rm act}\), total mass \(t\), and the clipped old-packet result (63.2)–(63.3) in the companion proof. Let \(S\) be an actual source disjoint from the actual near-full receiver \(T_0\), \(\tau=\mu_S\), \(b_S=(1-t)e^{-\xi}\mu(S)^t\), \(0<b\le b_S\), and \(\varepsilon=\mu(T_0^c)\). Set \(C=16,\ \ell=1/2,\ h_0=(32\varepsilon/b)^{1/t}\). Use a genuine positive network with source caps \(\ell\tau\), native entry caps \(C\tau(q)m_x/\max(u_q,u_x)\), and target caps \(C(m_x+\kappa_x/b)\) restricted to \(T_0\).

**Theorem 63.9.** Its maximum flow is at least \(\ell[1-\min(1,h_0)]\).

Proof: On any cut let \(U\subset S\) be the remaining source with \(h=\tau(U)\), and \(J\subseteq T_0\) the receiver vertices paid by sink caps. If the sink bill is at least \(\ell h\), the removed source cost already completes the proof. Otherwise \(\mu(J)<\ell h/C,\ \kappa(J)<\ell b h/C\); \(w=1-\mu(J)\ge31/32\). On the actual \(V\setminus J\) take the clipped packet with cap \(2\mu/w\) using (63.2)–(63.3) with \(L=2\). If \(J=\emptyset\), use the global saturated old witness instead. Its original expected weight is at least \(1-2\kappa(J)/w\). Now delete ONLY \(E=T_0^c\) from this packet, not by a new comparison on a support avoiding E. This costs at most \(2\varepsilon/w\), so the packet now on \(T_0\setminus J\) has loss at most \(4\kappa(J)+4\varepsilon\) and old weighted inclusion at most \(4\mu\). This is why the active charge \(\kappa(E)\) is **not** required small.

Independently take the genuine old source packet on \(U\) of expected weight \(b_S h^t\) and inclusion \(b_Sh^t\tau_U\). Weighted bipartite conflict matching of these two actual stable packets has expected total mass at least \(b_S h^t-4\kappa(J)-4\varepsilon\), with crossing entry caps \(4b_Sh^t\tau_U(q)m_x/\max(u_q,u_x)\). If \(h\ge h_0\), the loss is at most \(b_Sh^t/4\). Multiply by \(h/(b_Sh^t)\) to bill at least \(3h/4\) on the true crossing arcs, under their stated caps. This auxiliary cut charge need not satisfy the smaller final unaries. All cuts thus cost at least \(\ell h+\ell(1-h)\), or if \(h<h_0\) pay \(\ell(1-h)\) by the removed sources alone. Finite maxflow/mincut proves the theorem.

Divide its actual subflow by \(\ell\tau(q)\). The resulting kernel has negligible rejection on the genuine source if \(\varepsilon=p^{-\Omega(1)}\), \(b=p^{-o(1)}\). Its precise old entry and pooled caps are
\[
 k(x\mid q)\le (C/\ell)m_x/\max(u_q,u_x),\qquad
 \sum_{q\in S}\tau(q)k(x\mid q)\le(C/\ell)(m_x+\kappa_x/b). \tag{63.9}
\]
Original active mixture \(\pi_{\rm act}\le p\mu\) ensures the latter is still an original ordinary polynomial envelope; it is not asserted close to \(\mu\) at every label.

Reselect the common q uniformly in each actual \(S_{ab}\) as R62 §8b.1, with \(\mu(S_{ab})\ge p^{-D_0}\). If retaining a particular marker sign, write \(R\) for the originally conditioned pair law on that sign and keep its actual probability \(r_\sigma\ge p^{-g}\) as an external factor. Choose \(D_0\) before the limit so the discarded width fraction is negligible under this \(R\). All original cap factors then cost at most an additional fixed power \(1/r_\sigma\). Set \(b_{\min}=(1-t)e^{-\xi}p^{-D_0t}\). Apply (63.9) on each actual \(T_0=W_{00}\), with \(\varepsilon\le p^{-c}+2/p+2M\), \(b=b_{\min}\). Keep the original marker pair law and original planted record as metadata. The retained common core \(P^0(a,b,q,x)=R_{ab}\mu_{S_{ab}}(q) k_{ab}(x\mid q)\) has mass \(m=1-o(1)\). It has all the earlier original common-arm paid projections up to fixed powers, including a history/arm ceiling relative to \(R_{ab}\); the latter uses \(1/\mu(S_{ab})\le p^{D_0}\). Actual marker/positive donor pair cap follows from the original R35 planted relation and the reselected q; true cross-marker and apex unaries by the displayed pooled cap and original marker envelope. No sign check is weakened.

**One common analytic reference.** For \(P=P^0/m\), put \(\nu=(\mu+\kappa/b_{\min})/(1+t/b_{\min})\). Then
\[
 P_{ABX}\le D_*R_{AB}\nu,\quad D_*=(C/\ell)(1+t/b_{\min})/m,\quad
 D(P_{ABX}\Vert R_{AB}\nu)\le\log D_* . \tag{63.10}
\]
Here \(\nu\) is used only in an entropy estimate, not as the physical cap ledger. A variant uses each true \(b_S\) instead of \(b_{\min}\): with \(\nu=(\mu+\kappa/t)/2\), the right debt is at most
\(\log(2C/(\ell m))+E_{P_{AB}}\log\max(1,t/b_S)\).
The proof is the same cut with b=b_S and pointwise \(\mu+\kappa/b_S\le2\max(1,t/b_S)\nu\); integrate the log bound. All actual \(\mu\)-caps stay polynomial by the original width cutoff.

## 2. Simultaneous conditional switch of the common donor — no extra inverse exponent

For any real funded normalized common core \(P(a,b,q,x)\) of the stated R35 form, write \(C_1\ge1\) for a fixed polynomial ceiling simultaneously bounding \(P_{abx}/(\tau_A\tau_B m_x)\), \(P_{abxq}\max(u_x,u_q)/(\tau_A\tau_Bm_xm_q)\), and \(P_q/m_q\); all old native pairs and ordinary unaries of the core also hold. These bounds are available for the above core. Choose \(0<\epsilon_0<1\). Trim only histories with \(P_{ax}<\epsilon_0\tau_A(a)m_x\) or \(P_{bx}<\epsilon_0\tau_B(b)m_x\), costing at most \(2\epsilon_0\). Do **not** refit the conditional kernels after trimming.

Given the actual \((a,b,q,x)\), draw z from the original conditional \(P(Q\mid a,x)\) and y independently from \(P(Q\mid b,x)\). All their required positive edges \(az,xz,by,xy\) are exact, as are the original \(aq,bq,xq,ax-,bx-\). The only new signs to test are \(bz-\) and \(ay-\). On a retained row the actual conditional new-donor bound is
\[
 k_{ax}(z)\le (C_1/\epsilon_0)m_z/\max(u_x,u_z)
\]
and its B counterpart. Multiplying by the original history ceiling proves the full old arm bounds. For relative \(R\)-history caps use the original \(P_{abx}\le p^C R_{ab}m_x\) at this same core. The two owned native marker/spoke pair projections are identical to the original core projections before the trim, since \((a,x,z)\) and \((b,x,y)\) have the original \((a,x,q)\) and \((b,x,q)\) laws. The foreign pairs have ordinary bounds: on the retained row \(P(b\mid a,x)\le(C_1/\epsilon_0)\tau_B(b)\), and the independent new z conditional on (a,x) pools into the original \(P_q\). Thus the foreign **negative** pair fits the old v-ceiling, since \(v\le1\) and \(\tau_B\le p^{D_*}\mu\). Likewise for a,y. New unaries pool into the original \(P_q\). The free donor pair z,y can be billed even with the symmetric old inverse-u ceiling (not a prescribed chord): condition on the true (a,b,x), bound either leaf pointwise and pool the other. The pair q,z is conditionally iid given (a,x) before the trim, so the same symmetric calculation works by domination; likewise q,y. No original projection is traded between different owners. All roles become distinct when the tests pass because their true words are now 11,00,10,01.

The exact conditional success on any actual retained row is
\[
 [1-P(Q\in N(b)\mid a,x)]\,[1-P(Q\in N(a)\mid b,x)]. \tag{63.11}
\]
This is a new scheme: rather than forcing two new *positive* spokes after independent first receipts, both positives are inherited by jointly reusing the original common-spoke posterior. The missing signs are just the two foreign nonedges. A proof that they fail infrequently is still required.

## 3. Conditional reference marker information, with exact paid projections

The information test does not need unconditional marker independence or small marker marginal drift. Analytically use the actual **original conditional** prior \(R(B\mid A)\) in the comparison. The untrimmed reroot law of (a,x,b,z) is \(P_{AX}P(B\mid AX)P(Q\mid AX)\). Its KL divergence from \(P_{AX}R(B\mid A)P(Q\mid AX)\) is exactly
\[
 D_B^c=D(P_{ABX}\Vert P_{AX}R_{B|A})
        =D(P_{ABX}\Vert R_{AB}\nu)-D(P_{AX}\Vert R_A\nu).
\]
No support problem occurs since \(P_{AB}\ll R\); the auxiliary \(\nu\) can be any common prior. Define the **paired old common-plant visibility**
\[
 d_B^c=E_{P_{AQ}} R_{B|A}(N(Q)),\qquad
 d_A^c=E_{P_{BQ}} R_{A|B}(N(Q)).
\]
These are actual probabilities of hitting the opposite marker resampled from the original conditional marker law, not quotas on a fictitious quotient. Under the analytical reference the bad event b,z positive has exactly probability \(d_B^c\). If its real unfiltered probability is \(w_B\), binary data processing gives \(D_{\mathrm{Ber}}(w_B\Vert d_B^c)\le D_B^c\); in particular
\[
 w_B\le(D_B^c+\log2)/\log(1/d_B^c)\quad(0<d_B^c<1),
\]
with zero when \(d_B^c=0\) and the trivial bound when \(d_B^c=1\). Symmetrically for A. Use the actual smaller binary inverse bound if desired. It is the true untrimmed experiment that has this information identity; after trimming we only subtract the discarded mass.

Consequently, if the sum of these two upper bounds is at most \(1-\Delta\) with \(\Delta\ge p^{-C}\), choose \(\epsilon_0=\Delta/4\). The scheme in §2 supplies the complete same-bank paid placement at normalized mass at least \(\Delta/2\), hence polynomial original mass including normalization and any original marker-sign probability. The cap loss is polynomial. The original source R, prices, banks, and actual q,x labels remain unchanged. The conditional benchmark is an analytical reference only.

Combining with (63.10), both \(D^c\) are bounded by \(\log D_*\). For fixed \(\varepsilon>0\), if both \(d^c\le p^{-\varepsilon}\) the scheme succeeds with asymptotically full mass, even for arbitrarily high unconditional \(I_R(A;B)\), since \(\log D_*=o(\log p)\). More finely if both \(d^c\le \exp[-(2+\delta)(\log D_*+\log2)]\) for fixed \(\delta>0\), the polynomial closure also holds. This is a genuine improved original-price criterion at scale \(1+t/b_{\min}\), not a rank test with inverse-power lower bound on each marker price. On hard failure at least one measured conditional visibility is \(\ge \exp[-(2+o(1))(\log D_*+\log2)]\) along a sequence with superpolynomial success deficit (otherwise retain a fixed positive mass by the above test). This follows by the binary bound and union bound; the precise finite necessary test is the sum of the two binary upper bounds plus trim cost \(\ge1-\)actual successful mass. It is **not** proved that the full optimizer eliminates that high-redundancy regime.

For comparison, using the original unconditional marker priors \(\tau\) yields debts \(D_A+D_B=D(P_{ABX}\Vert\tau_A\tau_B\mu)+I_P(A;B\mid X)-D(P_X\Vert\mu)\). Replacing the analytical references by actual \(P_A,P_B\) removes unary drifts and gives sum \(2I_P(A;B)+I_P(X;A\mid B)+I_P(X;B\mid A)\). The conditional reference above is strictly preferable in the intended original R because it does not pay unconditional marker correlation. No such information identity bounds the actual visibility from the original rank budget by itself.


## 4. Sharpened mixed-reference gate and conditional likelihood (no quadratic exponent in the redundancy threshold)

One can make the multiplicative constant of the pooled target reference nearly one. Fix a clipping level \(L>1\), \(k_L=L/(L-1)\), and a constant \(D>k_L\); put \(\rho=1-k_L/D>0\). Use source cap \(\ell\tau\), sink cap \(\ell D(\mu+\kappa/b)\), native entry cap \(2\ell L D/((D-1)\rho)\cdot\tau(q)m_x/\max(u_q,u_x)\). If a cut's sink invoice is below \(\ell h\), then
\[
 \mu(J)+\kappa(J)/b<h/D,\qquad
 \kappa(J)/(1-\mu(J))\le bh/D,\qquad
 1-\mu(J)\ge1-1/D .
\]
The second inequality follows directly from \((h/D-\mu(J))/(1-\mu(J))\le h/D\). Clipping on \(V\setminus J\) and then trimming E gives expected old loss at most \(k_L bh/D+L\varepsilon/(1-1/D)\). If \(h\ge h_1=(2L\varepsilon/((1-1/D)\rho b))^{1/t}\), this is at most \((1-\rho/2)b_Sh^t\) by \(h\le h^t\). True conflict matching gives mass \(\rho b_Sh^t/2\). Rescale by \(2\ell h/(\rho b_Sh^t)\), which fits the crossing entry cap and charges at least \(\ell h\). The cut proof gives conditional rejection at most \(\min(1,h_1)\) and pooled cap **\(D(\mu+\kappa/b)\)**. Entry caps are at the unchanged native exponent one. For example \(D=1+\zeta\), \(L=1+4/\zeta\), with a small fixed \(\zeta>0\), gives \(\rho>0\); one may take \(\zeta\to0\) sufficiently slowly (all explicit factors in \(h_1\) must remain within the original sparse power margin). The entropy debt becomes \(\log[D(1+t/b_{\min})/m]\), rather than a fixed arbitrary factor times that quantity.

There is also a stronger high-redundancy test from the same analytic flat cap, without using KL. Suppose normalized \(P_{ABX}\le D_*R_{AB}\nu\). Trim AX rows with \(P_{AX}<a R_A\nu\) and BX analog, costing \(\le2a\). On retained histories \(P(B\mid AX)\le (D_*/a)R(B\mid A)\) and its reverse. The actual reroot of §2 on this trim therefore has total two-sign failure probability at most \((D_*/a)(d_A^c+d_B^c)\); pool the original q posterior under its genuine marginal, never substitute \(\nu\) in a physical receipt. The separate \(\tau\)-history trim of §2 pays the original arm caps at additional loss \(2\epsilon_0\). Consequently
\[
 \Pr(\text{paid full placement})\ge
 1-2a-(D_*/a)(d_A^c+d_B^c)-2\epsilon_0
 \ \ge\ 1-2\sqrt{2D_*(d_A^c+d_B^c)}-2\epsilon_0
\]
when taking \(a=\sqrt{D_*(d_A^c+d_B^c)/2}\in(0,1)\); the zero case is interpreted by a limit or small fixed trim. This is a linear-scale redundancy criterion: for instance \(d_A^c+d_B^c\le (1-\Delta)^2/(8D_*)\) with polynomial margin \(\Delta\), use \(\epsilon_0=\Delta/4\). It forces paid joint mass at least \(\Delta/2\). On hard failure the conditional redundancy sum on this actual core must be at least \((1-o(1))/(8D_*)\). This improves the squared scale of the simple binary entropy bound. The two analytic low-row cuts and the two physical low-row cuts are distinct; both losses have been paid. It does not impose any limit on the unconditional marker information.

## 5. Fixed-age consequence of expensive conditional redundancy

In the stabilized class, assume the actual relative omission copy bound of R35 §4 (for indicated present types, not for arbitrary types). If one \(d_B^c\ge p^{-o(1)}\), there is a polynomial mass of genuine tags a with original-poly-dominated priors \(\beta_a=R(B\mid a)\), \(\rho_a=P(Q\mid a)\), and actual positive bipartite density \(d_a\ge p^{-o(1)}\) under their product. To see the domination, discard a with \(R_A(a)\) or \(P_A(a)\) below a sufficiently small fixed power times \(\tau_A(a)\). The first discarded P-mass is small since \(P_{AB}\le R_{AB}/m\), the second by the lower cutoff itself. The actual common core projections \(R_{AB},P_{AQ}\) have ordinary poly product ceilings (for AQ use the real planting bound and common kernel row mass at most one). Divide by the remaining marginals. By averaging the true event defining \(d_B^c\), a mass at least \(d_B^c/4\) of good a has density at least \(d_B^c/4\) eventually. If visibility is only bounded below by the explicit \(1/D_*\), the hard regime still has \(D_*=p^{o(1)}\). These are actual conditional priors, not claims about all individual tags.

For each such a, any indicated proper present labeled type \(J\) of size r, and fixed integer k, write \(\zeta_J=p^{-d_J}\) for its original relative-copy lower bound at every fixed-power dominated prior. Let \(c(b_1,\dots,b_r)=\rho_a(\cap_i N(b_i))\). Then
\[
 E_{\beta_a^{\otimes r}}\big[1_{\{J\}} c^k\big]
 \ \ge\ \frac{1}{2^{r+1}}\zeta_J d_a^{kr}. \tag{63.12}
\]
Indeed draw k iid donors from \(\rho_a\); their common marker stock has random \(\beta_a\)-width W with \(E W\ge d_a^k\) by Jensen. The part W below \(d_a^k/2\) contributes at most \(d_a^k/2\) to \(E W\). On the other part the conditional prior is still dominated by a fixed original power, and Jensen on \(W1_{\rm good}\) shows \(E W^r1_{\rm good}\ge(d_a^k/2)^r\). Apply the indicated J-copy bound, and exchange the actual iid donor and marker panel integrals. The stated slightly weaker constant suffices. For any fixed \(\gamma>0\), choose \(k>(d_J+1)/\gamma\); contributions with \(c<p^{-\gamma}\) are at most \(p^{-k\gamma}\). Thus a polynomial mass of genuine J tuples on the same variable marker bank has common posterior width at least \(p^{-\gamma}\); all these donors are genuine common neighbors of a as well. This is a complete-incidence structural consequence, not mixed-sign completion of arbitrary H. Rank/contraction closure for the expensive conditional redundancy remains unproved.
