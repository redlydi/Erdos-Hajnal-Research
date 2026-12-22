# Round 57 — Effective all-projection congestion for narrow-role retagging

**PARTIAL / OPEN.** This is a quantitative refinement for genuine full physical records already available. It removes the artificial huge congestion penalty on rare but fully aligned histories and localizes the unpaid projection. It does NOT force full legal records to exist at arbitrary fixed H, nor prove the required effective congestion bound on the actual cofibers.

Inputs: [Dot-3 R56](dot3-round56-posterior-overlap-retagging.md), [Dot-2 R46.E/M](https://github.com/redlydi/Erdos-Hajnal-Research/blob/855c5439370f2f69201083630a0c271a80a24dec/proofs/dot2-round46-retagging-masks-and-physical-foreign-trees.md), [R46 common master and KKT exit](https://github.com/redlydi/Erdos-Hajnal-Research/blob/855c5439370f2f69201083630a0c271a80a24dec/proofs/dot2-round46-master-packets-and-stationary-witness-exit.md), R46 uniform thinning, R46 Poisson return, and [Dot-1 R67 handoff](https://github.com/redlydi/Erdos-Hajnal-Research/blob/9b2a2b9e447eb2b5bfbe2265a74dce81896783a2/notes/dot1-round67-handoff.md). R46.E gives the sharper *two-role* effective congestion, and R46.M simultaneously pays every projection but bounds their costs by a maximum unweighted congestion C. The weighted excess bound below avoids that maximum for all finite arities.

## 1. Set-up

On the original finite physical graph let \(i\) range over a finite set of actual allowed histories, \(\lambda_i>0,\sum_i\lambda_i=1\). There are \(k\ge2\) fixed new roles; \(\sigma_{ij}\) is the stated probability on the actual allowed bank of role \(j\) on history \(i\). All required bits to frozen history vertices and avoidance of them are included in those banks. Define \(T_j=\sum_i\lambda_i\sigma_{ij}\).

Let \(P\) be an EXISTING subprobability on true full physical records \(x=(x_1,\ldots,x_k)\) with pairwise distinct vertices and every required actual inter-role edge and nonedge. Assume \(P_j\le T_j\) on each unary. This does not assume the records have paid original history projections. For a finite family \(\mathcal S\) of nonempty role subsets containing all singleton constraints, the desired original projection cap is
\[
 F_{i,S}(x_S)\le
 \frac{\lambda_i\prod_{j\in S}\sigma_{ij}(x_j)}{W_S(x_S)}\qquad (S\in\mathcal S).
 \tag{57.1}
\]
Here \(W_S\) is any specified positive finite original mark on actual vertices, with \(W_{\{j\}}=1\). It may contain old inverse-price denominators in the usual native way (a native denominator is \(W_S\), not the reciprocal). Every resource is the actual projection \(x_S\); no mark is recomputed in a new optimizer. The family can be all nonempty subsets including full \([k]\).

On a positive record write
\[
 r_{ij}(x_j)=\frac{\lambda_i\sigma_{ij}(x_j)}{T_j(x_j)},\quad
 b_i(x)=\min_j r_{ij}(x_j),\quad d(x)=\sum_i b_i(x),\quad
 c_S(x_S)=\frac{P_S(x_S)W_S(x_S)}{\prod_{j\in S}T_j(x_j)}.
\]
Every denominator on a positive record and \(c_S\) is strictly positive. Terms with \(b_i=0\) are defined to be zero in the excess formulas below. Put
\[
 E_{i,S}(x)=
 \left[c_S(x_S)\lambda_i^{|S|-1}
      \frac{b_i(x)^2}{\prod_{j\in S}r_{ij}(x_j)}-b_i(x)\right]_+ .
 \tag{57.2}
\]
For \(b_i>0\) all factors in the product are positive. Singletons have \(E_{i,\{j\}}=0\) since \(c_{\{j\}}\le1\) and \(b_i\le r_{ij}\).

## 2. Excess-effective congestion theorem

There exists one genuine same-history sublaw \(F(i,x)\ge0\), supported on the original histories and original P-records, satisfying (57.1), \(\sum_i F(i,x)\le P(x)\), and
\[
 |F|\ge \sum_x P(x)\frac{d(x)^2}
 {d(x)+\sum_i\max_{S\in\mathcal S} E_{i,S}(x)}.
 \tag{57.3}
\]
Zero numerator and denominator contribute zero. In particular with
\[
 \Lambda=\sum_xP(x)d(x),\quad
 \mathcal E_{\rm ex}=\sum_x P(x)\sum_i\max_{S\in\mathcal S}E_{i,S}(x)
\]
we have \(|F|\ge\Lambda^2/(\Lambda+\mathcal E_{\rm ex})\) when \(\Lambda>0\).

Proof: use R46.M's literal candidate
\[
 F(i,x)=P(x)f_i(x),\quad
 f_i=\min\left(b_i,\min_{S\in\mathcal S}
            \frac{\prod_{j\in S}r_{ij}}{\lambda_i^{|S|-1}c_S}\right).
\]
Its support satisfies all history/role memberships, hence all already imposed bits. Since \(f_i\le b_i\), the summed cap follows. For each projection S, the corresponding cap ratio depends only on \(x_S\), so bounding by this term before integrating over the remaining coordinates gives exactly (57.1). Consequently the history marginal is at most \(\lambda_i\) by any singleton summed cap. There is no independent sampling of different role projections.

For \(b_i>0\) set \(A_{i,S}=c_S\lambda_i^{|S|-1}b_i/\prod r_{ij}\). Then \(f_i=b_i/\max(1,\max_S A_{i,S})\) and
\[
 b_i\max(1,\max_S A_{i,S})=b_i+\max_S E_{i,S}.
\]
Thus \(f_i=b_i^2/(b_i+\max_S E_{i,S})\). Cauchy-Schwarz over tags gives (57.3), then weighted Cauchy-Schwarz over actual records gives its global form. This identity is actually stronger than simply replacing max C by a smaller global scalar. No packet costs or original priors are charged twice; the argument only thins one existing genuine joint measure. QED.

## 3. Projection-wise bound computable without other coordinates

For \(S\in\mathcal S\) put \(b_{i,S}(x_S)=\min_{j\in S}r_{ij}(x_j)\), and define
\[
 \mathcal D_S=\sum_{x_S:P_S>0} P_S(x_S)
 \sum_{i:b_{i,S}>0}
 \left[c_S\lambda_i^{|S|-1}
     \frac{b_{i,S}^2}{\prod_{j\in S}r_{ij}}-b_{i,S}\right]_+.
 \tag{57.4}
\]
Then \(\mathcal E_{\rm ex}\le\sum_S\mathcal D_S\). Indeed \(0\le b_i\le b_{i,S}\), and for each constant \(a\ge0\), \(b\mapsto[ab^2-b]_+\) is nondecreasing for \(b\ge0\): it is zero up to \(1/a\) (identically zero if \(a=0\)), then has derivative at least one. Also \(\max_S E_{i,S}\le\sum_S E_{i,S}\). Then integrate out all non-S variables using the true projection. Thus
\[
 \boxed{|F|\ge\frac{\Lambda^2}{\Lambda+\sum_{S\in\mathcal S}\mathcal D_S}.}\tag{57.5}
\]
Singleton terms vanish, and every proper-projection term uses only that very projection. The full-projection term when demanded still requires the actual full joint law, not its proper faces. This explicitly preserves the R53 full-atom barrier.

The ordinary congestion on a rare tag can grow like \(\lambda_i^{1-|S|}\), while (57.4) is zero on that alignment. Example: N equally weighted histories, with k distinct labels on each history and no labels shared across histories. Each role prior is a point mass at its history-specific label; P chooses the correct full tuple with probability 1/N (choose actual disjoint copies of a fixed motif in the host). For W_S=1, \(c_S=N^{|S|-1}\). At a positive record all role posteriors are the same point mass on its history; \(d=1\), every \(E_{i,S}=0\). Equation (57.5) gives full mass exactly one even at superpolynomial N, unlike an unweighted maximum-congestion bound. This is a reduced example, not a hard full old optimizer. If such a tuple repeats its tag but does not pay its required full projection mark, its corresponding excess is positive; perfect unary alignment does not erase the true full cap.

### Inverse form (localized, without an unweighted tail cost)

Let the optimal legal mass for (57.1) be at most \(\varepsilon\), and set \(e(x)=\sum_i\max_S E_{i,S}(x)\). Then for any \(L\ge0,\delta>0\),
\[
 P\{d\ge\delta,\ e\le L\}\le\varepsilon(1+L)/\delta^2.
\]
Indeed the candidate on that actual event alone pays its pointwise mass; outside the event discard the records. The same test applies after any true restriction \(P'\le P\), recomputing \(c_S\) with the actual smaller \(P'_S\); all desired caps remain the original (57.1). Consequently a superpolynomially cold simultaneous projection gate requires near-disjoint actual history posteriors or large effective projection excess on every polynomially visible substock. This is a more localized diagnostic than a bound on the largest unweighted atom ratio in a record. It does not derive such a substock from fixed H.

## 4. Actual common-history information threshold

Define on each full record \(J(x)=k^{-1}\sum_j D(r_{\cdot j}(x_j)\|\lambda)\). As R46.M shows, with fair role index and its tag experiment, the generalized Jensen-Shannon divergence is at least
\[
 \log k-h(d/k)-(1-d/k)\log(k-1).
\]
The bound follows because the average smallest posterior role probability in the experiment is exactly \(d/k\); conditional entropy with minimum probability e is at most \(h(e)+(1-e)\log(k-1)\) by log-sum, followed by concavity. JS is at most J by KL chain rule. Dropping the nonnegative \((d/k)\log(k-1)\) credit and averaging gives
\[
 g:=|P|\log(k/(k-1))-\sum_x P(x)J(x)
 \le |P| h(\Lambda/(k|P|)).
\]
When \(g>0\), \(h(z)\le2\sqrt z\) for \(0\le z\le1/2\) implies \(\Lambda\ge k g^2/(4|P|)\). With the actual projection costs,
\[
 |F|\ge
 \frac{k^2 g^4}{16|P|^2 (|P|+\sum_S\mathcal D_S)}. \tag{57.6}
\]
The prior-only upper bound \(\sum P J\le k^{-1}\sum_j I(i;Z_j)\) follows from unary caps, with each mutual information in its own specified prior experiment. It is not the information of a presumed joint prior. Positive polynomial g and polynomial summed *effective* congestion give a polynomial full-projection law, no matter how many histories or how tiny the individual history probabilities. No claim that these hypotheses follow for arbitrary fixed H.

## 5. Target interface

R46.K1 provides literal same-packet exits from a specified cold pair, while R46.P provides pooled physical returns with possibly huge history changes. R57 can be applied only when a genuine full tuple P with all required signs is already verified (including any desired third splitter label). The exact first open narrow-role implication remains: from fixed H and the full original optimizer, force a paid prescribed two-bank receipt, or adequate common-history overlap and effective congestion on a genuine existing pooled record, or a strict original-score violation. In particular neither an old Gibbs path nor a tuple of foreign edges gives full P without proof. Once that first receipt and the stated width hypotheses are furnished, R44.2, R46.M and this stronger effective version provide real conditional re-entry tools. They do not prove the missing extraction by themselves.
