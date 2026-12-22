# Dot-1 Round 63 — Exact history cuts and original neighborhood payment

**PARTIAL — Strict Overlap remains OPEN.** Same owner, same planted marker banks. This round begins at R62 §8b.1, not at an abstract pairwise layout. The strict target is an averaged planted six-role placement as in Astra R35–R37. It is not a claim for every externally fixed pair. The two missing positive spokes must be on the same real apex.

Inputs synchronized: Dot-1 17cb2845, Dot-2 5d5b7ff9, Dot-3 8f94b83f, Astra 3f57003e. We retain the R35 full original optimum \((\mu,u,v;s,\xi,p)\), notation \(t=s+\xi,\lambda=s/\xi\), \(\kappa(S)=s\mu(S)+\xi\pi_{\rm act}(S)\), proper-support comparisons (2), and the actual R62 planting and common receipt. In the hard regime \(p\to\infty\), \(t,\lambda\to0\), \(M=\max \mu_i\le p^{-(1-o(1))/s}\). No reselected owner is allowed. All trial prices below are *feasible comparisons* on actual smaller supports, never substitute prices in a physical receipt.

## 1. Exact adversarial history cut for the independent-kernel architecture

Fix the R62 §8b.1 actual pre-private core sublaw \(P^0(a,b,q,x)\) of positive mass \(M_0\le1\), including any specified marker-sign event. Its ordinary and full common-arm ceilings hold. Let \(\mathcal K_A,\mathcal K_B\) be the compact convex sets of original legal private first subkernels; they satisfy the genuine §8b source, arc, and pooled sink ceilings on the very same marker banks and donor stocks, and can be subprobabilities. The kernel for the A arm depends on \(a,b\) and its real leaf \(z\), but not on \(q,x\). The B arm is analogous.

Write \(h=(a,b,q,x)\), with \(d_A^{k}(h)=\sum_{z\in N(x)}k_b(z\mid a)\), \(d_B^k\) similarly. Define
\[
 P_*=\max_{k_A,k_B}\int d_A^{k_A}d_B^{k_B}\,dP^0,\quad
 V_i(S)=\max_{k_i\in\mathcal K_i}\int_S d_i^{k_i}\,dP^0,
 \quad W=\min_S\{V_A(S)+V_B(S^c)\}.
\]
All masks \(S\) are sets of actual retained history records. Each \(V_i\) is one legitimate finite weighted max-reward network over the original native first arcs with nonnegative payoffs; it is not a flow on a fictitious second spoke.

**Theorem 63.1 (exact polynomial equivalence).**
\[
                       W^2/(4M_0)\le P_*\le W. \tag{63.1}
\]
Indeed, put \(m_*=\max_{k_A,k_B}\int\min(d_A,d_B)dP^0\). Finite convex minimax applied to the affine choices of the two kernels and the mask \(\phi(h)\in[0,1]\) gives
\[
 m_*=\min_\phi \left[\max_{k_A}\int\phi d_A\,dP^0+
                           \max_{k_B}\int(1-\phi)d_B\,dP^0\right].
\]
The hard cut \(S=\{\phi\ge1/2\}\) has cost at most twice the fractional cost. Thus \(W/2\le m_*\le W\). For the maximizing two independent kernels, Cauchy gives \(\int d_A d_B\,dP^0\ge m_*^2/M_0\). Every hard cut upper-bounds every product since \(0\le d_i\le1\). This proves the equivalence. Independence before the two actual edge filters is exactly the original R62 protocol, hence all old symmetric, unary, and shared-history/full-arm ceilings are preserved. No independence after filtering is asserted.

There is a symmetric three-kernel version when the common attachment is also allowed to vary within its compact convex legal network family. Use the fixed dominating history measure \(\nu=\tau_A\tau_B\mu_x\) at total mass one, multiply the common history marginal by \(1/(C_0\nu)\) as in R62 (62.10), and call the resulting [0,1]-valued function \(d_0\). Include the fixed marker-sign and cutoff restrictions in all appropriate function spaces. If \(W_3\) is the minimum over real three-way partitions of the sum of the three maximum linear rewards, the best normalized product mass \(P_3\) satisfies \((W_3/3)^3\le P_3\le W_3\). Use the simplex of fractional assignments, round to a largest coordinate, then Jensen on the cube of the minimum. The common leaf is glued by its actual original conditional law; the full constant \(C_0\) is fixed uniformly for the chosen family before minimax. This is only an equivalence **for the specified architecture**. In particular it is not an equivalence with unrestricted scalar strict overlap. See the countermodel in the subsequent audit.

An unrestricted gluing test is also valid for *any* convex downward-closed polytopes \(\mathcal P_i\) of real legal arm marginals on the same apex/history record. Their intersection max-mass has dual \(\min_{\phi_i\ge0,\ \sum_i\phi_i\ge1}\sum_i\sup_{f_i\in\mathcal P_i}\langle\phi_i,f_i\rangle\); rounding largest coordinate loses at most the number of arms. Given one common marginal, glue conditional leaf laws on that history. This exactly preserves every projection supported in the common history together with a single arm. It need not preserve an additional cross-leaf projection unless its budget is separately verified. For the actual R36 signed target there are no donor-donor sign tests.

## 2. Original near-saturation receiver packet (stronger actual deletion bill)

For a proper target \(T\) of width \(w>0\), let \(G_T^+\) denote the stable log-price gain optimized at the original conditional prior \(\mu_T\) over feasible trial prices, relative to \(u\). The actual R35 comparison and \(py_T\le1/w\) give
\[
 wG_T^+ \le t w\log(1/w)+\xi(w-\pi_{\rm act}(T))-\eta w
 \le \kappa(V\setminus T)-\eta w. \tag{63.2}
\]
We have dropped the nonnegative clique optimized gain. Take actual saturated witness law on \(T\) at its local stable optimizer \(u'\). The expected **original** weighted inclusion on \(i\) is \(\mu_T(i)r_i\), \(r_i=u_i/u'_i>0\); thus \(E_{\mu_T}r\le1\), \(E_{\mu_T}\log r=-G_T^+\). For any cap \(L>1\), thin the actual stable witnesses per vertex with factor \(\min(1,L/r_i)\). The resulting packet uses original prices, has expected original stable weight at least
\[
 1-\frac{L}{L-1}G_T^+,\qquad
 \text{weighted inclusion }\le L\mu_T. \tag{63.3}
\]
Proof: \((r-L)_+\le k_L(r-1-\log r)\), \(k_L=L/(L-1)\), by the derivative lower bound on \([L,\infty)\) and nonnegativity elsewhere. Since \(E(r-1-\log r)=G_T^+-(1-Er)\), the lost mass \(1-E\min(r,L)\le k_LG_T^++(k_L-1)(Er-1)\le k_LG_T^+\). No change of the ledger's original prices has occurred.

For any actual source \(A\) disjoint from \(T\), \(\tau=\mu_A\), \(b_0=(1-t)e^{-\xi}\mu(A)^t\), and \(\ell\in(0,1)\), consider the physical positive network with source caps \(\ell\tau\), sink caps \(L\mu_T/b_0\), and arcs \(L\tau(a)\mu_T(z)/\max(u_a,u_z)\). Then
\[
 \operatorname{flow}\ge\ell\left[1-\min\left(1,
          \left(\frac{k_L G_T^+}{(1-\ell)b_0}\right)^{1/t}\right)\right]. \tag{63.4}
\]
For a source substock of mass \(h\) under \(\tau\), use the exact old packet income \(b_0 h^t\) and independently the clipped true target packet. Their actual conflict mincut has expected mass at least \(b_0h^t-k_LG_T^+\), with the original entry and sink caps resulting from their inclusion bounds. Multiply by \(h/(b_0h^t)\) as in R62 §8b; the arcs and sinks fit the stated network, since \(h^{1-t}\le1\). For \(h\) above the displayed threshold the native charge is at least \(\ell h\); otherwise charge the removed source mass \(\ell(1-h)\). Test every physical cut. This proves (63.4). The factor between these caps and absolute target \(\mu|_T\) is \(L/w\), so polynomial \(L\) and polynomial \(w\) are sufficient for the old polynomial envelopes. The improvement is a bill by the **single common original debit** \(\kappa(T^c)/w\), not the deleted ordinary mass. It may pay many actual exclusions if that aggregate debit is measured and small enough. It does not pay an arbitrary history-dependent receiver whose deficit is larger than the source income.

## 3. Scalar failure (not just one chosen pair of kernels) forces almost-p^0-wide physical failure neighborhoods

Work with unsigned actual R35 planting here; if a marker-sign slice is requested the argument is applied with its retention factors explicitly, not by dividing a constant loss by a rare event. Let \(R\) denote the original marker pair law, \(U=p^{\beta+2h}\) its upper density constant in R35 (4). Keep the original plant as metadata and reselect the auxiliary common q uniformly in the **actual** \(S_{ab}=D'\cap N(a)\cap N(b)\) after the width test \(\mu(S_{ab})\ge p^{-D_0}\), with fixed \(D_0>\beta+2h+2\). R62 §8b gives a common-spoke sublaw \(F^0\) of mass at least \(15/16\) eventually with
\[
 F^0_{abx}\le K_x R_{ab}m_x,\quad
 F^0_{abx}\le(U/\ell)\tau_A(a)\tau_B(b)m_x\,n(x,W_{11}),
 \quad K_x=(\ell(1-t)e^{-\xi}p^{-D_0 t})^{-1}=p^{o(1)},\quad\ell=1/2.
\]
The second bound uses \(R_{ab}\le U\tau_A(a)\tau_B(b)\mu(S_{ab})\), the common kernel point cap and summation over true \(q\sim x\); \(n(x,F)=\sum_{z\in N(x)\cap F}m_z/u_z\). All \(F^0\) histories have x in actual W00.

Set \(d_0=\ell/(16U)\) and \(0<\delta\le1\). The old scalar \(j=E_R J\) satisfies the following implication:
\[
 j\le d_0\delta^2/(16K_x)\ \Longrightarrow\ \text{the stocks below exist}. \tag{63.5}
\]
The mass of \(F^0\) with \(n_{11}<d_0\) is at most \(1/16\). The mass with \(n_{11}\ge d_0,n_{10},n_{01}\ge\delta\) is at most \(K_x j/(d_0\delta^2)\le1/16\). Thus at least \(13/32\) belongs to one failed private orientation, say A; swap names if needed. Drop b with \(R_B(b)<\tau_B(b)/16\) at cost at most \(1/16\). Select one physical b whose failed conditional \(F^0\) mass relative to \(R_B(b)\) is at least \(11/32\). Put \(\rho_b=R_{A|b}\le16U\tau_A\). For each x let \(S_x\subseteq A\) consist of actual a with \(ax-,bx-\), \(x\in D\), \(n_{11}\ge d_0,\ n_{10}<\delta\). From the first bound on \(F^0\),
\(\int m_x\rho_b(S_x)\ge11/(32K_x)\).
The physical set \(X=\{x:\rho_b(S_x)\ge1/(8K_x)\}\) has width \(w\ge7/(32K_x)\), and every \(S_x\) has \(\mu(S_x)\ge\mu(A)/(128UK_x)\). Notice \(X\subset D\setminus N[b]\), each \(S_x\subset A\), not a newly invented marker bank for the target.

Let \(Y_x=N(x)\cap X\), \(d_x=\mu(Y_x)\), \(e_0=(w/2)^{1+\lambda}/(2ep)\). At most half the mass of X has \(d_x<e_0\): otherwise that actual substock of width at least w/2 has positive absolute maximum row <e_0, contradicting R35 (3), with the max atom negligible. On the retained \(X'\), keep the same \(Y_x=N(x)\cap X\), not silently the smaller intersection with \(X'\). We have \(e_0\le d_x\le1/p\), \(e_0=p^{-1-o(1)}\). For every actual a in its own \(S_x\), all positive \(a\)-to-\(Y_x\) terms lie in W10 (guard b fixed), so
\[
 \sum_{a\in S_x,z\in Y_x:\,az+}
    \frac{\mu_{S_x}(a)\mu_{Y_x}(z)}{\max(u_a,u_z)}
           \le\delta/d_x. \tag{63.6}
\]
This is a low **entire native capacity** on two real polynominal-width stocks, not a low selected flow. It avoids the ultra-cold individual wing width. The stocks \(S_x,Y_x\) vary with x, and rank estimates on their separate supports cannot be automatically pasted into one original comparison.

## 4. Payment on those very neighborhoods by one original active budget

For each retained x, take the genuine exact old stable packet on \(S_x\) with expected weight \(b_x=(1-t)e^{-\xi}\mu(S_x)^t\) and weighted inclusion \(b_x\mu_{S_x}\). By the cheaper-endpoint union deletion argument, for \(z\in Y_x\) let \(h_x(z)=E\min(1,u(I\cap N(z))/u_z)\). Then \(\alpha_{u(1-h_x)}(Y_x)\le1-b_x\). Also \(E_{\mu_{Y_x}}h_x\le b_x\delta/d_x\) by (63.6) and subadditivity of the minimum on the actual conflict stock. Thus changing the stable price by \(u_z(1-rh_x(z))/(1-rb_x)\), \(0\le r<1\), is feasible, and the convex-chord logarithm bound optimized over r gives the binary lower-sided divergence \(D^-_{\rm Ber}(b_x\min(1,\delta/d_x)\Vert b_x)\). Independently, all \(Y_x\) is literally adjacent to x, so its original clique rank is at most \(1-v_x\). The two legitimate trial prices can be used together. The original maximum log gain is at least
\[
 B_x=D^-_{\rm Ber}(b_x\min(1,\delta/d_x)\Vert b_x)-\log(1-v_x).
\]
Here \(D^-\) is zero if the first probability is at least the second.

Put \(\ell_x=p m_x d_x,\ L_0=\sum_{x\in X'}\ell_x\) (thus \(p e_0w/2\le L_0\le1\)), \(A_0=L_0^{-1}\sum\ell_x B_x,\ H_0=L_0^{-1}\sum\ell_x\log(1/d_x)\). The donor barycenter \(\sum\ell_x\mu_{Y_x}(z)\le p m_z\mu(N(z))\le m_z\) exactly. Include the residual original prior of mass \(1-L_0\), using unchanged prices. Its relative entropy and log radius cost at most \(t(1-L_0)\log(1/(1-L_0))\). The *single original active term* cancels over the combined barycenter; if residual mass is zero omit it, and if its support is full do not charge \(\eta\) on it. Therefore the exact R35 radius comparison gives
\[
 A_0+\eta\le sH_0+\xi L_0^{-1}\sum_x\ell_x\log(p y_{Y_x})
                  +t(1-L_0)L_0^{-1}\log(1/(1-L_0)). \tag{63.7}
\]
One may use R44 (44.1), with its additional constant \(2\xi\) compared to the R35 radius bound. For **each sign** \(\sigma\), let \(E_\sigma(Y;\mu_Y)\) be unordered actual signed pair mass plus atom squares, \(r_0=2+\lambda\). Jensen now gives
\[
 \frac{\sum_x\ell_x E_\sigma(Y_x;\mu_{Y_x})}{L_0}
 \ge \frac1{p r_0}\exp\left[\frac{A_0+\eta-sH_0-t(1-L_0)L_0^{-1}
                  \log(1/(1-L_0))}{\xi}-2\right]. \tag{63.8}
\]
This is a measured original-energy receipt on the true neighborhood intersections, with positive sign counting triangles and negative sign counting induced P3 centered at x after subtracting the repeated-label atom mass. Explicitly \(\sum_x m_x \sum_{\{i,j\}\subset Y_x,ij^\sigma}m_im_j\) is at least \(L_0 e_0/p\) times the RHS of (63.8), minus \(L_0 M/p\). Indeed \(\ell_x d_x/p=m_x d_x^2\), and \(\sum_{z\in Y_x}m_z^2\le Md_x\). No ordinary degree upper bound was promoted to native capacity.

The payment simultaneously handles variable orientations and repeated guards: choose nonnegative actual weights \(\gamma_{x,g}\) over genuine failure witnesses g (each can be opposite planted guard b or a), \(\sum_g\gamma_{x,g}\le1\) at each x, and \(\ell_{x,g}=p m_x\gamma_{x,g}d_{x,g}\). The same one donor barycenter bound holds by summing on x, and the same residual comparison applies. There is no duplicated active budget across overlapping test stocks.

Every actual nonempty \(V'\subseteq Y_x\) inherits the cold invoice with its own width d in place of \(d_x\); the stable source packet remains unchanged and the same clique reduction holds. R44, dropping the favorable nonnegative \(E_{\mu_{V'}} f\) term, gives
\[
 p r_0 E_\sigma(V';\mu_{V'})\ge
 e^{-3+\eta/\xi}d^\lambda
 \exp\left[\big(D^-_{\rm Ber}(b_x\min(1,\delta/d)\Vert b_x)-\log(1-v_x)\big)/\xi\right].
\]
The binary pressure can decay on supports as narrow as \(\delta\); it is not claimed to survive indefinitely. The above **does not yield a strict contradiction**: although each \(b_x=p^{-o(1)}\), it may be much smaller than t, and the neighborhood radii and entropy allowances in (63.7)–(63.8) can exceed the forced gain. No bound on \(\eta\) of inverse-polynomial size is available. The first open scalar implication is to make the same old energy/codegree invoice incompatible with the entire original optimization for an arbitrary fixed omitted H, or to obtain a different genuine joint receipt.

