# R238 — Root-preserving replay from certified omission: many actual disjoint reservoirs at arbitrary age

**PARTIAL.** Original R35 LOG only. Parent R237 7b594b8b1c670ebc06a59b54809d9a16449003d1. Synchronized Dot1 ce5ea2c9ddd7e6c15d4f93f1f2cd619a37a6c895 (R113 CP05), Dot2 9f5b913ebd0bbed82766c4469e1107e7afc37729 (R96 CP03), Astra 0190ba3f028ff06c0a81dbfc9d8ebac0b0b5d83e, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Read intervening proofs. Important new input: Dot1 R113 CP05 proves the *ordinary EH property of the class forbidding all completions of the six-role free canonical guard pattern*, and an exact numerical original J for a freely selected planting; the pinned banks and joint root history remain open. R96 CP02's pointwise product strengthening of R237 and all-face variable masks are valid; its log-weighted packing firewall prevents trying to extract cheap all-witness hit cuts at the natural R113 independent retention. R96 CP03's uniform independent matching-cut contradiction is valid; arbitrary prime nonuniform cuts not covered. The new result below gives a different all-age root-preserving extraction with conditional full-face caps by using the certified omission bound itself. It is not a restatement of the existing old homogeneous packet masking result or arbitrary colored placement.

## 1. Exact finite rooted omission principle

Let V be any finite actual physical graph, S a true nonempty stock, sigma a probability on S. Fix a finite list of legal injective motifs F_j, each with a specified root role (not assumed symmetric with the others); a motif may be a finite union of fully signed patterns, or any finite relation on actual ordered tuples. Require that for every actual subset T of S containing NO legal tuple of type j wholly within T,
$$
 \sum_{x\in T}d_x\le C_j,\qquad d_x>0. \tag{238.1}
$$
This is an actual unrooted omission certificate on the carrier S. It is not a certificate for arbitrary preset different banks. Root positivity is not an assumption. Root X must have the given prior sigma, all other labels must be actual members of S. Fixed common already checked guard signs for every label of S may be included in this specification.

Let r be the number of motifs (finite, allowed to grow), L>0 and
$$
 p_x=\min(1/r,L\sigma_x/d_x),\qquad
 A=\{x:L\sigma_x/d_x>1/r\}.
$$
Independently assign **each physical label** x to one of r distinct pools R_j with probability p_x EACH, or to an unused pool with remaining probability. For a fixed root x ignore its own assignment entirely. In R_j\{x}, try to find a true labelled F_j tuple through x at its specified root role, with the other labels in that physical pool. Call failure F_j(x) if none exists. The following identity is the crucial step:
$$
 \sum_x p_x d_x \Pr(F_j(x))
 = \mathbb E \sum_{x\in B_j}d_x \le C_j, \tag{238.2}
$$
where B_j={x in R_j : no actual F_j tuple in R_j with x at the specified root role}. Indeed the event F_j(x) as defined with candidate x always present does not depend on x's own assignment, so the equality follows by expanding the expectation. B_j itself is F_j-free: if an actual legal tuple lies inside B_j, its designated root is in B_j and all its other labels in R_j, an immediate contradiction. Apply (238.1) to this actual B_j.

It follows that
$$
 \Pr_{X\sim\sigma,\;\mathrm{pools}}(\text{some rooted motif fails})
 \le \sigma(A)+ L^{-1}\sum_{j=1}^r C_j=:\varepsilon_0. \tag{238.3}
$$
For x outside A each p_x d_x=L sigma_x, so sum (238.2) over j and charge the exceptional A only once. This works even if the source is extremely thin on the original measure, and with arbitrary nonsymmetric root roles. The only required input is the measured atom/omission clip loss and positive budgets. No first assumption about abundance of rooted copies.

On simultaneous success choose one actual rooted copy of each F_j by any deterministic rule. All nonpivot labels are distinct across the motifs because the pools are disjoint, and the original x is shared exactly once as root. The resulting sublaw Q has |Q|>=1-epsilon0, Q_X<=sigma. For every root x and every list of distinct prescribed nonpivot labels y_1,...,y_l, specified in their actual motif roles (or only prescribed to occur somewhere in the union, with no pool specified),
$$
 Q(X=x,\ (y_i)\text{ occur in the specified roles})
   \le \sigma_x\prod_{i=1}^{l}p_{y_i}, \tag{238.4}
$$
if pool identities are specified. For occurrence somewhere among r pools replace p_y by r p_y (or min(1,rp_y)). Proof: conditional on the fixed physical x, every required distinct other label must have received its specified independent pool assignment. Actual deterministic selection and failure deletion can only lower this probability. This is a true conditional full-face upper bound given the one originally prescribed root, before dividing by success. For collisions of incompatible assigned roles the event is zero. No independence of selected motif tuples is asserted or used. If a face omits the root, summing sigma_x gives the corresponding absolute cap. Crucially this is not obtained by merely bounding separate unconditional motif marginals.

There is also a deterministic COMMON reservoir choice (if desired rather than the law): since E sum_j d(R_j)<=r L, Markov bounds both the bad source mass in (238.3) and the total d-cost. One can freeze one system of pools with cost <=4rL and at most 4epsilon0 bad source mass. Every other x has all actual rooted motifs available in these same physical reservoirs; pool overlap never uses the same nonpivot twice. The probabilistic caps (238.4) concern the averaged sublaw, not this deterministic frozen choice.

### History-dependent peer exclusions
A prespecified actual history h conditional on root x can supply arbitrary forbidden lists Z_j(h,x) excluding x. Before selecting the rooted tuple, insist no label in the list occurs in its pool, or discard the record if it does. The total additional conditional failure is bounded by sum_j sum_{y in Z_j(h,x)} p_y, by independent physical assignments and the union bound. The resulting sublaw on (h,x) is dominated by the exact originally supplied source law sigma_x Pr(h|x), and (238.4) holds after multiplication by that history probability. There is NO need to align the histories between separate root samples. This is avoidance of actual peer labels, not a way to force prescribed nonadjacency to a guard with enormous neighborhood. Pay the actual list of its neighbors if that is the exclusion intended; no unmeasured sign is presumed.

## 2. Original optimizer application: no age restriction for atom-power source, arbitrarily many polynomially funded petals

Suppose each fixed motif (or finite completion family) has an ordinary EH exponent for its omission class, e.g.
 max(alpha_card(T),omega_card(T))>=c_j |T|^{delta_j}
 on every actual induced stock T omitting that type. Let u,v be original old prices, uv>=K0 m^s, K0=e^(-xi)p^(-xi) as in R35. Choose fixed B>max_j 1/delta_j and put d_x=(u_xv_x)^B. For any omission stock, the original threshold set uv>=z has both prices >=z and hence both homogeneous cardinal ranks <=1/z. Its cardinality is <=c_j^{-1/delta_j} z^{-1/delta_j}. Integration gives precisely (238.1) with
 C_j=c_j^{-1/delta_j} B/(B-1/delta_j).
If the motif family is a finite collection of literal allowed completions, absence of the whole family is the omission hypothesis; no fixed individual completion is silently substituted.

Let an arbitrary originally supplied root prior satisfy sigma_x<=p^E m_x^{1-a s}, a,E fixed, on one real bank S, no ordinary polynomial width guarantee. In the hard hierarchy M<=p^{-(1-o(1))/s}, s,xi->0, for r<=p^D and L=p^{D+J+3} one has
 r L sigma_x/d_x <= r L p^E K0^{-B} M^{1-(a+B)s}=o(1)
uniformly over every x, even arbitrarily ancient atoms. Thus clip A empty, epsilon0<=p^{-J} eventually for fixed certified motif list with repetitions. Every rooted nonpivot coordinate has the actual conditional envelope
$$
 p_y\le L p^E K_0^{-B}m_y^{1-(a+B)s}. \tag{238.5}
$$
Equations (238.3)-(238.5) give a near-exact original arbitrary individual root source, any prescribed root role, true simultaneous internally signed petals, actual distinct labels, and controlled FIXED-ORDER faces even if the number of petals grows polynomially in p. Whole-record cap has the explicit product of p_y over the entire record; its power exponent necessarily grows with the record length. If the root source has other measured weight profile, retain the exact clip term in (238.3) instead of asserting an automatic narrow-width lemma. All original u,v,m and physical identities are unchanged. The proof does not divide by the probability of an atom-sized externally pinned history.

This is not merely the R232 conditional panel replay: here the ONE source role may be any root role, with no preexisting legal joint master in the bank. The direct estimate (238.2) delivers near-exact root coverage and a product cap for *every donor subface conditional on that exact root* via actual leave-own-coin-out, not finite LP dual bins. R232's all-role leave-one-out envelopes relative to genuine other-role histories are not implied by (238.4) for a NONROOT role. R109 CP02 nearfull panel replication addresses that different interface. No claim that (238.4) supplies all arbitrary pinned prefixes.

## 3. Application to the new six-role canonical pattern

Use Dot1 R113 CP05's actual omission theorem for the family P with seven required positives qa,qb,qx,ay,xy,bz,xz and four required negatives ax,bx,az,by, all other signs free. In its proof the red-sparse absent-pattern laminar interval partition gives a genuine old stable rank contradiction; its dense-red mirror uses nested large red rows and transposes the sparse-blue complement traces, so both orientations are accounted for. Thus the class forbidding every completion of P has an EH exponent, and (238.1) follows on the original actual graph for the completion family, independent of the still unproved general H. This is a real improvement in the free-role architecture.

Taking F_j=P with any designated root role, e.g. q or x, the present principle proves:
- any original AP-dominated source on ANY one already prescribed root role, even on an ultraancient actual S, is covered up to a fixed inverse-polynomial error by real canonical guarded configurations;
- polynomially many distinct five-vertex petals can be provided through the SAME q (or x), using disjoint physical reservoirs. Their internal positive and negative signs are exactly checked; arbitrary inter-petal signs are free;
- exact source-domination and conditional full-face atom-power bounds, including the q-fixed donor caps, have no broad ordinary-marginal input. This also applies if S is a literal previously pinned common cofiber and every petal is allowed entirely in S; every checked common guard bit survives.

This strictly extends the *AP input and conditional rooted face* interface of R113 CP05's polynomial ORDINARY density packing. The earlier theorem remains stronger on its own ordinary regime: it derives ordinary product caps and then numerical ORIGINAL J for freely selected marker banks with a particular physical root planting. Our AP caps may blow up relative to ordinary m at ancient donor ages, so we do NOT infer its numerical J under arbitrary m_{D'} or a previously fixed marker law from (238.4). Nor do we get positive contacts to a fixed foreign marker. One common q source is different from the required already planted joint (a,b,q,x) source.

## 4. Why the proof cannot silently become colored or multi-pinned overlap

The central exact fact was that if bad *individual roots* in a pool contain a valid unrooted tuple, that tuple has a designated root among the bad roots, contradicting their definition. For two roots with a prescribed joint distribution the bad objects are PAIRS of labels, not a vertex subset. Ordinary omission does not bound the weight of the bad-pair relation. Likewise when roles are assigned to different fixed banks, a stock consisting exclusively of one bank may have huge certified power rank and still contain no colored tuple; ordinary (238.1) is then false for the colored family. This is a real logical difference, not a technical cost of the proof.

Even at the simple reduced graph level, take a graph which is disjoint union of a huge clique and one actual P-completion. A freely existing P and individually abundant degree in the clique do not permit prescribed joint q,x adjacent clique labels to have real P-completion: the required q–a,q–b positive contacts confine both markers to the clique, where ax,bx negatives fail. This is NOT a hard R35 counterexample (the old full inherited positive score assumptions are not asserted). It only diagnoses the proposed inference from free motif existence to arbitrary pinned root pairs. In a hard owner, arbitrary predetermined banks require a genuinely new colored extension/rank argument, not sampling more independent copies of the uncolored motif.

The bounded dual-VC low-crossing partition idea was also checked for possible direct generalization of R113 laminar rank payments. The primary source Csikós–Mustafa, *Low-Crossing Spanning Paths via Quasi-Uniform Sampling and their Applications*, https://arxiv.org/abs/2610.32806, Theorem 3, gives a balanced t-partition with a crossing estimate involving n/t^{1/d} and logarithmic factors. On an ultraancient ground set n may exceed every power of p, whereas the old rank invoice needs blocks of polynomial original mass and average crossing cost p^{-o(1)}; inserting t=p^c into that estimate does NOT provide it. Ordinary bounded-VC neighborhood approximation also does not directly price the union of native conflicts. No new crossing partition assumption is inserted here.

## 5. Audit and first remaining implication

Checked actual designated root on arbitrary non-symmetric motifs, independence only of initial vertex assignments, no physical repeated nonpivot labels, exact good-root sum, rolewise vs anywhere occurrence cap, clip exceptional root charged once, rank-power threshold integration, and hard M hierarchy when r grows polynomially. Exhaustively checked (238.2) for 40 random 7-vertex graphs and nonuniform coin vectors using P3 with its middle vertex as designated root, scaling d by the exact largest P3-free subset; maximum identity residual 3.4e-16, no violation. This is a check of the actual finite identity only. All mathematical inequalities above analytic; no Lean and no new workers on this auto tick.

R96 CP02's pointwise minimax bound r_u(x)r_v(x)>=exp(-eta 1_{S=V})u_xv_x sigma_x^(2-s) is valid by the original uncentered score comparison; this is stronger than the uniform-floor R237 estimate. Its logweighted actual high-rank rooted packing rules out the R113 natural cheap ALL-witness cut strategy; do not revive that contradicted sufficient condition. R96 CP03's uniform-profile matching cut uses independent actual stable packet receipts and an uncolored induced matching cover. A general fixed H may not have such a cut; a colored multi-root matching cannot be replaced by an uncolored one. Neither that result nor the present reservoir theorem supplies cross-petal signs.

**OPEN first implication:** from fixed-H absence and full original optimization, force the *colored/pinned extension* (actual same original a,b,q,x and all specified donor-bank profiles) with controlled original joint law, or a genuine full-score violation if it fails. The uncolored free pattern omission and arbitrary individual root envelope are now available as certified input, with no need to redo separate wings. The exact source-preserving root reservoir theorem does not prove fixed-bank narrow-role width, pinned strict overlap, cyclic consistency, or general EH. Free original J is the separate verified Dot1 CP05 result, not a full closure.
