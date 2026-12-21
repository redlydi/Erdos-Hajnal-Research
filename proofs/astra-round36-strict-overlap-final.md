# Round 36 · Strict overlap on prescribed banks

**OPEN.** Theorems 1–3 below give a new way to force an actual signed star and a necessary sparse cut on failure. In particular there is a conclusion at arbitrarily low income when the two restricted marker priors are visible on the same broad set of common receivers with the stated positive stock. The necessary cut under the stabilized hypothesis is between two actual sets of mass $p^{-o(1)}$. In a range extending into low income it has a large flow under the original prices, yet every such flow of substantial mass must have high ordinary information. Neither conclusion rules out all failures.

[Audit and finite checks](../notes/astra-round36-strict-overlap-audit.md) · [Handoff](../notes/astra-round36-handoff.md)

## 1. Statement and scope

Use [Round 35 §§1,3,4,8](astra-round35-strict-overlap-full-optimization.md) with its original graph, probability $m_i=\mu_i$, stable and clique prices $u,v$, and positive minimum-order optimum of
$$
 sH(\rho)+E_\rho\log(u'v')-\xi\log y_T(\rho).
$$
Here $u',v'$ satisfy the two rank budgets on the actual support $T$, and $y_T$ is the maximum of the largest atom and the smaller of the two maximum open row masses. Put $P=\log p$, $t=s+\xi$, $K=e^{-\xi}p^{-\xi}$. We use $p\to\infty$, $s,\xi,s/\xi\to0$, $\max_i\mu(N(i))\le1/p$, $M=\max m_i\le p^{-(1-o(1))/s}$. We use the original consequences
$$
 u_iv_i\ge K m_i^s,\qquad
 \alpha_u(S)\omega_v(S)\ge e^{-\xi}\mu(S)^s\max(1/p,\mu(S))^\xi .
 \tag{36.1}
$$
In particular for a probability $\rho\le p^L\mu$ the old stable packet with exact weighted inclusions $b\rho$ exists for $b=(1-s)Kp^{-Ls}$, by [Round 31 §1](astra-round31-strict-overlap-closure.md). For $\mu_S$ one can also take $b_S=(1-t)e^{-\xi}\mu(S)^t$. These are laws on actual stable sets with the unchanged prices. We only invoke proper-support comparisons through proved consequences. There is no assumption about a positive excess after repricing.

Keep $A,B,D,D'$ and the planting of Round 35 (4) fixed. In particular $\mu(D^c)\le p^{-c}$, both disjoint outside marker banks have mass $\ge p^{-D_*}$, $\mu(D')\ge p^{-\beta}$ and both hit probabilities there are $\ge p^{-h}$. Given the plant, markers are independent in their specified positive fibers. Write $R$ for their marginal. The target is polynomial mass on this law. One can retain a particular sign $\sigma$ of $ab$ if $R(\sigma)\ge p^{-g}$ for fixed $g$. Without a sign request one of the two signs has probability at least $1/2$.

For $a,b$ the labels $x,q,y,z$ in $D$ have words $00,11,10,01$ respectively, with $xq,xy,xz$ positive. These are all the edges and nonedges in the six-role question of Round 35, with the actual sign of $ab$ retained. No donor chord is prescribed there. Put
$$
 n(x,F)=\sum_{j\in F\cap N(x)}m_j/u_j,\qquad
 j_\sigma=E_R{\bf1}_\sigma\sum_{x\in W_{00}}m_x
 \prod_{F=W_{11},W_{10},W_{01}}\min(1,n(x,F)).
$$
The pinned statement for *every* individual $(a,b)$ differs from this assertion. See the [audit](../notes/astra-round36-strict-overlap-audit.md) for the scope obstruction.

We count success only with one joint sublaw. After one polynomial downscaling it has history and apex marginal bounded by the planting times $m_x$, every role unary bounded by $\mu$, and each required signed pair bounded by $m_i m_j/\max(w_i,w_j)$ with $w=u$ for edges and $w=v$ for nonedges. A constant further factor pays pooled uses. The intended arm bounds at a fixed history are $m_x m_y/u_y$ times the history mass, and $m_x$ times the history mass after summing the arm. These imply a lower bound for $j_\sigma$ up to a power, as checked below. All power exponents are fixed before the limit.

### Working with a common stock

First work conditionally with a product $\tau_A\tau_B$ of restrictions of the two given marker priors at one plant. Let $U\subset D$ have polynomial mass. For a fixed integer $H\ge 4$ take accuracy $E=100(H+1)$. Assume each retained marker misses at most $p^{-E}$ of $\mu_U$ and the product has wrong marker sign probability at most $p^{-E}$. Section 5 obtains this situation on the stabilized input of Round 35 without changing the assigned banks. For a free marker sign omit that error throughout. Write $d_i(x)=\tau_i(N(x))$, $i=A,B$.

A common receipt is an actual edge measure $\Gamma(q,x)$ from $\mu_U$ to $D\setminus U$ with first marginal $\le\mu_U$, second marginal $\ell\mu|_W$ (unnormalized restriction), and entry bound $\mu_U(q)m_x/\max(u_q,u_x)$. We take $\ell=p^{-o(1)}$. On $W$ use its conditional kernel $Q_x$. Receipts used below are constructed, with no given income needed.

## 2. A transversal of actual marker pairs

**Theorem 1.** If the subset of $W$ on which both $d_A(x),d_B(x)\ge p^{-H}$ has original mass at least $p^{-1/4}$, there is polynomial joint success. No lower bound on $b/t$ is required. In particular the *total* mass of this kind of receiver is small on a failed common receipt.

**Proof.** Discard vertices with either $d_i>p^{-1/2}$ at cost $\le2p^{-1/2}$ by integrating the sparse rows. Within two dyadic bands $r_i\le d_i\le2r_i$ retain a set $T$ of mass at least $p^{-1/3}$, with $r_i\ge p^{-H}/2$. Draw independent lists of $k_i=\lceil1/r_i\rceil$ markers from the two priors, with replacement. Keep a vertex if it sees exactly one position of each list. This happens with probability bounded below by an absolute constant, by $k_i d_i(1-d_i)^{k_i-1}$ on each side.

Call a list pair admissible if all cross signs are correct and the mass of $x\in W$ with $Q_x$-probability greater than $1/2$ of missing some sampled marker is at most $p^{-1}$. Failure probability is at most
$$
 k_Ak_B p^{-E}+2p(k_A+k_B)p^{-E}/\ell.
$$
This uses the actual first marginal of $\Gamma$. Remove those bad $x$. By the expected retained mass and the bound by $\mu(T)$, with probability bounded below a pair of admissible lists leaves at least $p^{-1/2}$ mass.

Color a retained vertex by its two unique hit positions. A row or column of colors weighs at most $1/p$, by the sparse row of the corresponding marker. Drop cells of mass below $p^{-2H-4}$, losing $O(p^{-4})$. Greedily choose $k=\lfloor p^{1/4}\rfloor$ cells with distinct rows and distinct columns. Each choice excludes at most $2/p$ additional mass. Denote the actual cells by $C_i$. A center in one cell with positive neighbors in two other distinct chosen cells gives the private arms. Use the A position of the first neighbor and the B position of the second. Uniqueness forces both foreign nonedges and both center nonedges. Even if a sampled marker repeats, it cannot occur as a unique hit at two different positions.

We show this star survives a cheap deletion. On the union of the chosen cells charge each vertex $m_x$ and each actual unordered edge $m_xm_y/\max(u_x,u_y)$. Suppose deletion of vertices and edges costing $<p^{-6H-20}$ destroys all these two-leaf stars. Write $C_i'$ for the remaining cells. Every surviving $x\in C_i'$ can see at most one foreign cell through surviving edges. Choose cell indices independently with probability $1/2$ and retain $x$ when its own index is chosen and its possible foreign index is not. Its retention probability is at least $1/4$. Thus there is an outcome with
$\sum_i\mu(B_i)/\mu(C_i')\ge k/4$ for the retained parts $B_i$. At least $k/8$ indices retain at least $1/8$ of their cell. Across those retained parts every actual positive edge has been billed.

Independently sample the original stable packets on these $B_i$ with weighted inclusions $b'\mu_{B_i}$, $b'=(1-s)Kp^{-(2H+6)s}$, since $\mu(B_i)\ge p^{-2H-6}$. Delete a cheaper endpoint of every actual cross conflict. The expected total lost weight is at most
$$
 (b')^2 p^{4H+12}p^{-6H-20}=o(1).
$$
Indeed the product of the inclusion probabilities times the smaller endpoint weight gives precisely the inverse maximum price. The surviving union is one stable set of expected old weight at least $kb'/8-o(1)>1$, impossible. This is the original budget contradiction.

The fractional packing dual on these stars has five resources per star, so selecting dual costs at least $1/5$ gives a destructive deletion. Hence packing mass is at least $p^{-6H-20}/5$. Keep one ordered triple of cells losing at most $k^3$, with its two now fixed marker positions. Disintegrate at $x$ and replace the two leaf laws by their product *at that vertex*, preserving the paid spokes and all signs. Attach $Q_x$ restricted to simultaneous hits of both markers, losing at most half. Average over the original lists, including zero on unsuccessful lists. The count of possible marker positions is polynomial. The detailed projection check in §4 completes the proof. $\square$

## 3. What the last two edges must cost

**Theorem 2.** Fix any $R_0\ge 2$, take $H=\lceil 8(R_0+1)\rceil$ and the accuracy above. Let $L$ be a fixed upper exponent for the densities of the two restricted priors and $\mu_U$ against $\mu$, increased by 2. Set
$$
 b=(1-s)Kp^{-Ls},\qquad N=2+\lceil H\log_2 p\rceil .
$$
Either there is polynomial joint success, or there are disjoint actual stocks $X,Z\subset D\setminus U$ of masses at least $c_1 b/N^2$ for an absolute $c_1>0$, with $X$ carrying the common receipt, and
$$
 (\mu_X\otimes\mu_Z)(+)\le 256p^{-R_0}.                          \tag{36.2}
$$
In the second outcome one of the following additional statements holds on those very stocks for one of the two marker sides $i$.

* **I.** $Z$ is covered by a polynomial list of actual side-$i$ markers, and
$$
 \int_{xz\in E(G)}\frac{d\mu_X(x)d\mu_Z(z)}{\max(u_x,u_z)}
 \le256p^{-R_0}.                                                 \tag{36.3}
$$
* **II.** Every vertex of $X\cup Z$ sees less than $p^{-H}$ of $\tau_i$. Nevertheless $Z$ carries a genuine first receipt from $\tau_i$ with second marginal $(b/4)\mu|_Z$, source marginal $\le\tau_i$ and the original positive pair cap relative to $\tau_i,\mu$. In both cases the common receipt on $X$ has the analogous factor $b/4$ from $\mu_U$.

When $\limsup t\xi P<\log 2$, I is impossible. In II the true positive cap on this very $Z,X$ admits a flow of mass bounded below by a positive constant, using only pairs whose two endpoints have $u<p^{-R_0/2}$. The flow can be made nearly stationary with a fixed multiplier for any fixed desired small deficit. These claims about true capacity do not provide an ordinary density cap on that flow.

**Proof, setting the two thresholds.** Process A then B. Start on $D\setminus U$ with threshold $a_0=b/100$. On the current domain scan the degrees $d_i$ in decreasing order, down to $p^{-H}$. If the set $\{d_i\ge p^{-H}\}$ has mass less than $a_0$, remove it, call the side transported, and leave the threshold unchanged.

Otherwise take a first prefix of mass between $a_0$ and $a_0+M$, breaking ties deterministically. Split it into at most $N$ dyadic bands and retain a heaviest band $T_i$ of mass $a\ge a_0/N$. Write $r_i\le d_i\le 2r_i$ on that band. Here $r_i\ge p^{-H}/2$ and $r_i\le1/(pa)$ by the sparse rows. Call the side sampled. Remove the labels of the current domain with $d_i>2r_i$, at cost at most $a_0+M$, and reset the next threshold to $a/4$. Thus the second removal preserves at least half the first selected band, and every selected band still has mass at least $b/(800N^2)$. Every later subdomain inherits each corresponding upper bound on $d_i$.

**First receipts.** The remaining domain $D_0\subseteq D\setminus U$ has complement of mass at most $b/20$ eventually. Here $\mu(U)\le 2/p$ by the true positive marker row. For the common source and each transported source the original packet of income $b$ gives a flow into $D_0$ of mass at least $b-\mu(D_0^c)$. In detail match each such stable packet to an independent original saturated stable packet by edges or equality. The old weight of every subset of the first packet is at most the weight of its neighbors including coincidences in the second, by adjoining the nonconflicting part of the second. Weighted Hall gives the matching. Averaging uses the original inclusion equations, with entry bound $\rho_i m_x/\max(u_i,u_x)$ and unary bounds $\rho,\mu$. Restriction to $D_0$ removes coincidences. Keep receivers of load at least $\ell m_x$, $\ell=b/4$, and scale down to that exact load. Their mass is at least $b/2$. This gives $W$ and the transported private sets. The sampled private sets are their selected bands restricted to $D_0$.

We have three possibly overlapping sets. Assign each label independently one of three roles uniformly and keep it only in its assigned set. There is a choice retaining at least one quarter of each mass, since the variance of a retained mass on $S$ is at most $M\mu(S)$ and all three masses are $p^{-o(1)}$. This is a restriction within $D_0$. Neither marker bank is recolored.

**Enforcing the sampled signs.** For each sampled side draw $k_i=\lceil1/r_i\rceil$ independent markers. Keep a center in $W$ or a transported private label only if no sampled marker hits it. In a sampled private set keep a vertex if exactly one own position hits it and no opposite sampled position does. Assign that one marker to this vertex. Each test has probability at least an absolute constant since the relevant degrees on $D_0$ are $\le 2r_i$, and on the own band they are $\ge r_i$.

All three retained masses are simultaneously at least a constant fraction of their previous values with probability $1-o(1)$. Indeed resampling one position changes a retained mass on $S$ by at most $2/p$. The expected absolute change is at most $2\int_S d_i\,d\mu\le4r_i\mu(S)$. The independent-coordinate variance inequality gives variance $O(\mu(S)/p)$ after summing, since $k_i r_i\le2$. This inequality follows by revealing the coordinates in order, writing variance as the sum of squared martingale differences and bounding each by the mean square of the change under an independent replacement via conditional Jensen. Keep only such successful list outcomes. Denote the retained sets by $W,Z_A,Z_B$ and use the original restricted first receipts, still exactly flat on these sets.

**The two tests.** For each $i$ run a positive flow from $\mu_{Z_i}$ to $\mu_W$ with those unary ceilings. Its pair ceiling on real edges is
$$
 p^{R_0}\mu_{Z_i}(z)\mu_W(x)
 \begin{cases}
 1/\max(u_z,u_x) & \text{sampled side},\\
 1 & \text{transported side}.
 \end{cases}                                                     \tag{36.4}
$$
If the maximum is below $15/16$, a minimum cut supplies $Z\subset Z_i,X\subset W$ of relative widths both $>1/16$, with unnormalized crossing bill below one. This proves (36.2) and the corresponding extra assertion. If any good list outcome gives such a failure we have the stated alternative. In its absence both tests succeed on every good outcome.

Take the same $x\sim\mu_W$ on the subset where both incoming densities are at least $1/2$ against $\mu_W$, keeping the restriction unnormalized. Its mass is at least $3/4$. Conditional on $x$, take the two incoming labels independently under the normalized flows, and draw $q$ from $Q_x$. Attach the assigned sampled markers. For a transported side draw its marker using that private label's actual first receipt. At each fixed $x$, this marker has marginal bounded by
$$
 2p^{R_0}\tau_i/(\ell\mu(Z_i))\le p^{R_0+1}\tau_i
$$
eventually, by the ordinary ceiling in (36.4) and the original source unary. It therefore sees $x$ or the other private donor with probability at most $2p^{R_0+1-H}$, by conditional independence of the whole arms and the exclusion on $D_0$. All sampled nonedges already hold. Every own positive edge is real.

For each fixed $x$ the two arms are independent given the lists. The sampled marker marginal is bounded by the counting measure of its list. Thus the probability cost of a wrong marker sign, averaged over lists, is at most $p^{2H+4-E}$, using independence of the original lists and the transported bounds. Missing a required $q$ bit costs at most $2p^{H+2-E}$ since the miss bound holds for every marker and the averaged $q$ marginal at fixed lists is bounded by $\mu_U/(\ell\mu(W))$. This last estimate uses the same $x$ and the pointwise list or transported ceilings before integrating in $x$. The wrong-sign filters leave positive constant mass. Section 4 converts this to the stated law.

**Price test on the failure cut.** If $\limsup t\xi P<\log2$, then for either actual stock of width $\ge c_1 b/N^2$,
$$
 -\log b_S\le t(\xi+Ls)P+O(t\log N+t)=t\xi P+o(1).
$$
Here $t\log N=o(1)$ follows from $t\sim\xi$ and bounded $t\xi P$. The same bound holds on every fixed relative restriction. Two independent original packets give a true weighted bipartite conflict matching of expected weight at least $b_X+b_Z-1$, since deleting a minimum cover leaves one actual stable set. Its averaged unaries are at most the two conditional probabilities and its entries are bounded by their product over $\max u$. This contradicts (36.3). On (36.2) the contribution of pairs with $\max u\ge p^{-R_0/2}$ is at most $256p^{-R_0/2}$. Removing them leaves a fixed positive mass. On every subcut of both relative widths $\ge\epsilon$ the argument holds with the density bound increased by $\epsilon^{-2}$. Thus multiplying the low-price capacity by a constant depending on $\epsilon$ and the fixed gap makes every such cut bill at least one in original units. The other Hall cuts have deficit at most $\epsilon$. This proves the near-stationary claim. $\square$

## 4. Checking all projections and the original integral

A polynomial factor below means one common $p^{O(1)}$ that can be removed once at the end. Write $\lambda$ locally for the current unnormalized law, leaving out the earlier planting label temporarily. In both constructions the following bounds hold for each $a,b,x$, with $F$ denoting each actual word and $y_F$ its donor:
$$
 \lambda(a,b,x)\le C\tau_A(a)\tau_B(b)m_x,\quad
 \lambda(a,b,x,y_F)\le C\tau_A(a)\tau_B(b)m_x m_{y_F}/u_{y_F}.       \tag{36.5}
$$
In Theorem 1 this follows from the star unaries and spoke bounds, the conditional $Q_x(q)\le\mu_U(q)/(\ell\max(u_x,u_q))$, and averaging the two list counting measures. In Theorem 2 a sampled private arm has the spoke bound from (36.4) divided by its receiver mass, at most
$2p^{R_0}\mu_{Z_i}(z)/\max(u_x,u_z)$ conditionally. Insert its list counting measure for its marker. A transported arm has conditional joint mass at most
$$
 2p^{R_0}\tau_i(a)m_z/
 [\ell\mu(Z_i)\max(u_a,u_z)]
$$
for its marker and donor. If only its marker is retained use the marginal bound in §3. Multiply the separate conditional bounds before summing over lists. Every filter only removes mass. Also $C$ only uses fixed powers since $1/b,1/\ell,1/\mu(Z_i),1/\mu(W)=p^{o(1)}$ in Theorem 2. In Theorem 1 one can take $C$ polynomial even for the indicated narrower set.

Summing the arm bound over each word and using the first bound of (36.5) gives a ceiling $C\tau_A\tau_B m_x\min_F\min(1,n(x,F))$. If the total joint mass is $a_0$, the product integral with the correct marker sign under this product prior is at least $(a_0/C)^3$ by Jensen, with zero integrand outside the legal sign and $00$ cell. This step does not multiply unconditional success probabilities.

For clarity, these are the separate **original symmetric** charges up to polynomial scaling.

| Projection | Domination |
|---|---|
| Marker pair, marker to apex | Ordinary product by (36.5) and summation |
| Common donor to either marker | Conditional $Q_x$ and counting measures or transported marker marginal bounds, then $\sum_{x\in W}m_x Q_x(q)\le\mu_U(q)/\ell$ |
| Common donor to apex | Direct original spoke of $\Gamma$ |
| Sampled private donor to either marker | Paid private unary at fixed lists, with list counts for sampled markers or the opposite transported conditional marker bound |
| Transported donor to own marker | Original first receipt, by integrating the incoming transport against its receiver and using its outgoing unary, at most a polynomial times $\tau_i(a)m_z/\max(u_a,u_z)$ |
| Transported donor to opposite marker | Conditional independence of arms before the filters, the opposite marker ceiling and the actual outgoing unary |
| Private donor to apex | In Theorem 1 the paid packing edge, in Theorem 2 (36.4) with the actual unary normalizations |

All donor unaries follow from the same estimates. The factors $\mu_U,\tau_i$ are polynomially dominated by the original $\mu$. Ordinary product domination suffices for either sign since both prices are at most one. For each partial projection containing several leaves one can also use the polynomial times $\prod m_i^{1-s}$ bound. In Theorem 2 integrate omitted leaves at their conditional mass before multiplying, using $m_i/u_i\le K^{-1}m_i^{1-s}$. In Theorem 1 first discard $x$ with retained star load less than $p^{-6H-24}m_x$ before taking conditional products. This loses at most $p^{-6H-24}$, less than half the displayed mass after the cell choice. Then each selected conditional leaf costs at most a polynomial times $m_i/u_i$. An omitted apex integrates under the original $m_x$ envelope. No ordinary product estimate on the untested donor pairs is needed for these statements.

The conditional laws are restored to the true history by multiplying them by the probability of the two product restrictions at that plant and averaging over the retained plants with their original probability. Thus (36.5) pays the history cap as well. If the planting label is retained explicitly, it has density at most $p^\beta$ and the estimates for each role conditional on that label have uniform polynomial ceilings against its old unary. This pays the additional history pairs. A coincident planting label can be discarded at a loss at most a polynomial times $M$. A deterministic choice from finitely many constructions at a plant does not add their costs.

## 5. Obtaining the common stock at the original planting

The conditional arguments of Theorems 1–3 do not require the finite-age recurrence. For their application here we use exactly the stabilized finite-age setup and the uniform ordered-copy bound of [Round 35 §4](astra-round35-strict-overlap-full-optimization.md). In particular this application does not assert such an omission exponent for an arbitrary hereditary class selected after seeing the optimizer.

From Round 35 (4) and $R(\sigma)\ge p^{-g}$, for a sufficiently large fixed $d$ a set of plants of probability $\ge p^{-d}$ has conditional product probability $\ge p^{-d}$ of
$$
 ab\text{ of sign }\sigma,\qquad \mu(W_{11}(a,b))\ge p^{-d}.
$$
For instance take $d>\beta+2h+g+5$. Without a sign request drop the first test. The next argument explains the order of the costs when a sign is requested.

At a retained plant draw $n$ iid original donors and restrict each marker coordinate to those seeing all of them, rejecting outcomes with donors outside $D$. This is a product restriction. The expected retained mass of the displayed event is at least $p^{-(n+1)d}$. If $B_0>d$, expected retained mass of pairs with common width below $p^{-B_0}$ is at most $p^{-nB_0}$. Weighting by retained event mass gives one outcome with event mass $\ge p^{-(n+1)d}/2$ and relative bad mass among all retained pairs $\le 4p^{(n+1)d-nB_0}$. Write $D_1=(n+1)d+2$.

Now the marker sign has density at least $p^{-D_1}$. On rows seeing that sign to at least $p^{-D_1}/2$ of the B prior, of row probability at least $p^{-D_1}/2$, apply Round 35 Theorem 3 to that bit with precision $e$. Its proof works with the restricted B probability for the donor measure, since its sampling, intersections and errors all use that same probability, and the copy bound is on the other coordinate. It gives a product restriction of relative probability at least
$$
 p^{-C_*(D_1+e+1)}
$$
and wrong sign fraction $\le p^{-e}$, where $C_*$ is a fixed constant from the linear exponents in that theorem. The marker copy bound remains valid under any fixed polynomial conditioning. For a free sign skip this step.

Choose the constants in the following order. Take $B_0>10(C_*+1)(d+1)$. Write $C_Q(B_0)$ for the marker-product loss exponent in Round 35 Theorem 7 with two markers, one column $11$, domain $D$, width and event exponent $B_0$, precision $E$. Use $e=E+C_Q(B_0)+3$. Finally choose $n$ sufficiently large that
$$
 nB_0-(n+1)d-C_*(D_1+e+1)>4.
$$
After the sign restriction the bad width fraction is below $1/2$. Apply that simultaneous rectangle theorem. This gives the two actual priors and $U$ of §1, since sign error inflates by at most $p^{C_Q(B_0)}$. The loss and width exponents are fixed uniformly across the retained plants. Every step selects within the assigned banks and the original donor domain.

Consequently, if polynomial success fails along a sequence with $j_\sigma=p^{-\omega(1)}$, for **each** fixed $R_0$ all sufficiently late members have the cut in Theorem 2 on some retained histories, in fact on all but a superpolynomially small fraction of the retained plants for any fixed selection of those restrictions. The same applies to failure of the joint cap conclusion, by the construction. On each such history use the common $W$ from the proof before any private lists. Theorem 1 also excludes mass $\ge p^{-1/4}$ of receivers with both marker fractions at least $p^{-H}$. If necessary remove that exceptional mass before the role partition in §3. This costs $o(b)$ and leaves the same bounds with an adjusted absolute constant. Thus the two conclusions apply on the same initial bank restrictions. One may decrease $c_1$ throughout. For a fixed $R_0$ all exponents here are uniform. If only joint-cap success is assumed to fail, one may take the maximum mass under the stated unaries, pairs and history bounds as the objective in this averaging argument.

## 6. The quantitative obstruction on those labels

Write $L_i^+$ for the real positive transport from the restricted marker law to $Z$ in II. With its true normalization it is supported on a set of $\tau_i\otimes\mu_Z$ probability below $p^{-H}$. Its divergence against that product is at least $H\log p$ by grouping the support. Likewise **every** normalized positive flow on the indicated $X,Z$ in (36.2) has divergence against $\mu_X\otimes\mu_Z$ at least $R_0\log p-\log 256$. If its raw mass under the old conditional unaries is $m$, each normalized marginal divergence is at most $\log(1/m)$, so its mutual information is at least
$$
 R_0\log p-\log 256-2\log(1/m).
$$
This is a compulsory cost of the same interface, including for the high-mass flows in the moderate regime. A statement for every fixed $R_0$ permits the selected stocks and their constants to depend on $R_0$. It does not impose an infinite information cost on a single finite graph.

In I the [Round 51 §13 flag bound](https://github.com/redlydi/Erdos-Hajnal-Research/blob/948f48daaad9988293b57ec3ca74f38ea43248dd/proofs/dot3-round51-same-cut-receipt.md) gives a second test on exactly $\mu_X,\mu_Z$. Use the actual positive cap multiplier $p^{R_0/2}$ so the true maximum is at most $256p^{-R_0/2}$ by (36.3). For the balanced mixture its stable entropy saving over separation is $O(R_0 p^{-R_0/2}\log p)$ by (51.14). In particular the mean stable price gain on the two children is at least $\log 2-O(R_0 p^{-R_0/2}\log p)$ since the mixed gain is nonnegative. In II no such inference from (36.2) is valid.

The [Round 47 negative-denial cover and price test](https://github.com/redlydi/Erdos-Hajnal-Research/blob/856bb6cd110398929f46d7a0a36266ee723abc9e/proofs/dot1-round47-same-bank-original-rank-closure.md) give separate tests under their own hypotheses (the unsigned cover uses small total $j$, the sign-specific addendum uses a frequent prescribed sign). The negative discrepancy is on its own two stocks. Its price cannot be subtracted from the last positive test here. The proof instead enforces marker negatives by sampling and actual exclusions before paying for the return. The [Round 39 two-thin argument](https://github.com/redlydi/Erdos-Hajnal-Research/blob/60f1b4f067d89c61d5db97b471f8be6434dab3e4/notes/dot2-round39-low-income-and-dual-rail-placement.md) required two nearly identical private traces. The new dichotomy uses no such classification and also treats ordinary broad private wings. Neither the old ranks nor the true opposite-sign costs were transferred to a different bank.

**Open implication.** The missing assertion is that original optimality rules out failure of *all* legal simultaneous returns through these actual common receivers, including the case of extremely sparse ordinary last edges. A positive native matching without an affordable placement of its marker tags does not imply (36.5). No argument here forces the needed mass or a strict score improvement in that case.


## 7. A stronger obstruction if even the original pair budgets cannot be met

One can locate the information on the **external marker itself**. In this section ask only for a joint signed star with original unary and required symmetric pair caps and the history-apex cap. Its projection with the full history, apex and one donor is a different constraint. We keep the two conclusions separate.

**Theorem 3.** In Theorem 2, suppose even this signed packing has superpolynomially small optimum. Then one can obtain I or the following stronger II, with the same order of widths and the same physical first receipts. Put $R=R_0$ locally. Write $K_z$ for the true conditional law of the transported marker at $z$. On actual $X,Z$ there are sets $E_x$ of these markers with
$$
 \tau_i(E_x)\le p^{-2R},\qquad
 \int_{xz\in E(G),\ K_z(E_x)<1-p^{-R}}
 \frac{d\mu_X(x)d\mu_Z(z)}{\max(u_x,u_z)}\le p^{-2R}.            \tag{36.6}
$$
In particular for $\limsup t\xi P<\log2$ take **any** unit-multiplier native positive measure of mass $m\ge c_0>0$ on this cut. Normalize it and attach the original $K_z$ to its true private endpoint. If $A'$ denotes the resulting marker, then
$$
 I(A';x)\ge (2R-o(1))\log p.                                   \tag{36.7}
$$
Here $R$ is fixed, unrelated to the earlier notation for the planting law. The failed cut in this stronger test can be different from a cut selected by an ordinary flow in §3. Every assertion in (36.6)–(36.7) concerns the single cut produced by the stronger test.

**Proof.** Keep sampled sides as before. If a sampled side fails, its original minimum cut gives I. On a transported side use the finite packing program below with $P_1=p^{3R+4}$ and unaries $\rho=\mu_{Z_i},\nu=\mu_W$. For each actual positive pair $(z,x)$ allow each probability $\kappa\le p^R K_z$ as a choice. It suffices to use the finitely many extreme points of this box with normalization. A unit of this choice consumes one unit at each endpoint, one unit at the edge, and $\kappa(a)$ at each resource $(x,a)$. Capacities are
$$
 \rho_z,\quad \nu_x,\quad P_1\rho_z\nu_x/\max(u_z,u_x),
 \quad P_1\nu_x\tau_i(a)
$$
respectively. This last budget is on the ordinary product, so the actual selected transported marker marginal conditional on any retained $x$ is at most $2P_1\tau_i$. When both programs reach $15/16$, the same conditional construction and filters work since $3R+4<H-1$. The transported own marker-donor pair is paid by integrating the $z$ unary against $p^R K_z$, bounded by $p^R$ times the first receipt divided by $\ell\mu(Z_i)$. Other required pairs use just the conditional marker ceiling or the actual spoke cap. Thus this gives a genuine joint signed law with the stated budgets. The possible second inverse price in the pointwise product of an edge bound and $K_z(a)$ is why this argument alone does not establish (36.5).

For a failure take dual lengths $f_z,g_x,h_{zx},r_{xa}\ge0$ of total capacity-weighted cost less than $15/16$. For every admissible choice,
$$
 f_z+g_x+h_{zx}+E_\kappa r_{xa}\ge1 .
$$
Let $\delta=1/64$. For a uniform $t_0\in[0,1-\delta]$ retain $f_z<t_0$ and $g_x<1-\delta-t_0$. The expected sum of retained widths is at least $2-(15/16)/(1-\delta)>1+1/32$. Fix a threshold attaining this, so each width exceeds $1/32$. Put $E_x=\{a:r_{xa}\ge\delta/2\}$. Delete rows with $\tau_i(E_x)>p^{-2R}$, of relative mass at most $2p^{2R}/(\delta P_1)=o(1)$. Both retained widths are now at least $1/64$. On each remaining true edge with $h_{zx}<\delta/2$, the original $K_z$ must give less than $p^{-R}$ outside $E_x$. Otherwise condition it on that complement to get an admissible choice violating dual feasibility. The conditional inverse-price bill of the edges with $h_{zx}\ge\delta/2$ is at most $2\cdot64^2/(\delta P_1)\le p^{-2R}$. This proves (36.6).

For fixed $x$, the $\mu_Z$ average of $K_z(E_x)$ is at most $\tau_i(E_x)/(\ell\mu(Z))$ by the actual first unary. This also yields (36.2) with room to spare. In a normalized flow as in the theorem the bad edges have probability $\le p^{-2R}/m$, so the event $A'\in E_x$ has probability at least $1-p^{-R}-p^{-2R}/m$. Under the product of the actual marginals it has probability at most $p^{-2R}/(m\ell\mu(Z))$. Binary data processing gives (36.7), since $\ell\mu(Z)=p^{-o(1)}$. The mass premise is supplied by §3 in the indicated range. This proof involves all allowed reweightings of the original tags up to the stated factor, so a poorly chosen single conditional flow cannot account for this obstruction. $\square$

The sets $E_x$ can depend on $x$. The available optimizer estimates do not rule out such small sets carrying nearly every positive arc's actual tags. Equations (36.6)–(36.7) are necessary consequences in the stated failure regime. They do not assume low information or pay a negative edge by an unrelated positive price.
