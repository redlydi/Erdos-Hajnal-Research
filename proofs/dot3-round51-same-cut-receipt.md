# Round 51 — same-cut receipt, original price, and padded physical cuts

**PARTIAL.** No graph or price vector is replaced in the argument. A receipt on a different physical interface is not an allowed input. A native pair law can have huge ordinary density. This round gets a price/information obstruction on the precise disputed interface without assuming an ordinary-capped receipt there, but not sufficiency on all pinned intervals for arbitrary H.

Inputs: Dot-3 Round 50 and 49 at e0a7536132826fbfb2ae77d7b412c48fb2af9887; Dot-1 Round 43 and new Round 44 proof and audits at 175eac5951db39479378f19fafb178228819e53c; Dot-2 Round 39 at 60f1b4f067d89c61d5db97b471f8be6434dab3e4; Astra Round 35 at 56fa40b5868f6d734115c2f08eca4e3cd4695d16. In particular (44.8)–(44.10) concern the actual two fixed banks and their exact mixture, and (44.12) is a real complement-debit comparison, not a local transfer of an old rank. The new Cayley-13 example in the Dot-1 audit is a certified **finite** full optimum with a literal missing triple, not an asymptotic counterexample.

## 1. Disputed native interface and its one adversarial selector

Fix two disjoint physical banks A,B of the same original graph, old reference probabilities \(\nu=\mu_A,\ \eta_0=\mu_B\), one actual required sign, the old sign price \(w=u\) for the positive sign, \(w=v\) for the negative sign. Native pair cap is \(c(x,y)\) on that sign (zero otherwise), with unaries at most the specified old references. Fix a finite family of actual rectangles \(\mathcal R\) on this disputed interface. Define
\[
 v_*=\max_{\Pi\ {\rm native}}\min_{R\in\mathcal R}\Pi(R).
\]
The optimum and LP dual exist. By finite minimax pick one probability \(\Lambda\) on the rectangles such that \(\sup_\Pi\int F\,d\Pi=v_*\), \(F(x,y)=\Pr_\Lambda[x\in S,\ y\in T]\) for \(R=S\times T\). Its associated actual frequency functions are \(f(x)=\Pr[x\in S]\), \(g(y)=\Pr[y\in T]\). At threshold \(a>0\), maxflow on actual signed pairs with \(F\ge a\) has value at most \(v_*/a\). Hence choose **one** mincut of total original cost \(\tau\le v_*/a\), consisting of true unary exclusions and native pair deletions, after which all remaining true pairs have \(F<a\). No deduction about the maximal cut from an arbitrarily nominated small subflow is used.

For each old real endpoint set define code values \(U_x(S,T)={\bf1}_{x\in S}\) and \(V_y(S,T)=1-{\bf1}_{y\in T}\). Use Hamming distance under the actual \(\Lambda\) on these finite code sets (pseudometric on physical labels). On the good stocks where \(f(x)+g(y)\ge1-\zeta_0\) holds pointwise, all surviving true pairs satisfy
\[
  \operatorname{dist}(U_x,V_y)=1-f(x)-g(y)+2F(x,y)<\delta=\zeta_0+2a.
\]
Only actual unary exclusions are dropped from the two good stocks. A duplicate code is never identified with another vertex.

For an explicit way to get good stocks, suppose every tested rectangle has relative width sum at least \(1-\zeta\). Let \(z,q\) be upper \(\sigma\)-quantiles of \(f,g\), so closed upper tails have masses \(\ge\sigma\), open upper tails \(\le\sigma\). If the two original bank widths are at least \(h_0\), the Round 50 old packet/one matching proof gives
\[
 z+q\le1+D_0,\quad 
 D_0=\frac{1+v_*/(\sigma^2\epsilon^4)}
 {(1-\epsilon)^{1+t}B_0(h_0\sigma)^t}-1.
\]
Here \(B_0=e^{-\xi}\) is the original floor factor, and this calculation uses the native price cap \(c=\nu\eta_0/\max(w_x,w_y)\) on the signed pairs, or carries the actual multiplier. The expectation of \(f+g\) is at least \(1-\zeta\), hence \(z+q\ge1-\zeta-2\sigma\); also
\(\mathbb E(z-f)_++\mathbb E(q-g)_+\le D_0+\zeta+2\sigma\), since the open upper-tail excesses are at most \(\sigma\) each. Taking \(f\ge z-\rho\), \(g\ge q-\rho\) loses at most \((D_0+\zeta+2\sigma)/\rho\) in **total old unary** mass and permits \(\zeta_0=\zeta+2\sigma+2\rho\). Pay unary deletions of the one mincut separately. Neither recipe holds for arbitrary unbalanced thin rectangles.

## 2. Weighted padding: no ordinary density cap required

Assume every original test receiver width \(\eta_0(T)\) is in \([h,1-h]\), \(0<h\le1/2\), and \(\delta<h/24\). Both good stocks are now fixed; let \(b_{\rm bad}\) be the full old \(\eta_0\)-mass excluded from the receiver (including unary exclusions). Set \(c_0=2h/(3-h)-b_{\rm bad}>0\). Consider **any one** native flow on this exact interface, restricted to these stocks and the surviving pairs, of mass \(m>0\). Call its probability normalization P. Let \(P_U,P_V\) be its actual code marginals and \((\eta_0)_V\) the old receiver-code law. Define
\[
 J=\mathbb E_{P_U}D(P_{V|U}\Vert(\eta_0)_V).
\]
This is a conditional divergence on actual codes, \(\le\mathbb E_{P_X}D(P_{Y|X}\Vert\eta_0)\), and \(J=I_P(U;V)+D(P_V\Vert(\eta_0)_V)\le I_P(U;V)+\log(1/m)\) by old unary domination. There exists **one actual** rectangle \(X\times Y\) contained in these same banks and good stocks with no surviving requested pair and
\[
 \nu(X)\ge\frac{m c_0}{8}\exp[-(12\delta/h)J],\qquad
 \eta_0(Y)\ge c_0/4.                                             \tag{51.1}
\]
This improves the uniform finite-net version of the argument: it depends on an average original-law information, not the smallest physical node or the largest row width, and requires no bound on the pair density of this flow.

**Proof.** Give each original actual receiver label an independent exponential clock of rate \(\eta_0(y)\), including labels excluded from the output by the good-stock or native cut tests. These centers only organize the random partition; the final physical Y is restricted to good, undeleted labels. Independently sample \(R\) uniformly in \([h/6,h/3]\). Cluster each physical code by its earliest center within distance \(R\), with one sentinel if it has no center. Write \(W_x(r)\) for the old mass of all centers in the \(r\)-ball about \(U_x\). If the earliest center in the \(R+\delta\) ball lies in the \(R-\delta\) ball then **every code at distance at most \(\delta\)** from this x is in the same cluster: the inner center is eligible for all those codes and any earlier eligible center for any of them would be in the outer ball. Weighted exponential races give probability \(W_x(R-\delta)/W_x(R+\delta)\). For rows of P, \(W_x(\delta)>0\). The radial Jensen bound and sliding the two log integrals over length \(h/6\) give padding probability at least \(W_x(\delta)^{12\delta/h}\): their difference can cost at most \(2\delta\log(1/W_x(\delta))\), since both radii are at least \(\delta\). This only uses a finite monotone step function.

Every actual non-sentinel cluster sits in a ball of radius at most \(h/3\). Relative to any center code, the mean distance of an old receiver code is \(\ge h\), coordinate by coordinate from the test widths. Hence old receiver mass outside its assigned cluster is at least \(2h/(3-h)\); restrict to good labels at a loss of at most \(b_{\rm bad}\). Color all clusters, including sentinel, independently fair 0/1. Let X be padded good old rows in color 0 and Y good receivers in color 1. No cross pair can have distance \(\le\delta\). For any padded x, conditional on its cluster color0, \(E\eta_0(Y)\ge c_0/2\); as the mass is at most 1, the probability of \(\eta_0(Y)\ge c_0/4\) is at least \(c_0/4\). Including the color0 probability gives \(c_0/8\) and a single realization of sufficient X and Y. Finally \(P_{V|U}\) is supported on the receiver codes in the \(\delta\)-ball. Thus \(-\log W_x(\delta)\le D(P_{V|U_x}\Vert(\eta_0)_V)\). Old unary domination \(m P_X\le\nu\) and Jensen give \(\int W_x(\delta)^{12\delta/h}d\nu\ge m e^{-12\delta J/h}\). This proves (51.1). All selected X,Y are actual distinct-bank stocks; even when codes agree, no label is contracted.

## 3. What the original optimizer now does force on that exact interface

For this section assume lower coverage \(c(x,y)\ge L_0\nu(x)\eta_0(y)/\max(w_x,w_y)\) on ALL actual requested pairs, not upper coverage of a nominated law. On disjoint actual stocks, two independently sampled whole old clipped homogeneous packets of the consumed sign of incomes at least
\[
 A(T)=(1-\epsilon)^{1+t}B_0\mu(T)^t
\]
have a true weighted bipartite conflict matching of mass at least the sum of those incomes minus one (old homogeneous budget 1). Clipped weighted inclusions are at most \(R_0=\epsilon^{-2}\) times conditional old priors. Their average thus has both unaries capped at \(R_0\) times those priors and correct pair cap \(R_0^2\) times the conditional old product divided by \(\max(w_x,w_y)\). In particular, if both original banks are macroscopic and \(t,\xi\to0\), a true native flow on THIS sign exists with mass at least
\[
 \min(R_0^{-1},L_0/R_0^2)\,[A(A)+A(B)-1]_+ .                    \tag{51.2}
\]
Small unary loss and cheap native erasure preserve a definite fraction of its mass when available. Thus the hypothesis "some native receipt on that sign" in §2 may be supplied by the actual old floor in the broad regime; it is not an **ordinary-capped** receipt hypothesis. The remaining variable is its measured joint old information.

For X,Y from (51.1), every original correct pair has been removed in the one native deletion, since X,Y avoid all unary exclusions. The same old packet comparison on those narrower true stocks gives the completely dimension-free quantitative bill
\[
 \frac{v_*}{a}\ \ge\ L_0\epsilon^4\,x_0 y_0
    [A(\text{width }\mu(A)x_0)+A(\text{width }\mu(B)y_0)-1]_+,\quad
 x_0=m c_0 e^{-12\delta J/h}/8,\quad y_0=c_0/4,                 \tag{51.3}
\]
where the displayed \(A\) depends only on the old physical width and the parameters, with the same or a new clipping \(\epsilon\). Proof: expected cost of an actual cheaper endpoint conflict in independent old packets is bounded above by \(\epsilon^{-4}\tau/(L_0\nu(X)\eta_0(Y))\); the whole union must fit the old budget 1 after deletion. Both widths are bounded from below by (51.1). No global graph energy substitutes for the cut.

If the retained flow moreover has pair cap \(L_1\nu\eta_0/\max(w_x,w_y)\), then
\[
 J\le\log(L_1/m)
       +\mathbb E_P\log\frac1{\max(w_X,w_Y)}
       -D(P_X\Vert\nu).                                      \tag{51.4}
\]
This follows by the chain rule on physical vertices, data processing to the code, and integrating the pointwise density cap; vertex unary law of P need not equal its old prior. Conversely (51.3) makes a quantified mandatory high original-price or code information obstruction.

**Hard-scale window.** E.g. take macro widths \(h_0,h,c_0,m\) bounded below, \(L_0,a\ge p^{-O(1)}\), \(t\ge p^{-O(1)}\), \(t,\xi,\delta\to0\), and \(t\log p=O(\log(1/t))\). If even one receipt remaining after this true cut has \(J=O(\log p)\), then \(x_0\ge p^{-O(1)}\), \(t\log(1/x_0)=o(\log(1/t))\), and choosing \(\epsilon=t\) in (51.3) makes the bracket positive and inverse-power. Hence \(v_*\) cannot be \(p^{-\omega(1)}\) under these verified balanced hypotheses. Larger windows can be read from \(12t\delta J/h \le (1-\zeta_1)\log(1/t)\), together with \(x_0\ge p^{-O(1)}\), for any fixed \(\zeta_1>0\). The latter width condition is separate. This case is neither the old assumption \(p^{-t}\gg t\) nor the assumption of an ordinary-capped receipt. The original optimizer does **not** presently bound \(J\) on the required thin banks, or make all bad cut families balanced.

## 4. Direct score certificate for overlapping actual posterior cuts

Use Dot-1 R44 (44.10) at the specified disjoint real subcut indexed by a true history j. Each history has two actual probability priors \(\rho_{ji}\), \(i=0,1\), mixed with weights \(\lambda_{ji}\), and one required sign. Let \(m_j\) be the **actual maximal native flow** on that pair of real stocks at its multiplier \(L_j\). Let \(G_j^{\rm sign}\) denote the separate mixed-stock log-price gain for the consumed sign compared to the same original \(u\) or \(v\), and \(G_{ji}^{\rm sign}\) the child gains. Set \(K_j=\sum_i\lambda_{ji}G_{ji}^{\rm sign}-G_j^{\rm sign}\ge0\). That direct-edge theorem gives
\(h(\lambda_{j0})\le K_j+2\sqrt{(m_j+2/L_j)/e}\).
No global law is required to apply it.

Let J be the actual history index, I the child drawn with weights \(\lambda_{ji}\), X the true label drawn from that child, \(\bar\rho\) its old marginal, and \(b_{ji}\) any upper bound on the logarithmic original degree term in the proper comparison, e.g. \(\log(p y_{ji})\), or the smaller energy bound when R44 (44.1) is verified on that same actual prior. Let \(f_{\rm act}=\pi_{\rm act}/\mu\). With all child supports proper, the original two-sign comparison (2) on each child, KL chain rule and the actual barycenter give
\[
 \mathbb E[h(\lambda_{J0})+G_J^{\rm sign}]
 \le 2\mathbb E\sqrt{(m_J+2/L_J)/e}
 +s[D(\bar\rho\Vert\mu)+I(J,I;X)]
 +\xi\mathbb E b_{JI}+\xi(1-\mathbb E_{\bar\rho} f_{\rm act})-\eta .
 \tag{51.5}
\]
Indeed the weighted actual child gains for the consumed sign are \(\mathbb E(K_J+G_J^{\rm sign})\), and the opposite child gains are nonnegative. The original proper score upper bounds their sum. \(\mathbb E D(\rho_{JI}\Vert\mu)=D(\bar\rho\Vert\mu)+I(J,I;X)\); actual original active drift cancels only when this barycenter is exactly \(\mu\) (or when verified by another true equality). Histories may overlap, so a charge by \(\log\#J\) is not necessary.

If all these requests are for the SAME original cut with one fixed sign, common multiplier \(L\), and the weighted native unary **and pair** cap mixtures are dominated by C times the corresponding original cap tables, sum the true optimal subflows and divide by C. Thus \(\mathbb E m_J\le C m_*\) where \(m_*\) is the actual old maximum on that same cut. If \(\mathcal S\) denotes the LHS of (51.5) minus the score terms other than its square-root term, Jensen yields
\[
 m_*\ge \frac{e}{4C}[\mathcal S]_+^2-\frac{2}{CL}.               \tag{51.6}
\]
The weighted pair domination is an actual pointwise check (including collision/forbidden-sign masks), not a claim that conditional old unaries imply it. Nor does (51.5) promise a low-information history law or low true child radii. This is a genuine original score-or-receipt comparison on the chosen physical cut, but only with its measured slack.

## 5. Original dilution on the very same two priors

This is a complementary way to certify the local old price gap in R44. Fix disjoint actual \(\rho_A,\rho_B\), \(\rho=\lambda\rho_A+(1-\lambda)\rho_B\) on its actual support T. For the stated margin formula assume that T is a proper subset of the original owner. For \(0<\theta<1\) require \(\theta\rho\le\mu\). Let \(r=1-\theta\), \(\sigma=(\mu-\theta\rho)/r\), and define the actual soft-removal flag \(b_x=\theta\rho_x/\mu_x\in[0,1]\). The KL bill is EXACTLY \(\theta D(\rho\Vert\mu)+rD(\sigma\Vert\mu)=h(\theta)-E_\mu h(b_x)=I_0\). Use favorable but verified original log-price gain \(g_\sigma\ge0\) on the remainder; write \(\eta_\theta=\eta\) when the remainder is proper and \(\theta\eta\) otherwise. Sum the original T and remainder comparisons. Original active averaging is exact, with no transfer of \(\sigma\) outside the original graph. As \(E_T=B_T(\rho)-G_T(\rho)\le B_T(\rho)\),
\[
 E_T\le [sI_0+\xi(\theta\log(p y_T)+r\log(p y_\sigma))
                  -r g_\sigma-\eta_\theta]/\theta.
\]
Insert into the first (not the width-only second) bound of R44 (44.8). The \(\log(p y_T)\) cancels:
\[
 K\le s(I_0/\theta+h(\lambda))
    +\xi\{\lambda\log(p y_A)+(1-\lambda)\log(p y_B)\}
    +[\xi r\log(p y_\sigma)-rg_\sigma-\eta_\theta]/\theta
    -\lambda E_A-(1-\lambda)E_B.                               \tag{51.7}
\]
All radii are those of the actual indicated posteriors. If \(\Delta_{\rm raw}=1-p\) times the largest unnormalized old sparse-sign row/atom of the remainder measure, then \(r\log(p y_\sigma)\le\theta-\Delta_{\rm raw}\) (use \(\log x\le x-1\)); no guarantee that this decrement is large follows from removal mass alone. A strict gap below \(h(\lambda)\) pays a direct native signed receipt on the exact \(\rho_A,\rho_B\) by (44.10). This extends the hard partition bookkeeping to a soft removal with correlated priors and exact active cancellation. If \(\sigma\) is still full-support, subtracting the full \(\eta\) here would be wrong. If \(\theta\) is tiny its original entropy bill can be too large; no forced favorable dilution is asserted.


## 6. Several genuinely adaptive blocks for arbitrary H

This is a downstream transfer, not a way to force the initial cut. Partition the fixed actual role set into disjoint blocks. Require disjoint physical banks or include all actual repeated-label failures in the masks. On the original independent role product, assume success mass \(m_0>0\) for the actual cross-block signed predicates (and any cross-cap-support tests); use its normalized conditional law Q. At a stage let P be the labels in processed blocks, F the labels in unprocessed blocks, and keep the measured relative entropy
\[
 K=D(Q_{P,F}\Vert Q_P\otimes\nu_F), \qquad K_{\rm initial}=\log(1/m_0).
\]
Here \(\nu_F\) is the original product for untouched roles, not a normalized price. For the next block B in F write \(F'=F\setminus B\) and actual outside context \(\chi=(P,F')\). The acceptable B-labels for all cross predicates constitute a genuine box \(S_\chi\) since each test fixes its outside endpoint. By conditional KL chain rule and support, \(\mathbb E_Q[-\log\nu_B(S_\chi)]\le K\). Actual contexts with box mass at least \(e^{-2K}\) therefore have \(Q_{\chi}\)-mass \(g\ge1/2\) (for \(K=0\) all reached boxes are full). On EACH good actual box suppose there is a literal internally signed native sublaw of mass at least \(b_B>0\) under the SAME original projection caps for the named subsets; scale to \(b_B\) and call its probability normalization \(q_\chi\). These receipts may be chosen separately on each context; a common law is not assumed.

Condition the actual outside law onto the good contexts, then draw B according to that native \(q_\chi\); all cross signs to these same outside labels are literally checked. The updated forward entropy satisfies
\[
 K_{\rm next}\le (K+h(g))/g+I_q(X_B;F'\mid P).                    \tag{51.8}
\]
Indeed marginalizing the still-unprocessed reference and conditioning on the good event cost at most \([K+h(g)]/g\) in KL (partition the relative entropy across the two event cells). Recalibrating processed marginal can only decrease this. Now the chain rule with updated processed part \((P,X_B)\) adds exactly the displayed conditional mutual information. No penalty for dependence only on already processed labels, and the last block leaks no future information. For a block of two roles the leakage is bounded by the two true unary information costs plus the difference between average internal mutual information on reached contexts and that on the P-conditioned mixtures, by subtracting conditional entropies; the unary costs \(\le2\log(1/b_B)\) when original caps are the old unaries. This identifies the needed *excess*, not the necessarily high internal sparsity cost.

For every original projection U, let \(S=U\cap B\). The updated projection is at most \((g b_B)^{-1} C_{B,S}\otimes Q_{U\setminus B}\) for nonempty S, where \(C_{B,S}\) is the given actual ratio-one cap on the original block scope; when S is empty the multiplier is at most \(1/g\). This is simultaneous: bound \(q_{\chi,S}\) under the SAME cap, then integrate the relevant outside marginal of the previous Q, restricted to the good contexts. Subsequent replacements never re-sample an already processed role; they only condition outside labels and re-test the new block's genuine cross signs. The initial product envelope has factor \(1/m_0\). One final scaling by \(m_0\prod_B(g_B b_B)\) (taking \(b_B\le1\)) pays every such product envelope. For old cross-scope budgets, check that these products of the internal and original unary cap factors are dominated by the actual cross caps, or pay their stated multipliers; there is no guarantee for a nonfactorable arbitrary extra cap. The actual success record is fully induced. If \(m_0,b_B\) are polynomial and each measured forward leakage is \(O_H(\log p)\), (51.8) keeps all needed widths polynomial for fixed H. This strictly permits more than R50's last-adaptive-block construction, but the original optimizer is not proved to force any of these successive actual conditional low-leakage receipts.

## 7. A no-amortization boundary for one fixed cut

At original vertex \(X\sim\mu\) reveal arbitrary finite auxiliaries, each through a genuine posterior mixture, and at selected histories split the actual current posterior by a deterministic physical bank bit \(i\) into two disjoint supports. Original total price gains are submartingales through auxiliary reveals (restrict feasible parent optimizers and average). Each genuine split buys a gain at least \(h(\lambda)-2\sqrt{(m+2/L)/e}\) by (44.10), where m is the exact current signed maximum on that actual split. Telescoping and applying the original proper comparison on terminal supports yields
\[
 (1-s)H_{\rm split}
 \le s I_{\rm aux}+\xi\,\mathbb E b_{\rm leaf}-\eta
          +\sum_h q_h\, 2\sqrt{(m_h+2/L_h)/e},                    \tag{51.9}
\]
provided all terminal positive supports are proper. Here \(H_{\rm split}\) sums the exact expected binary entropies, \(I_{\rm aux}\) sums the actual successive auxiliary conditional information costs, and \(q_h\) are the true reached history masses. For any full-support terminal leaves, replace \(-\eta\) by \(-\eta\Pr(\text{proper leaf})\). Barycenter is the original \(\mu\), so no active drift. However, if every tested split lies on the same fixed A×B, the first bit reveals the physical bank bit \(Z={\bf1}_{X\in A}\); later exact splits on that cut have entropy zero. If each tested bit differs from Z up to a predictable flip at error \(e_h\), then
\[
 H_{\rm split}\le H(Z)+\sum_h q_h h(e_h).
\]
Indeed split entropy is the conditional information about Z plus residual entropy at most \(h(e_h)\); the information telescopes including all auxiliaries. Thus iterating on one disputed cut does not create arbitrarily many independent split entropy rebates. Refreshing a different source or choosing a fresh physical pin requires an actual paid receipt or a new charged test.


## 8. True-mincut entropy conversion, sharper near zero

For the fixed A,B and actual one-sign maximal flow \(m=m_L\) at multiplier \(L\) of R44 (44.10), let \(\Delta=h(\lambda)-K\), the actual entropy saving over cutting the two banks apart. Then for \(0\le m\le1/2\),
\[
 \Delta\le h(m)+m\log2+
     \frac{2^{7/4}}{\sqrt e}\left(\frac{m}{L}\right)^{1/4}.  \tag{51.10}
\]
In particular at \(m=0\) the saving is zero, with no additive \(1/L\) loss. At \(L\ge m^{-3}\) the bound is \(O(m\log(1/m))\). This estimate uses the **actual minimum cut**, not the cost of a nominated path.

Take the true mincut with source/receiver deletions of total old relative unary \(e_A+e_B\le m\) and remaining conditional signed inverse-price integral \(d\le m/L\): with \(e=e_A+e_B\), the actual remaining native crossing cost is \(m-e\), and \((1-e_A)(1-e_B)\ge1-e\) gives \(d\le(m-e)/(L(1-e))\le m/L\). Let \(G\) be the good remainder of the two physical shores; its mixed exception q is at most m. For any physical partition, the consumed-sign price gap \(K(P)=\sum p_i G_i-G_{\rm parent}\) lies in \([0,H(P)]\): restrict the true mixed optimizer for the first bound, paste its separate optima with factor \(p_i\) for the other. The defect \(H(P)-K(P)\) thus lies in \([0,H(P)]\) and has a chain rule on physical refinements. Choose first the bank bit and then the good bit, or reverse that order. This yields \(\Delta\le h(q)+(1-q)\Delta_G+q\log2\). On G, R44 (44.9) gives
\(\Delta_G\le1/(eR)+\log(1+R(d/c+2c))\): the new normalized cut flow, with cap \(1/c\), has mass at most \(d/c\), so use its lower bound (44.9) and rearrange, including when its positive part is zero. Set \(c=\sqrt{d/2}\) and minimize \(1/(eR)+2R\sqrt{2d}\) in \(R>0\). This gives \(2^{7/4}d^{1/4}/\sqrt e\). The limit \(d=0\) follows taking \(c\downarrow0\) then \(R\uparrow\infty\). Use monotonicity of binary entropy on \([0,1/2]\). As before, upper-bounding the saving by the original score on the same banks is not enough; to force a receipt one needs a **positive lower bound** on it, for instance from (51.7) and (44.8). Formula (51.10) then improves conversion in the strong-multiplier window. No such lower bound on every prescribed pair is proved.

## 9. Both diagonals from one real endpoint history, with measured old congestion

Take a true **already sign-tested AC** probability law \(\Lambda_0\) on original pairs \(z=(a,c)\), with compatible native AC cap. For each such real z let \(P_z,Q_z\) be the actual probability priors on its already legal B- and D-wedges, whose four projected outer-leg laws under this very \(\Lambda_0\) are native. Their B,D averages are at most the old genuine \(\rho,\sigma\); no independent endpoint law between AC labels is presumed. Suppose for each z there are whole real old homogeneous packets in the sign used to price the requested BD conflict, with weighted inclusions capped at \(R P_z, R Q_z\) for \(R\ge1\). Their old expected incomes \(k_z,\ell_z\) yield a true BD matching sublaw \(\Gamma_z\) of mass \(m_z\ge[k_z+\ell_z-1]_+\), unary caps \(R P_z,R Q_z\), and pair cap \(R^2P_zQ_z/\max(w_b,w_d)\); proof is the actual old packet comparison at z. Write \(m=E m_z>0\), \(f_z=P_z/\rho,g_z=Q_z/\sigma\). Thin each actual four-record by \(\max(1,\min(f_z(b),g_z(d)))^{-1}\). On the region \(f_z\le g_z\) the tilted integrand is at most \(R^2\rho(b)Q_z(d)/\max w\) and symmetrically elsewhere. Thus the integrated BD cap factor is at most \(2R^2\) and each old outer-leg cap factor at most R. Jensen on the genuine current and its unary caps show lost logarithmic density cost at most
\[
 R K,\qquad K=E_{\Lambda_0}\min\{D(P_z\Vert\rho)+1/e,\ D(Q_z\Vert\sigma)+1/e\}.
\]
Indeed \(E_{P_z}\log_+ f_z\le D(P_z\Vert\rho)+1/e\) by integrating \(x\log(1/x)\) over the negative part, and min of the two logs is bounded by each unary cost. With standard unit native BD cap the resulting fully legal mass, after common scaling, is at least \(m e^{-RK/m}/(2R^2)\); if old BD capacity dominates only \(L_0\rho\sigma/\max w\), scale by \(\min(1,L_0)\) more. All four edges and both diagonals are true on each retained record, not from different laws. For the other sign swap consuming price. A positive inverse-power gate may instead use
\[
 \frac{[m-R\,E_{\Lambda_0}\min\{P_z(f_z>L),Q_z(g_z>L)\}]_+}{2R^2 L},\quad L\ge1
\]
by deleting just the simultaneously high-density events and scaling; apply the same \(L_0\) adjustment. This is complementary to Dot-1 R44.14, whose ordinary negative-chord information bound uses actual product divergence of true pivot pairs. There is no inference from the projected code information of (51.1) to that ordinary divergence.

## 10. Causal native replay with no future cap inflation

A stronger version of §6 avoids propagating its KL budget. Maintain a real already cross-sign-tested sublaw Q of mass m, pointwise dominated by \(\Sigma_P\otimes\nu_F\), with \(\Sigma_P\) a subprobability native history law on processed roles P and \(\nu_F\) the untouched original product. Initially just use the old product restricted to true cross-sign predicates. On next B in F, write \(z=F\setminus B\) and \(R_{p,z}\) for its genuine cross-sign section. By this domination the total actual outside mass on contexts with original section width \(<m/2\) is at most \(m/2\). Let G be the actual remaining wide contexts, \(Q_{-B}(G)\ge m/2\). On each actual box obtain an internally legal old-capped subflow of uniform mass b with the needed original projection caps, normalize to \(q_{p,z}\). Under the true law \(Q_{-B}\) restricted and normalized on G, let \(\sigma_p=E(q_{p,z}\mid p,G)\). Then \(b\sigma_p\) has all the native internal upper caps and depends ONLY on actual already processed labels, not on future labels. KL data processing to the true event \(R_{p,z}\) gives \(\sigma_p(R_{p,z})\ge e^{-D(q_{p,z}\Vert\sigma_p)}\). Rebuild
\[
 Q'=Q_{-B}(dp,dz)\,{\bf1}_G\,b\sigma_p(dx_B)\,{\bf1}_{x_B\in R_{p,z}},
 \quad |Q'|\ge (m/2)b e^{-I_q(X_B;z\mid p,G)}.                  \tag{51.11}
\]
This is a genuine old signed law, and \(Q'\le(\Sigma_P b\sigma_p)\otimes\nu_z\) pointwise. Every processed projection is dominated by that native history envelope; old cross-caps still need to cover the actual indicated product envelopes, as in §6, with collisions and wrong pairs already removed from Q. No posterior normalization on untouched labels inflates their caps. Iterating (51.11) for fixed H is polynomial when the ACTUAL reached native box masses are polynomial and the actual forward leakage sums to \(O_H(\log p)\). The last stage has zero future information. This permits many separate context-specific receipts rather than requiring one reusable law per block on every hypothetical rectangle; it still does not obtain the first cut extraction from full optimizer data.


## 11. Augment a true native flow before cut separation

A thin genuine ordinary positive receipt may be destroyed by discarding nearly all selecting rows; the following uses no preliminary row exclusions. Assume the original native cap is \(c_0=\nu\eta_0/\max w\) on the true signed pairs. Suppose every test has total relative width at least \(1-\gamma\). For \(0<\delta_0<1/4\) suppose actual native cut capacity is \(\ge k_0>0\) whenever both relative widths are at least \(\delta_0\) and one is at least \(1/4\). This is verifiable by the same old packet inequality in §3, using both the measured widths. Put \(L=\max(1,1/k_0)\).

Any original native flow P is embedded at half weight in a real \(Q\ge P/2\) of mass \(\ge1-\delta_0\), same original unaries, native cap multiplier \(1+L\). To see it, meet residual unary capacities \(\nu-P_X/2,\eta_0-P_Y/2\) of common total \(M\ge1/2\) with added arcs of cap \(Lc_0\). A physical Hall cut with shortfall \(>\delta_0\) before arc term has both original widths \(>\delta_0\) and original sum \(>M\ge1/2\), so one is \(\ge1/4\). The added arc capacity on that very cut is at least one, greater than its shortfall. Consequently the maxflow meets all but \(\delta_0\).

For the same minimizing \(\Lambda\) of §1, let \(F^c(x,y)=\Pr[x\notin S,y\notin T]\). The metric distance between row code and complement column code is \(F+F^c\). On Q, the averaged identity \(Q(S^c\times T^c)-Q(S\times T)=|Q|-Q_X(S)-Q_Y(T)\) is at most \(\gamma+\delta_0\), since each unary has deficit at most \(1-|Q|\). Also \(\int F\,dQ\le(1+L)v_*\) by full old-cap scaling. Using \(P\le2Q\) for \(F^c\) and its own cap for F gives FOR EVERY native P
\[
 \int \operatorname{dist}(U,V)\,dP\le(3+2L)v_*+2(\gamma+\delta_0).
\]
Thus one actual minimum cut removes ALL native signed pairs of distance at least a at cost at most
\[
 D_{\rm cut}=[(3+2L)v_*+2(\gamma+\delta_0)]/a.                  \tag{51.12}
\]
Include its true unary exclusions; no other good-frequency truncation. Apply (51.1) to the genuine residual of any native receipt of mass exceeding this bill, with distance cutoff \(\delta=a\). This is augmentation on the actual old interface, not an assertion that originally every native subflow admits a full unit completion at multiplier one.

**A genuinely thinner raw-positive window.** Suppose exact width balance in the sense \(\gamma=0\) (sums \(\ge1\)), the receiver margins of each tested rectangle lie in \([h,1-h]\), both banks are macro, and \(t\log p\sim\log(1/t)\), \(t\to0\). In the original positive-sparse orientation let ordinary density of this SAME disputed positive interface be \(\gtrsim p^{-1-E}\) for fixed \(0<E<1\). Then \(v_*\) cannot be superpolynomially small. Proof: choose \(E<D_1<1,\ 0<b<D_1-E\), \(\delta_0=p^{-D_1},a=p^{-b}\). Original packet floor with \(\epsilon\) a sufficiently small fixed multiple of \(p^{-D_1 t}\) gives \(k_0\ge p^{-D_1-o(1)}\): the narrower income is \(\gtrsim p^{-D_1t}\), which is \(\gg t\), while the wider stock needs only \(O(t+\epsilon)\). Therefore if \(v_*=p^{-\omega(1)}\), \(D_{\rm cut}\le p^{-D_1+b+o(1)}\). The real native ordinary receipt on this interface, \(p q_0(1+pM)^{-1}(\nu\eta_0){\bf1}_+\) with \(q_0=\min(\mu(A),\mu(B))\), uses \(u_x\le\mu(N[x])\le1/p+M\) (average the true replacement of a saturated stable witness by x). It has mass \(\gtrsim p^{-E}\), old unaries, and ordinary cap \(O(p)\); the actual cut does not consume most of it. Consequently its retained conditional code KL in §2 is \(O(\log p)\). Formula (51.1) with \(\delta=a\) gives a real opposite rectangle with X-width \(\gtrsim p^{-E}\), Y macro, because \(a\log p=o(1)\). Original packet income on X is \(\gtrsim p^{-Et}\gg t\) and Y costs \(1-O(t+\epsilon')\); choose \(\epsilon'\) proportional to \(p^{-Et}\). Its actual native removal cost in (51.3) is at least \(p^{-E-o(1)}\), contradiction. This treats receipts well below constant mass; it does not force \(\gtrsim p^{-1-E}\) raw cross density, balanced test families, or this \(t,p\) relation on arbitrary pinned banks. All uses of ordinary density are for the SAME sign on the SAME interface.


## 12. Force an ordinary native receipt or a real old-cheap witness

This is a fixed-cut dichotomy, without an inverse-price-tail assumption. On disjoint actual A,B of the required sign and old price \(w\), use genuine old homogeneous packets with mean old incomes \(\alpha,\beta\) and weighted inclusion upper caps \(R_A\nu,R_B\eta_0\). For \(L\ge1\) set \(\widetilde w_x=\max(w_x,1/L)\) only on these original labels. Independently inside each actual packet RETAIN x with probability \(w_x/\widetilde w_x\). Its expected weighted inclusion and total income under the charge \(\widetilde w\) are exactly the original ones. Let \(U_L=\max_{I}\sum_{x\in I}\widetilde w_x\), over the genuine consumed-sign homogeneous sets of \(G[A\cup B]\). Do NOT assume \(\widetilde w\) is feasible at budget 1. Independent whole thinned packets and one actual weighted conflict matching per outcome give mean matching mass at least \(\alpha+\beta-U_L\): minimum conflict cover is at least their total weighted mass minus \(U_L\). Averaged pair cap is at most \(R_A R_B\nu_x\eta_y/\max(\widetilde w_x,\widetilde w_y)\), by independent packet membership and the smaller endpoint charge. Scaling by \(C=\max(1,R_A,R_B,R_A R_B)\) pays old unaries as well, and gives a genuine receipt on exactly this disputed sign with cap
\(\nu\eta_0\min(L,1/\max(w_x,w_y))\).

If \(m_L^{\rm ord}\) is the corresponding TRUE maximum,
\[
 C m_L^{\rm ord}\ge[\alpha+\beta-U_L]_+.                       \tag{51.13}
\]
And failure forces ONE actual homogeneous witness \(I\) with
\[
 \sum_{x\in I:w_x<1/L}(1/L-w_x)\ge
                     [\alpha+\beta-1-Cm_L^{\rm ord}]_+
\]
when the bracket is positive, since original \(w(I)\le1\). In particular it has at least \(L[\alpha+\beta-1-Cm_L^{\rm ord}]_+\) distinct old-cheap vertices. The bound also implies \(Cm_L^{\rm ord}\ge[\alpha+\beta-1-\mathcal K/L]_+\) for consumed-sign homogeneous number \(\mathcal K\) of this actual \(A\cup B\). Thus on broad old banks, *either* an ordinary receipt at the chosen cap L is genuinely available *or* a quantitatively large physical homogeneous set exists, not merely a large ordinary measure of ultra-cheap weights. Choosing \(L=p^D\) gives a power of p, not automatically a power of \(|V|\); using \(L=|V|^\delta\) in the metric and composition tests then requires a genuinely verified entropy scale. This remaining gap cannot be closed by writing \(p\) in place of \(|V|\).

## 13. Entropy-cover conversion at an exact mincut

There is a further sharper option than (51.10). Retain its true native \(m=m_L\) and entropy saving \(\Delta=h(\lambda)-K\), and set \(k=\max(\lambda,1-\lambda)\), \(H_3(r)=h(r)+r\log2\). Then
\[
 \Delta\le H_3(r),\qquad 0\le r\le\min\{\lambda,1-\lambda,\ k m+1/L,\
                         k m+2\sqrt{k m/L}\}.                  \tag{51.14}
\]
If \(m\le1/(kL)\), the last bound can be replaced by \(2\sqrt{km/L}\). In particular the \(m\log(1/m)\) near-zero conversion holds already for \(L\gtrsim 1/m\). These inequalities do not require a finite old atom lower bound.

To prove this, draw independent true saturated local optimum packets \(I,J\) with consumed-sign local charges \(a_x,b_y\). Conditional on these packets, sample the side with weights \(\lambda,1-\lambda\), then sample a label with the packet's local charge (each packet sums to one). This draws exactly the old mixed prior. In each realized packet pair choose a cheapest *actual* vertex cover of the crossing sign conflicts, charging \(\lambda a_x,(1-\lambda)b_y\). Let r be its expected cost. Reveal flag 0 for a kept draw, or its side for a removed draw. All conditional supports after the flag are real homogeneous: kept labels by removal of conflicts, removed labels because their side is known. Conditional log-sum against any mixed optimal sign price bounds the entropy saving \(\Delta\) by this flag entropy, at most \(h(r)+r\log2\). More explicitly the entropy before flag is \(h(\lambda)-\sum_i\lambda_iE_{\rho_i}\log w_i'\); after flag it is no larger than \(-E_\rho\log w_0\). The flag entropy is their difference since it is determined by the draw and packets. Trivially \(r\le\min(\lambda,1-\lambda)\).

At the exact native minimizing cut let \(e_A,e_B\) be its actual exceptional unary fractions and let d be its crossing native price integral under the ORIGINAL unimproved old priors, so \(e_A+e_B+Ld=m\). Cover all exceptions (mean cost \(\le k(e_A+e_B)\)). Also cover local prices \(w'_i<c w_{\rm old}\), whose expectation is at most c by old feasibility and matched local optimal packet law. On remaining true crossings choose the cheaper actual charged endpoint, costing in expectation at most \(k d/c\): divide \(\min(\lambda a,(1-\lambda)b)\) by \(ab\) and use \(\max(a,b)\ge c\max(w_{{\rm old},x},w_{{\rm old},y})\). Thus \(r\le k(m-Ld)+2\sqrt{k d}\) after optimizing \(c>0\). Optimize \(0\le d\le m/L\) for the stated bounds. This construction uses auxiliary local charges only to represent the entropy saving; all actual native arc costs are the original ones. A three-label physical example in the audit attains the logarithmic order, not a full asymptotic counterexample.


## 14. Explicit thin-window constants and exact adaptive quantifiers

For §11 assume an actual ordinary/native law on the disputed interface of mass \(m_0\in(0,1]\) and cap \(L_o\nu\eta_0\). As there, let h bound the old receiver cut widths away from 0,1, \(\gamma\) control sum-of-widths balance, and \(h_0\) lower-bound old bank masses. Define
\[
 c=2h/(3-h),\quad a=\frac{h}{32(1+\log(4L_o/m_0))},\quad
 T_0=\frac{m_0c^2}{4096},\quad \delta_0=aT_0/8,\quad
 A(u)=(1-t)e^{-\xi}(h_0u)^t .
\]
If \(\gamma\le\delta_0\) and \(A(\delta_0)\ge2(1-A(c/8))\), then
\[
 v_*\ge(aT_0)^2/304.                                           \tag{51.15}
\]
Old Lorentz packet separation of R50 §11 gives exact weighted unaries \(a_T\mu_T\) on every true T, \(a_T=(1-t)B_0\mu(T)^t\). Hence for native correct pairs between U,V of relative widths u,v, match independent whole packets: total mass at least \(a_U+a_V-1\), pair cap \(a_Ua_V\mu_U\mu_V/\max w\). Thus original \(c_0(U,V)\ge uv[(a_U+a_V-1)/(a_Ua_V)]_+\). For the stated widths \(\ge\delta_0\) and one \(\ge c/8\), the hypothesis gives ratio at least \(1/2\); the Hall threshold from §11 holds with \(k_0=\delta_0/8\). If its destructive cost \(D_{\rm cut}<T_0\), the actual retained ordinary flow has mass \(\ge m_0/2\), the good receiver restriction loses at most \(c/2\), and its code information \(\le\log(2L_o/m_0)\). Use (51.1) with \(\delta=a\) to obtain X width at least \(m_0c/128\) and Y width at least \(c/8\), using \(e^{-(12a/h)\log(2L_o/m_0)}\ge1/2\). Both widths pass the ratio test. Their true removed native cost is at least \(m_0c^2/2048=2T_0\), contradiction. Therefore \(D_{\rm cut}\ge T_0\); (51.12) with \(L=8/\delta_0\) and balance \(\gamma\le\delta_0\) yields (51.15). For fixed macro h,h0, \(\gamma=0\), old sparse plus with original raw positive density \(\gtrsim p^{-1-E}\), \(E<1\), and \(t\log p\sim\log(1/t)\), these hypotheses give \(v_*\gtrsim p^{-2E}/(1+\log p)^2\) by using the automatic true ordinary receipt. This is a fixed-window polynomial result for the disputed full interface and family; the supply on arbitrary thin banks is still not proved.

For §10 the one-stage power-scale converse is also exact. On the *reached* outside law let \(W=E_p\max_{\Pi_p\ \mathrm{native}} E_{z|p}\Pi_p(R_{p,z})\). If \(W\ge v>0\), some context subset of mass at least \(v/(2-v)\) sees its actual optimal reusable law giving mass \(\ge v/2\) inside the true box. Restrict on it and normalize the actual box portions (scale their sublaws to common \(v/2\)). Their forward conditional leakage is at most \(\log(2/v)\) by comparison to \(\Pi_p/|\Pi_p|\): on each such box the conditional divergence is \(\log(|\Pi_p|/\Pi_p(R))\), and information is at most the average divergence to any same-p reference. Conversely, if a subset of probability \(\eta_1\) has genuine box laws of mass b and actual conditional leakage \(\le I_1\), the conditional mixture and replay prove \(W\ge\eta_1 b e^{-I_1}\). Thus polynomial receipt is equivalent to *some polynomial actual fraction of contexts* admitting such affordable original native choices. Tests on every hypothetical rectangle, or individual pairwise feasible marginal choices, are not equivalent to this forward condition.


## 15. Entropy-free merging with one future-dependent arm

At the same fixed actual past p, suppose true requested sections have the form \(S_z\times T_p\); only the first arm depends on future z. For each such actual section supply an internal native subflow of uniform mass b with both original unary caps and the same original full cap. Mix them using the ACTUAL selector law, calling the result \(\Pi\). It is one native law, not an independence assumption. With \(f(x)=\Pr_z[x\in S_z]\), the past-frozen second-side support gives
\[
 E_z\Pi(S_z\times T_p)=\int f\,d\Pi_X
 \ge \int (d\Pi_X/d\nu)^2\,d\nu \ge b^2.                       \tag{51.16}
\]
Indeed each local first marginal is at most \(\nu|_{S_z}\), so \(f\ge d\Pi_X/d\nu\). If the actual second side is \(T_z\) but all local reference receipts are supported on \(T_p\), count a penalty at most \(\int\Pr_z(y\notin T_z)\,d\Pi_Y\) for the actual lost pairs; it is bounded by the averaged old missing width if \(\Pi_Y\le\eta_0\). More than two block roles work the same way when exactly one future-dependent coordinate is left and all others have genuinely fixed old tested stocks. This directly feeds (51.11) using its equivalent averaged-success expression, with no information penalty and per-stage mass at least \(m b^2/2\) in the exact case. The still-concurrent two future-dependent positive arms are not priced by this argument. For a literal fixed H context into an old conditional bank, one required positive to an exposed label caps its physical width at \(1/(p\mu(\mathrm{bank}))\) in the original positive-sparse orientation. An all-negative section, paying collisions, instead has width at least \(1-h_H(1/p+M)/\mu(\mathrm{bank})\), where \(h_H=|H|\). Hence balanced medium cuts as in §§1–3 are not automatically the sections of a fixed H, although they may arise from minimax cuts or physically narrow banks.


## 16. No raw-density assumption in the moderate ORIGINAL price-entropy window

The same explicit lower bound in (51.15) can be triggered by actual old prices alone. On the macro disputed interface, with canonical native \(c_0\), use R50 Lorentz packets with exact weighted unaries \(a_A\nu,a_B\eta_0\) to produce a true native matching sublaw of mass \(m_0\ge a_A+a_B-1=1-O_{h_0}(t)\). Its pair cap is at most \(c_0\). No ordinary cap or raw density bound is needed. Write
\[
 J_w=\min\{E_\nu\log(1/w_x),E_{\eta_0}\log(1/w_y)\}.
\]
If the actual mincut cost in (51.12) is below \(T_0=m_0c^2/4096\), the retained \(m\ge m_0/2\) has \(\mathcal J\) in (51.1) bounded by \(\log(2/m_0)+2J_w/m_0\): use (51.4) and the old unaries, since \(\log(1/\max w)\le\log(1/w_x)\) and similarly at y. Choose
\[
 a=\frac{h}{32(1+\log(2/m_0)+2J_w/m_0)},\qquad \delta_0=aT_0/8 .
\]
Then the same constants proof of (51.15) applies: \(e^{-12a\mathcal J/h}\ge1/2\), the real X,Y have the required widths, and the original Hall lower bound is tested on the same erased native arcs. Consequently in the exactly balanced macro window, \(t\log p\sim\log(1/t)\), one has \(v_*\gtrsim_{h,h_0}(1+J_w)^{-2}\) whenever the quantitative conditions \(\gamma\le\delta_0,\ A(\delta_0)\ge2(1-A(c/8))\) hold. In particular for each fixed \(E<1\), \(J_w\le p^E\) suffices for all sufficiently late members. Actual full original stationarity gives
\(E_\mu[\log(1/u)+\log(1/v)]=sH(\mu)+\xi\log p-\eta\).
Hence \(sH(\mu)+\xi\log p\le p^E\) is a global sufficient check in this specific regime, because the two real banks have bounded old masses. Conversely superpolynomial failure in this window requires BOTH disputed-bank consumed-price log means beyond \(p^E\) for every fixed \(E<1\). Extreme original entropy/high-price debt and narrow or unbalanced prescribed interfaces are not ruled out; no comparison of a low log-price on a different bank pays the receipt.

The cheap-witness dichotomy (51.13) can also require the large homogeneous set to have vertices on BOTH banks. Put \(\alpha+\beta-1-Cm_L^{\rm ord}=\eta_1>0\). The high-price part of either packet, \(w>1/L\), against the whole opposite packet gives already ordinary-capped flow, so each low-price packet has original expected income at least \(\eta_1\) (use the same C scaling). Thin its labels by \(Lw_x\), all now charged \(1/L\). Each resulting count \(N_i\) has \(E N_i\ge L\eta_1,\ E N_i^2\le L+L^2\) by independent thinning of a witness of weight at most one. Two independent packets therefore both have counts \(\ge L\eta_1/2\) with probability at least \(\eta_1^4/64\) by Paley–Zygmund. The actual minimum crossing cover size \(K\) has \(E K/L\le C m_L^{\rm ord}\), by the same real matching projected to the old cap. If \(Cm_L^{\rm ord}<\eta_1^5/256\), Markov leaves positive probability of both counts and \(K<L\eta_1/4\). Remove that real cover: at least \(L\eta_1/4\) original old-cheap vertices remain on each side, simultaneously homogeneous. Again a power of p is not automatically a power of n.


**Quantile consequence.** The previous implication is not just a mean dominated by a few ultra-rare labels. In that same hard macro balanced regime, if an actual stock of fixed positive old unilateral mass has \(\log(1/w)\le p^E\) for any fixed \(E<1\), restrict the near-unit old Lorentz matching to that stock. It retains constant true mass (its original unary deficit is \(O(t)\)) and its ordinary cap is at most \(\exp(p^E)\) on the original bank product. Apply (51.15) directly; both banks remain the original macro banks. Consequently a superpolynomial failure requires, on EACH disputed bank, old mass with \(\log(1/w)\le p^E\) tending to zero for every \(E<1\). Using the actual old singleton price floor \(w_x\ge e^{-\xi}p^{-\xi}\mu_x^s\), this means that outside \(o(1)\) old mass the original atoms themselves satisfy \(\log(1/\mu_x)\ge[p^E-\xi(1+\log p)]/s\). This forces a real atom/old-price obstruction on the correct banks; it does not exclude it on an arbitrarily high-entropy original owner.


## 17. Three additional auditable same-cut interfaces

**Measured local saving buys AN ORDINARY receipt or large homogeneous cardinality.** For the fixed disjoint A,B use \(\Delta=h(\lambda)-K\) of (51.10) and let \(k_*\) be maximum consumed-sign homogeneous cardinality on the genuine \(A\cup B\). The true native-plus-ordinary \(m_L^{\rm ord}\) of (51.13) now satisfies
\[
 m_L^{\rm ord}\ge\frac{e^2[\Delta]_+^4}{64(2+k_*/L)},\quad L\ge1. \tag{51.17}
\]
To see this use the actual local optimum packets of (44.9) with local price \(w'\), mixed optimum \(w_0\), clip small \(w'<c w_{\rm old}\), charge \(q=\min(w_0,Rw')\), where \(0<c\le1,\ R>0\). Original weighted unaries \(\le R\) times the local old priors and sum of mean charged incomes \(\ge \exp(\Delta-1/(eR))-2Rc\) follow exactly as in R44.9. Put \(C=R/c,\ \ell=R^2/(CL)=Rc/L\). Floor to \(\widetilde q=\max(q,\ell)\) and thin each actual label with probability \(q/\widetilde q\). Each expected matching entry after division by C is ordinary capped at L, and old native capped: before division, its charge bound from the price ratios is \(q_xq_y/(\max(\widetilde q_x,\widetilde q_y) w'_xw'_y)\le R/\max(w'_x,w'_y)\le (R/c)/\max(w_{{\rm old},x},w_{{\rm old},y})\). Both unaries after scaling are within the old priors. Since \(q\le w_0\) feasible on this actual mixed support, any original homogeneous packet has \(\widetilde q\)-weight at most \(1+k_*\ell\). Hence
\(e^{\Delta-1/(eR)}-1\le R[(2+k_*/L)c+m_L^{\rm ord}/c]\).
Use \(\log(1+y)\le y\), set \(c=\sqrt{m_L^{\rm ord}/(2+k_*/L)}\le1\), and optimize R (use limits at zero). This proves (51.17). It uses measured original R44 saving on the actually relevant cut; a receipt via common ballast cannot enter its proof. If there are old-log-optimal overlapping posterior banks, the entropy credit is \(I(\text{side};X)\), not \(h(\lambda)\); a receipt on their whole overlap-aware support still gives no credit on the two nonoverlapping exclusive pieces. The Paley ballast certificate in the audit makes this last limitation exact.

**Both diagonals, pooled covariance rather than individual posterior widths.** Under §9's actual endpoint history, normalize its true \(\Lambda_0\) to probability and put \(G(b,d)=E_{\Lambda_0}[(P_z(b)/\rho_b)(Q_z(d)/\sigma_d)]\). This is only the density of the proposal on B,D (not a claim the sign is right). The actual supported matching current from §9 has pooled BD cap \(R^2G\,\rho\sigma/\max w\). For any \(L\ge1\), form the true high table \(\{G>L\}\cap\{\text{correct BD}\}\). At each z let \(k_z\) be the actual weighted bipartite vertex-cover cost of that table with charges \(P_z,Q_z\). Its deleted current mass is at most \(R k_z\) by its real unary caps. Thus the same physical six-sign mass, after scaling, is at least \(E[(m_z-Rk_z)_+]/(R^2 L)\) for standard unit BD cap (with the cap multiplier adjustment if needed). This does not require either individual conditional KL to be small: real history \(z=(i,j)\) with independent i,j, \(P_z=\delta_i,Q_z=\delta_j\), has density \(G\equiv1\) even if both conditional KLs grow. If \(U:f\mapsto E_{P_z}f\), \(V:g\mapsto E_{Q_z}g\) on centered old spaces, then \(\|G-1\|_2^2=\|U^*V\|_{\rm HS}^2\), assuming the exact averaged old marginals: both sides are the same centered bilinear kernel under the old product. Therefore real shared-correlation-tail control can buy both diagonals; bounding the two separate variances does not certify it on the required histories.

**An alternative true complexity threshold, without a starting receipt.** Keep §11's augmented native separation and its balanced and macroscopic hypotheses. Suppose the actual row code family on an original A-stock of fixed positive relative mass has VC dimension q, measured on the genuine rectangle test index set. For the finite row codes take a maximal \(>2a\)-separated set in their \(\Lambda\)-Hamming metric. Its cardinality k has \(\log k\le2q\log(3e/a)\) for \(q\ge1,0<a<1/12\): \(O(\log k/a)\) iid true test indices distinguish all k by union bound; Sauer gives \(\log k/q\le\log(3e\log k/(a q))\) when the number sampled is at least q, and \(\log b\le b/2\) otherwise or on solving that inequality. A zero-dimension family has one row code. Use these centers, uniform priority and random radius of §2 (centers may be row codes). Every retained row on that stock has a center within \(2a\), enough for the inner ball. The same sliding-integral proof gives padding \(\ge k^{-12a/h}\) without any ordinary mass or degree hypothesis. Every center ball has the old receiver outside-mass bound by balanced true receiver widths. Fair-color separation and actual native invoice now gives the calculation of §14 with \(m_0\) replaced in the physical X-width estimate by a true constant fraction of that A-stock. Choosing \(a\asymp_h [1+q\log(2+q)]^{-1}\) and \(\delta_0\) a fixed small multiple of a (depending on actual macro widths and h), it yields \(v_*\gtrsim[1+q\log(2+q)]^{-2}\) in the thermal regime of §16 when \(q\le p^E\) with \(E<1\) and exact balance. Constants can be decreased to guarantee padding at least 1/2, \(a<h/24\), and preserve a constant fraction of the stock after cut exclusions. Thus any superpolynomial failure there forces large VC dimension on every macro physical row stock as well as very small original prices. This conclusion says nothing about extracting actual all-word neighborhoods or bounding this measured VC dimension from arbitrary H-freeness.

## 18. Integration and exact limits

The above results address different parts of the sought chain. Inequalities (51.1)–(51.4) force a physical paid-cut certificate or large old price/code information on THAT disputed interface. Inequalities (51.5)–(51.7) lower-bound an actual same-cut receipt when the original score and native projection data certify slack. They do not prove that the asymptotic original optimizer forces either low information or a strict score surplus on the same arbitrarily thin banks. Dot-1 R43 and R44 can supply a real common receiver in their conditioned windows only, and the extra foreign signs still have to be tested.

After a genuinely paid receipt, one must retain both diagonal predicates on one square: Round 50 grouped rounding and the actual completion masks still apply. For arbitrary H the old joint projection budgets, the exact cross-sign conditions, and collision tests must be closed on ONE law; neither the ordinary law of unrelated labels, nor finite exact pair agreement, gives it. No unconditional general exponent follows.
