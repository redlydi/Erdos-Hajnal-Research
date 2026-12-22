# Round 38 · Original prices, simultaneous directional splitting and the three-wing cut

**PARTIAL — NEW VERIFIED MATHEMATICAL RESULTS.** Strict overlap remains open. Sections 2–3 identify a cancellation inherent in the proposed source fold. Sections 4–6 prove an oriented splitter theorem with a joint physical receiver budget, including arbitrary atom ratios. Sections 7–9 apply it on the actual cold history and give an obstruction in terms of disallowed traces and weighted matchings. Section 10 strengthens the original-price budget test and locates the remaining loss on the same rows. The proof works in either price sign while keeping the original sparse radius.

[Audit and examples](../notes/astra-round38-independent-audit.md) · [Dependency map and handoff](../notes/astra-round38-handoff.md)

## 1. Owner and quantifiers

Use [R35 §1](astra-round35-strict-overlap-full-optimization.md) and [R36 §1](astra-round36-strict-overlap-final.md). On a finite simple graph let $m_i=\mu(i)>0$ be a probability, $u,v$ the maximizing stable and clique prices, both with budget one. Write $w=u$ or $v$. Distinct labels are compatible for $u$ on a nonedge, for $v$ on an edge. A conflict is the other sign between distinct labels. A packet is a real homogeneous set in the chosen price sign. A saturated old packet $W$ exists in distribution with
$$
 w(W)=1,\qquad \Pr(i\in W)=c_i=m_i/w_i.
$$
This follows by writing the log-objective gradient as a nonnegative combination of tight packet indicators and dotting with $w$. The same identity applies to each attained fixed-prior optimum on its actual support. All transport tariffs below use the original prices.

For every probability $\rho$ and admissible prices $U,V'$ on an induced support $T$, use
$$
 {\cal L}=sH(\rho)+E_\rho\log(UV')-\xi\log y_T(\rho).
$$
Here $y_T$ takes the maximum of the largest atom and the smaller of the two maximum open row masses. The full maximum is $\eta>0$. Every nonempty proper support has every such score at most zero. The old positive open rows are bounded by $y=1/p=y_V(\mu)$. Put $t=s+\xi$, $K=e^{-\xi}p^{-\xi}$, $M=\max m_i$. In the hard limit $p\to\infty$, $t,s/\xi\to0$, $M\le p^{-(1-o(1))/s}$. Write $\mathrm{negl}$ for a quantity bounded by $p^{-A}$ eventually for every fixed $A>0$. R35 stationarity provides a single probability $\pi$ with
$$
 \log(u_iv_i)=\log K+\eta+s\log m_i+\xi\pi_i/m_i,\quad
 0\le\pi_i/m_i\le p,\qquad \kappa=s\mu+\xi\pi.
 \tag{38.1}
$$
In particular $w_i\ge K m_i^s$ and $c_i\le K^{-1}M^{1-s}$. On deleting a nonempty proper set $S$, $r=1-\mu(S)$, the old conditional prior gives the Dot-1 (65.1) inequality
$$
 \sum_{i\notin S}m_i\log\frac{U_i V'_i}{u_iv_i}
     +r\xi\log\frac{y}{r y_{\rm new}}\le \kappa(S)-r\eta.
 \tag{38.2}
$$
The radius term is nonnegative. It is omitted only in tests explicitly using a lower bound. Restricting the two old prices after deleting just $i$ gives $(1-m_i)\eta\le\kappa_i$.

The target is the actual planted law of R36. In the fixed disjoint outside banks $A,B$ the markers are independently sampled in their positive fibers at the original plant from $\mu_{D'}$. Keep the plant, and any requested actual sign of $ab$ of polynomial probability. The near-full donor domain $D$ stays fixed. On the paid core $(a,b,x,q)$, $x\in W_{00}$, $q\in W_{11}$, $xq+$, where $W_{ij}$ uses the two literal marker bits in $D$. One still needs $z\in W_{10}\cap N(x)$ and $z'\in W_{01}\cap N(x)$ on the very same record. No chord between donors is prescribed. The target is polynomial joint mass with the R36 projections. This implies polynomial
$$
 j_\sigma=E_R 1_\sigma\sum_{x\in W_{00}}m_x
 \prod_{F=11,10,01}\min\left(1,\sum_{z\in W_F\cap N(x)}m_z/u_z\right).
$$
Here $R$ denotes the planted marker law. R36's audit explains the extra obstruction to quantifying over every individual pinned pair.

## 2. A compulsory payment inside the source fold

**Theorem 38.1 (PROVEN).** Use exactly the Dot-1 (65.2) fold. For a real homogeneous $S$, disjoint target $T$ and feasible $w$-price $q'$ on $T$, let
$$
 g_b=1_T(b)q'_b\sum_{a\in S:\,a\sim b} w_a,\qquad
 \chi_{az}=\max_I q'(I)
$$
where $\sim$ is compatibility and the maximum runs over homogeneous $I\subseteq T$ compatible with both $a,z$ (coincidence is allowed in co-membership). For $z\notin S$, let $D_z$ maximize $\sum f_a\chi_{az}$ over $a\in S$ conflicting with $z$, with $0\le f_a\le w_a$ and $\sum f_a\le w_z$. Put
$$
 G=\sum_T m_b g_b/w_b,\quad B=\sum_{z\notin S}m_zD_z/w_z,\quad \delta=\mu(S).
$$
There is a real measure on triples $(a,b,z)$ of total mass at least $G-\delta$ with $a\in S,b\in T,z\notin S$, $a\sim b$, $b\sim z$ and $az$ a conflict. Its $z$-load is at most $m_zD_z/w_z$, its $(a,z)$-load at most $w_a m_z/\max(w_a,w_z)$. In particular
$$
 B\ge G-\delta,\qquad
 \sum_{z\notin S\cup T}m_zD_z/w_z\ge G-\delta-\sum_{z\in T}m_zD_z/w_z .
 \tag{38.3}
$$

**Proof.** Match all of $S$ into one old saturated $W$ with capacities $w$ on both sides, using conflicts or equality. Each vertex cover has weight at least $w(S)$ since its complement gives a disjoint homogeneous union of weight at most one. A capacitated matching therefore saturates $S$. A label in $S\cap W$ must match itself and has no other incident arc. For each matched amount $f_{az}$ record $f_{az}q'_b$ for every $b\in W\cap T$ compatible with $a$. Before dropping equality the averaged $(a,b)$-measure is exactly $1_{a\sim b}w_a q'_b m_b/w_b$. Equality removes at most $E w(S\cap W)=\delta$. For a remaining arc the same $W$ witnesses $\sum_b q'_b\le\chi_{az}$ over these targets. The knapsack bounds the charge at $z$ on every draw. The single arc also costs at most $\min(w_a,w_z)1_{z\in W}$. Average to obtain both bounds. Coincidence $b=z$ is impossible on a charged conflict. This proves (38.3).

For a random old source packet independent of the test $W$ conditional on the prepared data, write $\rho_a=w_a\Pr(a\in S)$. Averaging gives the true native $(a,z)$ bound $\rho_a m_z/\max(w_a,w_z)$ with any fixed preparation held fixed. The $b,z$ labels came from **one** packet and have no corresponding product assertion. For $q'=w|_T$ the gross is the compatible $\rho\otimes\mu|_T$ mass. This explains the relation to the grouped fold of Dot-2 R44 §5. Its optional deletion test uses additional proper comparisons. The KKT coupling alone gives no $\kappa$ ceiling on every exterior receiver.

## 3. No positive lower certificate from a large isolated fold

**Corollary 38.2 (PROVEN).** For $0<e<1$ the left side of (65.2) satisfies
$$
 L(e)=\sum_T m_b\log(1+e g_b/w_b)+B\log(1-e)
 \le e\delta-e^2B/2\le\delta^2/(2B)
 \tag{38.4}
$$
when $B>0$. If $|S|\ge2$ then $r\eta\le\min_{i\in S}\kappa_i\le\kappa(S)/2$ by the singleton test. Consequently $B\ge\delta/s$ precludes a strict win in the displayed (65.2) at **every** step size.

There is also a test before using the log chord. For the actual direction $h=(g-D)/w$ on the complement, put $P=\sum m_i(h_i)_+$ and $N=\sum m_i(-h_i)_+$. Then $P-N\le\delta$, and
$$
 \sum_{i\notin S}m_i\log(1+e h_i)
 \le e\delta-\frac{e^2 N^2}{2r}\le\frac{r\delta^2}{2N^2}\quad(N>0).
 \tag{38.5}
$$
Thus $N^2\ge r\delta/s$ precludes a strict win from the actual log gain alone for $|S|\ge2$. The proofs use (38.3), $\log(1-z)\le-z-z^2/2$ on $[0,1)$, the tangent bound on positive increments and Cauchy on the negative part. In fact (38.5) holds for any single-price direction feasible up to step one on the complement. Apply the endpoint price to $W\setminus S$ and average to get $\sum m_i h_i\le\delta$.

Every old homogeneous $S$ has $\delta\le\max c_i\le K^{-1}M^{1-s}$, even $\delta/s=\mathrm{negl}$ by the hard atom bound. So polynomial gross always places a nonsingleton fold in (38.4), and polynomial **net positive part** places it in (38.5). For a singleton use the actual margin $\kappa_i-(1-m_i)\eta$ instead. For example, on a positive-complete clique-price cut from $S$ into $T$, $q'=v|_T$, $P=G=v(S)\mu(T)$ and the entire compensation in (38.3) is external. On an almost complete cut the on-target debit has to be retained. No lower bound on $v(S)$ for an arbitrary conditional column stock has been assumed.

This is an obstruction to an isolated sufficient certificate. It leaves the radius saving, optional extra deletions, altered priors, coordinated price changes and small net directions available. It also leaves open a proof excluding the actual compensating triples on structural grounds. Averages over histories cannot charge the log gain on one and the debit on another.

## 4. A directional theorem with simultaneous cut budgets

**Theorem 38.3 (PROVEN).** Let $Q$ have mass at most one on actual pairs across disjoint physical banks, with marginal measures $\sigma,\tau\le L\mu$, $1\le L\le p^{O(1)}$. Either pair sign is allowed. Write $\ell,h$ for the lighter and heavier **original atom** with ties chosen arbitrarily. Use the price $w$ in which this pair is homogeneous, hence $v$ for a positive input and $u$ for a negative input. Fix $8\le k\le p^{O(1)}$ with $ks\log(16k)\le1/64$. Designate a base $b$ and a second label $d$ on each record by either applicable rule.

| Rule | Condition | $b$ | $d$ |
|---|---|---|---|
| I | $c_\ell\le k c_h$ | $h$ | $\ell$ |
| II | $c_h\le k c_\ell$ | $\ell$ | $h$ |

Equivalently one may choose **either ordered pair** $(b,d)$ satisfying $c_d\le k c_b$. At least one choice always applies. When the two inclusions are within a factor $k$, both orientations can be run on the same input and coupled over the common surviving records by disintegration (adding the receiver budgets). The choice may depend on the record. A permitted splitter $z$ is external to this pair, compatible with $b$ and conflicting with $d$. Thus the actual bits to $(b,d)$ are $(+,-)$ for a positive pair and $(-,+)$ for a negative pair. No order of the opposite price and no pairwise atom comparability are required.

Group by sign, lighter shore and rule, at most eight groups. Let $D_g$ be the physical shore of $d$ in the group. For a record $i$ define
$$
 A_{iz}=\min\left(1,\frac{m_z}{m_\ell},
                   \frac{w_z c_b}{m_\ell},\,
       \begin{cases}c_z/c_b&z\notin D_g,\\1&z\in D_g.\end{cases}\right)
$$
using $w,c$ of its own group. There exists **one** measure $F_{iz}$ on permitted splitters with
$$
 \begin{aligned}
 F_i&\le Q_i,\qquad \sum_i(Q_i-F_i)\le\mathrm{negl},\\
 F_{iz}&\le128 k Q_i A_{iz},\\
 F_z&\le\min\{1024 k L m_z,\ \sigma_z+\tau_z+1024 k L\kappa_z\}.
 \end{aligned}                                                    \tag{38.6}
$$
This includes arbitrary physical overlap among splitter sets. Input metadata can be retained as part of the records. The result gives a prescribed direction selected by two old inclusions, and a shared optional-deletion ceiling even on the opposite sign. Neither bound in (38.6) is the missing general native pair tariff.

The following proof uses the actual star rounding of Dot-2 R43, a different leaf sampling experiment and a cut with optional deletion. In particular its entropy cost is independent of the likelihood ratio of the two input marginals.

### 4.1. Rounding and the common comparison

Work in one group. Fix any subset $J$ of records and **any** preliminary deletion $U$. Discard from $J$ only records touching $U$ at cost at most $(\sigma_g+\tau_g)(U)$. Use the unchanged $Q$ weights on the remaining $J_0$. An empty residual requires no comparison. Let $r=1-\mu(U)$. Assign record $i=(\ell,h)$ with probability
$$
 t_i=Q_i/(L m_\ell)
$$
in a random collection of disjoint stars with hubs $h$, leaves used once and assigned mass $a_h=\sum_{\ell\to h}m_\ell\le2m_h$. Indeed leaf lengths sum to at most one and the fractional hub load is at most $m_h$. At a hub order lengths by decreasing $m_\ell$ and split them into unit slots. Decompose the bipartite fractional leaf-to-slot matching into actual partial matchings, preserving every incidence. The first slot costs at most $m_h$ and each later selected mass is at most the fractional weighted load of its full preceding slot. Parallel metadata may be restored with their exact conditional proportions. For the realized total $a=\sum_h a_h$ we have $Ea=Q(J_0)/L$.

Fix this realization. In rule I independently drop each assigned leaf with probability $1/2$ and double its mass otherwise. Keep all other surviving masses, in particular **every hub**, unchanged. In rule II independently **keep** each assigned leaf with probability $1/(16k)$, multiplying its mass by $16k$, and drop it otherwise. Hubs again keep their old masses. The unnormalized vector $\nu$ has mean $\mu|_{V\setminus U}$, maximum at most $16k M$ and mass at most $16k$. The entropy cost before normalization is
$$
 E\sum_i \nu_i\log(\nu_i/m_i)\le a\log(16k).
$$
This is where deleting all the leaves of a hub together and moving their mass onto that hub would change the proof.

Let $\Delta=M^{1/4}/p$, $\zeta=2\exp(-\Delta^2p/(2(16k)^2M))$. Split $\nu$ into two actual supports by whether the old positive open row in $\nu$ exceeds $1/p+\Delta$. Expected bad mass is at most $\zeta$. For a fixed row the independent centered terms are bounded in absolute value by $16k m_\ell$ with sum of squared bounds at most $(16k)^2 M/p$. Convexity between the two endpoints and $\cosh x\le e^{x^2/2}$ give the stated exponential tail. Its own mass is independent of the open row. Sum weighted probabilities over labels. No estimate uses the number of vertices.

Normalize each nonempty slice by its own mass $b_0$. Let $G_*$ be the expected sum over slices of $b_0$ times the two optimal log gains over the restricted old prices at those very priors. Then
$$
 G_*\le\kappa(U)+s a\log(16k)+E_0,\qquad
 E_0=t h_2(\zeta)+\xi\{\log(1+p\Delta)+\zeta\log(16kp)\}
       =\mathrm{negl}.                                        \tag{38.7}
$$
Here $h_2$ is binary entropy in nats, with $p$ late enough for $\zeta<1/2$. To check the mass normalization, apply the full bound $\eta$ on each slice (a proper support even has bound zero) and subtract the old logarithms via (38.1). After averaging, the upper bound is
$$
 s E\sum_i\nu_i\log(\nu_i/m_i)
 -t E\sum_{\rm slices} b_0\log b_0
 +\xi E\sum_{\rm slices} b_0\log(p b_0 y_{\rm slice})
 +\xi(\pi(U)-\mu(U)).
$$
The radius product $p b_0 y_{\rm slice}$ is at most $1+p\Delta$ on good and $16kp$ on bad slices, including atoms. With expected bad mass $d_0\le\zeta$, concavity bounds the negative mass-log sum by $-r\log r+r h_2(d_0/r)\le\mu(U)+h_2(\zeta)$. This proves (38.7). The estimates use the original positive rows even when $w=v$.

### 4.2. Real clipped packets on that comparison

On a normalized good slice with probability $\rho$, let $w'$ attain the local log optimum for $w$, $R_i=w_i/w'_i$ and $G=-E_\rho\log R$. Use a genuine saturated $w'$-packet and keep each member with probability $\min(1,2/R_i)$. The resulting real $W$ has expected old weighted incidences $\rho_i\min(R_i,2)$. Feasibility of $w$ gives $E_\rho R\le1$. For $\psi(x)=x-1-\log x$ we have $E_\rho\psi(R)\le G$, $(x-2)_+\le2\psi(x)$ and $\psi(1/2)>1/6$. Therefore
$$
 E w(W)\ge1-2G,\qquad \rho\{R<1/2\}\le6G .
$$
For the first inequality use $1-E R=G-E\psi(R)$. Write $\langle\cdot\rangle$ for expectation over the leaf coins and the good packet multiplied by the actual good mass, with empty slices contributing zero. In particular
$$
 \langle w(W)-1\rangle\ge-2G_*,\qquad
 \langle w_z1_{z\in W}\rangle\le2m_z .
 \tag{38.8}
$$
These are still old weights. No new optimum has replaced the owner.

## 5. Charging actual splitters

For each assigned record introduce a tentative additional occurrence of its physical label $d_i$ only when its base $b_i$ is in $W$. Write $e_i$ for its weight. In rule I also require that its leaf was dropped by the coin. In rule II require that its hub is absent from the packet. The following lists of weighted occurrences are used only to extract real conflicts. They are never used as edited graphs in a score comparison.

**Rule I.** Set $e_i=m_\ell/(k c_h)\le w_\ell$. The new leaf is absent from the old list. At a hub $\sum e_i\le 2w_h/k$. The expected added mass is at least
$$
 \frac{a}{4k}-\frac{\zeta+6G_*}{k}.
$$
Indeed each dropped leaf would contribute at least $m_\ell/(2k)$ after packet averaging if its hub is good and $R_h\ge1/2$. The drop probability is $1/2$. At excluded hubs the entire lost lower estimate is at most $\sum a_h/(2k)\le\sum m_h/k$ over those hubs. Their expected retained mass is at most $\zeta+6G_*$, since the hubs are unchanged. This subtraction needs no independence of hub quality and leaf deletion.

**Rule II.** Set $e_i=w_\ell/(2k)$ and use a copy of the hub for each base leaf present **only if the hub is absent from $W$**. Even with repeated hub copies,
$$
 \sum_{\ell\to h}e_i=\sum_{\ell\to h} m_\ell/(2k c_\ell)
 \le a_h/(2c_h)\le w_h.
$$
Before imposing hub absence the expected added weight is at least $(a-\zeta-6G_*)/(4k)$. Indeed each included good leaf with $R_\ell\ge1/2$ contributes at least its inflated mass divided by $4k$ after packet averaging. The inflated mass averages to the original leaf mass. Lost bad and low-ratio masses are bounded as in §4. The extra cost of requiring hub absence is at most
$$
 \sum_{\ell\to h\ {\rm over\ all\ stars}} e_i\,2 c_h/(16k)
 \le a/(16k).
$$
To see this, condition on all the coins. A charge lost at $h$ requires the leaf to have been retained by its coin. The unnormalized probability of $h\in W$ is at most $2c_h$ for **every** coin outcome since its atom is unchanged. Averaging the retention indicator supplies the factor $1/(16k)$. This is the reason for the asymmetric experiment. It does not assume independence of leaf and hub membership in $W$.

In both rules, if $T_0$ denotes the total listed weight, (38.7)–(38.8) imply
$$
 \langle T_0-1\rangle\ge 3a/(16k)-4G_*-\zeta
 \ge a/(8k)-4(\kappa(U)+E_0)-\zeta .                          \tag{38.9}
$$
Here $4s\log(16k)\le1/(16k)$. In both cases each physical label carries at most its old weight.

**One physical conflict matching.** Connect two occurrences precisely on a conflict of their distinct physical labels. An independent set has weight at most one by the per-label bounds and the true old packet constraint. Hence an integral vertex cover costs at least $T_0-1$. Fractional matching with vertex capacities the listed weights has size at least $(T_0-1)/2$ by finite LP duality and rounding a fractional vertex cover at $1/2$. Use one such matching on this draw. The original occurrences alone have no conflicts.

For a matched edge between additional $d_i$ and original $z$, charge record $i$ with splitter $z$. Its base and $z$ co-occurred in $W$, and $z=b_i$ is impossible. For two additional occurrences $d_i,d_j$ in conflict, if $d_i$ conflicts with $b_j$, charge $i$ with $b_j$. Otherwise charge $j$ with $d_i$. In the first case $b_i,b_j$ are compatible and distinct because $b_i$ is compatible with $d_i$. In the second case $b_j,d_i$ lie on disjoint shores and are compatible, and $d_i$ conflicts with $d_j$. This also handles two different leaves at a common hub. Each unit is used once.

**Loads, conditional on the entire assignment.** The expected charge to a record is at most $2e_i c_{b_i}\le2m_\ell$ by (38.8). Destination $z$ can be an original occurrence, an additional occurrence or the base of an additional occurrence used in decoding. Original incidence costs at most $2m_z$. At a base or additional label, the sum of associated expected additional loads is at most $4m_z$ by $a_h\le2m_h$ and one use per leaf. Base and additional shores are disjoint. Thus $8m_z$ is a safe total bound. Pointwise the same destination can draw at most $3w_z$, since the aggregate additional weights associated to a base are at most $w_z$ and all copies of the additional label together cost at most $w_z$. A charge from $i$ requires $b_i\in W$, giving at most $6w_z c_{b_i}$ in expectation. Finally when $z\notin D_g$, it must be present in $W$ even if used as a base. The charge is then at most $2e_i c_z\le 2m_\ell c_z/c_{b_i}$. These bounds prove the conditional entry estimate $8m_\ell A_{iz}$. They do not use independence between the occurrences in $W$.

## 6. One flow, including optional deletion

For group $g$ put source caps $Q_i$, arc caps $128 k Q_i A_{iz}$ on actual permitted splitters and receiver caps
$$
 C_z=\min(128 k L m_z,\ \sigma_g(z)+\tau_g(z)+128 k L\kappa_z).
$$
In a cut let $J$ be the source-side records. Partition the source-side receivers into $U$ where the second term is used and $Z$ where the first is used. **This** $U$ is the preliminary deletion in §4. If $J_0$ is nonempty, average the actual decoded matching of §5 over the random assignment. Its mass is at least
$$
 Q(J_0)/(16 k L)-2(\kappa(U)+E_0)-\zeta/2.
$$
It sends nothing into $U$. Its load on $Z$ is at most $8\mu(Z)$ and its load to every other $z$ from $i$ is at most $8Q_i A_{iz}/L$ by the actual assignment probability. Multiply by $16 k L$, restore records meeting $U$ at cost $(\sigma_g+\tau_g)(U)$ and use the stated cut capacities. This bounds $Q(J)$ by the downstream cut bill plus $48 k L(E_0+\zeta)$. When $J_0$ is empty the touching cost suffices. Thus maxflow loses at most this additive error in the whole group. Summing at most eight flows proves (38.6), since the group marginals sum to the original ones. The negligible loss is absolute and uniform over all cuts. No iteration of an error over the number of records is involved.

**Consequence for complex shielding (PROVEN).** If all splitters of a subfamily lie in a physical stock $U$ disjoint from its two endpoint shores, its $Q$-mass is at most
$$
 1024 k L\sum_{z\in U}\min(m_z,\kappa_z)+\mathrm{negl}.
 \tag{38.10}
$$
Apply (38.6) to that subfamily. More generally the full cut estimate has the incident-record cost and the remaining entry caps. This works even if every splitter has a different trace. Dot-2 (43.8) handles a different situation by simultaneously making true twins at low block complexity. The two tests can be applied to the same original instance, but their gains cannot be added as independent score improvements.

## 7. Applying the theorem to the actual cold rectangle

Write $\gamma$ for the history marginal of one normalized paid core. One may carry the plant and original common donor as metadata throughout. Its three relevant unaries and the pooled common donor unary are polynomially dominated by $\mu$. There is no such assumption on a common donor **conditional** on one $(a,x)$.

In the notation of Dot-1 (64.1)–(64.2) let $r=(a,x)$, $\beta=P(B\mid r)$, $\rho=P(Q_{\rm common}\mid r)$, $\ell_q=u_q\rho_q/m_q$. On the actual bad side of the two-way mask keep the measured source $S_r$ and posterior stock $T_r$. The missing direct return has small bill
$$
 \sum_{b\in S_r,\,q^*\in T_r:\,bq^* -}
 \frac{\beta_b\rho_{q^*}}{\max(\ell_{q^*},v_b,v_{q^*})}.
 \tag{38.11}
$$
With the original retained row bounds $\ell_{q^*}\le p^{O(1)}$, the ordinary negative mass is at most that polynomial times this bill. On a hard cut the integrated positive part is consequently broad. Take the actual core, restrict $b\in S_r$ and independently **append**, given $r$, a test label $q^*\sim\rho$ restricted without renormalization to $T_r$ and $bq^*+$. Call this sublaw $Q$. Its $b$ and $q^*$ unaries are bounded by the original core unaries by summation. The common $q$ is still present. No substitution of $q^*$ for $q$ has been made.

One can instead take the **actual joint core itself**, restrict to $b\in S_r,q\in T_r$, and put $q^*=q$. Its retained conditional mass is at least $\beta(S_r)+\rho(T_r)-1$ by the union bound. All its $bq^*$ bits are already positive. This version does not require the product approximation or a lower bound on posterior ordinary width. In both versions the underlying $(a,b,x)$ law is a submeasure of $\gamma$.

Apply (38.6) to the positive pair $(b,q^*)$ on records where the designated base can be $q^*$ and the additional label $b$. The exact price test is $c_b^v\le k c_{q^*}^v$ with $c_i^v=m_i/v_i$, independent of atom order. The splitter has genuine $q^*z+$ and $bz-$. A splitter in $D\cap N(a)\cap N(x)$ already realizes all three required arm signs. The theorem does not force it into this stock. Neither $\mu(T_r)$ nor its conditional density has been inserted into the cost of the proof. A reverse orientation or a discount from Dot-1 R66 can only be used with its actual bits and measured demand.

There are other inputs on the **same** core for the $10$ arm. On $xb-$ use $w=u$ with base $b$, additional label $x$. On $ab-$ use $w=u$ with base $b$, additional label $a$. On $ab+$ use $w=v$ with base $a$, additional label $b$. Each use is restricted to the table of §4. In the first case $az+$ is still required, in the latter two $xz+$ is still required. Test membership in $D$ and distinctness in all cases. Swap $a,b$ for the $01$ arm. A choice among applicable input pairs can be made measurably on the records before applying the theorem, with a constant number of groups. It does not create independent copies of the input mass. If a desired direction is unavailable on some records, their mass must be reported separately.

### An explicit cost for missing traces

Fix one such selection of inputs on a sublaw $Q$ of histories, with all metadata retained and $Q_H\le\gamma$. Put $E(h,z)=1$ precisely when $z\in D$, $az+,xz+,bz-$ on history $h=(a,b,x)$ for the $10$ arm. Use the symmetric event on the other arm. Let $\mathcal B$ be all permitted splitter entries with $E=0$. Let $\mathcal T$ be the maximum mass on $\mathcal B$ under the source, entry and receiver upper bounds of (38.6), using the chosen actual inputs. For several input types add their stated receiver allowances, retaining the actual source and entry bounds per type. By a finite cut this is exactly
$$
 \min_{J,U}\left[Q(J^c)+C(U)+
       128 k\sum_{i\in J,z\notin U:(i,z)\in\mathcal B}Q_i A_{iz}\right],
 \tag{38.12}
$$
with $C$ the declared summed receiver bound. The unrestricted splitter law in (38.6) therefore gives a true eligible weak law of mass at least $|Q|-\mathcal T-\mathrm{negl}$ with history upper bound $\gamma$ and $z$-unary $\le D_0\mu$, $D_0=p^{O(1)}$. This inference is also valid with a smaller explicitly constructed off-trace cut bill in place of the maximum, provided it bounds every allowed off-trace flow from above. Weak here means that prices on the new pairs and the full-arm ceiling have yet to be paid.

## 8. The joint price obstruction on one history measure

**Theorem 38.4 (PROVEN).** On a fixed paid core there is a single binary partition of the histories, one part assigned to each private arm, with the following property. If maximum shared paid mass is $m_*$, on either assigned part every actual weak eligible law $W$ with $W_H\le\gamma$ and $W_Z\le D_0\mu$ admits the matching representation below, up to loss bounded by $4nD_0m_*$ for an arbitrary fixed polynomial $n\ge1$. In particular, if $m_*=\mathrm{negl}$ and $|W|$ is polynomially visible, then there are actual induced cross matchings of arbitrarily large polynomial total mark. Here $m_*$ uses the unit caps specified below, and $1\le D_0\le p^{O(1)}$. They cover the original weak records in the precise fractional sense of (38.15). If the original scalar itself fails, the negligible-loss conclusion holds on a possibly different single partition using just $u_z$ as the mark and the scalar error specified below.

**Budgets.** Use the three-pin marginal $\gamma$ of the core and its original conditionals, without recomputing them after masking. For a required pair of pin $i$ and $z$ put $p_{i,z}=\max(w_i,w_z)$ with the appropriate consumed price, including the negative guard. For the given arm let $C_z=\gamma(E_z)$, $d_{i,z}=\gamma(E_z\mid i)$ at the actual value of that pin. The Dot-1 tariff is
$$
 B(h,z)=\max\{u_z,C_z,d_{a,z}p_{a,z},d_{x,z}p_{x,z},d_{b,z}p_{b,z}\}.
$$
For each arm separately choose any nonnegative row and column marks $\alpha_h,\beta_z$ satisfying
$$
 g(h,z)=\max(\alpha_h,\beta_z)\ge B(h,z)\quad\text{on eligible entries},
 \qquad\beta_z\ge u_z.
 \tag{38.13}
$$
For example $\alpha_h=\max(u_a,u_x,v_b)$ and $\beta_z=\max(u_z,v_z)$ suffice for $10$ **when $C_z$ is omitted because the unary is separately imposed**, as it is below. To retain (38.13) literally also include $C_z$ in $\beta_z$. One can instead take $\alpha_h=0$ and $\beta_z=\sup_{h:E(h,z)}B(h,z)$ enlarged to $u_z$ if necessary.

A paid arm is any eligible flow with history cap $\gamma$, receiver cap $\mu$, entry cap $\gamma_h m_z/u_z$ and each actual pin projection bounded by $\max(\gamma_i(i),m_i)m_z/p_{i,z}$. Every flow with the two unary caps and entry cap $\gamma_h m_z/g(h,z)$ is paid by integrating on $E_z$ at each actual pin separately. The same holds if $C_z$ is omitted with the explicit receiver cap. Prices at unrelated pins are never interchanged.

**One partition.** Let $m_*$ be the largest mass of a common history submeasure attainable by the two paid arm polytopes. Their projected sets are compact, convex and downward closed. For an arm and mask $S$ let $f(S)$ be its largest paid mass on $S$. There is a partition $S_{10},S_{01}$ with
$$
 f_{10}(S_{10})+f_{01}(S_{01})\le2m_* .
$$
Indeed maximize the sum of the pointwise minima of two attainable history marginals. Write each minimum as a minimum over a weight in $[0,1]$ and use finite linear minimax. Round the minimizing weights at $1/2$. This gives the inequality since each selected indicator is at most twice its fractional weight. This argument uses the full paid polytopes, so the partition works for every subsequent choice of marks and weak laws.

A common history submeasure gives a genuine joint law by thinning both flows to that submeasure and gluing the two conditionals at the very same $h$. Restore all old metadata by the original conditional given $h$. Each arm is independent of that restored metadata given $h$ in this construction. In particular its entry ceiling transfers to the original plant-and-apex bound by multiplication by the old history density. The original common donor remains paid by restriction. The three donor words are disjoint, $x$ is unchanged, and there is no free choice of a second apex. Since $\gamma_i\le p^{O(1)}\mu$, a single polynomial downscaling meets the original signed pair and unary budgets. Thus failure of every polynomial paid construction implies $m_*=\mathrm{negl}$ on the hard sequence under consideration.

**The same partition forces the posterior cut.** Take the paid R63–64 core with its ordinary and mixed upper bounds. Suppose $m_*=\mathrm{negl}$. One assigned part has mass at least $1/2$. Suppose it is $10$ and keep the original conditional kernels. Remove low $(a,x)$ rows as in R64 §1 at cost at most $1/32$. On the remaining rows $\beta_b\le p^{C}m_b$ and $\rho_z\le p^{C}m_z/\max(u_x,u_z)$ for a fixed power. On each row take the actual R64 network restricted to the assigned source mask, with caps $\beta,\rho$ and on $bz-$
$$
 \beta_b\min(m_z/u_z,\rho_z/\max(v_b,v_z)).
$$
Pool with the original row weights. The two positive projections and the receiver unary are bounded by the core projections by column conservation. The negative projection is at most $p^C m_b P_{Q_{\rm common}}(z)/\max(v_b,v_z)$, which is within a fixed power of the declared pair budget. The row and full-arm caps are immediate. Thus one fixed polynomial downscaling makes the pooled flow paid on **this assigned part**, using the $m_i$ allowance in the pin ceiling. Its unscaled optimum is negligible by the partition inequality.

For each retained row choose a true minimizing cut. Its surviving $S_r$ is inside the assigned source mask. Lost source mass, lost column mass and the bill (38.11) sum to that row's cut value. Their integrals are negligible. Restrict to rows with assigned conditional mass at least $1/4$. The assigned mass there is at least $1/2-1/32-1/4$. The actual joint version of §7 retains at least this much minus negligible loss. The analogous argument works on $01$. This proves that the broad posterior test and the exterior matching obstruction can be imposed on **one and the same** binary partition. No intersection of separately minimized cuts is assumed.

**Energy and matching.** Fix an assigned part and its weak $W$, with $D_0\ge1$. The more restrictive flow of (38.13) has a cut of cost at most $2m_*$. Remove from $W$ the rows and columns paid by this cut, losing at most $2D_0m_*$. Call the remaining law $W'$ and let $c$ be the arc bill on the remaining rectangle, at most $2m_*$. More precisely the removed mass is at most $D_0(2m_*-c)$. Use records $j=(h_j,z_j)$ of $W'$ and marks $g_j=g(h_j,z_j)$. Connect two records if either foreign entry is eligible, including diagonal conflicts. Then
$$
 \sum_{j,l}\frac{W'_j W'_l\,1_{\rm conflict}}{\max(g_j,g_l)}
 \le2D_0 c .                                                     \tag{38.14}
$$
Indeed $g(h_j,z_l)\le\max(g_j,g_l)$ by (38.13)'s row-column form. Sum each ordered eligibility term against the actual row and column marginals on the cut. In particular one cannot simply use a diagonal mark $B(h_j,z_j)$ when it fails the foreign inequality.

Independently choose each record with probability $nW'_j/g_j$, permissible for late $p$ since $W'_j/g_j\le D_0 m_{z_j}/u_{z_j}=\mathrm{negl}$ uniformly. Delete a cheaper endpoint of every selected distinct conflict, paying overlaps at most once. Expected deleted mark is at most $n^2D_0 c$ by (38.14) on unordered pairs. The surviving set $\mathcal M$ is an induced matching in the actual **history versus donor eligibility relation**. No repeated row or donor can survive. For
$$
 \widehat W_j=\frac{g_j}{n}\Pr(j\in\mathcal M)
 \quad\text{we have}\quad
 \widehat W\le W,\qquad
 |W|-|\widehat W|\le D_0(2m_*-c)+n D_0 c\le2n D_0m_* .
 \tag{38.15}
$$
This even improves the stated safe factor. The expected total mark is $n|\widehat W|$. Metadata forgotten in projecting $W$ may be restored by drawing one conditional record per selected entry. Every retained diagonal still has its original physical witnesses. Off-diagonal failure means that at least one of the specified tests fails, potentially a different test in each direction. It does not assert an induced matching in a preselected single pair sign.

**Scalar failure variant.** On a core with the R36 full common-arm and history ceilings write $r_i(h)=\min(1,\sum_{E_i(h,z)}m_z/u_z)$. Then $E_\gamma r_{10}r_{01}\le p^{O(1)}j_\sigma$ by summing the common arm first. Assign each history to its smaller $r_i$. The sum of the two assigned integrals is at most $\sqrt{E_\gamma r_{10}r_{01}}$. This bounds the sum of the two restricted maxflows with just the row, column and $u_z$ entry bounds. Repeat the cut proof with that bound in place of $2m_*$ and $g_j=u_{z_j}$. The error is negligible for each fixed polynomial $n$ on scalar failure. No paid-pair conclusion is inferred from this weaker network alone. On such matchings the donor set has chromatic number at least its total $u$-weight since every color class has weight at most one.

## 9. What this forces and what it leaves unpaid

**Joint alternative (PROVEN).** On the single partition in §8 restrict any of the §7 inputs to its assigned side, keeping unnormalized masses. For any polynomially visible selected mass, in the absence of paid joint success either the off-trace network (38.12) can carry all but negligible mass, or a polynomial part of the actual successful traces has the representation (38.15) at every fixed polynomial scale. More precisely, for each such scale the expected matching mark is at least
$$
 n\left[|Q|-\mathcal T-\mathrm{negl}-2nD_0m_*\right]_+ .
$$
All these statements are inequalities on the original sequence. If a non-negligible difference is visible only on a subsequence, take that subsequence. Use the posterior cut forced by the exterior partition in §8. On its broad side there is an actual positive pair input of constant mass before selecting a direction. The test on $ab,ax,bx$ is also available on that very sublaw. No assertion gives the requested orientation of the positive input on all that mass.

**CONDITIONAL closure criterion.** On every binary partition suppose at least one assigned side admits the indicated real selection with $|Q|-\mathcal T\ge p^{-C}$ and a verified upper bound $p^B$ on total mark of every induced eligibility matching there for one admissible choice (38.13). Then the paid target holds. Apply the result to the minimizing partition and choose $n>2p^{B+C}$, giving a polynomial lower bound for $m_*$. A measured upper bound for the cost in (38.12) suffices. No bounded complexity or scalar-to-original price-tail implication is implicit in this criterion.

**OPEN.** Original optimality and an arbitrary fixed excluded $H$ have not been shown to guarantee the needed direction and cheap off-trace cut, or to preclude large weighted matchings in this compound relation. An off-diagonal may fail $az+$ in one direction and $bz-$ in the reverse direction. A bridge selector demanding a single off-diagonal bit cannot be applied there without further proof. The paired contraction (43.3) pays conflicts in actual lifted comparison packets. The payments in (38.3) already exist at the old KKT law and need not be extra disjoint conflicts in those lifts. Likewise (65.3) requires tangency to every old tight packet and equal active-row slopes. Neither optional deletion nor a clipped comparison automatically provides such a tangent. Consequently there is no justified positive original-score variation or universal three-wing apex here.

## 10. A sharper original-budget test on this same mask

This section incorporates the later Dot-3 R55 comparison. It gives a second source of actual diagonal records on the mask of §8. It does not require the direction choice in §7.

**Theorem 38.5 (PROVEN, truncated log tangent).** On each actual row $r$ take two probabilities $\sigma_r,\tau_r$ on disjoint physical shores and choose one consumed sign $w$ for this row. Give the rows any probability weights. For a probability $\nu$ on its actual support $T$ put
$$
 B(\nu)=sD(\nu\Vert\mu)+\xi\log(p y_T(\nu))
           +\xi(1-E_\nu(\pi_i/m_i))-\eta 1_{T\ne V},\qquad
 \mathcal B=\tfrac12 E_r[B(\sigma_r)+B(\tau_r)].
$$
This is (55.2) with the actual half-slot weights, written before the KL chain rule. If $M_r$ is the actual conflict maxflow with these two unaries and entry cap $\sigma_r(i)\tau_r(j)/\max(w_i,w_j)$, then for every $R\ge1$
$$
 \log2-\mathcal B\le 2e^{-2R}+R^2 E_r M_r .                  \tag{38.16}
$$
In particular for $d=\log2-\mathcal B>0$ one has
$$
 E_r M_r\ \ge\ \frac{d}{2\max(1,\tfrac12\log(4/d))^2}.
 \tag{38.17}
$$
As $d$ tends to zero this improves the cubic modulus in (55.9). For any row the argument also works with the actual mean of the two attained one-sign gains in place of its upper estimate.

**Proof.** On each shore at its own true prior let $w'$ attain the local optimum and put $q_i=w_i/w'_i$. The old budget gives $E_\nu q\le1$ and the one-sign gain $G=-E_\nu\log q$ is at most $B(\nu)$ by (38.1) and the original full/proper comparison, keeping the other price old. Thin an attained saturated packet independently at each vertex with probability $\min(1,R/q_i)$. Its expected old weight is $a=E_\nu\min(q,R)$ and its weighted incidences are at most $R\nu_i$.

The tangent at $1/2$ gives the pointwise inequality
$$
 \log x\le-\log2-1+2\min(x,R)+
           [\log(2x)-(2R-1)]_+ .
$$
For $x\le R$ use the tangent, and for $x>R$ the positive part pays exactly the excess if needed. Since $\log_+ z\le z/e$, the final term is at most $2x e^{-2R}$. Thus $\log2-G\le2a-1+2e^{-2R}$. This uses the tangent **before** averaging. Bounding the loss relative to $\log\min(x,R)$ instead would charge a larger tail.

On one fixed row draw these two clipped packets independently. Use a minimum cut for $M_r$. Delete the endpoint occurrences billed by the cut, then the cheaper original endpoint for every remaining conflict. Counting prospective charges gives expected cost at most $R$ times the unary bill plus $R^2$ times the arc bill by independence. The remaining labels form one genuine old packet. Hence $a_1+a_2\le1+R^2M_r$. There are no equal labels since the two shores on each row are disjoint. Average the two tangent estimates and then the original row weights to get (38.16). Taking $R=\max(1,\tfrac12\log(4/d))$ proves (38.17).

**Unequal shore budgets.** There is also a rowwise version allowing arbitrary imbalance. Put $b_\nu=e^{-B(\nu)}\le1$. For $x>0$ the tangent at $b=b_\nu$ gives
$$
 b(1+\log x-\log b)\le\min(x,R)+e^{-R/b}x .
$$
For $x\le R$ use the ordinary tangent and for $x>R$ maximize $b(1+\log x-\log b)-e^{-R/b}x$ at $x=b e^{R/b}$. Its maximum is $R$. Averaging gives $a_\nu\ge b_\nu-e^{-R/b_\nu}$. Consequently
$$
 E_r M_r\ge R^{-2}E_r
 [b_{\sigma_r}+b_{\tau_r}-1-e^{-R/b_{\sigma_r}}-e^{-R/b_{\tau_r}}]_+ .
$$
In particular concentrated good rows can pay even when the overall mean budget exceeds $\log2$. These inequalities require the actual $\pi$, prior and row radii for each tested stock.

**Corollary 38.6 (PROVEN, mixed-price alternative).** Use the actual broad row set forced by §8. Discard rows where $s_r=\beta(S_r)<1/8$ or $t_r=\rho(T_r)<1/2$ among those with assigned conditional mass at least $1/4$. The lost row mass is negligible by the integrated cut cost. Normalize the remaining original row weights. Set
$$
 \sigma_r=\beta|_{S_r}/s_r,\qquad
 \tau_r=\rho|_{T_r}/t_r,\qquad w=v.
$$
Keep $\ell_z=u_z\rho_z/m_z$ from the **original** conditional before restriction. Let $M_r^{\rm mix}$ be the native flow using the additional denominator mark $\ell_z$. Its row mean is negligible by (38.11) divided by $s_rt_r$. Let $M_r^{>P}$ be the pure $v$-flow restricted to true nonedges with
$$
 \ell_z>P\max(v_b,v_z).
$$
For every $P\ge1$,
$$
 E_r M_r^{>P}\ \ge\
 \frac{d}{2\max(1,\tfrac12\log(4/d))^2}-P E_r M_r^{\rm mix}
 \qquad(d>0).                                                \tag{38.18}
$$
Indeed, split an optimal pure flow at that threshold. Scaling its complementary part by $1/P$ fits the mixed cap. Apply (38.17).

Thus a polynomially visible budget slack and a negligible mixed return force polynomial **actual negative flow** beyond every fixed polynomial price ratio. Restoring each row with multiplier $s_rt_r$ gives the original unnormalized bounds and a fixed fraction of this mass. Disintegrate over the original $b$ and restore the conditional common record, so both owned positive signs and the negative guard are literal. The missing cap is the full conditional arm. The second tariff can be paid while the first one fails.

There is a stronger structural conclusion under the same slack. For a fixed polynomial $P\ge1$, take any maximizing tail flow $F_r$ in (38.18). Its diagonal mark is $\ell_z$. On two records $(b,z),(b',z')$ the larger diagonal mark dominates the mixed denominator at either foreign entry since each diagonal already dominates its own two $v$ prices. On the surviving board the total mixed arc bill is $c_r$, given by (38.11) divided by $s_rt_r$. For any fixed polynomial $n$ sample actual tail records independently with probabilities $n F_r(b,z)/\ell_z$. These are at most $2n m_z/u_z=\mathrm{negl}$. Delete a cheaper endpoint of every selected pair of records having either foreign nonedge. The calculation (38.14)–(38.15) gives
$$
 \frac{\ell_z}{n}\Pr((b,z)\in\mathcal M_r)\le F_r(b,z),\qquad
 E_r E\sum_{(b,z)\in\mathcal M_r}\ell_z
 \ge n E_r M_r^{>P}-n^2 E_r c_r.                            \tag{38.19}
$$
These are now genuine induced negative cross matchings on a single $(a,x)$ at a time, with all off-diagonal cross pairs **positive**. A row is chosen with its actual weight. No off-diagonal assertion between rows is being made. The diagonal price excess, actual negative sign, conditional pins and almost all flow mass hold together. Since $\ell_z\le p^{O(1)}$ on these rows, a polynomial $d$ forces arbitrarily large polynomial-size such matchings on some actual rows. This addresses the single-sign limitation of (38.15) in this budget range.

**Remaining issue.** We have no proof of a universal upper bound below $\log2$ for $\mathcal B$ on those rows. Even with slack, a pure flow concentrated as in (38.18) can cost too much on the full-arm ledger. No fixed-$H$ argument here forbids all the arrays (38.19). In particular no $p$-scale price-tail estimate was applied to a superpolynomial auxiliary parameter.
