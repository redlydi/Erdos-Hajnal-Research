# General Erdős–Hajnal via robust rank transfer

**OPEN.** No proof of the general conjecture. All graphs are finite, simple and nonempty unless specified. Write $A=\alpha(G), W=\omega(G), P=AW, n=|G|$. Logs below are base two. No priority claim is intended.

## 1. PROVEN — simultaneous ranks

Take disjoint nonempty blocks $B_i$ of sizes $m_i$. Fix $0<r<1/2$. In each block put
$$
 a_i=\min_{|X|\ge(1-r)m_i}\alpha(X),\qquad
 b_i=\min_{|Y|\ge(1-r)m_i}\omega(Y),
$$
where the minima range over subsets of that block. Define
$p_i=\min_{|U|\ge(1-2r)m_i}P(U)$ there. Then **$a_i b_i\ge p_i$**. Intersect the two minimizing sets. This step avoids losing a second power of the relative block size when the most useful stable sets and cliques live in different parts.

Each block supports a random stable set of *exactly* $a_i$ vertices with every inclusion probability at most $a_i/(rm_i)$. Greedily pack disjoint sets of this size until at least $rm_i$ vertices have been covered. Before every choice enough vertices remain by definition. Choose a packed set uniformly. The clique version holds independently.

Let $d_{ij}$ be actual edge density between blocks. For every nonempty index set S and $T=\sum_{i\in S}a_i$,
$$
 T^2\le A\left(T+2r^{-2}\sum_{i<j\in S} d_{ij}a_i a_j\right).\tag{1}
$$
Here and below the pair sum is over unordered pairs in S. Sample independently by block. The expected number of edges is at most the sum times $r^{-2}$. Choose an outcome at most the mean. On its T vertices repeatedly choose a minimum-degree vertex and remove its closed neighbourhood of size u. The selected vertices form a stable set of size $k\le A$. The sum of closed degrees drops by at least $u^2$, counting just the removed vertices. Hence $T^2\le k\sum u^2\le A(T+2e)$. For cliques exchange A with W, a with b and d with 1−d.

## 2. PROVEN — mixed templates and aggregate errors

Choose any graph F on block indices. Put
$$
 X=\max_{S\text{ stable in }F}\sum_{i\in S}a_i,\qquad
 Y=\max_{K\text{ clique in }F}\sum_{i\in K}b_i .
$$
For one maximizing S and K respectively define
$$
 u=\frac{2A}{r^2X^2}\sum_{i<j\in S}d_{ij}a_i a_j,\qquad
 v=\frac{2W}{r^2Y^2}\sum_{i<j\in K}(1-d_{ij})b_i b_j .
$$
For $u,v<1$, (1) gives $A\ge(1-u)X, W\ge(1-v)Y$. Only these two error sums are used. The maximizing sets may overlap.

For any perfect F this implies
$$
 \boxed{P\ge (1-u)(1-v)\sum_i p_i.}\tag{2}
$$
Indeed replace index i by a clique of size $b_i$. By the perfect graph replication lemma this graph admits a coloring with Y colors. Each color has a-weight at most X, so $\sum a_i b_i\le XY$. For cographs the same bound follows directly by induction. At a union the stable weights add and the clique weights take a maximum. At a join the operations reverse.

More generally if F has the property
$$
 \sum_i (s_i t_i)^q\le 1\quad(q\ge1)
$$
for every pair of nonnegative weights with s-sums at most one on stable sets and t-sums at most one on cliques, then
$$
 P\ge (1-u)(1-v)(\sum_i p_i^q)^{1/q}.\tag{3}
$$
Apply the property to $a_i/X,b_i/Y$. No such fixed q is presumed for unrestricted H-free templates.

A convenient sufficient condition for $u,v\le\lambda<1$ is
$$
 d_{ij}\le r^2\lambda/A\quad(ij\notin E(F)),\qquad
 1-d_{ij}\le r^2\lambda/W\quad(ij\in E(F))
$$
for distinct indices. The constants are independent of the number of blocks. An exact pair permits zero error. There is no assumption of a simultaneous transversal realizing all signs.

### PROVEN — overlapping reservoirs and local penalties

All of (1)–(3) remain valid for **overlapping** nonempty blocks if the stable-set error density counts equality or adjacency, and the clique error density counts equality or distinct nonadjacency. Densities use independent uniform draws from the two blocks. Their sum is $1+|B_i\cap B_j|/(m_i m_j)$. Use a separate labelled copy of each sampled vertex in every role and connect conflicting copies. Every independent set of this auxiliary graph projects injectively to a valid stable set or clique in G. The same probability estimate counts conflicts, including repeated vertices. In (4) require each block to be proper. This allows different rooted roles to reuse the same underlying pool, with an explicit charge for repetitions.

There is also a version without a global error cutoff. Write $d^0,d^1$ for these two error densities. For each index let
$$
 L_i=r^{-2}\max_{S\ni i\text{ stable in }F}\sum_{j\in S\setminus\{i\}} d^0_{ij}a_j,
 \qquad
 R_i=r^{-2}\max_{K\ni i\text{ clique in }F}\sum_{j\in K\setminus\{i\}} d^1_{ij}b_j .
$$
For every template satisfying the weight inequality in §2,
$$
 \boxed{P\ge\left(\sum_i
 \left[\frac{p_i}{(1+L_i)(1+R_i)}\right]^q\right)^{1/q}.}\tag{3a}
$$
To prove this fix a stable S and sample as before. In a random ordering of the conflict graph keep every copy preceding all its neighbours. These copies are independent. The expected number kept from role i conditional on the sample is the sum of $1/(1+\deg)$ there. Average also over the sample and a uniform one of its $a_i$ copies in that role. Its expected degree is at most $L_i$ by the same cross-pair count as (1). Convexity yields $A\ge\sum_{i\in S}a_i/(1+L_i)$. The clique version is dual. Normalize these discounted weights by A and W and apply the template inequality. Large error at a few indices can therefore be tolerated without discarding every index.

In particular, at a smallest violation the following test depends only on the two error matrices, block sizes and ambient ranks. Replace $a_j,b_j$ in the loads by A,W to get upper bounds $L'_i,R'_i$. For any perfect template and proper blocks,
$$
 \sum_i\frac{((1-2r)m_i/n)^c}{(1+L'_i)(1+R'_i)}<1.
$$
This last test can lose strength on high-degree rows. It avoids optimizing over internal homogeneous sets.

## 3. PROVEN — minimality, embedding, and an unconditional recursion

Fix $0<c<1$. A smallest H-free violation of $P\ge n^c$ has $P(U)\ge |U|^c$ on every nonempty proper induced subset, by heredity. In particular both individual ratios and the product ratio are at least $(|U|/n)^c$. For a pure pair the two local products add as a lower bound for P. Thus $|U|^c+|V|^c<n^c$ on every pure pair. More generally (3) on two or more blocks forces
$$
 (1-u)(1-v)(1-2r)^c
 \left(\sum_i (m_i/n)^{cq}\right)^{1/q}<1.\tag{4}
$$

Here is a direct general embedding test, including the cost of failure. Let $h=|H|\ge2,n\ge2h$, fix an ordering of H and start with h disjoint reservoirs of size $\lfloor n/h\rfloor$. Set $s=1/(256A), t=1/(256W)$. At step i require at least an s-fraction of neighbours in each future edge role and a t-fraction of nonneighbours in each future nonedge role. Pin a passing vertex and restrict every future reservoir accordingly. The size of role j after i pins is at least
$$
 \lfloor n/h\rfloor s^{e_j(i)}t^{i-e_j(i)}
$$
where $e_j(i)$ counts edges to the first i roles. Positive fractional bounds guarantee nonemptiness. If $P<n^c$ and $c(h-2)<1$, all reservoirs through the penultimate choice have polynomial lower bounds for fixed h. The last choice, if reached after a successful penultimate pin, needs just one vertex.

Failure at a step with a future role leaves at least a $1/h$ fraction of the current role failing against the same future role. This gives one pair with one of the two error bounds above for $r=1/4,\lambda=1/16$. Both sides have size at least
$$
 M=n/[2h^2(256\max(A,W))^{h-2}].
$$
For this two-block template one error is zero. By (2) one side contains an induced U of size at least $M/2$ with $P(U)\le(8/15)P$. This holds for **every** H-free graph of the stated size, with no criticality assumption.

Iterate while order is at least 2h. There are at most $\lfloor\log_{15/8}P\rfloor$ steps, since the product stays at least one. With $L=\log_2 P, a=\log_2(15/8), B=\log_2(4h^2)+8(h-2)$, this proves
$$
 \log_2 n<\log_2(2h)+BL/a+(h-2)(L^2/(2a)+L/2+a/8).
$$
Indeed the successive log products are at most $L-ja$ at step j starting at zero. Complete the square in $kL-ak(k-1)/2$. This recovers a square-root-log scale, weaker than the [published loglog improvement](https://academic.oup.com/imrn/article/2024/12/9991/7665320). The explicit local pair and aggregate tests are the point of this calculation. A single failure at fixed polynomial width does not pay for the next induction step.

## 4. CONDITIONAL — a precise sufficient packing lemma

**OPEN packing step.** For each H find constants $D,q\ge1$, independent of n and c, such that for every sufficiently small fixed positive c, any smallest violation in §3 admits k ≥ 2 disjoint blocks of size at least $n/k^D$, with a template satisfying §2's weight inequality at q, and aggregate errors $u,v\le1/(16q)$ at $r=1/4$. It suffices to do this for arbitrarily small c. The constants must be fixed before choosing c.

**Implication.** Choose $c\le1/(4q(D+1))$. The left side of (4) is at least
$$
 (1-1/(16q))^2 2^{-c} k^{1/q-Dc}
 \ge (1-1/(16q))^2 2^{3/(4q)}>1.
$$
For the last inequality raise to q and use Bernoulli twice, giving at least $(15/16)^2 2^{3/4}$. This yields the requested homogeneous exponent c/2. For bounded k the widths here are linear. For unbounded k they can be sublinear. No proof of this packing step follows from the one failed pin. As stated for minimal violations, it is vacuous if EH holds, so it is a target equivalent in existence strength.

**Alternative open step allowing large errors.** It also suffices to find constants $D\ge1,0<\rho\le1$ depending only on H, and, under the same minimality quantifiers, k ≥ 2 possibly overlapping proper blocks of width at least $n/k^D$ with a perfect template for which
$$
 \sum_i\frac{1}{(1+L'_i)(1+R'_i)}\ge k^\rho
$$
at $r=1/4$. The last test of §2 then gives $1>2^{-c} k^{\rho-Dc}$, impossible for $c\le\rho/(D+1)$. For instance it would suffice if the geometric mean of the k penalty products were at most $k^{1-\rho}$, by AM–GM on their reciprocals. The penalty budget here may grow polynomially. Merely repeating the same small pool is not free because coincidences count in both error matrices.

### PROVEN — reduction of the local test to a single sign

For the alternative step put $x_i=1/(1+L'_i)$ and $y_i=1/(1+R'_i)$. In fact, allow any template with the weight property at q. Put $B=(\sum_i(x_i y_i)^q)^{1/q}$. There is either a stable index set S with $\sum_S x_i\ge\sqrt B$ or a clique K with $\sum_K y_i\ge\sqrt B$. Otherwise normalization by the two actual maxima contradicts the weight property.

In the stable case set $e_{ij}=A d^0_{ij}/r^2$ for distinct indices in S, so $\sum_{j\ne i} e_{ij}\le L'_i$. For any $0<\theta\le1$ one can retain a subset J with
$
 |J|\ge\theta\sqrt B/4,\qquad
 \max_{i\in J}\sum_{j\in J\setminus\{i\}} e_{ij}\le\theta.
$
Indeed include i independently with probability $p_i=\theta x_i/2$. For the sampled set Q the expected sum of its internal row sums is
$
 2\sum_{i<j}e_{ij}p_i p_j\le\sum_i p_i^2 L'_i
 \le(\theta/2)\sum_i p_i .
$
Delete every row exceeding $\theta$. The expected number deleted is at most half the expected sample size, proving the claim. In the clique case use $W d^1_{ij}/r^2$ instead. This argument uses symmetry, so it does not assume one common vertex for all witnesses.

In particular for the perfect-template test with $B\ge k^\rho$ and $\theta=1$, the surviving family has size $l\ge k^{\rho/2}/4$. For $k\ge4^{4/\rho}$ this is at least $k^{\rho/4}$, and widths are at least $n/l^{4D/\rho}$. Conversely l blocks of one sign with these row sums at most one give local reciprocal sum at least $l/2$ by taking the empty or complete template. For l ≥ 4 this is at least $\sqrt l$. Thus for unbounded lengths the large-error formulation and a one-sign bounded-row formulation convert into each other with polynomial losses. For small k the direct inequality above avoids losing all but one block. The unresolved step is producing enough such roles in the first place.

**Tilted version.** Read [Dot-2 round 7](https://github.com/redlydi/Erdos-Hajnal-Research/blob/57fcfe5401f9438b00156af9d4fa0c3a87ec4b8a/notes/dot2-c6-polynomial-round-07.md). For a minimizer Z of $P(U)|U|^{-c}y(U)^\eta$, where $y(U)=(1+\min(\Delta(G[U]),\Delta(\overline G[U])))/|U|$, put $z=|Z|, y=y(Z)$. Restriction gives $y(U)\le yz/|U|$ and hence $P(U)/P(Z)\ge (|U|/z)^{c+\eta}$. Thus (4) holds with ≤, n replaced by z, and exponent $c+\eta$. If $k\ge y^{-b}$ and widths are at least $y^D z$ for fixed b,D>0, the left side is at least
$$
 (1-u)(1-v)2^{-(c+\eta)} y^{D(c+\eta)-b/q}.
$$
This diverges for y tending to zero if $D(c+\eta)<b/q$ and both errors stay bounded away from one. A density of order $y^2$ alone only implies $u\le A y^2/r^2$ for sparse template pairs. The lower bound $A\ge1/y$ in the sparse orientation provides no upper bound on this quantity. This is the unresolved change of scale.

**Why the weighted hypothesis matters.** For a class closed under substitution and induced subgraphs, the weight inequality on every member is equivalent to $P(G)\ge |G|^{1/q}$ throughout. Constants $1/A,1/W$ give one direction. For the other, assume $Z=\sum(s_i t_i)^q>1$, omit zero terms and take a rational probability vector p sufficiently close to $(s_i t_i)^q/Z$ that
$$
 H_2(p)+q\sum_i p_i\log_2(s_i t_i)>0 .
$$
At the indicated limit this expression equals $\log_2 Z$. In the l-fold lexicographic power restrict to words with letter counts $lp_i$ for multiples l of the common denominator. Their number is $2^{lH_2(p)-O(\log l)}$ by the multinomial formula. Products of s-weights have sum at most one on every stable set by induction on the first coordinate, and products of t-weights obey the dual assertion. On the chosen words each product is constant, giving $P\le2^{-l\sum p_i\log_2(s_i t_i)}$, a contradiction for large l. For a prime forbidden graph, substitution preserves freeness because a copy straddling several parts meets each in a module, hence in at most one vertex. This explains why one cannot assume the weight hypothesis merely from H-freeness of an unrestricted template.

## 5. REFUTED — shortcuts

1. **Vanishing density suffices for additive transfer.** In t disjoint five-cycles split each cycle into three consecutive vertices and the remaining two. The parts have products 4t and 2t, while the whole graph has product 4t. The cross density is $1/(3t)=2/(3A)$. For r small, even the sum of robust minima is at least $6t-2r(3t\cdot4+2t\cdot2)$, by counting intact components in each part. Thus the reciprocal scale in (2) matters even for triangle-free inputs. Complementation gives the other sign. These graphs need not be critical.
2. **Adding criticality alone repairs this.** Let $c\downarrow0, N=\lceil c^{-6/c}\rceil$ and take a random graph of edge probability c. With probability tending to one, both homogeneous numbers are at most $C c^{-1}\log N$, and every disjoint pair of sets of at least that order has density between c/2 and 3c/2. Indeed the first follows by a union bound over homogeneous sets. For sizes x,y the Chernoff failure cost $2\exp(-cxy/12)$ beats $N^{x+y}$ for sufficiently large absolute C, even after summing sizes. The product is below $N^c$ for small c. Choose a smallest induced violation F, of order n. Then $n>2^{1/c}$ since its product is at least two. The density cutoff is only polynomial in $\log n$, so all disjoint polynomial-sized cuts inherit the estimate for any fixed positive size exponent. On balanced halves the sum of local products is at least $2\lfloor n/2\rfloor^c$, asymptotically at least twice the global product up to a vanishing relative error. This example does **not** impose one fixed forbidden H.
3. **A pure pair alone always pays the mass cost.** Take two equal m-vertex triangle-free graphs with o(m²) edges and no linear anticomplete pair. Such graphs follow from edge probability $N^{-3/4}$ by deleting o(N) vertices meeting all triangles. Expected triangle count is $O(N^{3/4})$, and a union bound excludes empty pairs of width $N^{7/8}$. Use two copies and add independent fair crossing edges. The result is $K_5$-free. With high probability every vertex has at least n/5 neighbours and n/5 nonneighbours across, and crossing rectangles of linear widths are mixed by a union bound. In a pure pair with two linear sides, take the larger intersection of each side with a part. Different parts contradict crossing mixing, the same part contradicts sparsity or absence of empty linear pairs. Thus the smaller side is uniformly o(n), the larger at most 4n/5. Their c-masses sum to less than $n^c$ eventually for every fixed c>0. This rules out dropping the critical or terminal condition.

## 6. Scope and verification

Read-only snapshots of [Dot-1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/dbd7996aece7ba31421cbb167f1bf20cd00fa624/notes/dot1-c6-structure-round-08.md), [Dot-2](https://github.com/redlydi/Erdos-Hajnal-Research/blob/57fcfe5401f9438b00156af9d4fa0c3a87ec4b8a/notes/dot2-c6-polynomial-round-09.md) and [Dot-3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/a3f05d14ba5d50f48814cb56a05fbd638103eb76/notes/c6-vc-removal-round-06.md) distinguish nested cuts, actual bipartite contacts with spare shores and exclusive rooted contacts. The transfer here bypasses vertex synchronization when weighted total errors are small. Those contact results do not imply this hypothesis for arbitrary H. Polynomial Rödl extraction would already have [equivalent strength](https://arxiv.org/abs/2403.08303).

Run `lean formal/Robust.lean` with Lean 4.19.0 and Std. The formalized part takes closed-neighbourhood removal certificates and cleared error bounds as inputs. It proves the collision inequality, recursive union/join transfer, and their combined two-sign bound. In `robust`, L/D and M/F represent bounds on twice the sampled edge or nonedge counts divided by squared sample sizes. The graph-to-certificate construction, random packing, local penalties, general perfect graph extension, analytic estimates and open extraction are outside the Lean proof.
