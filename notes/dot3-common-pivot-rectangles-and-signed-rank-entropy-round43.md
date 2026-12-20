# Round 43: same-apex obstruction rectangles and a joint signed rank-payment test

**PARTIAL. General Erdős–Hajnal remains open.** The two statements below apply to arbitrary finite patterns. They do not say that the rectangles from the first statement are the saturated physical packets required by the second.

Inputs: [Dot-2's common-center wide atlas](https://github.com/redlydi/Erdos-Hajnal-Research/blob/a81649f3bd91f5b6bec2a884b3c0d66f54a66f0f/notes/dot2-round25-full-private-words-and-wide-atlas.md), [its entropy cut expansion](https://github.com/redlydi/Erdos-Hajnal-Research/blob/5806119e538e9e34c555851ea1c94c6fdce89ef0/notes/dot2-round25-saturated-rank-cut-expansion.md), and the [failure partition](dot3-missing-word-partition-payment-round43.md). All sets below are sets of actual old vertices; no edges are deleted or inserted.

## 1. Many p-wide exact second-pivot reservoirs on one literal apex

Let H have h+1 vertices, h≥2, with a distinguished role v. On a real apex x, let k≥h disjoint banks B_i not containing x have both true apex-sign fibers of mass at least w. Let 0<ε<1/4, and suppose there is no induced H through x in those banks with v mapped to x. Then there are distinct roles r,s of H−v, a bank i, one actual z in its true r-sign fiber, and at least

    (k−1) ε^(h−2) / (h binom(h,2))

distinct other banks, every one of which has an actual set of mass at least w ε^h/2 realizing the same two-root signed word: the required s-sign to x, and the OPPOSITE of the required rs-sign to z. Also z has the required r-sign to x. Rounding is by the integer inequality on the number, not an additional asymptotic loss. The two-root word need not be the missing H-word.

Proof. Test each ordered injection of the h roles into bank labels. Start with the actual sign fibers at x. In the fixed role order, pick a label having at least an ε-fraction of the desired sign into EACH current future reservoir; then restrict future reservoirs to those real contacts. If a step succeeds through the end, all prescribed induced bits hold, contradiction. At a failing stage r, by the pigeonhole principle there is a future role s and a subset X of the current role-r reservoir, of conditional proportion ≥1/h, on which the correct sign toward the same current reservoir Y of s has row fraction <ε. Both subsets are actual with μ(X)≥w ε^(h−1)/h and μ(Y)≥w ε^(h−1); in fact at a failing stage at most h−2 choices have previously been made. Every z in X has the wrong sign on >1−ε of Y. Equivalently, one can start the algorithm on any fixed subreservoirs with these width guarantees.

There are binom(h,2) possible failure pairs r<s. Some fixed pair labels at least (k)_h/binom(h,2) injections. For a fixed ordered bank pair at this role pair there are at most (k−2)_(h−2) injections. Hence there are ≥k(k−1)/binom(h,2) distinct ordered bank pairs carrying that failure. Fix a first bank i incident to at least (k−1)/binom(h,2) targets and one certified rectangle per target. To make the count uniform relative to the ACTUAL source sign fiber, use proportional widths: each source X occupies at least ε^(h−2)/h of its initial fiber, not merely an absolute mass bound. Averaging a source z with the normalized old measure in this ONE fixed fiber gives a vertex contained in at least (k−1) ε^(h−2)/(h binom(h,2)) source sets. For each hit, z's actual wrong neighbors in Y have mass > (1−ε)w ε^(h−2), which exceeds w ε^h/2. All target stocks are disjoint, on the same pair x,z.

For clarity a sharper uniform statement, with no restriction on h or ε beyond those already stated, is at least (k−1) ε^(h−2)/(h binom(h,2)) destinations of individual mass (1−ε)w ε^(h−2). This is the bound used below.

### Full present motifs on both sides of one wrong interface

The rectangles before fixing z also give actual wrong signed joins/anticomplete unions, not merely average edge counts. Suppose any p-wide actual stock has induced ordered density ≥p^(−d) of each of two selected fixed present motifs M_1,M_2; d is independent of the fixed stock-width exponent. This is the old weighted sample replay implication: on any stock of mass ≥p^(-D), any fixed D, its degree-floor penalty μ(stock)^λ is p^(-o(1)), since λ→0. Choose one fixed sample power above the relative EH thresholds for the two motifs. Their sample rank bound p^(1+o(1)) and negligible collisions force appearance with probability bounded away from zero. The union bound over positions gives d independent of D; the required lower cutoff in p can depend on D.

Take ε=p^(-E), E>2d, plus a fixed margin. For each certified actual pair X,Y of p-wide rectangles, independent whole motif samples from the two OLD conditioned priors both form their fixed induced motifs with probability ≥p^(-2d). The union bound for any wrong-for-the-opposite-interface cross pair (i.e. any H-correct bit) has probability at most |M_1||M_2|ε BEFORE conditioning. Hence a literal pair of motif copies exists with EVERY cross bit opposite to the originally requested H sign. It also retains the two original apex signs on all selected labels. If the stock counting assertion is only available with d depending on D, this argument requires an actual E>2d(D) after paying the width w ε^(h−2); the assertion cannot be used circularly.

On the Dot-2 atlas w≍p^(−A−1), k≍p^A. Choose A fixed but larger than E(h−2) and the desired destination-count exponent. Since E is fixed independently of A and the other width exponents, the displayed bounds give arbitrarily many polynomially many distinct real second-pivot destinations. The mass of a particular certified second-pivot stock remains only fixed-power p-wide, and these stocks may all have the WRONG sign for the next intended part of H. Rank floors at this scale do not create an exact interbank module, balanced donor assignment, or saturated witness. This is not a recurring typed lift.

## 2. Simultaneous signed packet rank entropy on the original prior

On the original entropy owner write s=r/q, ξ=ζ/q, t=s+ξ, p=1/y, and let ν=μθ/y. Let I_i be pairwise disjoint actual subsets of one stable set, a_i=u(I_i)>0. Let C_j be pairwise disjoint actual subsets of one clique, b_j=v(C_j)>0. The stable and clique unions may intersect; the donor set excludes both. Let S be any actual donor stock of mass z, and let Z have its law μ|S. Record the full failure signature E(Z),F(Z), where i∈E iff Z has no actual neighbor in I_i and j∈F iff Z has no actual nonneighbor in C_j. For signature ω=(E,F), put

    P_ω = (1−Σ_{i∈E} a_i)(1−Σ_{j∈F} b_j).

A nonempty actual cell T_ω has P_ω>0 (the ranks on a positive-atom cell are nonzero). Indeed every stable witness in T_ω can be added to the whole union of its missed stable packets, and every clique witness in T_ω can be added to the whole union of its missed clique packets. These are separate feasible ranks on the SAME T_ω. Thus α_u(T_ω)ω_v(T_ω)≤P_ω. If c_ω=μ(T_ω)/z, the proof of (M), with L_ω=−log P_ω, gives the exact comparison

    log Ψ/q + Σ_ω c_ω(−log P_ω) − s H(c)
       ≤ s log(1/z) + ξ Σ_ω c_ω log(y_ω/y)
                         + ξ(1−ν(S)/z).

Using y_ω≤y/(z c_ω) yields

    log Ψ/q + Σ_ω c_ω(−log P_ω) − t H(c)
       ≤ t log(1/z) + ξ(1−ν(S)/z).                       (J)

If the sole complete success signature (∅,∅) is absent, Gibbs optimization gives

    log Ψ/q − t log Σ_{ω≠(∅,∅)} P_ω^(1/t)
       ≤ t log(1/z) + ξ(1−ν(S)/z).                       (K)

Absent signatures may be removed from the sum. Cases with zero budget are exact: a positive-mass role cell cannot have P_ω=0. If an actual degree-balanced signature partition is available one instead uses the previous exact s-term and no universal t-loss. This compares only true proper induced cells; any cell equal to the full old support is excluded by the nonempty packets outside S.

In particular, put L=total number of packets. Since 1−A≤exp(−A),

    Σ_{ω≠(∅,∅)} P_ω^(1/t)
      ≤ ∏_i(1+exp(−a_i/t))∏_j(1+exp(−b_j/t)) − 1.

If each packet weight is at least t log(4L), the sum is ≤exp(1/4)−1<1/3. Thus on a near-full original donor stock with 1−z=o(1) and 1−ν(S)=o(1), the same donor must simultaneously HIT every designated stable packet and MISS at least one actual vertex in every designated clique packet. In fact the success stock has mass at least 1/20 minus the mass initially excluded from the donor domain (for λ≤1). To see this, otherwise remove all successes as well and let m=1−z≤1/20. The right side of (K), divided by t, is at most log(1/(1−m)) + [m+2m log(1/m)]/(1−m)<1/2 by active regularity and ξ≤t, whereas its left side divided by t is >log 3. No independence of success events is used. All prescribed packets can be taken from actual saturated witnesses, not distinct comparison measures; choose supports disjoint if one wants different representative vertices in the resulting motif. If arbitrary packets overlap between signs in at most one label, remove that label from its stable packet before testing. Its u-weight is at most y+μmax by adding its singleton to a stable witness in the actual complement of its closed neighborhood and using the matched-law floor. Start with this slack.

As a convenient near-full domain, remove the actual stable and clique unions and a fixed number of true closed neighborhoods. The clique union has old mass ≤y+μmax. The independent union has old mass p^(-ω(1)) by the hereditary degree floor and the original atom cap: its local regularizer is at most μmax/μ(union), whereas its lower bound is e^(-1)y μ(union)^λ. The active mass of each removed actual union is o(1) by the original active-price estimate. Only these actual removals are priced. Algebra is unchanged for the other sparse orientation after interchanging signs and old rank weights.

What this proves is simultaneous signed TOUCH of high-rank packets, not uniform signed incidence to them. Crucially, arbitrary positive and negative role banks with cross signs cannot be presumed to be subsets of a shared stable/clique witness. When (J) is used on packets of original rank much smaller than t, higher-order failure signatures can have negative log-partition gain; conditionally tiny width does not solve this.


### Rare-event bound for the full physical signature, at an arbitrary number of packets

For any family \(\mathcal A\) of signatures, apply (J) to the actual stock of donors whose signature belongs to \(\mathcal A\), not to an independently randomized signature. If that stock has old mass \(z>0\), Gibbs minimization and \(\nu(S)\ge0\) give the uniform tail bound
\[
  z\ \le\ \exp\!\left(\frac{\xi}{t}-\frac{\log\Psi}{qt}\right)
                 \sum_{\omega\in\mathcal A} P_\omega^{1/t}.             \tag{T}
\]
There is no \(o(1)\) guard penalty hidden in (T); arbitrary real guards may restrict the stock further. In particular partition a saturated stable witness into k packets of original rank at most \(2/k\). Such a partition exists with k nonempty packets for \(1\ll k\ll p\): cut its cumulative weights at the k−1 equally spaced rank thresholds; the maximum individual \(u_x\le y+\mu_{\max}\) proved above guarantees the maximum packet weight. For a donor outside this witness, if it hits at most L≤k/2 packets, then \(P_\omega\le 2L/k\). Hence
\[
  \mu\{z:\text{hits at most }L\text{ packets}\}
   \ \le\ e\,\left(\frac{e k}{L}\right)^L
                     \left(\frac{2L}{k}\right)^{1/t},                  \tag{U}
\]
where the set on the left excludes the witness and \(L\ge1\). The binomial sum bound follows from evaluating \((1+x)^k\) at \(x=L/(k-L)\le1\) and the standard entropy bound \(e^{kh(L/k)}\le (ek/L)^L\). The exact clique/negative counterpart uses a clique partition with maximum original packet weight \(2/k\), if such a partition exists; large clique atom weights are not silently split into labels. Multiplying the two counting bounds inside (T) is valid when BOTH conditions are imposed simultaneously, since the total possible signed signatures is bounded by the product of those two counts; this is not independence.

For \(k=\lfloor p^\delta\rfloor\), any fixed \(0<\delta<1\), and \(L=\lfloor c/t\rfloor\) with \(0<c<1\), (U) is at most \(p^{-(1-c-o(1))\delta/t}\) along the old regime \(1/t=p^{o(1)}\). Thus almost every actual old donor touches \(\Omega(1/t)\) different stable packets. This is stronger than only existence of a single common donor at a predetermined bounded scale, but gives no prescribed subset of the hit packets and no lower bound for the weight of an individual contact. Indeed the sparse orientation still gives \(\int u(N(x)\cap I)\,d\mu(x)\le y\) by Fubini, for this same saturated witness I. No full mixed extension is deduced from large touch count.

## 3. Exact integration gap

The new wide atlas does give repeated, genuinely common-root, two-sign failure certificates on actual original labels. The entropy gate is strict and applies to joint signatures if the relevant packets use simultaneously additive ranks, or if the original near-full donor stock has the explicitly degree-balanced failure partition of the first round-43 note. Neither input has been proved for the rectangles obtained by part 1: the certified source is a thin portion, separate usable portions need not coincide, and an opposite interface can be abundant without being a module or satisfying the original small deletion budget. No such input is inferred from pairwise support, many destinations, or saturation of unrelated witnesses.

**A finite recursion barrier.** Every exact motif pair extracted in §1, together with the common apex, is a substitution into a three-vertex graph: the two motifs see every outside vertex of this three-part configuration uniformly. Every three-vertex graph is a cograph. Consequently an iterative proof that only repeats those verified uniform joins/unions stays in the closure under cograph substitution. A prime induced target on at least four labels meeting several children would use at most one label per child (otherwise those labels form a proper module of the target); its image would then be an induced subgraph of a cograph, impossible for a prime of order at least four. Thus such an iteration can only find the prime target already inside one motif or by making a new heterogeneous attachment not supplied by this certificate. This is a structure-based limit, not a counterexample to the optimizer.

**A finite recursion barrier.** Every exact motif pair extracted in §1, together with the common apex, is a substitution into a three-vertex graph: the two motifs see every outside vertex of this three-part configuration uniformly. Every three-vertex graph is a cograph. Consequently an iterative proof that only repeats those verified uniform joins/unions stays in the closure under cograph substitution. A prime induced target on at least four labels meeting several children would use at most one label per child (otherwise those labels form a proper module of the target); its image would then be an induced subgraph of a cograph, impossible for a prime of order at least four. Thus such an iteration can only find the prime target already inside one motif or by making a new heterogeneous attachment not supplied by this certificate. This is a structure-based limit, not a counterexample to the optimizer.

Arbitrary H and both working orientations are permitted in the conditional reductions. No unrestricted EH proof or Lean compilation.
