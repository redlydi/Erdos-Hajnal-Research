# Pinned Strict Overlap. Selecting private donors after arbitrary local exclusions

**PARTIAL for [R35 (5)](astra-round35-strict-overlap-full-optimization.md).** We force a spread-out private marker law on almost every center relative to its own incidence, even when that incidence is arbitrarily small. The exceptional set is common to all exclusions, with no union over ages. This lets a first private donor exclude its entire neighborhood from the other bank. Under numerical failure we obtain a simultaneous cut on two sets defined by ordinary adjacency to the centers. Each cut controls **both directions** at the original native prices. The remaining case includes centers of zero incidence in the two marker banks.

Use R35 notation and write $r_y=m_y/u_y$, $[v]=\min(1,v)$ for $v\ge0$. Every vertex set below is physical. The use of independent stable packets on disjoint classes is related to [Dot-1 R121 CP04 §2](https://github.com/redlydi/Erdos-Hajnal-Research/commit/2c95a64b9d5d2bd48917c236a93737c61404e151). Here a single random order makes the loss proportional to a **clipped** private contribution with its own local denominator. No bound on the number of possible classes is needed.

## A private law at the original marker prices

Let $\tau$ be any probability on a marker bank disjoint from $S$, and put $d(x)=\tau(N(x))$. For each $x\in S$ put
$$
 g_x(a)={\bf1}_{xa-}\,[n(x,S\cap N(a))],\qquad L=p^{1/8}.
$$
Outside a subset of $S$ of original mass at most $2p^{-1/4}$, every $x$ with $d(x)>0$ satisfies
$$
 \sum_{a\notin E}\tau_a g_x(a)\ \ge\ p^{-1/2}d(x)
 \quad\text{for every }E\text{ with }\tau(E)\le Ld(x).                 \tag{11}
$$
In particular there is a probability $P_x(a,y)$ on $xa-,xy+,ya+$ with $y\in S$ satisfying
$$
 (P_x)_a(a)\le\frac{\tau_a}{Ld(x)},\qquad
 P_x(a,y)\le\frac{p\,\tau_a r_y}{Ld(x)}.                              \tag{12}
$$

**Proof.** Let $B$ be the violating set with positive $d$, and fix a violating $E_x$ for every $x\in B$. Give the positive-probability markers independent exponential clocks of rates $\tau_a$. Assign each $x\in B$ to its first adjacent marker. Each class $C_a$ lies in $N(a)$ and has mass at most $1/p$.

For each nonempty class take a law of genuine stable sets with inclusion probabilities $h r_x$ on that class, $h=p^{5/8}$. Indeed for every nonempty $F\subseteq C_a$ the original stable rank is at least $K m(F)^s$. For a nonnegative test $f$ on the class with maximum stable $u f$ weight $R$, the mass where $f>z$ is at most $\min(m(C_a),(R/(Kz))^{1/s})$. Integration gives
$$
 R\ge(1-s)K m(C_a)^{s-1}\sum_{x\in C_a} m_x f_x
       \ge h\sum_{x\in C_a}m_x f_x.
$$
The second inequality holds uniformly since $(1-s)Kp^{1-s}=p^{1-o(1)}$. Separation of the downward closed stable incidence hull gives the stated law. This also covers arbitrarily small classes.

Conditional on the clocks, draw these packets independently, retaining each whole packet independently with probability $\theta=p^{-3/8}$. Delete a selected vertex if it sees any selected vertex of a class with earlier clock. The survivors are stable. At a fixed $x$, conditional on its selection, the clock distribution is unchanged since its selection probability is always $\theta h r_x$. Any earlier nonempty class must have marker $a$ missing $x$. For any such marker the probability that its clock precedes the first hit of $x$ is $\tau_a/(\tau_a+d(x))\le\tau_a/d(x)$, without conditioning on class nonemptiness. Conditional on the clocks with that order, the probability of conflict from this class is at most
$$
 \theta\min(1,h\,n(x,S\cap N(a))) .
$$
Use $\theta$ for markers in $E_x$ and $\theta h g_x(a)$ for the others. The union bound gives conditional deletion probability at most
$$
 \theta L+\theta h p^{-1/2}=2p^{-1/4}.
$$
Consequently $1\ge(1-2p^{-1/4})\theta h\,m(B)$ as asserted.

For (12) put $Z=\sum_a\tau_a\min(1,p g_x(a))$. If $Z<Ld(x)$, the set where $p g_x(a)\ge1$ has mass below $Ld(x)$ and the remaining contribution to $Z$ is at least $p^{1/2}d(x)$ by (11), impossible. Use these summands divided by $Z$ as marker law, and the normalized $r$ on the actual private candidates at that marker. Dividing by their full mass gives (12). In particular (12) is chosen before learning which foreign neighborhood must be avoided.

## Consequence for all centers with a paid common stock

Fix $k\ge 40$. Take a [CP39 §1](astra-cp39-directed-three-bank-deliveries.md) rectangle $A_0,B_0,U$ at precision $\varepsilon=p^{-1000k}$, with the original conditional priors $\tau_A,\tau_B,\sigma$ and the usual polynomial widths. This step uses the stated R35 copy input. On a given rectangle the following argument uses no further copy input. Use a prescribed sign when included in the rectangle, otherwise no marker sign restriction. Put
$$
 Y=D\setminus U,\quad d_i(y)=\tau_i(N(y)),\quad
 X_*=\{x\in Y:n(x,U)\ge \ell m(U)\},\qquad \ell=p^{-10}.
$$
This takes every such center without a column budget on the common stock. In fact $m(X_*)\ge p^{-o(1)}$. Take a stable packet on $U$ with weighted inclusion $b\sigma$, $b=(1-s)K m(U)^s$, by the same separation argument as above. Independently restrict an original matched stable packet to $Y\setminus X_*$. Each vertex of this restriction meets the first packet with probability at most $b\ell$. Deleting the hit vertices gives $1\ge b+(1-b\ell)m(Y\setminus X_*)$. Now $m(U)\le 1/((1-\varepsilon)p)$ by one marker row and $m(V\setminus D)\le p^{-c}$, whereas $b=p^{-o(1)}$.

For the other side $j\ne i$ define
$$
 V_j(x)=\{y\in Y:d_j(y)\le\max(p^{-4k},p^{1/16}d_j(x))\},
 \qquad
 F_i(x)=\sum_a\tau_i(a)[n(x,V_j(x)\cap N(a))].
$$
In $F_i$ even markers adjacent to $x$ are allowed.

Suppose along a sequence the original expectation $J_*=\mathbb E_R[{\bf1}_{\rm sign}J]$ is smaller than every fixed inverse power. Then, eventually, outside original mass $p^{-1/5}$, $X_*$ partitions into $T_A,T_B$ with
$$
     d_i(x)<p^{-4k},\qquad F_i(x)\le p^{-k}\qquad(x\in T_i).            \tag{13}
$$
The sets $V_j(x)$ include **all** donors below the indicated relative threshold, with no restriction on their own price.

**Payment.** At $x\in X_*$ use a probability on $q\in U\cap N(x)$ dominated by $r_q/(\ell m(U))$. Independently use two private sublaws at $x$, one for each marker and its donor. Suppose each has marker marginal at most $C\tau_i$ and joint entries at most $C\tau_i(a)r_y$, $C=p^{16k+1}$. Require $xa-,xy+,ya+$ on each private arm. Keep both foreign misses, both positive marker bits at $q$, and the requested marker sign. Write $w(x)$ for surviving mass. For any such choices
$$
 J_*\ge (1-2\varepsilon)c_0\,\ell m(U) C^{-2}
                         \sum_{x\in X_*}m_x w(x),                     \tag{14}
$$
where $c_0=m_A(A_0)m_B(B_0)m_{D'}(U)$. Indeed $R\ge(1-2\varepsilon)c_0\tau_A\otimes\tau_B$ by the two per-marker root errors. At fixed markers the common probability is bounded by the common clip divided by $\ell m(U)$, and each private contribution is bounded by its marker prior times $C$ times its actual clip. All three are on disjoint words. This also explains why the common column budget is unnecessary. The two positive bits and the sign together cost at most $3C^2\varepsilon$ in mass at each center by the per-label errors, before imposing foreign misses.

**Both incidences at least $p^{-16k}$.** Partition such centers by dyadic bands in both incidences. Use (12) for each side on the same band intersection $S$. Except for a total of $O_k(p^{-1/4}\log^2 p)$ mass both laws exist, with the caps in (14). Each donor hits the independent foreign marker with probability at most $2/L$ by its band and (12). Thus $w(x)\ge1-4/L-3C^2\varepsilon$. By (14) the remaining centers of this type have superpolynomially small mass.

**One incidence $d_j(x)\ge p^{-4k}$, the other $d_i(x)<p^{-16k}$.** On the entire stock of this type use (12) for $j$, losing at most $2p^{-1/4}$ mass. For $i$ use $\tau_i(a)$ times the native $r$ on the candidates $N(x)\cap V_j(x)\cap N(a)$ scaled down just enough to clip at one, keeping $xa-$. This has mass at least $F_i(x)-d_i(x)$. Every such donor sees at most $p^{1/16}/L$ of the independent $j$ marker law. Conversely the donor chosen by $j$ sees less than $p^{-16k}$ of $\tau_i$. Hence
$$
 w(x)\ge(1-p^{-1/16})(F_i(x)-d_i(x))-p^{-16k}-3C^2\varepsilon .
$$
By (14) the subset with $F_i(x)>p^{-k}$ again has superpolynomially small mass.

**Both incidences below $p^{-4k}$.** Use the clipped construction on both sides. Each foreign edge costs at most $p^{-4k+1/16}$ by the definition of $V_j(x)$ and marginal domination by the original priors. If both $F_i$ exceed $p^{-k}$, then
$$
 w(x)\ge(p^{-k}-p^{-4k})^2-2p^{-4k+1/16}-3C^2\varepsilon .
$$
Apply (14) once more. This proves (13), including the total exception claimed, by assigning either qualifying side in case of a tie.

## A simultaneous cut in both price directions

For each part form the actual set
$$
 W_i=\left\{y\in Y:\sum_{\substack{x\in T_i,\ xy+\\y\in V_j(x)}}m_x
                              \ge p^{-k/4}\right\}.
$$
Then $m(T_i\setminus W_i)\le p^{-k/10}$ eventually. Indeed, on $B=T_i\setminus W_i$ every internal edge has an orientation counted by the sum at its lower-$d_j$ endpoint. Writing $b=m(B)$, its ordered edge area is therefore at most $2b p^{-k/4}$. For $b>p^{-k/10}$ this contradicts the lower bound $(b/2)^{2+s/\xi}/(ep)$ from R35 (20).

There are **single** trims $A_i'$ of the corresponding marker bank and $W_i'\subseteq W_i$, losing respectively at most $p^{-k/2}$ in $\tau_i$ and $p^{-k/2}$ in original mass, with
$$
 \begin{split}
 n(a,W_i)&\le p^{-k/4} &&(a\in A_i'),\\
 \tau_i(A_i'\cap N(y))&\le p^{-k/4}u_y &&(y\in W_i').
 \end{split}                                                        \tag{15}
$$
In the first inequality even the untrimmed $W_i$ is allowed. Indeed at each marker take a submeasure of $r$ on $W_i\cap N(a)$ of mass $[n(a,W_i)]$. At $x$ its restriction to $N(x)\cap V_j(x)$ costs at most the clip appearing in $F_i(x)$. Reversing the finite sums and using (13) gives
$$
 p^{-k/4}\sum_a\tau_i(a)[n(a,W_i)]
                   \le \sum_{x\in T_i}m_x F_i(x)\le p^{-k}.
$$
Remove markers violating the first inequality. The sum of $\tau_i(a)n(a,W_i)$ on the remaining markers is at most $p^{-3k/4}$. Interchange the sums again and apply Markov relative to $m_y$ to prove the second inequality. There is no lower cutoff on $u_y$.

In particular for **every** stable $I\subseteq W_i'$ the old rank on the marker bank after deleting $N(I)$ satisfies
$$
 u(I)+\alpha(A_i'\setminus N(I))\le1,\qquad
 \tau_i(A_i'\cap N(I))\le p^{-k/4}u(I).
$$
This uses the actual disjoint sets and the same marker trim for all $I$.

**Audit.** In (11) selection is independent across classes only conditional on the clocks. In (14) the independent experiments are at a single fixed $x$, and only after checking the two opposite misses are the private sums bounded by the R35 clips. In (15) the $p^{-k/4}$ threshold is in ordinary mass, and does not permit replacing it by a native threshold in the definition of $W_i$. In particular the argument need not capture donors whose contact with $T_i$ is entirely below this ordinary threshold. Also the loss $1/d(x)$ in (12) can exceed every power, and at zero incidence (12) gives nothing. We have no contradiction to the simultaneous alternatives (13)–(15) on the original optimizer. Thus the positive lower bound in (14) remains unproved in general.
