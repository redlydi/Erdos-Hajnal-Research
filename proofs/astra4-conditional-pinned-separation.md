# Pinned Strict Overlap. An exact one-bank separation test including all common donors

**PARTIAL.** This removes the restriction on the location of the common donor in the [transposed test](astra4-transposed-pinned-order.md). The criterion below is equivalent at polynomial scale to the original numerical [R35 (5)](astra-round35-strict-overlap-full-optimization.md). It allows one random set of physical donors shared globally by all plantings and all centers, and an arbitrary jointly distributed family of actual saturated packets. It gives a common deletion with a native bound on every other physical donor. A polynomial lower bound for the separation is still required.

## The separation test

Use the original history
$$
 h=(q,a,b,x),\qquad \rho(h)=\Pi(q,a,b)m_x .
$$
Here $q$ is the original planted label in $D'$, and $x$ is drawn independently from the whole original prior. Keep only $x\in D$ missing both markers, with any requested marker sign. Write $\rho$ also for this **unnormalized** restriction. In particular we do not impose $qx+$ or resample the two markers on an independently chosen rectangle. The quantity to be bounded is $j=\mathbb E_R[{\bf1}_{\rm sign}J]$.

Write $r_y=m_y/u_y$ on $D$. Order $a,b$ by the full finite mass of $V_i=D\cap N(x)\cap N(i)$ under $r$, as in the transposed test. Let $i=i(h)$ be the earlier marker and $k=k(h)$ the later one. For a history-independent random set $M\subseteq D$ use the event
$$
 \mathcal S(h,M)=\{\text{the bit }ky\text{ is nonconstant on }M\cap V_i\}.
$$
Empty and singleton restrictions never qualify. This is a two-label separation event inside one marked neighborhood. In particular its definition requires neither the opposite private donor nor a common donor in $D'$. Put $s(M)=\int\Pr[\mathcal S(h,M)]\,d\rho(h)$.

For every law with $\Pr(y\in M)\le C r_y$ for all $y$, $C\ge1$, one has
$$
                            j\ge (s(M)/C)^3 .                        \tag{5}
$$
There is one independent Bernoulli set $M_0$ with probabilities $r_y$ such that
$$
                            s(M_0)\ge (1-e^{-1})^2 j.                  \tag{6}
$$
The probabilities are legal by the old matched stable incidence law. One may adjoin to $M_0$ the portions in $D$ of any fixed number $l$ of saturated stable packets having the original matched marginals. They may be dependent on each other and on $M_0$, provided the joint experiment is independent of the history. The same lower bound holds and (5) holds with $C=1+l$. Thus imposing the presence of the two saturated packets of R103 in this global set is harmless. It does not impose any sampling freedom on the two pinned markers.

**Proof.** Write $c,d,f$ for the clips of $V_i\cap V_k,V_i\setminus V_k,V_k\setminus V_i$, respectively. The order gives $d\le f$ by subtracting the common *unclipped* mass. The original integrand on the restricted history is exactly $cdf$. A union bound in each of the two required pieces bounds the splitting probability by $C\min(c,d)$. Since $cdf\ge\min(c,d)^3$, Jensen on a measure of mass at most one proves (5). For $M_0$ the two disjoint pieces are hit independently at this fixed history. A piece of total mass $z$ is hit with probability at least $1-\exp(-z)\ge(1-e^{-1})\min(1,z)$. Now $cd\ge cdf$. Integration and monotonicity under adjoining labels finish (6). The third contribution is paid by order, which avoids the small-incidence hypothesis in [Astra-3 (10)](astra3-conditional-third-spoke.md) at the expense of the cubic comparison.

In particular the test need not use fresh sampling randomness for the different histories. A physical donor selected adversarially with no inclusion cap would give no such estimate.

## A common error certificate on all donors

Here is a deterministic equivalent. For a decision $\chi(h)\in\{0,1\}$ write
$$
 E_y(\chi)=\{h:y\in V_{i(h)},\ {\bf1}_{ky+}\ne \chi(h)\}.
$$
Define
$$
 \Delta=\min_{\chi,\mathcal H}
 \left(\rho(\mathcal H)+\sum_{y\in D}r_y\,\rho(E_y(\chi)\setminus\mathcal H)\right).
$$
The exceptional histories $\mathcal H$ are the same for all physical donors. Then
$$
       \Delta=\int\min(c,d)\,d\rho,\qquad
                 \Delta^3\le j\le\Delta .                            \tag{7}
$$
Indeed, for each history the three costs are one for deletion, the full mass of the ones for predicting zero, and the full mass of the zeros for predicting one. The cheaper choice can be made independently at every history after interchanging finite sums. The two bounds follow as above and from $cdf\le\min(c,d)$.

For $0<\delta<1$ there is consequently one set $Z\subset D$ and one minimizing decision and deletion with
$$
 \rho(\mathcal H)\le\Delta,\qquad
 \sum_{y\in Z}m_y/u_y\le\Delta/\delta,\qquad
 \rho(E_y(\chi)\setminus\mathcal H)\le\delta\quad(y\notin Z).              \tag{8}
$$
Take the exceptional donors by the last threshold. The cost of this *physical* deletion is native, even at arbitrarily small prices. For example, an original matched saturated stable packet avoids all of $Z$ with probability at least $1-\Delta/\delta$. On **every** pair $y,z$ outside $Z$, the measure of histories in which $y,z\in V_i$ and $k$ distinguishes them is at most $\Delta+2\delta$. There is no exceptional set of donor pairs left in this last assertion. For a set of $n$ such donors use $\Delta+n\delta$ by union on the single decision. The history measure remains $\rho$, including when the set of donors was chosen after the deletion. This does not allow choosing the set as a function of the sampled history without further payment.

## Which dependence on the pins is affordable

For actual laws built with the pins already exposed one can use the following sharper variant. Let $P$ be any measure on $(h,y,z)$ with $y,z\in V_i$ oriented so $ky+$ and $kz-$. Suppose
$$
 P_h\le C\rho,\qquad P_{hy}(h,y)\le C\rho(h)r_y,\qquad
 P_{hz}(h,z)\le C\rho(h)r_z.                                        \tag{9}
$$
Then $|P|\le C\Delta$ because the two oriented labels must draw from their respective pieces. For unoriented donors distinguished by $k$, use $2C$ instead, since the two single-donor bounds add. Conversely the maximum mass with the oriented bounds at $C=1$ is **exactly** $\Delta$. At each history take mass $\rho(h)\min(c,d)$ and draw from the two normalized restrictions of $r$ independently, skipping zero contributions. Each single-donor inequality follows by division by the mass of its own piece. No product ceiling on the two donors is necessary.

In particular it suffices to keep the $q$ label by disintegration *after* obtaining a law with (9) on $(x,a,b)$ under $m_x R(a,b)$ and its two single-donor extensions. Draw $q$ by the original posterior given $a,b$. Neither the event in (9) nor the ordering depends on $q$. This restores precisely the original joint budget, also when the common donor and the planting differ. The resulting sublaw need not have total mass one.

## Exact cost of the pins in the saturated packet experiment

Here is a second comparison with **linear** losses in the successful mass, now using all three words. Take independent saturated stable packets $K_1,K_2$ with the original matched marginals, and independently take the single Bernoulli set $M_0$ above. Use the same three random sets simultaneously for all $q,x$. Put $A_q=A\cap N(q)$, $B_q=B\cap N(q)$. Define $Z(q,x)$ as follows. In $K_1\cap A_q$ and $K_2\cap B_q$ count pairs with weights $u_a u_b$ for which $x\in X_{ab}$, the prescribed sign holds if required, and $M_0\cap N(x)$ meets **all three** actual donor words in $D$. Take $q\sim\nu$, $x\sim m$ independently, also independent of the sets. Then
$
 0\le Z\le 1,\qquad
 (1-e^{-1})^3 p^{-2(D_*+h_{\rm hit})} j\ \le\
                 \mathbb E Z\ \le\ j.                               \tag{10}
$
Here $h_{\rm hit}$ denotes the fiber exponent called $h$ in R35.

Indeed, conditional on $q,x,M_0$, the expected weight of each pair before the donor test is $m_a m_b$ on those fibers by independence of the two packets. This is precisely $\lambda_q(a)\kappa_q(b)m(A_q)m(B_q)$. Both fiber masses are between $p^{-(D_*+h_{\rm hit})}$ and one. For each fixed pair the word hits in the Bernoulli set are independent by disjointness. Each probability is between $1-e^{-1}$ times its clip and the clip, by the exponential and union bounds respectively. The bound by one on $Z$ is the product of the two original packet budgets. This proves (10).

Thus a polynomial fraction of the joint experiments with polynomial **weight** of admissible packet pairs inside the two prescribed fibers is necessary and sufficient. Indeed if $\mathbb E Z=w$ then $\Pr(Z\ge w/2)\ge w/2$, and the converse bound follows by integration. This uses no minimum atom assumption. A deterministic donor set found after exposing the pins would require the corresponding inclusion control. Equally, replacing $Z$ by the indicator that a single pair anywhere in the two packets works loses both the fiber support and the weight estimate.

## Audit of the transfer from the cited records

In the orientation of [R245 §1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/5bcf6c68f1e630b9ef90ea638882961dc115b860/proofs/dot3-round245-four-word-panels-with-arbitrary-ancient-ages.md), the displayed bounds for the free triplet and for one donor relative to $m_xm_am_b$ carry the factors $A/\max(u_a,u_b)$ and $A m_y/(u_a u_b)$. Even on bank pairs on which $R(a,b)$ dominates $m_am_b$ up to a fixed power, direct comparison with (9) still leaves $1/\max(u_a,u_b)$ and $u_y/(u_a u_b)$ respectively, as well as the need for positive mass on those pairs. The stated age order is on $m$, and does not give both required bounds on these ratios. This is a comparison of upper bounds, not a proof of impossibility of a better coupling.

The ordered upper-neighbor argument in [R120 CP06](https://github.com/redlydi/Erdos-Hajnal-Research/commit/074cead1df0bd5d444b07e41fd13ce20537c579c) requires actual coverage of later neighbors on a common support. In (8) the predicting bit is allowed to be zero, and is specified on $V_i$ only. The bicolored cover of [R103](https://github.com/redlydi/Erdos-Hajnal-Research/commit/d2339172f03225ef9954982320416f1739f6231f) assumes exact absence of crossings across all the relevant packet rows. A small $\Delta$ is weighted by the prescribed pair law and permits exceptional histories. No conversion of (8) into that exact absence has been used. R35 does not presently yield a proved polynomial lower bound for (7) here.
