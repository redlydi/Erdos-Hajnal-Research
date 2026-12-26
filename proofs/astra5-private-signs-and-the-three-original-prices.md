# Strict Overlap. A simultaneous bound on all three original prices along a failed private arm

**Partial.** We derive a necessary consequence of superpolynomial failure of the *scalar* integral [R35 (5)](astra-round35-strict-overlap-full-optimization.md). In the case where ordinary sparsity of the crossing does not rule out a native flow, we obtain a single exceptional marker set at each center, chosen **before** any crossing flow. Outside those sets, every crossing flow pays a product of the two larger endpoint prices divided by the middle price. Inside, it pays the largest of the three prices. In particular the original marker is included in the bounds. All conclusions refer to the same cut.

Use the original $m,u,v,p,s,\xi$, $t=s+\xi$, $K=e^{-\xi}p^{-\xi}$, $r_y=m_y/u_y$ and $[d]=\min(1,d)$ for $d\ge0$. Use the stabilized copy input only for the initial rectangle, as in [CP39 §1](astra-cp39-directed-three-bank-deliveries.md). No additional marker sign is required in this proof. Every marker pair keeps its actual sign.

## 1. The cut forced by the scalar integral

Fix any constant $k\ge4$, set $\delta=p^{-4k}$, $H=8k+8$ and $E=100(H+1)$. Suppose $j=\mathbb E_R J=p^{-\omega(1)}$ on a sequence. Work on an original rectangle $A_0,B_0,U\subseteq A,B,D'$ respectively of fixed polynomial widths, with the two conditional marker priors $\tau_i$ and per-marker miss fraction on $U$ at most $p^{-E}$. Write $\sigma=m_U$ for the conditional original probability used to bound the common inventory. On the rectangle,
$$
 R\ \ge\ c_R\tau_A\tau_B,\qquad
 c_R=(1-2p^{-E})m_A(A_0)m_B(B_0)m_{D'}(U).
$$
Indeed, the two positive fibers overlap on at least this fraction of $U$, and their two original hit denominators are at most one. For individual eligible triples the actual planted probability is at least $m_A(A_0)m_B(B_0)m_{D'}(U)\tau_A(a)\tau_B(b)\sigma(q)$. The use of $\sigma$ is a domination argument for the original planting.

Take $L$ fixed so all three priors are bounded by $p^L m$, and put
$$
 b=(1-s)Kp^{-Ls},\qquad \ell=b/4,\qquad N=2+\lceil H\log_2 p\rceil .
$$
For all sufficiently late members there are disjoint $X,Z\subset D\setminus U$ of masses at least $c b/N^2$ for an absolute $c>0$. There is an actual common edge measure $\Gamma(q,x)$ from $U$ to $X$ with marginals at most $\sigma$ and exactly $\ell m|_X$, respectively, and entries at most $\sigma(q)m_x/\max(u_q,u_x)$. One of the following holds.

* For every $x\in X$, $n(x,Z)\le\delta$.
* For **one fixed marker side** with prior $\tau$ there is an actual positive edge measure $F(a,z)$ from that bank to $Z$ with $F_A\le\tau$, $F_Z=\ell m|_Z$ and $F(a,z)\le\tau_a m_z/\max(u_a,u_z)$. On this side $\tau(N(y))<p^{-H}$ for all $y\in X\cup Z$. Moreover, for every $x\in X$,
$$
 \sum_a \tau_a [s_x(a)]\le\delta,\qquad
 s_x(a)=\sum_{z\in Z\cap N(x)\cap N(a)}r_z .                     \tag{4}
$$
This is a rowwise assertion about the full physical inventory in $Z$, including all labels outside the support of a chosen continuation. In particular it uses the original clip at each individual marker.

### Choosing the sets

Here are details of the selection to distinguish (4) from just an ordinary sparse cut. Use the first-receipt and list construction of [R36 §3](astra-round36-strict-overlap-final.md). On $D\setminus U$ process the two sides in order, starting with threshold $d=b/100$. If fewer than $d$ mass of current labels have $d_i(y)=\tau_i(N(y))\ge p^{-H}$, remove them, call the side transported and leave $d$ unchanged. Otherwise sort these labels by decreasing $d_i$ and use a prefix of mass between $d$ and $d+M$. Take a heaviest dyadic band $[r_i,2r_i]$ in this prefix, with ties assigned to one band, of mass $a_i\ge d/N$. Call this side listed. Remove all current labels with $d_i>2r_i$ and reset $d=a_i/4$. The selected band survives with at least half its mass after both steps since the next removal costs at most $a_i/4+M$. Here $r_i\ge p^{-H}/2$ and $a_i r_i\le1/p$. The remaining domain omits mass less than $b/20$, since $m(U)\le1/(p(1-p^{-E}))$.

For the root and every transported side the actual stable packet of weighted inclusion $b$ times its prior exists by R35 (3) and descending-quantile separation as in R36 (36.1). Match each such packet into an independent original saturated stable set by weighted Hall on conflicts including equality. Indeed a stable subset of the source can replace all its conflicts in the target without exceeding one. Averaging the matched weights gives first marginal $b$ times the prior, second marginal at most $m$, and entries at most the prior times $m_y/\max(u_{\rm source},u_y)$ by the endpoint bounds on each matched amount. Restrict to the remaining domain, removing all equalities. Keep target densities at least $\ell$ against $m$ and scale down to $\ell$. Each such target set has mass at least $b/2$. For a listed side use its surviving band instead.

Make the three sets disjoint by independent uniform assignment of each label to one of the three roles, retaining it only for that role. A simultaneous retention of at least a quarter of each mass exists by the variance bound $M m(S)$ for each initial set $S$. Restriction of targets preserves every required receipt.

For a listed side draw $\lceil1/r_i\rceil$ independent markers of law $\tau_i$. Retain a common center if hit by no list, a transported donor if hit by no list, and a listed donor if hit by exactly one own position and no foreign position. Each retention probability is bounded below by an absolute positive constant since $r_i=o(1)$ and all degrees on the domain are at most $2r_i$ for that list. Resampling one position changes a retained mass on a set $S$ by at most $2/p$ and in absolute expectation at most $4r_i m(S)$. The independent-coordinate variance bound thus gives variance $O(m(S)/p)$ after summing over the lists. With probability $1-o(1)$ all three masses retain a constant fraction. Denote the retained sets by $W,Z_A,Z_B$ on these outcomes.

### Testing the actual clips before selecting a failed side

At each $x\in W$ use the root probability $\Gamma(q,x)/(\ell m_x)$ before the final restriction to $X$. For each listed side use $[n(x,Z_i)]$ as its score. Use the measure $r_y$ on its neighbors there, divided by $\max(1,n(x,Z_i))$, and attach the unique hitting position to each such donor. For a transported side use the left hand side of (4) with $Z_i$ as its score. Use the measure $\tau_i(a)r_y$ on its true $ay+,xy+$ records there, divided by $\max(1,s_x(a))$. The total masses are exactly the scores.

If both scores exceed $\delta$ on at least half of $W$, multiply these two subprobabilities and the common probability independently at that $x$ and integrate with $m_x$. The initial mass is at least $m(W)\delta^2/2$. A listed marker already misses the center and the other donor. A transported marker has marginal bounded by its prior, and its two unwanted hits cost at most $2p^{-H}$ per side by the domain restriction. Each marker misses the common donor on integrated mass at most $p^{-E}/\ell$ for a transported side and at most $\lceil1/r_i\rceil p^{-E}/\ell$ for a list. Indeed discard all other checks, use the marker marginal or the counting measure of its list, and integrate the root marginal using $\Gamma_Q\le\sigma$. These losses are $o(m(W)\delta^2)$.

If this happened on at least half the good list outcomes, the averaged legal mass would be polynomial. To see the scalar implication, at fixed $x,a,b$ the surviving root sum is at most $[n(x,Q_{ab})]/(\ell m(U))$. A listed contribution at its specified marker is at most the number of occurrences of that marker times its true private clip. A transported contribution is at most its prior times that clip. Drop the list-dependent restrictions only **after** these bounds. The two independent lists have expected product counts equal to the product of their lengths times the two priors, with length one and the prior itself used on a transported side. Consequently the averaged legal mass is at most
$$
 \frac{(2p^H+1)^2}{c_R\ell m(U)}\,j .
$$
The three distinct donor words pay the three clips at one center. The orders of all quantifiers allow the chosen sets to depend on the lists. This contradicts superpolynomial failure. Thus choose one good outcome on which at least half of $W$ has a failed score, and take a single failed side on at least a quarter of $W$. This gives the claimed $X$ and its $Z=Z_i$.

## 2. A bound for every continuation using the same marker sets

In the second case put $K_z(a)=F(a,z)/(\ell m_z)$, a probability, and
$$
 E_x=\{a:s_x(a)\ge1\},\qquad \tau(E_x)\le\delta.
$$
For **any** measure $G(x,z)$ on true edges of $X\times Z$ with $G_X\le C m|_X$ and $G(x,z)\le C m_xm_z/\max(u_x,u_z)$, set $P(x,z,a)=G(x,z)K_z(a)$. Then
$$
 \begin{split}
 &\sum_{a\notin E_x}P(x,z,a)
       \frac{\max(u_a,u_z)\max(u_x,u_z)}{u_z}\\
 &\qquad+\tfrac12\sum_{a\in E_x}P(x,z,a)\max(u_a,u_x,u_z)
 \ \le\ \frac{C\delta\,m(X)}{\ell}.                            \tag{5}
 \end{split}
$$
Both sums are over all three labels with the indicated restriction. No upper bound on the $Z$ marginal is needed. The inequality even holds separately for each $x$ with $m_x$ on the right.

Indeed outside $E_x$ the two entry ceilings cancel the two maxima. The sum is bounded by $(C m_x/\ell)\sum_{a\notin E_x}\tau_a s_x(a)$. Inside $E_x$, the term $\max(u_a,u_z)$ costs at most $C m_x\tau(E_x)/\ell$ by the row bound and the entry bound on $K_z$. For the term $u_x$, use $u_x G(x,z)\le C m_xm_z$ and $\sum_{z\in Z}m_z K_z(a)\le\tau_a/\ell$. These give the same cost again. Apply (4) to the sum. This proves (5) with the actual coefficients even if the price ratios are unbounded.

In particular for $C=p^{o(1)}$ and $|G|\ge p^{-o(1)}$, except on relative $P$ mass $O(p^{-3k+o(1)})$,
$$
 \max(u_a,u_x,u_z)<p^{-k},
 \qquad
 a\in E_x\quad\text{or}\quad u_z>p^k u_a u_x.                  \tag{6}
$$
The first fraction in (5) dominates each of the three prices and $u_a u_x/u_z$. This gives both conclusions by Markov. The second alternative puts a lower bound on the price of the middle label even though all three prices are small.

There is also a direct information consequence. If the normalized law $\widehat P=P/|G|$ gives the exception $a\in E_x$ probability $\rho$, then
$$
 D(\widehat P_{XA}\Vert\widehat P_X\otimes\tau)
 \ \ge\ \rho\log(1/\delta)-H_{\rm bin}(\rho).
$$
This follows by grouping according to the actual exceptional event. It concerns a fixed original reference $\tau$. The actual marker marginal under $\widehat P$ need not equal $\tau$.

## 3. Payment by the original optimizer

For $S=X,Z$ write $b_S=(1-t)e^{-\xi}m(S)^t$. These are valid flat packet weights by R35 (3) and quantile separation on the same physical sets. A slightly stronger available value is the maximum of this number and $(1-s)K m(S)^s$. Use independent draws of the two packets. In their bipartite graph of conflicts a weighted matching with vertex capacities $u$ has value at least the sum of their realized weights minus one, since the complement of any vertex cover is stable. This is finite flow duality. Its expectation gives a real edge measure of mass at least $b_X+b_Z-1$, with $X$ marginal at most $m_X$ (conditional probability here), $Z$ marginal at most $m_Z$, and entries bounded by $m_X(x)m_Z(z)/\max(u_x,u_z)$. Thus $C=1/(m(X)m(Z))=p^{o(1)}$ suffices in (5). In the first case of §1 this mass is at most $\delta/m(Z)$ directly.

Consequently, whenever $b_X+b_Z-1$ is positive of subpower size, **there is an actual flow of that size subject to (6)**. For example this applies if $\limsup t\xi\log p<\log 2$, since $-\log b_S\le t(\xi+Ls)\log p+O(t\log N+t)=t\xi\log p+o(1)$ then. The same row estimates test every restriction of the cut with its own income. For lower income the bound (5) remains valid, without presupposing a positive matching surplus.

The point of the distinction in (5) is that a tiny ordinary crossing alone does not control how much the *middle* price can fall relative to the product. If the middle price is much smaller than the product, that portion of a substantial continuation has to concentrate its markers on $E_x$. Neither superpolynomially small prices of comparable sizes nor concentration on these marker sets is excluded here. In particular (5) does not give a contradiction for all price distributions or an unconditional lower bound on (5) of R35.
