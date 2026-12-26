# CP14. A two-sign curvature constraint on the physical energy owner

**PARTIAL for general EH.** All estimates below are necessary at a single R219 maximizer. They hold for finite graphs, including tied energy branches. They require neither a comparison between optimizers nor a polynomial upper bound on the number of vertices.

## Data and dependencies

The five source revisions at the start of this continuation are

| Line | Revision | Input and scope |
|---|---|---|
| Astra | d4c0d12d4309d9b8499805876e1e39f4c3bd9d59 | [R35](astra-round35-strict-overlap-full-optimization.md) §§1–2 and [CP13](astra-global-eh-final-synthesis.md) §§1, 7–12. The active-row tangent restriction applies to the max radius. |
| Dot 1 | 08890e18a9039176964d02d492171f9560f5a217 | R106 CP03 (106.5) tests the fixed original root capacities. |
| Dot 2 | c43453b6220523b0ede9be32c18bb6849b61f45c | R87 CP16 needs the stabilized two-orientation lift input and a small log-scale loss. |
| Dot 3 | 46b440753033f5b9d6e78814dddeeb34e3216d7b | [R219](https://github.com/redlydi/Erdos-Hajnal-Research/blob/46b440753033f5b9d6e78814dddeeb34e3216d7b/proofs/dot3-round219-energy-radius-optimizer-and-log-neutral-clock-histories.md) §§1–4, 7. A separate selection at minimum positive order. |
| Grok | 02608ab3b22116892de8d1c510f055d47477b3f9 | R3-02 §2 balances all active rows in the max-radius problem. No such restriction is needed below. |

Write $K_\sigma$ for the symmetric closed adjacency matrices, including their diagonals. Use $L^2(m)$, $c_i^\sigma=\sum_j K_\sigma(i,j)m_j$, $R_\sigma f(i)=\sum_j K_\sigma(i,j)m_j f_j/c_i^\sigma$. Orient the smaller energy as positive, $d=\langle 1,c^+\rangle$, $T=\operatorname{diag}(c^+/d)R_+$, $t=T1$. Thus $T$ is self-adjoint. Parameters satisfy $0<2\tau<s$, $\xi>0$. Put $\lambda=s/\xi$.

## 1. Exact finite remainder

For a probability density $f$ relative to $m$ set $a=\langle f,t\rangle$, $b=\langle f,Tf\rangle>0$, and
$$
B(f,g)=\sum_i m_i\,[f_i\log(f_i/g_i)-f_i+g_i].
$$
Use the continuous zero conventions when $f_i=0$. Each $B(f,R_\sigma f)$ is nonnegative, well-defined and finite. For any feasible prices on the actual support let $G$ denote their mean log product improvement against the original prices under $fm$. Then
$$
 G+\eta\mathbf 1_{\{\mathrm{supp}(f)\ne V\}}
 +\tau\sum_\sigma B(f,R_\sigma f)
 +\xi[2(a-1)-\log b]\ \le\ s B(f,1). \tag{14.1}
$$
In (219.4) take the old positive branch. Its scaled energy is $b$. Each old field satisfies $E_{fm}r^\sigma=E_m R_\sigma f$. Consequently its contribution together with the row logarithm is $B(f,R_\sigma f)-B(f,1)$. Substitution proves the formula, even when the smaller branch changes. No posterior is declared optimal.

## 2. Simultaneous variations

For each price $w=u,v$ let $P_w$ project orthogonally onto the space of $k$ with $\sum_{i\in J}w_i k_i=0$ on every tight packet $J$ of that price. These directions are centered by the saturated packet law. For every centered $z$,
$$
 2\xi\langle z,Tz\rangle+s\|z\|^2
 \ge 4\xi\langle z,t\rangle^2
 +\tau\sum_\sigma\|z-R_\sigma z\|^2
 +\|P_u z\|^2+\|P_v z\|^2. \tag{14.2}
$$
Indeed use $f=1+hz$ and prices $w(1+hP_w z)$ for both signs of small $h$. Tight constraints remain equalities and the remaining finite constraints have slack. The second derivative of $G$ is $\sum_w(2\langle z,P_w z\rangle-\|P_w z\|^2)$. The second derivative of each row divergence is the squared difference in (14.2). Finally $b=1+2h\langle z,t\rangle+h^2\langle z,Tz\rangle$. Equality at zero in (14.1) proves the assertion.

In particular for arbitrary real $q$, with $r=E_m q$ and $l=\langle q,t\rangle$,
$$
 \langle q,Tq\rangle+\tfrac\lambda2\mathrm{Var}_m(q)\ge l^2+(l-r)^2. \tag{14.3}
$$
Expand (14.2) with $z=q-r$. The operator $T+\lambda I/2$ is positive semidefinite. This is a global constraint on all directions, including perturbations changing different rows at different speeds.

## 3. Physical cuts and histories

For disjoint actual sets $A,B$ of masses $x,y>0$ denote the closed positive densities under their conditional original product laws by $D_{AA},D_{BB},D_{AB}$. Set $l_A=E_{m_A}t$ and similarly for $B$. Substituting $z=1_A/x-1_B/y$ gives
$$
 2D_{AB}+2d(l_A-l_B)^2
 \le D_{AA}+D_{BB}+\tfrac{\lambda d}{2}(x^{-1}+y^{-1}). \tag{14.4}
$$
For example a complete cross pair with $x,y\ge d$ has total internal nonedge probability at most $\lambda$. More generally a sequence of positive-density cross pairs with both internal densities tending to zero must have smaller mass $O(\lambda d)$ if their cross densities stay bounded away from zero.

For a genuine joint law with first marginal $m$, write $f_z$ for the conditional densities and average over its history variable $Z$. Applying (14.2) with $f_z-1$ gives
$$
 E_Z[D_z/d]-1+\tfrac\lambda2 E_Z\|f_z-1\|^2
 \ge 2\operatorname{Var}_Z\langle f_z,t\rangle+
 \tfrac\tau{2\xi}\sum_\sigma E_Z\|f_z-R_\sigma f_z\|^2.
$$
Here $D_z$ is the actual conditional positive energy. The linear terms cancel by $E_Z f_z=1$. The variance cost can be large on narrow histories. This lower estimate cannot be substituted as an upper estimate into (219.10).

## Current dependency graph

Failure at a fixed target gives the R219 owner by R219 §1. That owner gives (14.1)–(14.4) as well as (219.9)–(219.13). Neither of these two children yet gives simultaneous lower bounds for required literals on the actual surviving stocks of R204 §1. That step would yield a genuine induced copy. On R35, a separate missing step is the universal lower bound (106.5). No estimate above changes the reference in that inequality. A cyclic separation on designated unaries remains possible in the weaker setting of CP13. A complete proof would have to use more than the upper bound (14.4) on positive cross density.
