# R236 — Cardinality-free balanced masks: exact source, ancient tags, and measured atom granularity

**PARTIAL.** Original R35 LOG only. Parent R235 46c0524fd0ed89b6bbe87804c15357c3bc136e03. Synchronized Dot1 d990b23881b104cd6550ff07d76afb75c7821e56 (R111 audit addendum), Dot2 be9002b44aa74f4c26fe26c54af74d0966f11416 (R94 CP03), Astra 0190ba3f028ff06c0a81dbfc9d8ebac0b0b5d83e, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Read all intervening proofs. Dot2 R94 CP03 is a genuine repair of the R235 old-Palm problem for polynomially many sufficiently large physical histories; R94 CP02's three-bank version also correctly refutes choosing a favorable EXACT decomposition under reduced fixed-prior assumptions. Its full owner hypotheses are not satisfied. Here we remove the polynomial-history-count and uniform lower tag-mass restrictions from the masking step. We isolate the actual additional obstruction for retaining many supertiny histories: weighted atom granularity, not cardinality of the tag list itself. This is not a removal of R234's ancestor-score invoice.

## 1. Input and measured granularity

Use original old feasible prices u,v, exact old positive prior m on real V, original scale p>=1, max atom M, and active row mixture theta with 0<=theta<=1, E_m theta=1/p. The original chosen sparse open rows have mass<=1/p. Use the actual original R35 proper comparison (2) and its fixed-prior local price dual (6), not a LOGCARD coefficient. Put t=s+xi.

Take ANY finite list of actual cold histories h, with lambda_h>0, sum lambda_h=alpha<=1. At every history k>=2 fixed roles of shares pi_i^h>=pi_min>0 and probability priors rho_i^h on actual original physically allowed cofibers. The measured source submeasure satisfies
$$
 \sum_h\lambda_h\sum_i\pi_i^h\rho_i^h\le m.
$$
Write residual r0=m minus this submeasure; it need not have zero mass. This covers the actual near-exact R111 / R92 endpoint packing without a lower bound on its residual. Fix the required index signs T, and assume history-weighted native areas of the actual independent conditional pair priors are at most b per pair. This is the R234 conditional area input, with original red/blue tariffs and provisionally closed equality as there. It does NOT postulate global compatibility.

Write c_hi=lambda_h pi_i^h/k, and define the measured rounding defect
$$
 \mathcal D=\sum_{h,i}k\min\left(2c_{hi},\sqrt{c_{hi}\,\mathbb E_{\rho_i^h}m_X}\right).\tag{236.1}
$$
There is a sharper version replacing each min by the actual square-root of the variance, or, splitting light and heavy atoms, by
$$
 \mathcal D_*=\inf_{\gamma>0}\left[2\sum_{h,i}\lambda_h\pi_i^h
       \rho_i^h\{x:m_x>\gamma c_{hi}\}+\alpha\sqrt{\gamma}\right].\tag{236.2}
$$
In all statements below call D0=min(D,D_*). Neither expression depends on a bound for the number of histories. For example, countably many finite approximations with arbitrarily small tag weights are usable if their weighted underfunded-atom tail in (236.2) is small. A uniform relative atom cap m_x<=gamma c_hi on the allowed supports suffices but is not assumed. The actual criterion is weighted tail mass.

## 2. A randomly tagged true partition and a different row estimate

Independently for each original physical label x, assign it to one cell A_hil (l=1,...,k) with probability c_hi rho_i^h(x)/m_x. With remaining probability r0(x)/m_x place it in the residual A_0. These sum to one. Each cell has the actual allowed original sign profile. Later for each h choose an independent uniform permutation sigma_h of its k roles; retain role sigma_h(l) in tag (h,l) and multiply its original m_x by k. Retain the residual A_0 at multiplier 1. Discard all other vertices, no relabeling or graph editing.

For every fixed system of permutations, randomness over the independent vertex assignment makes the raw measure Z0_x independent across physical vertices, E Z0_x=m_x, 0<=Z0_x<=k m_x, Var(Z0_x)<=(k-1)m_x^2. The reason is exact balancing: for each h each i is selected for exactly one l; among its k equiprobable tag labels the retained probability is 1/k. Thus for every row R, E Z0(R)=m(R), Var(Z0(R))<=(k-1)M m(R), even with residual. This bound is UNIFORM in the permutations and the history count. We need only good masks on average, not uniform row control across all assignments or all masks. This removes R94 CP03's sum-over-tags row-error factor.

Set chi=(pM)^(1/8), suppose chi<1 (only the small hard regime is useful). For a mask with raw g0=Z0(V), declare actual bad centers B={x: |Z0(N_red(x))-m(N_red(x))|>chi/p}. Treat the mask as bad if |g0-1|>chi or m(B)>chi. Under joint randomness of assignment and permutations, Chebyshev and Markov give
$$
 \mathbb E m(B)\le(k-1)\chi^6,\qquad
 \Pr(\text{bad mask})\le (k-1)M/\chi^2+(k-1)\chi^5\le 2k\chi^5.
$$
No union bound over the old label count, no VC assumption, no minimum atom assumption. For a fixed assignment let d_x=1-E_\sigma[Z0_x 1_{good}1_{x\notin B}/m_x]. Since E_\sigma Z0_x=m_x on EVERY fixed assignment, d_x>=0. Weighted total loss L=sum m_x d_x <=k(Pr_\sigma(bad)+E_\sigma m(B)). Its assignment expectation is <=3k^2 chi^5.

Meanwhile E_assignment sum_hil |m(A_hil)-c_hi|<=D0. For (236.1), each cell's variance is <=c_hi E_rho m_X, and the L1 difference is at most 2c_hi in expectation. For (236.2), split the source contributing to a cell into atoms m_x>gamma c_hi and the rest. The former have expected absolute error <=2c_hi rho_i(heavy), and the latter variance <=gamma c_hi^2. Sum over l,h,i. This is an averaged absolute mass defect, not an assertion that every prescribed arbitrary cell is broad.

For a required pair ij, actual native area numerators in cell pair A_hil x A_hjl have expectation equal to c_hi c_hj times original native area excluding equality: assignments of DISTINCT original labels are independent, and equality is impossible between different cells. Therefore the nonnegative random intended-weighted quantity
$$
 N=\sum_{h,l}(\lambda_h/k)\sum_{i<j}
 \frac{\sum_{x\in A_{hil},y\in A_{hjl}}m_xm_y
   1_{required\,sign\,ij}/\max(w_{ij,x},w_{ij,y})}{c_{hi}c_{hj}}
$$
has expectation <=binom(k,2)b. Here w_ij=u for required red and w_ij=v for required blue. By Markov with factor 4 for each of the three nonnegative random quantities, there is ONE assignment with L<=12k^2 chi^5, mass defect <=4D0, and N<=4binom(k,2)b. If a bound is zero the variable vanishes almost surely. Freeze that one assignment.

## 3. One common approximate old-reference law; no forbidden role co-occurrences

For the chosen assignment set tau=chi^2 and S={x:d_x<=tau}. Then d=m(V\S)<=12k^2 chi^3. Restrict to chi small enough (depending just on k) that d<1/4 and (1+k)chi+kd<1/4. Use good masks only, delete B from each such mask and delete V\S from every mask. Write Z for true retained raw weights, g=sum Z. For EVERY good mask
$$
 |g-1|\le(1+k)\chi+kd,\qquad
 y_{\operatorname{supp}Z}(Z/g)\le(1+\chi)/(pg).
$$
Indeed for a surviving center original open row mass before deletion was <=(1+chi)/p by construction, deletion only reduces it, and raw atoms <=kM<1/p for small chi. Also \hat m=E_\sigma[Z1_good] obeys (1-tau)m_x<=hat m_x<=m_x on S and is zero outside. Set A0=sum hat m and mix good masks with original probabilities multiplied by g/A0. Their normalized prior barycenter bar rho=hat m/A0 has
$$
 \bar\rho\ge(1-\tau)m_S,\quad
 \|\bar\rho-m\|_1\le 2d+\frac{2\tau}{1-\tau}.
$$
Here m_S is the true normalized original restriction. This restores the common source protection without comparing the smallest actual atoms.

On each retained support use the original R35 comparison:
$$
 G_u(\rho)+G_v(\rho)\le sD(\rho\Vert m)+\xi\ln(p y)+\xi(1-pE_\rho\theta)
$$
(drop the favorable -eta proper-support term). Since D(rho||m)=rho(A_nonresidual)ln k -ln g, averaging the true comparison over the weighted mask law yields
$$
 B_0:=s\ln k+O_k\bigl(t(\chi+d)+\xi p(d+\tau)\bigr)
$$
as an upper bound on the average sum of old local price gains. If desired the leading term s ln k can be reduced to s ln k times m(A_nonresidual)/A0, capped at 1; this measured mass is at most alpha+4D0. The activity term is bounded only AFTER averaging; no assertion of good active rows in every mask is needed.

For each sign and each actual good mask choose the actual compatible packet law from the exact original fixed-prior local dual G_w(rho)=min D(rho||r_R^w), where r_R^w(x)=w_x Pr(x in packet), packets have old w-rank<=1. Mix with the SAME weighted good-mask law to get one reference r_w supported on S. All physical packets of either sign meet at most one role in EVERY tag (h,l). The restriction or mixing cannot create another co-occurrence. Joint convexity, followed by the decomposition bar rho=(1-tau)m_S+tau nu and the mixture KL entropy identity, gives
$$
 \boxed{D(m_S\Vert r_u)+D(m_S\Vert r_v)\le
 \frac{B_0+2h_2(\tau)}{1-\tau}.}\tag{236.3}
$$
References are genuine subprobabilities, with cemetery completion. Both are positive on S because finite KL and bar rho>= (1-tau)m_S. This argument uses true old prices throughout; references need not equal m. For the measured regime
$$
 t(\chi+d)+\xi p(d+\tau)+h_2(\tau)=o(s)
$$
the RHS is s ln k+o(s). In the hard window M<=p^{-(1-o(1))/s}, s=p^{-o(1)}, this measured condition holds. No restriction on lambda_min or the number of tags appears in (236.3). Outside the measured window retain the exact error bound, not a claimed asymptotic improvement.

## 4. Retaining a genuine mixed-cold source rather than only empty formal tags

The preceding packet law exists whether or not D0 is small. To import the R234 mixed index gain, some true tags must retain ALL positive role masses. Let c'_hil=m(A_hil cap S), and total Delta=sum_hil |c'_hil-c_hi|<=4D0+d. Declare a tag (h,l) bad if some i has |c'_hil-c_hi|>c_hi/2. Such tags have total intended mass <=2Delta/pi_min, since c_hi>=pi_min lambda_h/k. Their actual total mass <=2Delta/pi_min+Delta. Do not silently drop them; unite their actual cells with A_0 cap S as a residual unsplit history (or keep as separate unsplit histories). On each remaining true (h,l), all k roles have positive actual masses, true role shares >=pi_min/3, and physical conditional priors are normalized m on these actual cells. Their joint barycenter, with the residual, is EXACTLY m_S. The total measured good-tag native-area average is at most
$$
 \frac{6}{m(S)}N\le \frac{24\binom{k}{2}}{m(S)}\,b. \tag{236.4}
$$
Indeed numerator can only decrease after deletion, each of the two role denominators is at least half the intended c, and actual tag weight is at most 1.5 times lambda_h/k divided by m(S). Total actual good-tag mass in m_S at least (alpha-(2/pi_min+2)Delta)/m(S), truncated at zero. Thus when D0=o(1), the entire old source (up to its original residual and o(1)) still has genuine mixed-cold role clusters.

Apply R234 on these real full-role tag parents and their true pi, with measured area and fixed compact positive simplex. R235's chain rule with the approximate reference (Dot2 R94 CP01 §4) now has zero wrong-role posterior repair on ALL these histories, for both signs. The single old-reference KL tax is bounded by (236.3); aggregate reference tax versus m is D(m_S||r_w)+ln m(S), exactly as R94 CP03. Neither an unverified conditional common master nor independence of shared role witnesses is used. The residual is real and is not included in the mixed gain. Retagging does not preserve the original Gibbs partition function or original individual history labels as conditional probabilities; it gives a NEW actual source family with legal bank membership and the measured area (236.4). This is sufficient for R234's local debt, not for direct pinned q-root replay.

For entropy accounting, the assignment's history alphabet need not be polynomial. Concavity gives E_assignment H(cell-mass vector)<=H(intended cell-mass vector) including residual, and collapsing role labels gives the analogous true history entropy upper in expectation. It does not imply a small entropy for the one selected assignment. If necessary use a measured actual entropy of that frozen assignment; do not insert a polynomial log alphabet bound. One may require smaller factors of failure by increasing the three Markov multipliers, then use an additional multiplicative entropy bound on the selected assignment by restricting to their joint good event. None of these bounds guarantees the ancient ancestor bill in R234 (234.7) is small.

## 5. Granularity barrier is real; exact first remaining step

The new formula (236.2) is strictly weaker than a polynomial tag-count requirement. For example a family with superpolynomially many tags of comparable age a, each intended mass at least a^{1/2}, and each physical atom <=a on those tag supports, has D0<=sqrt(a^{1/2}) (choose gamma=a^{1/2}); the old CP03 uniform tag-count condition can be unusable, but this theorem does not pay that count. At arbitrary ages the measured weighted tail decides.

Conversely, an arbitrary sequence of named tag masses need not admit a physical partition with small L1 mass error: take a fixed actual split family and repeat identical guard histories Q times with shares divided by Q (or many distinct guards with identical allowed banks). If n physical labels are available, at most n cells can be nonempty; when every intended cell mass <=C/Q and Q>>n, the L1 defect from an exact intended probability vector is >=2(1-nC/Q). This counterexample is to a tag-by-tag physical disjointization assertion, irrespective of how good the old price witness is. Repeated identical tags may obviously be compressed; the construction does NOT prevent alternate tag selection or disprove the hard R35. A huge raw tag entropy need not be mutual information: redundant histories can be independent of X. Therefore a large D0 cannot automatically be converted to an original entropy-score improvement. This is why the exact source condition by itself does not prove all arbitrary ancient histories usable.

**OPEN:** force a low-granularity source selection on required ancient banks (or a strict old-score violation if every usable selection fails), AND pay the actual common-history bill in R234/R235. In the ordinary F=H-edge exact-source construction R111 has a fixed polynomial history dictionary and D0 tiny, so this extension is not a new unconditional proof in that regime. Dot1's genuine nearwhole exclusive-trace bypass is verified under its proper restricted geometry and the prime module caveat. No assertion that arbitrary prime H has it. Do not claim Narrow-role width, strict overlap, cyclic consistency or general EH solved.

Audit: finite exhaustive 20,736 assignments with four unequal old atoms, three histories, two roles and nonuniform shares verifies exact row expectation/variance for fixed balanced permutations (max numerical error 5.3e-15) and mass-defect bound. All concentration, pruning, source, area and KL arguments above analytic. No Lean or new agents on this auto tick. R94 CP02's strengthened unique-decomposition Palm example, R94 CP01 approximate-reference formula and CP03 balanced assignment checked; no substitution of original and local prices.
