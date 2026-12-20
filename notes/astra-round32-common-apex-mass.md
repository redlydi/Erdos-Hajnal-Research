# Round 32 · A joint return forced by internal edges of transported donors

Use [the fixed input (1) and the planted histories](../proofs/astra-round32-strict-overlap-final.md). This proof takes place on the original labels and the original $u,v$. A positive joint measure is constructed directly. The resulting kernels can depend on both markers. No assertion about a preselected triple of Round 31 kernels is needed.

## 1. Quantifiers and constants

Set
$$
q_0=\beta+2h+6,\quad d=q_0+6,\quad C=D_*+\beta+2h+12,\quad
H=\max(20,d,C)+10,\quad \eta=p^{-H}.
$$
Write $R$ for the planted marker-pair probability. Use the actual integral
$$
n(x,F)=\sum_{y\in N(x)\cap F}m_y/u_y,\qquad
J(a,b)=\int_{X_{ab}}\prod_{F=Q_{ab},P_{ab},R_{ab}}\min(1,n(x,F))\,d\mu(x).
$$
In this note $R_{ab}$ always denotes a cell. In particular it is different from the probability $R$.

**Theorem 2.** On every sufficiently late member satisfying
$$
g(p^{-H})\ge0.99,\qquad
R\{\max(\mu(P_{ab}),\mu(R_{ab}))\ge p^{-d}\}\ge1/8,             \tag{7}
$$
one has $\mathbb E_R J(a,b)\ge p^{-(3H+3)}$. There is one signed six-label sublaw on the original planting with at least this mass, with every nonempty projection at most
$$
p^{A_0}\nu_1^{\otimes S},\qquad A_0=\beta+2h+2D_*+3,\qquad
\nu_1(z)=m_z^{1-s}.                                             \tag{8}
$$
The apex and marker projection is flat, with bound $p^{\beta+2h+2D_*}\mu^{\otimes 3}$. For a set of pairs of $R$-mass at least $p^{-(3H+3)}/2$ there is an apex set of old mass at least $p^{-(3H+3)}/4$ on which **all three** true neighbor stocks are usable at exponent $3H+8$. Here usable at exponent $B$ means some $a_0\le M$ captures old mass at least $a_0^{Bs}$ on atoms at most $a_0$.

The proof also gives a quantitative alternative without the rank condition in (7), in §4. In particular the need for that condition in a step of the proof can be located at an actual pair of incompatible rank bounds.

## 2. Three elementary payments

The planted density satisfies
$$
R(a,b)\le p^{\beta+2h}\rho_A(a)\rho_B(b)\mu(Q_{ab}),             \tag{9}
$$
where $\rho_A,\rho_B$ are the original conditional bank probabilities. Sum the conditional planting formula over $Y_0$ to see this. The event $\mu(Q_{ab})<p^{-q_0}$ costs at most $p^{-6}$.

For any probability $\tau\le p^C\mu$ the original rank floor gives a random stable set with weighted inclusion $b_1\tau_z$, where $b_1=(1-s)K p^{-Cs}$. Indeed $\alpha(T)\ge Kp^{-Cs}\tau(T)^s$. For any nonnegative price, the support function on actual stable sets is at least $Kp^{-Cs}$ times the supremum of $q^s$ times the decreasing price quantile at $q\in(0,1]$. Integrating $q^{-s}$ proves domination of the claimed vector. The convex hull of weighted stable incidences is downward closed in the positive orthant by independent thinning. Nonnegative separating prices therefore suffice. The same proof gives packets on any stock $F$ of mass $w$ with coefficient $b_F=(1-s)K w^s$ under $\mu_F$, and clique packets by exchanging the two budgets.

For a fixed $b$ and such a prior $\tau$ on $A$, put $L_b=D\setminus N(b)$, $\Delta_b=1-\mu(L_b)\le p^{-c}+1/p$. There is a positive-edge measure $\gamma$ from the markers to $L_b$ with
$$
\|\gamma\|\ge1-\Delta_b/b_1,\quad
\gamma_1\le\tau,\quad \sigma=\gamma_2\le\mu/b_1,\quad
\gamma(a,z)\le\tau_a m_z/\max(u_a,u_z).                          \tag{10}
$$
Use these three upper bounds as source, destination and edge capacities. For a cut with left side $S$ and right side $T$, restrict the packet of income $b_1$ to $S$ and independently a global matched stable set to $L_b\setminus T$. Delete the cheaper endpoint on every conflict. The expected cost is at most $b_1$ times the sum of crossing edge capacities, by $\min(u_a,u_z)/(u_a u_z)=1/\max(u_a,u_z)$. The remaining rank is at most one. Rearrangement gives cut capacity at least $1-\Delta_b/b_1$. Maximum flow gives (10), or one can approximate each of the finitely many capacities from below by rationals and pass to a convergent subsequence. There is no diagonal because the two vertex stocks are disjoint.

Finally let $F$ be any actual wing of mass $w\ge p^{-d}$ and let $E\subset X_{ab}$ satisfy $n(x,F)<\eta$ for each $x\in E$. Keep a maximum stable set in $E$. Draw a stable packet on $F$ and discard each conflicting vertex in the maximum once. Its removal probability is at most $b_F\eta/w$. Hence
$$
1\ge \alpha(E)(1-b_F\eta/w)+b_F.                                \tag{11}
$$
Under (7), $b_F\ge(1-s)g(p^{-H})>0.98$, since $H>d$ and $H>1$. If $\mu(E)\ge p^{-H}$, the right side exceeds $1.9$ for large $p$. Consequently every such broad wing has $n(x,F)\ge\eta$ except on less than $p^{-H}$ old mass of eligible apices.

## 3. Converting a private edge into the common return

If all three widths are at least $p^{-d}$ on $R$-mass at least $1/32$, (11) gives $J\ge\eta^3/2$ there by the near-full apex domain. Otherwise, by (7), (9) and exchanging the bank names if needed, a set of pairs of mass at least $1/32$ has
$$
\mu(Q_{ab})\ge p^{-q_0},\quad \mu(R_{ab})\ge p^{-d},
\quad \mu(P_{ab})<p^{-d}.                                       \tag{12}
$$
Fix exactly this event. Discard values of $b$ where the mass of its selected slice is below $p^{-4}\rho_B(b)$, at cost at most $p^{-4}$. On every remaining nonempty slice the conditional probability $\tau$ of $a$ satisfies $\tau\le p^C\mu$ by (9). Use (10) once for this slice. Its edges satisfy $z\in P_{ab}$.

The key extra test uses the **same labels as both transported donors and potential apices**. Set
$$
W=\{z\in L_b:\sigma_z\ge m_z/2\},\qquad w=\mu(W).
$$
Then $w\ge b_1/2-\Delta_b\ge0.4$ under (7), because the mass supplied outside $W$ is at most $1/2$. More generally $w\ge b_1/3=p^{-o(1)}$ for large $p$. For every actual remaining part of $W$ of mass at least $w/2$, the maximum atom is too small to account for the degree floor (1). Thus some vertex has **open** neighbor mass there at least $e^{-1}p^{-1}(w/2)^{1+\lambda}$. Delete such vertices until at least $w/2$ has been removed. Each positive edge charged during this scan is charged once. It follows that
$$
\begin{aligned}
T&=\sum_{a,z}\gamma(a,z)\sum_{x\in W\cap N(z)}m_x\\
 &\ge\frac12\sum_{z\in W}m_z\mu(N(z)\cap W)
 \ \ge\ \frac{(w/2)^{2+\lambda}}{2ep}=:D_w .
\end{aligned}                                                    \tag{13}
$$
There is no matching of independent return experiments here. A single term of $T$ already has $az=zx=1$, $bz=bx=0$.

Discard $x$ seeing $a$. Since $x\in L_b$, these losses are at most $p^{-d}$ by (12) and the source marginal in (10). For each $a$, (11) for $Q_{ab}$ and $R_{ab}$ discards at most $2p^{-H}$ in the same measure. Finally if $n(x,P_{ab})<\eta$, the total contributing row at that $a,x$ before its $m_x$ factor is at most
$$
\sum_{z\in P_{ab}\cap N(x)}\gamma(a,z)\le \tau_a n(x,P_{ab})<\tau_a\eta .
$$
Thus the three strong contacts and the two negative marker bits hold **together** on remaining mass at least $D_w-p^{-d}-2p^{-H}-\eta$. The projection onto $a,x$ is at most $\tau_a m_x$. This lower bound is at least $p^{-3/2}$ eventually, since $D_w=p^{-1-o(1)}$. Integrating $\eta^3$ over those same rows and then the successful slices proves Theorem 2.

### Physical law and width

At each actual history and $x\in X_{ab}$ use for wing $F$ the submeasure
$$
m_x\frac{\mathbf 1_{y\in N(x)\cap F}\,m_y/u_y}{\max(1,n(x,F))}
$$
on the pair $x,y$. The apex submarginal is $m_x\min(1,n(x,F))$. Its three-way minimum dominates the product integrand times $m_x$. Equivalently, take the three donor factors without $m_x$ independently at the fixed history and $x$, multiplying by $m_x$ just once. All omitted donor factors integrate to at most one. Each retained donor costs at most $K^{-1}\nu_1$ by (1). Thus (9) yields (8), using $K^{-3}\le p^3$ eventually. The markers are actual planted labels and the apex is in $D$ outside both neighborhoods. The three neighbors are distinct by their three words and differ from $x$ by simplicity. This gives a joint law even though the displayed arm submeasures need not themselves obey the tighter caps (3), (10)–(11) of Round 31.

Put $J_0=3H+3$. By $0\le J\le1$, at least $p^{-J_0}/2$ of the pairs have $J\ge p^{-J_0}/2$. On any stock failing usability at $B>1$, integration of the atom distribution function gives
$$
\sum_{y\in F}m_y/u_y\le K^{-1}\frac{B}{B-1}M^{(B-1)s}.
$$
Indeed expand $m_y^{-s}=M^{-s}+s\int_{m_y}^M t^{-s-1}dt$ and use the failing cutoff bound at every $t$. Taking $B=J_0+5$ gives $o(p^{-J_0})$, so the claimed apex mass remains. For ordered exposure of all six roles, [Round 28 (6)](../proofs/astra-round28-narrow-role-width.md) applies with $B'>6+A_0+J_0+2$. Sort by decreasing atom size. For an unusable next fiber charge its $\nu_1$ bound at the smallest earlier atom $a$, using $M$ for the empty prefix. With $j$ earlier labels their density costs at most $a^{-js}$ against their original product law. Summing the distinct deleted contexts costs at most $6!\,6\,2^5p^{A_0}B'M^{(B'-6)s}/(B'-1)$, negligible against the successful mass. This is viability in the resulting order. Ordinary polynomial width after every possible pin is stronger.

## 4. A necessary highly populated failure class at unrestricted scales

Keep (12), (10) and (13) on one selected slice, with no numerical assumption on $g(p^{-H})$. If $\mathbb E_\tau J<\eta^3 D_w/4$, repeat the accounting without discarding the two exceptional classes by (11). The union of the two cold classes has $\tau\otimes\mu$-mass at least $D_w/2$ for large $p$. Thus one actual pair has a set $E\subseteq W\cap X_{ab}$ of mass at least $D_w/4$ on which one of the **ordinary wide** wings $F\in\{Q_{ab},R_{ab}\}$ fails. We can retain the private contact at threshold $\eta$. In particular
$$
1\ge g(D_w/4)(1-b_F\eta/\mu(F))+b_F.                            \tag{14}
$$
The witness comes from edges inside the union of genuinely assigned private returns. It is not a family of unrelated marginal lower estimates. If instead both private wings have tiny ordinary width, the same computation still forces simultaneous private and common contacts when the common exception alone is small. The other private norm then has no supplied broad-wing estimate. The [clique argument](astra-round32-rank-contradiction.md) treats literal absence in this case under the numerical rank assumption.

## 5. Why even the actual optimizer cannot make every choice of kernels a good one

The following statement concerns the choice of kernels on the given graph. We record it separately from Theorem 2.

**Proposition 4 (sparse supports for a choice of admissible arms).** Suppose $s\log p\ge p^{-1/4}$. Fix Round 31 constants $q>\beta+2h+3$, $C_1=D_*+h$ and $j>0$. Use the following bounds of [Round 31 §§2,5](../proofs/astra-round31-strict-overlap-closure.md).

* The common arm uses the pair only and satisfies the two ceilings in its (3) with exponent $q$, source cap $\mu_{Q_{ab}}$, and total planted success at least $1-p^{-3}-\Delta_0/B(p^{-q})$, $\Delta_0=p^{-c}+2/p$. Rejected pairs may use a stricter width threshold $p^{-q'}$ with $\beta+2h+3<q'<q$.
* Before the opposite filters the private arms are independent conditional on $Y_0$ and use their own marker priors. For **each** $Y_0$ they have the mass and all the ceilings of its (10)–(11) with $p^{-j}$ deficit, exponent $C_1$ and no opposite exclusion. They are subsequently filtered by their actual opposite sign tests.

There are choices meeting these bounds with $\mathcal M=p^{-\omega(1)}$ in the upper-bound sense (zero is allowed). Here $B(w)=\max((1-s)K w^s,(1-t)e^{-\xi}w^t)$. This assertion concerns the aggregate common success bound and the stated caps. In particular it says nothing adverse about $\mathcal M^*$ or about a particular canonical procedure with additional constraints.

**Proof.** Write $\varepsilon=p^{-j}$, $d_1=B(\varepsilon p^{-C_1})$, $h_0=\min(d_1,1/\log p)/32$, $f=B(h_0)$ and $f_0=f(1-4/p)-\mu(D^c)-3h_0-2/p$. These are the constants of Round 31 (10) before the opposite filter. We first obtain the private packing with mass at least $1-\varepsilon/2$, the **same** unary caps and with $L_1=p^{1/10}$ in place of each multiplier $p$ in (11), including $L_1^2$ in place of $p^2$.

Here are the slack checks for that strengthening. Greedily add signed triples until none has every projected cap slack. If unsaturated markers have prior mass at least $\varepsilon/2$, their stable maximum has weight at least $B(\varepsilon p^{-C_1}/2)\ge d_1/2$. Exchange with a matched stable set gives neighbor mass in $D$ at least $d_1/2-\mu(D^c)$. The saturated donor and apex stocks have masses at most $h_0,f_0$. The $(a,z)$ saturated lists and the $(a,x)$ saturated lists with $u_a\ge u_x$ cost in union at most $2/L_1$ over this one stable set, by summing $u_a/L_1$ per list. In the prefix construction stop when the donor union outside the saturated donor stock and the first lists reaches $h_0$. Its mass is at most $h_0+1/p$ by the actual degree cap. Assign each of these donors $z$ one of its prefix markers $a$. The complement of the allowed target after excluding all these lists, both saturated stocks and the prefix union in $D$ costs at most
$$
\mu(D^c)+f_0+2h_0+1/p+2/L_1\le f(1-4/L_1).
$$
This uses $h_0=p^{-o(1)}$. Every allowed target misses the assigned marker. Apply the cut proof of (10) of this note with income $f$ on the prefix union, using the better of the two inherited powers as in Round 31. The remaining three saturated projections cost at most $1/L_1$ each in the row kernel. For $(a,x)$ with $u_x>u_a$ sum $m_x/u_x$ using the marker cap. For $(z,x)$ and $(a,z,x)$ sum $m_x/\max(u_z,u_x)$ using respectively the donor and $(a,z)$ caps. A positive remainder contradicts maximality. This proves the strengthening.

Independently mark each ordered $(a,x)$ with probability $\rho=p^{-3/4}$, and separately each $(b,x)$ with the same probability. These masks are chosen once for the graph, independently of the subsequent planting. In each private packing retain only marked pairs and multiply their triple weights by $\rho^{-1}$. All two- and three-coordinate caps of Round 31 (11) hold deterministically since $L_1/\rho\le p$ and $L_1^2/\rho\le p^2$.

Check the unary caps by trimming. For each fixed planting label, each unary load before marking is a sum of contributions $c_e$ grouped by mask entry. For a cap $U$ on that load,
$$
\sum_e c_e\le U,\qquad \max_e c_e\le p^{-\omega(1)}U .
$$
For a marker this follows from $L_1 m_x/u_x$, and for an apex from $L_1 h'\tau_a/u_a$ with $h'=f_0$, where $\tau$ is its conditional marker prior. For a donor it follows from the triple cap divided by $m_z/h_0$, at most $L_1^2 h_0(\tau_a/u_a)(m_x/u_x)$. All estimates are uniform by $\tau\le p^{C_1}\mu$ and $m_i/u_i\le K^{-1} M^{1-s}$. The post-marking variance is at most $\rho^{-1}\sum c_e^2\le p^{-\omega(1)}U^2$. The expected absolute deviation is therefore $p^{-\omega(1)}U$. The caps in one family sum to at most $\max(1,h_0^{-1},f_0^{-1})=p^{o(1)}$. Trim excess mass for each violated unary cap in turn. This costs at most the sum of the initial positive deviations. The expected total mass shortfall from the initial packing, taking positive part, is also $p^{-\omega(1)}$ by the marker deviations. Consequently the expected planting probability of $Y_0$ where either trimmed packing has mass below $1-\varepsilon$ is $p^{-\omega(1)}$. On those exceptional values revert to the unthinned packings. No union bound over the number of labels is used.

On the common arm, start at width exponent $q'=(q+\beta+2h+3)/2$ with the usual edge transport. Before masking it has total mass at least $1-p^{\beta+2h-q'}-\Delta_0/B(p^{-q'})$. Delete a common apex whenever both of its marker-apex entries are marked. The expected cost is at most $\rho^2=p^{-3/2}$. There is a deterministic mask with cost at most $4\rho^2$ and exceptional planting probability at most four times its expectation, by Markov. Moreover
$$
\Delta_0\left[B(p^{-q})^{-1}-B(p^{-q'})^{-1}\right]
\ge (2/p)(p^{(q-q')s}-1)\ge 2(q-q')p^{-5/4}.
$$
Both powers defining $B$ have exponent at least $s$ and $B\le1$. This covers the deletion cost for large $p$. The common projections can only decrease. All masks are now fixed. Complete missing private source mass by marked failures, draw the two full arms independently given $Y_0$, then check the opposite negatives. Outside the exceptional planting values a simultaneous private success at the same $x$ requires both mask entries. Precisely those entries were removed from the common arm. Thus $\mathcal M$ is bounded by the exceptional planting probability, as claimed.

The construction uses the graph and its true capacities, including the two unsigned marginal ceilings that remain after either marker is dropped. It demonstrates why a lower bound for arbitrarily fixed arm choices would be too strong in this parameter range. An existence proof can still select kernels jointly for the overlap objective.
