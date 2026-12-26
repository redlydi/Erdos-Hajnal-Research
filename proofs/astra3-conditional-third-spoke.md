# Strict Overlap III. Paying the third spoke by averaging two realizations of one marker

**PARTIAL.** This argument works at every parameter depth, directly for the numerical [R35 §1](astra-round35-strict-overlap-full-optimization.md) integral. It gives a different way of using donors outside the initial common bank. The trace separation needed in (11) has not been forced. No additional copy input is used.

## The exact conditional comparison

Use the original pair law $R$. Write $R_B$ for its second marginal and $\lambda_b$ for its actual first conditional given $b$, ignoring zero rows. The same calculation works on a sign event by conditioning $R$ on it throughout and restoring its probability. For $x\in D$, $xb-$ write $\zeta_x(y)=m_y{\bf1}_{xy+}/u_y$ on $D$. For fixed $0<e<1$ put
$$
 W_b=\{y\in D:\lambda_b(N(y))\le e\},\qquad
 C_{xb}=W_b\cap N(b),\qquad L_{xb}=\zeta_x(C_{xb}).
$$
Allow any further restrictions of $C_{xb}$ depending on $x,b$ but common to the first-marker row. For $ax-$ set
$$
 G_a=\min(1,\zeta_x(C_{xb}\cap N(a))),\qquad
 H_a=\min(1,\zeta_x(N(a)\setminus N(b))),\qquad
 T_{xb}=\sum_{a:ax-}\lambda_b(a)G_aH_a.
$$
Write $j_{xb}$ for the conditional original product of the three clips averaged over $a$, with the same $ax-$ restriction. Set both quantities to zero if $xb+$. Then
$$
                      j_{xb}\ \ge\ (T_{xb}-e)_+.                \tag{10}
$$
This drops the need to construct a $01$ donor in a two-spoke lower bound. The factor in front of $T_{xb}$ is one, with **no** division by an atom or by the probability of hitting a marker.

Indeed, abbreviate $L=L_{xb}$. If $L\le1$, then $T_{xb}\le\sum_{y\in C_{xb}}\zeta_x(y)\lambda_b(N(y))\le eL$. If $L>1$, the normalized measure $\zeta_x|C_{xb}/L$ has mass one and is dominated by the native row. Its mass outside $N(a)$ is bounded by the true $01$ clip. The actual $11$ clip dominates $G_a$. Thus
$$
 j_{xb}\ge T_{xb}-
 \sum_{a:ax-}\lambda_b(a)G_a H_a\frac{\zeta_x(C_{xb}\cap N(a))}{L}
 \ge T_{xb}-e .
$$
No conditional independence of $a,b$ is used. All three words are distinct. The planted label defining the input law may be different from the donor counted by $G_a$, as permitted in R35 (5).

In particular, one can also use unrestricted $11$ in $T_{xb}$ on the subset of rows where $L_{xb}\ge1$, with the very same lower bound (use the normalized measure only for $01$). The restriction matters on the other rows.

## A consequence with a single marker prior and no root allocation

Take a CP39 rectangle $A_0,B_0,U$ of root precision $\epsilon_0<1/2$ and let $\tau,\sigma$ denote the two **marker** priors. The product $\tau\otimes\sigma$ is dominated by $R/c$, with
$$
 c=(1-2\epsilon_0)m_A(A_0)m_B(B_0)m_{D'}(U)
$$
by the two root error bounds. Consequently (10) can be used under this product, with $\lambda_b=\tau$. Use the actual signed integral on the left if desired, subtracting the product mass of wrong marker signs inside the lower bound. Take $W=\{y\in D:\tau(N(y))\le e\}$. In particular $W$ need not be a subset of the root receiving set.

At each $x\in D,a\in A_0$ with $ax-$ choose **any** two subprobabilities $F_{xa},P_{xa}$ supported on $W\cap N(a)\cap N(x)$ and dominated by $\zeta_x$. They are chosen without observing the second marker. Set both zero for $ax+$. Define
$$
 D_x(y,z)=\sigma((N(y)\mathbin{\triangle}N(z))\setminus N(x)).
$$
The following inequality involves only one marker on the two arms and the ordinary trace distance to the other bank:
$$
 \boxed{\quad
 \mathbb E_R J\ \ge\
 c\left[\frac12\sum_{x\in D,a}m_x\tau_a
        \sum_{y,z} F_{xa}(y)P_{xa}(z)D_x(y,z)-e\right]_+ .
 \quad}                                                       \tag{11}
$$
For each $b$ missing $x$, take $C_{xb}=W\cap N(b)$. The product of the $F$ mass inside $N(b)$ and $P$ mass outside is bounded by $G_a H_a$. The same holds with the two laws exchanged. Average these two orientations, integrate over $b$ and apply (10). This proves (11). The signs are measured on the very same two physical donors. A diagonal $y=z$ has zero trace distance.

For example, an actual directed marker allocation $P_y(a)$ on $W$, supported on $ay+$, with $P_y(a)\le\tau_a/u_y$ and $\sum_y m_y P_y(a)\le\tau_a$ gives
$$
 F_{xa}(y)=P_{xa}(y)={\bf1}_{ax-,xy+}\,m_yP_y(a)/\tau_a
$$
on positive entries, using only $ay+$. Thus (11) applies even at arbitrarily small prices, without the second inverse price in an incident-path multiplication. In this example the double integral in (11) before its factor $1/2$ equals
$$
 \sum_{a,y,z}\frac{m_y m_z P_y(a)P_z(a)}{\tau_a}
 \sum_{b\in N(y)\triangle N(z)}\sigma_b\,
 m\big((D\cap N(y)\cap N(z))\setminus (N(a)\cup N(b))\big).        \tag{12}
$$
This follows by exchanging the finite sums. In (12) one may restrict $y,z$ to any two respective stocks by choosing the two allocations separately. The shared first marker is essential.

If $e=p^{-D_1}$ for fixed $D_1$ and the original integral is smaller than every inverse power, (11) forces the displayed double integral to be at most $2p^{-D_1}+o(p^{-D_1})$ for **every** such choice on that rectangle. On a stock supporting a directed allocation of rate $\ell$, one can check that the underlying pair sampling itself is substantial. If $S\subseteq W$ is such a stock of mass $w\ge p^{-d}$ for fixed $d$ and $e\le \ell(w/2)^{2+s/\xi}/(2\exp(1)p)$, then
$$
 \sum_{x\in S,a}m_x\tau_a |F_{xa}|^2
   \ \ge\ \frac{1}{w}
      \left(\frac{\ell(w/2)^{2+s/\xi}}{2\exp(1)p}\right)^2 .       \tag{13}
$$
Indeed use this allocation restricted to $S$. Before removing $ax+$ the first moment on $S$ is at least $\ell(w/2)^{2+s/\xi}/(\exp(1)p)$ by R35 (20). The removal costs at most $we$ since $|F_{xa}|\le1$ before the test and $x\in W$. Apply Cauchy. The letter $e$ in this note is a threshold, not the exponential constant.

**Audit.** The nontrivial issue in (11)–(13) is separation of two donors under the very same conditional law. The lower bound (13) on total paired mass does not lower-bound (12). For instance if all donors used at each fixed $a$ have identical $B_0$ traces, then (12) vanishes irrespective of (13). This observation is about the inequality only and does not exhibit a full R35 optimizer. Neither the original proper-support comparisons nor the copy bound have been shown here to rule out small trace variation on all the relevant stocks. Consequently (10)–(13) do not establish unconditional Strict Overlap.
