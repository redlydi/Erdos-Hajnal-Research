# Dot-1 Round 55 — Geometric source receipts and a sharper literal rank replay

**PARTIAL for strict overlap.** Replace the worst flat packet bound by the exact *geometric* old income of each actual prepared source. This yields a new obstruction to the full visible-exempt failure cover, and a larger verified local-rank window. It does not show that these geometric incomes are large on every original planting. The genuine conditional arm obstruction and a receiver-cut test below delineate what remains.

## 1. Packed predecessor replay at the full atom horizon

Use the stabilized predecessor and scope of [Dot-2 LR](https://github.com/redlydi/Erdos-Hajnal-Research/blob/60f1b4f067d89c61d5db97b471f8be6434dab3e4/notes/dot2-round37-local-rank-boost.md) and [Dot-1 R54](https://github.com/redlydi/Erdos-Hajnal-Research/blob/bc4424fda6c526f1e57b1b48b0cc2b3503dd8ad4/proofs/dot1-round54-strict-overlap-boosted-native-cover.md). Thus the stabilized hereditary class is chosen before the original optimizer. It excludes \(H^+\) and has a true relative omission exponent \(\delta\in(0,1]\), coefficient c_F, for \(F=H^+-ij\) of order h≥2. Write \(d(T)=\log[\alpha_u(T)\omega_v(T)/(K\mu(T)^s)]\), \(D=d(T)/\xi\), \(\lambda=s/\xi\). All ranks and widths below are on literal subgraphs.

Here is a sharpened replay including the cutoff and finite horizon. Set \(\theta=1-\delta\) and take a fixed \(a_0>0\) much smaller than \(c_F2^{-\delta}\). Sample m true original iid labels from \(\mu_T\), and stop each signed replay when true residual relative mass is below \(a_0m^{-\theta}\). Even when \(\theta=0\) this is a genuine small constant cutoff, not the entire owner. Before stopping the original y floor and the relative rank monotonicity give both actual open-row floors \(\ge e^{-D}(a_0m^{-\theta})^\lambda\); the relative atom cap \(\mu(T)/M\ge m^{10h+20}\) rules out the atom term. A homogeneous witness can therefore have at most \(C e^D m^{\theta\lambda}\log m\) recorded members in that replay. For clarity, in a fixed sign expose an ordered list of actual sample indices and values declared to be the recorded members. Replay the deterministic maximum row tests on the original labels: when a recorded label is chosen delete that true closed row, otherwise delete only the tested label. Inconsistent lists can be discarded. This reproduces the residual of any actual homogeneous witness with that list. All other sample slots remain iid when bounding the probability of their lying in this fixed residual. A binomial tail for \(k=\lfloor(c_F2^{-\delta}/4)m^\delta\rfloor\) such unrecorded hits has probability at most \((e a_0m^\delta/k)^k\le e^{-c m^\delta}\). Counting all possible index lists costs at most \(\exp[C e^D m^{\theta\lambda}(\log m)^2]\) for both signs together. Take
\[
 m=\left\lceil
 \exp\left[\frac{D+4\log(D+2)+B_0}{\delta-\theta\lambda}\right]\right\rceil
\]
with fixed sufficiently large B_0 and late \(\lambda\). The list cost exponent is then a sufficiently small fraction of \(m^\delta\), uniformly in D. Duplicate probability is bounded by \(m^2 M/\mu(T)\). Thus with probability at least 1/2 both ranks of the actual m-sample are below \(c_F(m/2)^\delta\). Consequently EVERY induced subset of that sample with at least m/2 labels contains F. Greedily extracting disjoint actual F copies gives at least \(m/(2h)\), so ordered real F density in \(\mu_T^h\) is at least \((4h)^{-1}m^{-(h-1)}\). One valid ordering per copy suffices; no symmetry factor is needed.

Freeze a genuine pair-completion frame of h−2 labels. The product of its two actual candidate widths is at least the displayed density, since actual completing pairs are a subset of the product. Each candidate set has at least that width. Split their possible actual overlap into disjoint children while preserving at least one third of each width (split overlap near half; atoms are below the available margin). Every distinct cross pair is a true nonedge, since its positive sign would create \(H^+\). If the child widths relative to T are \(q_1,q_2\), their old stable ranks add to at most the parent stable rank, and each true clique rank is at most that of the parent. Therefore for at least one real child,
\[
 d_{\rm child}\le d(T)-\log(q_1^s+q_2^s)
       \le d(T)-\log2+(s/2)\log(1/(q_1q_2)).
\]
A large unbalanced rank child is not chosen by the smaller width alone. Even if the widths are very unequal, each individual log-width loss is bounded by \(\log(1/(q_1q_2))\). With \(C_\lambda=(h-1)/(2(\delta-\theta\lambda))\), this gives
\[
 d_{\rm child}\le(1+C_\lambda\lambda)d-\log2
                  +O_H\big(s\log(2+d/\xi)\big).
\]
Choose an explicit sufficiently large fixed coefficient in \(E_p=C_H s\log(2+1/s)\) bounding the last error and half the analogous log-width error times s when \(d\le D_*=(\log2-E_p)/(C_\lambda\lambda)\). This condition gives \(\log m=O_H(1/s)\) and true log-width loss at most \(2\log2/s\) per step. A fixed sufficiently large \(C_{\rm buf}\) pays the original maximum atom buffer for each of the
\[
 N(T)=\max\{0,\lfloor(s\log(\mu(T)/M)-C_{\rm buf})/(2\log2)\rfloor\}
\]
literal replays. If the starting d>D_* the next statement is trivial; otherwise each step stays ≤D_*. Solving the affine recurrence and using true last d≥0 gives
\[
 d(T)\ge D_*\,[1-(1+C_\lambda\lambda)^{-N(T)}].           \tag{55.1}
\]
In particular at \(\mu(T)\ge e^{-P/(2s)}\) one may take \(N=\lfloor P/(6\log2)\rfloor\) eventually. The boosted exponent now has leading \(2\delta\log2/((h-1)\lambda)\), with error \(O_H(1+\xi\log(2+1/s)+\lambda^{-1}e^{-c_H\lambda P})\). Apply the SAME R54 harmonic quantile integration with cutoff \(\min(1,A e^{-P/(2s)})\) for each final source \(\tau\le A\mu\). This improves the verified strict-overlap window at that final source exponent (if its resulting true incomes pay R54); it does not permit moving the optimizer to a different scale or choosing the hereditary class after its prices.

## 2. Geometry of the exact old source price

For any literal stock S and probability \(\rho\) there put
\[
 G^+(S,\rho)=\max_{u'\ {\rm stable\ feasible\ on}\ S}
                E_\rho\log(u'/u),\qquad \beta(S,\rho)=e^{-G^+(S,\rho)}.
\]
Use \(G^-,\gamma=e^{-G^-}\) for the corresponding old clique price v. This is an evaluation of the old proper variation, not a local transfer of an optimizer. By the fixed-prior logarithmic optimum, the old-inclusion vector \(r_a=u_a\Pr(a\in I)\) of the real saturated local packet satisfies \(D(\rho\Vert r)=G^+\). Conversely log-sum against any true old packet inclusion vector gives \(G^+\le D(\rho\Vert r)\). In particular \(\beta\ge b\) when a true old flat packet of income b exists.

**Exact trimming.** If \(\tilde\rho\le\rho\) has mass \(1-q>0\), on its genuine support S' and normalized prior \(\sigma\),
\[
 G^+(S',\sigma)\le \frac{G^+(S,\rho)+h(q)}{1-q}.          \tag{55.2}
\]
Restrict the actual packet to S'; log-sum applied to the discarded submeasure e, of mass q, yields \(\sum e\log(\rho/r)\ge q\log q\) since the old vector has mass at most one. Bound \(\tilde\rho\log(\tilde\rho/r)\) using \(\tilde\rho\le\rho\) and normalize. This proves (55.2) with no assumption that the price profile is flat. With polynomial-small q, standard \(b=p^{-o(1)}\) keeps the resulting change in geometric income negligible.

**Exact old-cut sum.** Let S_i with priors \(\rho_i\) be disjoint **actual** stocks (fixed finite number k). In the consumed sign let d be the sum of genuine conditional original native wrong-pair bills between all these stocks. Use \(G_i\) and \(\beta_i=e^{-G_i}\) in that sign. Then for d tending to zero,
\[
 \sum_i\beta_i\le \exp\big[O_k(\sqrt d\log(e/d))\big].    \tag{55.3}
\]
Here is a direct proof. Take independent actual optimal matched packets in the stocks, with local charges \(a_i(x)\) for the consumed sign. Given those packets, sample side with arbitrary \(\lambda_i\) and sample its real label by its local charge. This draws the original mixture of the stated priors. Delete all labels with local charge <c times their original price (expected draw cost ≤c, by old feasibility). Pay the true cross conflicts among remaining labels by choosing cheaper endpoints for the actual charges \(\lambda_i a_i(x)\); the expected extra cost is at most \((\max_i\lambda_i)d/c\), by the two actual inclusion identities and the inverse maximum local price. Given the packets, use a flag recording kept or the erased side; all conditional supports after the flag are homogeneous of the consumed sign. The conditional entropy before flag is \(H(\lambda)-\sum_i\lambda_iE_{\rho_i}\log a_i\). It drops by at most \(h(r)+r\log k\), \(r\le c+d/c\). Log-sum on the homogeneous supports upper-bounds their entropy by \(-E\log a_{\rm mix}(X)\) for the actual optimal price on the union. Rearrangement gives \(H(\lambda)+G_{\rm mix}-\sum_i\lambda_iG_i\le O_k(\sqrt d\log(e/d))\), with c chosen \(\sqrt d\). Since \(G_{\rm mix}\ge0\), optimize \(\lambda_i\propto\beta_i\). The exact two-stock version using its true mincut is [Dot-3 R51.14](https://github.com/redlydi/Erdos-Hajnal-Research/blob/948f48daaad9988293b57ec3ca74f38ea43248dd/proofs/dot3-round51-same-cut-receipt.md). Independence is between whole local witness draws on the given disjoint stocks, never between choices conditional on a common failed history. Do not mask an actual wrong edge and call d small.

**Consequence on R54's actual near-full cold cover.** Use the visible-exempt cover from [R54 §4](https://github.com/redlydi/Erdos-Hajnal-Research/blob/bc4424fda6c526f1e57b1b48b0cc2b3503dd8ad4/proofs/dot1-round54-strict-overlap-boosted-native-cover.md). Keep the original three prepared source priors \(\tau_i\) and denote their exact geometric stable incomes by \(\beta_i\). Put tiny receiver classes of width below \(p^{-D_0}\) into ONE actual remainder; all remaining classes are tested at their true conditional old mu prior. R54's genuine mincuts exclude only \(p^{-\Omega(1)}\) of each source and give raw native bills \(O(p^{-J}m)\). Normalize only by the actual retained source and target widths, choosing fixed \(J>D_0\) before preparation. Apply (55.2) and (55.3) to each true source–failure pair. Thus each surviving class has
\[
 G_{E_i}\ \ge\ -\log(1-\beta_i+O(p^{-\epsilon_0}))
\]
for some fixed \(\epsilon_0>0\); an impossible nonpositive upper bound on the reciprocal income already excludes that class. The old proper-score comparisons on the **one real partition** sum without repeating active mass. Exactly as in R54 this gives the necessary log-sum condition on these three measured geometric gains. Therefore if \(\sum_i (1-\beta_i+O(p^{-\epsilon_0}))^{1/t}<1-\text{slack}\) with slack dominating the actual hole entropy, then strict overlap holds. This can apply even when all certified flat lower incomes are too small. It does not estimate the three \(\beta_i\)'s merely from their old marginal masses.

The mixed-sign version is also an original test: on properly signed source pairs use (55.3) in the clique sign. On each same actual source \(S_i\) the full old score gives
\(\beta_i\gamma_i\ge e^{-B_{S_i}(\rho_i)}\) (R35 (2), same active vector, actual radius). Thus paid source clique coalitions bound sums of these reciprocal geometric quantities. This uses the genuine measured source values; ordinary approximate completeness alone does not control a native negative bill when original clique prices are tiny.

**A direct geometric packet on uniform cold rows.** Let \(X_a=u_a/u'_a\) at the local stable-log optimum. The actual saturated local packet has \(E_\rho X_a\le1\) by old feasibility and \(E_\rho\log X_a=\log\beta\). Independently thin it to old weighted inclusions \(\rho(a)\min(X_a,R)\), \(R>0\). Its income is at least \(\beta e^{-1/(eR)}\), since \(\log_+(x/R)\le x/(eR)\) and Jensen. Thus the original packet can be used after a true source trim of mass q (lose at most Rq old weight). On a literal disjoint receiver set E with each real old symmetric positive row into this retained source at most d against the old source prior, append it to an original maximum stable witness of E and pay every real cheaper-endpoint conflict. Exact conclusion:
\[
 1\ge \beta e^{-1/(eR)}-Rq+(1-Rd)\alpha_u(E).
\]
This simply specializes the geometric gate to a stronger pointwise scope. It cannot replace (55.3) when only a fixed-prior aggregate cut was measured.

**Binary sharpening of the two-stock flag cost.** For the two-stock version of (55.3), one can replace Dot-3's \(h(r)+r\log2\) by \(h(r)\), using the SAME actual minimum covers of the drawn packets and the same bounds on their expected cost r. For each realized pair, let \(s_A,s_B\) be the kept draw masses and \(r_A,r_B\) the removed side masses, with \(r_0=r_A+r_B\le\min(\lambda,1-\lambda)\) (covering an entire side is feasible). Mixed-price masses \(a,b,c,d\) on the four classes kept A, kept B, removed A, removed B obey \(a+b\le1,a+c\le1,b+d\le1\), since those three unions are real homogeneous sets. Group log-sum bounds the conditional log-density improvement by maximizing with \(c=1-a,d=1-b\). The unconstrained independent maxima \(a=s_A/\lambda,b=s_B/(1-\lambda)\) have sum at least one, so subject to \(a+b\le1\) the concave maximum lies on the boundary (zero masses by continuity). On that boundary the value is \(H_4(s_A,s_B,r_A,r_B)-h(s_A+r_B)\), the entropy of the removal bit conditional on the side bit flipped upon removal. It is at most \(h(r_0)\). Jensen gives \(h(r)\). Sharp example for the entropy step: two 2-label banks, no internal positive edges, and all cross positives except the kept-kept pair. Take prior \((1-r,r)\) on each, equally mix the banks, and old stable prices \(1/2\); the true weighted cover cost is r for \(r\le1/2\). The local prices are their priors and mixed log-optimal prices are \(1/2\) by the swapped-bank symmetry and the true stable constraints. The gain saving is exactly \(h(r)\). This checks the order without asserting that this finite graph is the full old optimizer.

## 3. Direct canonical one-arm cover, without choosing a first posterior

At one prepared product \(\tau_A\tau_B\) keep the original common-receiver bank W and its actual common Q_x. Consider genuine private candidate stocks \(Z_A,Z_B\) in the low-visibility domain, where each marker prior sees each relevant receiver/foreign leaf with probability <\(p^{-H}\). For x in W put
\[
 n_i(a,x)=\sum_{y\in Z_i\cap N(x)\cap N(a)}\mu_y/u_y,\qquad
 m_i(x)=E_{\tau_i}\,[1_{a\nsim x}\min(1,n_i(a,x))].
\]
If both \(m_i\ge k_0>0\) on a true stock of original width w, a direct global product restricted at one same apex works: on actual allowed two-positive branches give mass
\(\tau_i(a)\mu_y/[u_y\max(1,n_i(a,x))]\), reducing each arm to its actual common total \(k_0\) on that stock. Each marker unary at fixed x is \(\le\tau_i\), and each arm's full pointwise cap is exact. Multiply the two real conditionals at x (as sublaws), use actual \(\mu_x\), and attach its true Q_x. Before the final signs this has mass \(w k_0^2\). The unwanted foreign positives cost at most \(2k_0p^{-H}\); common q miss fees use its true original source unary and old receipt load, with precision E chosen first to pay the fixed widths. The true apex negatives are already imposed. No optional marker-pair sign is needed in the unsigned goal. After these filters all literal words are correct (and different words cannot share a donor). The R36 full original history and one-arm envelopes hold by construction, so inverse-polynomial remaining mass gives inverse-polynomial canonical J. Preparation exponents H,E must be compatible with the measured width and \(k_0\) in the actual experiment; changing H can change the cut.

Consequently failure yields, for suitable fixed inverse-power thresholds and compatible preparation, a genuine cover of W up to a small exceptional old width by \(m_A\) small or \(m_B\) small. This is **not** absence of a paid native positive cut. On an i-weak x (\(m_i(x)\le\epsilon^2,\ 0<\epsilon<1\)), the actual exceptional tag set \(E_x=\{a:a\nsim x,\ n_i(a,x)>\epsilon\}\) has \(\tau_i(E_x)\le\epsilon\). Outside it the entire allowed one-arm inverse-price fiber has width \(\le\epsilon\). In fact for the true old quantities
\[
 d_x(y)=\mu_y1_{xy+}/\max(u_x,u_y),\ \
 \kappa_y(a)=\tau_i(a)1_{ay+}/\max(u_a,u_y),\ \
 w(a,x,y)=\max(u_a,u_y)\max(u_x,u_y)/u_y
\]
the same x satisfies the exact weighted-union identity
\[
 \sum_{a\notin E_x,\ a\nsim x;\ y\in Z_i}
 d_x(y)\kappa_y(a)w(a,x,y)
 =\sum_{a\notin E_x,\ a\nsim x}\tau_i(a)n_i(a,x)
 \le\epsilon.
\]
This test involves legitimate weighted two-hop traces rather than arbitrary dual masks. Transferring it to an ordinary old native cut still requires actual control of the factor w (or of the rare actual tag sets). We have not proved that from the original optimizer.

There is also a literal local Hall consequence without any posterior nomination. For ANY genuine first flow \(\Gamma\) from \(\tau_i\) into \(Z_i\) with source unary at most \(\tau_i\), target unary at most its old mu, and original positive pair cap, one has
\[
  m_i(x)\ge \Gamma_{Z_i}(N(x)\cap Z_i)-\tau_i(N(x)).
\]
At every a the flow into that exact neighborhood is at most \(\tau_i(a)\min(1,n_i(a,x))\), since it pays both the source and each real pair; exclude a seeing x by its own unary. Therefore on an actual weak/invisible x, a true first maxflow into the LITERAL positive neighborhood in \(Z_i\) is at most \(\epsilon^2+p^{-H}\). Its actual local mincut can delete only that much original source and target mass and pays all retained first arcs. If an old first receipt was flat on some real donor stock \(D_i\subseteq Z_i\), it follows directly that \(\mu(D_i\cap N(x))\le(\epsilon^2+p^{-H})/\ell_i\). This is an ordinary neighborhood-width statement. Lifting it to a last native flow without losing an uncontrolled original inverse price would be extra, not a consequence of max-flow/min-cut.

**Two measured KL costs are enough for the canonical objective.** Strengthen the previous local mincut by testing source \(\tau_i\) restricted to actual tags \(a\nsim x\), with no renormalization. Its maximum is at most \(m_i(x)\) without a \(d_i(x)\) toll. At a weak x with \(m_i(x)\le\epsilon\) the literal mincut excludes source labels \(A_x\) of old \(\tau_i\)-mass \(\le\epsilon\), target labels of old mu mass \(\le\epsilon\), and bills the remaining true cut at \(\le\epsilon\). Add to the target exclusion the remaining neighbors y with \(\kappa_y(\{a:a\nsim x\}\setminus A_x)>\sqrt{\epsilon}\). The resulting actual \(B_x\) has \(\mu(B_x)\le \epsilon+\sqrt\epsilon\). Fix a normalized actual last-flow law P on (x,y) with original conditional donor tags attached at y, where their genuine envelope is \(K_y\le\kappa_y/\ell\). Apart from tag probability \(\sqrt\epsilon/\ell\) per weak x,y, every legal weak record now has either \(a\in A_x\) or \(y\in B_x\). Let \(\nu=\mu_W,\rho=\mu_{Z_i}\) be the actual old reference probabilities. Binary log-sum gives
\[
 P(\text{legal and weak})\le
 \frac{D(P_{AX}\Vert\tau_i\nu)+\log 2}{\log(1/\epsilon)}
 +\frac{D(P_{XY}\Vert\nu\rho)+\log 2}
             {\log(\mu(Z_i)/(\epsilon+\sqrt\epsilon))}
 +\sqrt\epsilon/\ell,                                  \tag{55.5}
\]
when the second denominator is positive. Both exceptional events use the true thresholds at the same x; no joint triple charge or conditional donor-information bound appears. In particular with two near-unit true last-flow loads on the SAME old x stock, genuinely small illegal \(a\sim x\) mass, and these two actual KL costs \(O(\log p)\) on each side, take a fixed large exponent in \(\epsilon=p^{-B}\). Then each actual weak class is small in \(\nu\) (a last unary deficit \(\delta\) costs at most \(\delta\) additional old mass), their good cores overlap, and the direct prior-product arm gate above proves polynomial canonical J. Preparation precision and donor-width exponents must be fixed compatibly. A near-unit native flow by itself does not bound its last-edge KL relative to the old ordinary product, so this is not a general closure proof.

A slightly sharper information-only variant does not need the mincut: above take \(A_x=\{a:a\nsim x,\ n_i(a,x)\ge1\}\), whose true prior mass is at most \(\epsilon\). On its legal complement \(\sum_y\mu_y\kappa_y(\{a:a\nsim x\}\setminus A_x)\le m_i(x)\) exactly. With any cutoff \(h_0>0\), take \(B_x=\{y\in Z_i\cap N(x):\kappa_y(\{a:a\nsim x\}\setminus A_x)>h_0\}\). Then the last term of (55.5) becomes \(h_0/\ell\) and its second denominator becomes \(\log(h_0\mu(Z_i)/\epsilon)\), when positive. This measures marginal information on one actual paid path, not independently fitted tag and donor laws.

## 4. Fractional failure choices: no random rounding is needed

On a literal near-full target T suppose each allowed choice i at x really is a failed source (actual individual native row below its threshold with the designated original surviving source). Use any probabilities \(p_i(x)\) supported on the actual allowed choices, and take \(w_i=\int_T p_i(x)\,d\mu(x)\), \(\rho_i=\mu p_i/w_i\) on their true supports. On the true remainder O use \(\mu_O\) and its width z. For each i define the actual scaled sparse-row envelope
\[
 R_i=\max\{p\max_x\mu_xp_i(x),\
        p\max_{v\in{\rm supp}\rho_i}\sum_{x\sim v}\mu_xp_i(x)\},
 \qquad R_O=p z y_O(\mu_O).
\]
Ignore empty posteriors. Then \(p y(\rho_i)\le R_i/w_i\) on the literal support, since these are real atom and positive-row masses. If each \(G_i\ge g_i\) on its actual posterior, old proper comparisons give
\[
 \eta+\sum_i w_i[g_i+\xi\log(w_i/R_i)]
       +z[G_O+\xi\log(z/R_O)]
 \le s\Big[H(w,z)-\int_T H(p_i(x))\,d\mu(x)\Big].        \tag{55.4}
\]
Indeed the disintegration has barycenter exactly the original \(\mu\), so the active term cancels, and the original relative entropy sum is exactly the displayed mutual information of actual color and label. Every pointwise first-failure price trial works unchanged on its actual posterior. For the geometric trial of §2 a pointwise small native sum against the SAME retained source also supplies the small cut for each \(\rho_i\); if only an aggregate old cut had been measured, its normalization must be rechecked before using it with this posterior. There is no change of optimizer.

For genuine r-fold failures, choose uniformly among a real r-element list of them at each x. Then \(R_i\le1/r\) (using the original maximum atom) and \(H(p_i(x))=\log r\). Since \(R_O\le1\), this gives \(\sum_i w_i g_i+\eta\le tH(w,z)-t(1-z)\log r\) (one may also retain \(zG_O\)). For a fixed number k of choices and negligible z, the leading required gain is \(t\log(k/r)\), not just an old worst-case partition toll. No Bernstein rounding is needed, and both the sparse-radius saving and conditional entropy saving are used. Low J alone does not give r≥2 true failures.

## 5. Physical singleton failures and a cold-cover swap diagnostic

In a genuinely doubly-invisible slice one can run the true first-receiver reserve separately for U,A,B and retain each actual flat receiver stock \(W_i\) with its own old law. Use as eligible cold colors at x only those j with \(x\notin W_j\); nonreceivers really have their final old first row below the greedy threshold. A large literal three-way intersection already closes by R53. Outside it and one actual remainder, let \(C_j\) be labels with exactly the single eligible color j. If the true ordinary positive cut \(C_j,W_j\) has inverse-polynomial mass, and the visibility/precision exponents were fixed sufficiently large for that mass, then it already pays canonical J:
* for j=A (respectively B), use x in \(C_j\), its genuine U-first receipt and one ordinary positive leaf in \(W_j\) with the missing private tag. The other private leaf is an ordinary positive neighbor of x inside \(C_j\), with its different genuinely available first tag. The exceptional old width of x with very small true internal degree into \(C_j\) can be made smaller than the measured cut mass by R35 (3), testing that exact low-row set; choose the degree threshold a sufficiently small fixed power. Thus the raw two-spoke volume is polynomial. Attach actual tag laws; integrate first source unaries to bound the wrong signs by \(p^{-H}\) times old receipt factors.
* for j=U use x in genuine \(W_U\) and two ordinary positive leaves in \(C_U\), each with the specified genuine available private tag. Cauchy on the actual raw crossing gives polynomial two-spoke volume. The common donor is drawn from the actual original Q_x, and both private tags projected under their true unaries. True distinct required words and negligible atom collisions suffice.

Neither statement charges two inverse prices in one arm because these new spokes are literal ordinary products. The stocks \(W_i\) here are first RECEIVERS, not merely available target domains. The empirical raw crossing needed above has not been forced.

There is an exact diagnostic for a partition \(E_j\) using only these allowed cold colors. With fixed actual uncovered remainder O of width z, choose such a partition minimizing the real functional
\[
 \Phi=\sum_j\big[p\int_{E_j^2}1_{xy+}\,d\mu(x)d\mu(y)-\mu(E_j)^2\big].
\]
Write \(r_j(x)=p\mu(N(x)\cap E_j)-\mu(E_j)\). If x currently has color i, moving it to any other actually allowed cold color j changes \(\Phi\) by \(2\mu_x(r_j-r_i-\mu_x)\). Thus a high assigned row \(r_i(x)>\delta\) is high in all its other cold colors. Since \(\sum_j r_j(x)\le z\), it forces some **actual warm color** with depletion \(r_j(x)\le-(\delta-z)/k\), k the number of sources. If no such high-row labels existed beyond true old width e, delete them to the one real remainder r=z+e. Actual remaining normalized radii obey \(p y_{E'_j}\le(\mu(E_j)+\delta)/\mu(E'_j)\) (atoms below \(\delta/p\)). Summing original scores, if every cold gain is at least g,
\[
 (1-r)g+\eta\le s\log(k+1)+\xi[e+k\delta+r\log(1/r)].
\]
In particular when \(g\gg s\), \(g/\xi\to0\), and the outside hole is negligible on this scale, choose \(\delta=g/(16k\xi)\). Failure forces \(\Omega((g/\xi)/\log(e\xi/g))\) old width of high assigned rows and therefore actual depletion on a warm color. This is a true physical certificate, not a proof that a RAW warm-to-missing crossing must exist, nor that the depleted color lies on a singleton-failure stock.

## 6. Status and scope

The remaining strict-overlap step is now to turn the actual low-geometric-income failure cover or weighted trace obstruction into a strict old-score violation or a paid same-apex history. Sufficient measured receiver radii/visibility or raw singleton bridges are not forced by the results above. No general strict-overlap, cyclic-consistency, or EH claim. No Lean execution.

Six existing Astra 6.2 MAX investigations continued. Independent lines audited the true replay, low-fiber projection caps, geometric source trim, sign-specific entropy mixing, and exact weighted posterior/cold-cover identities. As supplementary finite checks, 100,000 four-group entropy comparisons, 100,000 weighted child selections, and 2,000 local Hall-vs-fiber comparisons passed; none replaces its algebraic proof. Dot-3’s new [linked original cap result](https://github.com/redlydi/Erdos-Hajnal-Research/blob/90d03c5a06975b6a146f32bafeb4875d7f0ef580/notes/dot3-round52-handoff.md) addresses actual funded prefixes, not extraction of the currently missing history; no role is transferred from it.
