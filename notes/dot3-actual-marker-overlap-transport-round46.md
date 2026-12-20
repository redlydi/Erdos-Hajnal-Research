# Transfer the code-shadow bound to ALL actual guard labels

**PARTIAL.** The conclusion concerns the true overlap relation on the complete old conditional marker banks, not only the selected indices of one random probe. It addresses missing contact between the rank argument and the real external banks. The remaining deterministic/strongly aligned phase is explicit.

## 1. Assumptions

Use the unliftable exact J-product, independent missed roles and arbitrary prescribed demands of [the strict-overlap code-shadow proof](dot3-strict-overlap-code-rank-and-moment-round46.md#6-stronger-arbitrary-mask-bound-via-a-tight-tree-and-its-actual-shadow). True old D mass W and q actual guard banks \(B_i\) carry old conditionals \(\rho_i=\mu|B_i\). For all x∈D, its real hit fractions are in \([d_i,2d_i]\), \(d_i\ge p^{-C}\), as obtained by true dyadic bins. No assumption of independence between its hit vectors. In true tuples of markers put
\[
 Z(\mathbf a)=\mu(D\cap \bigcap_{i=1}^{q}N(a_i)),\qquad
 R_\tau=\{\mathbf a\in\textstyle\prod_i B_i : Z(\mathbf a)\ge \tau\},
\]
for a fixed inverse-power width τ. The OLD product marker prior is \(\rho^\times=\bigotimes_i\rho_i\). For a real subfamily \(\mathcal F\subset R_\tau\), write \(\partial_i\mathcal F\) for its genuine projections forgetting coordinate i, and \(\rho_{-i}\) for the corresponding old product prior. The set \(R_\tau\) is a high positive-overlap relation, not the desired signed lift itself.

## 2. Rank puts a capacity on the true projection relation

Let \(b_\tau=(1-s)K(c_q\tau)^s=p^{-o(1)}\) with constant \(c_q>0\). There is a fixed \(C_J\) such that, if the lift is absent, EVERY actual subfamily \(\mathcal F\subset R_\tau\) satisfies
\[
       \rho^\times(\mathcal F)
        \ \le\ \frac{C_J}{b_\tau}
                    \sum_{i=1}^{q}d_i\,\rho_{-i}(\partial_i\mathcal F).       \tag{1}
\]
This includes arbitrarily sparse, nonrectangular subrelations on real marker labels.

Take \(m_i=\max(1,\lfloor(8d_i)^{-1}\rfloor)\) IID actual markers in each bank, independently across banks. Conditionally on the fixed entries of one tuple of OCCURRENCE indices being equal to \(\mathbf a\in\mathcal F\), for every x in their genuine common D-neighborhood the probability that none of the other actual draws hits it is ≥\(c_q>0\): in bank i the union loss is at most \((m_i-1)2d_i\le1/4\), and banks are independent. If the true one-hit physical cell of these indices is \(C\), then \(\mathbf E[\mu(C)\mid\mathbf a]\ge c_q Z(\mathbf a)\) and \(\mu(C)\le Z(\mathbf a)\). Hence \(\Pr(\mu(C)\ge c_q\tau/2\mid\mathbf a)\ge c_q/2\). This validates a physical wide cell even if there are repeats in some lists; impossible repeated hits simply do not pass the one-hit test.

For EACH draw, apply old rank bound (7) of the code-shadow result to the cells with \(\mu(C)\ge c_q\tau/2\) and actual marker-label tuple in \(\mathcal F\). Their expected-rank weights are ≥\(b_\tau\). Every actual shadow face of them has its projected marker tuple in \(\partial_i\mathcal F\); it need not be realized by any other labels. The expected number of index faces whose marker tuples belong to that projection is exactly \(\prod_{j\ne i}m_j\,\rho_{-i}(\partial_i\mathcal F)\), since this count uses linearity and independence only across the different lists for that one face. Thus
\[
 c ( \textstyle\prod_i m_i)\rho^\times(\mathcal F)
   \le \frac{C_J}{b_\tau}\sum_i(\textstyle\prod_{j\ne i}m_j)
                                     \rho_{-i}(\partial_i\mathcal F).
\]
Divide and use \(1/m_i\le C d_i\). This is (1); no simultaneous matching of labels or conditioning transfer is hidden.

**Actual capacitated shadow allocation.** Make each tuple \(\mathbf a\in R_\tau\) a supply vertex of mass \(\prod_i\rho_i(a_i)\), with allowed destinations exactly its q REAL shadow faces. A face on side i has capacity \(C_Jd_i\rho_{-i}(\mathbf a_{-i})/b_\tau\). Equation (1) is precisely the weighted Hall cut inequality for the finite network, so every supply can be allocated. Choosing for each tuple one face receiving at least 1/q of its actual flow gives a deterministic orientation to a missed coordinate with the following pointwise consequence: for each fixed old \((q-1)\)-tuple, the total conditional bank mass of oriented extensions in its remaining coordinate i is ≤\(q C_J d_i/b_\tau\). For two coordinates this is an actual orientation of the high-codegree graph on the two true marker banks with outgoing conditional mass controlled at every original marker. Unlike a peeling of selected probe cells, it applies to the complete physical relation and to every real subfamily.

## 3. Simultaneous alignment and the still-unpaid width

For the common-row experiment choose the SAME physical x from \(\mu|D\); select markers independently only conditional on that x, with each using its actual positive \(\rho_i\)-fiber. The joint marginal of the marker tuple under this experiment has density within fixed factors \(Z(\mathbf a)/(W\prod_i d_i)\) relative to \(\rho^\times\). In particular the chance of tuple outside \(R_\tau\) is at most \(\tau/(W\prod d_i)\). Thus for suitably small but still fixed-power τ, almost all genuine common-row tuples are routed by the actual orientation above. Their last coordinate lies in a stock of small measure \(p^{o(1)}d_i\) determined by the other actual marker labels. This is a true relation on the FULL p-wide guard banks, not a determinism postulated on selected probe INDICES.

What this does not establish is that the actual D-neighborhood of a broad set of guard markers is contained in the neighborhood of one marker up to \(o(u_x)\) row-relative error. A high-overlap stock may provide only a subpower fraction of each marker's neighborhood, while contributing to many different physical orientations. The \(\rho_{-i}\)-capacity in (1) is an old MARKER-product measure, not a bound for the union of their actual donor neighborhoods or a paid edge edit. Consequently we cannot yet apply the original entropy-to-rank bridge to a whole cluster. No Lean compilation or general proof.


## 4. Convert genuine code entropy into an actual old-rank descent

Here is a precise bridge through—not in place of—the missing information inequality. For an actual tested cell C and exponent \(s<\theta<1\), put
\[
  \gamma_C=\min_{\emptyset\ne W\subset C}
          \frac{\alpha_u(W)}{(\mu(W)/\mu(C))^\theta}.
\]
It is a finite minimum over true labels. The equalized true stable packet law on C can supply weighted inclusions
\((1-\theta)\gamma_C\,\mu_x/\mu(C)\): threshold any nonnegative price, use the displayed floor, and integrate \(a^{-\theta}\) on \(0<a<1\), exactly as for the original packet lemma. Hence the no-lift rank payment of (7) remains valid with \(b_C=(1-\theta)\gamma_C\), with no presumption that the restricted weights optimize C. The weak-edge deletion still uses the original atom cap as before, since all initial cell widths are fixed-power and \(b_C\le1\).

Let W be the total old mass of the real tested cells, \(\pi_C=\mu(C)/W\) their actual partition law, and \(P=|\partial\mathcal E|\) their REAL shadow. Then under no lift
\[
 \sum_C \pi_C\log\gamma_C
       \le \log(C_J P/(1-\theta))-H(\pi).                     \tag{2}
\]
This is log-sum against the actual positive weights \(\gamma_C\), not an entropy optimization that would change the owner. For each C take a genuine minimizer \(T_C\) for \(\gamma_C\). Since \(\omega_v(T_C)\le1\), the rank potential from Dot-2 gives
\[
 \begin{split}
 E(G)-E(T_C)
   &= -\log P_{\rm rank}(T_C)+s\log\mu(T_C)\\
   &\ge -\log\gamma_C+s\log\mu(C)
                   +(\theta-s)\log(\mu(C)/\mu(T_C)).
 \end{split}
\]
In particular some ACTUAL minimizer \(T_C\) satisfies
\[
   E(G)-E(T_C)\ \ge\ (1-s)H(\pi)-\log(C_J P/(1-\theta))+s\log W.          \tag{3}
\]
And it still has replay room: original inheritance and \(\gamma_C\le1\) give \(\mu(T_C)\ge(K\mu(C)^\theta)^{1/(\theta-s)}\). For \(\theta=2s\) and fixed-power initial widths this is at least \(e^{-\xi/s}p^{-\xi/s}\mu(C)^2\), far above the original atom scale, with effective replay inverse degree \(p\mu(T_C)^{-\lambda}\le p^{O(1)}\). The rank inside this minimizer has NOT been transferred to another scope. If starting instead from a true exact local 2s rank-minimizer, normalize both true ranks there and use \(\theta=4s\); the same proof at relative widths gives an inner genuine cell of relative mass at least the square of its predecessor's relative mass, while the old potential debit still uses **s**, not 4s.

Equation (3) turns real excess code entropy above the actual shadow scale into a paid old-rank drop. It triggers a strict contradiction if its right side exceeds E(G), and otherwise can feed genuine local descent if the remaining energy is low enough. No method here establishes this earned excess for arbitrary J; in particular a deterministic coordinate layer can have \(H(\pi)\le\log P\), so the formula gives no fictitious improvement on that side. This specializes the principle of [Dot-2's entropy-to-old-rank bridge](https://github.com/redlydi/Erdos-Hajnal-Research/blob/e288ef7f60e5da1ecb2ccb834790ba717f05d9b9/notes/dot2-round27-entropy-to-actual-rank-descent.md) to actual neighboring-code cells (its own moment/bin proof is valid independently).

**A separate low-complexity exit, with an old-rank-relative condition.** Suppose a true decoder partitions actual source labels into classes C and each assigns a real stock \(W_C\) of old mass at most \(\ell\), with
\[
 {\mathbb E}_{x\sim\mu_C}
      \frac{\mu(N(x)\setminus W_C)}{u_x}\le\epsilon<1.
\]
Use any old equalized stable packet in C of expected rank b. The true closed neighborhood of that packet lies in \(W_C\), plus its own labels (μ-mass at most \(\mu(C)\)), plus the union of the actual residual deviations. Expected residual mass is at most \(\epsilon b\) by the true inclusion law. Exchange with the actual anticomplete complement and the original matched floor \(\alpha_u(Z)\ge\mu(Z)\) give
\((1-\epsilon)b\le \ell+\mu(C)\). In particular if \(\ell\) and \(\mu(C)\) are fixed inverse powers, a fixed-power class is impossible by the original inherited packet floor. For a common reference actual marker a, one may take \(W_C=N(a)\cup D^c\) when the decoder works on D; its μ-width is at most \(y+1-\mu(D)\). The hypothesis charges true relative old \(\mu/u\) leakage, not just an old-product density on guard labels. This identifies a second precise route from genuine profile alignment to contradiction. No assertion that high overlap implies this containment, and no reuse of separate class gains without their actual rank calculation.


## 5. Why modular or matching-only connectors cannot close a prime lift

The substitution argument in the [literal obstruction note](dot3-polarity-full-grid-unliftable-fixture-round46.md#2-globally-no-negative-relaxed-p_5-lift) has a useful general consequence. For ANY prime J with no isolated or universal role, every \(2|J|+1\)-vertex negative relaxed lift of J is itself PRIME, irrespective of how its free bits are filled. Indeed if a proper module contains ≥2 default vertices, it must contain all defaults by primeness of J; the requested mixed bits to the other defaults then force all replacements into the module and finally the apex (which sees exactly the replacements among these pairs). If a module contains ≤1 default, a third default distinguishes any two replacements because J has no twins. The apex distinguishes a default and a replacement. A module with the apex and a default would make that default isolated among the other defaults; a module with the apex and a replacement would make that replacement miss all other default roles. Neither is allowed. Hence only trivial modules remain. In particular closure under arbitrary true substitutions in an old construction is not enough to create these new lifts.

There is an independent cut obstruction. If \(J\) has no nontrivial matching cut and has minimum degree at least 2, its relaxed lift has no matching cut. In a supposed matching cut all defaults lie in one side (restriction to their true induced J); any replacement on the other side has at least two required positive links to those true defaults. Thus all replacements also lie on the default side. The apex cannot be left alone across the partition because it has all the replacement links. Likewise every vertex of such a lift has minimum degree at least 3. Consequently connectors made solely from new transit vertices of degree ≤2, or exact cross-products whose only inter-piece edges are independent matching rungs, cannot yield the needed lift across the pieces. This covers many dense prime index targets; it is not a classification of all H. It makes precise why a joint record on repeated PHYSICAL ports is necessary, rather than a theorem about more numerous independent port incidences or paths.


## 6. Near-full donor branch: the two exclusive wings are real and contain motifs

Here is a partial bridge from the actual guard-redundancy result in [Dot-2's handoff](https://github.com/redlydi/Erdos-Hajnal-Research/blob/90728a2efeb56e2069942a79cc86885b3c6b2065/notes/dot2-round28-handoff-strict-overlap-and-erasure.md) to NEGATIVE bits. It needs one genuinely near-full original donor domain, not merely a fixed-power donor class. Assume \(1-\mu(D)\le p^{-a_0}\) for fixed \(a_0>0\). Fix any r true disjoint p-wide guard banks with per-row actual hit fractions ≥\(p^{-C}\) on D, r fixed, and choose actual guards by the old-prior common-row law: first \(Y\sim\mu|D\), then each guard independently from its own original conditional bank restricted to true neighbors of that SAME Y. For almost every such tuple of guards, every singleton-exclusive wing
\[
  W_i=D\cap N(a_i)\setminus\bigcup_{j\ne i}N(a_j)
\]
has original mass **at least** \(\epsilon u_{a_i}\), for any fixed \(0<\epsilon<1\). Their full common-positive intersection is p-wide with probability \(1-o(1)\). Both statements concern the ordinary original stocks, not the conditional law of Y.

To see the exclusive claim, fix the other guards and let \(W_0=\bigcup_{j\ne i}N(a_j)\), of old mass ≤\(r y\) by the working cap. If C is the actual class of candidate markers a with \(\mu((N(a)\cap D)\setminus W_0)\le\epsilon u_a\), any stable packet I inside C has true closed neighborhood contained in \(D^c\cup W_0\cup I\) plus the union of its actual deviations. The matched exchange therefore gives on EVERY real \(C'\subset C\)
\[
       (1-\epsilon)\alpha_u(C')\le\mu(D^c)+r y+\mu(C').
\]
Choose fixed \(a<\min(a_0,1)\). If C had mass ≥\(p^{-a}\), tiny atoms allow \(C'\) of that order, contradicting original stable floor \(K\mu(C')^s=p^{-o(1)}\). Thus \(\mu(C)<p^{-a}\); apply the same bound to ALL of C and then its old stable floor to get \(\mu(C)=p^{-\Omega(1/s)}\), uniformly in the other actual guards. This is superpolynomially rare in the independent product of the old guard priors since their widths are p-wide. The common-row tuple law has density at most \(p^{Cr}/\mu(D)\) times its actual common-neighborhood width relative to that product (simply integrate the actual conditional hit probabilities). Thus it also gives negligible mass to failed singleton wings and to common width below a sufficiently small fixed inverse power. The law of Y was used only to sample the guards, and Y sees them all, so Y is NOT silently used as the missing negative-to-guards apex.

If all actual donor atoms in D are lighter than every relevant guard atom, each exclusive wing of width ≥\(\epsilon u_{a_i}\) in fact contains every fixed justified present motif: a true omitted-motif stock there has width ≤\(K^{-Q}\mu_{a_i}^{1-sQ}=o(u_{a_i})\) by the pointwise product floor and atom ceiling. The full common-positive stock contains those motifs by its p-wide width. For the first strict overlap, this gives the two TRUE exclusive wings and the common wing for the SAME two actual guards, even when the singleton-exclusive wings are atom-scale. This specifically rules out the exact or rank-relative containment of positive supports in this near-full donor branch; it is stronger than just a positive-width ratio persisting after erasure.

It STILL does not give one external apex missing both guards that touches all THREE of these now-existing physical wings simultaneously. The eligible x must be selected by a new guarded joint law; it is not the common-row Y used to choose the guard labels. Also a merely broad but not near-full class D does not control \(\mu(D^c)\) in the old exchange. These two hypotheses mark the remaining gap of this branch, not a proof of arbitrary H.

