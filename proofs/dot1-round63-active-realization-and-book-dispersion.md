# Round 63 (continued) — original active-row realization and book dispersion

**PARTIAL.** This proof augments the other two R63 files. We work at an actual minimum-order positive full optimizer of R35 §1. The original maximum positive open row is \(1/p\), all atoms are negligible compared to \(1/p\), and \(0<s\le\xi,\ t=s+\xi\le2\xi\) eventually. There is one common original active prior \(\pi_i=p m_i\theta_i\) and original debit \(\kappa=s\mu+\xi\pi\).

## 1. Original Lorenz bound and genuine near-active root law

For every actual \(U\) of width \(w>0\), the nonnegative optimized log gain and the proper-support comparison imply
\[
  \pi(U)\le w[1+(t/\xi)\log(1/w)]. \tag{63.13}
\]
Indeed R35 gives \(0\le G_U(\mu_U)\le t\log(1/w)+\xi(1-\pi(U)/w)-\eta\) for proper U, using \(py_U\le1/w\); on the whole owner the stated inequality is equality. This yields \(\mu\{R_i\ge r\}\le\exp[-(r-1)\xi/t]\) for \(r>1\), where \(R_i=\pi_i/m_i\). All fixed moments are bounded uniformly, for example \(E_\mu R_i^k\le(Ck)^k\) by integrating this exponential tail. The common reference \(\nu=(\mu+\kappa/b)/(1+t/b)\) is a convex mixture of \(\mu,\pi\) and inherits the same Lorenz bound. If a probability \(P\le A\nu\), then
\[
 D(P\Vert\mu)\le\log A+O(\log(2+\log A)).
\]
To see this use \(D(P\Vert\nu)\le\log A\) and the entropy inequality \(E_P\log(d\nu/d\mu)\le[D(P\Vert\nu)+\log E_\nu(d\nu/d\mu)^k]/k\) with \(k=\lceil1+\log A\rceil\). The moment under \(\nu\) is at most \((C'(k+1))^{k+1}\) by the tail estimate and \(d\nu/d\mu\le1+R\). In particular, trimming a common tail \(R>1+(t/\xi)C_H\log p\) costs at most \(O_H(\log p)p^{-C_H}\) under \(\nu\), and on the rest \(d\nu/d\mu\) is \(O_H(\log p)\). This is a true original-reference improvement to the mixed gate, not a transfer of an arbitrary active measure.

**Theorem 63.13a (active-prior realization by actual near-active rows).** For \(0<\epsilon<1/8\) in this asymptotic regime there exists a probability \(\Lambda\) on genuine vertices with \(\Lambda\le10^6\epsilon^{-4}\mu\), supported on rows with \(\mu(N(r))\ge(1-3\epsilon/8)/p\), such that
\[
 \left\|\pi-\sum_r\Lambda(r)\mu_{N(r)}\right\|_1\le3\epsilon. \tag{63.14}
\]
All row uses are in the actual graph; \(\Lambda\) need not be an exact active KKT multiplier.

Proof. Test any real \(f\) with \(|f|\le1\); let \(g=(f-E_\mu f)/2\), so \(|g|\le1\), \(E_\mu g=0\). Put \(z=\epsilon/8,\ q_i=m_i(1+zg_i)\), \(c=1+zE_\pi g-z\epsilon\). Let \(E=\{r:pq(N(r))>c\}\). For a real row r write \(a_r=p\mu(N(r))\le1,\ b_r=p\sum_{N(r)}m_i g_i\), \(|b_r|\le a_r\). Membership in E says \(a_r+zb_r>c\); hence \(a_r\ge(1-z-z\epsilon)/(1+z)>1-3z\) and \(b_r>E_\pi g-\epsilon\). Consequently \(\mu_{N(r)}f\ge E_\pi f-3\epsilon\), using \(|b_r/a_r-b_r|\le1-a_r\).

We show \(\mu(E)=e\ge10^{-6}\epsilon^4\). It suffices to treat \(e\le1/8\). Write \(e'=q(E)\le(1+z)e,\ w'=1-e'\); delete these actual row vertices and use \(\rho=q|_{V\setminus E}/w'\). Its genuine sparse radius is at most \(c/(pw')\) since all remaining original tilted positive rows are \(\le c/p\); no atom can exceed that due to the hard maximum-atom bound. Let \(\mathcal L\) be the original score on the retained support at unchanged u,v, admissible by restriction. Original stationarity gives exactly
\[
\begin{split}
 w'(\mathcal L-\eta)\ge&
 -s\sum_{i\notin E}q_i\log(q_i/m_i)
 +t w'\log w' -\xi w'\log c\\
 &+\xi(zE_\pi g+e'-\sum_{i\in E}q_i R_i).
\end{split}
\]
The entire original relative entropy \(D(q\Vert\mu)\le z^2\) by \(\log(1+zg)\le zg\) and centering. The partial sum after deletion is at most \(z^2+3ze\) (use \(-\log(1-z)\le2z\)). Also \(w'\log w'\ge-e'\) and \(-w'\log c+zE_\pi g\ge z(w'\epsilon-e')\). Therefore the right side is at least
\[
 \xi z w'\epsilon-s z^2-[3sze+s e'+\xi z e'+\xi(1+z)\pi(E)]
 \ \ge\ 5\xi\epsilon^2/64-14\xi e(1+\log(1/e)).
\]
Here \(w'\ge3/4,\ s\le\xi,\ t\le2\xi\), and use (63.13) for the last bound. The right side is positive if \(e<10^{-6}\epsilon^4\) (e.g. \(e(1+\log(1/e))\le2\sqrt e\)). This violates the full original comparison \(\mathcal L\le\eta\) (strict proper supports in fact have score \(\le0\)); if E were empty use the global comparison itself. Thus E has the claimed broad width. For each f the true \(\Lambda_f=\mu_E\) is a lawful dominated mixture supported only on the stated near-active rows, and its average neighbor probability evaluates f at least \(E_\pi f-3\epsilon\). The set of all such dominated root mixtures is finite-dimensional compact convex under the linear map to donor law. The dual formula for distance in L1 (separation or finite convex minimax over all \(|f|\le1\)) supplies one mixture \(\Lambda\) satisfying (63.14). This is not a family of unrelated mixtures substituted for a common one. QED.

The actual attached positive law \(L(r,x)=\Lambda(r)\mu_{N(r)}(x)\) has \(r\)-unary at most \(10^6\epsilon^{-4}\mu\) and entry cap at most \(2\cdot10^6 p\epsilon^{-4}m_r m_x\). It realizes the active reference up to the quantified deletion. Indeed split the same true common history \(P_{abx}^0\le D R_{ab}[\mu+\kappa/b]\) into its ordinary \((1+s/b)\mu\) and active \((\xi/b)\pi\) contributions pointwise in their reference proportions. Let \(\sigma=L_X\), clip the active part by \(\min(1,\sigma_x/\pi_x)\), losing at most \(3D(\xi/b)\epsilon\) total. Append r by \(L(r\mid x)\). The resulting active-part history is bounded by
\[
          D(\xi/b)R_{ab} L(r,x).
\]
Thus (also after summing x) r belongs to the actual original near-full D, and misses both fixed actual markers except at cost at most
\[
    D(\xi/b)10^6\epsilon^{-4}(\mu(D^c)+2/p).
\]
With \(\epsilon=p^{-a}\), \(4a<\min(c,1)\), \(b=p^{-o(1)}\), this loss is polynomially small. All those histories have a second actual 00-neighbor r of the first apex x with ordinary old-price caps, not a fictitious active pivot. If needed r can be kept distinct from the donor q: trim \(\sigma_x<\delta_0m_x\), losing at most \(D(\xi/b)\delta_0\) active mass; then \(L(r\mid x)\le 2\cdot10^6 p\epsilon^{-4}m_r/\delta_0\), so repeated q costs superpolynomially little for polynomial \(\delta_0\). The original common law of the retained record remains paid. In particular **r typically has word 00**, not the desired private word. No inference that it hits both private wings follows. This is an actual new adjacent-pivot receipt and a potential cyclic-composition input.

A useful old-price cancellation also holds directly: stationarity gives \(u_iv_i=K e^\eta m_i^s e^{\xi R_i}\) (\(K=e^{-\xi}p^{-\xi}\)). Thus \(\xi\pi_i/u_i=K^{-1}e^{-\eta}m_i^{1-s}v_i(\xi R_i)e^{-\xi R_i}\le K^{-1}e^{-\eta}m_i^{1-s}v_i/e\) (here e is Euler's number), and symmetrically for v. The mixed receipt divided by an inverse price still obeys
\[
      (m_i+\kappa_i/b)/u_i\le K^{-1}e^{-\eta}m_i^{1-s}v_i\,[1+(s+1/e)/b].
\]
This preserves the original atom-power exponent, not automatically a desired exact native pair cap.

## 2. Original plant retained, and optimized genuine source income

The mixed gate works for any true source prior \(\sigma\le D_\sigma\mu\), not just an old conditional \(\mu_S\). On a real substock of \(\sigma\)-mass h, the conditional prior is \(\le D_\sigma\mu/h\). Layer-cake and old rank floors in R35/R37 give actual flat source packet income either \(b_s h^s\), \(b_s=(1-s)K D_\sigma^{-s}\), or \(b_t h^t\), \(b_t=(1-t)e^{-\xi}D_\sigma^{-t}\), retaining old weighted inclusion. Choose the better baseline and use its exponent \(\theta=s\) or t in the proof of the mixed gate. The inequality \(h\le h^\theta\) suffices for every cut. On the common-cell width cutoff the **original** true \(q\mid(a,b)\) has \(D_\sigma\le p^{2h_{\rm plant}+D_0}\). One can therefore use that very planting conditional, not reselect q. The new core history \(X\mid(a,b)\) enjoys the same mixed target bound, with optimized baseline \(\max(b_s,b_t)\) fixed uniformly. No additional planted-factor price is paid in its conditional entropy; for the full common arm one uses the genuine q cap \(p^{2h_{\rm plant}+D_0}\mu_q\) relative to R. All projections remain originally paid. This can considerably improve the income on very narrow polynomial-width sources.

## 3. Physical book-dispersion test and its converse at the improved active scale

Fix actual independently drawn marker lists of sizes k,l from the original \(\tau_A,\tau_B\), with \(k+l\le p^\gamma\) for some fixed \(\gamma<1\). The target T is D with all listed closed real neighborhoods removed, hence \(\mu(T^c)\le p^{-c}+(k+l)(1/p+M)=p^{-\Omega(1)}\). For any actual donor word atom \(S\subset D'\) involving at least one of those listed positive tags and of width \(\ge w_0=p^{-D_w}\) (D_w fixed), source S is disjoint from T. Use the genuine mixed gate with common baseline \(b=(1-t)e^{-\xi}w_0^t\) and reference \(\nu=(\mu+\kappa/b)/(1+t/b)\). Choose fixed original arc constants, and a positive fixed \(\theta\) small enough that the normalized kernel places at most 1/4 mass on \(d_S(x)<\theta\), where
\[
 d_S(x)=\sum_{q\in S\cap N(x)}\mu_S(q)/\max(u_x,u_q).
\]
Indeed sum its entry cap over q on the sublevel and then over x. Near-unit kernel mass and its true pooled cap imply each set of marked x (where \(d_S(x)\ge\theta\)) has \(\nu\)-mass at least \(a=c_0/(1+t/b)\) for an absolute \(c_0>0\). Use e.g. \(c_0=1/64\) from the unsharpened gate. This is an old-score improvement over a marking fraction proportional to b.

For the special unique-hit atoms \(S_{ij}\), with exactly positive marker i and j of the two lists respectively, each x induces a marked bipartite row/column graph. If it contains an L \((i,j),(i,j'),(i',j)\), that x has the correct 00 signs to actual markers \(a_i,b_j\), and its already marked banks are exactly three true donor types inside D. Since \(n(x,S_{ij})\ge w_0\theta\), this yields a contribution at least \(\min(1,w_0\theta)^3\) to \(J(a_i,b_j)\) at that x. If no L exists, the marked graph is a disjoint union of stars and isolated vertices: any edge with both endpoints of degree at least two is an L. In particular it has at most \(k+l-1\) edges. If the number M of wide unique atoms satisfies \(M\ge2(k+l)/a\), expectation of the number of marked edges under \(\nu\) is at least aM, so \(\nu\)-mass of x with L is at least a/2. With \(\Lambda_0\) any genuine polynomial domination cap \(\nu\le\Lambda_0\mu\), their ordinary mass is at least \(a/(2\Lambda_0)\). This makes a very rich actual book force a strict-overlap contribution, provided its common donor comes from D' as imposed.

Here is the quantitative averaging and converse on an actual \(Q\subseteq D'\) of width \(w\ge p^{-\beta'}\). Assume each q in Q has actual marker-hit fractions \(p^{-h_A}\le d_A(q)\le1/k,\ p^{-h_B}\le d_B(q)\le1/l\). All unique cells are now intersected with this Q. The expected total mass of them is at least
\[
 L_0=e^{-2}w k l p^{-h_A-h_B},
\]
since the probability of exactly one hit on each independent book is \(k d_A(1-d_A)^{k-1}l d_B(1-d_B)^{l-1}\), bounded below by \(e^{-2}kl d_A d_B\) (also valid for list size one). Take \(w_0\le L_0/(4kl)\) of fixed polynomial width. On Q the genuine original pair density satisfies
\[
 R_{ab}/(\tau_A(a)\tau_B(b))\ge kl\,\mu(Q\cap N(a)\cap N(b))/\mu(D').
\]
Therefore each wide center pair in a book can be paid by this bound; taking expectation over all kl slots yields
\[
  \Pr[\text{rich book}]\le
 \frac{2\Lambda_0\,\mu(D')\,j}{a w_0\min(1,w_0\theta)^3}.
\]
All actual list positions are retained with their true repeated-label conventions; distinct hit positions cannot represent the same actual marker, since its repeat would kill unique hits. If j is superpolynomially small this probability is superpolynomially small. On other books M<2(k+l)/a. Set \(u_*=L_0 a/[8(k+l)]\). The wide cells for pairs with \(\mu(Q\cap N(a)\cap N(b))<u_*\) have summed mass at most \(L_0/4\), and narrow cells total at most \(klw_0\le L_0/4\). Rare rich books contribute at most \(L_0/4\) eventually. Hence
\[
 \Pr_{\rm original\ plant}[q\in Q,\ \mu(Q\cap N(a)\cap N(b))\ge u_*]
       \ge L_0/(4\mu(D')).
\]
To verify the plant conversion, the exact expected book total on any pair event is the integral over q and its true independent conditioned marker draws, multiplied by \(kl d_A d_B(1-d_A)^{k-1}(1-d_B)^{l-1}\le1\); convert from absolute μ(q) to μ conditioned D'. This proves actual planted-codegree concentration rather than just an existential broad cell. The lower scale is improved by the original \(1+t/b\) in place of \(1/b\). On a dyadic balanced Q, \(d_A\ge c_1/k,d_B\ge c_1/l\), the same conversion works for complementary events with weight \(\ge e^{-2}c_1^2\); with the small-cell cutoff and overlap threshold reduced by any fixed inverse power, it confines almost all such conditional planted mass to the high-codegree sector.

More generally for any fixed physical book (not unique-hit) with a negligible measure of all x seeing three wide marked word atoms of types 11,10,01 for some sampled pair in D', the marked families for each remaining x are cross-laminar on the wide donor atoms. Every wide atom keeps a marked set of measure at least a/2 if the exceptional x measure is \(<a/2\). Sampling \(O(a^{-1}\log M)\) independent real remaining x from \(\nu\) covers all M true atoms with positive probability by the union bound. Assign each atom to its first witness: the entire wide-word table is partitioned into \(O((1+t/b)\log M)\) real cross-laminar layers. This gives a global refinement of the R62 local trace inverse, on one book. Their exact rank cost as physical modules is not established; indeed arbitrary inter-atom signs are still possible. Neither the global cover nor the balance/high-codegree obstruction excludes a concentrated matching or star-like atlas.

## 4. Local bipartite shell receipt — two signs paid once on the physical blocks

Take any disjoint actual blocks \(B_i\) inside an actual support S (not necessarily V). Declare any bipartite comparison quotient J on these indices. There is no assumption that declared edges are actual complete joins. Let real stable and clique packet expected weights \(A_i,B_i^c\) with old weighted coordinate inclusions \(A_i\mu_{B_i},B_i^c\mu_{B_i}\); from the original floor one may take both \((1-t)e^{-\xi}\mu(B_i)^t\). Define deficits \(d_{ij}=(B_i^c+B_j^c-1)_+\) on declared edges. Solve the finite LP
\[
 L=\min\sum_i A_i r_i,\quad r_i+r_j\ge d_{ij},\ r_i\ge0.
\]
One may reduce \(r_i\) to \(B_i^c\); the unrestricted dual has \(\lambda_{ij}\ge0,\ \sum_{j:ij\in J}\lambda_{ij}\le A_i\). For each fake-declared positive edge ij independently sample the real clique packets; the physical bipartite cross-nonedge conflict network has weighted mincut at least their sum of weights minus one (delete conflicts to make an actual clique). Its averaged matching mass is at least \(d_{ij}\). Scale to \(d_{ij}\) and weight by the dual \(\lambda_{ij}\). The resulting actual negative receipt \(L^-\) has mass L; endpoint bound at each x in i is \(A_i B_i^c\mu_i(x)\) and pair cap on each ij is \(\lambda_{ij}B_i^cB_j^c\mu_i(x)\mu_j(y)/\max(v_x,v_y)\).

Set \(b_i'=B_i^c-r_i\). Since declared edge endpoints have \(b_i'+b_j'\le1\), choose left indices if uniform T in [0,1] satisfies \(T\le b_i'\), right indices if \(T>1-b_i'\). This is a real J-independent index set. Sample the old stable packets independently. Their actual union may contain positive conflicts, necessarily between comparison-nonadjacent blocks. Its minimum original stable-weight delete bill is at least the sum of included old weights minus one. The fractional vertex cover of this actual conflict graph has at least half the minimum deletion bill (round threshold 1/2), and by finite LP duality equals a true fractional weighted matching. Average its actual positive receipt \(N^+\). Then
\[
 |L^-|+2|N^+|\ge \sum_i A_i B_i^c-1
          \ge (1-t)^2 e^{-2\xi}\sum_i\mu(B_i)^{2t}-1. \tag{63.15}
\]
Its endpoint bound at x is \(A_i b_i'\mu_i(x)\); the pair bound is the co-selection probability times \(A_iA_j\mu_i(x)\mu_j(y)/\max(u_x,u_y)\), by independent old packet draws conditional on the real rounding. Each sign is paid on its unique actual block pair; for a single combined sign-blind unary ledger normalize both by 1/2. These are native error receipts in the original graph, not assumed signs of the declared template and not transfers from an edited owner.

In an exact bipartite quotient shell the two receipt masses vanish. In fact using the original maximum block stable/clique ranks \(a_i,b_i\), the same rounding gives \(\sum_i a_i b_i\le1\) (no error). Proper comparisons individually yield \(a_i b_i\ge e^{\eta-\xi}\mu(B_i)^t e^{\xi\pi(B_i)/\mu(B_i)}\) if each block proper; thus for \(w=\mu(S)\), \(h_i=\mu(B_i)/w\),
\[
 (1-t) H(h)\le t\log(1/w)+\xi-\eta .
\]
This is a genuine local exclusion even with arbitrary exterior and arbitrary internal graphs of the cells. In a polynomial-width shell it forces low quotient entropy \(o(\log p)\). In approximate shells (63.15) gives the measured actual native error that must instead occur. At present neither low scalar strict overlap nor the cross-laminar book cover implies this required physical quotient or confines the forced receipts to the missing signed roles; native interactions on unrelated internal interfaces cannot simply be relabeled as the missing private spokes.


## 5. Compound book check

This is a way to increase the effective tag-count exponent without asserting the existence of a physical compound vertex. Draw fixed r markers from the true A fiber and fixed k from the true B fiber independently given the SAME original common plant q. A compound incidence means *all* its real constituent marker incidences hold. For x missing all these markers, let the three compound donor regions be the all-A/all-B region, all-A/not-all-B, and not-all-A/all-B. The original inverse-price mass of the second region is bounded by the sum over its missed B coordinates, and of the third by the sum over its missed A coordinates. The common region is contained in the common region for every cross pair. Hence the clipped compound scalar is pointwise at most \(\sum_{i,j}J_x(a_i,b_j)\), and its expectation is at most \(rk j\) under the true common-plant law (each sampled pair has the original marginal). No new pair or native tuple cap is inferred. 

Apply the same book proof to lists of compound tags, with actual T omitting the closed neighborhoods of **every constituent marker**, so the excluded width is at most \(p^{-c}+(rK+kL)(1/p+M)\) for compound list lengths K,L. When constituent visibility on a real Q is in balanced dyadic bands, compound visibility is the product \(d_A(q)^r,d_B(q)^k\); K and L may accordingly be of the order of the corresponding inverse powers as long as \(rK+kL\le p^\gamma\) for fixed \(\gamma<1\). The wide codegree conclusion is now a bound on real multiway intersections \(\mu_Q(\cap_i N(a_i)\cap_j N(b_j))\) under the native compound planting; the constants in the powers are fixed for the chosen r,k. Large lists consuming more than this genuine sparse margin, or arbitrary later individual pinning, are not paid by this result. For specified original guard sign, a direct version restricts the marked graph to those center-eligible cells: an L entirely inside this subgraph has the prescribed sign at its center pair, and the same count/average works with the additive \(j_\sigma\). A rare original guard law can only be normalized after reducing the exceptional mass by its actual \(p^{-g}\) factor. None of these tensorizations excludes the case of genuinely redundant compound tags whose common leaves all see the same tag block.

## 6. Exact-price Gibbs grade excess

The separate actual bridge algorithm R62 §6 admitted an extra inverse-price exponent \(C_H\lambda\) when a cold original price grade had a huge conditional sample-density cost. There is a new measurable compensation. On a genuine retained grade \(T_{xj}\), for \(\pi=\pi_{xj}\), \(D=\|\pi/\mu\|_\infty\), put \(P_T=\alpha_u(T_{xj})\omega_v(T_{xj})\) at the OLD weights. For every true residual \(\vartheta\le A\pi\) on \(S\subset T_{xj}\), use the original R35 proper comparison with original weights divided by the actual local ranks. Since these ranks are no larger than those of \(T_{xj}\), \(D_{\rm KL}(\vartheta\Vert\mu)\le\log(AD)\), and the active term is at most \(\xi\), it gives
\[
 y_S(\vartheta)\ge(ep)^{-1}
   \exp[-(s\log D+\log P_T)/\xi] A^{-\lambda}.
\]
Thus on any actually retained collection of bins with \(s\log D+\log P_T\le B\xi\log p\) for a fixed B, the R37 finite-sample proof of the stipulated \(F_0\) relative-copy lower bound works for sample size \(p^{O_H(1+B)}\), with the original atom-repetition grade bounds of R62 §6. The proof of R62 Thm 62.3 then packs real \(F_0\) panels with uniform **polynomial** full-cap constants and makes the same ordered-grade posterior redraw. The ancestral bin factor \(p^{j+1}\) is now the sole price-grade invoice. Summing the true returned bins \(j\le \log_p(1/\max(u_{x'},u_z))\) restores **the exact unit original inverse-price exponent**; normalization by the mass of retained bins costs its reciprocal. If that mass is polynomial this gives genuine paid second-contact mass. No inference that one such rehit on a true edge completes two private spokes follows.

A tag refinement is permitted for an actual global stochastic donor code \(c_z(d)\) with \(\sum_d c_z(d)=1\) (e.g. original real tag kernel). Grade by both j,d, using true bin probabilities, retain polynomial mass satisfying the same measured inequality and an adequate actual max atom bound for the sample replay. The observed d is included in the posterior conditioning and in the exchangeability ordering of the true bin probabilities. The returned pair cap before summing d contains \(c_z(d)\); summation costs one, not the number of labels, and posterior stationarity preserves the already paid (d,x) history. The full tagged arm still requires the separate actual invoice \(c_z(d)u_z\le p^C\tau_d\max(u_{x'},u_z)\) or measured clipping. Failure of this exact-price route thus localizes an actual rank excess or a tagged invoice; it is not proved that either strictly contradicts the full score or simultaneously produces the two required contacts.

### Per-cell target correction (strictly stronger book range)

The common near-full T used above is actually unnecessary for the unique or compound L-count. For each physical cell at position (i,j), use its own true target \(T_{ij}=D\setminus(N[a_i]\cup N[b_j])\), or exclude the closed neighborhoods of all actual constituents of those two compound tags. This target is near-full and disjoint from the cell at cost only \(p^{-c}+(r+k)(1/p+M)\), independent of how many other book positions exist. Mark this edge only when its own target permits x. All gates have the SAME mixed reference \(\nu\) from the original owner. At a marked L, the center edge already certifies x misses the two real center tags (or all their constituents); the other two marked edges give the required private neighbors, and no tests to other book tags are needed. Hence the L-count and the actual planted averaging/overlap converse work for **any fixed-power list sizes**, with fixed-power widths, and any fixed compound arities; no upper bound \(K+L<p^\gamma\) on list sizes is required. The exact cross-laminar layer conclusion for arbitrary multi-hit word atoms can similarly use per-atom exclusion of each required positive tag when their number fits the actual sparse margin; the unrestricted improvement here is only for the unique/compound L-table with its two center tags.

## 7. Actual conditional near-complete board on scalar failure (stronger than mean redundancy)

On a hard sequence where the actual original scalar is superpolynomially small, take the normalized same-history common core and its true switched private experiment from the conditional-Gibbs proof. Let \(e_B(a,b,x)=P(Q\notin N(b)\mid a,x)\), \(e_A(a,b,x)=P(Q\notin N(a)\mid b,x)\). Its untrimmed product expectation \(E_P e_A e_B\) is superpolynomially small: for each specified fixed error power trim the two physical low-history rows at a sufficiently smaller fixed inverse power, and any remaining completed mass has all paid caps up to fixed powers, so scalar failure bounds that actual successful sublaw. The two trims account for the difference; no assertion of conditional independence after the tests is used.

For each fixed L, except negligible mass at least one of the two e's is \(\le p^{-L}\). One orientation, say B, has probability at least \((1-o(1))/2\). Disintegrating this actual event over AX gives a positive constant mass of real rows (a,x) with a genuine marker subset \(B'_{ax}\) of conditional \(P(B\mid a,x)\)-mass at least 1/4, every b in it missing at most \(p^{-L}\) of the SAME posterior \(\rho=P(Q\mid a,x)\). Discard low AX rows \(P_{AX}<p^{-1}\tau_A m_x\) at negligible mass. On the retained rows the B conditional prior restricted to \(B'_{ax}\) has a fixed original ordinary envelope because of the history bound; \(\rho\) has the true native envelope \(p^C m_q/\max(u_x,u_q)\). Every list of at most \(p^L/2\) real markers in \(B'_{ax}\) therefore retains at least half the actual posterior \(\rho\) as common neighbors by the union bound. All those q see the same a and x; b's miss x, with any original core marker-sign filter retained. This conclusion is almost-completeness in a true conditional posterior; it is stronger than high mean conditional visibility.

In the stabilized relative-omission setup, any indicated proper present type J of fixed order can be chosen among the actual B markers of this row by original ordinary relative copy. The native donor half also cannot be J-free: as in R62 §6, every J-free stock has \(\sum m_q/u_q\le C_J K^{-1-1/\delta_J} M^{1-s(1+1/\delta_J)}=p^{-\omega(1)}\) using dyadic old atoms and its verified relative EH exponent \(\delta_J\). Its native posterior mass therefore would be negligible. One can pack actual J copies with bounded unary multiples of the actual half-posterior by fractional copy packing (if the residual mass is bounded below, its physical support cannot be J-free). This supplies simultaneous actual typed complete incidence to a polynomial number of real guards, not independent pair certificates. It still supplies the WRONG foreign signs to the switch. No proof that the original rank budget forces a mixed contact on that exact conditional board, or forces sufficiently cheap actual shell errors there, has been found.

## 8. Arbitrary comparison templates and a true binary obstruction receipt

The two-sign packet argument of §4 also works on ANY declared index graph J. Let its imperfection factor \(\chi_f^{\rm imp}(J)\) be the least \(\Gamma\ge1\) such that the polytope of vectors \(x\ge0,\ \sum_{i\in C}x_i\le1\) for every clique C of J lies in \(\Gamma\,\operatorname{STAB}(J)\), the actual convex hull of stable incidence vectors. For every declared J-clique C impose \(\sum_{i\in C} r_i\ge(\sum_{i\in C}B_i^c-1)_+\). Minimize \(\sum A_i r_i\). Truncation \(r_i\) to \(B_i^c\) preserves the inequalities, by the subclique constraint omitting that i. The dual uses nonnegative clique multipliers with total incidence at i \(\le A_i\). On each such declared clique, actual independent old clique packets have a real cross-nonedge conflict matching of mass at least half the expected necessary clique-delete surplus, by weighted vertex cover LP rounding. Scale this actual matching to half the required deficit and sum using those dual multipliers. This gives a negative receipt \(F^-\) of mass at least half the LP optimum, with endpoint cap \(A_i B_i^c\mu_i\) and pair prefactor \(B_i^cB_j^c\sum_{C\ni i,j}\lambda_C\). Since \(B^c-r\) belongs to the clique-constraint polytope of J, draw an actual quotient stable set with its incidence marginal \((B_i^c-r_i)/\Gamma\). Then use true original stable packets as in §4 and actual cross conflict matching. Its positive native receipt \(F^+\) has mass at least \(\tfrac12(\sum A_i(B_i^c-r_i)/\Gamma-1)\) with the same physical pair/inclusion formula. Thus
\[
  2|F^-|+2\Gamma |F^+|\ge\sum_i A_i B_i^c-\Gamma .
\]
This covers templates of arbitrary complexity, not just perfect or bipartite comparisons.

Elementary estimate for J on b indices: for positive integer k, \(\Gamma\le4^k+b/k\). Indeed for any nonnegative dual test h normalized by \(\max_{I\text{ stable}}\sum_{i\in I}h_i\le1\) and any clique-constraint vector x, at most \(R(k+1,k+1)\le4^k\) indices have both \(h_i>1/k\) and \(x_i>1/k\), by the two rank tests on that set. On the other indices the product is at most 1/k. The test value is at most \(4^k+b/k\), and separation in the downward closed stable polytope proves the inclusion. Taking \(k\) on the order of \(\log b\) gives \(\Gamma=O(b/\log b)\). For comparable physical blocks of constant-mass S and \(b\asymp e^{1/(2t)}\), the old true packet floor makes \(\sum A_iB_i^c/\Gamma\gg1/t\). Thus **no arbitrary template** on those actual blocks can evade a substantial native discrepancy invoice. This does not select which true signed discrepancy is on the required role history.

A simple binary exact test: for disjoint actual anticomplete supports U,V of masses w,v, \(\alpha(U)+\alpha(V)\le1\). Apply proper full comparisons at the original conditional μ priors of the true three-part partition U,V,remainder, with entropy chain and active cancellation. The true two-rank gains on U,V sum to at least \((w+v) h_2(w/(w+v))\) by this stable inequality and log-sum. Hence
\[
 (w+v)h_2(w/(w+v))\le tH(w,v,1-w-v)-\eta .
\]
Use clique instead for complete cuts. This rules out a global constant-width anticomplete two-arm failure split, independent of internal complexity. Actual same-history masks need not expose such a physically broad fixed split.

Finally, on a fixed R62 pretest skeleton with its independently attached private kernels, if \(s_A,s_B\) are the two solo success masses and \(P_A,P_B\) the normalized full-history (a,b,q,x) laws after their respective filters, let \(\mathfrak h\) be the conditional entropy of an equal-prior artificial side bit given this entire history. Then
\[
 s_A s_B(e^{\mathfrak h}-1)^2
 \le P(\text{both})\le\max(s_A,s_B)\mathfrak h/\log2 .
\]
Indeed the Bhattacharyya overlap \(B=\sum\sqrt{P_AP_B}\) gives \(\int p_Ap_B\,dP^0\ge s_A s_B B^2\) by Cauchy (normalize \(P^0\) first). Binary entropy at a posterior bit t is at most \(2\log(\sqrt t+\sqrt{1-t})\); concavity of log gives \(\mathfrak h\le\log(1+B)\). The upper bound follows from \(p_Ap_B\le\min(p_A,p_B)\) and binary entropy at least \(2\log2\min(t,1-t)\). This is an exact diagnostic of the missing joint mass on that full record, not a proof of a positive entropy floor from the original optimizer. Even identical prefix (a,b,q) marginals leave the actual apex bit unpaid.
