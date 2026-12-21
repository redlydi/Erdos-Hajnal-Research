# Mean-error physical atlas and quantitative frozen columns

Status: PROVEN two finite estimates with the stated hypotheses. Canonical strict overlap, the global cover-or-prescribed-lift dichotomy, and general Erdős–Hajnal remain OPEN. No Lean compilation.

## 1. Mean-error atlas theorem (no per-vertex error cap)

Let disjoint nonempty physical banks B_i have positive masses w_i under one measure mu. Give each unordered pair of banks a symmetric nominal bit J_ij; W has precisely the real wrong cross pairs as edges and no inside-bank pairs. Put d_ij = (mu x mu)(E(W) in B_i x B_j)/(w_i w_j), counting the B_i-to-B_j direction once, and delta = (sum_{i<j} d_ij)/binom(k,2). There is no bound on an individual wrong row, or even on an individual d_ij.

Use integer 64 <= h <= s/64, s <= k/4, delta h <= 2^-18, and c=2^-14. Either:

(A) At least h/2 distinct original banks retain genuine subsets of respective masses >=w_i/(256h), and every cross bit between these subsets equals J_ij; or

(B) At least k/2 original banks have a stock of mass >=c w_i consisting of vertices each serving as the center of some induced rainbow W-P3 on >=c(k/s)^2 different unordered partner-bank pairs.

This extends the pointwise-cap version in dot1-near-pure-atlas-or-real-common-donor.md. The new ingredient is allocating concentrated and diffuse component slices differently. All mass, ranks, deletions and signs remain on physical labels.

### Sampling and actual deletion

Assume (B) fails. Restrict to at least k/2 low banks, removing all their high centers. Sample s banks uniformly from that stock. Conditional on retaining a low center's bank, the probability of choosing any of its partner pairs is <=8c by a union bound, using (s-1)(s-2)/((k/2-1)(k/2-2)) <=8(s/k)^2. Delete the offending centers; expected summed removed relative mass is <=9cs. With failure probability <=144c, at least 3s/4 banks retain >=3/4 of their own old mass. There is no rainbow induced P3 on the survivor. The average of the ORIGINAL d_ij on the low stock is <=5 delta (k>=16384); with failure probability <=1/4 its average on the s sampled banks is <=20 delta. These two conditions hold simultaneously for some sample. Keeping only the >=3s/4 good banks increases the average to at most 40 delta, since the total cost only decreases and binom(s,2)/binom(ceil(3s/4),2)<=2.

In a cross-edge colored graph with no rainbow induced P3, every connected component that uses >=3 colors is complete BETWEEN its colors. To see it, start from an edge in a nontrivial two-color component and take the first exit to a third color. The exit and its predecessor and an opposite-color companion form a triangle (otherwise a forbidden P3). Grow this complete-cross set by an attached vertex x. Through its attachment y, x sees all reached vertices of colors outside their two colors; any third-color reached neighbor of x then forces x to see every reached vertex of y's color. Induction proves the claim without requiring any bits on same-color pairs. Keep these components classified here, BEFORE the next bank sample.

Sample h banks from the good stock. Remove vertices in old two-color components whenever both of their colors are selected. Conditional on one bank being selected this costs at most (h-1)/(ceil(3s/4)-1) < 1/47 in expected relative mass. Total expected relative cost is <h/47. Thus with failure probability <16/47 at least 3h/4 selected banks still retain >=w_i/2. With failure probability at most 1/4 their ORIGINAL cross cost sum is <=160 delta binom(h,2)<=80 delta h^2 (by random sampling and Markov). Jointly enforce these bounds, retaining only the >=3h/4 banks that have mass >=w_i/2. If delta=0 the corresponding cost tests are automatic.

### Allocate rather than trim concentrated components

For each old >=3-color component C let a_i(C) be its surviving slice mass divided by w_i. For any distinct selected banks sum_C a_i(C)a_j(C) <= d_ij by the literal complete cross graphs on disjoint components. Retained isolated vertices never conflict. Let tau=1/(256h). Call a bank concentrated if the sum of its a_i(C)>=tau slices is >=1/8. Independently in each concentrated bank reserve ONE of those slices, in proportion to its a_i(C). For a specific C this has probability <=8a_i(C); a pair of concentrated banks reserves the same C with probability <=64 d_ij. Mark both colliding banks for deletion (union bound). Expected marked count is at most 128 times the sum of d_ij over concentrated-concentrated pairs. Each unmarked concentrated bank retains its reserved slice, hence >=tau.

A diffuse bank keeps only isolates and slices <tau in components NOT reserved by ANY concentrated bank, even if the reservation collided. Before reservations this eligible stock was at least 3/8 by the definition of diffuse. Expected relative mass lost to reservations is <=8 sum_j d_ij over concentrated j, and the chance to lose more than 1/8 is <=64 sum_j d_ij. Consequently the expected number of diffuse banks with eligible stock <1/4 is at most 64 times the sum over concentrated-diffuse pairs. All d_ij here refer to the original owner.

Given the reservations, allocate each unreserved component independently one uniform home among the original h slots, whether or not its current survivors occupy that home; retain only eligible slices in the assigned bank and keep eligible isolates. A diffuse bank of eligible stock >=1/4 has expected retained normalized mass E>=1/(4h) and variance <=tau E (sum independent terms of size <=tau; isolates deterministic). Chebyshev gives probability <=4tau/E<=1/16 of falling below 1/(8h). The expected survivor count is at least (15/16)(3h/4) - 128(80 delta h^2) > h/2. Every surviving slice meets the threshold tau, and there is no surviving wrong pair across banks: old two-color components have no pair, every other component is represented in at most one bank. This proves (A). All probabilistic choices are finite, so the positive bound gives an actual deterministic family.

### Application: coarse banks are free in the sparse sign

Let G have original probability measure mu, max x mu(N(x)) <=1/p, and stable floor alpha_u(T)>=B mu(T)^t on every physical T, with alpha_u(G)<=1. Consider ANY k disjoint original banks of total mass beta, each w_i>=beta/(Kk). With J all zero,
```
sum_{i<j} d_ij <= (Kk/beta)^2 * beta/(2p),
delta <= K^2 k/(beta p (k-1)).
```
The second inequality uses a sum of true edge masses, not uniform row control on the restricted banks. If h times the last bound is <=2^-18 and B(h/2)(beta/(256 K k h))^t>1, outcome (A) contradicts literal independent-rank addition. Thus (B) holds in every such partition. It gives repeated genuine common donors in many actual center banks; each record is an induced P3 in G. The same argument applies in the complement using the clique floor. The hypothesis on the selected banks' total mass must not be dropped: the mean bound worsens by 1/beta.

Example scale: with fixed K, beta bounded below, B=p^(-o(1)), t=o(1), k=p^(gamma+o(1)) for fixed gamma>0, take s=floor(sqrt(k)) and h=floor(min(s/64,p*beta/(2^20 K^2))). All requirements hold for large p. If the owner permits a fine partition with gamma>1, this estimate still works; a worst-case per-row error cap for those banks would not follow from overall degree. The theorem does not force any PINNED pair of partner banks, a triple of positive contacts on one apex, or constant-mass retention in (A).

## 2. A robust frozen-column inequality (independent calculation by Astra 6.2 Ultra, checked against Dot-3)

Fix one real marker a, a true donor domain D, and C subset D minus N[a] of mass w>0. Let nu be any law on real opposite markers b distinct from a and outside D, and assume 0<s<1 and alpha_u(T)>=K mu(T)^s holds on physical T. For each b let Q_b=D intersect N(a) intersect N(b), P_b=(D intersect N(a)) minus N(b), R_b=(D intersect N(b)) minus N(a). Assume there is no actual x in C missing b and seeing a point in EACH of Q_b,P_b,R_b, for any supported b. Donor-donor bits are free. Set delta_0=Pr_{x~mu_C,b~nu}(x misses b and misses either Q_b or P_b), and d(x,x')=Pr_{b~nu}(b distinguishes x and x'). Then for every integer r>=1 and 0<eta<1,
```
Pr_{x,x'~mu_C independently}(d(x,x')<eta) + (1-eta)^r
  >= (K w^s/alpha_u(C))^(1/(1-s)) * (1-r delta_0)_+^((2-s)/(1-s)).
```
Here “misses a set” means has no neighbor in it; all samples of x maintain the same physical C. Sample r independent genuine markers; remove all their bad rows from C. Expected remaining mass is at least w(1-r delta_0)_+. Partition the survivors by all r bits. If two rows with different words had a true edge, take a differing b and orient them so that x misses b and x' sees it. Then x' belongs to R_b and supplies the third wing to x; by survival x already sees Q_b and P_b, a contradiction. Thus the literal cells are pairwise anticomplete, and K sum m_i^s <= alpha_u(C). Hölder: sum m_i <= (sum m_i^s)^(1/(2-s)) (sum m_i^2)^((1-s)/(2-s)). Therefore their square-mass sum is at least (K/alpha_u(C))^(1/(1-s)) times surviving mass to power (2-s)/(1-s). Average by Jensen. Untrimmed bit agreement for fixed x,x' has probability (1-d(x,x'))^r; survivor agreement is no more likely. Divide by w^2 and split the distance tail at eta. This proves the bound, without assuming independent conditional successes for donor wings.

This converts sufficiently reliable REAL two-wing tests plus dispersed real marker words into a bare corner. The next inequality pays the true weighted error and produces a lower bound on the three-wing integral under explicit hypotheses. It sharpens the exact frozen-module implication, but no proof forces the needed dispersion/reliability in the hard weighted regime.

### Upgrade to the ordinary three-wing integral

Assume positive old u and alpha_u(G)<=1. For a wing F write n(x,F)=sum_{y in N(x) intersect F} mu_y/u_y, and let j=E_b sum_{x in D missing a,b} mu_x product_{F=Q_b,P_b,R_b} min(1,n(x,F)); this is the original three-wing integral, rather than a synthetic coupling. Now do NOT assume zero corners. For 0<theta,epsilon<1 put delta_theta=Pr_{x~mu_C,b~nu}(x misses b and either n(x,Q_b) or n(x,P_b) is <theta). Take a bin size m0>0 and let c0=2^(-1-s)(1-4r epsilon/m0)>0. Then
```
Pr(d(x,x')<eta) + (1-eta)^r + 2m0/w
 >= (c0 K w^s/alpha_u(C))^(1/(1-s))
    * (1-r delta_theta-r j/(w theta^2 epsilon)-m0/w)_+^((2-s)/(1-s)).
```

For each of the r genuine sampled markers delete negative x if it is bad in one of the first two arms or if n(x,R_b)>=epsilon. The second case, when both first arms pass, contributes at least theta^2 epsilon times its original mass to that marker's integral. The expected survivor mass is at least w(1-r delta_theta-r j/(w theta^2 epsilon)) by a union bound (a negative bound is harmless). Keep all trace cells of mass >=m0 as bins and pack smaller WHOLE trace cells greedily into bins of mass in [m0,2m0); discard one leftover of mass <m0. Thus a trace word never occupies two bins. For each bin S of mass m there is an actual random stable packet with Pr(i included)<=4 mu_i/(m u_i) and expected u-weight >=K(m/2)^s/2. For completeness, the dual for maximizing expected stable packet weight under those marginal caps is inf over 0<=g_i<=1 of
```
  (4/m) sum_{i in S} mu_i g_i + max_{I stable in S} sum_{i in I} u_i (1-g_i).
```
Finite LP duality yields equality (the zero packet is feasible); larger g_i can be clipped to 1 without altering the maximum, since negative-weight vertices can be left out. If the first term is at least 1 the bound follows from the ambient stable cap and the floor. Otherwise at least m/2 of the bin has g_i<=1/2 by Markov, and the rank of this genuine subset gives the claimed lower bound on the second term.

Draw the packets independently across bins. For each actual inter-bin selected edge, a differing sampled b has a negative and a positive endpoint. Delete the negative endpoint for all such witnesses. Conditional on a selected negative x, its bin is independent of every other bin, so the probability of ANY such conflict at a given b is at most (4/m0) n(x,R_b) <4epsilon/m0, by the true other-bin marginal caps. The retained union is genuinely stable. It follows that alpha_u(C)>=c0 K times the sum of binned masses to power s, for every fixed sample. Repeat Holder and Jensen as above with the post-packing mass. Packing adds at most 2m0 w to the square-mass sum relative to literal trace collisions: only the packed small bins can contribute excess and each has mass <2m0. This gives the inequality. Parameters falling strictly on its contradictory side force a positive quantitative lower bound on j by rearranging, including a fixed inverse power when all the surviving margins and scales are fixed inverse powers. There is still no forced bound on delta_theta and the distance tail in the same pinned physical scope.

## 3. Synthesis and checks

Pinned inputs for this run: Dot-1 65867190011dfff037ef85f3e920fe481b46b240, Dot-2 22e86fc377ed7316d325715ca976a1a81d8699a7, Dot-3 6ae701bbb9569159d0df3014d6d5f9151eb5b753, Astra 56fa40b5868f6d734115c2f08eca4e3cd4695d16. Dot-2's exact Hall dual accepts a true shared receiver, not unrelated projected choices. Dot-3 transfers a true common-wing fan; Astra has joint three-wing laws above the refined income threshold. Section 1 removes the previous pointwise atlas premise for an UNTYPED branch. Section 2 identifies a precise rank-vs-dispersion test on a pinned branch. Their hypotheses do not imply one another. The first open bridge is to force enough two-wing completeness AND marker separation on the same broad guard-negative C (or prove the contrary is cheaply payable using the original optimizer). No general EH exponent follows.

Finite audit: 12,167 small triples of token-slice arrays, including zero slices, checked against the exact concentrated-reservation collision and diffuse expected-loss inequalities. Also checked the stated sampling/slack constants. Enumerated 262,144 labeled two-column assignments and internal donor graphs on four donor labels; all 256,480 no-corner cases satisfy the frozen anticompletion conclusion. These are supplementary checks; the arguments above give the universal finite estimates. No Lean run.
