# Round 39 · Joint receipts at the original optimizer

**PARTIAL.** We prove an equivalence up to a square for the full paid problem on a given core, and a direct original-score test on the assigned banks. The latter turns a price mismatch into a matching against **one physical target witness**, with a minimax version uniform over source packet laws. Neither test is proved positive in general. The exact-marginal harmonic test and even its partial version with an independent homogeneous packet have distinct counterexamples.

[Adversarial audit and finite checks](../notes/astra-round39-independent-audit.md) · [Scope and dependencies](../notes/astra-round39-handoff.md)

## 1. Owner, laws and quantifiers

Use [R35 §1](astra-round35-strict-overlap-full-optimization.md), [R36 §1,4–5](astra-round36-strict-overlap-final.md) and [R38 §1,7–10](astra-round38-original-price-joint-closure.md). On the same finite simple graph let $\mu_i=m_i>0$ be the original probability, $u,v$ the actual stable and clique prices, both of homogeneous budget one. A positive conflict consumes $w=u$ and a distinct nonedge consumes $w=v$. An old packet in this sign is a real set without such conflicts. It is stable for $u$, a clique for $v$. Let $o$ be the other price. Write $r_w(C)$ for the maximum old $w$-weight of a packet in $C$. A saturated packet law has $w_i\Pr(i\in K)=m_i$. This follows from the tight-constraint multipliers for the fixed-prior logarithmic optimum, normalized by dotting with $w$.

The original objective is
$$
 sH(\rho)+E_\rho\log(u'v')-\xi\log y_C(\rho).
$$
Here $C=\operatorname{supp}\rho$, and the radius is the maximum of the largest atom and the smaller of the two maximum open row masses on that induced support. The full maximum is $\eta>0$. Every proper support has maximum at most zero over **all** priors and both feasible prices. Write $1/p=y_V(\mu)$, with positive rows bounded by $1/p$, and $\pi$ for the original active probability. R35(1) gives
$$
 \log(u_i v_i)=\eta-\xi\log p-\xi+s\log m_i+\xi\pi_i/m_i .
$$
Thus the mean log gain in both prices on the actual support is at most
$$
 B(\rho)=sD(\rho\Vert\mu)+\xi\log(p y_C(\rho))
 +\xi(1-E_\rho \pi_i/m_i)-\eta {\bf1}_{C\ne V}.                 \tag{39.1}
$$
This follows by substitution, including the normalization of $\rho$. Write $g_o(\rho)$ for the largest feasible opposite-price mean log gain there. It can be taken simultaneously with any feasible trial in $w$. In particular
$$
 a(\rho)=\exp[-B(\rho)+g_o(\rho)]\le r_w(C)\le1
$$
by rescaling $w$ on $C$. All output tariffs remain the original ones. A violation below using (39.1) would give a strict original comparison on a real support. No unpriced deletion of the exterior on the full support is used.

The hard regime is $p\to\infty$, $s,\xi,s/\xi\to0$, $\max_i m_i\le p^{-(1-o(1))/s}$. Polynomial means a fixed power of $p$ and negligible means smaller than every inverse polynomial. All finite claims state their own hypotheses. A fixed induced exclusion by itself is never used to import a recurrence for another class. Where the stabilized extraction of R36 is invoked, its finite-age assumption is needed before choosing the owner.

For Strict Overlap keep the given outside banks $A,B$, near-full $D$, the plant in $D'$, and its independent positive-fiber marker draws. Work with the R36 lower bounds on bank and plant widths, hit probabilities and the probability of the requested marker sign. The averaged target retains that sign. On one paid core the apex $x$ has word $00$ to $a,b$, the donor $q$ has word $11$, and $xq+$ holds. The other donors must have words $10,01$ and both must see this same $x$. Donor chords are free. The mark $u_z$ on an entire private arm and the three signed pair costs are different constraints. No assertion for each externally fixed pair of marker vertices is made.

## 2. A harmonic test for one common terminal

Let there be $k$ systems with a common finite terminal set $T$ of prior $\nu$ of mass at most one. A system has real allowed records $e=(x,y)$, one coordinate its terminal $t(e)$, one orientation chosen for the calculation. The first coordinate has prior $\sigma$ and the second $\tau$, with the terminal prior equal to $\nu$. Priors can be subprobabilities. The weak polytope is
$$
 \mathcal Q=\{Q\ge0:AQ\le b\}.
$$
The matrix is nonnegative, includes the two unary ceilings $\sigma,\tau$, and may include other actual projection ceilings. Zero-capacity records are omitted. Impose in addition the paid entry ceiling
$$
 c_{xy}=\sigma_x\tau_y/D_{xy},\qquad D_{xy}>0 .
$$
The orientation does not change $D$. Take $F$ to be the maximum common terminal mass, meaning that all systems can supply the *same* terminal submeasure of that mass, each with all its own ceilings. Unused mass may always be discarded. If some resources are pooled across systems, this definition uses separate copies and the sum of the loads must be paid at the end.

Let $\mathcal P$ be the convex hull of $(w_x{\bf1}_{x\in K})_x$ over real homogeneous packets of the first stock, including the empty packet. An auxiliary array has
$$
 R_Y\le\tau,\qquad 0\le R_{xy}\le a_x\tau_y/D_{xy}
 \quad\text{for one }a\in\mathcal P.                              \tag{39.2}
$$
This is an incidence bound. It permits averaging packet incidences *before* selecting an entry. It makes no claim that one independent packet hits all the proposed targets. Write $a\ge\chi\sigma$ for an available domination in each system with the same $0<\chi\le1$. For $\sigma\le L\mu$ the restriction of the old saturated law gives $\chi=1/L$ for $L\ge1$. The upper estimate below needs no domination.

Define
$$
 \mathcal A=\max_{Q_i\in\mathcal Q_i,R_i\text{ as in (39.2)}}
 \sum_{t\in T}\min_{i\le k}\sum_{e:t(e)=t}\sqrt{Q_i(e)R_i(e)} .
$$

**Theorem 39.1.** With the indicated domination,
$$
 \sqrt\chi F\le \mathcal A\le\sqrt{2kF}.
 \qquad
 \mathcal A\le\sqrt{(k+1)F}\quad\text{if all terminals are second coordinates}. \tag{39.3}
$$
The lower bound for $F$ is constructive, on the same records. The following finite dual has no untested intersection assumption. Give each $t$ a simplex of multipliers $\lambda_i(t)\ge0$, $\sum_i\lambda_i(t)=1$. In each system take $\alpha\ge0$, $g_y\ge0$, put $f=A^\top\alpha$, and write
$$
 l_x=\sum_{y:(x,y)\text{ allowed}}\frac{\tau_y}{D_{xy}}
       \left[\frac{\lambda_i(t(x,y))^2}{f_{xy}}-g_y\right]_+ .
$$
Then
$$
 2\mathcal A=\inf_{\lambda,\alpha_i,g_i}
   \sum_i \left[b_i\cdot\alpha_i+\tau_i\cdot g_i+
          \max_{K\text{ actual}}\sum_{x\in K}w_x l_x\right].       \tag{39.4}
$$
Use $0/0=0$ and positive over zero infinite, or take limits from positive $f$. Unlike the exact-unary dual of Dot-3 R58, all constraint prices here are nonnegative. They price upper bounds.

**Proof.** For the lower bound insert an attaining paid law in each $Q_i$ and its $\chi$ multiple in $R_i$. Conversely fix arrays and set $P_i=\min(Q_i,c_i)$ entrywise. It obeys every paid ceiling by downward closure. At a terminal, Cauchy gives
$$
 \left(\sum_{e:t(e)=t}\sqrt{Q_i(e)R_i(e)}\right)^2
 \le (P_i)_T(t)\,L_i(t),\quad
 L_i(t)=\sum_{e:t(e)=t,\ P_i(e)>0} Q_i(e)R_i(e)/P_i(e).
$$
Where the minimum is $Q_i$, charge $R_i$. Else charge at most $Q_i(x,y)a_x/\sigma_x$. These have total bills at most one each, since $\sum_xa_x\le1$. When $y$ is always terminal the first term is at most the **same** $\nu_t$ for every system. Hence $\sum_t\max_i L_i(t)\le 2k$, or $\le k+1$ in the second case. The minimum terminal load of the $P_i$ is attainable by thinning each fiber. A second Cauchy inequality over terminals proves (39.3).

For the dual, express each minimum by its terminal simplex and use
$$
 2\lambda\sqrt{qr}=\inf_{d>0}(d q+\lambda^2 r/d).
$$
The expression is affine in the arrays and jointly convex in $(d,\lambda)$ by the quadratic perspective. Finite convex minimax interchanges the maximum over compact convex arrays and the infimum. For an explicit limiting argument restrict $d$ to $[1/n,n]$. Clamping its optimizer increases the value by at most $(q+r)/n$ for $0\le\lambda\le1$, including zero cases. For the unbounded formulation, the support function on $Q$ is the LP minimum of $b\cdot\alpha$ with $A^\top\alpha\ge d$. Increase $d$ to $f$, which can only lower the reciprocal term. On $R$, dualize the column ceilings by $g$. Maximizing over the boxes in (39.2) and then over the incidence hull gives exactly the last term of (39.4). Equivalently this is the dual of the single LP in the packet probabilities and $R$. Positive perturbations of unary multipliers justify the convention at zero. This proves equality. $\square$

The last packet maximum for any given $l$ dominates both $\sum_xm_xl_x$ and
$$
 \sup_{\rho:\ \operatorname{supp}\rho\subseteq\{l>0\}}
       a(\rho)\exp(E_\rho\log l_x).
$$
The first test uses the saturated law. For the second, divide $w_x l_x$ by the actual maximum and apply (39.1) with the opposite optimum. A large supremum is sufficient only in the full infimum. The support function need not equal either lower bound.

### The version requiring an actual independent master

There is a different reference polytope. First draw an actual $K$ with probability $B_K$. At each $y$ give the pair $(K,y)$ capacity $B_K\tau_y$, and each possible $x\in K$ a subcapacity $B_K\tau_y\min(1,w_x/D_{xy})$ on the allowed relation. Sum the resulting allocations over $K$ to get $R$. This implies (39.2). Denote the corresponding optimum by $\widehat{\mathcal A}$. In (39.4) replace the column and packet terms together by
$$
 \max_K\sum_y\tau_y
 \max_{\substack{\sum_x z_x\le1\\0\le z_x\le w_x/D_{xy}\\
                   x\in K,\ (x,y)\text{ allowed}}}
   \sum_x z_x\,\frac{\lambda_i(t(x,y))^2}{f_{xy}} .             \tag{39.5}
$$
In the inner program use only the indicated indices. Maximize separately in each conditional allocation and then over the packet law. The upper bounds of (39.3) survive. Its lower bound need not.

For one system on $D_{xy}=w_x$, this is exactly the **upper-unary** version of the optimized R58 affinity. Lifting a projected $Q$ by the conditional master of a proposed $R$ preserves the projected affinity, using arbitrary singleton completions on zero-reference arcs. Given a lifted $Q$, conversely allocate the available $B_K\tau_y$ in the conditional proportions $Q(x\mid K,y)$ when defined. Cauchy under projection and the conditional maximization give equality of the two optima. Adding the two exact marginal equations gives back R58 on its domain, with signed transport potentials there. The audit gives two separate obstructions to reversing these relaxations.

### Atom-power ceilings without a common grade

**Corollary 39.1a.** In one system with actual unary ceilings $\sigma,\tau$, assume $\sigma_x\le p^A m_x^{1-ds}$, $A,d\ge0$. Use the unchanged allowed relation and all the weak constraints. Let $F_b$ be the paid mass for the entry ceiling $c_b(x,y)=(m_xm_y)^{1-bs}$. Define $\mathcal A_b$ using $D_{xy}=\sigma_x\tau_y/c_b(x,y)$ in (39.2). Then
$$
 \mathcal A_b^2/2\le F_b,\qquad
 \mathcal A_{b+d}\ge p^{-A/2}F_b .                            \tag{39.5a}
$$
Indeed the first inequality never used domination. In the second, take a paid $Q$ at exponent $b$ and set $R=p^{-A}Q$. For the incidence vector $a_x=m_x$ on the stock,
$$
 \frac{m_x}{\sigma_x}\frac{c_{b+d}(x,y)}{c_b(x,y)}
 \ge p^{-A}m_x^{ds}(m_xm_y)^{-ds}\ge p^{-A}.
$$
Thus $R$ qualifies at the stated larger exponent. Its column load fits without renormalization. All fixed-power coefficients in an entry ceiling can be handled by the same scaling of the sublaw. Hence the existence of some fixed atom-power exponent with polynomial paid mass is equivalent to polynomial incidence affinity for some fixed exponent. No atom ordering, band count or per-band uniformity occurs. The shift is only in the reverse implication between existence criteria. An application demanding a particular exponent must use the forward estimate at that exponent. This does not change $D$ in any native or mixed-price claim.

## 3. What the harmonic test says on the original histories

**Corollary 39.2.** Let $\gamma(h)$, $h=(a,b,x)$, be the three-pin marginal of a normalized paid R38 core. Take two systems. The first coordinate is the new donor $z$ with ceiling $m_z$ on $D$, the second the actual terminal $h$ with ceiling $\gamma_h$. The $10$ relation requires $az+,xz+,bz-$, and the $01$ relation interchanges the markers. In both weak polytopes also impose, for each pin $j$ at value $i$ and fixed $z$,
$$
 \sum_{h:h_j=i}Q(z,h)
 \le \frac{\max(\gamma_j(i),m_i)m_z}{\max(w_i,w_z)}
$$
with the price sign of that pair, including $v$ for the negative guard. Set $D_{zh}=u_z$ and take stable packet incidences. If $m_*$ is the R38 common paid optimum on this core, then
$$
 \boxed{\mathcal A^2/3\ \le\ m_*\ \le\ \mathcal A}.           \tag{39.6}
$$
Indeed the old stable law restricted to $D$ gives $\chi=1$. The extra ceiling is exactly the full-arm cap $\gamma_hm_z/u_z$. In (39.4) the entry charge $f$ sums the actual history, donor and three pin multipliers, with no row-column majorization of the three correlated pin projections.

Thin both output flows to their pointwise common history marginal. Draw the two private donors independently conditional on this very $h$. Restore the plant and original $q$ by the original conditional given $h$, independently of the two new draws. This works because the two tests depend on $h,z$ alone. The three distinct words enforce distinct donors and $xz+$ excludes $z=x$. Any additional forbidden label, if present, must already have been excluded or paid by a separate collision bound. The old common projections decrease, and the full-arm bound transfers by multiplying by the old conditional probability of the metadata. The fixed-power core bounds of R36/R38 then give all old ceilings after one common scaling, including pooled use of a resource. Summing the arm ceilings and applying the R36 Jensen argument gives the scalar implication. Additional donor chords or arbitrary pins in the plant are outside this conclusion.

There is also a three-system application with first stocks $U,A,B$ and **physical vertex** terminal $x$ on the prescribed exterior with prior $\mu$ restricted there. Use true positive arcs with $D_{jx}=\max(u_j,u_x)$. If source domination costs at most $L$, (39.3) gives $\mathcal A^2/4\le F\le\sqrt L\,\mathcal A$. This is precisely the terminal problem of Dot-1 (67.16) for these networks. A common mass $F$ can be thinned on $\{x:d_x\ge Fm_x/2\}$ to that flat load, leaving width at least $F/2$. Calling the subsequent private-spoke proof requires its actual width and guard margins. For example $F\ge16p^{-c}$ with $0<c<1/4$ supplies its width condition. Mere inverse-polynomial $F$ with an arbitrary exponent need not. No common terminal between these three systems was assumed in (39.6).

## 4. A direct panel return with the missing prices included

Work now on one prescribed pair of disjoint stocks $X,Y$, with priors $\sigma,\tau$ of mass at most one. These may already be unnormalized restrictions from one cut. Write $e$ for the conflict sign and $d^0_{xy}=\max(w_x,w_y)$. The requested relation $E$ is a subset of the true conflicts and its denominator $D_{xy}\ge d^0_{xy}$ may include extra prices. Let $M$ be the optimum with the two unaries and entry cap $\sigma_x\tau_y/D_{xy}$ on $E$. Additional projection constraints are treated in §6, not assumed free here.

Fix $P\ge1$. Call a true conflict good if it is in $E$ and $D_{xy}\le P d^0_{xy}$. All remaining true conflicts are bad. Neither equality nor the compatible sign is a conflict. Let $K$ be a random actual packet in $X$ with
$$
 k_x=w_x\Pr(x\in K)\le R\sigma_x,\qquad
 R\ge1,\qquad \gamma=Ew(K).
$$
For an actual target packet $I$, let $m_G(K,I)$ be the maximum fractional matching on **good** pairs across $K,I$, with old vertex capacities $w$ on each shore. Use $m_B$ for bad pairs and $m_0$ for all true conflicts. All three are computed on the same labels.

For a real panel prior $\rho$ supported on $C\subseteq Y$ put
$$
 r_C=r_w(C),\quad
 H_C=\max_{I\subseteq C\ {\rm packet}}
       \{w(I)-E_K m_G(K,I)\},\qquad 0\le H_C\le r_C.             \tag{39.7}
$$
This maximum includes the empty packet. One actual $I$ must serve the whole law of $K$. Permitting $I$ to depend on $K$ would increase the loss.

Allow any finite panel priors $\rho_j$ with nonnegative allocations $q_j$, where
$$
 \sum_j q_j\le1,\qquad\sum_j q_j\rho_j\le L\tau,\qquad L\ge1 . \tag{39.8}
$$
For $0<\theta<1$ put $c_\theta=-\log(1-\theta)$ and
$$
 J_j=a(\rho_j)-(1-\theta)r_{C_j}-\theta H_{C_j}.
$$

**Theorem 39.3.** There is an actual paid subflow on good pairs of mass at least
$$
 \boxed{\quad \frac{\sum_j q_j[J_j]_+}{P R L c_\theta}.\quad}  \tag{39.9}
$$
It is also an independent-master reference of (39.5) on the original denominator and can serve as both arrays in a single-system test. For a fixed panel list the optimum numerator equals
$$
 \min_{z\ge0,\ d_y\ge0}
   \left(z+L\sum_y\tau_y d_y\right),
 \quad z+\sum_y\rho_j(y)d_y\ge J_j\quad(\text{all }j).           \tag{39.10}
$$
Thus the R59 panel allocation can be used with an income that already tests pair restrictions and high prices. There is no step converting an unrestricted sign to a masked sign after the proof.

**Proof.** Write $B_K$ for the packet probabilities, localized to this proof. A network sends from $x$ of capacity $R\sigma_x$ to $(K,y)$ only if $x\in K$ and the pair is good. These arcs have capacity $B_K\tau_y w_x/d^0_{xy}$ and each $(K,y)$ has sink capacity $B_K\tau_y$. For a retained source subset $S$ define
$$
 z_S=R\sigma(X\setminus S),\qquad
 t_S(y)=E_K\min\left(1,\sum_{x\in K\cap S:\ xy\ {\rm good}}
                                      w_x/d^0_{xy}\right).
$$
The exact maximum is $\min_S(z_S+\sum_y\tau_y t_S(y))$, by minimizing over the intermediate nodes separately. On projection its entry load is at most $k_x\tau_y/d^0_{xy}$. Dividing by $PR$ pays both unaries, the prescribed entry ceilings and the packet subcapacities in (39.5). In particular $PRM$ bounds the network value from above. Its output retains the original packet label if desired.

For every packet $I\subseteq C$,
$$
 \sum_{y\in I}w_y t_S(y)
 \ \ge\ E_K m_G(K\cap S,I)
 \ \ge\ E_K m_G(K,I)-z_S .                                 \tag{39.11}
$$
Indeed any matched amount on $xy$ is at most
$\min(w_x,w_y)=w_xw_y/d^0_{xy}$, and the total at $y$ is at most $w_y$. Restricting a full matching loses at most $w(K\setminus S)$, of expectation at most $z_S$. This is the only source deletion charge.

On the literal $C$ use the price
$$
 w'_y=w_y\frac{1-\theta t_S(y)}
                {(1-\theta)r_C+\theta H_C+\theta z_S}.
$$
Every homogeneous constraint follows by (39.11) and (39.7). The denominator is positive. Take also the opposite optimum at the very same prior. By (39.1) and $\log(1-\theta t)\ge -c_\theta t$,
$$
 (1-\theta)r_C+\theta H_C+\theta z_S
       \ge a(\rho)\exp[-c_\theta E_\rho t_S].
$$
Consequently $J_j\le\theta z_S+c_\theta E_{\rho_j}t_S$, using $a\le1$ and $1-e^{-x}\le x$. Drop panels with negative $J_j$. Multiply by $q_j$ and use (39.8) and $\theta\le c_\theta$ to get the numerator bounded by $Lc_\theta(z_S+\sum\tau_y t_S(y))$ **on every cut**. A maximum flow gives (39.9). Ordinary LP duality gives (39.10). A penalty on a zero-prior coordinate can exclude inadmissible panels at zero cost. $\square$

**A stronger rooted version.** For $y\in C$ let $r_{C,y},H_{C,y}$ be the maxima defining $r_C,H_C$ restricted to $I\ni y$. Replace $(1-\theta)r_C+\theta H_C$ in $J_j$ by
$$
 E_{\rho_j}\big[(1-\theta)r_{C,y}+\theta H_{C,y}\big].
$$
This only improves (39.9). In the trial use the corresponding individual denominators including $\theta z_S$. On each $I$ every denominator is at least the sum of its unnormalized new weights, by the same calculation. Apply (39.1) and bound the mean log denominator by the log of its mean. This proves the assertion. This reimbursement and the R47 rebate must not be added as independent gains.

**Accounting across priors.** If $\omega_j$ are the normalized actual weights of used panels across histories and $\bar\rho=\sum\omega_j\rho_j$, the cost before exponentiation satisfies
$$
 \sum_j\omega_j B(\rho_j)=
 s[D(\bar\rho\Vert\mu)+I(J;Z)]
 +\xi\sum_j\omega_j\log(p y_{C_j}(\rho_j))
 +\xi(1-E_{\bar\rho}\pi_i/m_i)-\eta\Pr(C_J\ne V),              \tag{39.12}
$$
where $Z\mid J=j$ has law $\rho_j$. For partial allocations multiply by the actual total allocation to undo normalization. This is the KL chain rule. In (39.9) the exponential is evaluated per panel. The exterior affects (39.1) through the change of support, information, active drift and radius. No exterior receiver is used. A full-support fold instead would have to pay R38(38.3). The arguments never add those alternative gains.

For comparison, R47.P and R59 use the actual compatible ticket $(a,b)$ and return a splitter $z$ with $az=e,b\sim z$. In the unrestricted pure case their per-packet projected receiver and arc bounds before averaging are $c\rho_j(z)$ and $c\rho_j(z)\min(1,w_a/w_z)$, where $c=-\log(1-\epsilon)$. There is a second part to check. The fold alone may lose all its gross to the discard. For the conflicting input pairs add the actual per-packet proposal $\ell w_a\rho_j(z){\bf1}_{az=e}$, $a\in K$, with $\ell=\log(1+\epsilon)$. Its total receiver factor is at most $\ell$ and $w_a\le w_a/d^0_{az}$. This restores exactly the deducted conflict term before the comparison to the native optimum. The sum after allocation and division by $(c+\ell)RL$ is both a reference of (39.5) and a native flow, with the R59 lower bound. Its source cap follows by summing compatible and conflicting input tickets for each $a$. Thus that panel certificate can enter the partial harmonic test. Use its own loss and choose the better certificate. Neither this two-role sum nor the matching proof here retains an extra prescribed intermediate $b$ throughout. Where that label is a required role, its own constraints remain necessary.

## 5. What a failed transfer forces on a single target witness

For $0<\delta<1$ put
$$
 \varepsilon=\delta+PRL\,M\log(1/\delta).
$$

**Theorem 39.4.** For every single panel $\rho\le L\tau$ and every source packet law as in §4 there is a real packet $I\subseteq C$ satisfying simultaneously
$$
 \begin{aligned}
 w(I)&\ge a(\rho)-\varepsilon,\\
 E_K m_G(K,I)&\le r_C-a(\rho)+\varepsilon,\\
 E_K m_B(K,I)&\ge\gamma+a(\rho)-r_w(X\cup C)-\varepsilon .
 \end{aligned}                                                \tag{39.13}
$$
In fact the first two follow from $w(I)-E m_G(K,I)\ge a(\rho)-\varepsilon$. There is also **one probability law on target packets**, independent of the source draw, for which the same inequalities after averaging over $I$ hold simultaneously for **every** source packet distribution obeying the incidence bound. A single deterministic $I$ for all source distributions is not asserted.

**Proof.** Take $\theta=1-\delta$ in (39.9) with this panel alone. Since $0\le r_C-H_C\le1$, we obtain $H_C\ge a(\rho)-\varepsilon$. Take an attaining $I$. A minimum weighted cover of the true conflict graph across $K,I$ leaves a disjoint homogeneous union in $X\cup C$, so
$$
 m_0(K,I)\ge w(K)+w(I)-r_w(X\cup C).
$$
A full matching splits into a good and a bad matching, giving $m_B\ge m_0-m_G$. This proves all three assertions on that same $I$. For the uniform version apply finite minimax to $E[w(I)-m_G(K,I)]$, minimizing over the compact polytope of admissible source laws, maximizing over target laws. The previous lower bound holds for every source law. The resulting single target law gives the averaged claims by the same inequalities. $\square$

The rooted improvement also gives one obstruction per root in mean. If $H_{C,y}$ is maximized at $I_y\ni y$, then
$$
 E_{y\sim\rho}[w(I_y)-E_Km_G(K,I_y)]\ge a(\rho)-\varepsilon .
$$
This version is generally a different experiment from the common witness in (39.13).

**A directly sufficient measured condition.** Write $d=\gamma+a(\rho)-r_w(X\cup C)$ and $b_*=\max_{I\subseteq C}E m_B(K,I)$ with the maximum over packets. If $b_*<d$, then
$$
 M\ \ge\ \frac{d-b_*}{2PRL\log(2/(d-b_*))}.                  \tag{39.14}
$$
Use $\delta=(d-b_*)/2$ in (39.13), noting $d\le1$. In particular the pure unrestricted case has $b_*=0$. When all bad arcs end in a real set $Z$, one may use $r_w(Z\cap C)$ for $b_*$. The loss can therefore be small even when ratios on those arcs are arbitrarily large. Conversely a positive $d$ and negligible $M$ require substantial bad matching **against one packet per source law**, not just a large discounted tariff sum over unrelated destinations. These matching weights are old prices, not probabilities under $\rho$. There is no deduction of a $\tau$-unary for the bad matching.

**The original optimum enters twice.** For ordinary $\sigma\le p^D\mu$ the flat packet theorem of R36 gives $\gamma=(1-s)e^{-\xi}p^{-\xi-Ds}$ at $R=1$ for probability $\sigma$. Alternatively the local log optimum at $\sigma$ gives, for $R\ge1$, an old packet of incidence $\le R\sigma$ and income at least $a(\sigma)-e^{-R/a(\sigma)}$. Indeed for the ratio $q=w/w^{\rm loc}$ we have $E_\sigma q\le1$ and $E_\sigma\log q\ge\log a(\sigma)$. Thin the real local packet to incidence $\sigma\min(q,R)$ and apply the unequal tangent of R38 §10. In the target comparison we used no second clipping. For subprobability $\sigma$ normalize first and multiply the packet sampling probability by the original mass. Neither choice guarantees $d>0$.

## 6. Applying the estimates before and after the core is fixed

For $k$ systems with convex downward terminal polytopes let $f_i(S)$ be the largest paid mass on terminals $S$. The finite inequality of Dot-1 (67.16) and R38 §8 is
$$
 F\le\min_{T=\bigsqcup S_i}\sum_i f_i(S_i)\le kF.             \tag{39.15}
$$
For clarity, maximize the sum of pointwise minima of projected loads, exchange with terminal simplex multipliers by linear minimax, and round each terminal to a largest multiplier, which is at least $1/k$. This proves the upper bound. Any attainable common load proves the lower one.

### One original comparison for the whole three-source obstruction

There is a stronger way to test a common **physical** terminal. It avoids first paying the disclosure of a terminal partition. Take $k$ systems as in §4 with the same target $Y$, prior $\tau$, conflict sign, and constants $P,R$ (enlarge to the maxima). Different allowed relations and additional denominator marks are permitted. Use a packet distribution $B_i$ on each prescribed $X_i$ with old incidence at most $R\sigma_i$. Only the two unaries and entry ceilings are required here. All target signs to fixed pins must already be encoded. For a packet $I\subseteq Y$, define $J(I)$ as follows.

* System $i$ has a fractional matching for each $K$ on the good pairs across $K,I$. Its vertex budgets are $B_i(K)w_x$ and $B_i(K)w_y$ at the two ends respectively.
* Sum within a system over $K$ to get the vector of target loads on $I$. Maximize the mass of one common subvector paid by every system. This is $J(I)$. All the labels in $I$ are fixed before any source packet is averaged.

For a panel $C$ put
$$
 H_C^\cap=\max_{I\subseteq C\ {\rm packet}}\{w(I)-J(I)\}.
$$
**Theorem 39.5.** Equation (39.9) holds for the common terminal optimum $F$ with $H_C^\cap$ in place of $H_C$, without a factor $k$ in that estimate. In particular with $\rho\le L\tau$ and
$\varepsilon=\delta+PRL F\log(1/\delta)$, there is **one** packet $I\subseteq C$ and an actual partition $I=\bigsqcup I_i$ such that
$$
 w(I)-\frac1k\sum_i E_{B_i}m_{G_i}(K,I_i)
         \ \ge\ a(\rho)-\varepsilon .                        \tag{39.16}
$$
There is a distribution over colored packets for which the inequality holds in expectation simultaneously for all the admissible source laws. Its individual draws need not each work for every source law. In particular on a near-full panel the cost on the right is for the whole panel even if all the individual color classes have costly conditional radii.

**Proof.** Run the §4 networks together, with common terminal loads at the actual $y$. Denote their maximum common mass before scaling by $N$. The capacity calculation of §4 gives $N\le PRF$. In the exact common-load dual choose simplex weights $\lambda_i(y)$ as in (39.15), before rounding. For fixed multipliers, the only shared resources across destinations within system $i$ are the source capacities $R\sigma_i(x)$. Give these prices $f_{ix}\ge0$. Eliminating the remaining boxes and intermediate nodes yields
$$
 \begin{aligned}
 N&=\min_{\lambda,f}\left[Z+\sum_y\tau_y t(y)\right],
 & Z&=\sum_{i,x}R\sigma_i(x)f_{ix},\\
 t(y)&=\sum_i E_{B_i}\max_z\sum_{x\in K}z_x(\lambda_i(y)-f_{ix})_+,
 &\sum_x z_x&\le1,\quad 0\le z_x\le w_x/d^0_{xy}.
 \end{aligned}                                                 \tag{39.17}
$$
Set $z_x=0$ off good pairs. Indeed the remaining amount at $(K,y)$ has capacity $B_i(K)\tau_y$ times precisely this conditional allocation. This is ordinary finite LP duality, with $f$ truncated at one if desired. We have $0\le t(y)\le\sum_i\lambda_i(y)=1$.

Fix a minimizer. For **every** $I$, evaluate the objective of any common matching there by splitting each target unit according to $\lambda_i(y)$. The part paid by $f$ costs at most $Z$ by the actual source incidences, even though its capacity is now per packet. At $(K,y)$ divide the matched entries by $B_i(K)w_y$ when positive. They fit the displayed $z$ box by the two matching vertex capacities. Thus
$$
 J(I)\le Z+\sum_{y\in I}w_y t(y).
$$
Apply the §4 trial on the **whole** panel with $t(y),H_C^\cap,Z$ in place of $t_S(y),H_C,z_S$. Every true homogeneous constraint now holds, and (39.17) pays the same allocated bound. For one panel this yields $H_C^\cap\ge a(\rho)-\varepsilon$. On an attaining $I$, (39.15) for the packet matching systems gives a partition with $\sum_i E_{B_i}m_{G_i}(K,I_i)\le kJ(I)$. Indeed the maximum on a single part is exactly the sum of the separate packet matching optima. This proves (39.16). Its left side is affine in the source laws for each colored packet, so finite minimax gives the uniform distributional version. $\square$

For instance let $Y$ be the original near-full exterior, $\tau=\mu|_Y$, $\rho=\mu_Y$, $L=1/\mu(Y)$. From (39.1) and $y_Y\le1/(p\mu(Y))$,
$$
 1-a(\rho)\le B(\rho)\le
 (s+\xi)\log(1/\mu(Y))+\xi\pi(V\setminus Y)/\mu(Y).
$$
If $V\setminus Y$ is nonempty, R35(2) on that complement also gives
$\xi\pi(V\setminus Y)\le \mu(V\setminus Y)[\xi+(s+\xi)\log(1/\mu(V\setminus Y))]$.
Thus even with no control of individual row peaks in the colors, the deficit of the common witness and its averaged matching bill divided by $k$ sum to at most
$O((s+\xi)b(1+\log(1/b)))+\varepsilon$ for $b=\mu(V\setminus Y)\in(0,1/2]$. No $(s+\xi)\log k$ term occurs. A cheap colored witness can still send the packet of system $i$ almost entirely to colors **other** than $i$. The all-conflict matching argument only controls their union. It cannot be used to replace $I$ by $I_i$ in that argument without losing $w(I\setminus I_i)$.

**A fixed partition with actual incidence control.** The minimax conclusion above prices the whole panel without a target incidence requirement. There is also a version with a fixed physical coloring and a controlled loss. Choose a minimizing partition $Y=\bigsqcup S_i$ in (39.15) for the original networks. Independently of the source draws, take **any** random target packet $I$ with $w_y\Pr(y\in I)\le L\tau_y$. For this same partition, simultaneously for every such law and all admissible source laws,
$$
 \sum_i E\,m_{G_i}(K_i,I\cap S_i)\le kPRL F .                 \tag{39.17a}
$$
In fact average the matchings. The two unaries are at most $R\sigma_i,L\tau$ and each good entry is at most $RL\sigma_i(x)\tau_y/d^0_{xy}$ by independence and the smaller endpoint capacity. Division by $PRL$ gives a real flow counted by $f_i(S_i)$. Sum and apply (39.15). For $\rho\le L_0\tau$ the local clipped packet of §5 allows $L=T L_0$ and $Ew(I)\ge a(\rho)-e^{-T/a(\rho)}$ for any $T\ge1$. For $\tau=\mu|_Y$ one can instead take the genuine old saturated law restricted to $Y$, giving $L=1$ and the exact incidence $\tau$.

On the unrestricted native sign, take $P=1$. In each draw delete an actual minimum weighted vertex cover between $K_i$ and $I\cap S_i$ for each $i$. The summed expected deleted weight is at most $kRL F$. The remaining target is still **one** packet, and every remaining color together with its own remaining source is a real packet. In particular with $r_i=r_w(X_i\cup S_i)$,
$$
 \sum_i E\,[w(K_i)+w(I\cap S_i)-r_i]_+\le kRL F .
$$
With $h$ source draws per system and $j$ shared target draws one can enforce all $hj$ cross tests by taking the union of covers per draw, at total expected cost at most $hj kRL F$. Repeated physical labels in distinct draws are charged as distinct occurrences. No signs have been forced between two source draws, or from a source to a different color. For restricted relations this deletion removes only good pairs, so the homogeneous-union claim would not follow.

### Before the core

On the exact three physical systems of §3 run (39.9) for each side of **each** partition, with $\tau=\mu|_{S_i}$ unnormalized, $e=+$ and $w=u$. Packets come from the specified source in each case. The sum of the three certified masses, minimized over partitions and divided by three, bounds the common $F$ from below. This includes the case where different panels or source laws pay on different partitions. It does not sum profits of mutually inconsistent trials. If this lower bound, the R67 guard conditions and the actual R36 warm/warm or R67 cold and mixed thresholds hold, the direct private-spoke construction applies. In particular the two old first receipts and the common receipt have then been placed on one physical terminal measure.

If this carrier optimum is negligible there is **one** partition with all three capacities negligible. On each nonempty assigned part of polynomial old width use $\rho=\mu_{S_i}$ and $L=1/\mu(S_i)$. Equations (39.13)–(39.14) then require $\gamma+a(\rho)\le r_u(X_i\cup S_i)+o(p^{-A})$ for each fixed $A$, using polynomial $R$, no extra restrictions and $\delta=p^{-A-1}$. These simultaneous constraints can still hold when source incomes are small. A carrier below the width threshold but above negligible mass must be assessed by the finite inequalities.

### After the core

Take **one** minimizing partition of the full two-arm problem of (39.6) as in R38 §8. On a $10$ row $r=(a,x)$ use the original conditional $\beta_r$ of $b$ and $\rho_r$ of $q$. On the assigned mask use $\sigma=\beta_r|_{\rm mask}$ and $\tau=\rho_r$. If the particular R38 cut has already removed rows or columns, restrict these measures without renormalizing. Set
$$
 e=-,\quad w=v,\quad
 E=\{(b,z): bz-\},\quad
 \ell_{rz}=u_z\rho_r(z)/m_z,\quad
 D_{bz}=\max(v_b,v_z,\ell_{rz}).                              \tag{39.18}
$$
The load $\ell$ is **frozen before restriction**. Apply the same construction to $01$ with markers interchanged. The row value in (39.9) pays the original mixed entry ceiling, since
$$
 \frac{\beta_r(b)\rho_r(z)}{D_{bz}}
 =\beta_r(b)\min\{m_z/u_z,\rho_r(z)/\max(v_b,v_z)\}.
$$
Every retained $z$ sees $a,x$ because it lies in the actual common posterior, and misses $b$ by the new relation. The drawn $z$ is the private donor. Restore the original common donor by its conditional law at the very same $h$.

Here are the pooling costs explicitly. On retained R38 rows let $\beta_r(b)\le L_0m_b$ and let the pooled common unary be $\le L_1\mu$, with the two old positive projections at most $L_2$ times their required pin bounds. Weight the row outputs by the old row masses. Column conservation gives the two positive projections and the unary with these same factors. Summing the negative entry over $r$ costs at most $L_0L_1 m_bm_z/\max(v_b,v_z)$. The history and full-arm caps follow directly from the displayed minimum. Consequently division by $\max(1,L_1,L_2,L_0L_1)$ suffices for these separate bounds. Discarded rows contribute zero. A polynomial sum of certified returns on the assigned masks would contradict $f_{10}(S_{10})+f_{01}(S_{01})\le2m_*$ if $m_*$ were negligible. More generally the minimum sum of such scaled certificates over all binary partitions, divided by two, is a lower bound for $m_*$.

On a hard failed core take the broad assigned side, retaining the R38 rows of assigned conditional mass at least $1/4$ after the stated poor-row trim. Their total assigned mass is at least $1/2-1/32-1/4$. The weighted mean of the row optima in (39.18) is negligible by the pooling calculation. On these rows suppose some fixed-power envelope choices yield $d\ge p^{-D_1}$ on polynomial row mass. For every fixed $P=p^{D_2}\ge1$, discard rows with $PRL\,M\log(4p^{D_1})>p^{-D_1}/4$ at negligible cost, where $R,L$ are uniformly polynomial. Use $\delta=p^{-D_1}/4$ in (39.13). On each remaining such row a **single true clique** $I$ of common donors admits expected matching weight at least $p^{-D_1}/2$ from the real marker clique packet, entirely on actual nonedges with
$$
 \ell_{rz}>P\max(v_b,v_z).
$$
These are precisely the high-ratio arcs of the adaptive transfer. All positive pins and the same original exterior mask remain in force. A witness chosen by (39.13) need not have the unaries for the induced matching calculation. The next argument obtains both kinds of structure on one new draw under the R38 budget slack.

The R38 direction test can be run on this mask as well. For a positive pair $(b,q)$ the desired base $q$ requires $m_b/v_b\le k m_q/v_q$ in its allowed parameter range. Its splitter sees $q$ and misses $b$. It must still be in $D\cap N(a)\cap N(x)$ and pay the actual projection bounds. A verified weak law on the full relation can enter (39.4) as $Q$ after paying the weak constraints. An off-trace splitter cannot. The same applies to the extra common redraw of R67. No untested $az+$ or $xz+$ was inserted from either operation.

## 7. Simultaneous clique structure and all foreign cross signs

The following step uses **two independently drawn price-controlled packets on the same row**. Selecting a deterministic target maximizer of (39.7) and applying an averaged product estimate to it would be invalid.

**Theorem 39.6.** On an actual $10$ row of the R38 cut use the exact retained shores $S_r,T_r$. Normalize the two restricted priors by their actual masses $s_r,t_r$, writing $\sigma=\beta_r|_{S_r}/s_r$, $\tau=\rho_r|_{T_r}/t_r$. Retain the original $\ell$ in (39.18). Define
$$
 C_r=\sum_{bz-}\frac{\sigma_b\tau_z}{D_{bz}},\qquad
 r_* = r_v(S_r\cup T_r).
$$
For any $R\ge1$ let $K,I$ be independent actual cliques on the two shores with weighted inclusions at most $R\sigma,R\tau$ and mean old weights $\gamma_B,\gamma_T$. Fix real $1\le n\le P$. There is a random **induced complement of a matching** on paired labels from $K,I$ such that
$$
 E\sum_{(b,z)\ {\rm selected}}\ell_{rz}
 \ \ge\ n\big[\gamma_B+\gamma_T-r_*-(P+n)R^2 C_r\big].        \tag{39.19}
$$
Each selected diagonal is a true $bz-$ with $\ell_{rz}>P\max(v_b,v_z)$. All other pairs on the selected labels are positive. Each $z$ sees $a,x$, each $b$ misses $x$ and has the requested marker sign to $a$ if specified. The expected measure giving $\ell_{rz}/n$ to each selected pair is a submeasure of an actual pure-$v$ flow with unaries $R\sigma,R\tau$ and entry bounds $R^2\sigma_b\tau_z/\max(v_b,v_z)$. It need not obey the mixed cap.

**Proof.** On the two actual cliques take a maximum fractional matching of the negative cross pairs with old vertex capacities $v$. The cover argument gives mass at least $v(K)+v(I)-r_*$. Discard the pairs below or at the indicated price threshold. For any cross pair the matched mass is at most $\min(v_b,v_z)$ times the two membership indicators. Thus the discarded expectation is at most $PR^2 C_r$ by independence. This also proves the pure entry bound, and the vertex budgets prove the unary bounds. Write $f_j$ for the remaining amount on $j=(b_j,z_j)$ and $l_j=\ell_{rz_j}$.

Conditional on this draw, select the records independently with probabilities $nf_j/l_j\le n/P$. Two distinct records conflict if either foreign cross pair is negative. Repeated endpoints are therefore conflicting. For every selected conflict delete a smaller-mark endpoint, breaking ties in a fixed order and taking the union of deletions. The expected lost mark, conditional on the draw, is at most
$$
 n^2\sum_{\{j,k\}\ {\rm conflict}}
       \frac{f_j f_k}{\max(l_j,l_k)}
 \ \le\ n^2\sum_{\substack{b\in K,z\in I\\bz-}}
                 \frac{v_bv_z}{D_{bz}}.                      \tag{39.20}
$$
Indeed charge each unordered conflict to one ordered foreign negative. On that entry $D_{b_jz_k}\le\max(l_j,l_k)$ because the two diagonal marks pay both original $v$ prices there. Sum the first-endpoint and second-endpoint matching loads separately. The bound holds even if some fractional matching edges share a vertex. Independence of the **original packet draws** now bounds the expectation of the right side by $n^2R^2 C_r$. Before deletion the expected selected mark was $n E\sum f_j$. This proves (39.19). Per record the survival probability is at most $nf_j/l_j$, proving submeasure domination. Distinct survivors have positive foreign cross pairs, and both within-shore graphs were cliques before any selection. $\square$

**Application at exactly the R38 average slack.** Use the broad row set of R38 Corollary 38.6, with $s_r\ge1/8,t_r\ge1/2$, and the original row weights normalized on that set. Thus $E C_r$ is negligible on mixed failure by (38.11), with the normalization loss at most $16$ before conditioning on those rows. This step requires the residual **arc bill** of that cut. A small maxflow on unreduced shores cannot simply be substituted for it. Let
$$
 d=\log2-\tfrac12 E_r[B(\sigma_r)+B(\tau_r)].
$$
Use the local clipped packets of §5 on both shores with $R=\max(1,\log^2 p)$. Their mean weights at the old prices satisfy
$$
 E_r(\gamma_B+\gamma_T-r_*)\ge
 2\exp[-\tfrac12 E_r(B(\sigma_r)+B(\tau_r))]-1-2e^{-R}
 =e^d-1-2e^{-R}.
$$
This is Jensen, $r_*\le1$ and the original opposite gain dropped. If $d$ is inverse polynomial, take any fixed polynomial $n=P$. The expectation in (39.19) over the actual rows is at least $nd/2$ eventually. Since $\ell_{rz}\le p^{C_0}$ on the original retained rows, for **every** fixed $A$ one can choose $n$ a sufficiently large fixed power to obtain a real induced $\overline{mK_2}$ with $m\ge p^A$ on one such row. Moreover the total expected mark divided by $n$ on draws of size below $p^A$ is at most $p^{A+C_0}/n$, so a polynomial amount of the pure receipt can be kept on the large draws themselves. Undo the conditional normalization by multiplying by the original row weights and $s_rt_r/R^2$. The restored pure flow has the original unary and pure entry ceilings. The symmetric statement holds on $01$.

Thus a uniform exclusion of any one such pinned configuration would close this **positive-slack branch** of the adaptive obstruction. This goes beyond a cross matching with unspecified internal signs. It still gives no contradiction for a general forbidden graph. For instance every induced subgraph of a complement of a matching has complement of maximum degree at most one. Even with the two pins added, the family has independence number at most four. The size of an extracted matching is measured by $\ell$, not by clique weight. It cannot be counted directly as a violation of the $v$ budget.

## 8. Exact boundary

The missing statement on a fixed paid core is a uniform inverse-polynomial lower bound for **the infimum (39.4) specialized in (39.6)**, or an original comparison excluding the low values. For the planted conclusion one may also construct another genuinely paid core on polynomial planting mass. The pre-core carrier test gives one sufficient way. A low value on just one specially chosen core does not refute that existential assertion.

For ordinary two-bank input, one real weak law does not yet force (39.4) large even with $k=1$ by any argument here. A proof must use the conjunction of fixed exclusion and full optimality. For atom-power input (39.5a) handles the existence question at a fixed shift of exponent. A reverse bound with unchanged **native** denominator would still need control of $\chi$ or another argument. A native law with ordinary unaries $\le p^D\mu$ gives the full atom-power pair cap from $w_i\ge e^{-\xi}p^{-\xi}m_i^s$. No converse or unrestricted higher-arity implication is used.

A failure can still have low panel income on every useful mask, or high-ratio matchings on the witnesses of (39.13). The original KKT law and the known forbidden-pattern tests do not here rule out that alternative. Strict Overlap, the universal two-bank implication and general Erdős–Hajnal remain open in this argument.
