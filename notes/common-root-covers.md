# Common roots, neighborhood covers and clique ranks

**General Erdős–Hajnal remains open.** The finite result below turns failure of a mixed extension into a partition of the actual possible roots. It bounds a count of proper induced copies with an extra common neighbor. The loss depends only on the number of required negative bits and the clique profile. Section 5 gives a limitation of that partition.

Starting commits on [Astra](https://github.com/redlydi/Erdos-Hajnal-Research/commit/5ef1c8c5750c218da876626a619170a26f27f5fa), [Dot-1](https://github.com/redlydi/Erdos-Hajnal-Research/commit/f787ed30576dfd0455715c147db3bf6d9d663de4), [Dot-2](https://github.com/redlydi/Erdos-Hajnal-Research/commit/7a669f562f2675c0903e732a44a191fe96a9d75a) and [Dot-3](https://github.com/redlydi/Erdos-Hajnal-Research/commit/68c121e9afcc120e9139573a34c07e3375eba366) were checked before the argument.

The previous [simultaneous paths](simultaneous-paths.md) give no joint extension for arbitrary roots. The blocker debit in Dot-2 round 12 concerns stable sets on particular shores. Dot-3 rounds 16–18 need wide trace fibers, sufficiently small covariance, or legal switches. Dot-1's graphon exponent formula still needs a finite uniform bound. Here the only induction input is the proper graph in Section 4. No cross-bank independence, permission to switch bits, or extraction of a substitution hierarchy is assumed.

## 1. A cover bound with actual clique profiles

Work in a finite simple graph on $n$ vertices with clique number $W$. Write
$$
 L_B(j)=\max\{|X|:X\subseteq B,\ \omega(X)\le j\},\qquad L(j)=L_{V(G)}(j).
$$
In particular $L_B(0)=0$. Let $S,B$ be disjoint, $b=|B|>0$, and $D\subseteq B^q$ a nonempty family of ordered tuples, $q\ge1$. Suppose
$$
 S\subseteq \bigcup_{i=1}^q N(y_i)\quad\text{for every }y\in D.
$$
This is a simultaneous cover for each tuple. Define $d=|D|/b^q$. Choose positive integers $k_1,\ldots,k_q\le W$ satisfying
$$
 \sum_{i=1}^q L_B(k_i-1)< db.
$$
Then
$$
 |S|\le\sum_{i=1}^q\left(\prod_{j<i} k_j\right)L_S(W-k_i). \tag{1}
$$

**Proof.** At depth $i-1$ retain a prefix with conditional completion fraction strictly greater than $\sum_{j\ge i}L_B(k_j-1)/b$, counting completions in the full Cartesian power of $B$. The empty prefix qualifies. Call a next label good if the new fraction is strictly greater than the analogous remaining sum starting at $i+1$. There are more than $L_B(k_i-1)$ good labels, since the average of the fractions otherwise cannot exceed the current threshold. Choose an actual clique of $k_i$ such labels.

Of the sensors still assigned to this node, those adjacent to the entire clique have rank at most $W-k_i$ by joining the clique. Assign each other sensor to the first clique label it misses, in a fixed order. Append just that label to the prefix for its child. Each surviving sensor misses every prefix label. At the final step every good label finishes a member of $D$, so no sensor can survive this step. There are at most $\prod_{j<i}k_j$ nodes at the indicated depth. Summing the disjoint discharged sets proves (1). The selected clique need not be a tuple in $D$.

Set $T_q(k)=\sum_{i=0}^{q-1} k^i$. Choose $k$ least with $q L_B(k)\ge db$ and take every $k_i=k$. This gives
$$
 |S|\,|D|\le q b^{q-1}\max_{1\le k\le W} T_q(k)L_B(k)L_S(W-k). \tag{2}
$$
This form can be weak if the small-rank sets coincide. A stronger, disjoint version uses
$$
 M_q=\max_{X\cap Y=\varnothing,\ \omega(X)+\omega(Y)\le W}
 |X||Y|T_q(\omega(X)),
$$
where $X$ is nonempty. The maximum in (2) is at most $M_q$ since $B,S$ are disjoint and $T_q$ is nondecreasing. No actual join between the two maximizing sets is required.

## 2. A forced count inequality for arbitrary mixed extensions

Let $H$ have a distinguished vertex $v$, with $p$ neighbors and $q\ge1$ nonneighbors among the remaining $f=p+q$ labels. Put $F=H-v$, ordered with the positive labels first. Write $c_F(X)$ for the number of induced injections with these named roles into $X$. In an induced-$H$-free graph, for any disjoint banks $R,B$ with $b>0$,
$$
 \sum_{s\in R} c_F(N(s)\cap B)\ \le\ q b^{f-1}M_q. \tag{3}
$$

For each ordered positive prefix $a$ in $B^p$ let $S_a$ be the labels of $R$ adjacent to all of $a$. Let $D_a$ be the ordered completions in $B^q$ giving the true induced $F$. For every completion its neighborhoods must cover $S_a$, since a missed sensor gives exactly $H$. Each left-hand occurrence is counted among the $|S_a||D_a|$ pairs. Apply (2) and sum over at most $b^p$ prefixes. An empty prefix is allowed. All tests are against the same physical tuple.

Color vertices independently into $R,B$ with probabilities $1/(f+1),f/(f+1)$. Each counted unrestricted injection with a common neighbor survives with probability at least $1/(e(f+1))$. Thus, with the right side interpreted as an upper bound even when $B$ is empty,
$$
 \frac{\sum_s c_F(N(s))}{n^{f+1}}\le e(f+1)q\,\frac{M_q}{n^2}. \tag{4}
$$
In particular the left side counts the graph obtained by making $v$ universal. The argument can also use any sparse selection of actual completions in (1). It does not say that all copies admit such a universal vertex.

## 3. Exponent calculation

Suppose every nonempty $X$ satisfies $\omega(X)\ge W(|X|/n)^t$ for $t>0$. Then
$$
 M_q/n^2\le\max_{1\le k\le W}
 T_q(k)\left[\frac{k}{W}\left(1-\frac{k}{W}\right)\right]^{1/t}
 \le q W^{q-1}4^{-1/t}. \tag{5}
$$
Indeed, the two real widths are separately bounded by the powers of their normalized ranks. This is a clique-only estimate. For $q=1$ the branching loss vanishes. For the opposite orientation the entire calculation applies with stable ranks and the complementary target.

## 4. Inserting the bound in a least-counterexample argument

There is a useful refinement. Let $J$ be obtained by turning just $r\ge1$ of the $q$ nonedges at $v$ into edges. In (3)–(4) replace the left count by induced injections of $J$ (with $v$ in $R$ and all other roles in $B$ for (3)), and replace $q,M_q$ on the right by $r,M_r$. Indeed, fix all $f-r$ unchanged labels first and require their exact signs to the candidate root. The remaining $r$ labels must cover those candidates in each $F$ completion. The identical count now applies. Only a star of changes is allowed.

Assume a minimum-order EH failure. Passing to the complement preserves failure and minimality. Take the sparse orientation of [Section 2 of the previous note](simultaneous-paths.md), still calling the oriented target $H$, and use $n$ for the selected order. With $x=(1+\Delta)/n$, we have $x,t\to0$, $1/x=n^{o(1)}$, the inheritance of Section 3, and for all nonempty $U$
$$
 \frac{1+\min(\Delta(U),\Delta(\overline{U}))}{|U|}
 \ge x (|U|/n)^\lambda,\qquad \lambda\to0.
$$
Here the complement is taken on $U$. The last bound follows from minimality of the potential $P(U)|U|^{-c}y(U)^\eta$ there, with $P=\alpha\omega$, $y$ the left side, $\lambda=c/\eta$ and $P(U)\le P(G)$.

Choose a nonuniversal $v$, possible since complete graphs have EH. Taking $r=q$ always supplies an EH graph $J$. Indeed $F$ has EH by minimality. In a $J$-free graph on $m$ vertices, a neighborhood of size at least $\sqrt m$ gives the EH conclusion for $F$, and otherwise greedy independence gives at least $m/(1+\sqrt m)$. Finitely many small orders are absorbed by decreasing the exponent. More generally use any switched $J$ known to have EH.

By [Bucić, Fox and Pham, Theorem 4](https://arxiv.org/abs/2403.08303), fix $D\ge1$ such that at small $\epsilon$ either the induced injection density of $J$ is at least $\epsilon^D$ or there is a set of size at least $\epsilon^D n$ with edge or nonedge density at most $\epsilon$. Take $\epsilon=x^2$. The latter set has a subset of at least half its size with maximum closed degree fraction in that sign at most $4\epsilon+2/(\epsilon^D n)$ by degree trimming. This contradicts the floor $x(\epsilon^D/2)^\lambda=x^{1+o(1)}$. Thus for every such switch, eventually,
$$
 x^{2D}\le e(f+1)r\,M_r/n^2
 \le e(f+1)r^2 W^{r-1}4^{-1/t}. \tag{6}
$$
In particular
$$
 2D\,t\log(1/x)+(r-1)t\log W\ge\log4-O_H(t)
$$
for fixed choices of viral exponents. The unrestricted $r=q$ choice uses only proper-target induction. In the case $r=1$ the proof is just the complete pair of root and last-label fibers. For larger $r$ there need not be a single such pair covering the initial candidate set.

**First gap on this route.** Obtain a cover upper bound below the true switched-copy density for at least one permissible switch on a real inherited scope. In particular (6) would give a contradiction if the displayed log sum stayed strictly below $\log4$ by a fixed margin. Neither $t=o(1)$ nor $W,1/x=n^{o(1)}$ gives that comparison. For example $t=(\log n)^{-1/4}$ and $\log W=\log(1/x)=(\log n)^{1/2}$ pass those numerical tests and make even the first term diverge. These are formal parameters only. Complementing the graph may lose the favorable sparse orientation, and the degree floor does not make an arbitrary smaller switch viral. Even removing the branching factor alone leaves the $x^{2D}$ issue.

## 5. Why the number of branches can be large

Fix $q\ge2$ and a prime $w>q$. Take $q$ pairwise anticomplete row cliques of order $w$, each indexed by the field of order $w$. Sensors are vectors $s$ with $\sum s_i=0$. Each sensor misses exactly the row $s_i$ in clique $i$ and sees the rest of that clique. Partition the sensors into cosets of the line of direction $(1,\ldots,1,-(q-1))$ in this hyperplane. Make each coset a clique, with no edges between cosets. Every coordinate is bijective on a coset. A mixed clique takes labels from one coset and one row clique, so its selected sensors forbid as many distinct rows as their number. Hence the full clique number is $w$.

Take one row from each clique with coordinate sum nonzero. These tuples have density $1-1/w$ in the product of the designated banks and cover every sensor. In any coordinate order, after fixing the first $q-1$ missed rows exactly one sensor remains per prefix. Each of the $w^{q-1}$ prefixes occurs, and none of these sensors sees a full earlier row clique. At the final step every allowed last row sees that sensor. This realizes the full branching of the procedure using the designated coordinate cliques in the first $q-1$ steps. It gives no lower bound for all possible proofs of (2) or (6). In particular the sensor graph itself has a large independent set of coset representatives, and no least-counterexample assumptions are claimed.

## 6. Verification

[Python checks](../experiments/check_root_covers.py) enumerate all 32,768 labelled graphs of order six, five initial-segment sensor splits and $q=1,2,3$. For each split the test uses all covering tuples, allowing repetitions. The tests check the uniform choice in (1) and the product bound (2) whenever the tuple family is nonempty. They also check the modular projections and directions in nine small cases, including a direction adjustment when the last coefficient vanishes. A separate enumeration on all labelled five-vertex graphs checks 27,329 nonempty switched patterns with an absent four-vertex target on two bank splits, using the restricted profiles in (2). The variable-threshold argument and the asymptotic application are paper proofs. No Lean verification of these results or of general EH is claimed.
