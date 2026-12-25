# General Erdős–Hajnal synthesis — PARTIAL

All graphs finite simple, avoidance induced. Logarithms natural. No claim of general EH.

## 1. A joint necessary condition on the R35 optimizer

Use the strict sparse branch of Grok 02608ab, r3-02 MANUSCRIPT §2. The radius is locally the maximum of the active sparse row masses, all equal to $1/p$ at the positive prior $m$. In particular atoms lie strictly below and the opposite maximum strictly above this value. The objective is
$sH(m)+E_m\log(uv)-\xi\log y$, with $s,\xi>0$. Prices are positive and constrained by unit sums on stable sets for u and cliques for v.

Use $L^2(m)$, and let B be the span of differences of $b_r=p1_r-1$ over active rows. Let b be the point of least norm in their affine hull. For each price w let $T_w$ consist of vectors f with $\sum_{i\in J}w_i f_i=0$ on every tight w-packet J. Write $\Pi_w$ for orthogonal projection onto this subspace.

**Theorem.** For every centered $z\perp B$,
$$
\xi\langle b,z\rangle^2+\|\Pi_u z\|^2+\|\Pi_v z\|^2\le s\|z\|^2.
$$
Indeed vary the prior to $m(1+tz)$ and each w to $w(1+t\Pi_w z)$. Both signs of small t are feasible by finiteness and tight equalities. Every active row scales by $1+t\langle b,z\rangle$, and inactive constraints stay slack. The entropy second derivative is $-\|z\|^2$. The log price contribution for $f=\Pi_w z$ is $2\langle z,f\rangle-\|f\|^2=\|f\|^2$. The negative log radius contributes the remaining square. Local maximality gives the inequality.

In particular $b\perp B$ is centered, so $\|b\|^2\le s/\xi$. This is a signed affine approximation to regular coverage. If $s<1$, then $\dim T_w\le\dim B$ since price-only first variation makes all of $T_w$ centered and its intersection with $B^\perp$ must vanish. Exact regular coverage and rigid tight packets can still pass both tests. Polynomial upper bounds on perturbation cost and inverse-polynomial lower bounds on rate alone cannot give Grok (2.3) without comparing their ratio to $s/\xi$.

## 2. Physical extraction on any prescribed R35 shore

Let $U_C=\alpha_u(C), V_C=\omega_v(C), P_C=U_C V_C$. Assume original R35 stationarity (Grok r3-02 (1)), proper-support comparison, maximum sparse open mass $1/p$, and $M=\max m_i\le1/p$. Put $t=s+\xi$. For every nonempty C,
$$P_C\ge e^{-\xi}m(C)^t.$$
Indeed average stationarity on the conditional law, use nonnegative activity, and compare the trial with prices normalized by both ranks and radius at most $1/(p m(C))$ on a proper support. On V both prices saturate by scaling.

**Theorem.** For any nonempty actual T and $d>t$, there is an actual $C\subseteq T$ with
$$
m(C)/m(T)\ge [e^{-\xi}m(T)^t/P_T]^{1/(d-t)},\qquad
P_D/P_C\ge [m(D)/m(C)]^d\quad(\varnothing\ne D\subseteq C).
$$
Minimize $P_C/m(C)^d$ over nonempty subsets of T. Comparison with T and the preceding floor give the size bound. Both individual rank ratios dominate the same power since neither exceeds one. In particular $d=2t$ gives $m(C)\ge e^{-1}m(T)^2$.

**Consequence.** On any two disjoint banks inside C with any probability laws dominated by $m_C/a$ and $2(.97a)^d>1.05$, both literal native flows of Dot-3 R157 §2 exceed $g=.01/20000^2$. A cold flow would retain actual X,Y of at least .97 of their respective prior masses with $P_X+P_Y\le1.05P_C$, impossible. In detail the mincut loses at most g per side. R157 clipping with $\delta=.01,L=20000$ loses at most $2/(L\delta)=.01$ more per side. The two expected normalized conflict-price packets have total weight at most $1+L^2g/(1-g)^2$ by cheaper-endpoint deletion. The other price contributes at most one per bank. Divide by $(1-\delta)^2$ to obtain less than 1.05. Only the finite packet argument is used, with conflict price u for required edges and v for required nonedges. No LOGCARD score is transferred.

This is simultaneous over all such banks in C, even if T is a prescribed Hall cell. It does not preserve two prescribed banks outside C.

## 3. Averaging over deleted closed neighborhoods

Orient u to stable sets of the sparse graph. Write $\pi_i=p m_i\theta_i$ for the activity probability. For a nonempty stable A put $F=N[A], f=m(F)<1, a=u(A)$. On its complement boost u by $1/(1-a)$ since every remaining stable packet can be joined to A. This is feasible and $a<1$ by positivity. Keep v. Average Grok (1) on the conditional law outside F, using its radius at most $1/(p(1-f))$ and the proper-support comparison:
$$
-\log(1-a)+\eta\le t\log(1/(1-f))+\xi(\pi(F)-f)/(1-f).
$$
Hence $(1-f)(a+\eta)\le s f+\xi\pi(F)$. Take singletons and average against m. By symmetry of closed neighborhoods $E_m\pi(N[i])=E_\pi m(N[i])\le q=1/p+M$. If $q<1$,
$$E_m u+\eta\le t q/(1-q).$$
In particular when $pM=o(1),p\to\infty,t\to0$, the mass above $1/p$ tends to zero by Markov. No stationary uniformity assumption is needed. This still gives no lower bound for the intersection of two donor neighborhoods.

## 4. Stronger extraction without clipping

On the core of §2 take $t<d<1$, either conflict price $r=w/R_C^w$ and any probability $\sigma\le D m_C$. A packet means a stable set for u or a clique for v. There is a random packet J with
$$E[r_x1_{x\in J}]=c\sigma_x,\qquad c=(1-d)D^{-d}.$$
Indeed the convex hull of weighted packet indicators is downward closed in the positive orthant by thinning. For any nonnegative f, put $B=\max_J\sum_J f_xr_x$. By the hereditary rank bound, $B\ge z(\sigma(f\ge z)/D)^d$. Integrating $\min(1,D(B/z)^{1/d})$ over positive z gives $BD^d/(1-d)$. Thus the desired point satisfies every separating inequality (negative coefficients can be dropped by downward closure).

Draw independent packets for two such laws. Connect the two copies by conflicts including equality, vertex capacities r. Any vertex cover leaves a real compatible union of total weight at most one. By bipartite flow duality a flow of value at least $r(J_1)+r(J_2)-1$ exists. Average these flows. Unary loads are at most $c_i\sigma_i$, and each arc is bounded by
$$c_1c_2\sigma_1(x)\sigma_2(y)/\max(r_x,r_y)$$
by independence and the smaller endpoint capacity. Remove equality arcs. Since $r_x\ge m_C(x)^d$, the resulting literal native flow has value at least
$$
c_1+c_2-1-c_1c_2\min(D_1,D_2)\|m_C\|_\infty^{1-d}.
$$
For disjoint supports omit the last loss. Normalized r dominates w so these arcs obey the original price caps too. Thus disjoint banks with $d\log D_i=o(1)$ and $d=o(1)$ admit near-unit native flow for BOTH signs separately. This proves no common joint coupling for a cycle.

Alternative scale: using radius at most one instead in §2 gives $P_C\ge e^{-\xi}p^{-\xi}m(C)^s$. The same minimization works for $s<d<1$ with $t$ replaced by s and the constant multiplied by $p^{-\xi}$. The retained mass may then be much smaller.

## 5. Retain all roles on the same histories

For an actual probability f on h-tuples with unaries at most $D m$, choose $ht<d<1$. Minimize
$\prod_j P_{B_j(I)}/f(I)^d$ over positive-mass subsets of histories, with $B_j$ the actual projection. Put $b=f(I)$. Each projection has mass at least $b/D$. By §2 and comparison with all histories,
$$ b\ge(e^{-\xi}D^{-t})^{h/(d-ht)}.$$
For every positive conditional marginal subset S of role j, restrict I to that event. Other ranks cannot increase. Minimality yields $P_S/P_{B_j}\ge f_j(S\mid I)^d$ for S inside that projection. Hence §4 gives simultaneous internal packet laws with coefficient $1-d$ for every role. For disjoint roles j,k normalize by the union rank R of the conflict price. The expected packet weights are $(1-d)R_j/R,(1-d)R_k/R$. The same flow proof gives at least $(1-d)(R_j+R_k)/R-1$, with the same normalized arc caps since the incidence coefficients only decrease. Coldness therefore forces approximate rank addition, not an automatic contradiction. The flows are rematchings and need not preserve all original tuple bits.

## 6. Exponential price tails

For a set T of mass w the conditional trial at unchanged prices gives by (1) and the proper-support comparison
$\pi(T)\le\phi(w)=w[1+(t/\xi)\log(1/w)]$, with endpoint values by continuity. For S of mass a put $g(j)=m(N[j]\cap S)/q$, q as in §3. Then $0\le g\le1$ and $z=E_m g\le a$. By layer cake and concavity, $E_\pi g\le\phi(z)$. Sum the singleton inequality in §3 over S:
$$
(1-q)\int_S(u+\eta)\,dm\le q(sz+\xi\phi(z))
=qt z(1+\log(1/z))\le qt a(1+\log(1/a)).
$$
The final function is increasing even though $\phi$ need not be. Thus $m\{u\ge x\}\le\exp(1-(1-q)(x+\eta)/(qt))$ for $x\ge0$. Layer cake on $[0,D]$ for any density bounded by D and the same concavity give $E_\sigma(u+\eta)\le qt(1+\log D)/(1-q)$.

## 7. Physical quotient and forest embedding at separated scales

Fix h disjoint actual banks, a probability f on their tuple histories with unaries at most $p^{O(1)}m$, $p\to\infty,t\to0$. Fix $\epsilon>0$, $k=h(h-1)$, $e_j=\epsilon 4^{-j}$ for $0\le j\le k$, and $\delta=e_k/(16(k+1))$. Restrict first to one of the $2^h$ unary price order types of largest mass. Native arcs have caps $\sigma(x)\tau(y)/\max(w_x,w_y)$ on true literal pairs with current unaries as endpoint caps.

Initially and after each marking perform §5 with $d=\sqrt{ht}$. At stage j with j marked literals, if any unmarked literal has flow at most $p^{-e_j}$ on the marginal pair of any common subevent of conditional mass at least $p^{-\delta}$, restrict to that subevent. Take a minimum cut, keeping tags with endpoints on the source-side left and sink-side right. Removed probability is at most $p^{-e_j}$ by the unary cut terms. The raw sum of arc capacities across the retained rectangle is at most $p^{-e_j}$ before this trimming. Mark the literal and repeat.

There are at most k markings. Each §5 step retains $p^{-o(1)}$ by its explicit bound, inductively since current unary domination stays polynomial. Final mass is at least $p^{-k\delta-o(1)}$. If the process ends at j, every marked literal has final raw sum at most
$p^{-4e_j+2k\delta+o(1)}$
by conditioning both unaries. Independent representatives simultaneously avoid all marked literals with probability $1-o(1)$ since prices are at most one. This produces a real H-free quotient whenever the host is H-free. Opposite literals cannot both be marked.

Every unmarked literal admits a flow of mass at least $1-p^{-\delta}$ with arc caps multiplied by $L=p^{e_j+2\delta}$. Otherwise a cut of smaller value has retained rectangle X,Y with unary mass sum greater than $1+p^{-\delta}$. Their common tag event has probability $r>p^{-\delta}$. By termination raw capacity there exceeds $r^2p^{-e_j}$, contradicting the inflated cut.

**Embedding consequence.** Prescribe a complete pattern. Suppose a spanning forest of unmarked desired literals is chosen. Every other pair must have its undesired literal marked. For such a pair in the same component require that at either endpoint the incident path edge uses a conflict price at least the marked literal's price there. Then the pattern occurs for sufficiently large p.

Indeed complete each flow to a coupling by pairing its residual marginals, flagging the added mass. Glue by conditional sampling down each tree, independently across components. Flags cost at most $(h-1)p^{-\delta}$. Along a path with no flags the endpoint joint sublaw is bounded by $L\sigma(x)\tau(y)/w_x$ from its first edge: later substochastic transitions send each reference marginal to at most the next. Reversing gives the denominator $w_y$ too. Thus each forbidden chord costs at most L times its raw sum, which tends to zero. Across components independence suffices. A union bound proves the assertion. Mixed endpoint prices or cycles of genuinely unmarked demands remain a gap.


## 8. Checkpoint 09. A path test without endpoint ordering

Assume §7, on the very same final unaries. Write $a_e$ for the maximum of the two realized conflict prices on tree edge e, and b for the corresponding maximum for the forbidden chord xy. Let R be its marked raw sum. On a path of length l, for any A positive,
$$
\Pr(\text{forbidden xy, path unflagged},\ b\le A\max_e a_e)\le l L A R.
$$
Indeed fix the two endpoint values first. For each witness edge e delete it and sample the two rooted halves independently from their reference laws, using the original tree transitions outwards (reverse conditionals exist on positive marginals). On the event $a_e\ge b/A$ the unflagged bridge density relative to this split experiment is at most $LA/b$ by the arc cap. All other flag restrictions can be dropped. Under the split experiment the fixed endpoints have product mass. Sum over witnesses and forbidden endpoint values. This uses the substochastic transport principle of Dot2 R67 bd4718e and needs no uniform price bins.

Take $A=p^{2e_j}$. For j positive the bound is $O_h(p^{-e_j+(2k+2)\delta+o(1)})=o(1)$; for j zero there are no marked chords. Consequently, in a pattern-free host satisfying the combinatorial forest hypotheses of §7, with probability $1-o(1)$ some forbidden intra-tree chord actually occurs with **every** path price below $b/A$. This follows by the flag and cross-component bounds of §7. It is an obstruction on one common law, including arbitrary correlations of the starting histories. It does not force the large price to occur at a predetermined role.

Next test whether the large forbidden price can be absorbed by a second, stronger cut on the tree demands. The unchanged native caps alone have not yet ruled out this event.

Research inputs (snapshot): Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a, Dot2 c55babbb21dccf959f87891b66cedc0208049362, Dot3 7484cb34575b7d2bb9fa19a239328b3cbdad8df4, Grok 02608ab3b22116892de8d1c510f055d47477b3f9.


## 9. Checkpoint 10. Broad roles and a simultaneous two-price test

In §7 assume every starting unary is bounded by $p^a m$ with $a+k\delta<1$. Then the forest conclusion holds **without any price condition**, including forests with both kinds of steps. Indeed final unary domination is $D=p^{a+k\delta+o(1)}$. Every independent pair sees an edge with probability at most $D/p=o(1)$ by the original sparse radius. Thus no nonedge is marked. For any nonedge step use the independent product coupling and flag its edges (cost at most $D/p$). Every forbidden chord is now an edge. A path containing a product step has independent endpoints before flag restrictions, so costs at most $D/p$. Otherwise all steps use u and §7 applies. The same proof requires only one broad endpoint for each pair, hence permits **one arbitrary polynomially concentrated role**. For this variant take the maximum fixed domination exponent over all roles in §5 and use the broad endpoint on each pair to estimate edge probability. No change of optimizer is involved.

For arbitrary polynomial domination run §7 also testing caps with price $c_i=\max(u_i,v_i)$ for each sign, in the same loop with $k'=2h(h-1)$ replacing k everywhere. At a native cut mark its c version too if necessary, since its raw sum is smaller. Count both marks in j. A jump by two only strengthens the scale separation, since the total number of restrictions is at most the number of marks. All estimates in §7 apply individually to these caps, using identical histories. A forest with c-unmarked steps controls every native marked forbidden chord by §7, since c dominates either price. More generally one c step controls any forbidden chord whose larger endpoint price is at the incident path endpoint of that step, by §8. The extra c marks need not be native marks, so a prescribed native tree may fail this test.

Remaining step. For narrow roles decide whether the loss of tree steps can actually happen after the simultaneous §5 minimization, and distinguish loss of transport from failure of full R35 optimality. For broad roles the availability of the right tree and the treatment of cyclic demands remain open.

Research inputs (snapshot): Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a, Dot2 c55babbb21dccf959f87891b66cedc0208049362, Dot3 7484cb34575b7d2bb9fa19a239328b3cbdad8df4, Grok 02608ab3b22116892de8d1c510f055d47477b3f9.


## 10. Checkpoint 11. A test family for both gluing questions

Here we isolate the strength of the rank hypotheses in §§2,5,7 and the stochastic payment inequality Dot3 R170 (170.2). This construction does **not** assume the stationarity equation or the proper-support score test.

Let Q be a large integer, $d=(\log Q)^{-1/2}$, $N=\lceil\exp((\log Q)^3)\rceil$, $\rho=Q^{-12}$. There is a graph B on $n\ge N^{.89}$ vertices, of maximum degree at most $3\rho n$, average degree at least $\rho n/3$, with $\alpha(B)\ge Q^{12}/4$, $\omega(B)\le 4\log N$, and for every nonempty S inside B
$$
\frac{\alpha(S)\omega(S)}{\alpha(B)\omega(B)}\ge (|S|/n)^{2d}.
$$

Proof. In the independent random graph of density $\rho$, with probability tending to one the independence and clique numbers are at most $4\rho^{-1}\log N$ and $4\log N$ respectively (union bound $N^r$ times $(1-\rho)^{\binom r2}$ or $\rho^{\binom r2}$ at the first violating integer). Every set U of size at least $N^{.8}$ has average degree at least $\rho |U|/3$ by the binomial lower tail and a union bound over $2^N$ choices. Fewer than $\lceil N^{.4}\rceil$ vertices of any such U have degree in U above $2\rho |U|$. Indeed for T of that exceptional size the degree sum counts internal edges twice. Subtract at most $|T|^2=o(\rho |U||T|)$ to get at least $1.5\rho |U||T|$ crossing edges. The upper tail $\exp(-\Omega(\rho N^{1.2}))$ beats $4^N$ choices.

Minimize $\alpha(C)\omega(C)/|C|^d$ over nonempty subsets. Comparison with the whole graph gives $|C|\ge N(16\rho^{-1}\log^2 N)^{-1/d}\ge N^{.9}$. Delete exceptional vertices to obtain B, losing fraction $\eta\le 2N^{-.5}$. The degree bounds follow, as does the independence bound by greedy selection. For $x=|S|/n$ the rank quotient is at least $[(1-\eta)x]^d$ by minimality and monotonicity. For $x\le1-\eta$ this suffices. Otherwise the quotient exceeds $1-1/(\alpha(B)\omega(B))$ by the above upper bounds and hence equals one by integrality.

Use four copies with uniform conditional measures and masses $a_0=1-3Q^{-16}$ and $a_1=a_2=a_3=Q^{-16}$. Keep bank 0 isolated from the rest and allow **arbitrary** interbank relations on 1,2,3. Set $Z=\sum_i a_i^d$, and on bank i use constant prices
$$u_i=a_i^d/(Z\alpha(B)),\qquad v_i=a_i^d/(Z\omega(B)).$$
Both are feasible by summing the separate packet bounds. The reciprocal maximum open mass is $p=\Theta(Q^{12})$ by the degree estimates and small satellite masses; atoms are smaller. With $t=4d,\xi=2d,s=2d$ we have on every actual nonempty stock W
$$P_W\ge Z^{-2}\max_i m(W\cap B_i)^{2d}\ge Z^{-2}4^{-2d}m(W)^{2d}.$$
To obtain the precise §2 constant, improve the maximum bound as follows: if $m(W)\le1/4$ this already gives $Z^{-2}m(W)^{4d}$. Otherwise the central term gives $Z^{-2}(1-12Q^{-16})^{2d}m(W)^{2d}$. Both suffice since $Z=1+o(d)$. Thus $P_W\ge e^{-\xi}m(W)^t$, so the R170 ledger applies with these parameters, also for overlapping histories. The relative floor on each bank is exact as above. The prices need not saturate globally; rescaling each by the reciprocal of its global rank only increases the floor and changes either price by a factor $1+o(1)$ since bank 0 alone has each rank $1-o(1)$.

Next impose incompatible satellite demands. The point of this family is to test the full simultaneous rank extraction in §7. It supplies no R35 score comparison and no fixed forbidden graph for the host.

Research inputs (snapshot): Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a, Dot2 c55babbb21dccf959f87891b66cedc0208049362, Dot3 7484cb34575b7d2bb9fa19a239328b3cbdad8df4, Grok 02608ab3b22116892de8d1c510f055d47477b3f9.


## 11. Checkpoint 12. Failure for a native path with a marked chord

Use §10 and the same equitable partition of each satellite into $r=Q^4$ label classes. Between 1 and 2, and 2 and 3, put edges exactly on equal labels. Between 1 and 3 put edges exactly on different labels. There is no transversal triangle. Use the uniform law on identical vertex indices in all three satellites. Its unaries have polynomial domination, and the unary order type is constant.

Run the original §7 with $h=3,\epsilon=1/10$. For a subset of histories of relative mass x the product of the three projection rank ratios is at least $x^{6d}$ by §10. Since $6d<\sqrt{ht}$ eventually, §5 uniquely retains the whole law. This remains true after the cut below. For any common event of mass at least $p^{-\delta}$ the three conditional label distributions agree, each cell mass at most $2p^\delta/r$. On equal labels couple conditionally independently within each cell of mass at least the common edge price u. The density is the reciprocal cell mass, so the two path edges carry flow at least $1-ru=1-o(1)$. For different labels the independent product restricted to that relation gives flow at least $1-2p^\delta/r$ for either price. Thus only the 13 nonedge can be marked. Its full raw sum is at most $2/(r v)=Q^{-4+o(1)}<p^{-\epsilon}$ because $v=Q^{-o(1)}$ on satellites. On the full event each 13 nonedge row and column has raw load strictly below its unary mass, so keeping the whole rectangle minimizes the cut (discarding any endpoint costs more than its incident capacity). This is a legal run retaining all histories. In fact no restriction could create a transversal triangle.

Thus §7 without its price condition fails even with exact local extraction, the global §2 floor, and the stochastic ledger. The common-price tree steps of §9 have raw sum at most $2/(rv)$ and are genuinely lost. This is a prescribed-bank counterexample only. In particular it cannot be used to claim failure under full R35. Next test cyclic demands without any marked literal.

Research inputs (snapshot): Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a, Dot2 c55babbb21dccf959f87891b66cedc0208049362, Dot3 7484cb34575b7d2bb9fa19a239328b3cbdad8df4, Grok 02608ab3b22116892de8d1c510f055d47477b3f9.


## 12. Checkpoint 13. A cyclic obstruction with no marked literals

Keep §11's data except the three cross relations. On directed pairs 12,23,31 require strict increase of label for adjacency. No three chosen values increase around a cycle. For every common event of mass at least $p^{-\delta}$ the three conditional label distributions are identical, say $\lambda$, with $\max\lambda\le2p^\delta/r=o(1)$. Independent draws have strict increase with probability $(1-\sum\lambda_i^2)/2$, and nonincrease with at least that probability. Restricted product laws are legal for either native or common-price caps. Thus nothing is marked in §7 or §9, and the same minimization as in §11 keeps all tags. The obstruction even has near-unit couplings: translate a uniform point of the unit circle by $\max\lambda$ and read the two quantiles. Off wraparound the second label is larger almost surely. For the native edge cap a direct discrete version suffices on the full law: send mass equal to the smallest bin mass from each bin to its successor without wrap, independently inside bins. The density is at most the reciprocal of the smallest bin mass, below $1/u$ for large Q, and total mass tends to one. The circle observation by itself asserts no density bound.

The three strict orders also supply a separating inequality: on every triple the sum of the three adjacency indicators is at most two, so no common law realizes even all three near-unit success probabilities. This example separates the issue from mixed-price loss. The actual optimizer and fixed-H exclusion remain to be tested. Next derive a positive recursive criterion using both ranks on the exact candidate sets.

Research inputs (snapshot): Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a, Dot2 c55babbb21dccf959f87891b66cedc0208049362, Dot3 7484cb34575b7d2bb9fa19a239328b3cbdad8df4, Grok 02608ab3b22116892de8d1c510f055d47477b3f9.
