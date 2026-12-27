# A numerical alternative with returns in the same deficient private word

**PARTIAL.** This is a test of the original integral. If the integral is too small, almost the whole planting admits a stable packet with an external matching in one and the same deficient word. Every member, including the planted donor, sends a prescribed fraction of its own old price. Both centers have paid projections, and the bound on their pair uses the smaller price. No copy extraction or comparison of unrelated apex distributions is needed.

Inputs are [R35 §1](astra-round35-strict-overlap-full-optimization.md), the [original exterior pair bounds](astra5-exterior-pairs-on-one-saturated-stable-set.md), and the [single-packet argument](astra6-matched-exterior-rank-through-the-planted-donor.md). The order is the full order of [R127 CP01](https://github.com/redlydi/Erdos-Hajnal-Research/commit/c400126c55e288503d887fb9cdd28a1b79c0a72a), here with the actual coefficients of R35 (5).

## 1. Quantitative statement

Write $\Pi$ for the original law of $(a,b,q)$, $R$ for its first two coordinates, $\kappa$ for the conditional law of $q$, and $j=\mathbb E_R J$. Set $[t]=\min(1,t)$ for $t\ge0$. Fix any $d>0$, $B=d+\beta+2h$, $\nu=\min(c,1)/2$, and
$$
 0<e<g<1,\quad L=p^e,\quad 0<\tau\le1,\qquad
 \Delta=p^{-d}+p^\nu(p^{-c}+2/p).
$$
Draw the original saturated stable set $I$ independently. Work at fixed $a,b,I$ with $J_I=I\cap X_{ab}$. Retain the pairs with $R(a,b)\ge p^{-d}m_A(a)m_B(b)$ and sets with $u(I\setminus J_I)\le p^{-\nu}$. As in the preceding note, $\kappa\le p^B m$ there and the exclusions cost at most $\Delta$ in total.

At $x\in X_{ab}$ subtract the common tariff from the two full marker trace totals on $D\cap N(x)$ to obtain $n(x,P_{ab})$ and $n(x,R_{ab})$. Let $i(x)$ select the smaller one, with deterministic ties, and denote its value by $d_x$. The choice is independent of which $q$ is retained. The common tariff is $c_x=n(x,Q_{ab})$.

There is a submeasure of histories with projection dominated by $\Pi\otimes\mathcal L(I)$, of mass at least
$$
 1-\Delta-p^{-\omega(1)}-Lp^B\,j/\tau^2,                       \tag{1}
$$
with the following **simultaneous** properties.

* There is an actual $x\in J_I$ and a stable $C\subseteq D'\cap Q_{ab}\cap N(x)$ containing the original $q$, with $u(C)\ge p^g u_x$.
* Every $r\in C$ sends exactly $u_r/8$ on actual positive edges to $z\in J_I\setminus\{x\}$, with total receipts at each $z$ at most $u_z$. All these edges satisfy
$$
     u_z\le u_x,\qquad i(z)=i(x),\qquad d_x<\tau,\quad d_z<\tau.      \tag{2}
$$
  All the used second centers together thus have rank at least $p^g u_x/8$, and there are at least $p^g/8$ distinct ones.
* Conditional on the packet record (including $a,b,I$) before revealing its original donor, that donor has law $u_r/u(C)$, $r\in C$. Conditional on the donor, take $z$ from its own normalized matching row. The two centers are distinct and nonadjacent. At fixed good $a,b,I$ the resulting unnormalized measure $P$ satisfies, for $t=x$ or $z$ in the respective projection,
$$
\begin{aligned}
 P_X(t)+P_Z(t)&\le L u_t,\\
 P_{QX}(q,t)+P_{QZ}(q,t)&\le L\kappa_q\min(1,u_t/u_q),\\
 P_{XZ}(x,z)&\le 8 p^{e-g}\min(u_x,u_z).
\end{aligned}                                                    \tag{3}
$$
  Here $Q$ as a random coordinate means the planted donor. The pair estimate is conditional on the original reference set. It is not a product estimate in $m_xm_z$.

The freedom to take $\tau=p^{-k}$ for **any fixed** $k$ makes (1) a necessary condition in every superpolynomial failure sequence. For example $e=1/10$, $g=3/5$ give a factor $8p^{-1/2}$ on the smaller price. No lower bound on $u_x$, $u_z$ or $u_q$ occurs.

## 2. Maximizing a sublaw with two types of output

Fix good $a,b,I$. Use slots $\kappa_q$ on the first donor and the first two ceilings of (3) on center usages and donor-center usages, respectively. All inputs have positive $\kappa_q$.

An output of the first type is just $(q,x)$ on a positive edge to $J_I$ with $d_x\ge\tau$. It uses no second-center slots. An output of the second type is a packet satisfying the first two bullets, distributed in its two random coordinates as in the third bullet. In either case charge slots by the exact marginal of the output, charging both center coordinates when present. Increase the mass of any available output whose used slots are all slack until a slot fills. There are finitely many slots. The selected mixture has mass at most one. Attach it by the conditional subkernel at the original $q$ since its donor marginal is at most $\kappa$. All further original data can be retained conditionally given the original input.

For packets with first center $x$, a unit of record mass uses at most $8u_z/u(C)$ of the second slot at $z$. Summing using the first-center ceiling and $u_z\le u_x$ proves the last line of (3) without any extra slot.

Let $D_0\subseteq J_I$ be the full center slots. For each $q$ let $D_q$ be the full donor-center slots in $J_I$. Since there are at most two center uses per unit,
$$
 u(D_0)\le2/L,\qquad
 \sum_{z\in D_q}\min(1,u_z/u_q)\le 2/L,\quad u(D_q)\le 2u_q/L .
$$
The last inequality uses $2/L<1$. A donor whose own slot is slack has only centers with $d_x<\tau$ among its available neighbors, by the first type of output.

## 3. The obstruction to stopping with large residual

Fix $g<f<1$ and partition $J_I$ into $O(p^f)$ bins of weight at most $2p^{-f}$. The bound $u_{\max}\le 1/p+M$ permits greedy filling. For each positive-$\kappa$ slack donor $q$ and each of the two words $i$, pick a neighbor $x_i(q)$ of maximum $u$ in $J_I\setminus(D_0\cup D_q)$ of that color, or record absence. Group these donors by the two **bin indices** of those choices, allowing absence. There are $O(p^{2f})$ groups.

Take any stable $A$ in one group $T$. Match its entire old weight to $I$ on conflicts including equality by weighted Hall, using the original stable budget. Remove from this one matching the arcs into $I\setminus J_I$, $D_0$, the at most two indicated bins, and, in each row $q$, its own $D_q$. The loss is at most
$$
 D + (2/L)u(A),\qquad D=p^{-\nu}+2/L+4p^{-f}.
$$
Every remaining arc is an edge to an available center. Equality is excluded since every donor sees both markers. Rows retaining less than half their old weight have combined original weight at most $2D+(4/L)u(A)$.

Each other row has some color receiving at least $u_q/4$. Assign the row to that color and its previously chosen $x_i(q)$. Group these assigned rows by their **exact** first center $x$. In each part all rows have a common first center, all are mutually stable, and the matching restricted to their chosen color can be reduced rowwise to $u_q/8$. The second centers have price at most $u_x$ by maximality, and differ from $x$ because the entire bin was removed. All required slots are slack. If this part has weight at least $p^g u_x$, the resulting packet is an available output of the second type, contradicting termination.

The assigned parts therefore have total weight at most $4p^{g-f}$ by summing $p^g u_x$ over the two bins. Together,
$$
 (1-4/L)u(A)\le 2D+4p^{g-f}.                                      \tag{4}
$$
This is where using a single actual matching before assigning the colors matters. In particular there is no separate absolute guard loss for each tiny center. The right side decays by a fixed power. The original floor $\alpha(T)\ge K m(T)^s$ gives $m(T)=p^{-\omega(1)}$, uniformly. The polynomial number of groups and $\kappa\le p^B m$ show that the full residual is negligible.

## 4. Paying exactly the original scalar integral

After averaging $I$ with $u_t\Pr(t\in I)=m_t$, (3) gives the two ceilings with $m_t$ in the first line and $m_t/\max(u_t,u_q)$ in place of the minimum in the second. They apply also to the combined output, with absent coordinates counted as zero. In particular, relative to $R(a,b)m_x$, the density of the first type is at most
$$
 L\min(1,p^B c_x)\,{\bf1}_{d_x\ge\tau}
 \ \le\ Lp^B\tau^{-2}[c_x][n(x,P_{ab})][n(x,R_{ab})].
$$
The first bound sums the actual $q$-projection on $D'\cap Q_{ab}\cap N(x)$ and also uses the center slot. The second uses the two **full** private tariffs. This proves (1). For either center, discarding $c_t<\sigma$ costs at most $Lp^B\sigma$ in total over both uses, by the combined second ceiling. Such a final thinning preserves projection bounds but need not preserve all original complete packet records.

Equivalently, if $M_\tau$ is the maximum total mass of just the second type under the good-history, donor and usage constraints, then
$$
 j\ \ge\ \frac{\tau^2}{Lp^B}\left(1-\Delta-p^{-\omega(1)}-M_\tau\right).
$$
The maximum is over actual records with the original conditional donor budget. All matchings have only finitely many variables and compact feasible polytopes. Their extreme points suffice, since each output law is affine in the matching at fixed $x,C$.

## 5. Larger-endpoint rank and preservation of the actual history

One can retain a second stable set of the rank in [R110 CP04](https://github.com/redlydi/Erdos-Hajnal-Research/commit/23765fb5a7fe8cd11364e4965eec524a3af16c40) **at fixed reference set**, without using any marker rectangle. Here are the details explaining why the conditioning is legitimate. In each row $x$ the actual retained $(q,x)$ resources are bounded by
$$
 Lp^B u_x\,m_q/\max(u_x,u_q).
$$
Apply the dyadic grouping of that proof to the resources themselves on their common support. On a group with scale $w$ between $\max(u_x,u_q)$ and twice that quantity, pack stable sets to old weight at least $K(\varepsilon w^2)^s$ by subtracting multiples of $u$. Use one low group $u_q\le u_x$ with $w=u_x$ and dyadic high groups. At exhaustion the support has mass below $\varepsilon w^2$ by the original floor. Therefore the resource loss is at most $2Lp^B u_x\varepsilon w$. Summing first over the geometric scales and then using $\sum_{x\in J_I}u_x\le1$ gives $O(Lp^B\varepsilon/p)$. Choose $\varepsilon$ an arbitrarily deep fixed inverse power. The original donor indexes its record as before.

Every member of the resulting larger-rank set has a real second-center law on this very $I$ satisfying (2) because the resources were taken from actual packet outputs. Retain the full conditional record given the member and $x$. Thus an independent rank-weighted verifier on the larger set can also carry its own full matched record with the same aggregate caps. This does not give a single joint matching of that larger set. Its members' individual choices may compete for one slot.

Any preexisting data with the given input marginal, including the [R271b private-donor histories](https://github.com/redlydi/Erdos-Hajnal-Research/commit/7341c82de56b1c3567867c23c8514c23569dbe14) when supplied, are retained by disintegration. In particular no positive edge to an already selected private donor is deduced by changing the center. The choice of the first center in this alternative is made by the packing, whereas the preceding single-packet result retains a preassigned first-center sublaw.

## 6. Check of the matching argument

The following finite check is independent of the asymptotic estimates. In a stable source set with a source-saturating Hall flow, mark the globally deleted columns, the two bins and the forbidden columns of each row. Count an entry in this union only once. The total discarded amount is at most $D+2u(A)/L$. For the rows losing more than half, the sum of their input weights is at most twice this quantity. In every surviving row the larger of the two remaining color totals is at least $u_q/4$, even if the other color has nonzero mass. Reducing the chosen total to $u_q/8$ scales every entry by at most $1/2$. This reduction never increases any column use. The argument does not require the maximizing center itself to have carried any flow.

In particular it would be incorrect to pick the color of $q$ from a largest original neighborhood and then charge every row of that color to it. Color is assigned from the surviving matching **after** the two bins have been charged, whereas both candidate centers were chosen **before** the matching.

## 7. What remains

The argument excludes failure explained solely by sending each common packet's exterior matching into the opposite deficient word, or by having only a few paid centers of its own word. It still allows nearly unit $M_\tau$. The two centers can both lack the very same private word while every matched donor is common. Equation (4) controls the part left over after such returns are allowed. It gives no upper bound below one on the mass of those returns themselves. Consequently (1) is not an unconditional positive lower bound for $j$.
