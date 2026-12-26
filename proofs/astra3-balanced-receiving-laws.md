# Strict Overlap I. Balanced contact on all three original receiving sets

**PARTIAL for [R35 (5)](astra-round35-strict-overlap-full-optimization.md).** We work on the original LOG maximizer. In the range $\limsup t\xi\log p<\log 2$, both private paths can simultaneously preserve $1-o(1)$ of each of the three receiving distributions, even when the sum of the two lower bounds from [Astra-2 CP02 (4)](astra2-cp02-two-private-paths-and-numerical-clipping.md) is below the cost of one common center. More generally the result has a test on every cut with the actual priors. We also obtain a pointwise version on the middle labels. It is important to distinguish the two incident caps from the numerical clip in (5).

The inputs are R35 §§1,4, [CP39](astra-cp39-directed-three-bank-deliveries.md) and [Astra-2 CP01](astra2-cp01-three-receiver-visibility-and-dark-cut.md). The branch starts from Astra-2 02ce0183. All neighborhoods are open in the sparse sign. Write $\mu_S=m|S/m(S)$ and $\alpha$ for the old stable rank. All measures are finite.

## From a lower bound on every cut to balanced contact

Let $X,W$ be disjoint, $\nu,\rho$ any probabilities on them. On the actual positive edges put

$$
 c(x,y)=\nu_x\rho_y/\max(u_x,u_y).
$$

For $0<z<1$ and $0<h\le1$ assume that on **every** $S\subseteq X,F\subseteq W$ with $a=\nu(S), b=\rho(F), a+b>1+z$, there are laws of stable sets in $S,F$ with old weighted inclusion vectors at most $\nu|S/a,\rho|F/b$, respectively, whose mean weights sum to at least $\alpha(S\cup F)+h$. Then there is a positive-edge measure $g$ of mass at least $1-z$ such that

$$
 g_X\le\nu,\qquad g_W\le\rho,\qquad g(x,y)\le h^{-1} c(x,y).                  \tag{1}
$$

In fact draw the two sets independently and delete a cheaper endpoint on every conflict. The expected cost before deduplication is at most $c(S,F)/(ab)$. Hence $c(S,F)\ge hab$. In the network with the two indicated unary capacities and interposed arc bounds $c/h$, the cut leaving $S$ on the source side and $F$ on the sink side has cost $2-a-b+c(S,F)/h$. This is at least $1-z$ in the untested range and at least $2-a-b+ab\ge1$ otherwise. Finite max-flow min-cut proves (1). In particular there is **no factor depending on $z$ in the arc inflation**.

For the conditional original probabilities one may use
$$
 B(U)=(1-t)e^{-\xi}m(U)^t
$$
as the two mean weights on the cut. For completeness, R35 (3) and $py_J\le 1/m(J)$ give $\alpha(J)\ge e^{-\xi}m(J)^t$. For a nonnegative test $f$ on $U$ with maximum stable $uf$-weight $R$, the fraction with $f\ge r$ is at most $\min(1,(R/(r e^{-\xi}m(U)^t))^{1/t})$. Integrating gives $R\ge B(U)\mu_U(f)$. Separation from the downward closed hull of old stable incidence vectors proves the assertion. This proof includes nonuniform atoms.

Thus it suffices to have
$$
 \min\{B(X)+z^t B(W),\ z^t B(X)+B(W)\}\ge1+h.                  \tag{2}
$$
Indeed the concave function $a^t B(X)+b^t B(W)$ takes its minimum on $a+b\ge1+z$ at one of the two indicated corners. Even for a fixed positive $t$, this permits an exponentially small relative loss on one side of the cut while the other side pays its full income. If (1) fails, the same network produces actual subsets with $a+b>1+z$ and
$$
 B(S)+B(F)<\alpha(S\cup F)+h(a+b-1-z)/(ab).
$$
Here $a,b$ refer to the conditional original priors. This follows from the same deletion estimate on the deficient cut. No sufficiency of the converse is asserted.

## Simultaneous application on the prescribed banks

Choose the CP39 rectangle $A_0,B_0,U$ with priors $\tau_A,\tau_B,\sigma$ at any fixed sufficient power precision. Use the actual root delivery and the symmetric marker deliveries of Astra-2 CP02 §2 at rate $\ell=p^{-10}$. Thus at a completed $y$,
$$
 |P^i_y|=\ell,\qquad P^i_y(a)\le\tau_i(a)/\max(u_a,u_y),\qquad
 \sum_y m_y P^i_y(a)\le\tau_i(a).
$$
The root row $Q_x$ has mass $\ell$, cap $\sigma_q/u_q$ and integrated cap $\sigma_q$. The completed sets $H_Q,H_A,H_B$ each have mass at least $Kp^{-Cs}/4$ eventually for fixed $C$ depending on the rectangle. Indeed the final residual source trim in each direction keeps at least half the source. It supports a stable packet with old weighted inclusion $(1-s)K m(\text{trim})^s$ times its conditional prior by the preceding separation argument with the other R35 floor. On the cold set, combine this packet with an actual maximizing stable set, deleting cheaper endpoints on the symmetric sides and hit receiver labels on the root side. The final trim bounds the expected debit by $4\ell$ times the cold rank. The cold rank is at least its original mass by restriction of the matched stable law. The omitted $D^c\cup U$ costs $O(p^{-c}+1/p)$. This proves the claimed width on increasing $C$ by a fixed constant if necessary.

Let $T\subseteq H_Q$, $W_i\subseteq H_i$ be any subsources, all of width at least $Kp^{-Cs}/(1+\log p)^C$ with fixed $C$, allowing another increase in $C$. Require $T$ disjoint from each $W_i$, which can be arranged by independent coloring if needed at a constant width cost, since the variance of a retained mass is at most $M$ times its starting mass. Put $D_0=\limsup t\xi\log p$. If $D_0<\log2$, choose constants $\gamma,h>0$ with
$$
 e^{-D_0}(1+e^{-\gamma})>1+2h .
$$
Each of the three $B$ values is at least $e^{-D_0}-o(1)$ since $s/\xi\to0$, $t\asymp\xi$, $t\log\log p=o(1)$ in this range. Therefore (2) holds with $z=e^{-\gamma/t}$. The construction otherwise works under the actual cut test without the bound on $D_0$.

For the two measures of (1) write $k_{ix}(y)=g_i(x,y)/\mu_T(x)$. Take the product at the **same** $x$,
$$
 \mu_T(x)\frac{Q_x(q)}{\ell}
 \ k_{Ax}(y)\frac{P^A_y(a)}{\ell}
 \ k_{Bx}(w)\frac{P^B_w(b)}{\ell}.                              \tag{3}
$$
Its mass is at least $1-2z$ since the two $k$ row masses are in $[0,1]$ with means at least $1-z$. Its three receiving projections are dominated by $\mu_T,\mu_{W_A},\mu_{W_B}$. Each has deficiency at most $2z$ in total mass. The five positive incidences $qx,xy,ay,xw,bw$ hold identically. The coefficient in each incident symmetric cap relative to the product of receiving priors is at most $1/h$. The marker kernels and root retain their stated directed bounds before division by $\ell$.

There is also a pointwise consequence. For any one $W$ and $0<r<h$, all but $\mu_T$-mass $z$ of $x$ satisfy
$$
 \sum_{y\in N(x)\cap W}\frac{\mu_W(y)}{\max(u_x,u_y)}\ge r.
$$
Otherwise apply the cut estimate to the failing $S$ and $F=W$, obtaining $c(S,W)\ge h\mu_T(S)$. The reverse holds for the same reason. There is no union bound over the individual atoms.

## Quantifier check

A cut here may be chosen **after** the priors and after the allowed kernels are specified. The mass in (3) is a statement before testing the four private zeros, both marker-root incidences, any prescribed marker sign and the original numerical tariff. In particular dividing by $h$ in (1) is harmless for either incident edge but gives no bound on the conditional marker distribution at a given $x$. Even a measure of mass one in (3) would require a separate argument for the clipped integral. This result leaves that issue and the failure of (2) at large depth open.
