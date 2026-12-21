# Round 47 — original-rank payments on prescribed physical banks

**PARTIAL.** The marker banks, conditional marker laws, donor domain, old prices and measure remain fixed. There are two new independent conclusions: (i) a positive intrinsic score debit on the unchanged actual prior and its exact direct-receipt conversion on a cleared pinned cut; (ii) in the unsigned planted problem, either there is polynomial actual three-wing contact, or almost all of the planted stock is covered by genuine discrepancies at a specified NEGATIVE extension, after three positive signs have already been realized. No general theorem ruling out those discrepancies by original optimality is established.

Use \(\mu,u,v,p,s,\xi,\lambda=s/\xi\), \(t=s+\xi\), \(M=\max\mu_x\), and \(\eta>0\) as in [Astra R35 (1)–(5)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/56fa40b5868f6d734115c2f08eca4e3cd4695d16/proofs/astra-round35-strict-overlap-full-optimization.md). Fix one sparse sign and retain literal vertex sets and old active density \(f=\pi/\mu\). No quotient is assumed in the main conclusions. “Polynomial” means at least a fixed inverse power of p.

## 1. Intrinsic debit at the original test prior

For a proper actual support F and actual probability \(\rho\) on it, define
\[
  \mathcal D_F(\rho)=-\max_{a',b'\ {\rm feasible}}E_\rho\log(a'b'),\qquad
  \mathcal I_F(\rho)=\mathcal D_F(\rho)-sH(\rho).
\]
Here feasible means stable/clique budgets one in the literal graph G[F]. This is a variational comparison with the old optimum, not a transfer of an optimized price to a different graph.

**Claim.** For \(z\ge2,\ \epsilon=e^{-z},\ \Delta=\exp[-C_H z^2/\log z]\) with \(C_H\) sufficiently large, and \(0<q_0<1\), assume
\[
  \max_i\rho_i/q_0 < \min\{\epsilon\Delta,\ \Delta^{|H|}/(4\binom{|H|}{2})\}
\]
(the assertion is vacuous for a forbidden H with fewer than two vertices). Then
\[
 \mathcal I_F(\rho)\ \ge\
    \xi(1-q_0)(z-C)-s\,[\log(1/\Delta)+1] . \tag{47.1}
\]
Absolute C can be increased if \(\lambda\le1\). This estimate uses ordinary induced-H-freeness and the full proper-support comparisons, not a stabilized finite-age predecessor.

**Proof.** On an actual remaining nonnegative submeasure of \(\rho\) with mass \(>q_0\), normalize it as a probability \(\nu\). Exactly the finite-density transfer in [R46 §1](dot1-round46-hereditary-energy-and-pinned-income.md), by [BNSS, Theorem 1.8](https://arxiv.org/html/2301.10147), produces a submeasure of relative mass \(d\ge\Delta\) and unordered signed off-diagonal energy at most \(\epsilon d^2/2\), for one of the two signs. Scale this submeasure down to mass exactly \(\Delta\), subtract it pointwise and continue. Upon normalization each extracted piece has signed energy at most \(3\epsilon/2\), because the normalized diagonal contributes \(\le\max\nu_i/\Delta\). All priors concern actual labels; their supports can overlap because the pointwise submeasures, not the supports, are being subtracted. One remainder of mass \(q\le q_0\) is retained. The piece weights have the entropy of a geometric law of success \(\Delta\) stopped at a deterministic terminal time, thus entropy at most \(\log(1/\Delta)+1\). Choose ONE optimizing pair of trial prices for \((F,\rho)\), and restrict them unchanged to each literal support. By original stationarity and [R44 (44.1)](dot1-round44-global-original-rank-closure.md), their intrinsic debit at each extracted prior is at least \(\xi(z-C)\): the \(p\), active and relative-divergence terms cancel after substituting (1). On the leftover prior the proper inequality gives nonnegative intrinsic debit since \(y\le1\). The log-price test averages linearly, and \(H(\rho)-\sum_j q_jH(\rho_j)=I(X;j)\le H(j)\) for this actual decomposition. This yields (47.1). Equivalently, on the **unchanged** prior,
\[
 G_F(\rho)\le sD(\rho\|\mu)+\xi(L+1-E_\rho f)-\eta-\mathcal I_F(\rho),\qquad L=\log p,
\]
with equality with its intrinsic optimum. No maximum-degree or active-density transfer into a narrower wing is used.

Taking \(q_0=p^{-1}\) and \(z=a_H\log(1/\lambda)/\lambda\) with sufficiently small \(a_H>0\), the R46 atom calculation gives (47.1) uniformly over all actual \(\rho\le p^B\mu\) with fixed B. The debit is \(\Omega_H(\xi\log(1/\lambda)/\lambda)\). This can be used without changing \(\rho\) in the diluted same-cut comparisons R44.13 and R51.7. Do not add it to another lower bound for the same debit. In particular [Dot-2 R38 ILR](https://github.com/redlydi/Erdos-Hajnal-Research/blob/60f1b4f067d89c61d5db97b471f8be6434dab3e4/notes/dot2-round38-intrinsic-rank-and-guard-quotient.md) uses stronger stabilized hypotheses and can be better. Its upper-level proof also works at an actual test \(\rho\): use \(\rho_i\) rather than \(\mu_i\) in its intrinsic levels and recurrence, not in the old optimization. When the exact R37 LR recurrence hypotheses hold on those literal levels, the width cutoff is \(W_*=\max_i\rho_i\,\exp(C_H/(s\lambda))\), giving \(\mathcal I_F(\rho)\ge(c_H/\lambda)(1-\min(1,W_*))-s\). This second bound is conditional on that LR recurrence, not a consequence of the density theorem used in (47.1).

### Atom-graded debit, without any diffuse-prior hypothesis

For every actual \(\rho\) on a proper F, set \(b=\max\rho_i\). With a possibly larger \(C_H\) in \(\Delta\), the estimate holds without any a priori atom window:
\[
 \mathcal I_F(\rho)\ \ge\
  \xi[z-\log 4-\mathcal B(b/(2\epsilon\Delta))]
      -s[\log(2/\Delta)+1],
 \qquad
 \mathcal B(t)=(1+t)\log(1+t)-t\log t.                         \tag{47.1a}
\]
To remove the collision premise in the finite approximation, take a fixed prime induced supergraph K of H: add a universal vertex to make a connected core of at least two vertices and attach a distinct private leaf to each core vertex. This corona is prime. Two core vertices in a module force their two leaves into it, and connectivity then forces the whole core and all leaves. Two leaves force their parents; and a single core with its own leaf is distinguished by a neighboring core vertex (with a different leaf it forces its own leaf as well). Any actual induced K in an independent clone graph would have to use distinct physical labels: a repeated physical label in a proper fiber would be a nontrivial module, and a single whole fiber is independent. Since the original graph excludes H it excludes K, so the clone graph is K-free exactly. Apply the same BNSS approximation with K.

At each fractional extraction, if its mass is d, discard the labels whose signed raw open row under \(\zeta\) exceeds \(2\epsilon d\). Their total \(\zeta\)-mass is at most \(d/2\), from twice the off-diagonal energy. The retained probability has actual open rows in that sign at most \(4\epsilon\). Scale the retained submeasure to the fixed relative mass \(\Delta/2\) and continue indefinitely. If the remaining mass before a step is \(r_j\), its selected weight is \(w_j=(\Delta/2)r_j\), the normalized largest atom in that part is \(\le b/w_j\), and hence \(y_j\le4\epsilon(1+b/(2\epsilon\Delta r_j))\) for the actual part. Fix the one trial price pair as above and use the exact proper score on each actual prior, whose intrinsic debit is at least \(\xi\log(1/y_j)\). The geometric entropy toll is \(s[\log(2/\Delta)+1]\). The average atom fee satisfies
\[
  \sum_j w_j\log(1+c/r_j)\ \le\ \int_0^1\log(1+c/r)\,dr=\mathcal B(c),
\]
since the integrand decreases with r on each interval \([r_j-w_j,r_j]\). Countable averaging is valid by truncation, since the finite physical price vectors have bounded logs and the geometric tail tends to zero. This proves (47.1a). Its advantage is a measured atom penalty, not a stronger leading power when the upper bound on the guaranteed extracted width is the only input.

## 2. Pinned no-contact forces a negative-sign discrepancy in the old banks

Fix disjoint actual original marker banks A,B with old laws \(\tau_A,\tau_B\), with density \(\le p^{D_*}\mu\) for fixed \(D_*\), outside D. Let the original \(D'\subseteq D\) have width \(\ge p^{-\beta}\) and each \(z\in D'\) have \(\tau_A(N(z)),\tau_B(N(z))\ge p^{-h}\). Plant z with \(\mu_{D'}\), then the two guards independently in their actual positive fibers as in R35 (4). Write \(j=E_R J(a,b)\) for the nonnegative marker-sign-free R35 mass: this result does not force any independently prescribed sign between the two markers.

**Claim.** Fix B0 and K. For a sufficiently large fixed \(C_*(B_0,K,D_*,h,H)\), if \(j<p^{-C_*}\), then all but \(p^{-B_0}\) original mass of the actual D' can be partitioned into disjoint actual \(Y_i\) of polynomial width. On each \(Y_i\) there is one genuine external prefix bank \(S_i\subseteq A\) or B of polynomial width and an internal reference prefix \(T_i\subseteq D'\) of polynomial width. They realize the same fixed three positive incidences (one is the genuine plant), and optionally the same first negative test. Every y in that \(Y_i\) has at most \((\mu(S_i)\mu(Y_i))^K\) old-conditional nonneighbor fraction in \(S_i\) (conditional under its given marker law), whereas the reference full extension gives a polynomial nonneighbor fraction there in \(T_i\). All tested roots, prefix stocks and the two different replies are actual labels. The constants do not depend on the number of cells.

**Proof with explicit constant choices.** In any actual residual U of width \(\ge p^{-B_0}\) use \(\nu=\mu_U\), and draw an auxiliary genuine pair \(g\sim\tau_A\tau_B\) as a selection device, not as the ultimate guards. Set \(W_g=U\cap N(g_A)\cap N(g_B)\), so \(E_g\nu(W_g)\ge d=p^{-2h}\). Call a quartet bad if the product of its common positive fractions into the two marker banks is \(<p^{-L_+}\). The expectation over g of \(\nu^{\otimes4}(W_g^4\cap{\rm bad})\) is at most \(p^{-L_+}\). The event \(\nu(W_g)\ge d/2\) has probability at least \(d/2\); averaging selects one genuine W with this width and bad density at most \(32p^{10h-L_+}\) under \(\kappa^{\otimes4}\), \(\kappa=\mu_W\).

On \((z,q,\ell,r,x)\sim\kappa^5\) require all actual labels distinct and \(q,\ell,r,x\) a clique (remaining z signs free). The two reference full extensions under \(\kappa\) are the literal signatures
\[
  (z,q,\ell;\ r,x),\qquad (z,q,r;\ \ell,x)
\]
where the semicolon separates three positives from two negatives. Use the same signatures for the actual external laws \(\tau_A,\tau_B\). For the reference, the cone-bull from R46 has six-label density at least \(p^{-C_1}\) on \(\kappa\) for fixed \(C_1\) (the both-sign encoder is applied to this genuine polynomially dominated prior). Imposing a distinct z adjacent to both internal reference guards costs at most a square: conditional on the two reference guards the six-copy remainder mass is at most their true common-neighbor fraction, then apply Jensen. Coincidences involving z subtract at most \(6\max\kappa=o(p^{-C})\) for any fixed C. Removing bad quartets loses at most \(32p^{10h-L_+}\). Set \(C_0=2C_1+4,\ L_+=10h+C_0+10\). The restricted reference mass is at least \(m=p^{-(C_0-1)}\) eventually. Trim histories having either reference full extension \(<m/8\); this loses at most \(m/4\). All retained positive external prefix masses are at least \(p^{-L_+}\), since each uses only three of the four true quartet positives.

Run the remaining two negative tests for each side in the displayed order. Before the j-th negative test compare its external conditional success fraction to the matching reference conditional success fraction. Set \(\epsilon_0=p^{-C_0}\); throughout the retained histories the latter fraction is \(\ge m/8\ge\epsilon_0\). Define
\[
 Y_0=B_0+2h+C_0+4,\quad S_1=D_*+L_+,\quad
 e_1=K(S_1+Y_0+1),\quad S_2=S_1+e_1+C_0,\quad e_2=K(S_2+Y_0+1),
 \quad P=L_++e_1+e_2 .
\]
A failed negative test j means external conditional fraction \(<p^{-e_j}\) times reference. Without failure the product of both actual external full extensions is at least \(p^{-2P}\) times the product of reference full extensions. In the actual old planting formula the fiber denominator is \(\le1\); the conversion of the five κ coordinates back to their original measures is \(\mu(W)^5/\mu(D')\). A full prescribed external event therefore yields \(j\ge [\mu(W)^5/\mu(D')] \times\) its ordinary κ-product mass. This follows directly by integrating x and the three raw actual donors in J, whose old inverse caps dominate the raw masses. Choose \(C_*=5(B_0+2h+2)+2P+C_0+4\). Then at least \(m/2\) of the surviving weighted reference histories must fail. Select the failing side and first failing step by pigeonhole; their actual κ-product history mass is at least \(m/8\). Freeze the four nonpivot labels by Fubini, giving \(\kappa(Y)\ge m/8\). The external prefix S (which may already include the first successful negative) has width at least \(p^{-S_j}\) by old density domination and its verified earlier factors; \(Y\) has width at least \(p^{-Y_0}\). Each pivot in Y misses at most \(p^{-e_j}\) of S under the old conditional guard law, hence also the corresponding stated power when that law is \(\mu_A\) or \(\mu_B\). For arbitrary \(\tau_i\) the row fraction is measured under \(\tau_i|S\); no transfer to \(\mu_S\) without lower domination. The true reference conditional prior is \(\kappa|T\), with each pivot having negative fraction at least \(\epsilon_0\). If distinct \(Y,T\) are needed, split W independently into two colors, use the standard bounded-differences estimate with tiny \(\max\kappa\) for each row whose actual reference nonneighbor mass is \(\ge\epsilon_0^2\), then integrate over Y and discard one negligible exception. Both reference widths and per-row fractions lose at most a constant factor. The constants above have spare powers for this loss.

Repeat on the remaining actual U, removing \(Y\) each time. Each step removes at least a fixed inverse power fraction \(\Omega(p^{-2h-C_0})\) of actual U; thus there are at most \(O(p^{2h+C_0}B_0\log p)\) pieces before the stated residue. The original \(A,B,D,D',R\) never change. The auxiliary pair g only fixes a reference substock; it is not substituted for the actual guards.

The certificate can also be expressed by one globally scaled literal contrast law: sample the unique cell of \(y\sim\mu_{D'}\), use the two original conditional prefix laws inside that cell, and insist on the actual edge to S and nonedge to T. Before scaling its mass is polynomial and its ordinary triple envelope is polynomial times the two original guard products (or their disjoint union) and two original donor factors. No factor equal to the number of cells occurs, because y determines its cell. After one polynomial scaling these specific projections also respect ordinary product-native caps on their actual signs (prices are \(\le1\)). That is not a native return for the missing sign against S and does not pay any additional projection from another cyclic context.

## 3. From ordinary failure to an exact negative-price cut, or true repairs

On one literal separator \(S,Y\) from §2 let \(\rho_S=\tau_i|S\), \(\rho_Y=\mu_Y\) (the same \(\kappa|Y\) in the construction), and let \(d=(\rho_S\otimes\rho_Y)(\text{nonedges})\). Suppose both priors are bounded pointwise by \(\mu/w_0\) for the actual inverse domination constant \(w_0>0\). Denote \(K_0=e^{-\xi}p^{-\xi}\). For every integer \(k\ge2\) with \(ks<1\), either the true nonedge bipartite graph on these two banks contains a \(K_{k,k}\), or its total original negative native pair cap at multiplier 1 is at most
\[
  I_-=\frac{1}{K_0}
       \left(\frac{\binom{k}{2}+k-1}{w_0}\right)^s
       \frac{d^{1-ks}}{1-ks}.                                      \tag{47.2}
\]
To prove this, restrict both endpoints to old atoms \(\le a\). If its ordinary right-left nonedge mass is \(D_a\), Jensen in the right coordinate expresses \(D_a^k\) as at most the actual probability of k independently sampled left nonedge incidences into the same right endpoint. Repeated left endpoints cost at most \(\binom{k}{2}a/w_0\); distinct left endpoints have at most \(k-1\) common right nonneighbors in the full graph, of total old conditional mass at most \((k-1)a/w_0\). Thus \(D_a\le\min(d,[(\binom{k}{2}+k-1)a/w_0]^{1/k})\). The actual tail integral of \(\max(\mu_x,\mu_y)^{-s}\) against the nonedges is bounded by integrating \(s a^{-s-1}D_a\), split at \(a=w_0d^k/(\binom{k}{2}+k-1)\) (d=0 is immediate). Use \(v_x,v_y\ge K_0\mu_x^s,K_0\mu_y^s\), respectively. This proves (47.2) with the actual old symmetric price \(\max(v_x,v_y)\).

For \(k=\lfloor 1/(2s)\rfloor\) and polynomially dominated actual priors, (47.2) is at most \(p^{-e_j/2+o(1)}\). Consequently in the no-\(K_{k,k}\) branch, [Dot-3 (51.10)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/948f48daaad9988293b57ec3ca74f38ea43248dd/proofs/dot3-round51-same-cut-receipt.md) at the **same cut** gives
\[
   \frac{G^c_S(\rho_S)+G^c_Y(\rho_Y)}2
       \ \ge\ \log 2-h(I_-)-I_-\log2
                  -2^{7/4}I_-^{1/4}/\sqrt e
\]
for \(I_-\le1/2\): the mixed clique gain is nonnegative. Thus the original proper budget on these exact priors must be large, or there is a literal negative biclique satisfying the fixed earlier signs. In the biclique branch no internal signs or new extrapolation of its ordinary mass are automatic. This is a true inverse-cost dichotomy; it is stronger than attempting to identify near-completeness with cheap negative deletion.

## 4. A same-cut surplus survives a genuinely shared destructive cut

This statement is conditional on funded prefixes and a measured original saving, not on independent pairwise successes. Under an actual normalized law \(q_h\) of histories, fix disjoint actual banks \(F_h,B_h\) in each history with old masses \(m_h,w_h>0\). Use the same old consumed-sign price \(w_{\mathrm{old}}=u\) or v. At history h there are two already true prefix laws reaching each bank. On these banks their terminal loads are at least \(q_h\ell_F\mu|F_h\), \(q_h\ell_B\mu|B_h\), respectively. Every existing prefix projection obeys the actual same resources as the full packing. Require that a surviving physical prefix of each kind with a correct physical cut arc constitutes a legal full record (all further induced signs and collisions already resolved), with no new resource except that arc; any shared repeated resource already paid by a prefix is counted once. For a cycle this includes the same endpoint history with any first diagonal already checked, not two copies drawn at two different endpoints.

On the ORIGINAL cut, use a measured entropy saving \(\Delta_h\) as in R51.14 at side weight \(\theta_h=m_h/(m_h+b_h)\), \(0<b_h\le w_h\). Suppose \((m_h+b_h)\Delta_h\ge N_0>0\) on histories of total q-mass at least \(\eta_0>0\). All original score computations are done before any final deletion; in particular this saving can be supplied by a valid R44.13 original-score surplus when its exact hypotheses hold. Let the full records consume at most \(k\) actual shared resources per record (for example, six signed raw arcs and one actual root resource). Each arc has the global old symmetric cap \(\mu_x\mu_y/\max(w_{\rm old}(x),w_{\rm old}(y))\). Other resources use their verified true caps. Then the actual maximum full packing \(\beta\) satisfies
\[
  \beta \ \ge\ {\eta_0\over k}
       \min\!\left\{{A_0\over2(\ell_F^{-1}+\ell_B^{-1})},\,
                    {A_0^2\over32}\right\},
       \quad A_0={N_0\over 2\log(4e/N_0)}.                        \tag{47.3}
\]
For a single funded two-spoke prefix and one fresh free donor, omit \(\ell_F^{-1}\). The statement does not require the entropy of individual conditional endpoint labels to be small.

**Proof.** The LP dual length of a real full record is at least one; delete every shared resource of length at least \(1/k\) to destroy all such records, with cost \(\tau\le k\beta\). Each funded prefix loses at most \(\tau\) old mass, since its existing projections are under the very same shared caps. Let \(L_{F,h},L_{B,h}\) be the actual original widths on which all prefixes are lost. By the flat loads, \(\sum_h q_h L_{F,h}\le\tau/\ell_F\) and similarly for B. Every correct arc between the two remaining banks must have been paid by the one destructive cut. Let \(E_h\) be the SUM of their erased raw symmetric prices. For each fixed h each such arc is used at most once in the genuine cut, so \(\sum_h q_h E_h\le\tau\); no factor for the number of histories.

Apply the R51.14 flag argument on the two original local optimum packets, not on refitted truncated banks. Initially flag the lost physical endpoints. Their expected flag charge is at most \(\theta_h L_{F,h}/m_h+(1-\theta_h)L_{B,h}/w_h\). For the remaining arcs let \(d_F,d_B\) split \(E_h/(m_hw_h)\) according to which endpoint has the higher old price. For \(d_F\), clip the F-packet labels whose local charges are below \(c\,w_{\rm old}\) at expected flag cost \(\le\theta_h c\,\gamma_F\), where \(\gamma_F\le\alpha_{w_{\rm old}}(F_h)\le1\) is its actual mean old consumed-sign weight (use clique number for the negative sign). Pay the rest at the opposite endpoint, at expected flag charge \(\le(1-\theta_h)d_F/c\) by the true matched packet marginals. Optimize c. Use the symmetric argument for \(d_B\); the charge is at most \(2\sqrt{2\theta_h(1-\theta_h)(d_F+d_B)}\) by Cauchy. The same proof keeps the sharper measured \(\sqrt{\gamma_F d_F}+\sqrt{\gamma_B d_B}\) in place of \(\sqrt{2(d_F+d_B)}\). If r is the minimum actual flag mass, its entropy bounds \(\Delta_h\le H_3(r)\le r\log(2e/r)\). Multiplying by \(m_h+b_h\le1\) gives on the good histories
\[
 A_0 \le L_{F,h}+(b_h/w_h)L_{B,h}+2\sqrt{2(b_h/w_h)E_h}.
\]
Indeed \(A\log(2e/A)<N_0\) for \(A<A_0\), using \(\log u\le u\) at \(u=\log(4e/N_0)\). Average over the good histories, or a subpopulation of mass exactly \(\eta_0\), and use Cauchy:
\(\eta_0 A_0\le \tau(\ell_F^{-1}+\ell_B^{-1})+2\sqrt{2\eta_0\tau}\).
At least one summand is \(\ge \eta_0 A_0/2\), which yields (47.3). This uses the original saving on each true original cut, and never requires a favorable local score to survive the destructive deletion.

## 5. Exact same-owner toll for a globally near-frozen bank

This tests the strongest surviving form of trace synchronization without declaring that the per-receiver decoders have already synchronized. Let M be an actual proper bank, \(w=\mu(M)\le1/p\), \(|M|>1\), and \(g\in M\) a genuine representative. Let \(O\subseteq V\setminus M\) be one actual exception, \(e=\mu(O)<1\). At each remaining outsider x define the two original symmetric discrepancy bills
\[
 d_+(x)=1_{x\not\sim g}\sum_{y\in M\cap N(x)}\frac{\mu_M(y)}{\max(u_x,u_y)},
 \qquad
 d_-(x)=1_{x\sim g}\sum_{y\in M\setminus N(x)}\frac{\mu_M(y)}{\max(v_x,v_y)} .
\]
They measure the actual old sign errors as seen by the *one actual* representative. Assume \(R d_\pm(x)\le1/2\) for \(R\ge1\). Let \(D_0=\max_{x\notin O\cup M,\ x\sim g}p\mu(M\setminus N(x))\), or zero if there is no such row. Then
\[
 \eta+w[\mathcal I_M(\mu_M)-2/(e_{\rm Euler}R)]
      +eG_O(\mu_O)+\xi e\log(1/(p e\,y_O))
 \ \le\
   t h(e)+2R\!\!\sum_{x\notin O\cup M}\!\mu_x(d_+(x)+d_-(x))
        +\xi(1-e)\log(1+D_0).                                \tag{47.4}
\]
Terms on O vanish when \(e=0\). The O credit is nonnegative in the original sparse sign. In particular a genuine exact module with \(w\le1/p\), \(O=\varnothing\), is impossible whenever \(\mathcal I_M(\mu_M)>0\); an approximate module must pay the explicitly displayed native and raw radius costs.

**Actual certificate.** At the one specified prior \(\mu_M\), draw genuinely matched stable and clique laws under the optimal local feasible charges \(u^*,v^*\), used only to evaluate the proper-support tests. Clip labels independently using factors \(\min(1,Ru^*/u)\) or \(\min(1,Rv^*/v)\). Their actual old expected incomes a,b have
\(\log a\ge E_{\mu_M}\log(u/u^*)-1/(e_{\rm Euler}R)\) and similarly for b: the old untruncated expected income is \(\le1\), and \(\log(X/R)_+\le X/(e_{\rm Euler}R)\), \(X=u/u^*\). For the literal quotient \(Q=G[(V\setminus(O\cup M))\cup\{g\}]\), assign a,b as trial prices at g, keep outsider old prices damped by one minus the expected cheaper-endpoint charge against the corresponding clipped packet, as a fraction of that outsider's price. Any real quotient witness containing g can be joined to the original clipped packet: each outsider x can be removed or its actual conflicting packet labels removed, whichever is cheaper. Expected cost fraction is at most \(R d_\pm(x)\) by the true capped old inclusions, and summing covers costs no more than their sum. Thus the quotient prices really are feasible for each sign. Real witnesses omitting g already respect their respective old budgets.

Push the original retained mass w to g. Original positive open sums of outsiders can increase only by \(D_0/p\), the row of g does not increase, and the atom w is at most \(1/p\). Hence \(y_Q\le(1+D_0)/(p(1-e))\) under the true retained normalization. Each old log damping loses at most \(2R d_\pm(x)\). Write the exact entropy decomposition of the original prior into O and its complement, then split off \(\mu_M\) inside the complement. The old entropy/price change from the compression is at least \(w[\mathcal I_M(\mu_M)-2/(e_{\rm Euler}R)]\), since the lost conditional entropy on M is \(w H(\mu_M)\). Sum the original proper score comparisons on the actual smaller Q and O, with weights \(1-e,e\); test the true optimum on O if nonempty. The two normalization logs add \(-\xi h(e)\), after reserving the indicated old O radius credit. This gives (47.4), with no fictitious quotient labels or optimized price transfer across unrelated scopes.

This certificate pays an old rank contradiction if one bank's physically measured **global native** disagreement and actual radius increment are sufficiently small. A receiver-local decoder controlling only ordinary error to one guard side gives neither of these two inputs. The raw-vs-native fixture in the independent audit gives a quantitative reason not to drop the inverse price.

## 6. What still must be forced

The intrinsic gain (47.1) is usable in the exact R51.5/R51.7 old-price ledger, but these tests require a positive **net** saving after the true residual radius, history and cut charges. On a given test with donor F and receiver B, R47 improves the conversion of an already measured saving (see the independent audit). This conversion does not establish that the saving is positive. Section 2 identifies one actual failed negative sign rather than an arbitrary wrong pair. Outside (47.2)'s no-large-negative-biclique branch, its near-completeness is an ordinary statement, not a small old negative inverse-cap bill. A perfect matching of missing edges between two cliques can have superpolynomially small ordinary density and unit negative native flow (audit). Likewise even full fixed-prior log-optimality, tiny atoms and fixed H-freeness with a sparse row cap cannot force broad **empty** cuts from small native cuts without the full proper comparisons (audit).

Thus the remaining bridge is one full original-score comparison on the **given** negative denial cover (or another genuinely equivalent stopped cut), which pays inverse-price and overlap costs on the same labels and forces either a direct receipt there or a strict score contradiction. Cyclic consistency and overall EH remain open.
