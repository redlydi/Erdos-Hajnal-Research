# Dot-1 Round 60 — Original-price transports escaping a shared label dictionary

**PARTIAL.** We exclude a common-row explanation of the failed three-wing test when it describes the *whole true inverse-price cut*, not merely the already chosen receipt. The conclusion is a capacitated transport on real old arcs that escapes all of the specified shared labels at once. This does not yet force the same tag and apex to satisfy every old arm cap.

Inputs: [Astra R35, (1)–(3)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/56fa40b5868f6d734115c2f08eca4e3cd4695d16/proofs/astra-round35-strict-overlap-full-optimization.md), [Dot-1 R59](dot1-round59-strict-overlap-paid-reroot-and-color-prefix.md), and the [R58 physical quotient audit](dot1-round58-strict-overlap-field-countertest-module-exclusion.md). All probabilities and prices below are original unless an actual rescaled subprior is explicitly specified.

## 1. Old witnesses on a dominated prior

Work on one finite original carrier with probability \(\mu\), stable prices \(u>0\), clique prices \(v>0\), and both full budgets at most one. For a fixed sign, \(w=u\) for stable witnesses and \(w=v\) for clique witnesses. A conflict is a true edge for stable witnesses, a true nonedge between distinct vertices for clique witnesses. Suppose the old hereditary rank in this sign is at least \(K\mu(S)^\theta\) on every nonempty real \(S\), with \(0<\theta<1\). This is available with \((K,\theta)=(e^{-\xi},t)\) from R35 (3), since \(p y_S\le 1/\mu(S)\) in the old sparse sign. One can instead use \((e^{-\xi}p^{-\xi},s)\) from that same inequality. Do not mix constants from the two floors.

If a true law \(\sigma\) satisfies \(\sigma\le\mu/D\), then there is a random actual witness \(I\) with \(w_x\Pr(x\in I)=B\sigma_x\), for \(B=(1-\theta)KD^\theta\). Indeed for every nonnegative test \(f\), the maximum weighted witness dominates \(KD^\theta \sup_{0<q\le1} q^\theta f^*(q)\), by restricting to an upper level set of \(f\). Integrating the upper bound on the decreasing \(\sigma\)-quantile \(f^*(q)\) proves domination of \(B\sum\sigma f\). The expected weight vectors form a compact downward-closed convex hull (randomly delete individual vertices to reduce a coordinate). Nonnegative separation proves the exact inclusion. Either floor can be used, or a smaller common \(B\) by mixing with the empty witness.

For two disjoint physical shores and laws \(\sigma,\tau\), independent such packets with expected weights \(B_1,B_2\) can be combined by deleting a cheaper endpoint of every true conflict, counting each deleted vertex once. Thus
\[
 \sum_{xy\ \mathrm{conflict}}\frac{\sigma_x\tau_y}{\max(w_x,w_y)}
 \ge \left[\,1-(B_1^{-1}-1)(B_2^{-1}-1)\,\right]_+ .
 \tag{60.1}
\]
The term comes from \(\Pr(x\in I,y\in J)\min(w_x,w_y)\); no conditional independence of previously nominated receipts is required.

## 2. Escape all labels on a single true inverse-price cut

Let \(X,Z\) be disjoint actual banks, with original widths \(b_X,b_Z>0\) and normalized old laws \(\nu=\mu_X\), \(\rho=\mu_Z\). Each vertex is assigned an arbitrary soft **joint** law of \(d\) code coordinates (a point mass is allowed). In computing the coefficients below, draw codes independently *at the two endpoints*; dependencies among coordinates of each code are allowed. Write \(e(x,z)\) for the probability that all \(d\) coordinates differ, and put
\[
 c(x,z)=e(x,z)\,\nu_x\rho_z\,{\bf1}_{xz\ {\rm conflict}}/\max(w_x,w_z).
\]
For coordinate \(j\), let \(a_{ji},b_{ji}\) be the two full marginal code profiles. Put \(\kappa=\sum_{j,i}a_{ji}b_{ji}\), a union-bound estimate, not the true joint collision probability. Fix \(\delta>0\) and set
\[
 B=(1-\theta)K(\min(b_X,b_Z)\delta)^\theta ,\qquad
 g=[1-(B^{-1}-1)^2]_+ .
\]
Then there is one real conflict subflow with capacities \(\nu,\rho,c\) and mass at least
\[
 \left[g\left(1-\kappa-2^{d+1}\delta\right)\right]_+ . \tag{60.2}
\]
In fact replace \(\kappa\) by the true product-prior probability of *any* shared code coordinate, if known. The source and sink capacities can in fact be reduced to the true allowed product marginals \(\nu_x\sum_z\rho_z e(x,z)\) and \(\rho_z\sum_x\nu_x e(x,z)\), respectively, with the same bound using the true collision probability. For deterministic labels this is an actual all-coordinate escape. For soft codes the flow can be lifted by disintegrating on the mark pairs conditioned on disagreement, without changing its physical endpoints or its bound by the preselected unmarked native capacity. This is not a joint law for additional guards.

**Proof.** Fix arbitrary real cut subsets \(X'\subseteq X,Z'\subseteq Z\) with masses \(a=\nu(X'), b=\rho(Z')\). Independently for each coordinate and label choose a fair bit; accept a code on \(X'\) when its labels all have bit zero, and on \(Z'\) when its labels all have bit one. The two retained laws are generally soft: use the acceptance probability at each physical vertex. Write \(a_T,b_T\) for their unnormalized masses. On any outcome with both at least \(\delta\), their normalized laws are dominated by \(\mu/(b_X\delta)\) and \(\mu/(b_Z\delta)\). By (60.1) the unnormalized retained true bill is at least \(g a_Tb_T\). For any pair of codes the two acceptance events have joint probability \(4^{-d}\) if they disagree in every coordinate, zero otherwise. Consequently the expected retained **true bill** is \(4^{-d}\sum_{X'\times Z'}c\), while \(4^d E(a_Tb_T)\) is the independent product mass of allowed code pairs on this cut. The expected product lost on bad outcomes is at most \(\delta(Ea_T+Eb_T)=2^{-d}\delta(a+b)\). On the cut the total product collision mass is bounded by the full \(\kappa\) (and by the full joint collision probability). This proves
\[
 \sum_{X'\times Z'}c\ge g[ab-\kappa-2^d\delta(a+b)].
\]
Use the finite source–\(X\)–\(Z\)–sink network with the stated capacities. A cut has capacity \(2-a-b+\sum_{X'\times Z'}c\) for corresponding survivor sets. Since \(2-a-b+g ab-g=(1-a)(1-gb)+(1-b)(1-g)\ge0\), each cut is at least the RHS of (60.2) before taking the positive part. For the stronger unaries, let \(E(A,B)=\sum_{A\times B}\nu_x\rho_z e(x,z)\). The proof before the collision bound gives \(\sum_{A\times B}c\ge g[E(A,B)-2^{d+1}\delta]\). The reduced-unary cut has capacity at least \(E(A^c,Z)+E(X,B^c)+gE(A,B)-g2^{d+1}\delta\), which is at least \(g[E(X,Z)-2^{d+1}\delta]\) by covering the allowed product pairs and \(0\le g\le1\). This gives both flow statements. \(\square\)

For \(b_X,b_Z\ge p^{-D}\), \(d\le L\log_2 p\) and \(\delta=p^{-D'}2^{-d}\) with fixed \(D'>0\), the width used in the witness floor is at worst \(p^{-D-D'-L}\). If \(t\log p=o(1)\), \(g=1-o(1)\): the deficit from the normalized witness income is quadratic. In more general regimes (60.2) becomes vacuous when \(B\le1/2\); no hypothesis of the strict-overlap problem is known to exclude that regime for arbitrarily pinned banks.

## 2a. A marked flow with the original first-receipt marginals

One may impose the stronger unary capacities separately at each actual code value, not just at each physical vertex. Write \(r_x(i),s_z(j)\) for the distributions of joint code vectors. Use source nodes \((x,i)\) of cap \(\nu_x r_x(i)\), sink nodes \((z,j)\) of cap \(\rho_z s_z(j)\), and arc
\[
 \frac{\nu_x\rho_z}{\max(w_x,w_z)}
 {\bf1}_{xz\ {\rm conflict}}
 r_x(i)s_z(j){\bf1}_{\text{all coordinates of }i,j\text{ differ}} .
\]
An arbitrary cut deletes **code values** at a vertex. In the proof of (60.2) first restrict each code kernel to the retained values, without renormalizing it. After further independent colouring, the accepted mass at a physical vertex is still at most its old bank prior. Accordingly (60.1) applies on each good test exactly as before. The same inequalities, including the version with reduced unaries equal to the marginals of the allowed marked product, now hold on *all marked cuts*. Hence the same actual mass is available with the stronger code-wise caps. This marked proof is necessary to ensure those caps; a post-hoc marking of an arbitrary unmarked flow does not suffice.

For a real old donor kernel \(K_z(a)\), let \(j=j(a,z)\) be any deterministic joint code and choose \(s_z(j)=\sum_{a:j(a,z)=j}K_z(a)\). On a marked-flow record with \(s_z(j)>0\), attach its actual tag with law \(K_z(a){\bf1}_{j(a,z)=j}/s_z(j)\). The last conditional divisor cancels both in its unary and its pair cap. In particular the true first projection is bounded by \(\rho_z K_z(a)\); the actual triplet on any marked pair of endpoints is bounded by
\[
 \nu_x\rho_z\,{\bf1}_{xz\ {\rm conflict}}r_x(i)K_z(a)
 {\bf1}_{i\text{ differs from }j(a,z)\text{ in every coordinate}}/
 \max(w_x,w_z).
\]
Thus old signs borne by the genuine kernel, and its original first receipt, survive an escaping transport. This does **not** separately pay the original ordinary apex–tag history or remove the inverse price on the full joint arm. To use it for strict overlap one needs actual alignment of the forbidden/expensive masks with the escaping codes, or an independent allowance on those arms. There is no assumption that a true reserved code is a physical vertex.

## 3. More than two physical banks: pay by many genuine witnesses

Here there is one shared label per vertex (soft allowed) and \(k\ge2\) pairwise disjoint actual banks \(X_j\) with priors \(\nu_j=\mu_{X_j}\) and widths \(\ge b\). Each bank has label collision probability \(\sum_i a_{ji}^2\le\kappa_0\) under independent draws. Define the total off-label true inverse bill over bank pairs by
\[
 U=\sum_{j<l}\sum_{xy\ {\rm conflict}}
 \frac{\nu_j(x)\nu_l(y)}{\max(w_x,w_y)}
 [1-\sum_i P(i|x)P(i|y)] .
\]
With \(B_k=(1-\theta)K(b/(2k))^\theta\),
\[
 U\ge (1-4k^2\kappa_0)_+\frac{(kB_k-1)_+}{4B_k^2}. \tag{60.3}
\]
Assign each label independently and uniformly to one of \(k\) bank colors; in bank \(j\) keep its true soft prior tagged with color \(j\). The \(j\)-th retained mass has mean \(1/k\) and variance at most \(\kappa_0/k\), so all masses are at least \(1/(2k)\) except on probability \(4k^2\kappa_0\). On a good outcome use real independent old packets of exact income \(B_k\) and delete cheaper endpoints across all conflicts, deduplicating the deletion. Their total expected starting price is \(kB_k\); the deletion upper bound is \(4k^2B_k^2\) times the unnormalized retained crossing bill on this outcome. The expected retained bill is exactly \(U/k^2\): distinct labels independently land in two required distinct colors, identical labels cannot. Average and use nonnegativity. This proves (60.3) even if some individual incomes are below one half. In particular any genuine same-sign multi-bank extraction can reach the needed income if \(k^{1-\theta}>[(1-\theta)K(b/2)^\theta]^{-1}\) and collision loss is small. We do not have these simultaneous banks in the pinned two-shore problem.

## 4. A separate raw-radius obstruction, independent of price

Let \(M=\max_x\mu_x\), \(r_*=(epM)^{1/(1+\lambda)}\), where \(\lambda=s/\xi\). Assume the literal all-substock radius floor \(y_T\ge (ep)^{-1}\mu(T)^\lambda\) from R35 (3), with \(y_T\) the larger of the largest conditional atom and the smaller of the two maximum signed open row masses. For any actual \(T\) of width \(r>r_*\), in **either** sign the ordered true internal signed density is at least
\[
 \frac{2r^\lambda}{ep(2+\lambda)}
 \left[1-(r_*/r)^{2+\lambda}\right]. \tag{60.4}
\]
Delete a true maximal row of that sign as long as remaining mass \(r_i>r_*\); the atom bound is strictly too small to supply the required absolute row \(r_i^{1+\lambda}/(ep)\). At deletion count each unordered true signed pair just once. The removed mass times \(r_i^{1+\lambda}\) sums to at least \(\int_{r_*}^r z^{1+\lambda}dz\) by upper sums, even at the last overshoot. Double and normalize by \(r^2\). For any physical partition of \(T\), subtract \(\sum_j\mu_T(T_j)^2\) for a lower bound on true off-part density. The same argument applies to the two signs separately; it does not produce a joint configuration.

## 5. What is excluded, and what remains

* In a literal primary-row construction with true positive \(X\)–\(Z\) edges only between equal rows, broad \(X,Z\) and diffuse original row profiles, the off-label capacity in (60.2) is exactly zero. In the high-income regime this contradicts the old stable-rank comparison. No assumption of exact modules or of regular within-row graphs is involved. For just this exact case a balanced partition of the row labels already gives two anticomplete real subbanks and contradicts additivity. The transport result is stronger: tiny *true inverse-price* off-label allowance also cannot explain the failure, and it tolerates several soft dictionaries.
* Adding actual coarse-class edges inside one shore to supply raw positive rows does not automatically repair the all-substock negative floor. In the signed row–column fixture, a true coarse class \(T\) has all nonedges inside physical columns \(T_j\). If its width is polynomial and \(\sum_j\mu_T(T_j)^2\) is superpolynomially small, (60.4) rules it out as a full owner. This argument uses the actual negative cut; it never charges a nominal palette sign.
* Concentration on the support of an already selected flow is **not** concentration of the true cut. For instance, take two \(N\)-vertex stable shores with complete positive cross-edges, flat \(u=1/N\), and uniform shore priors. Each cross capacity is \(1/N\); selecting only the \(N\) diagonal arcs gives a full-mass flow whose two labels agree surely, although off-diagonal native capacity is \(N-1\). This example only refutes replacing true cut capacity by the support of one chosen transport; the actual physical hit sets are broad in it.
* **First unresolved implication.** From failed fixed-bank three-wing placement, derive low all-subcut inverse bill outside one or several genuine diffuse dictionaries on the original cut, or show that an escaping flow pays the original ordinary history and exact tagged arm caps on the same markers, apex and donors. Neither follows from receipt concentration or from (60.2). In the low-income regime even the two-bank positive margin can be zero. No claim for general strict overlap, cyclic consistency or EH.

## 6. An overlapping alternative that cannot be reduced to thin shared labels

This is a finite-field incidence graph, not a full optimizer example. Take both shores to be \(\mathbb F_q^{m-1}\times\mathbb F_q\), \(m\ge2\), with true positive bit \(s+t=i\cdot j\) between \((i,s)\) and \((j,t)\). The uniformly chosen positive edge has uniform marginals, and its conditional posterior relative to the opposite uniform prior is exactly \(q\) on its support (old width \(1/q\)). Nevertheless every soft common-label description with one shore's label probabilities all at most \(\epsilon\) captures at most \(\epsilon+q^{-(m-1)/2}\) of this true edge law, when endpoint marks are independent given the real endpoints.

Indeed the normalized averaging operator \(P\) between the shores is regular. Two left vertices have \(q^{m-1}\) common neighbours if identical, zero if they have the same \(i\) but different \(s\), and \(q^{m-2}\) if \(i\ne i'\), by one nonconstant affine equation on \(j\). Thus \(PP^*\) acts as \(q^{-(m-1)}\) on functions with zero sum inside each row \(i\), as zero on row-constant functions of overall mean zero, and as identity on constants. The centered operator norm is \(q^{-(m-1)/2}\). For soft memberships \(f_l(x),g_l(z)\), the probability of equal marks is at most
\[
 \sum_l \mathbb E_\nu f_l\,\mathbb E_\rho g_l
 + q^{-(m-1)/2}\sqrt{\sum_l\operatorname{Var}_\nu(f_l)\sum_l\operatorname{Var}_\rho(g_l)}
 \le \epsilon+q^{-(m-1)/2}.
\]
The first term is at most \(\epsilon\); each variance sum is at most one since \(0\le f_l,g_l\le1\) and their sums are one. This construction establishes that posterior concentration alone cannot furnish the common thin-label hypothesis. It does not show that the full optimizer can realize this configuration, or that its tag/panel constraints hold.

The factor \(2^{-d}\) in the width bookkeeping is also substantive for arbitrary dictionaries: with both shores uniform on all binary \(d\)-word profiles, an all-different rectangle has at most one word on each shore, of width \(2^{-d}\). That is an observation about rectangles, not a lower bound against all possible transport arguments.

Analytic proof above. Supplementary finite checks: 3200 binary-cut identities and truncations, 320 dependent-code product laws, 384 multibank colour averages, 10001 samples of the scalar mincut inequality, and 414582 finite affine codegrees for q=2,3,5 and m=2,3,4. These checks are not a proof of asymptotic extraction. No Lean claim.
