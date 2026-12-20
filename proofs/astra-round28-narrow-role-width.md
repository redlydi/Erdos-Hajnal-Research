# Round 28 · Width under successive physical restrictions

**PARTIAL.** The broad-source hypothesis for arbitrary prescribed narrow roles is still open. This paper gives three results usable on the original entropy optimizer.

1. For **any** fixed signed system, even with chords, a finite projection test gives a simultaneous family of viable continuations. Every admitted next label has a continuation. A local rank minimizer and the mixed-scope lemma can be used *inside* each viable choice set. The test allows joint laws far more concentrated than polynomial density under independent sampling.
2. On the independent-miss interface, a failure of the shadow inequality forces a wide set of apices and genuinely reusable replacement stocks at one fixed system of markers. There is also a polynomial tail bound for erasing a positive guard, stable under conditioning of specified cost.
3. On a near-full donor domain the exclusive wings can be made reusable **without any ordering of the guard and donor atom sizes**. This follows by charging the other endpoint of each bad contact. The remaining same-apex requirement is given as a single integral in §7.

The first result is a width theorem with an explicit alternative of small joint capacity. A mere nonempty relation need not pass the test. The second and third results give ways of deriving width from old rank, without assuming joint density at the outset. No general Erdős–Hajnal exponent is claimed.

## 1. Fixed input and scales

Use the [Dot-2 entropy optimizer, §§1–3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/90728a2efeb56e2069942a79cc86885b3c6b2065/notes/dot2-round23-entropy-prime-cover-lift.md) throughout. Its graph $G$, prior $\mu$ and feasible positive weights $u,v$ stay fixed. Write $\alpha=\alpha_u$, $\omega=\omega_v$, $P=\alpha\omega$, $f_x=u_xv_x$, $m_x=\mu(\{x\})$, $M=\max m_x$. In the sparse orientation the open degree cap is $1/p$, and $p\to\infty$. The inputs we use are

$$
\begin{gathered}
\alpha(G)=\omega(G)=1,\qquad
K=e^{-\xi}p^{-\xi},\quad s,\xi\to0,\quad\lambda=s/\xi\to0,\\
M\le p^{-(1-o(1))/s},\quad f_x\ge K m_x^s,\qquad
P(U)\ge K\mu(U)^s,\qquad y_U\ge e^{-1}p^{-1}\mu(U)^\lambda .
\end{gathered} \tag{1}
$$

Here $y_U$ is the atom-regularized relative degree of the actual restriction. The maximum **closed** degree in each sign dominates $y_U$. Both individual ranks inherit the product lower bound by feasibility. There is a genuine saturated stable set law $I$ with $u_x\Pr(x\in I)=m_x$, and a dual clique law. We use the [Dot-1 packet and pivot estimates](https://github.com/redlydi/Erdos-Hajnal-Research/blob/648cf5ab7d73bdd91e164610379081aafde2789b/notes/dot1-joint-weighted-rank-payment-and-theta.md) only through their stated marginal bounds. In particular a separate packet on a true cell $C$ of mass $w$ can be drawn with

$$
u_x\Pr(x\in I_C)=b_C m_x/w,\qquad b_C=(1-s)K w^s.                 \tag{2}
$$

Indeed threshold a nonnegative price function by its decreasing rearrangement $h^*$ under $\mu_C$. The support function of actual stable weighted incidences dominates $K w^s\sup_{0<r\le1}r^s h^*(r)$ by (1). Integrating $r^{-s}$ proves domination of the claimed vector for all nonnegative prices. Separation in the downward closed convex hull gives (2). The expected weight is $b_C$. There is no deterministic size assumption on a draw.

Fix the target, role counts, auxiliary diagrams, finite horizon of present motifs and all constant exponents before taking the sequence. For each justified present motif $F$, every actual stock omitting it has $\sum f_x^{q_F}\le1$ for some fixed $q_F$. This is the finite-age input of the entropy paper, with all stabilized absences imposed. The [fixed-history argument](astra-unified-general-eh-proof-attempt.md#1-inputs-and-quantifiers) and its [weighted re-entry audit](https://github.com/redlydi/Erdos-Hajnal-Research/blob/90728a2efeb56e2069942a79cc86885b3c6b2065/notes/dot2-round25-amortized-local-rank-descent.md) concern unmarked present types. No recurrence theorem for an arbitrarily colored or pinned placement is used.

### What qualifies as enough width

For fixed $B>0$, call a set $U$ usable at exponent $B$ if for some $0<a\le M$

$$
\mu(U\cap\{m_x\le a\})\ \ge\ a^{Bs}.                              \tag{3}
$$

This is an absolute old-mass test. It allows very small actual stocks when all their atoms are even smaller. We will also give the separate flat test $\mu(U)\ge p^{-L}$. Width (3) does **not** by itself imply the flat test. The conclusion below specifies exactly which subsequent operations work.

**Re-entry lemma.** Write $V=U\cap\{m_x\le a\}$, $w=\mu(V)$. If (3) holds, there exists a true $B_0\subseteq V$ with

$$
\mu(B_0)\ge e^{-12}K^{2/s}w^3,\qquad
P(B_0)\ge e^{-12s}K^3w^{3s},\qquad
\frac{P(T)}{P(B_0)}\ge\left(\frac{\mu(T)}{\mu(B_0)}\right)^{2s}
\quad(\varnothing\ne T\subseteq B_0).                              \tag{4}
$$

The all-disjoint mixed-scope conclusion of [Dot-2 Round 27, §§2–3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/90728a2efeb56e2069942a79cc86885b3c6b2065/notes/dot2-round27-audited-universal-mixed-scope.md) holds on this same $B_0$. Concretely, for fixed $C\ge1$ one may take $k=\lfloor\exp(c/s)\rfloor$ with sufficiently small $c=c(C)>0$. For any at most $k$ targets there of mass at least $\mu(B_0)/(Ck)$ each, fewer than $\mu(B_0)/k$ of the mass outside their union fails any of the positive and negative contact tests. Their respective absolute thresholds are $\eta\mu(B_0)u_x^{B_0}/k^2$ and $\eta\mu(B_0)v_x^{B_0}/k^2$ for a fixed sufficiently small $\eta(C)>0$. Superscripts indicate division by the corresponding original rank of $B_0$.

**Proof.** Minimize $P(T)/\mu(T)^{3s/2}$ over nonempty subsets of $V$. Comparison with $V$ and (1) give $\mu(T)\ge K^{2/s}w^3$. For $L_a=\log(1/a)$ we have $\log p\le(1+o(1))sL_a$, so

$$
\log(1/\mu(T))\le [3Bs+(2+o(1))\xi]L_a.
$$

Consequently $a/\mu(T)$ is smaller than $\exp(-c'/s)$ for every fixed $c'$. This checks the atom hypothesis including the factors $k^2$ in the actual branching proof. Apply the cited local mixed-scope lemma inside this exact $3s/2$ minimizer and its final $2s$ minimization. The retained mass is at least $e^{-12}\mu(T)$. Decreasing $c,\eta$ absorbs constant changes of threshold. Equation (1) gives the second bound of (4). Both individual relative floors follow by monotonicity of the opposite rank. All original rank charges below use unscaled $u,v$. $\square$

The effective inverse degree $Q=p\mu(B_0)^{-\lambda}$ satisfies $\log Q=O_B(s L_a)$, since $\lambda\xi=s$. Hence $(Q^A)^2 a/\mu(B_0)=o(1)$ for every fixed $A$. This is enough for the weighted sample replay and fixed-history product extraction on $B_0$. At sample size $m=\lceil Q^A\rceil$ the residual relative degree before the $m^{-2}$ cutoff is at least $e^{-1}Q^{-1}m^{-2\lambda}$. The usual maximum-degree replay gives sample ranks $O(Qm^{2\lambda}\log m)$ outside an event of probability $o(1)$. Choose $A$ sufficiently large for the fixed omission exponents. Alternatively, omission alone would force $\mu(B_0)\le K^{-q_F}a^{1-sq_F}$, impossible by (4). When $w\ge p^{-L}$ the effective $Q$ is at most $p^{3+3L\lambda+o(1)}$. If a flat output width is needed too, use $3t/2,2t$ in the two minimizations, $t=s+\xi$. The first minimizer then has mass at least $(K w^{3t/2})^{1/(3t/2-s)}\ge K^{2/t}w^3$, hence a fixed inverse power for flat $w$. The mixed threshold changes to $\exp(-\Theta(1/t))$ in relative width.

**Boundary.** The conclusion concerns targets *inside* $B_0$ meeting its relative threshold. There is no transfer of the mixed gate to a narrow preassigned external bank, or of the sparse cap $1/p$ as a relative degree cap inside $B_0$.

## 2. Simultaneous pruning of actual continuations

Take $h$ physical positions in specified domains $B_i$, and an arbitrary relation $\mathcal R$ of complete, distinct-label records. Include exactly the tests currently being imposed. These can be edges, nonedges, any chord tests, memberships in actual banks and constraints to fixed outside pins. Identify a repeated port with one variable. $\mathcal R$ can be just a partial diagram in a longer construction. Its use does not certify any of the untested signs.

For a current subrelation $R$, an index set $S$, an actual assignment $b$ on $S$ and $i\notin S$, let

$$
F_R(i\mid b)=\{z:\exists r\in R,\ r_S=b,\ r_i=z\}.
$$

This is a subset of the true signed cell $C_\sigma$ at these pins. The existential condition uses a single completion for all tested bits. No agreement of the completions for different values $z$ is required.

**Flat version.** Give position $i$ a fixed probability $\rho_i$ on its domain. Repeatedly delete all records through $b$ whenever $0<\rho_i(F_R(i\mid b))<\delta_i$, for any $S,i$ as above. Priors here have full support. Each typed pair $(S,b;i)$ is used at most once. At the end every surviving partial assignment has viable next mass at least $\delta_i$ in **every** unassigned position. If a finite measure $\pi$ on $\mathcal R$ satisfies

$$
\pi_{S\cup\{i\}}\le L_{S,i}\bigotimes_{j\in S\cup\{i\}}\rho_j,
$$

then the removed mass is at most

$$
\sum_{S,i}L_{S,i}\delta_i .                                         \tag{5}
$$

Indeed for a particular removed context the cost is at most $L_{S,i}\rho_S(b)\delta_i$. Sum first over distinct $b$, even if the fibers had shrunk since the start. In particular independent product mass $d>0$ of the relation suffices with $\delta_i=d/(2h2^{h-1})$. For conditional old bank priors this gives absolute width $\mu(B_i)\delta_i$. After a true earlier choice, take any accepted next label and repeat in the final relation. The threshold is charged once in (5), never multiplied at consecutive nodes. A local minimizer inside a viable set is safe for this one choice because **every** label in it still has a completion. Other banks have not been independently minimized in advance.

### Allowing concentration at the scale of the actual rank weights

For fixed $d\ge0$ use the finite measure $\nu_d(x)=m_x^{1-ds}$, generally of mass greater than one. Assume $B>hd$, $Bs<1$. Sort every record by decreasing original atom, breaking ties by a fixed total order, and partition $\mathcal R$ by the resulting permutations. In a part allow all tests $(S,i)$ with every position of $S$ earlier than $i$. In particular all successive prefixes are tested. Delete all records through $b$ if the nonempty fiber fails (3). Denote the union of the final parts by $\mathcal R_*$. Use the actual part when following a record. If the role banks are already atom ordered, there is only one part.

**Theorem 1.** Suppose a nonnegative measure $\pi$ on the original relation obeys $\pi_A\le L\bigotimes_{i\in A}\nu_d$ for every nonempty projection $A$. Then

$$
\pi(\mathcal R\setminus\mathcal R_*)\le
h!\,h2^{h-1} L\,\frac{B}{B-d}\, M^{(B-hd)s}.                       \tag{6}
$$

Each surviving part gives a strategy in the indicated order, with (3) and (4) at every step. The same charge bounds the probability of *any* lost record in a random family when the expected number of distinct partial records on each tested projection is dominated by the same measures. The projection bounds suffice separately, even if they are much smaller than the projections of the expected count of full records.

**Proof.** If $F$ fails (3) and its atoms are at most $a$, integration of the tail gives

$$
\sum_{x\in F}m_x^{1-ds}
=a^{-ds}\mu(F)+ds\int_0^a t^{-ds-1}\mu(F\cap\{m_x\le t\})\,dt
\le\frac{B}{B-d}a^{(B-d)s}.                                      \tag{7}
$$

For a removed context use $a=\min_{j\in S}m_{b_j}$, or $M$ for the empty context. The price of this context is at most

$$
L\frac{B}{B-d}\prod_{j\in S}m_{b_j}\ a^{(B-(|S|+1)d)s}.
$$

Here the powers in the density of earlier labels cost at most $a^{-|S|ds}$. Sum the unmodified product probabilities over contexts, as in (5), then sum the finitely many types and permutations. To handle a random family, a lost record implies the occurrence of at least one of the removed partial records at the moment of deletion. Use the same sum of upper bounds on those events. The deletion process depends on the specified relation and fixed tie choices, before the random experiment. This proves (6). $\square$

With $L\le p^A$ and successful mass at least $p^{-D}$, choose $B>hd+A+D+2$. Then (6) is $o(p^{-D})$ by (1). For up to $p^J$ predeclared tests of this kind add $J$ to the strict lower bound on $B$. For a fixed number of roles the stronger choice $Bs=\sqrt{s}$ makes the loss $p^{-\omega(1)}$ for every fixed polynomial budget. In this last case (4) and the atom checks still hold with $3\sqrt{s}$ in place of $3Bs$. The replay estimate is then $\log Q=O((s+\lambda\sqrt{s})L_a)=o(L_a)$, sufficient for fixed replays, with no assertion of the former $O_B(sL_a)$ rate.

**Prescribed orders.** Sorting is unnecessary in (5). In (6) an arbitrary prescribed prefix order also works if for each next position the prefix law is bounded by $L\,\sigma_S(b)\nu_d(z)$ with $\sigma_S$ a probability on past assignments. Just use (7) at $a=M$ and sum $\sigma_S(b)$. A common graph with an ordering of all the original atoms does not by itself give this stronger posterior bound.

## 3. Exact capacity criterion and the three interfaces

For the unnormalized prior above put

$$
\mathcal C_d(\mathcal R)=
\max\{\pi(\mathcal R):\pi\ge0\text{ on }\mathcal R,\ 
       \pi_A\le \nu_d^{\otimes A}\ \text{for all }\varnothing\ne A\subseteq[h]\}.
                                                                    \tag{8}
$$

This is a finite packing problem on actual records. Its linear programming dual covers each record to total weight at least one by nonnegative prices on its nonempty projections, each price charged against the corresponding product of $\nu_d$. The deletion proof gives an explicit integral cover when no part survives. Namely charge one to the cylinder $(r_S=b,r_i\in F)$ for each removed context, with the actual fiber at removal. Formula (6) bounds the sum even if cylinders overlap.

**Corollary 2.** Up to changing fixed exponents, the following properties of a sequence of fixed-arity systems are equivalent, with bounds required for every sufficiently late member.

* For some fixed $d,D$, $\mathcal C_d(\mathcal R)\ge p^{-D}$.
* For some fixed $B$, there is an exposure strategy in a chosen order in which at every node the available next labels satisfy (3), and **every** available label leads to a successful subtree. All leaves are actual legal records.

The forward implication follows from (6). For the reverse implication sample from the conditional old measure on the portion with $m_x\le a$ in (3) at each step. The transition at any history is at most $m_x/a^{Bs}\le m_x^{1-Bs}$. On an arbitrary projection, integrate away the unrecorded transitions, or induct on the last recorded position using this uniform conditional bound. Thus $\mathcal C_B\ge1$. The order in the reverse implication may be fixed in advance. In the forward implication it may be selected by the theorem. A strategy here chooses *one* label per position, with later choices depending on previous ones. It need not contain a full Cartesian box.

This equivalence separates an actual missing capacity estimate from the repetition of width losses. Nonemptiness, or even positive total weight with no projection controls, is insufficient. Feasibility in (8) is an additional conclusion to be proved from the original owner for general required systems.

### Dot-1 · Actual packets and independent cells

For at most $p^A$ genuine banks of old mass at least $p^{-D}$, draw the equalized stable or clique packets independently between banks. A packet in one bank may also be the corresponding side of the [protected common-pivot law, §5](https://github.com/redlydi/Erdos-Hajnal-Research/blob/648cf5ab7d73bdd91e164610379081aafde2789b/notes/dot1-joint-weighted-rank-payment-and-theta.md). For either law the probability of including $x$ is at most $m_x/(\mu(B_i)f_x)\le p^D K^{-1}\nu_1(x)$. The same bound up to factor two covers the union of both sides in a single cell. For a record using one physical position per distinct independent cell, every projected occurrence probability is therefore bounded by $(2p^D/K)^h\nu_1^{\otimes A'}$ on its projected positions $A'$. This works for **all** choices made after seeing the packets, since the argument counts the available partial records before the choice. One can predeclare all bank assignments, sign patterns and tests of fixed arity, paying their actual number in (6). No product bound is asserted for distinct labels drawn within a single correlated packet.

Thus a proof forcing such a record with probability at least $p^{-E}$ can require viable widths at every sorted step. A rank contradiction of polynomial margin based on absence of records also transfers when the candidate union has bounded polynomial old weight in every outcome. The exceptional outcomes then cost at most that bound times the exceptional probability. If subsequent conditioning costs a factor $1/\delta$, divide the exception bound by $\delta$. Previously incurred deletion charges and the need to protect pivots still apply.

### Dot-2 · Forest couplings and repeated positions

For [the true forest construction](https://github.com/redlydi/Erdos-Hajnal-Research/blob/90728a2efeb56e2069942a79cc86885b3c6b2065/notes/dot2-round27-forest-coupling-and-cyclic-return.md) the all-success sublaw has density at most $\prod_e L_e$ against the product of the actual bank priors, by multiplying the conditional edge kernels. Additional tests only restrict that sublaw. If its remaining mass is $z>0$, (5) permits every next position at relative width $z/(2h2^{h-1}\prod L_e)$ (enlarge the product bound to one if necessary). All omissions, chords and equalities must be charged before using $z$. With fixed polynomial caps and polynomial lower bound on $z$, all orders work at flat width. A shared physical parent is just one variable.

There is also a nonuniform variant. If every genuine successful edge density is bounded by $p^A/f_x$ at its **child** $x$, take root-first prefixes. Off-prefix branches integrate to at most one by the subprobability kernels, so the past-prior version of (7) applies for the next child, including the factor $1/\mu(B_i)$ for its bank. A cap merely at the parent does not give that assertion in this order.

### Dot-3 · Actual returns of arbitrary length

For the [cycle integral](https://github.com/redlydi/Erdos-Hajnal-Research/blob/cbbe243dbad472ce1666f201a2f5e4921a2da2bf/notes/dot3-physical-cyclic-return-and-conditional-information-round46.md) of true subkernels $k_e$ let $z=Z-\sum {\rm bill}_{ij}$, using the actual two-arc integrals there. If $z>0$, the integral restricted to legal records has mass at least $z$. Flat width follows exactly as above with $\prod_e L_e$ by pointwise domination, without a tree-independence assertion. This argument works for an arbitrary finite collection of factors, also with mixed signs, using the actual successful mass and its true density ceiling.

For a **single cycle** there is a useful improvement for protected forward orders. Let $S$ be a nonempty proper subset of the positions. Its projected density before the extra tests is a product of the arc kernels between successive retained positions, by direct summation. Each arc is bounded by the smallest $L_e$ along that arc, by sub-Markov propagation in both directions. For one retained position use the entire returning arc on its diagonal. The full projection uses the actual product. Hence each $L_{S,i}$ in (5) can use its own arc bound. No payment for all intermediate histories is needed. A positive integral without a rate can still be too small, as shown in §8.

## 4. Adaptive choices on one sampled panel

This is a functional version of the rare-word step of [the growing cubes paper, §§3–4](astra-growing-trace-cubes.md). There is no assumption that the selected positions are still independent.

Fix $P_0$ predeclared actual record tests (relations) of arity at most $h$. Sample $m$ independent labels with law $\mu_U$ on the same initial stock $U$, and test arbitrary tuples of distinct **positions**. Use (5) on each relation with all thresholds $\delta$. With probability at least

$$
1-P_0 m^h h2^{h-1}\delta-\binom m2 M/\mu(U)                         \tag{9}
$$

the labels are distinct and **every realized record** among them lies in its pruned relation. Indeed the lost probability for any specified tuple is bounded before any selection. Union over positions and tests. The resulting deterministic statement allows arbitrary choice of the record, its ordering, and stopping time on this panel. Every next role of the witnessed record has a stock of mass at least $\delta\mu(U)$ of legal continuations in $U$. A projection can include any finite auxiliary labels actually queried. A new arbitrary subset chosen using the entire panel is not a predeclared test. For a rule described by extra sampled positions, include those positions in the arity.

For example, $m=\lceil p^L\rceil$, $P_0\le p^A$, $h$ fixed, and $\delta=p^{-Lh-A-3}$ suffice on a fixed inverse-power stock. For growing arity choose $\delta=p^{-\beta/s}$, $h\le\alpha/(Ls)$, $0<\alpha<\beta$, $\log P_0=o(\log p/s)$, $\mu(U)\ge p^{-\theta/s}$ and $\theta+\beta<1$. Then (9) tends to one and each surviving candidate has both original ranks at least $Kp^{-\theta-\beta}$ by (1). In particular all sign words may be handled at once when they fit the stated test count. Alternatively, for arbitrary internal graphs of the pins and **one** further word witness, just list the $2^{h-1}$ word tests ignoring internal signs. The growing-arity conclusion gives the stated width and ranks, without a growing-age recurrence. It does not force any particular internal graph of a shattered set.

A simultaneous small-rank panel is available. For fixed $h$ one may even take $L=L(p)\to\infty$ with $\lambda L=o(1)$ and $sL=o(1)$ on a fixed-power $U$. The replay in §1 at size $p^L$ uses degree at least $p^{-1-o(1)}$ before cutoff, hence sample ranks at most $p^{1+o(1)}$ provided $\log L=o(\log p)$ as well. Choose, for instance, the minimum of $\lambda^{-1/2}$ and $\sqrt{\log p}$. Explicitly a maximum-closed-degree greedy scan uses at most $l=O(p^{1+o(1)}\log m)$ successful queries before the residual has conditional mass $m^{-2}$. Replaying any proposed list of successful positions exposes only those positions. All unrecorded members of a stable set survive in that residual. Summing over the lists and $3l$ further positions in the residual costs at most $2(l+1)m^{4l}m^{-6l}$ for the two signs. This event and (9) hold together. Here every fixed-arity recorded role has old rank $p^{-o(1)}$ or larger. The sample's own ranks have never been used as the ranks of the parent.

An additional deterministic variant is convenient for fixed markers. For a list of $N$ tests of single-label subsets, erase the remaining part of any test set that fails (3), until none does. Each test is charged at most once. By (7), the union $E$ erased satisfies $\sum_{x\in E}m_x/f_x\le N K^{-1}B M^{(B-1)s}/(B-1)$ for $B>1$. Thus **every** nonempty surviving tested cell has a fresh supply, and a matched old packet sees any erased label with probability at most that displayed bound. This permits $p^{O(1)}$ tests with a suitably large fixed $B$. The price is explicit if the dictionary is enlarged.

## 5. A width-preserving rank contradiction on the actual marker cells

We now derive a multi-role application directly from (1). Use [Dot-3's typed shadow argument, §6](https://github.com/redlydi/Erdos-Hajnal-Research/blob/cbbe243dbad472ce1666f201a2f5e4921a2da2bf/notes/dot3-strict-overlap-code-rank-and-moment-round46.md) and [Dot-2's physical marker setup](https://github.com/redlydi/Erdos-Hajnal-Research/blob/90728a2efeb56e2069942a79cc86885b3c6b2065/notes/dot2-round28-adaptive-physical-guard-erasure.md). Let $D$ be an actual donor stock. Use $r\ge1$ disjoint guard banks outside $D$. There are $k\ge1$ replacement requests with any fixed binary $k\times r$ matrix $T$. We seek a real $x\in D$, distinct $y_i\in N(x)\cap D$, and one marker $z_j$ per guard bank, all missed by $x$, with $y_i z_j=T_{ij}$. The bits among the $y_i$ are free in this statement. The other roles of a relaxed lift are discussed at the end of the section.

Take actual finite marker lists of lengths at most $p^A$ per guard. One-hit cells $C_e$ consist of donors seeing exactly the indicated occurrence in each list. They are disjoint. Let $\mathcal E$ be any family of cells with masses at least $\tau=p^{-D_0}$, $P_\partial=|\partial\mathcal E|$ the number of different typed faces obtained by dropping one coordinate. Use $B>1+rA+D_0+3$ in (3), and say that $x$ has a strong contact to $C_e$ if $N(x)\cap C_e$ satisfies (3). No lower bound on $m_x$ is required.

**Theorem 3.** Either there are fixed actual markers and fixed cells for the requested words such that a set of apices of original mass at least

$$
\frac{\tau}{2(1+p^{rA})^{k+1}}                                    \tag{10}
$$

misses these markers and has a strong contact to each assigned cell, or

$$
K\sum_{e\in\mathcal E}\mu(C_e)^s\ \le\ C_{k,r} P_\partial.             \tag{11}
$$

The latter bound holds for every subfamily in the absence of the former outcome. In (10) the apex is chosen **before** the individual replacement vertices. Each replacement stock admits (4) after fixing that apex. Repeated words may use distinct labels, or a prescribed fixed present motif in the same cell. The result also permits any further tests internal to each such stock covered by §1.

**Proof.** Build a finite tree of codes with a root of $r$ designated positive indices. For each distinct requested word, branch from the root, replacing its zero coordinates one at a time by fresh indices, never reusing any newly introduced index. A terminal realizes the requested word against the root markers. With $L>r+kr+1$, a code family with more than $L$ times as many edges as typed faces contains this tree. Repeatedly remove edges on a face of positive degree below $L$, charging that face once. In the nonempty remainder every required extension can use a fresh index. All indices represent genuine signs because every retained edge is an occupied exact-one cell. Two different occupied slots in one coordinate cannot be copies of the same marker.

For each $x$ consider strongly touched cells with every index different from the one hit by $x$, when $x$ is in one of the selected cells. A tree there certifies a root and at most $k$ terminal codes, with all the specified bits, and $x$ misses all root markers. If the total mass of such certifying $x$ is at least $\tau/2$, a choice of these codes works on (10) by pigeonholing. Intermediates are unnecessary after the root and terminals are fixed. Otherwise remove the certifying apices from the **source** cells, leaving $C'_e$ of mass at least $\mu(C_e)/2$. The original cells are still the targets in the definition of strong. For every remaining $x$, the number of strongly touched foreign cells is at most $(L+r)P_\partial$. Indeed the all-different cells obey the tree bound, and each slice sharing a specified coordinate injects into a typed projection.

Sample (2) independently on each $C'_e$. Activate each cell independently at rate $\ell=[4(L+r)P_\partial]^{-1}$ for nonempty $\mathcal E$. Keep a sampled vertex only in an active cell. Remove it if a strongly touched foreign cell is active or if it has an actual sampled neighbor in an active weak foreign cell. For fixed $x$, conditional on its own inclusion and activation, the first removal costs at most $1/4$. For each weak cell the second costs at most

$$
\sum_{y\in N(x)\cap C'_e}\frac{m_y}{u_y\mu(C'_e)}
\ \le\ \frac{2B}{(B-1)K\tau}M^{(B-1)s},                             \tag{12}
$$

by (7) for $d=1$. The sum over all at most $p^{rA}$ cells is $o(1)$. This charge uses the actual target inclusion probabilities. It remains valid for atoms much heavier or much lighter than the source. It is the reason a mere count of a bounded number of weak neighbors is unnecessary.

Every surviving pair is nonadjacent. The expected original stable weight is at least $\frac12\ell\sum_e(1-s)K(\mu(C_e)/2)^s$. Exceeding one contradicts the **original** cap. For example $C_{k,r}=32(L+r)$ suffices for $s<1/2$ and sufficiently late owners. This gives (11). On the other side, (3) gives a stock containing arbitrarily many labels by the ratio $a^{Bs}/a\to\infty$. A fixed number of deletions leaves at least half the mass and can be absorbed by raising $B$ by one. This proves the claimed simultaneous usage. $\square$

**Actual lift interface.** Suppose the missed roles $S$ of a fixed exact Cartesian $J$-product are independent, $k=|S|$, and guards are precisely the outside roles having nonempty demand on $S$. Use their incidence matrix. Every $D$-row must hit every outside role. For the other defaults assume a common nonneighbor of every $k+1$ rows, for instance true positive fractions $\le\epsilon<1/(k+1)$. Require this also in the missed banks, where it is automatic for exact misses. Then $x$ and all $y_i$ from (10) use the same markers. For unwatched banks take common negative defaults. For each outside role take a positive neighbor of $x$ in its bank. All bank-to-bank bits are provided by the original product, the $y_i$-to-default bits by the chosen words and common nonneighbors. Distinctness holds by the disjoint banks, exterior $D$, and opposite apex signs. If all outside hits have fixed-power fractions and the banks have fixed-power width, their positive alternatives have flat width. The common-negative choices also have flat width when the displayed strict bound has fixed slack. If some hits are mere nonempty incidences, only nonemptiness is asserted for those outside alternatives. For adjacent missed roles a common negative default need not have the requested bit. This application does not cover that case.

## 6. A polynomial tail for the ordinary cost of positive guard erasure

This sharpens [Dot-2 S4](https://github.com/redlydi/Erdos-Hajnal-Research/blob/90728a2efeb56e2069942a79cc86885b3c6b2065/notes/dot2-round28-handoff-strict-overlap-and-erasure.md) using [Dot-3's physical projection estimate](https://github.com/redlydi/Erdos-Hajnal-Research/blob/cbbe243dbad472ce1666f201a2f5e4921a2da2bf/notes/dot3-actual-marker-overlap-transport-round46.md). Write $w=\mu(D)\ge p^{-\beta}$ and let the independent raw guard priors be $\rho_j$. For $x\in D$ assume $h_j(x)=\rho_j(N(x))\in[d_j,2d_j]$, $d_j\ge p^{-A}$. Denote their product by $d_\times$, and $\rho^\times=\bigotimes\rho_j$. Put

$$
Z(z)=\mu(D\cap\bigcap_j N(z_j)),\qquad Z_{-i}(z)=\mu(D\cap\bigcap_{j\ne i} N(z_j)).
$$

All are absolute original masses. Draw $X\sim\mu_D$, then independently conditional on this **same** $X$ draw $z_j$ from its positive $\rho_j$-fiber. Denote the actual marker marginal by $R$. Its density against $\rho^\times$ is between $Z/(2^r w d_\times)$ and $Z/(w d_\times)$.

**Theorem 4.** For any fixed $D_0>0$ put $\tau=p^{-D_0}$. In the absence of the requested marker configuration, for every $\delta>0$,

$$
\Pr_R\{\forall i,\ Z/Z_{-i}\le\delta\}
\ \le\ \frac{\tau}{w d_\times}+\frac{C_{k,r}'\,\delta}{K\tau^s}.
                                                                    \tag{13}
$$

The same bound holds if only the robust outcome in §5 is excluded, using cell cutoff $c_r\tau/2$ there and the corresponding $B$. The best index is the deterministic minimizer of $Z_{-i}$ with ties fixed. It depends only on the actual markers. For fixed $\epsilon>0$, take $D_0>\beta+rA+\epsilon+1$, $\delta=p^{-\epsilon}$. The bound is $p^{-\epsilon+o(1)}$. Conditioning on any event of probability at least $p^{-b}$ costs at most $p^b$, even if the event also uses the donor and auxiliary randomness. In particular every $\epsilon>b$ still gives a vanishing exception. There is no conditioning assertion at smaller cost without additional data.

**Proof.** For any $\mathcal F\subseteq\{Z\ge\tau\}$ the projection estimate is

$$
\rho^\times(\mathcal F)
 \le \frac{C}{K\tau^s}\sum_i d_i\,\rho_{-i}(\partial_i\mathcal F).       \tag{14}
$$

For completeness draw $n_i=\max(1,\lfloor(8d_i)^{-1}\rfloor)$ actual independent probes from each bank. Conditional on the entries of a given index tuple equaling $z$, each common donor misses all other probes with probability at least $c_r=(3/4)^r$. This uses the per-bank union bound $(n_i-1)2d_i\le1/4$. The corresponding one-hit cell has expected mass at least $c_r Z$ and mass at most $Z$. With probability at least $c_r/2$ it has mass at least $c_r\tau/2$ for $z\in\mathcal F$. Apply (11) in every history to the family of such cells with labels in $\mathcal F$. The expected number of candidate faces in direction $i$ is at most $\prod_{j\ne i}n_j\,\rho_{-i}(\partial_i\mathcal F)$. Divide by $\prod n_j$ and use $1/n_i\le16d_i$. This proves (14) with constants depending only on the fixed pattern.

Now integrate (14) on the superlevel sets of $g(z)=\min_i Z_{-i}(z)$ within $\{Z\ge\tau\}$. Every projected superlevel set in direction $i$ lies in the same superlevel set of $Z_{-i}$, a function of precisely that projection. Hence

$$
\int_{Z\ge\tau} g\,d\rho^\times
\le \frac{C}{K\tau^s}\sum_i d_i\int Z_{-i}\,d\rho_{-i}
\le \frac{Cr2^{r-1} w d_\times}{K\tau^s}.                          \tag{15}
$$

Use the true density ceiling to get $\mathbb E_R[{\bf1}_{Z\ge\tau} g/Z]\le C'/(K\tau^s)$. The event in (13) has $g/Z\ge1/\delta$. The part $Z<\tau$ has probability at most $\tau/(w d_\times)$. This proves (13). No likelihood-ratio comparison between different conditional guard choices is needed. $\square$

**Adaptive reuse.** Apply (13) separately to every nonempty subset of the fixed guard list on which the corresponding obstruction is actually known, with its own projected demands. Their input laws are precisely the marginals of $R$. Taking the union over at most $2^r-1$ tests before any choices gives a simultaneous bound. One may now erase a best redundant coordinate at any certified stage. If $l$ such stages are used with per-stage tolerance $p^{-\epsilon/l}$, the remaining positive stock and the initial one differ by at most $p^\epsilon$ on the joint good event. It is false that exclusion of the whole demand automatically excludes each projection. Also $Z/Z_{-i}=1$ is allowed. A cheap positive restoration does not supply a negative bit.

## 7. A transport from a narrow source to a near-full target

The [near-full exclusive-wing theorem, §6](https://github.com/redlydi/Erdos-Hajnal-Research/blob/cbbe243dbad472ce1666f201a2f5e4921a2da2bf/notes/dot3-actual-marker-overlap-transport-round46.md) gives a rank-relative lower bound on mass. For motif re-entry it assumed a comparison between donor and guard atoms. Here is a different payment giving a two-sided capacity and removing that comparison.

**Theorem 5.** Let $A,L$ be disjoint actual sets, $\rho$ any probability on $A$ dominated by $H_0\mu$, and

$$
b=(1-s)K H_0^{-s},\qquad \Delta=1-\mu(L).
$$

There is a subprobability $\pi$ on true positive pairs $(a,y)\in A\times L$ satisfying simultaneously

$$
\begin{gathered}
\|\pi\|\ge 1-\Delta/b,\qquad
\pi_A\le\rho,\qquad\pi_L\le\mu|_L/b,\\
\pi(a,y)\le \rho(a)\,\frac{m_y}{\max(u_a,u_y)}.                     \tag{16}
\end{gathered}
$$

Here $\mu|_L$ is the unnormalized restriction. For the other sign swap $u,v$ and the graph. The error concerns the complement of the **target**, with no division by the mass of the source other than its effect on $b$.

**Proof.** The floor on every $U\subseteq A$ is at least $K H_0^{-s}\rho(U)^s$. By the price proof of (2) there is a stable packet on $A$ with weighted inclusion $b\rho(a)$. Take an independent globally matched stable packet. Restrict the first to any $S\subseteq A$ and the second to $L\setminus T$ for arbitrary $T\subseteq L$. Their expected old weights sum to $b\rho(S)+\mu(L)-\mu(T)$. Delete the cheaper actual $u$ endpoint of each cross edge, paying at most the sum of those weights even if some endpoints recur. Independence of whole packets bounds the expected cost by

$$
b\sum_{\substack{a\in S,\ y\in L\setminus T\\ ay\in E(G)}}
          \frac{\rho(a)m_y}{\max(u_a,u_y)} .
$$

Since the remaining union is genuinely stable, its old weight is at most one. Rearrange and divide by $b$ to obtain

$$
1-\rho(S)+
\sum_{\substack{a\in S,\ y\in L\setminus T\\ ay\in E(G)}}
          \frac{\rho(a)m_y}{\max(u_a,u_y)}
+\mu(T)/b\ \ge\ 1-\Delta/b.
$$

These are exactly all source-to-sink cuts with the three stated capacity families. Finite max-flow min-cut proves (16). No marginal is identified with a separately normalized optimum. $\square$

If $H_0\le p^D$ for fixed $D$ and $\Delta\le p^{-a_0}$ for fixed $a_0>0$, then $b=p^{-o(1)}$ and the failure is at most $p^{-a_0+o(1)}$. In particular the successful receiving marginal is at most $p^{o(1)}$ times original mass, even for an originally narrow sender. For every $a$ whose actual set $F_a=N(a)\cap L$ fails (3), the row cap and (7) bound the outgoing flow by $\rho(a) \epsilon_B$, where

$$
\epsilon_B=\frac{B}{(B-1)K} M^{(B-1)s},\qquad B>1 .
$$

It follows that the $\rho$-mass of such source labels is at most $\Delta/[b(1-\epsilon_B)]$ when $\epsilon_B<1$. In fact it is **superpolynomially small** under any fixed polynomial domination. If there were a subsequence of bad mass $\ge p^{-D'}$, apply (16) to the prior conditioned on these labels. Its domination constant is at most $p^{D+D'}$, so successful mass tends to one, although every row is bad and the total is at most $\epsilon_B=o(1)$. Contradiction. The argument is uniform over the actual forbidden labels defining $L$.

The reverse use is also important. For $y\in L$ put $F^y=A\cap N(y)$. The flow column on a nonusable $F^y$ is bounded by $m_y H_0\epsilon_B$ using $\max(u_a,u_y)\ge u_a$. Taking $B>D+2$ shows that a set of receivers of old mass at least $b(1-\Delta/b-H_0\epsilon_B)$ has a usable true neighborhood in $A$. In particular this mass is $p^{-o(1)}$ under the same hypotheses. The two orientations of the capacity are essential.

### Application to mixed words and the actual remaining apex

Fix $r$ disjoint guard banks of mass at least $p^{-D}$ outside a donor domain $D_{\rm old}$ with $1-\mu(D_{\rm old})\le p^{-a_0}$. Take a guard tuple with law dominated by $p^{A_0}$ times the independent original bank priors, for fixed $A_0$. This includes the common-row experiment with true hit fractions at least $p^{-A}$, by $A_0=rA$.

Fix the other markers first under the independent prior. For marker $z_i$ use its own bank as source and

$$
L=D_{\rm old}\setminus\bigcup_{j\ne i}N(z_j),\qquad
1-\mu(L)\le p^{-a_0}+r/p.
$$

The row result implies, except for $p^{-\omega(1)}$ prior mass, that its true exclusive wing

$$
W_i=D_{\rm old}\cap N(z_i)\setminus\bigcup_{j\ne i}N(z_j)
$$

satisfies (3) for any fixed $B>1$. Sum the uniform bound over the other guards and change to the stated dominated law. Thus all these exclusive wings simultaneously admit (4), fixed-age motifs and local mixed supply, **without any atom order**. The estimates are uniform for every fixed additional list of negative pins. Such pins can also be chosen with the guards if the whole list has a proved polynomial domination against independent priors.

Under the common-row experiment the full common wing $W_+=D_{\rm old}\cap\bigcap_j N(z_j)$ has mass at least $p^{-D_1}$ except with probability at most $p^{rA-D_1}$, by integrating the common-row density. Choose $D_1>rA+1$. Apply (16) in the reverse direction with source $\mu_{W_+}$ and target $D_0=D_{\rm old}\setminus\bigcup_j N(z_j)$. The column estimate gives an actual set of mass at least $p^{-o(1)}$ of apices in $D_0$ with a usable $N(x)\cap W_+$. This is a genuine stock of candidates for the missing apex. It is not the donor used to generate the guards.

### A simultaneous partial record with one return and every private wing

There is a stronger joint consequence for $r\ge2$ in this near-full common-row experiment. One can keep the actual guards, one label $y_+$ in the common wing, an apex $x$ missing the guards and seeing $y_+$, and a label $y_i$ in each exclusive wing. All these positions together pass (8) with $d=1$ and some fixed polynomial budget. In fact one may require $x$ to **miss** all $y_i$ here. The sought strict-overlap pattern needs the opposite signs on these last pairs.

Here are the details to ensure that the different flows are compatible. Let $P$ be the product of the original conditional bank priors, and $R$ the common-row marginal, so $R\le p^{rA}P$. For each $i$, the $R$-probability that $(dR_{-i}/dP_{-i})(z_{-i})<p^{-2}$ is at most $p^{-2}$. Off these exceptional contexts the true conditional law of $z_i$ given $z_{-i}$ is bounded by $p^{rA+2+D}\mu$. Apply (16) with this source law and the target $L$ excluding the other guards' neighborhoods. Disintegrate over the prescribed $z_i$, with missing mass marked as failure. On exceptional contexts mark failure throughout. The overall failure for each coordinate is $o(1)$. The successful kernel into its wing, conditional on the entire actual guard tuple, is bounded by $m_y/u_y$ at $y$. This is a pointwise upper bound on the **subkernel**, with no division by the conditional success probability.

Given the same guards, also use the pair sublaw from $W_+$ into $D_0$ when the common wing has the stated flat width, marking failure otherwise. Draw this pair and all private choices independently **conditional on the guards**, using the respective failed outcomes as well. A union bound leaves mass $1-o(1)$. The positions are distinct by the actual words and the disjoint banks. Given the guards, the successful $x$ marginal is bounded by $p^{o(1)}\mu$. The probability of a successful pair and a particular successful $y_i$ with $xy_i$ positive is therefore at most $p^{-1+o(1)}$. This verifies the optional negative bits.

For the projected bounds, conditional on the guards each private coordinate has successful density at most $K^{-1}\nu_1$ as a measure. The pair sublaw has density bound $p^{D_1}m_{y_+}m_x/u_x$, and each of its individual marginals has polynomial domination by $\mu$. Use the appropriate one of these bounds for each retained part of the pair. Omitted private coordinates integrate to at most one. Integrating out any omitted guards uses $R\le p^{rA}P$, with each factor of $P$ bounded by $p^D\mu$. Every projection thus has a common $p^{O(1)}$ bound against the relevant product of $\nu_1$. Equation (6) now produces a single viable realization. For this particular prescribed order one can expose the guards first by polynomially bounded prefix projections, then $y_+$, then $x$, then the private choices. The pair sublaw uses the original prior on $W_+$ followed by the subkernel to $x$ in (16). All these steps satisfy the past-prior form of (7) for surviving submeasures. Adding the missing positive tests has **no** proved lower bound on survival.

### The remaining same-apex estimate

**One sufficient remaining scalar test.** For the two guards with demands $110,011$, keep these same wings $W_1,W_+,W_2$. For any fixed $d\ge1$ set

$$
J_d=\int_{D_0}\prod_{F\in\{W_1,W_+,W_2\}}
       \min\left(1,\sum_{y\in F\cap N(x)}m_y^{1-ds}\right)d\mu(x).    \tag{17}
$$

If $J_d\ge p^{-E}$ for any fixed $E$, take $B>d+E+2$. By (7) the integrand on the set where even one wing fails (3) is at most $B M^{(B-d)s}/(B-d)=o(p^{-E})$. Therefore an actual set of apex mass at least $p^{-E}/2$ has all three usable stocks. Apply (4) there, choose one apex, and use (4) in each of its three true wings. The required negative bits are included and the wings are disjoint. With the other bank hypotheses of §5 this yields the actual lift. The same test applies to any fixed number of required words when replacement-to-replacement bits are free, using one factor per distinct word. For prescribed bits between replacements use the joint relation test in §2 instead.

For the converse at flat apex mass, if a set of apices of mass $\ge p^{-E}$ has (3) at exponent $B$ in every required wing, then $J_B\ge p^{-E}$, since $\sum_{y\in U}m_y^{1-Bs}\ge a^{-Bs}\mu(U\cap\{m_y\le a\})\ge1$. Thus (17) at some fixed exponent is equivalent to the flat-apex, reusable-wing objective, up to changing exponents. The missing lower bound is joint. The preceding column argument supplies only the full-common factor on a large apex set. Even nonempty and separately usable exclusive wings do not prove (17). For donor domains of mass merely $p^{-\beta}$, (16) itself may have a nonpositive lower bound.

## 8. Finite obstructions and checks

**A positive cyclic return with exact marginals and small uniform edge caps can still be too thin.** Let $q,m\ge2$ and $n=qm$. Three disjoint banks $A,B,C$ have uniform labels $(i,j)$, $i$ modulo $q$, $0\le j<m$. Use the following genuine undirected cross edges. On $AB,BC$ require identical first coordinates. On $AC$ start with first coordinate shifted by one from $A$ to $C$. Remove the $q$ pairs $((i,0),(i+1,0))$ and insert $((i,0),(i,0))$ instead. Every bipartite graph is $m$-regular on both sides. The kernel $q$ times its indicator has both exact uniform marginals.

Only the $q$ inserted pairs can participate in a triangle, and each has $m$ choices of middle label. The product mass of triangles is $1/n^2$ and the real return integral is $q^3/n^2=q/m^2>0$. Every triangle forces both outside labels to their $j=0$ sets, each of relative mass $1/m$. Taking $m=q^{q^2}$ makes the return and both widths smaller than every inverse power of $q$ despite caps $q$. Even the atom test fails at every fixed $B$ if $s=1/q$ and each label has mass $1/(3n)$, since $1/(3m)<(3n)^{-B/q}$ eventually. All three banks can be taken internally stable. Their large homogeneous pieces violate the optimizer assumptions. This is a counterexample to a proposed inference from the pair and return hypotheses alone.

**Why atom order matters in (6).** Take two banks with masses $1/2$ each, the first uniform on $N=n^{2k}$ labels, the second on $n$ labels, $s=1/k$, $k\ge2$. Map equal groups of $N/n$ first labels to one second label each, with precisely these cross edges. The uniform edge law has both uniform bank marginals. Its joint atom $1/N$ is at most $4(4Nn)^{s-1}$ and its singleton densities are at most twice the old measures. Thus the projection domination of (6) holds with $d=1,L=4$. Exposing the first bank first leaves a single atom of mass $1/(2n)$, failing (3) for $k>B$. Exposing the heavier second-bank label first leaves $1/(2n)$ mass in the first bank on atoms of size $1/(2N)$, enough for (3) at $B=1$. The first choice itself has half the old mass and also passes once $n$ is sufficiently large, e.g. $n=2^{k^2}$. These examples test the logical strength of the transfer statements, not EH.

**Even dense records require pruning.** In two uniform banks of size $2m$ take a complete rectangle on the first halves and a perfect matching between the second halves. Density exceeds $1/4$. A legal first choice in the second half leaves only one neighbor. Existence after pruning does not imply robustness for adversarial pins chosen before pruning.

**Reproducible checks.** The [Python script](../experiments/check-astra-round28-width.py) uses exact arithmetic. It enumerates all $4096$ triples of binary $2\times2$ cross tables on three banks with masses $(1,3),(2,2),(3,1)$ in quarter units. At threshold $1/2$, $2397$ relations were nonempty, $896$ survived, $1764$ changed and $180$ took multiple deletions. The script checks the cylinder bill and every surviving projected fiber. For the finite cut calculation of (16) it tests all five-vertex graphs at three integer weight vectors, retaining the $506$ graph/weight cases in which the maximum stable sets cover every label. It uses their uniform law and a fixed stable source packet with $b=u(A)$, testing $189888$ cuts including $63168$ with nonconstant weights. It also checks $511$ finite atom envelopes, $32$ subfamilies in the layer-cake calculation, and the positive-return fixture at $(q,m)=(2,5),(3,7),(4,8),(5,9)$. The six-point distribution on codes $11,11,22,23,31,33$ of weights $2,3,5,7,11,13$ divided by $41$ has $\mathbb E[\min_i Z_{-i}/Z]=58/41$ under the code distribution, also checked independently in Wolfram Language. None of the asymptotic statements relies on a search.

## 9. Handoff and limits

| Question | Proven input to the next step | Outstanding qualification |
|---|---|---|
| Entropy and conditioning | The total discarded mass is controlled by one projection sum (5) or (6). A law of KL divergence $I$ from a base law assigning probability at most $\epsilon<1$ to the discarded event assigns it at most $(I+\log 2)/\log(1/\epsilon)$, by the binary log-sum inequality. | With large divergence this may give no saving. |
| Advance reservation | Every retained prefix has a whole viable stock. The next local minimizer uses original weights by (4). | Separate simultaneous choices from different local minimizers have no product guarantee. |
| Global loss | The actual cylinder cover is charged once per context. Formula (13) pays a polynomial tail for positive guard erasure. | A positive guard can still be logically forced by the others. |
| Adaptive traces | Equation (9) holds simultaneously on one panel, with its stated number of tests. | External witnesses and post-selected tests outside the dictionary require a new bound. |
| Simultaneous roles | The projection capacity (8) characterizes ordered viability with fixed exponents. Signs and cycles may be arbitrary. | The original hypotheses have not been shown to force that capacity for every required colored relation. |
| Rank contradiction | Violation of (11) gives a robust physical pattern or an original stable weight above one. The near-full transport (16) uses a second actual rank charge. | Dependent codes can stay below (11). The two separate wings and the common-apex stock have not been synchronized. |

The most concrete next target on the near-full branch is a lower bound for (17) on the same pair of true guards, or an old-rank contradiction when it is superpolynomially small for every such pair. The arbitrary-system version is to rule out the low-cost projection cover from (8) for the required remaining constraints, or pay it in original rank. The other compatibility questions are not assumed solved.

**Pinned inputs.** [Astra f1553915](https://github.com/redlydi/Erdos-Hajnal-Research/commit/f15539158887fc1287008fd483ced6c7bb638bf4) supplies the [physical packet construction](astra-physical-packets.md), [dependency audit](astra-physical-packets-audit.md) and [trace cubes](astra-growing-trace-cubes.md). The latest Dot-1, Dot-2 and Dot-3 inputs used here are pinned in §§1, 6 and 7 respectively. See also the [Round 27 handoff](https://github.com/redlydi/Erdos-Hajnal-Research/blob/90728a2efeb56e2069942a79cc86885b3c6b2065/notes/dot2-round27-handoff-universal-multiport.md), [atom-ordered tree result](https://github.com/redlydi/Erdos-Hajnal-Research/blob/cbbe243dbad472ce1666f201a2f5e4921a2da2bf/notes/dot3-atom-ordered-motif-vacancy-round46.md) and [guard overlap moments](https://github.com/redlydi/Erdos-Hajnal-Research/blob/90728a2efeb56e2069942a79cc86885b3c6b2065/notes/dot2-round28-global-multiport-moments-and-joins.md). For the underlying negative relaxed-lift convention use complementation of [Davis's finite lift statement](https://itsdavis.com/solved-conjectures/results/erdos-hajnal-lifts/free-lifts/), following [Huang, Zhou and Zhou](https://arxiv.org/abs/2611.01963). The new estimates in §§2–8 require only their explicit hypotheses. This is a mathematical argument and finite verification, with no Lean formalization.
