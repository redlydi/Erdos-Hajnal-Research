# CP03. What the original history and both private paths still miss

**PARTIAL.** This note gives a quantitative consequence of [CP01](astra2-cp01-three-receiver-visibility-and-dark-cut.md) and [CP02](astra2-cp02-two-private-paths-and-numerical-clipping.md) for the actual [R35](astra-round35-strict-overlap-full-optimization.md) optimizer. It then tests the converse from the all-face interface to the numerical integral. The converse fails even with exact planting, actual signs and both saturated fixed-prior laws. The diagnostic family is expressly excluded by the proper-support condition. It is not a counterexample to R35 Strict Overlap.

## 1. An explicit range and the forced low-price triple

Suppose
$$
 \limsup t\xi\log p<\log 2.
 \tag{9}
$$
This permits $t^2\log p$ bounded away from zero. Use the symmetric marker version of CP01 from CP02 §2. For every fixed $d\ge 50$, choose the rectangle with the stated precision before taking any bands. The two sets $T,W$ at the end of CP01 each satisfy
$$
 t\log(1/m(S))\le t(\xi+C_ds)\log p + O_d(t\log\log p+t)
                         \le t\xi\log p+o(1).
$$
Indeed their sizes are at least constant fractions of one of the three hot masses divided by $(1+d\log p)^2$. Each hot mass is at least a constant times $Kp^{-C_ds}$ by the actual cold-packet argument. Since $t/\xi\to1$ and $s/\xi\to0$, (9) makes both error terms tend to zero. Consequently the two available flat stable incomes exceed $1/2+\delta$ for a fixed $\delta>0$. This proof does not replace $p$ or the coefficient of the logarithmic radius.

On superpolynomial failure the visible outcome contradicts CP01 (2), since $\alpha_u(T)\ge b_T$. In the dark outcome there is a real coupling of mass at least $2\delta$ from $T$ to $W$ by CP02 (4), and hence of $x,y,a$ by adjoining the hot kernel on $W$. Every such coupling, with the caps in that formula, satisfies
$$
 \Pr_{\rm sub}\{\max(u_x,u_y,u_a)\ge p^{-d/3}\}
 \le 2p^{-2d/3+10}/m(W).
 \tag{10}
$$
Here $\Pr_{\rm sub}$ denotes unnormalized mass. For $x,y$ this is CP02 §4 with $h=p^{-d/3}$. For $a$ the bound $c_i\le1/(\ell m(W)u_a)$ on used entries gives $c_i\le p^{d/3+10}/m(W)$ there. Divide by the actual two-cap cost and use CP01 (3) for its $p^{-d}$ upper bound. This proves (10) before any choice of price bins or lower atom cutoff. The edges $ay,xy$ are genuine. This auxiliary triple by itself does not impose $ax-$.

One can also pre-restrict the root-hot set to any fixed-fraction substock in CP01. Thus for every fixed $D$ and $d>3D+50$ on a failure sequence, the fraction of $H_Q$ with $u_x\ge p^{-D}$ tends to zero. Otherwise the construction on such a fixed-fraction substock contradicts (10). The conclusion concerns the chosen high-precision rectangle. It does not say all hot sets for all choices of rectangles are identical.

### Consequence on the original planted law

Under (9), if for some fixed $D,E$ the original planted probability of $u_a,u_b\ge p^{-D}$ and the required sign is at least $p^{-E}$, numerical Strict Overlap holds for that sign. Indeed extract the initial CP39 rectangle from the stock restricted to these marker domains. The copy/extraction input applies because the original law is polynomially dominated by the ordinary product, and the restriction has polynomial probability. Take $d>3D+50$. On both symmetric hot sets, $d_i(y)\ge\ell p^{-D}$ by the hot row cap and the lower bound on all participating marker prices. Thus both coordinates are listed and CP01 (2) contradicts failure. All comparisons are to the unconditioned original planting. With no sign requested, take the more frequent sign on this event.

Equivalently, on superpolynomial failure in (9), for every fixed $D$ the original probability that **both** marker prices exceed the cutoff is superpolynomially small. If $f_i(q)$ is the fraction of the original positive $i$-fiber with price at least $p^{-D}$, then the expectation of $f_A(q)f_B(q)$ under the true planting root law is superpolynomially small, by its actual conditional product formula (no sign requirement). No one named bank need be the smaller one for all $q$. This quantifier cannot be reversed.

### Sharper alternative at arbitrary parameter depth

The actual conditional radii can replace (9) in the following **necessary dichotomy**. This uses the capped incidence argument in [Dot-1 R117 CP03 §3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/f5ad7f28c485c1acdcd8bdc2cc27a79cea5b361e/proofs/dot1-round117-checkpoint03-impurity-flow-and-mixed-root-scalar-rank-entropy.md), retaining the activity and clique terms before taking any averages. For the CP01 output $S=T,W$ put $\nu_S=m_S$, let $G_v(S)$ be the optimum one-sign clique log gain at this conditional prior, and set
$
 B_S=s\log(1/m(S))+\xi\log(p y_S(\nu_S))
       +\xi(1-p\mathbb E_{\nu_S}\theta)-\eta-G_v(S).
$
All terms are for the original optimizer. With $R_c=p$, either
$
 e^{-B_T-1/R_c}+e^{-B_W-1/R_c}\le
     \alpha_u(T\cup W)+o(1),                                  \tag{11}
$
or the dark alternative admits actual transport of mass at least the excess over $\alpha_u(T\cup W)$ in (11), with the upper bound in (10) enlarged by a factor $R_c^2$. More precisely the visible alternative always satisfies (11) with error $R_c^2 p^{-d}/m(W)$, and the dark transport statement holds for every positive excess. Thus any uniform positive excess forces low-price triples even if (9) fails.

Indeed R35 (2) gives $G_u(S)\le B_S$. Its finite dual produces a real old stable incidence $r$ with $D(\nu_S\Vert r)=G_u(S)$. Thin at $R_c\nu_S$. The log of the resulting mass is at least
$\int\log(r/\nu_S)\,d\nu_S-\int\log^+(r/(R_c\nu_S))\,d\nu_S\ge-B_S-1/R_c$,
by Jensen and $|r|\le1$. Use the nonflat form of (4) on the two thinned packets, obtaining edge ceiling $R_c^2\mu_T(x)\mu_W(y)/\max(u_x,u_y)$. This proves the visible estimate by summing (1).

For the dark case use the resulting transport divided at $x$ by $\mu_T(x)$, giving rows of mass at most $R_c$. On an entry with $u_a\ge h$ the two ratios in CP02 (7) are at most $R_c/(\ell h)$ and $R_c^2/(\ell m(W)h)$ respectively, using the symmetric marker tariff and the displayed edge ceiling. Divide these entries by the latter bound, use (3), and integrate against $\mu_T$. The edges with $\max(u_x,u_y)\ge h$ have mass at most $R_c^2p^{-d}/(\ell m(W)h)$ by the other half of (3). Set $h=p^{-d/3}$. This proves the claim without any assertion about legality of unrelated projections.

In particular, unless there is such transport of mass bounded away from zero, at least one of the two proper supports must satisfy $B_S\ge\log 2-o(1)$ along a subsequence where the positive excess tends to zero. This is a joint restriction on its actual radius, activity, stable and clique prices. It is not guaranteed to fail by $\xi,s\to0$, since $\log p$ can be much larger than $1/\xi^2$.

## 2. A stress test for a purported implication from the exact history to numerical overlap

Here we test only the proposed inference from the path and projection estimates. Put $P$ a large power of two, $N=2^{\lceil(\log P)^3\rceil}$, $L=2^{\lceil(\log P)^6\rceil}$. The following labels are initially macro vertices of a bipartite graph. Indices $i,j$ are taken modulo $N$ and $l$ runs over $P$ values.

* The left shore has $X_{lij}$, one per triple, and $N$ vertices in each $A_i$ and each $B_j$.
* The right shore has $Y_{lij}$, one per triple, and $2N^2/P$ vertices in each $Q_l$.
* All $Q$ see all $A,B$. Each $Q_l$ sees all $X$ of index $l$. A vertex $Y_{lij}$ sees all $A_i,B_j$. Each $X_{lij}$ sees $Y_{li,j+1}$ and $Y_{l,i+1,j}$. There are no other macro edges.

Both shores have $n=(P+2)N^2$ vertices. There is a perfect matching using one shifted $X,Y$ permutation and a bijection from $A\cup B$ to $Q$.

Substitute the same vertex-transitive graph $C$ of order $L$ into each macro vertex, using the literal cross bits. We use $C$ with both homogeneous numbers at most $O((\log L)^3)$. For completeness, on the binary vector space of size $L$ choose the adjacency of each nonzero difference by an independent fair coin. A set of $k$ points with distinct unordered pair differences is homogeneous with probability $2^{1-\binom{k}{2}}$. A union bound over $L^k$ choices excludes such homogeneous sets for some outcome at $k=\lceil4\log_2 L\rceil+2$. From any set of more than $k+k^3$ points one can greedily choose $k$ with distinct pair differences, since each step excludes the earlier points and at most $k^3$ sums of three earlier points. Translations preserve edges. Write $\alpha_C,\omega_C$ for its homogeneous numbers.

Use the actual uniform probability and constant prices
$$
 m=1/(2nL),\qquad u=1/(n\alpha_C),\qquad v=1/(2\omega_C).
$$
The macro independence number is $n$ by the matching and the clique number is two. Thus both prices are feasible and tight. A random shore with a uniformly translated maximum stable set in each selected fiber gives weighted incidence $m$. A uniformly chosen edge of the fixed matching with uniformly translated maximum cliques at its two ends gives weighted incidence $m$ as well. This proves fixed-prior optimality directly by the tangent bound for log.

The radius has $p\asymp P$ since a $Q$ vertex has $3N^2$ macro neighbors, all other degrees are $O(N^2)$ and the internal contribution is at most one macro atom. Use $s=1/\log P,\ \xi=1/(2\sqrt{\log P})$. Then $t\xi\log p\to 1/4$. We have the tiny-atom hierarchy, $uv\ge K m^s$, and positive score since $s\log(2nL)$ has order $(\log P)^5$ whereas $-\log(uv)=O((\log P)^3)$. These facts alone do not ensure the full optimization.

Let $D=X\cup Y\cup Q$, $D'=Q$, and take exactly the indicated $A,B$ as marker banks. The root hits both whole banks. The complement of $D$ and all three planting domains have the required scales. Choose $l,i,j$ independently uniformly, $x$ uniformly in $X_{lij}$, $q$ uniformly in $Q_l$, $a,b$ uniformly in $A_i,B_j$, and $y,z$ uniformly in the two displayed shifted $Y$ fibers respectively. All label draws within the indicated domains are independent. This is a true six-role law satisfying every required bit, including $ab-$. Its full $(a,b,q)$ projection is **exactly** the original $\Pi$. The two donors and the center each have ordinary uniform conditional-bank marginals. Every nonempty face of $k$ roles is bounded by $L^{-k}\le m^{k(1-s)}$ eventually since $L^s\gg(2n)^{1-s}$. Thus even the coefficient-one atom-power bounds hold simultaneously.

This law actually uses native edges of the kind in CP02. Put $b=PN^2/n$. The $X$ and $Y$ stocks each have flat stable income $b$ by the translated stable sets in all their fibers, and $\alpha_u(X\cup Y)=b$ by the matching. For either shift the uniform shifted pair law times $b$ satisfies (4): its mass at a fixed pair is $1/(nL^2)$ on its support, while the entry ceiling is $\alpha_C/(nL^2)$. The $Y$ to marker conditionals have density $N$ against their priors and the root conditional has density $P$, both below the native ceilings. Their integrated caps hold by uniformity, even at rate one. We may use the same donor domain on the two arms here because the two chosen shifts are different and the actual sign checks hold. This example tests the path bounds directly.

Yet for **each** planted $a\in A_i,b\in B_j$, an eligible center must be in $X$. Every $Q$ sees both markers. A $Y$ missing both sees no private donor in $D$, since its only neighbors there are in $X$ or its very own fiber. At $X_{li'j'}$ only the two shifted $Y$ vertices can supply the private donors. Its own fiber has word $00$ and $Q_l$ has word $11$. The possible ordered marker indices are therefore $(i',j')$ or $(i'+1,j'+1)$. In particular
$$
                  J(a,b)\le 2m(X)/N^2=p^{-\omega(1)}.
$$
The history is correct and the center marginal is diffuse. What fails is diffuseness **conditional on the same markers**. The first ratio in CP02 (7) for each shifted arm is $N$.

### Why the test is excluded by R35

For example, on the proper support $A$ the actual old ranks are $\alpha_u(A)=N^2/n$ and $\omega_v(A)=1/2$. Their product is $1/(2(P+2))$, while $K m(A)^s=P^{-o(1)}$. This violates R35 (3). There is also no stabilized absence input claimed here. The example establishes only that one cannot infer the numerical integral from an AP law, both saturated fixed-prior laws, a point floor and the exact joint history. It cannot settle the full question negatively.

## 3. Exact remaining work

On the original optimizer, CP01 needs to exclude the following alternatives or to bypass their selected witnesses by a successful law elsewhere.

* In the visible branch, $T\subset H_Q$ and a disjoint donor stock $W$ have $n(x,W)<p^{-d}$ throughout $T$ with both widths at least the CP01 hot scale up to the logarithmic factors. Formula (2) rules this out under (9). The old rank sum can be too small beyond (9).
* In the dark branch, $T$ misses its direct marker delivery and has small clipped inventory (3) on the opposite hot stock $W$. Under (9) the true matched paths must obey (10). The full comparison for arbitrary induced supports has not been used to exclude concentration at all three low prices. In the lower income range even the forced matching mass may vanish.

The input needed is a theorem turning the original comparisons and stabilized copy hypothesis into exclusion of these cuts on failure, or a numerical activation on another choice of the same planted banks. The separate simultaneous-path construction cannot pay the center by its AP marginal. There is no unconditional closure here.
