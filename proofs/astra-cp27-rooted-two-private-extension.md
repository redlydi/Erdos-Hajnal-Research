# CP27. Simultaneous private witnesses at original roots, with one common pool of eligible labels

**PARTIAL for fixed-bank Strict Overlap.** This is an unconditional construction on R35 for a class of original root experiments. The root stock, endpoint restrictions and common pool may be prescribed in advance. The two disjoint marker banks are selected in the construction. This distinction matters for [Dot-1 R106 CP03](https://github.com/redlydi/Erdos-Hajnal-Research/blob/08890e18a9039176964d02d492171f9560f5a217/proofs/dot1-round106-checkpoint03-joint-root-bias-lp-and-prime-score-fixture.md).

## 1. An almost-everywhere rooted extension

Work only with [R35](astra-round35-strict-overlap-full-optimization.md). For any fixed $B>0$ and every actual stock $W$ of mass at least $p^{-B}$, use either pattern
$$
 a-y-x-z-b,\qquad ab=\sigma,\qquad \sigma=0,1,
$$
with all other nonconsecutive edges absent. These are $P_5$ and $C_5$. By the [five-vertex theorem](https://arxiv.org/abs/2312.15333) and R35 §4 there is a fixed $P$ independent of $B$ such that five independent $m_W$ draws have probability at least $p^{-P}$ of either specified labelled pattern, separately. In particular no EH input for a general six-vertex graph is used.

For any $q$ take *any* $W_q\subseteq N(q)$ with any fixed further unary requirements common to the five roles. For $x\in W_q$ let $f_\sigma(q,x)$ be the unnormalized $m^4$ mass of $(a,y,z,b)$ in $W_q^4$ giving the indicated induced graph with that $x$. Then
$$
 m\{x\in W_q:f_\sigma(q,x)<p^{-4B-P}\}< p^{-B}.              \tag{27.1}
$$
Otherwise apply the copy estimate inside the bad set itself. If its mass is $v$, the fivefold mass there is at least $v^5p^{-P}$ but is strictly less than $v p^{-4B-P}$. In particular both signs are simultaneously available outside an exceptional mass $2p^{-B}$ for each original root. The helper edges to $q$ here are positive too. Both private signs are present on the same induced copy. This conclusion is at each $q$, with no conditioning on a redrawn root.

## 2. Selecting disjoint banks while keeping the actual arc network

Let $U$ be the given stock of roots inside the allowed donor region $D_0$. Suppose $W_q\subset D_0\setminus U$ as above for $q\in U$, all arcs from $q$ to $W_q$ eligible, and
$$
 \sum_{q\in U}m_q m(W_q)\ge p^{-D}
$$
for fixed $D\ge1$. No lower bound on each individual row is needed. Fix $B=D+3$, $\rho=p^{-2}$ and set $l=p^{-4B-P}$. Remove from the root list rows of width below $p^{-B}$ and from each remaining row the exceptions of (27.1) for both signs. The remaining product arc mass is at least $p^{-D}-3p^{-B}$.

Independently mark each label in $D_0\setminus U$ as A, B or mobile with probabilities $\rho,\rho,1-2\rho$. Use the actual marked labels as banks $A,B'$ and leave $D_1=D_0\setminus(A\cup B')$ for mobile roles. For a retained arc and sign restrict $f_\sigma$ to $a\in A,b\in B',y,z$ mobile, obtaining $f'_\sigma$. Its mean is $\rho^2(1-2\rho)^2 f_\sigma$ by injectivity. Its variance is at most $16M$, since disjoint records are independent and two four-tuples under the original product share a coordinate label with probability at most $16\sum m_i^2$. Thus the failure probability for $f'_\sigma\ge \rho^2 l/4$ is smaller than every inverse polynomial by the original atom bound. The extra cost of $x$ not mobile is $2\rho$ relative to retained arc mass. Also $E m(A\cup B')\le 2\rho$. Markov on lost arc mass and on discarded label mass yields a common marking with $m(A\cup B')\le p^{-1}$ and a single set $\mathcal E$ of mobile arcs of product mass at least $p^{-D}/2$ where both signs pass. No union bound over the number of roots was taken.

Set $t=\rho^2 l/4$. For each retained arc and either sign the actual integrand obeys
$$
 \sum_{a,b}\alpha_a\beta_b 1_G \min(s_{abx},r_{abx})\ge t,  \tag{27.2}
$$
where $\alpha=m_A,\ \beta=m_{B'}$, $G$ includes $qa,qb,qx$ positive, $ax,bx$ negative, distinctness and the desired $ab$ sign. The inventory stock includes the mobile neighbors of $x$ in $W_q$ (it can be the full allowed $D_1\cap N(x)$ with root excluded). Indeed for given markers the unnormalized product mass of the helper pair is at most each of the two clipped native inventories, since $u_y,u_z\le1$ and the other helper has mass at most one. Replacing the two unrestricted marker masses on the marked banks by the conditional priors only increases the integral. The same calculation shows each bank has mass at least $t$ and each retained root sees at least $t$ absolute mass in each.

Use $\Gamma(q,x)=m_qm_x1_{\mathcal E}$, feasible in the original network with $C=1$ since $u_q\le1$. With $L=1$ take **identical** arm laws $\Gamma\alpha\beta1_G\min(s_{abx},r_{abx})$ and trim equally to $g=t p^{-D}/2$. Their order bias is exactly zero for any smoothing. Thus (106.5) holds here even at bias budget zero, for both signs separately with the very same root flow. Any feasible flow supported on these arcs may also be used with $g=t|\Gamma|$. This proves activation as well as the bias statement in this experiment.

## 3. Direct planted-law comparison without rectangle domination

Let $U'$ be the roots of $\mathcal E$. Use the R35 planting law $R$ with root drawn by $m_{U'}$ and the two marked banks. Its hypotheses on widths and seen fractions hold by §2 and $m(U')\ge p^{-D}/2$. Let $Q_{ab}$ be their common positive cell inside $D_1$ and let $P_{ab},R_{ab}$ be the private ones. For each sign,
$$
 E_R[1_{ab=\sigma}J(a,b)]\ge t^2 p^{-2D}/4.                 \tag{27.3}
$$
In fact let $F(a,b,x)$ for marked markers be the sum of $m_q$ over $\mathcal E$ roots passing the guard for that triple, multiplied by the product of the two clipped private inventories on $D_1$ (independent of $q$ since a common root is never private). With zero extension elsewhere its $m^3$ integral is at least $t p^{-D}/2$ by the actual four-tuple count, since the product of the two unnormalized private masses dominates the helper-pair mass. The common clipped inventory dominates that root sum. Also $R(a,b)/(m_am_b)$ dominates the same root sum since both conditional sampling denominators and $m(U')$ are at most one. Hence the planted integrand against $m^3$ dominates $F^2$ pointwise. Jensen gives (27.3). This uses the common roots twice as a square with the two actual factors of the integrand, without adding overlapping budgets.

The input on arcs is nonvacuous on every hard R35 owner. Repeated removal of a maximum positive row while mass is above $1/2$ gives ordered edge mass at least $p^{-1-o(1)}$ by R35 (3), since atoms cannot supply the conditional maximum. A random bipartition then gives a cut of mass at least $p^{-2}$ eventually. Take $D_0=V$, one shore for $U$, and all opposite neighbors for $W_q$. The same proof works inside any prescribed polynomial-width stock with an adjusted fixed $D$.

For preassigned disjoint marker banks the common-pool count (27.1) does not by itself give (27.2). The missing step is a lower bound with those two prescribed marker colors, or an original-score contradiction to their segregation. The proof does not relabel an already fixed experiment.
