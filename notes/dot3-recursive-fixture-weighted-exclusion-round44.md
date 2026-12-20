# A recursive missing-word obstruction cannot be an entropy owner

**Exact for the fixture of [the preceding note](dot3-arbitrary-depth-word-obstruction-round44.md), and for the robust comparison classes below. General Erdős–Hajnal remains open.** No new measure or optimizer is transferred to a reference graph. In particular the reference need not exclude H.

## 1. First violated quantitative premises, uniformly at every depth

For a finite graph J say that it has weighted norm b if for every nonnegative pair of weights u,v with α_u(J)≤1 and ω_v(J)≤1,
\[
   \sum_x (u_xv_x)^b\le1.
\]
Only elementary norm-1 graphs are needed here. Norm b is retained by exact substitution when all children and the index have that norm: let a_i,b_i be the actual two ranks of the children. The outer pair of ranked weights a,b is feasible on the index because literal signs make independent and clique ranks add over the corresponding choices of modules. Inside child i, normalizing its ranks gives \(\sum_{x\in i}(u_xv_x)^b\le(a_i b_i)^b\); sum and use the outer norm. Zero ranks are handled by zero summands. Norm 1 is also preserved by complement, swapping the two weights. In particular singletons, edgeless/complete indexes, and cographs have norm 1.

A bipartite graph has norm 1 by the following direct proof. If v is clique-feasible, sample a number z uniformly on [0,1]; a left label is selected iff \(z\le v_x\), and a right label iff \(z>1-v_x\). Adjacent labels cannot both be selected as \(v_x+v_y\le1\); endpoints of probability zero can be discarded. For any stable-feasible u the expected true stable weight is \(\sum u_xv_x\le1\). This applies to P4. Induction therefore gives norm 1 to the terminals, and adding the apex as an isolate in that class preserves it. §3B of the preceding note proves that the other class, consisting of ALL donors, is a cograph, so it too has norm 1. The actual edges BETWEEN the two classes can be arbitrary for this conclusion.

Put \(a_x=u_xv_x\) for any feasible old rank pair on the whole graph. The two classes imply \(\sum a_x\le2\). Also \(a_x+a_z\le1\) for distinct x,z: if zx is an edge use \(a_i\le v_i\), and otherwise \(a_i\le u_i\). If \(M=\max a_x\le1/2\), then \(\sum a_x^2\le M\sum a_x\le1\). Otherwise
\[
  \sum a_x^2\le M^2+(1-M)(2-M)\le1
\]
(the convex quadratic on [1/2,1] takes value 1 at both endpoints). Thus the entire fixture has norm 2. Arbitrary-depth exact substitutions of copies of this fixture with any norm-2 modules have the SAME bound without a depth loss.

Let \(\mu\) be any prior (only its positive atoms enter logs), and \(y\) the smaller max regularized open degree under that prior. Always \(y\ge\mu_{\max}\) and \(-\log y\le H(\mu)\). Weighted log-sum gives \(\mathbb E_\mu\log(u_xv_x)\le-H(\mu)/2\) for every feasible pair. In the entropy optimizer's notation \(s=r/q,\xi=\zeta/q,t=s+\xi\), it follows that
\[
   \log\Psi\le q(t-1/2)H(\mu).
\]
In particular \(\Psi>1\) is impossible for \(t\le1/2\), BEFORE needing optimality or minimal support. This tests all priors, not just the unweighted fixture, and applies to either chosen sparse orientation.

There is also a local, pointwise failure on a normalized owner. Let M denote the ORIGINAL largest atom and \(p=1/y\). Its original fitted rank weights satisfy \(u_xv_x\ge K\mu_x^s\), \(K=e^{-\xi}p^{-\xi}\). If any genuine induced stock U, with the original restricted weights, has weighted norm 2, then for \(2s<1\)
\[
 1\ge K^2\sum_{x\in U}\mu_x^{2s}
   \ge K^2 M^{2s-1}\mu(U),\qquad
 \mu(U)\le e^{2\xi}p^{2\xi} M^{1-2s}.                 \tag{1}
\]
As \(M\le p^{-(1-o(1))/s}\), its mass is \(p^{-\omega(1)}\); in particular no p-wide U can be this recursive obstruction. For a partition into L exact norm-1 pieces an even simpler direct bound is
\(\mu(U)\le L K^{-1}M^{1-s}\), by summing \(u_xv_x\) over the pieces. No control of ANY cross-piece bits is needed. Consequently one can group donors by their depth instead and permit ALL cross-depth donor errors, leaving only within-depth costs: in the exact fixture, distinct same-depth donor groups are completely joined. Any number of depth layers up to \(p^C\), for fixed C, still contradicts (1)'s analogue.

## 2. Robust weighted exclusion of approximate recursive shapes

Let S be an actual stock of old mass w and \(\nu=\mu|S\). Partition it into actual pieces indexed by L, with distribution \(c_j=\nu(S_j)\). On each piece take a reference graph J_j on exactly its labels with weighted norm b, with fixed \(b\ge1\). There is no assumption about how graphs interact across pieces. Within piece j let \(E^+_j\) consist of actual positives that are negative in the reference, and \(E^-_j\) actual negatives that are positive in the reference. For each sign choose ANY probability law on actual independent sets of its error graph, allowing different laws in each j. Write \(d_+(x),d_-(x)\) for its inclusion probabilities and
\[
 h=\mathbb E_{\nu}[-\log d_+(x)-\log d_-(x)] .
\]
An infinite h makes the bound vacuous. Independence across signs is not assumed for any graph witness.

For any reference independent set I, intersect it with an \(E^+_j\)-independent draw. The result is a true independent set of G, so \(u_xd_+(x)\) is feasible on J_j. Likewise \(v_xd_-(x)\) is reference-clique-feasible. Apply norm b, then KL/log-sum on the old conditional mass inside each piece. This gives
\[
 \mathbb E_{\nu}\log(u_xv_x)
   \le -\bigl(H(\nu)-H(c)\bigr)/b+h .
\]
Use the original stationarity
\[
 r\log(1/\mu_x)+q\log(u_xv_x)
  =\log\Psi+\zeta\log y-\zeta+\zeta\theta_x/y .
\]
With the old active prior \(\pi_\theta=\mu\theta/y\), averaging yields the exact necessary inequality
\[
 (1/b-s)H(\nu)
 \ \le\ H(c)/b+h+s\log(1/w)+\xi\log p
               +\xi(1-\pi_\theta(S)/w)-\log\Psi/q.        \tag{2}
\]
Everything on the right is measurable on the physically retained labels. In particular, for p-wide w, fixed b, \(\log L=O(\log p)\) and uniform constant γ>0, \(h\le (1/b-\gamma)H(\nu)\) contradicts the old optimizer for all sufficiently late parameters: \(H(\nu)\ge\log(w/M)\ge(1-o(1))\log p/s\), whereas the explicit terms other than h and the favorable \(-\log\Psi/q\) are \(o(H(\nu))\). This permits a fixed positive fraction of the full conditional entropy as actual error cost, not merely an error graph of tiny edge density.

**Actual tree pricing.** If the reference of a piece is an iterated substitution, each discrepancy edge occurs at its unique lowest node where its ends lie in different children. For each such node U and sign, one may choose an independent-set law of the local actual error graph on U. Sample these laws independently as a construction, and keep a label iff selected at every ancestor test containing it. Any given wrong pair is excluded by its own node test, so the resulting set is independent in the ENTIRE sign-error graph. The marginal of a label is a product over tests; consequently
\[
 h\le \sum_{U}\nu(U)\bigl(h^+_U+h^-_U\bigr),
 \qquad h^\sigma_U=\mathbb E_{\nu|U}[-\log d^\sigma_U].
\]
This is an exact weighted sum for this choice of law, and no correlated availability event has been factored. A true cover of a local error graph of conditional mass δ yields a bound \(h^\sigma_U\le h_{\rm bin}(\delta)+\delta\log k\) when the cover's induced error graph is k-colorable: mix its actual independent complement with the law of a uniformly chosen true color. In particular k can be the number of child blocks with nonempty covered intersection, since errors of that test do not occur inside a child. This prices recurring errors using real original incidences and includes arbitrary unequal widths. It is not a claim that small pair-density makes a cheap cover.

This theorem excludes true deep recursive approximate obstructions as soon as the within-layer cost satisfies (2); all across-layer edges may remain uncontrolled. Conversely it makes explicit how much same-layer/ancestral discrepancy one would have to prove unavoidable to evade this particular contradiction. It does not derive the reference or the bill from H-freeness.


**Dyadic localization without a bound on the number of layers.** Fix D,D'≥0 and β,η≥0. In each original atom band \(a/2<\mu_x\le a\) suppose the tested labels can be partitioned into at most \(p^D a^{-\beta}\) actual pieces of reference weighted norm b, with conditional signed-error cost at most \(D'\log p+\eta\log(1/a)\) on each piece. Cross-band and cross-piece edges are entirely free. Dressed norm and the original pointwise floor \(u_xv_x\ge K\mu_x^s\) imply that a piece of old mass w obeys
\[
  1\ge \sum_x(u_xv_xd_+(x)d_-(x))^b
       \ge K^b w a^{bs-1}\exp(-b h).
\]
The last step uses \(\mu_x^{bs-1}\ge a^{bs-1}\) and Jensen under the old conditioned law; assume \(bs<1\). Hence its mass is at most \(e^{b\xi}p^{b\xi+bD'}a^{1-b(s+\eta)}\). If \(\beta+b\eta<1\) with fixed margin, the total mass of all pieces of all bands is bounded by
\[
     O_{b,\beta,\eta}(e^{b\xi}p^{D+b\xi+bD'}M^{1-\beta-b(s+\eta)})
           =p^{-\omega(1)} .
\]
This bound prices nonuniform original atoms without imposing a common cutoff or pretending there are only polynomially many atom bands.

## 3. Distinct private words give a depth capacity bound, even with repeated cores

In the exact fixture, on any terminal P4 first split at q, a strict descendant donor of q may realize only one of the open/closed single port-row words
\(\{2,3,4,5,7,10,12,14\}\), while an outside/ancestor donor gives 0 or 15. Therefore the FIVE words \(\{1,6,8,11,13\}\) can only use their own actual donor labels at q (or their corresponding disjoint true clone banks). If every q supplies each such word at original mass ≥δ_q in the common apex stock D, then
\[
     5\sum_q\delta_q \le \mu(D)\le y
\]
whenever the working sign is the actual sparse positive orientation. For equal δ and depth h, the left side is \(5(4^h-1)\delta/3\). Thus the depth can be arbitrary qualitatively but not with the same positive inverse-p cell width at superlogarithmic depth. This uses a single physical apex and no entropy.

Here is an actual error version for any f-ary template with any index F on f≥2 ports (not necessarily prime). Terminal transversals, one per child at the same node, are used; no projection claim about all copies of nonprime F is needed. A private word is any word outside the two constant words and all open/closed single port rows of F. Let W be any set of designated private words whose nominal witnesses belong only to their own node's disjoint donor stock in the template. The same assertion holds with any actual D, same labels as the nominal donor pool, even if actual apex and terminal-donor bits differ. At each internal node choose one actual terminal label per child-subtree to test its actual bits. Such choices can be made so each terminal label appears at most TWICE: process subtree requests bottom-up; every subtree with b terminal leaves contains fewer than \(f b/(f-1)\le2b\) requests including its incoming request, each request needing only a descendant leaf. Thus two slots per actual leaf suffice, and an incoming request always finds a remaining slot after descendants.

Suppose each tested core that has the correct actual F-signs has all designated words in D of mass at least δ_q there. Write Q_good for these truly correct cores, and \(e_\ell=\mu\{d\in D: \text{actual }d\ell\text{ bit differs from the reference}\}\). Then
\[
        |W|\sum_{q\in Q_{\rm good}}\delta_q
          \le \mu(D)+2\sum_{\ell\ \rm terminal} e_\ell.      \tag{3}
\]
At a fixed q the distinct words use disjoint actual donor subsets. A donor outside q's nominal owner realizing a private word must pay an actual discrepancy against some tested label. Sum this union bound over the correct cores; nominal own donor stocks are disjoint, and the same terminal error is charged at most twice. No assumption of equal masses and no movement between two apex owners is used. Alternatively choose each terminal uniformly at random within its own child and average: the expected label multiplicity is at most \(\sum_{j\ge0}f^{-j}=f/(f-1)\) on a full regular tree, so replace 2 by \(f/(f-1)\) and each \(\delta_q\) by \(\delta_q\Pr(q\text{ is a true core})\). Those last error and true-core probabilities refer to actual labels, not arbitrary renamed modes.

## 4. Integration with the arbitrary-H attempt

Exact recursive missing-word persistence is therefore real, but this ENTIRE model violates the weighted optimizer at its first product/atom requirement, even with arbitrary priors, arbitrarily many levels, or arbitrary modifications of all cross-layer signs as in §1. The robust alternative in §2 would close a sufficiently economical true decomposition on the same carrier. Neither full proper projections, nor the existence of polynomially many thick destinations, forces that decomposition or its error budgets. In particular (3) cannot charge a private donor that has not been shown to have one nominal owner, and (2) cannot be applied to a nominal graph that has merely been asserted to approximate G.

No general EH solution. No claim of Lean verification.

