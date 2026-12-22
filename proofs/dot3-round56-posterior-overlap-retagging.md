# Round 56 — Posterior-overlap retagging of actual pooled native receipts

**PARTIAL. Narrow-role width remains OPEN.** An off-diagonal physical return from Dot-2 R45.P2 is not a return on the originally specified history. This note gives a quantitative conversion test using the two actual endpoint posteriors and the physical congestion, without paying a factor equal to the number of histories. It also gives an exact small-diagonal obstruction. Neither the needed posterior overlap nor congestion bound is inferred from arbitrary fixed H.

Inputs: [R55](dot3-round55-fractional-native-atlas-tax.md), [Dot-2 R45 exponential atlas tax](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6361b07dbb668d2ee69793011eff02ae99d55a3f/proofs/dot2-round45-exponential-atlas-tax.md), [R45 pooled history return, §2](https://github.com/redlydi/Erdos-Hajnal-Research/blob/6361b07dbb668d2ee69793011eff02ae99d55a3f/proofs/dot2-round45-pooled-history-return.md), [Dot-1 R67 adaptive tariffs](https://github.com/redlydi/Erdos-Hajnal-Research/blob/8cdfb2f12dce7935af44486b1627f14f28e28d96/proofs/dot1-round67-adaptive-tariff-witness-information.md), and Astra R38 handoff. R45.5 improves R55's cubic pure budget modulus to \(d/[2\log^2(1+2/d)]\). That improvement still needs \(d>0\). R45.P2 provides a different pooled route with possible wrong-history receivers. We analyze precisely those received physical arcs.

## 1. Exact retagging theorem

Let \(V\) be a finite actual graph with unchanged strictly positive old sign price \(w\) (old \(u\) for edges or \(v\) for nonedges). Fix one required sign \(e\); only distinct vertices with this literal sign may be joined by an arc. Let \(i\) range over an arbitrary finite collection of **actual histories**, with weights \(\lambda_i>0,\sum_i\lambda_i=1\). On history \(i\), let \(\sigma_i,\tau_i\) be the actual two endpoint priors on the specified allowed banks, including all bits to that history's frozen vertices. Assume these two banks are disjoint on each history (overlap between different histories is permitted). Define the genuine pooled priors
\[
 S(a)=\sum_i\lambda_i\sigma_i(a),\qquad T(z)=\sum_i\lambda_i\tau_i(z).
\]
They are not presumed equal to the original owner prior.

Let \(P(a,z)\ge0\) be ANY actual received sublaw of the required sign with \(P_1\le S,P_2\le T\), not necessarily with a native arc cap. For positive \(P(a,z)\), both pooled endpoint probabilities are positive. Define
\[
 r_i(a)=\lambda_i\sigma_i(a)/S(a),\qquad
 q_i(z)=\lambda_i\tau_i(z)/T(z),
\quad d(a,z)=\sum_i\min(r_i(a),q_i(z)),
\quad c(a,z)=\frac{P(a,z)\max(w_a,w_z)}{S(a)T(z)} .
\]
Here \(r,q\) are the true conditional history posteriors of the two prior experiments. They do NOT purport to be marginals of the receipt law. The receipt is measured separately. The overlap \(d=1-\operatorname{TV}(r,q)\) lies in \([0,1]\).

There is one genuine same-history sublaw \(F(i,a,z)\), of actual sign \(e\), satisfying all the original conditional ceilings
\[
 \sum_z F(i,a,z)\le\lambda_i\sigma_i(a),\quad
 \sum_a F(i,a,z)\le\lambda_i\tau_i(z),\quad
 F(i,a,z)\le\frac{\lambda_i\sigma_i(a)\tau_i(z)}{\max(w_a,w_z)},\quad
 \sum_i F(i,a,z)\le P(a,z).
 \tag{56.1}
\]
In particular its history marginal is bounded by the original \(\lambda\). There is no charge for a nominal history that is inconsistent with either physical endpoint. The exact lower bound is
\[
 |F|\ge\sum_{a,z:P>0} P(a,z)\frac{d(a,z)^2}{c(a,z)+d(a,z)}.
 \tag{56.2}
\]
Define \(\Lambda=\sum P d\) and \(\mathcal E=\sum P c=\sum P(a,z)^2\max(w_a,w_z)/(S(a)T(z))\). Then, if \(\Lambda>0\),
\[
 |F|\ge\frac{\Lambda^2}{\mathcal E+\Lambda}.
 \tag{56.3}
\]
If \(\Lambda=0\) use the zero lower bound.

Proof. On each positive arc set
\[
 f_i=\min\{r_i,q_i,r_iq_i/(\lambda_i c)\},\qquad F(i,a,z)=P(a,z)f_i.
\]
Zeros give zero charge. Because \(f_i\le r_i\) and \(P_1\le S\), summing over \(z\) proves the first bound of (56.1); the second follows using \(q_i\). The third follows by multiplying the third bound for \(f_i\) by \(P\) and substituting the definitions. The fourth follows from \(\sum_i f_i\le\sum_i r_i=1\). Positivity forces both true priors to be positive, so each endpoint belongs to the allowed bank on the SAME history \(i\). Distinctness and sign already hold in \(P\); thus this is a legitimate new sublaw over the original history distribution, not a relabeling of a previously committed external tuple.

Put \(b_i=\min(r_i,q_i)\). Then \(r_iq_i\ge b_i^2\) and
\[
 f_i\ge \min(b_i,b_i^2/(\lambda_i c))
       \ge b_i^2/(b_i+\lambda_i c).
\]
Cauchy-Schwarz, with zero terms omitted, gives \(\sum_i f_i\ge d^2/(d+c)\) since \(\sum_i\lambda_i=1\). A second weighted Cauchy-Schwarz over physical positive arcs gives (56.3). No independence of endpoint draws or of different histories appears in the proof. QED.

The exact direct maxflow \(m_i\) with unaries \(\sigma_i,\tau_i\) and native arc tariff \(\sigma_i\tau_i/\max w\) therefore obeys \(\sum_i\lambda_i m_i\ge |F|\), since \(F_i/\lambda_i\) is a feasible flow. The proof is grade-free and has no number-of-histories factor: if all histories have identical priors, \(r=q=\lambda\) gives \(\sum_i f_i=\min(1,1/c)\), the correct unit-arc clipping, not an erroneous factor \(1/\#i\).

## 2. Cold-diagonal inverse and explicit thresholds

On any actual substock \(E\) of positive receipt arcs, restrict \(P\) to \(E\); unaries only shrink and the pointwise \(c\) on retained arcs is unchanged. For \(L\ge1\) use \(E=\{c\le L\}\). Let \(\Lambda_L=\sum_E P d\). If the genuine diagonal weighted maxflow is at most \(\varepsilon\), (56.3) yields
\[
 \Lambda_L^2\le\varepsilon (L|P|+\Lambda_L)\le \varepsilon(L+1),
 \qquad
 P\{c\le L,d\ge\delta\}\le\sqrt{\varepsilon(L+1)}/\delta
 \tag{56.4}
\]
for every \(\delta>0\). In particular if \(P\{c\le p^A,d\ge p^{-D}\}\ge p^{-B}\) with fixed nonnegative \(A,B,D\), then
\[
 \sum_i\lambda_i m_i\ge p^{-B-2D}/(p^A+1).
 \tag{56.5}
\]
Here the sharper bound is obtained directly from (56.2) on this event, rather than squaring the history-event mass. Conversely if all diagonal weighted flow is superpolynomially small, an appreciable physical pooled return is concentrated on actual high congestion or endpoint posterior near-disjointness at every fixed exponent. This is a real obstruction on the original histories, not just a count of off-diagonal index edges.

There is a useful exact total variation test: \(\Lambda=|P|-\sum P\,\operatorname{TV}(r_a,q_z)\). If \(\mathcal E\le p^{A}\) and this overlap mass is at least \(p^{-D}\), (56.3) gives a genuine polynomial native sublaw. A row/column entropy bound alone is insufficient to imply this overlap. For example take two histories with disjoint banks, \(r\) a unit mass on history 1 and \(q\) on history 2 on every received arc. Both endpoint posterior entropies are zero but \(d=0\). This is an actual foreign-history model, not an old-optimizer counterexample.

## 2b. Information pays actual posterior overlap

For one physical receipt arc put \(J(a,z)=\tfrac12[D(r_a\|\lambda)+D(q_z\|\lambda)]\) (all \(\lambda_i>0\)). The exact KL decomposition around \((r+q)/2\) gives \(J\ge {\rm JS}(r,q)\), Jensen-Shannon divergence. Under a fair binary choice between the two posterior laws the optimal guessing error is \(d/2\). The binary entropy bound gives \({\rm JS}(r,q)\ge\log2-h(d/2)\): indeed conditional binary entropy is the average of \(h\) of the conditional error, at most \(h\) of its average by concavity. Thus
\[
 |P|\log2-\sum P J \ \le\ |P|h(\Lambda/(2|P|)). \tag{56.7}
\]
For \(P\ne0\) put \(g=|P|\log2-\sum P J\). If \(g>0\), use \(h(x)\le 2\sqrt{x}\) on \(0\le x\le1/2\) (the two terms are at most \(2\sqrt{x}/\mathrm e\) and \(x\), respectively) to conclude
\[
 \Lambda\ge g^2/(2|P|),\qquad
 |F|\ge \frac{g^4}{4|P|^2(\mathcal E+|P|)}. \tag{56.8}
\]
In fact the exact inverse binary entropy in (56.7) is stronger.

There is an upper comparison with two honest prior information charges:
\(\sum P J\le [I(i;A)+I(i;Z)]/2\), by pooled unary ceilings and nonnegativity of KL. Here each information is evaluated on its own actual prior experiment, not presumed to be the information of the received flow. In particular a sufficient measured slack is \(|P|\log2-[I(i;A)+I(i;Z)]/2>0\). One may instead use the smaller exact received-arc charge; this discounts the information of unused histories automatically. The bound also applies after restriction to a bounded-congestion event, with all other quantities computed on that restriction. Thus an original-score comparison providing a polynomial pooled return, polynomial congestion and a polynomial information slack pays a polynomial true diagonal receipt even if the flow originally had only foreign receiver tags. There is NO proof that fixed H bounds these information terms under arbitrary pinning.

## 3. Application to the actual R45 pooled return

Use R45.P1's notation for one required sign. Let \(\beta=\sum_i\alpha_i>0\), \(\lambda_i=\alpha_i/\beta\) (omit zero ownership labels). Let \(F^{\rm pool}_{ij}(a,z)\) be the real received law after the actual physical red/blue target lottery on the OLD owner, on a source history \(i\) and recipient history \(j\). It carries a correct actual sign \(a,z\); its extra splitter witness \(b\) is NOT retagged or asserted to satisfy a different history's bits. Use
\[
 P(a,z)=\frac4{c_0 R\beta}\sum_{ij}F^{\rm pool}_{ij}(a,z),
 \quad c_0=-\log(1-\varepsilon_0),\quad
 \ell=\log(1+\varepsilon_0),\quad R\ge2
\]
where \(\ell\le c_0\). The row bound of P1 summed across all actual target tags is \(\ell R\alpha_i\sigma_i/4\), *not* this amount separately per tag, and the pooled target receiving bound across source histories is \(c_0\alpha_j\tau_j/2\). Hence \(P_1\le S,P_2\le T\). Its actual congestion satisfies
\[
 c(a,z)\le
 \frac{\sum_i\sigma_i(a)\Phi_i(a,z)}{\sum_i\lambda_i\sigma_i(a)}
 \tag{56.6}
\]
by summing the true P1 arc caps, with \(\Phi_i\) the actual clipped turn weight of R45.P1. The proof cannot replace this ratio by a constant merely from \(\Phi_i\le1\); the denominator contains \(\lambda_i\).

Consequently one may compute (56.2) on that single genuine returned law, or use (56.4) to diagnose failure on the originally nominated paired cofibers. If the measured event in (56.5) holds, a polynomial-mass new law over those SAME prescribed histories follows, including original native and unary ceilings. This is valid for histories generated by arbitrary prior actual dependencies; no required bits to frozen pins are abandoned. If the subsequent program also demands retention of the old splitter witness \(b\), or demands any cap on further projections beyond (56.1), this operation alone does not give it. Likewise weighted prior \(\lambda\) must be the actual allowed source history measure, or a separately proved domination/trim must convert it.

This directly complements R45.P2: paid off-diagonal flow is useful when its actual two endpoint posteriors overlap and its native congestion is controlled. P2 need not deliver either property. An arbitrarily large gross pooled receipt may have \(d=0\) on its entire support. It is not permissible to report a direct marked placement merely because a real path reaches a different bank.

## 4. Boundaries

R45 exponential packet clipping and R67 packet-disclosure tests reduce the required old budget but do not derive it. R56 supplies an alternative sufficient certificate on the actual R45 physical pooled flow, without postulating a common history law: the law in (56.1) is constructed. The remaining step is to force enough paid overlap at controlled congestion, or to pay its failure by the exact original fixed-H comparisons. Neither the fixed forbidden graph nor all old optimizer comparisons have yet been used to deduce that property. No narrower grade condition is assumed in the retagging; no claim that its hypotheses force full atom-power caps. First open implication remains the prescribed two-bank gate at arbitrary fixed H. General narrow-role width OPEN.
