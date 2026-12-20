# Physical packets, simultaneous edge errors and the price of shared names

**PARTIAL · General Erdős–Hajnal.** The conclusion here is a necessary structure of a putative failure. There is no proof of a positive exponent for all targets. See the [dependency and adversarial audit](astra-physical-packets-audit.md) and [input index](astra-physical-packets-sources.md). The [separate construction](astra-normalized-local-switch-example.md) tests the local hypotheses against the actual rank floors.

The [growing-core argument](astra-growing-trace-cubes.md) uses the later lifted-index input and gives $\Omega(1/t)$ roots with every trace realized on a large set. Sections 6–8 below put the matching, supplier and path catalogues on one family of actual banks.

The main steps are a finite test with an arbitrary signed index graph, a simultaneous extraction when the test fails, and an information bound for adaptive applications of the test. The negative representatives in the first step work for the same root as the positive choices. The extraction retains actual endpoints even when the error densities are much larger than the reciprocal of a rank. The information estimate permits overlap, a sparse mask and a signed graph chosen after seeing all the labels.

## 1. Reduction and conventions

All graphs are finite, simple and undirected. All occurrences are induced. Logs are natural. Suppose the assertion in the question fails and take a failing graph of least order. There is a sequence of graphs of orders $N\to\infty$ omitting it with $P=\alpha\omega=N^\rho$, $\rho\to0$. Indeed one can negate the assertion at exponents tending to zero. Bounded orders cannot serve since either rank reaches two at order at least two.

For a nonempty induced set $U$, let $y(U)$ be the smaller maximum closed degree among the two signs, divided by $|U|$. Write $P(U)=\alpha(U)\omega(U)$. Put $b=\sqrt{\rho}$ and $a=\sqrt b$. Minimize
$$
 P(U)y(U)^a (N/|U|)^b .
$$
Greedy coloring in the sparser sign gives $P(U)y(U)\ge1$. Thus the minimizer $Z$ has $z=|Z|\ge N^{1-\rho/b}$, $P(Z)=z^{o(1)}$. Writing $p=1/y(Z)$, comparison on every nonempty $U\subseteq Z$ of width $u=|U|/z$ gives
$$
 P(U)\ge P(Z)u^t,\qquad y(U)\ge p^{-1}u^\lambda,\qquad
 t=b+a,\quad\lambda=b/a .
$$
Indeed $y(U)\le y(Z)/u$ and $P(U)\le P(Z)$. Each rank separately has the same floor as the product, by monotonicity of the other rank. Qualitative [Rödl restrictedness](https://arxiv.org/abs/2105.07370) forces $p\to\infty$. Otherwise, on a subsequence with $1/p\ge d>0$ one gets width bounded below with $y(U)\le d/2$, contradicting the second comparison. Complement the graph and target together on a subsequence if necessary. Denote the oriented target by $H$ and fix $v\in H$. We now have
$$
 \Delta(Z)+1=z/p,\quad A=\alpha(Z),\quad W=\omega(Z),\quad
 p\le A,\quad AW=z^{o(1)},\quad
 R(U)\ge R(Z)u^t\quad (R=\alpha,\omega).
$$
In particular $z=p^{\omega(1)}$ in asymptotic notation. For $F=H-v$ fix $0<c\le1$ such that every $F$-free graph of order $l$ has maximum rank at least $l^c$, by minimum order. Set $K=1+1/c$. All parameters denoted fixed are chosen before the sequence. A polynomial in $p$ need not be a positive power of $z$.

In the applications involving actual products one may first minimize the finite stabilized age at the prescribed horizon. The extraction in [the array proof, §1](astra-unified-general-eh-proof-attempt.md#1-inputs-and-quantifiers) then gives the needed products of **fixed** present graphs. Sections 2–4 below require no age extraction, no hypothesis on a module of $H$, and no degree floor after normalization. In particular every use of a rank below concerns the original $Z$.

## 2. A finite two-choice test on real witnesses

A job $i$ has a stable set $S_i$ of size at least $qA$ and a clique $C_i$ of size at least $qW$, $0<q\le1$. Their union is disjoint from every other job's union. Overlap inside a job is allowed. Give the jobs any simple graph $J$. A pair has bit $d=J_{ij}$. A wrong pair of physical vertices has bit $1-d$. Use the following tests with $\nu$ denoting the maximum matching size in a bipartite graph.

| Endpoints tested | Nominal bits tested | Allowed matching size in the wrong graph |
|---|---|---|
| $S_i,S_j$ | 0 and 1 | $qA/(4m)$ |
| $C_i,C_j$ | 1 only | $qW/(4m)$ |

Here
$$
 m=\lceil(8/q)^K\rceil,\qquad 0<t\le1,\qquad A/z\le q/8,\qquad 1/p\le q/8.
$$
Call a pair bad if either applicable test fails. There is no test on a stable set against a clique.

**Theorem 1.** If the physical graph omits $H$, the graph of bad pairs has independence number less than $m$. In particular on $k$ jobs it has at least $(k^2/(m-1)-k)/2$ edges.

**Proof.** Suppose $m$ jobs pass every test. In each tested bipartite graph erase from the corresponding sets the endpoints of a maximum matching. This covers all its wrong edges by maximality. Erasures from a stable set affect its use as a stable set only, and likewise for a clique. Each surviving set has size at least $3q/4$ times its global rank. On the surviving stable sets all inter-job signs are exact. On the surviving cliques all nominal ones are exact. A stable subset of the index graph therefore gives an actual disjoint stable union, and a clique gives an actual disjoint clique union. Each nominal rank is at most $4/(3q)$.

For any surviving stable set $S$ let $N[S]$ be its closed neighborhood in $Z$. Stable addition outside that neighborhood gives
$$
 1\ge |S|/A+(1-|N[S]|/z)^t\ge |S|/A+1-|N[S]|/z .
$$
This includes the empty remainder with value zero. Fix one default $d_i$ in each surviving stable set $S'_i$. Call a physical root $x$ usable at $i$ if it has an actual neighbor in $S'_i$ and $x\notin N[d_i]$. A uniform $x$ is usable at $i$ with probability at least
$$
 |S'_i|/A-|S'_i|/z-1/p\ \ge\ q/2.
$$
Sum these indicators **for one draw of $x$**. Some root is usable at $\ge mq/2$ jobs. No intersection of independent success events is required. We drop unusable jobs before applying the exponent of $F$. Since $(mq/2)^c>4/(3q)$, these jobs contain a nominal $F$. On roles adjacent to $v$ choose a surviving neighbor of $x$. On other roles take the default. These labels are distinct, avoid $x$, realize all bits of $F$ and have exactly the desired incidences to $x$. This gives $H$. The edge count follows from the independent set bound by Turán's theorem. $\square$

The $1/p$ cost is per usable index in the expectation. In particular the finite argument works at $q=p^{-\kappa}$ for any fixed $0<\kappa<1$ on a normalized sequence whenever enough jobs are offered. There is no condition $p q^{1+|F|K}\gg1$. For literal sets of width at least $q^{1/t}$ the rank floors supply the two witnesses. For an approximate table the two matching tests must be checked on the actual witnesses, even if they were selected after the signs. The theorem imposes no condition on $S_i\times C_j$.

**A weighted variant.** On any set of $m$ jobs it suffices that, at each job separately, the sum of the incident tested matching sizes in each applicable row of the table is at most $qR/4$, with $R=A,W$ respectively. The very same erasures work. Thus all the damage in a row can be concentrated on a few pairs. If wrong edges already have known covers, one can charge only the cover vertices actually removed on each side.

## 3. What is forced when the errors cannot be erased

**Theorem 2.** Fix $\gamma,D,\xi>0$. Suppose there are $k\ge p^\gamma$ disjoint actual banks $B_i$ of width at least $p^{-D}$ and some nominal graph $J$ with mean wrong density over unordered pairs at most $p^{-\xi}$. Fix
$$
 0<d<\min(\gamma,\xi/32).
$$
On one subset of $\lfloor p^d\rfloor$ banks there are two graphs $L_S,L_C$ on the same indices such that

* $\alpha(L_S\cup L_C)<m=p^{o(1)}$ for $q=(p^{-D}/2)^t$ and $m$ as in Theorem 1. Also $L_C\subseteq J$.
* In the stable version every edge of $L_S$ carries $\lfloor p^{\xi/32}\rfloor$ disjoint pairs of actual endpoints in the respective banks. All endpoints throughout this version are distinct. Within each job they are stable. Between jobs their bits are exactly $J$ with precisely the nominated pairs flipped.
* The clique version has the corresponding property for $L_C$, using cliques within jobs. There is no assertion about cross bits between versions.

Both versions use packets fixed before extracting any endpoints. The assertion holds for arbitrarily chosen banks satisfying the hypotheses. In particular any exact restrictions to fixed outside labels common to a bank are inherited by its endpoints.

**Proof.** In each bank for each rank $R=A,W$ pack disjoint witnesses of size $N_R=\lceil qR\rceil$ until at least half the bank is covered. At every step before that point the floor on the remainder allows a further witness. Choose one uniformly from each packing independently across banks and ranks. Each vertex has inclusion probability at most $2N_R/|B_i|$. The expected sum of the two wrong densities on a pair is at most eight times its original wrong density. Fix a choice with the corresponding bound on the total sum. The fraction of pairs with either density above $p^{-\xi/2}$ is at most $8p^{-\xi/2}$. Turán gives a set of order $\Omega(\min(k,p^{\xi/2}))$ avoiding all such pairs. Retain $\lfloor p^d\rfloor$ of these jobs. Declare $L_S,L_C$ to be the failed tests of Theorem 1 on this set, retaining both failures when present. Its hypotheses hold eventually.

For each failed test in either version take a witness matching of size $l>qR/(4m)$. Since there is at least one error, $N_R\ge p^{\xi/4}$. In particular $qR\ge N_R/2$ eventually, so $N_R/l\le8m$ and $l\ge p^{\xi/4-o(1)}$. This argument also handles the case of small $W$ since then there can be no such failure on a clique pair.

For each failed pair draw $P_0=\lfloor p^{\xi/32}\rfloor$ independent uniform edges of its matching with replacement. Do this independently over pairs within a version. Each endpoint distribution has atoms at most $1/l$. For two *different draws*, the probability of collision in a common job is at most $p^{-\xi/4+o(1)}$. For endpoints in distinct jobs from different draws the chance of an unintended wrong bit is at most
$$
 p^{-\xi/2}(8m)^2 .
$$
Here we use the pair density on the fixed packets and independence between the two draws only. The two endpoints of a single draw are the intended flip. There are $O(p^{4d+\xi/16})$ comparisons in total, and $4d+\xi/16<\xi/4$. The union bound proves both versions simultaneously. $\square$

**Consequences.**

1. For any fixed $r\ge2$ there are $r$ jobs with a single common type of flip on *all* pairs. If $L$ is the three-color Ramsey number for $r$, then $R(L,m)\le(L+m)^L=p^{o(1)}$. Find an $L$-clique in the union, choose one failure per pair and color by stable nominal zero, stable nominal one or clique nominal one. Restrict the endpoints to the monochromatic pairs. In the first type all that remains is a matching, in the second a complete multipartite graph minus a matching, and in the third a clique minus a matching.
2. With equal-sized banks of total width $w=p^{-o(1)}$ and nominal zero everywhere, the mean edge density is at most $k/((k-1)wp)$ by the degree bound. Thus for every fixed $\xi<1$ the first version alone is forced. This applies to the actual grouped stock of [the local switch paper, §§1–2](../notes/astra-joint-switch-entropy-closure.md). Grouping may vary the private tag, so this application does not prescribe one tag per job.
3. If $k=p^{\gamma+o(1)}$ and the mean density were at most $p^{-\epsilon}/\max(A,W)$, the same sampling proof discards pairs with packet density above $p^{-\epsilon/2}/\max(A,W)$. On a polynomial subset each matching has size at most $N_R^2 p^{-\epsilon/2}/\max(A,W)\le qR/(4m)$ eventually, using $N_R\le R$ and $q/m=p^{-o(1)}$. This recovers the small-error obstruction without requiring typical-degree estimates on the packets.
4. The three constant-order outputs in item 1 all omit an induced $C_5$. In the second case the complement is disjoint cliques plus a matching between them. An induced five-cycle there uses at most two vertices per clique, so every vertex needs a matching edge inside the cycle, impossible on five vertices. The other cases follow from maximum degree one in one sign. Thus induced matchings alone cannot be used as if their ends could coincide at a desired vertex. This observation concerns the extracted graphs only.

## 4. Shared pair names under adaptive selection

Fix $k=\lfloor p^\gamma\rfloor$ banks as above with arbitrary interbank densities. Let $u=\prod_i u_i$ be the product of their uniform laws. A transcript $w$ has one shared name $w_{ij}=w_{ji}$ per pair in fixed finite alphabets, with a possible dummy name. Job $i$ sees its row $w_i$. A dictionary specifies a physical subset $U_i(w_i)\subseteq B_i$. For a rectangle dictionary this is the intersection of its named sides. The choice of the whole transcript can be fully joint, randomized, and made after seeing the labels. The dictionary is fixed before sampling. The subset is a function of the local row. A label vector $x$ is compatible if $x_i\in U_i(w_i)$ for all $i$.

Fix $\xi>0$. Choose
$$
 0<\kappa<\min(1,\gamma/K,\xi/K),\qquad
 0<\eta<\min(\gamma-\kappa K,(\xi-\kappa K)/2).
$$
Write $q=p^{-\kappa}$, $n_0=\lceil p^{\gamma-\eta}\rceil$. Call an index large if $|U_i(w_i)|\ge zq^{1/t}$. Permit a transcript if there exist some graph $J$, a mask of at most $k^2p^{-\xi}$ pairs, and physical witnesses of sizes at least $qA,qW$ inside the large sets passing the two tests of §2 on every unmasked pair of large indices. The witnesses have to work together in their own version. Literal signed rectangles, intersected along rows, suffice by the floors. The graph, mask and witnesses can depend on the entire record. One may even search for them after observing $x$, since permission is existential.

**Theorem 3.** For all sufficiently large $p$ every permitted nonempty product of row sets satisfies
$$
 L(w)=\sum_i\log\frac{|B_i|}{|U_i(w_i)|}
 \ \ge\ L_*=(k-n_0)(\kappa/t-D)\log p.                         \tag{1}
$$
Give each job arbitrary fixed nonnegative weights $Q_i(w_i\mid x_i)$ summing to at most one over its local words at each label. Put $B(x,w)=-\sum_i\log Q_i(w_i\mid x_i)$ with infinite price at a zero. Then for any real $b$
$$
 \Pr_u\{\exists\text{ compatible permitted }w:\ B(X,w)\le b\}
 \le \min(1,\exp((b-L_*)/2)).                                  \tag{2}
$$
For any joint law of compatible permitted transcripts $T$ and labels $X$ of marginal $\nu$,
$$
 2D_{\rm KL}(\nu\Vert u)+\sum_i H(T_i\mid X_i)\ \ge\ L_* .        \tag{3}
$$
In particular a transcript determined by all labels may still have positive conditional entropy at individual sites.

**Proof.** If there are $n_0$ large indices, the mask on any $n_0$ of them has an independent set of order at least
$$
 n_0^2/(n_0+2k^2p^{-\xi})=\Omega(\min(p^{\gamma-\eta},p^{\xi-2\eta})).
$$
This exceeds $m=\lceil(8/q)^K\rceil$. The finite test applies since $\kappa<1$ and $A/z=p^{-\omega(1)}$. This contradiction proves (1).

Define $a_i(w_i)=\mathbb E_{u_i} Q_i(w_i\mid X_i)$ and
$$
 Z_0(x)=\sum_{w\ {\rm permitted}}\prod_i
 {\bf1}_{U_i(w_i)}(x_i)\sqrt{Q_i(w_i\mid x_i)}.
$$
Independence is used under $u$ only, before any choice or conditioning. For a fixed summand, Cauchy–Schwarz at each site gives expectation at most $e^{-L(w)/2}\prod_i\sqrt{a_i(w_i)}$. The following counting-measure inequality uses exactly the two endpoints of each shared name,
$$
 \sum_{w}\prod_i\sqrt{a_i(w_i)}
 \le\prod_i\Big(\sum_{w_i}a_i(w_i)\Big)^{1/2}\le1 .
$$
Enlarge to the full product of edge alphabets first. Sum out one edge at a time by Cauchy–Schwarz on its two incident square roots. The two updated radicands are precisely their marginals over that edge. Iteration proves the assertion even for overlapping row domains. Thus $\mathbb E_u Z_0\le e^{-L_*/2}$. The event in (2) forces $Z_0\ge e^{-b/2}$. For (3) take $Q_i$ to be the conditional law of $T_i$ given $X_i$ under the actual scheme. Then
$$
 -\tfrac12\sum_i H(T_i\mid X_i)
 \le \mathbb E_\nu\log Z_0(X)
 \le D_{\rm KL}(\nu\Vert u)+\log\mathbb E_u Z_0 .
$$
The last inequality is Jensen applied to $Z_0\,du/d\nu$ on the support of $\nu$. This proves (3). $\square$

**Conditioning and use.** If a switch experiment confines the labels to an event of product probability $P_0>0$ with the ordinary conditional law, then the divergence is exactly $\log(1/P_0)$. For any other sampling law the full divergence is charged. The tail (2) still yields an upper bound divided by $P_0$ under ordinary conditioning. It survives a union over $\exp(o(L_*))$ predeclared dictionaries at any price $o(L_*)$. No entropy of a chosen global signing or mask was added. This saving relies on a property of the final projected sets $U_i$ for each record. A certificate about a single pair of observed vertices is insufficient. Neither (2) nor (3) supplies an upper bound on the cost.

In particular, on $p^\gamma$ such banks no event of probability $\exp(-O(k\log p))$ supports an exact or matching-certified scheme of average price $O(\log p)$. This covers homogeneous events down to the reciprocal-binomial scale of the previous switch criterion when the initial stock has order $p^{O(1)}$. It also covers mixed signs directly, without first passing to a homogeneous event. The comparison with a prior on wrong neighborhoods in the third team's work is detailed in the audit.

## 5. A test for one forced change without a global naming of colors

Here $m_0=h-1\ge4$, unrelated to $m$ in Theorem 1. Consider disjoint jobs with nominal bits $J_{ij}$ and $m_0$ colors per job. On each tested pair fix a bijection $\sigma_{ij}$ from the colors at $i$ to those at $j$, with reverse its inverse. Any two matched colors give the opposite of the nominal bit on **every** pair of actual labels. Each color has mass at least $\ell>0$. For every actual source label the total wrong mass off its matched destination color is at most $\epsilon$, where $(h-1)\epsilon<\ell$. Measures and partitions are fixed at each job across all tests. These are precisely the kinds of data produced on covered pairs after identifying the endpoint partitions in the first team's palette argument. We do not assume globally consistent names.

A symbolic choice flips a pair exactly when the two colors match. Every such prescription on at most $h$ jobs can be lifted on the tested pairs. Choose a real label in its specified color successively, avoiding the off-color errors of earlier rows at cost at most $(h-1)\epsilon$. The matched bits hold identically. A triangle is flat if the composed transport around it is the identity. Existence and number of fixed colors are invariant under conjugacy and reversal.

**Proposition 4.** On $h$ completely tested jobs suppose $J$ differs from a labelled $H$ only at $uv$. Put $I=V(H)\setminus\{u,v\}$, $r=h-2$. In an $H$-free host the following conditions are necessary.

1. For each $i\in I$ the transport around $uvi$ has no fixed color.
2. Every triangle in $I$ is flat.
3. For each color $a$ at $u$ the two-element sets
$$
 D_i(a)=\{\sigma_{ui}a,\ \sigma_{vi}\sigma_{uv}a\}
$$
are mapped onto one another by every transport in $I$.

Together these are also sufficient to obstruct **the prescribed symbolic flip**. They need not exclude additional physical outcomes allowed by the off-color errors.

**Proof.** Set the colors at $u,v$ to $a,\sigma_{uv}a$. Job $i\in I$ has list $L_i$ complementary to $D_i(a)$ with size at least $r-1$. We need an unmatched coloring of the complete graph on $I$ with these lists. If one list has size $r$, put that job last and color greedily. Otherwise all sizes equal $r-1$. If an edge sends some allowed color outside the destination list, start with that color at the source and end at that destination. One prohibition at the last job is wasted. This proves conditions 1 and 3 when every such coloring fails.

Assume now that the restricted transports are bijective. If a triangle $ijk$ is nonflat on its lists, start at $i$ with a color for which the direct path to $k$ and the path via $j$ disagree. At $j$ use the inverse image of the direct color at $k$. The first two colors are unmatched but forbid just one color together at $k$. Finish greedily with $k$ last. Hence every such triangle must be flat on these lists. As $a$ varies, any particular color at $i$ is omitted in at most two lists, so flatness holds on every color. Conversely conditions 1–3 leave lists of size $r-1$ with bijections made identical by transporting names from any one job in $I$, using flatness of its triangles. The $r$ jobs would need distinct colors. This proves the assertion. $\square$

For a fully tested nominal $H$ itself, *every* triangle must be flat. The same two-for-one argument with $h$ jobs and $h-1$ colors applies with full lists. Consequently one can certify an actual copy of $H$ from a single common triple if it must simultaneously be flat (in a nominal $H$, or away from the flipped endpoints of a second one-change frame) and have no fixed color (through both flipped endpoints of the first frame). There is no need to glue transports around arbitrary long cycles to apply this test. A partial overlap with different physical partitions or different transports does not suffice.

**Boundary check.** The obstruction conditions can all hold. Identify colors everywhere, let all transports within $I$ and out of $u$ be identity, and take the same fixed-point-free permutation on every edge from $v$ to $I$. Then every $D_i(a)$ is the same pair. A bare one-change frame cannot force the symbolic repair. The example only tests this prescription. It makes no claim that some differently labelled $H$ could not occur.

## 6. A simultaneous construction on one physical family

This step joins the array of actual roots to all the matching tests. It keeps a reservoir even **after** installing all endpoints, and gives a place to measure the cost in §4 without changing the owner. We use only the fixed-pattern input of the earlier array argument.

**Theorem 5.** Let $T$ be any fixed present graph on $f$ roles for which every half-set of $Z$ offers an exact product of role banks of size $b_0=\lfloor zp^{-D_0}\rfloor$, $D_0\ge2$ fixed. Fix a positive integer $d_0$. Under §1 there is one system of $k=\lfloor p^{1/64}\rfloor$ jobs with a slot $(i,a)$ for role $a$ of job $i$. Slot banks are disjoint. Different roles inside a job have exactly their $T$ bits throughout. The following three supplies coexist.

1. There is one downward closed family $\mathcal K$ of role sets containing every singleton. For each nonempty face there is a separate list of at most $\lfloor p^{1/32}\rfloor$ physical roots. All listed roots are distinct and mutually nonadjacent. Any at most $d_0$ jobs have at least $\lfloor p^{1/48}\rfloor$ common available roots for that face. Each available entry stores one actual neighbor in each specified slot. A root used on several jobs is the same vertex. A root misses all stored labels of other roots. In different jobs, stored labels of different roots are anticomplete. Bits between labels of **one** supplier in different jobs remain actual, potentially uncontrolled, bits.
2. There is a graph $L$ on the $kf$ slots, with edges only between different jobs and $\alpha(L)=p^{o(1)}$. Every edge carries $\lfloor p^{1/32}\rfloor$ actual positive pairs. All these endpoints are distinct across the entire catalogue. In each slot they are stable. Between jobs the only positives on the endpoints are the listed matching edges. They miss all listed roots and every stored label in a foreign job.
3. In each slot there is a residual bank $V_{ia}$ of size at least $b_0/3$ disjoint from all installed labels. All these banks miss all roots and have no edges to foreign stored labels or foreign matching endpoints. Every physical row in a residual bank has positive fraction at most $3p^{-1/2}$ in any foreign residual bank. Independent uniform defaults in **all** the residual banks have no foreign edge with probability $1-O_f(k^2p^{-1/2})$. Fix one successful default tuple if desired.

Thus after constructing the system we may use any subset of the matching pairs, and in unused slots use a supplied option or a default or omit the slot. A slot using endpoints may take any number of its distinct endpoints. In one slot we do not mix these modes. All choices of entries must obey the supply rules, in particular a single selected root can use only its actual entries. All conclusions hold with the same labels, including the $T$-bits to every other occupied role in a job. On taking $T=H-v$, the set $N_H(v)$ cannot be a face, by the nonface argument of [the array proof, §2](astra-unified-general-eh-proof-attempt.md#2-simultaneous-classification-on-a-packet).

**Proof, preparation.** Greedily pack disjoint exact products until less than half the owner remains. Use [the capacity and restart lemma, §2](astra-unified-general-eh-proof-attempt.md#2-simultaneous-classification-on-a-packet) on each product. For clarity, its input is stable addition and an actual product of fixed order. Its assignment test uses capacity $\lceil z/b_0\rceil$ occurrences per label for each demanded face and role. A failed greedy test at threshold $q_jz$ removes at most $q_j b_0$ saturated labels per role and then only previously assigned roots can still hit that failed face outside the product. Restart at a threshold larger by $p^{\sqrt{t+1/\log p}}$, with at most $2^f$ failures and final threshold at most $p^{-2\sqrt{t+1/\log p}}$. The total discarded fraction is $o(1)$ and the old failures and the product itself cost $o(q_jz)$ at the final threshold. The touch bound of §2 on a stable witness inside a remaining bank prevents a singleton failure. Group by the finitely many final stages and families. We obtain $M=\Omega_f(z/b_0)$ disjoint products with a common family, banks of size $(1-o(1))b_0$, eligible fraction $q_0=p^{-o(1)}$ for each face at each job, and the capacity just stated.

**Simultaneous sampling.** Sample $n=\lfloor p^{1/32}\rfloor$ jobs uniformly without replacement, and independently $n$ uniform root slots with replacement per nonempty face. Store all eligible entries. In one fixed job the subprobability of a specified label in an entry is at most $2/b_0$. Averaged over a fresh job, even excluding one prescribed other job, it is $O_f(1/z)$ by disjointness. A uniform root has atoms $1/z$.

There are $O_f(n^4)$ tests for equality or unwanted adjacency between distinct roots, a root and a different slot's stored label, and two labels in different jobs supplied by different slots. Each has probability $O_f(1/p)$, counting a missing entry as no violation. For the last test expose the first job and root, then average the other entry over its different job and independent root. No test is made on two entries of the same root. Furthermore the $O_f(n)$ root draws avoid all sampled product banks with probability $1-O_f(n^2b_0/z)$. Each face has at least $q_0n/2$ eligible draws in every job with high probability by binomial concentration.

For a fixed label $x$, at most $zp^{-1/2}/b_0$ other product banks can receive more than $b_0p^{-1/2}$ neighbors from $x$, by disjointness and the degree cap. Thus for an entry in one sampled job, the chance of such an overload into a random different job is $O_f(p^{-1/2})$. The same bound holds for every root into every job, by independence or counting degrees. A union over $O_f(n^3)$ tests costs $o(1)$. For an entire ordered pair of foreign banks the expected fraction of source labels overloading the destination is $O_f(p^{-1/2})$ by the same averaging. The expected **sum** of those fractions over the sampled system is $O_f(n^2p^{-1/2})=o(1)$. Fix an outcome satisfying all these conditions with sum $o(1)$. In each slot delete the overloading labels from its reserve. The stored entries are already fixed.

**Common suppliers.** For each face in turn sample $j$ positions independently and uniformly from its $n$ slots and keep jobs adjacent to every sample. Among $u$ current jobs the expected survivors number at least $u(q_0/2)^j$. A group of at most $d_0$ jobs having fewer than $\lfloor p^{1/48}\rfloor$ common positions survives with probability at most $(p^{1/48}/n)^j$. Take fixed $j>3d_0+10$. The expected number of bad surviving groups is $o(1)$. Maximize survivors minus this number and discard one job per bad group. Through the fixed number of faces $p^{1/32-o(1)}$ jobs remain. Earlier guarantees persist under deletions. Retain $k$ jobs. The number of available roots per requested group exceeds $fk$, so distinct suppliers for up to $fk$ groups can be chosen greedily when required.

**Installing the matchings.** Remove from reserves every installed root and stored label, all neighbors of all roots, and all neighbors of stored labels in different jobs. The loss is at most
$$
 o(b_0)+O_f(n^2)+O_f(n^2 b_0p^{-1/2})=o(b_0)
$$
per slot including the previous trimming. Write $U_{ia}$ for these reserves. They have size at least $b_0/2$, and between foreign reserves every remaining row has degree at most $b_0p^{-1/2}$.

Put $q=(b_0/(4z))^t=p^{-o(1)}$ and $N_0=\lceil qA\rceil$. Pack stable sets of size $N_0$ to cover half of each $U_{ia}$, independently choose one uniform packet per slot as in §3, and keep an outcome in which **every** foreign packet pair has density at most $p^{-1/3}$. Indeed the expected sum of these densities is $O_f(k^2p^{-1/2})=o(p^{-1/3})$. With $m_1=\lceil4/q\rceil$ put a link in $L$ for a foreign pair if its packet matching number exceeds $qA/(4m_1)$. Any independent set of $fm_1$ slots offers $m_1$ from distinct jobs. Removing matching endpoints as in §2 leaves stable sets of size at least $3qA/4$ pairwise anticomplete, exceeding $A$. Thus $\alpha(L)<fm_1$.

From each linked matching draw $\lfloor p^{1/32}\rfloor$ edges independently with replacement. Its size is at least $A p^{-o(1)}\ge p^{1-o(1)}$, and $N_0$ divided by its size is $p^{o(1)}$. There are $O_f(k^2p^{1/32})=O_f(p^{1/16})$ draws. As in §3, each two different draws have collision probability $p^{-1+o(1)}$ or less and probability of an unintended foreign contact at most $O(p^{-1/3+o(1)})$ over their endpoint pairs. The union bound costs $o(1)$. Inside a job distinct roles already have their exact $T$ signs and a single role uses only one stable packet.

Delete all matching endpoints and their foreign neighbors from the reserves, at cost $O_f(p^{1/16}(1+b_0p^{-1/2}))=o(b_0)$ per slot. This gives $V_{ia}$. The row cap and the default probability now follow by division and a union bound. All losses were charged against actual banks. This completes the proof. $\square$

## 7. Consequences and the last obstruction

### 7.1. All words on one core, repeated on polynomially many jobs

For each **fixed** $l$ one can take $T$ in Theorem 5 to include $l$ marked core vertices and one further role for each of the $2^l$ words on this core, with all those incidences correct. Indeed the [bounded VC-dimension theorem of Nguyen, Scott and Seymour](https://people.maths.ox.ac.uk/scott/Papers/ehvc.pdf) and the subpower ranks force arbitrarily large fixed shattered sets in the normalized sequence. Shatter $2l+2$ vertices and project onto $l$ of them. Each word has more than $l$ different possible witnesses, so choose them outside the marked core. Pass to a stabilized full induced type of this fixed tuple. Plan the horizon for all graphs of its order in advance. The fixed-pattern extraction supplies its exact products. This use of the second team's rich-core observation needs only qualitative unbounded VC and the product argument. The stronger density version in their round 20 does not have to be assumed.

In every job freeze the successful defaults at the $l$ marked roles. All word reservoirs then have their exact signs to **these same physical pins**. All their installed matching endpoints have these words as well. If a word is used as a contact role, the foreign partners from the matching catalogue miss its core. In particular for each word separately the graph on jobs whose two slots of that word are linked has independence number at most $\alpha(L)=p^{o(1)}$. This produces direct positive links with a completely specified word on both sides, even though the graph on the $l$ pins is selected by the construction. The alternative choice $T=H-v$ prescribes its internal graph. These two uses may give different $T$ and cannot be identified.

### 7.2. Arbitrary cycles inside pieces and prescribed words at articulations

There is a common subset of at least $k/2$ jobs on which the following holds for every fixed $r\ge2$ (fix $r$ before extracting that subset). At every job and for each role $a$ there are $\lfloor k^{1/2}\rfloor$ copies of $K_r$ in its same-role link graph through that job, pairwise disjoint outside the job. All these assertions use the same installed endpoint catalogue.

To prove this, repeatedly delete a job that fails the requirement in some role, charging its deletion to that role. If at least $k/2$ are deleted, a set $D$ of $\Omega_f(k)$ is charged to one role. At deletion, every remaining $K_r$ of this role through the deleted job meets, away from the job, a set of at most $(r-1)k^{1/2}$ vertices by taking a maximal disjoint family. Count each $K_r$ within $D$ at its first deletion. There are $O_r(k^{r-1/2})$ in total. Yet every subset of $D$ of size $s_0=R(r,\alpha(L)+1)=k^{o(1)}$ contains such a clique by finite Ramsey and $R(r,a+1)\le(r+a+1)^r$. Double counting gives at least $\binom{|D|}r/\binom{s_0}r=k^{r-o(1)}$ cliques, impossible.

Consequently any sequence of pieces of at most $r$ jobs, each new piece meeting the union of the previous pieces in at most one job, can be installed up to a total of $\lfloor k^{1/3}\rfloor$ jobs. Give each piece an arbitrary role, allow any graph of requested links inside that piece, and even allow up to $\lfloor p^{1/32}\rfloor$ parallel links on each pair. Choose a fresh job as starting point if needed, then choose a clique through the starting point disjoint from all other used jobs. At most $k^{1/3}$ of the disjoint petals can be blocked. Retain the requested pairs from the catalogue. Different pieces meeting at a job can use different roles, with their actual $T$ signs. A cycle inside a piece needs no probabilistic rematching. The physical external edges are always a matching on the **individual terminal labels**, even when their job indices have high degree. This extends the colored forest use of matching links to blocks containing cycles, with the scope at the common job stated explicitly.

### 7.3. The exact cost at the residual stage

Pick one slot per job after the construction but before drawing the defaults. The product law on these $k$ reservoirs is stable across jobs with probability $1-o(1)$, even with all foreign entries and endpoints already fixed. All its conditions are now on the original labels and all reservoirs are of width $\ge p^{-D_0-1}$. Theorem 3 applies directly with $\gamma=1/64$. Even after masking $k^2p^{-\xi}$ pairs and admitting arbitrary signs and matching-sized errors as in §4, average row entropy $O(\log p)$ is impossible under the stable conditional law. For literal anticomplete products the sharper deterministic bound is $k((\log k)/t-(D_0+1)\log p)$ by stable addition and the arithmetic-geometric mean inequality. The small error of the default experiment holds on the same banks that have this lower bound. A fixed successful tuple is cheap to indicate only under a law concentrated there, which changes the divergence term.

### 7.4. Why these simultaneous operations do not close the induction

Consider the restricted formal menu with only singleton faces and zero foreign bits between entries of one supplier. The catalogue still allows arbitrary link graphs and multiplicities of direct matching pairs, arbitrary internal job graphs, and suppliers shared among many jobs. Each non-supplier vertex then has at most one neighbor outside its job, counting both suppliers and foreign jobs. A supplier has at most one neighbor per job. The crown $K_{5,5}$ minus a perfect matching cannot first appear across such jobs.

Indeed if a supplier is a vertex of the crown, say on the left, its four right neighbors are non-suppliers in four different jobs. Each two have another common left neighbor. That vertex cannot be a supplier since each of the two has used its one outside contact. It would have to belong to both of their jobs. Without suppliers a cut between any occupied job and the rest has crossing degree at most one. Every vertex therefore has at least three opposite-side neighbors on its own side of the cut. Two nonempty sides would require at least six vertices in each bipartition class. Finally, within one job repeated terminals of one role are false twins when no outside vertices are used, and the crown has no such twins. Thus this restricted operation preserves absence of the crown. The example tests the guaranteed operations when no extra faces or favorable same-supplier signs are available. It makes no claim that a normalized crown-free sequence exists.

One precise sufficient missing statement is the following. On a hypothetical least-order failing sequence, produce, for some $v$, one ordered physical $(h-1)$-tuple inducing $H-v$ with a nonempty external word cell for $N_H(v)$. A stronger quantitative intermediate target is to force the internal graph $H-v$ on **one** of the fully shattered cores in §7.1. A distinct sufficient statement, avoiding this reformulation of the target, is to construct on some polynomial stock of wide banks a joint law and row dictionary as in §4 with $2D_{\rm KL}+\sum_i H(T_i\mid X_i)=O(k\log p)$, with the actual matching tests on the final sides. Theorem 3 excludes precisely such a law under the failure assumptions. Local row caps and a high probability of successful switches do not supply it, as the [normalized example](astra-normalized-local-switch-example.md) shows. No argument here forces either statement from global exclusion. General EH remains open in this proof program.
## 8. Extension after the new open-wedge result

This section incorporates [the first team's fixed-leaf argument, §§2 and 4](https://github.com/redlydi/Erdos-Hajnal-Research/blob/09d23041cd9a3a144b317c7daed68bfe55add463/notes/dot1-five-hole-and-loose-wedge-forests.md). The token step requires only small **foreign** rows. The internal near-clique condition used there for closing holes is dispensable for that step. This makes it possible to install true two-edge paths alongside all the choices in Theorem 5, on arbitrary exact products in the general branch.

**Theorem 6.** Before drawing the defaults of Theorem 5, one can install the following additional catalogue. For every role separately, a 3-uniform hypergraph on the $k$ jobs has independence number less than $\lceil p^{1/256}\rceil$. Each hyperedge has a specified center among its three jobs and carries $\lfloor p^{1/32}\rfloor$ disjoint actual induced paths of length two, with one vertex of that role per job and the middle vertex at the specified center. All path records in all roles are disjoint, and the only foreign edges among their vertices are their own path edges. They miss the roots and all earlier foreign options. The defaults and the width conclusions survive with lower bound $b_0/4$ and row cap $4p^{-1/2}$. One may use one path vertex in an occupied slot, with no other selected label in that slot. Distinct slots of the same job always have the required $T$ signs. The within-slot bits between different path records are unspecified.

**Proof.** Work in the final $V_{ia}$ of §6 before drawing defaults, writing $b=b_0$, $D=b p^{-1/2}$ for the absolute foreign degree bound. Fix one role. In each bank retain any $\lfloor b/3\rfloor$ labels for searching. For a job pair call a matching of size $\lfloor bp^{-1/20}\rfloor$ strong and one of size $\lfloor bp^{-1/10}\rfloor$ weak. Their respective thresholds are $M_1,M_2$. Put $M_3=\lfloor bp^{-1/5}\rfloor$. Mark an oriented triple if all its pairs admit weak matchings and there are at least $M_3$ vertex-disjoint open wedges with the specified center. Choose one supported orientation per supported unordered triple.

Consider any set of $k_0=\lceil p^{1/256}\rceil$ jobs. The strong graph on this set has independence number less than $\lceil p^{1/1024}\rceil$. Otherwise keep that many independent jobs and remove the endpoints of maximal matchings between their search banks. Each loses at most $\lceil p^{1/1024}\rceil M_1=o(b)$ vertices. The mutually anticomplete remaining sets have total stable rank greater than $A$ by the original floor. Hence a pivot job $s$ has at least $\lfloor p^{1/512}\rfloor$ strong neighbors for large $p$ by Turán.

If the set has no supported triple, then for every weakly linked triple (all three pairs weak) and each orientation remove all the vertices of a maximal disjoint packing of those wedges. The total loss is $O(k_0^3 M_3)=o(M_2)$. There is now no such wedge on any originally weakly linked triple, and a strong matching retains $M_1-o(M_1)$ disjoint pairs. Keep $u=\lfloor p^{1/512}\rfloor$ strong neighbors of $s$. In each such job $j$ take the endpoints $Y_j$ of a surviving strong matching to $s$. For pairs of these jobs originally without a weak matching, erase endpoints of maximal matchings between their sets. This costs $O(uM_2)=o(M_1)$ per job. Every remaining label has a nonempty trace into the **same** retained search stock of $s$.

If a true edge between $Y_j,Y_{j'}$ has endpoints with different traces, a label in their symmetric difference in $s$ completes a prohibited open wedge on an originally weakly linked triple. Hence every such edge has equal traces. Each nonempty trace appears at most $D$ times per job by any one of its pins. Give every distinct trace an independent uniform color among the $u$ jobs and keep the labels of each job with that job's color. Each retained size has mean $|Y_j|/u$ and variance at most $D|Y_j|/u$. Since $uD/M_1=o(1)$, some outcome has at least $u/2$ jobs retaining $\Omega(M_1/u)$ labels each. They are pairwise anticomplete by the trace identity. Their actual stable ranks again sum to more than $A$. This proves the claimed independence bound for the support hypergraph.

Do this for every role. For every selected oriented triple store a disjoint packing of size $M_3$. Install the promised paths greedily over all triples and roles. There are $O_f(k^3 p^{1/32})=O_f(p^{5/64})$ records to select. For each old vertex exclude equality and its neighbors in foreign jobs only. Within a candidate packing a blocked vertex knocks out at most one record, and the cost per earlier label is at most $3(D+1)$. The total is $o(M_3)$. This proves simultaneous installation. Deleting the selected vertices and their foreign neighbors from the default reservoirs costs $o(b)$ there too. The identical default probability estimate and §7.3 apply. $\square$

**A common stock for both kinds of pieces.** Fix $r$ and a fixed depth $d$. One may embed a polynomial number of pieces of bounded depth using either §7.2 or an open wedge at each step. Each piece attaches at at most one old job. For a wedge one may specify whether this old job is its center or a leaf. A role is prescribed per piece. As always, a used path slot must be free of other simultaneous demands.

Here are the details ensuring that the repeated choice is legitimate. In a current set $S$ of size at least $k/2$ let $J_0=\lfloor k^{1/4}\rfloor$. For a fixed role and orientation request, delete all jobs that do not have $J_0$ disjoint pairs of other jobs forming supported triples with them in the requested position. On this set of bad jobs each job can point to at most $2J_0$ other jobs meeting every pair in its link, by maximality. Any set of bad jobs independent of the undirected pointer graph has no triple, since one of its vertices would occupy the requested position. The pointer graph has average degree at most $4J_0$. Thus at most $(4J_0+1)k_0=o(k)$ jobs are bad. For a clique piece use the same one-step deletion with $J_0$ disjoint petals. If $\Omega(k)$ jobs fail, the clique count argument in §7.2 on those jobs gives $k^{r-o(1)}$ versus $O_r(J_0 k^{r-1})$. All the tests together remove $o(k)$ in one step. Iterate $d$ times on nested sets. Start components in the deepest set and extend one layer outward per generation, always avoiding previously used jobs other than the attachment. Any total of at most $\lfloor k^{1/5}\rfloor$ jobs fits by the disjoint alternatives. This conclusion is about actual records ready for the subsequent choices, and includes the arbitrary word roles of §7.1.

**Remaining limitation.** This extension permits two foreign contacts at a path center. The claim about the restricted operation in §7.4 applies only without that extension. Even with the extension, one cannot force arbitrary many incident foreign edges at one terminal just by taking many disjoint path records. For example, in the same singleton, zero-supplier-bit test use the crown $K_{7,7}$ minus a perfect matching. A non-supplier vertex now has at most two outside contacts. If a supplier occurs, each of its six neighbors lies in a different job and must have at least four of its six neighbors in its own job. This would require at least 24 distinct opposite-side vertices. If none occurs, a nontrivial job cut requires at least four vertices of each side of the bipartition in each occupied job, impossible. Within one job duplicated roles still give false twins under the selection rules. This is a combinatorial obstruction to the guaranteed operations alone. Additional edges between unused options, richer faces and other parts of the owner may matter.
## 9. Many fixed pivots and a uniform two-case outcome

The [two-pivot test of Dot-1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/5f6141c78ad99697dda0b613f7e7964cf2a4c32b/notes/dot1-two-pivot-rogue-edge-cleaning.md) asks for actual ports at common pivots. On the supplies of §6 two of its three possible foreign obstructions can be eliminated identically. The third is a same-supplier bit. The following conclusion describes both of its values on repeated copies of an arbitrary fixed present graph.

**Proposition 7.** Fix $r\ge2$ and a fixed nonempty present graph $J$ with the necessary bounded substitution and product histories included in the original age horizon. One can choose $r$ jobs and $|J|$ distinct mutually nonadjacent external pivots $v_j$. Each job $i$ has one actual copy $(f_{ij}:j\in J)$ of $J$. Each $v_j$ is adjacent precisely to the $f_{ij}$ of its own column among these copies. Each job also has a stable set of terminals complete to its own copy, anticomplete to all other copies and to the pivots. The terminals carry an arbitrary prescribed matching between jobs, with up to $\lfloor p^{1/32}\rfloor$ edges per job pair. Distinct columns in different jobs miss one another. There is one common bit $b$ for all pairs of distinct jobs in a single column, the same for every column.

If $b=0$, each installed terminal edge $xy$ from job $i$ to job $i'$ gives, for **every** $j$, the induced cycle
$$
 v_j,\ f_{ij},\ x,\ y,\ f_{i'j},\ v_j .
$$
If $b=1$, the columns are cliques and the cross edges between each two copies of $J$ are precisely a perfect matching of corresponding labels. All these assertions hold on one set of actual labels. The bit is produced by extraction.

**Proof.** Put $s=R(r,r)$ and $c_0=2^{\binom s2}$. Choose a finite lexicographic power $J'$ of $J$ such that every vertex coloring with $c_0$ colors contains a monochromatic induced $J$. A power of depth $c_0$ suffices by induction. Either the first color occurs in each top fiber, or one fiber misses that color and induction applies there. A singleton $J$ needs no powering. Use $T$ formed by adding one universal safe role to $J'$. It is present by fixed substitutions using exact products and recurrence inside each inverse-power bank. All required orders depend only on $J,r$, so the horizon can be chosen in advance even by allowing all graphs of the indicated fixed order.

Apply §6. One may even fix a single supplier for each of the $J'$ roles on a polynomial stock of jobs. In the actual construction each job at each singleton face has at least $q_0n/2$ entries, and all slots remain unchanged when jobs are dropped. Choose one root independently per singleton list. The expected number of jobs where they all have entries is at least $k(q_0/2)^{|J'|}=p^{1/64-o(1)}$. Fix such a choice and use the stored labels there. There is no conditioning of their foreign bits by an assumed product law.

The safe-role link graph still has independence number $p^{o(1)}$ on these jobs. Ordinary Ramsey gives an $s$-clique of links. Color each role of $J'$ by its full vector of actual same-supplier bits on those $\binom s2$ pairs. Choose a monochromatic induced $J$, then apply two-color Ramsey to its common vector to select $r$ jobs of uniform bit. All the matching edges and their absences to foreign stored labels were paid for before either selection. Reading the actual signs proves both outcomes. $\square$

The clique-column case cannot be discarded by the degree bound since a column here uses only fixed order. The zero-column case does not furnish induced cycles with arbitrary additional chords. This is a joint fixed-pivot statement, with the remaining uncontrolled bit exposed. The [growing trace argument](astra-growing-trace-cubes.md) attacks the internal-sign problem in a different way. Neither argument finishes the general induction.
