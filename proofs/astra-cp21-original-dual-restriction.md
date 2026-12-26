# CP21. A separating R106 functional persists on narrow physical restrictions

**PARTIAL for Strict Overlap.** This is a one-way reduction from the full R35 optimizer with the *asymmetric* root cap of (106.5). It allows the private inventories, the two full counts and their smoothed order to be recomputed after the restriction. It also controls the genuine max-row radius on the support. No bound on the number of labels or on the largest inverse price is used.

## 1. Quantifiers

Use the original setup of [CP17](astra-cp17-root-order-cut.md). The root stock $U$ is disjoint from the allowed endpoints, $w=m(U)>0$. The marker priors $\alpha,\beta$ are fixed outside the mobile experiment. For each endpoint $x$ use an actual donor stock $S_x$ independent of $q$, with weights $m_i/u_i$ as in R203 CP04 §3. The four counts are those for $a$, for $b'$, for $a$ only, and for $b'$ only on $S_x$. Any fixed guard may still depend on $q,x,a,b'$. A root which is a common neighbor of both markers does not enter a private inventory. The smoothing bandwidth is $R=g/(16L)$.

Let $F(U_1,V_1,W)$ be the left side of (106.5), using $|U_1|+|V_1|+W=1$, $W\ge0$. This normalization loses no possible strict separation by homogeneity. We denote the corresponding reward by $c_{qx}$. In particular $0\le c_{qx}\le2L$. Use a single CP19 edge rounding with box factor $D_0\ge1$, posterior $Y$ and $f_i=Y_i/m_i$. Round separately inside $U$ and its complement so $Y(U)=w$ in every outcome.

On that outcome use the same graph with zero masses omitted for the mobile roles. Keep all original labels, tariffs, marker priors and sign tests as external data. Replace the three root capacities by
$$
 Y_q/w,\qquad Y_x,\qquad C Y_qY_x/u_q.
$$
Recompute each count with weights $Y_i/u_i$, both clipped inventories and the **whole** smoothed order with the old marker priors. Call the resulting support function $F_Y$. This is a trial network on the old graph; $Y$ is not assumed to be another optimum.

## 2. Absolute error, even with arbitrarily large full counts

Write $K=e^{-\xi}p^{-\xi}$. The R35 singleton estimate gives $u_i\ge K m_i^s$. For *any fixed subset* $T$ of labels,
$$
 E\left(\sum_{i\in T}\frac{Y_i-m_i}{u_i}\right)^2
 \le D_0\sum_i m_i^2/u_i^2\le D_0 K^{-2} M^{1-2s}=v^2.         \tag{21.1}
$$
Off-diagonal covariances are nonpositive by (19.2), and $E Y_i^2\le D_0 m_i^2$. No bound on $\sum m_i/u_i$ was used. This is valid for each of the four counts with $x,a,b'$ fixed.

For each $x$ the mean absolute error of each count under the marker product has expectation at most $v$. Clipping is 1-Lipschitz. For the smoothed CDF use the coupling of each old comparison marker to itself, with the same uniform noise on $[-R,R]$. If $l_x$ is the average, over the two marker priors with weights $1/2,1/2$, of the absolute errors of their full counts, the CDF changes uniformly by at most $l_x/(2R)$. Evaluating at the two new arguments costs additionally the sum of their absolute errors divided by $2R$. Thus the marker-product mean absolute error of the order difference is at most $2l_x/R$. The positive-part operation in (106.5) is 1-Lipschitz and each of its two factors is at most one. Since guards only discard terms, there is a nonnegative $E_x$ independent of $q$ and of the normalized functional with
$$
 |c^Y_{qx}-c_{qx}|\le E_x,\qquad E E_x\le L(2+4/R)v .
$$
For example use $L$ times the sum of the two product-averaged absolute private-count errors plus $4Ll_x/R$.

## 3. No optimization bias from the adapted root flow

For any fixed normalized functional choose an optimum $\Gamma^Y$ **after** observing the rounded data. Its average is feasible on the original network: row and column expectations are exact, and
$E(Y_qY_x)\le m_qm_x$ on every allowed pair since $q\ne x$. Hence
$$
 \boxed{\quad E F_Y(U_1,V_1,W)
       \le F(U_1,V_1,W)+D_0 L(2+4/R)v .\quad}                 \tag{21.2}
$$
Indeed the unperturbed reward applied to the average flow is at most $F$, and the perturbation costs at most $E\sum_x Y_x E_x$, bounded using $Y_x\le D_0m_x$. There is no sum of inverse prices across roots. No simultaneous choice of the same optimizer for different functionals is needed.

In particular, suppose the original normalized inequality fails by $\gamma>0$. Put $B=(U_1+V_1)g-Wb$, so $0<\gamma\le B\le1$. If the last error in (21.2) is at most $\gamma/4$, then
$$
 \Pr\{F_Y\le B-\gamma/2\}\ge\gamma/4 .
$$
Otherwise nonnegativity on the exceptional event and the strict lower bound on its complement would give a mean greater than $B-3\gamma/4$. The same functional therefore separates on an actual collection of narrow networks. This is a lower probability, not a simultaneous high-probability statement for all functionals.

## 4. The retained prior passes the original radius test

For $0<\epsilon\le1$ let $J=\{x:Y(N_+(x))>(1+\epsilon)/p\}$, using sparse open rows in the original graph. By (19.2), $\operatorname{Var}Y(N_+(x))\le D_0M/p$; the mean is at most $1/p$. Thus $E Y(J)\le D_0^2 M p/\epsilon^2$. Moreover for $\pi_x=p m_x\theta_x$ the original stationary activity law,
$$
 E\Big(\sum f_x\pi_x-1\Big)^2\le D_0\max_x\pi_x\le D_0 pM.
$$
The first inequality again uses the covariance sign, and $0\le\theta_x\le1$ gives the second. With probability at least $1-D_0^2 M p/\epsilon^3-D_0pM/\epsilon^2$ both $Y(J)\le\epsilon$ and $|\sum f_x\pi_x-1|\le\epsilon$ hold. To bound activity lost on trimming use $\sum_{x\in J} f_x\pi_x\le p Y(J)$.

For $\epsilon<1/2$ and $D_0 M\le1/p$, let $\nu=Y|_{V\setminus J}/(1-Y(J))$ on such an outcome. Its original R35 radius is at most $(1+\epsilon)/(p(1-\epsilon))$, and its KL cost is at most $\log(D_0/(1-\epsilon))$. Therefore the total optimized two-price log gain $G(\nu)$ obeys
$$
 G(\nu)+\eta 1_{\{\mathrm{supp}\,\nu\ne V\}}
 \le s\log\frac{D_0}{1-\epsilon}
 +\xi\log\frac{1+\epsilon}{1-\epsilon}
 +\xi(1+p)\epsilon .                                         \tag{21.3}
$$
This is (2) of R35 on the actual trimmed support. If network vertices and donors in $J$ are also discarded, root capacities can be kept **unnormalized** at their remaining values. However the error of the recomputed counts must be controlled as well. For any further deletion based on the realized $Y$, small $Y$-mass alone does not bound its inverse-price load. The next paragraph specifies the scope of the comparison.

For each fixed $x$, the row sum has the exponential moment upper bound of a sum of independent Bernoulli variables of sizes $D_0 m_i$ and probabilities $1/D_0$: bound each exponential on its box by the endpoint chord and expand the product with nonnegative coefficients using (19.2). This yields
$$
 \Pr(x\in J)\le \exp[-\epsilon^2/(3pD_0M)]
$$
by $\log(1+z)\le z$ and the usual optimized exponential parameter $\log(1+\epsilon)/(D_0 M)$. This controls old mass but not a sum over arbitrarily many inverse prices. We therefore use (21.2) on $Y$ **before** the trim, and (21.3) on the linked trial $\nu$. The comparison does not assert that a clipped deficit is monotone under removing donors whose two full orders may change.

For a concrete regime take $D_0=M^{-1/8}$ and all $L,1/g,1/\gamma,1/\epsilon$ polynomial in $p$, with $\epsilon=o(1/p)$. The error and the bad probability are then smaller than any fixed power of $1/p$. The stock before trimming has width at most $1/D_0+2 K^{-1}M^{1-s}$ by the two-cell version of CP20, since any stable set has this mass bound without the factor two. Thus there is a single outcome satisfying both the deficit and the linked gain estimate. The smaller choice $D_0=p^{B_0\xi/s}$ for fixed $B_0>0$ makes the leading gain cost in (21.3) at most $B_0\xi\log p+o(1)$ as well.

## 5. All further physical deletions at once, without a lower bound on the separating gap

There is a way around the preceding order difficulty when only polynomial success matters. Use the auxiliary reward $H_{qx}=E_{\alpha\beta}1_G\min(A,B)$ of CP17 and its root optimum $F(H)$. By choosing identical arms of mass $g$, failure of (106.5) implies $F(H)<g/L$, regardless of how small the strict gap was. Repeating (21.2) with the minimum, which is Lipschitz in the sum norm, gives
$$
 E F_Y(H^Y)\le F(H)+2D_0v.                                  \tag{21.4}
$$
Now allow **any further deletion** of mobile labels or donors on a realized outcome, keeping unnormalized remaining capacities and weights, the original private tests and only removing eligible records. Every such trimmed minimum-reward optimum is at most $F_Y(H^Y)$, even if the order changes arbitrarily. This crucially uses private counts, not a difference of full counts with a changing reference.

Suppose some such restricted network satisfies (106.5) with parameters $g_1,L_1,b_1$ satisfying $0\le b_1\le g_1^2/(32L_1)$, $0<g_1\le1$, $L_1\ge1$. Use its own recomputed order with bandwidth $g_1/(16L_1)$. By (106.4) and R203 (203.13) its minimum-reward optimum is at least $g_1^3/(544L_1^3)$. Indeed extend its root sublaw of mass at most one by a dummy history of zero inventories and no eligible records. The marker product comparison is now a probability, the same arm laws satisfy (203.12), and the clipped product is bounded by the minimum. The dummy adds zero to the bias. Thus
$$
 \Pr\{\text{some such trim succeeds at }g_1,L_1,b_1\}
 \le \frac{544 L_1^3}{g_1^3}\left(g/L+2D_0v\right).          \tag{21.5}
$$
This applies to the actual high-row trim $J$ of §4. If renormalizing after the trim, let $h=1-Y(J)$ and $w'=Y(U\setminus J)>0$. A root law with normalized row, column and arc caps converts to unnormalized caps by multiplying by $\min(w'/w,h,h^2)$. Private clipped inventories dominate $h$ times the normalized ones. Hence the lower bound on the unnormalized minimum-reward optimum only loses $h\min(w'/w,h,h^2)$. For $\epsilon=o(w)$ this is $1-o(1)$ on the good outcomes. The order used to deduce the lower bound is the one **before** this rescaling. No order invariance is assumed.

Consequently, given polynomial parameters for a proposed restricted success, one may take $g/L$ smaller by a sufficiently large fixed power of $p$ in the original problem. A failure at that scale rules out restricted success with high probability simultaneously for the permitted trims. A success with inverse-polynomial probability on those trials instead yields an original identical-arm solution at a possibly smaller polynomial scale. This reduction requires no quantitative margin of separation.

## Boundary

The missing step is forcing a strict contrary lower estimate on those restricted networks from (21.3) or another original comparison. The restriction need not remove a separated branch. The transfer pertains to the literal root and private tests with marker priors held fixed. No inference is made from unconnected one-arm laws.
