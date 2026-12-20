# Recurrent Cartesian products with a common extension table

**PARTIAL.** Starting point [recurrent trace packets](recurrent-trace-packets.md) at [6f2fe84](https://github.com/redlydi/Erdos-Hajnal-Research/tree/6f2fe8420ac163d8059def4bf17d17331ec4e54f).

The new conclusion is a product on the **old roles too**. In each tested old subset there are disjoint wide sets for the old roles, every transversal of which is a job with the same full extension table. Positive entries can be witnessed by the same wide sets of new labels on the entire product. This makes the empty cut and the obstruction inside the wrong pattern simultaneous across a Cartesian product of different jobs. A separate version before sampling gives bounds in a graph with inherited ranks.

The construction uses an auxiliary copy of $F$ through a marked pair. Its vertices come from different copies of the current record with just the row in common. A move changes one vertex of this auxiliary copy, always preserving the whole of $F$. At the first blocked move we keep the record at the blocked position. This choice after forming the auxiliary copy is important. It lets us preserve arbitrary earlier constraints on the marked pair.

## 1. Hypotheses and statement

Assume a minimum-order EH failure, write $H$ for the orientation in use, fix $v$, and put $F=H-v$, $f=|F|$. The target is prime by substitution closure, so $v$ has both neighbours and nonneighbours. Use only a positive EH exponent $c_F$ for $F$ in the new pivot argument. As in [deletion ranks, §2](deletion-ranks-and-certified-cuts.md) and [common roles, §3](common-roles-and-minimal-missing-traces.md), take the initial induced sample $Q$ with
$$
 n=|Q|=p^{\omega(1)},\qquad \max(\alpha,\omega)(Q)\le p^{1+o(1)},\qquad
 \Delta(Q)\le4n/p .
$$
Here $p\to\infty$ and all fixed powers are independent of $\log_p n$. Simultaneous complementation, when needed, precedes the choice of $v$. The sampling input uses the two-sign degree floor on the original minimizer. It needs no upper relative degree bound on a later minimizer.

Fix a finite menu of existential tests on an ordered old copy of $F$. A test has a bounded positive number of additional distinct labels outside the whole old tuple and prescribes any subset of pair bits on these and the old labels. Include all external words and their projections, the mandatory tests of [recurrent packets, §1](recurrent-trace-packets.md), and any additional fixed tests desired. In particular include the menus in §5 below. Each prescribed pointed graph in the mandatory list has a known EH exponent.

**Product theorem.** On a subsequence one gets an induced $Q'\subset Q$ of order $m=\lceil p^K\rceil$, $K\to\infty$ slowly, and $U\subseteq Q'$ with
$$
 \Delta(Q')\le16m/p,\qquad
 \max(\alpha,\omega)(Q')\le p^{1+o(1)},\qquad |U|\ge mp^{-C}.
$$
There is **one pair of Boolean tables** for the menu, with all mandatory entries positive in both. The external table uses witnesses anywhere in $Q'$. The internal table uses witnesses in $U$. **On the same subsequence, for every fixed $b>0$** there is a fixed $D=D_b$ such that eventually for every $Y\subseteq U$ of size at least $p^{-b}|U|$ there are pairwise disjoint sets of size at least $mp^{-D}$ as follows.

* There is one set $P_i\subseteq Y$ for each old role $i$. **All** transversals of the $P_i$ induce $F$.
* For every positive test in either table there is a separate set in $Q'$ for each of its additional roles. For the internal table all these sets lie in $Y$ itself. Every transversal of the old and new sets works simultaneously for the positive tests. Even the unspecified cross bits between different roles may be fixed beforehand on the extracted family, before $Y$ is chosen.
* No negative test has a witness on **any** of the old transversals in its stated universe. This includes witnesses outside the chosen sets. In particular the internal table on these tuples remains identical in every induced domain between $Y$ and $U$.

For each fixed budget the union of its old products is itself a recurrent family with wide one-coordinate fibres. It has at least $m^f p^{-fD}$ jobs in each tested $Y$. Every positive test of arity $j$ has at least $(mp^{-D})^j$ witnesses through each job. In particular these are real wide sets of alternatives for simultaneous changes of several old coordinates. The constants may depend on the menu and the subsequence. The set $U$, its width exponent $C$, and the table are independent of $b$. There is no uniform bound on $D_b$ as $b$ increases or for an increasing menu.

The roles of the carriers follow [Dot-1, §1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/39fe0ea2eb6b4fa0333ef5209de395747c1110ea/notes/dot1-full-chain-and-local-completion-obstruction.md). In the spirit of [Dot-2, §3](https://github.com/redlydi/Erdos-Hajnal-Research/blob/7a669f562f2675c0903e732a44a191fe96a9d75a/notes/dot2-blocker-payment-round-12.md), we count completions over the original roles. Separate private neighbours cannot be identified as a common neighbour. No such identification is used below.

## 2. Keeping recurrence with distinguished coordinates

A record of length $r$ is an ordered injection into $Q$. Some fixed positions are designated local. They include the original old positions and, while deciding tests, the internal witnesses. Other positions are unrestricted in location. For $W\subseteq Q$ and a family $\mathcal R$ write $\mathcal R[Y]$ for the records whose local positions all lie in $Y\subseteq W$. Our invariant holds for each fixed positive integer $l$, with $E=E_l$ allowed to depend on $l$. Eventually
$$
 |W|\ge np^{-C_0},\qquad
 |\mathcal R[Y]|\ge n^r p^{-E}\quad (|Y|\ge p^{-l}|W|). \tag{1}
$$
The normalization uses $n$ even if $W$ has shrunk. Taking ceilings handles real budgets. The invariant survives restriction to any $W'$ of width at least $p^{-c}|W|$ for a fixed $c$, since budget $l+\lceil c\rceil$ on $W$ pays for budget $l$ on $W'$.

Use the following dichotomy for an arbitrary proposed family of length $a$ on the current old domain. Either it satisfies the count in (1) with $r=a$ at **every** fixed budget, or there is a fixed integer $c$ and a subsequence with a subset $W'$ of size at least $p^{-c}|W|$ on which the entire proposed count is less than $n^ap^{-s}$ for $s\to\infty$. Indeed failure at a fixed budget gives arbitrarily late failures for each successive integer exponent. Never change $c$ in this extraction.

1. For a finite colouring, test the first colour by the dichotomy. Keep it in the first case. Otherwise restrict to $W'$ and discard this colour. For each fixed new budget its loss is negligible against the inherited fixed-power bound. Repeat to keep one recurrent colour.
2. Suppose a record can be extended by $j$ fresh positions, by an arbitrary specified rule. Test the extended family, with $a=r+j$. The appended positions can themselves be designated local, in which case they too are tested in $Y$. In the first case keep the extensions. Otherwise retain the original records restricted to $W'$ and save the proposed extended records there as an exceptional list for erasure by sampling. We call this the stopped case. No assertion of literal absence in $Q$ follows from the count.

Only finitely many restrictions are made. Their exponents add to a constant independent of subsequent budgets. Simultaneous recurrence at all fixed budgets is what permits re-entry into a product part whose width exponent was unknown when the menu was chosen.

Start with an old $F$ and simultaneous disjoint witnesses of the mandatory tests, twice for the two tables. The internal lists and the old labels are local. For every fixed initial budget this satisfies (1) on $W=Q$. Indeed, by [common roles, §§1,4](common-roles-and-minimal-missing-traces.md) every set of size $k=\lceil p^B\rceil$ for $B$ sufficiently large and fixed contains such a record. The small-set extension lemma allows the finitely many lists to be chosen disjointly. Counting $k$-subsets of $Y$ through a record gives at least $(|Y|)_r/(k)_r\ge (|Y|/k)^r$ records, where $(u)_r$ is the falling factorial. Without the mandatory tests this follows directly from EH for $F$ and the rank cap.

Process each remaining test once for each table by operation 2, appending its fresh witnesses on success and designating the internal ones local. At this stage the records are **all** injections with the old copy and the positive tests accumulated so far, with the stated local positions in the current domain. In particular do not impose extra colours yet. A stopped list contains all disjoint joint occurrences of the then-positive tests and that extra test with their local positions on the restricted domain. Later we eliminate possible overlaps by using the full positive products. After the menu decisions, use operation 1 to fix all still unspecified bits among the retained positions. Call these $r_0$ positions the main positions. Everything subsequently adjoined is auxiliary.

## 3. From a single marked pair to a whole pure rectangle

We describe one operation for two distinct main positions, called row and column. Their recorded bit is $e\in\{0,1\}$. Earlier operations may have put arbitrarily complicated conditions on a record. We use only (1), the bit, the rank cap, and actual induced exclusion.

### 3.1. Make $f$ records with a common row

For each tested $Y$ let $d(w,x)$ count current length-$r$ records in $\mathcal R[Y]$ with row $w$ and column $x$. We have $d(w,x)\le n^{r-2}$. The sum in (1) implies that at least $n^2p^{-E}/2$ pairs have $d(w,x)\ge n^{r-2}p^{-E}/2$. At least $np^{-E}/4$ rows each have at least $np^{-E}/4$ such columns, by discarding rows below this threshold. For each of these rows the columns contain $n^f p^{-O(1)}$ labelled induced copies $(x_i:i\in F)$ of $F$, by counting $\lceil p^{2/c_F}\rceil$-sets. Every $x_i$ has bit $e$ to $w$.

For each $x_i$ take a separate record at $(w,x_i)$, all disjoint off $w$. When $r>2$, forbidding the other columns and already used labels discards at most $O_{f,r}(n^{r-3})$ options per record, negligible compared with the displayed bound. For $r=2$ there is nothing to discard. This gives
$$
 n^{1+f+f(r-2)}p^{-O(1)}
$$
enlarged records. Store the common row only once. Temporarily designate **all copies** of the previous local positions as local. This proves (1) at the same budget for the enlarged records. The family itself is defined by the copy and incidence conditions only. The thresholds depending on $Y$ were used only to count it.

### 3.2. Move the auxiliary vertices

Set $I=\{i\in F:H(v,i)\ne e\}$, which is nonempty. Order it arbitrarily. Start with the auxiliary copy $(x_i)$ and the row $w$. At a step with current copy $(u_j)$ and next $i\in I$, attempt to append a fresh label $y$ with
$$
 G(w,y)=1-e,\qquad G(y,u_j)=F(i,j)\quad(j\ne i). \tag{2}
$$
On success replace $u_i$ by $y$ in the current copy, preserving the past positions in the record. Apply operation 2 at each step. The number of still incorrect bits at $w$ decreases by exactly one on every successful move. All $F$ bits, including nonedges, are preserved. Completing the list would give an induced $H$ on $w$ and the current copy. Thus some step stops. In particular the process never assumes that a one-edge change of $H$ has EH.

At the stopped step $u_i=x_i$ is still the original label. Keep the $i$-th copy of the input record as the distinguished one. Restore its original main and local positions and regard **every other position** as auxiliary. Keep all labels, including the other copies. Relaxing the local designation preserves the lower count in (1) for the retained family. The actual records kept are the ones from the stopping restriction, so the exceptional list for this stop still applies. The anchors $u_j$, $j\ne i$, are all outside the distinguished main positions. In particular the condition in (2) apart from the row bit uses no other main coordinate.

Repeat §§3.1–3.2 for each of the $\binom{r_0}{2}$ pairs, reindexing after each step. The distinguished record always contains the previous histories for all pairs already treated. If the current length is $r$, the next is at most $1+f(r-1)+f$. This can be very expensive, but is bounded for a fixed menu. At most $f\binom{r_0}{2}$ extension decisions are needed after colouring.

### 3.3. Simultaneous projection

Suppose we are on an induced sample with no saved exceptional extension. In a retained family fix **all** auxiliary labels. Separate the main positions into disjoint pools by a colouring of physical labels, keeping records whose main labels have their prescribed colours. A random colouring with $r_0$ colours retains in expectation a fraction $r_0^{-r_0}$. Take the projections of this one retained family on the main positions.

For a processed pair choose any row $w$ and column $x'$ in its two projections. Pick a record giving $w$. The anchors of the stopped step are exactly the same as in a record giving $x'$. Hence $x'$ has all the required $F$ bits to those anchors. If it is the column of the first record, its bit to $w$ is $e$. Otherwise it is fresh for that stopped history. Indeed it is outside all fixed auxiliary labels, and its pool excludes every other main position in the first record. A bit $1-e$ would give the saved extension (2), impossible. Thus the product has bit $e$. This proof works simultaneously for every pair. It is the reason for keeping the histories and separating the pools.

The projection argument uses no assumption that two separately chosen petals agree. It obtains a product from actual forbidden moves with the same physical anchors.

## 4. Sampling, widths and the negative tests

Write $r$ for the final record length and $g$ for the number of final local positions. These are precisely the original $f$ old positions and all the internal witnesses. Fix an integer $b\ge1$. At budget $b+4$ take $E=E_{b+4}$ and keep as heavy local tuples those with at least $n^{r-g}p^{-E}/2$ completions. On every tested subset of $W$, the other tuples cost at most $n^rp^{-E}/2$. Thus each tested subset contains at least $n^gp^{-E}/2$ heavy tuples.

Choose $K\to\infty$ sufficiently slowly that $m^3\le n$ and $m^a p^{-s}=o(1)$ for every saved exceptional list of arity $a$ and bound $n^ap^{-s}$. A uniform $m$-sample from $Q$ misses all those lists with probability $1-o(1)$, by the first moment bound on ordered injections. Also $U=W\cap Q'$ has size at least $m|W|/(2n)$ with high probability. Conditional on its size, it is uniform in $W$. Apply the random-restriction lemma of [recurrent packets, §2](recurrent-trace-packets.md) to the heavy tuples on $W$ with $\delta=p^{-b-4}$ and lower density at least $p^{-E}/2$ in $|W|^g$ units. As $16\delta\le p^{-b}$ eventually, each tested $Y$ contains at least $m^g p^{-E_1}$ heavy local tuples, with a fixed $E_1$. This step applies the container argument only to the local positions.

Each sampled heavy tuple retains at least $m^{r-g}p^{-E-3}$ completions with high probability simultaneously. For $r=g$ this is immediate. Otherwise, conditional on the local positions, expose groups of $j=r-g$ fresh positions. At most $O_r(m n^{j-1})$ lists are spoiled at any step, so the conditional success probability is at least $p^{-E}/4$. Binomial domination gives failure probability $\exp(-\Omega_r(mp^{-E}))$ for obtaining $mp^{-E}/(16j)$ successful groups. Conditional on a sampled set with too few actual completions, random ordering of its remaining labels makes the expected number of successful groups at most $2mp^{-E-3}/j$. Hence the conditional chance of failure in that case is at least $1/2$. Doubling the exponential bound and summing over at most $m^g$ local positions proves the assertion. This argument does not condition the exposure on container success. The degree estimate follows by the conditional hypergeometric upper tail and a union bound, and the rank caps pass by restriction.

Each fixed integer $b$ has failure probability tending to zero. A slow diagonal imposes all budgets $1\le b\le b_*(p)$ with $b_*(p)\to\infty$ on one sample. Indeed for any finite initial segment the sum of the failure bounds tends to zero, so enlarge the segment only once that sum is small. Neither $W$ nor the earlier exceptional lists change with $b$. On this sample for each fixed budget every tested $Y$ now has at least $m^r p^{-E_2}$ records. Fixing the $r-r_0$ auxiliary labels by averaging and separating the pools as in §3.3 leaves at least $r_0^{-r_0}m^{r_0}p^{-E_2}$ main tuples. Each projection consequently has size at least $mp^{-D}$ for a fixed $D$. The local projections are in $Y$. By §3.3 the main projections realize the complete recorded graph on every transversal.

If a negative demand held anywhere on such an old transversal, fix its witnesses. Choose from the positive sets the witnesses of the tests that were already positive at that negative decision, avoiding the fixed extra witnesses. This is possible since every set has unbounded size and all sets are disjoint. Together these labels form one of the erased joint injections. The old transversal and all selected internal witnesses are in $W$, hence in the domain of the earlier decision. For an internal negative test the hypothetical extra witnesses are also in $W$ because they are required to lie in $U$. This contradiction proves the negative assertion. For projected words, a witness among unused old roles also gives an outside witness by the pivot tests, as in [common roles, §5](common-roles-and-minimal-missing-traces.md). This completes the product theorem.

## 5. The two alternatives on the products

Write $A=N_H(v)$, $d=|A|$, $B=V(F)\setminus A$. Use the following finite tests for every $S\subseteq A$. A row $w$ misses the whole old tuple $a$. The distinct new labels $y_i$, $i\in S$, see $w$ and match $a_i$ on **all other old labels**. Specify every internal graph on these replacements, leaving the pivot bits free. In particular call the test correct on $S$ if it specifies $H[S]$. The empty test with just the row is positive in both tables by the mandatory constant-zero test. Correctness on all of $A$ is impossible since the row, the replacements and the original $B$ would induce $H$.

**A single empty-cut conclusion in both cases.** Work in either table separately, with the universe and the available subsets for that table. The optimum can differ between the tables. Choose a largest $S$ with a positive correct test. For each tested $Y$, let $R$ be its row set and $L_j$ its replacement sets for this test. For $i\in A\setminus S$ form $Z_i$ as a union over all transversals $a$ of the old sets and $y$ of the $L_j$. For one such choice include $a_i$ and all $z$ in the stated universe outside $a$ and $y$ which agree with $a_i$ on all other old roles and have bits $H(i,j)$ to every $y_j$ for $j\in S$. Then
$$
 P_i\subseteq Z_i,\qquad R\text{ has no edges to }\bigcup_{i\in A\setminus S} Z_i . \tag{3}
$$
In fact each $w\in R$ misses every old label used in the product. If $wz$ were an edge for a new $z$, the old and new transversals defining $z$ work with this same $w$. They would realize the correct test on $S\cup\{i\}$, impossible by maximality. If $R$ meets the union, remove the overlap by splitting the two sides, retaining at least a third of each. Alternatively the $P_i$ are already disjoint from $R$. Formula (3) is about a union of actual replacement cells, without any requirement that unrelated cells be compatible. In the internal version both $R$ and all $P_i$ are in the same tested $Y$. No relative degree estimate inside $Y$ has been used.

**When full simultaneous hits are absent in the external table**, the old macroscopic estimate can also be kept across a product. Fix just one old transversal $a$. Every row outside and missing $a$ must miss some entire $P_i\setminus\{a_i\}$, $i\in A$. Otherwise disjointness provides a full tuple of replacements and some internal graph. Such a row also misses $a_i$. Consequently one $P_i$ has at least $(m-f(1+16m/p))/d$ rows anticomplete to it. Removing $P_i$ from that row set is harmless if $i$ has a neighbour in $F$, since the whole $P_i$ sees the corresponding anchor. If $i$ is isolated in $F$, use the full replacement cell at $a$ as in [recurrent packets, §4](recurrent-trace-packets.md): the full cells for $A$ are pairwise disjoint by primeness, and an isolated role's full cell includes every row missing $a$. Rows missing this whole cell form a stable set of size at most $p^{1+o(1)}$. Using these full cells in the pigeonhole argument excludes that role and gives a disjoint row side of size at least $m/(3d)$ for large $p$.

**When full simultaneous hits exist in the table under consideration**, among the positive full tests minimize the number of discrepancies of $K$ from $H[A]$. This integer is positive. Fix any wrong pair $i,j$, any old transversal, any row and the other replacement labels from this test's sets. At position $i$ allow the whole cell in that universe matching its required old bits, its edge to the row and its $K$ bits to the other fixed replacements, excluding occupied labels. Define the cell for $j$ in the same way. All distinct cross pairs of these cells have bit $K(i,j)$. Changing this bit alone would give a full positive test with one fewer discrepancy, contrary to minimality and the exact table. The two cells contain their respective wide replacement sets. The optimality assertion holds for every choice of fixed data in the product. The two full cells cannot in general be enlarged independently by taking unions over **different** fixed data. Equation (3) avoids this problem by keeping the same row set.

For example, one can reserve $\lfloor p^a\rfloor$ mutually disjoint old tuples, for any fixed $a$, and use the same new sets for every one. One can even split each old set into that many disjoint pieces of width at least $mp^{-D-a-1}$, with the prescribed bit between any two pieces of **different** roles. This controls their mutual cross bits except for the repeated roles. The index of a piece is not a new role.

## 6. Iterating inside the same sample and paying for both ranks

Let $J$ be the fixed graph on the local main positions, including all positive internal witnesses. Write $a=\alpha(J)$ and $c=\omega(J)$. Both are at least two by the mandatory two pivot bits. For each integer budget $l\ge1$ choose a nondecreasing integer bound $D_l$ as in §1. We can make $D_l\ge l+2$.

**Re-entry.** Put $b_0=1$, $b_{i+1}=D_{b_i}+1$. For any fixed depth $j$, start from a subset of $U$ of size at least $|U|p^{-b_0}$. Take the local product, then take another local product inside **each** of its parts, and continue for $j$ levels. The children at step $i$ have size at least $mp^{-D_{b_i}}\ge |U|p^{-b_{i+1}}$. This proves that the next call is permitted on this very sample. Distinct parents are disjoint. The first different roles give every cross bit between the descendants. Thus there are actual parts for the lexicographic power $J^{\circ j}$, of widths at least $|U|p^{-b_j}$. The tables at each node hold for its designated old positions. Their internal positive tests can use the sibling positions. External witnesses from distinct nodes need not be disjoint or have prescribed mutual bits.

In particular we can select $a^j$ pairwise anticomplete parts or $c^j$ pairwise complete parts. Independent sets, respectively cliques, chosen in those parts can be added exactly. No error estimates or transferred lower ranks are needed. If a sequence of nested products of depth $j=j(p)$ were obtained by the same construction, its existence alone would give $\max(a,c)^j\le p^{1+o(1)}$. The theorem allows the depth to grow sufficiently slowly by diagonalization. It gives no lower rate comparable with $\log p$.

**Actual rank payment.** Define $A_i$ and $C_i$ as the separate minima of $\alpha(D)$ and $\omega(D)$ over $D\subseteq U$ with $|D|\ge |U|p^{-b_i}$. For each fixed $i$ and all late samples,
$$
 A_i\ge a A_{i+1},\qquad C_i\ge c C_{i+1}. \tag{4}
$$
In the local product inside any such $D$, take a stable index set of size $a$. Each corresponding child has stability number at least $A_{i+1}$, and the actual sets add. Use a clique index set for the other inequality. The two minimizers may differ. The product $A_i C_i$ need not be the minimum product of the ranks.

Here is a way to make both lower bounds refer to **one** chosen domain and avoid any transfer of degrees. Fix $0<\varepsilon<1$ and any fixed positive integer $q$ of further levels. Put $L=\lceil 4/\varepsilon\rceil$. Let
$$
 M_i=\min_{D\subseteq U,\ |D|\ge |U|p^{-b_i}}\alpha(D)\omega(D).
$$
For some $i\in\{0,q,2q,\ldots,(L-1)q\}$ we have $M_{i+q}\ge p^{-\varepsilon}M_i$, since otherwise telescoping from $M_0\le p^{2+o(1)}$ gives $M_{Lq}<1$. Take a minimizer $D$ at $i$. For **every** $Z\subseteq D$ of size at least $|U|p^{-b_{i+q}}$, monotonicity of the opposite rank gives
$$
 \alpha(Z)\ge p^{-\varepsilon}\alpha(D),\qquad
 \omega(Z)\ge p^{-\varepsilon}\omega(D). \tag{5}
$$
The products with their internal tables can be nested $q$ levels in $D$, and all the resulting parts meet this threshold. All widths used here are at least $mp^{-C-b_{Lq}}$. The ambient degree estimate is still only on $Q'$.

This gives a specific remaining implication on the very domain carrying the tables. More than $p^\varepsilon$ disjoint sets of threshold size in this $D$, pairwise anticomplete or pairwise complete, would contradict (5). The construction supplies $a^q$ or $c^q$, where $q$ is fixed before $p$. One can let $q$ grow and $\varepsilon$ decrease sufficiently slowly, but (5) itself forces $\max(a,c)^q\le p^\varepsilon$ over the proved range. To close by depth alone would require crossing that threshold with the widths still paid for, or forcing more aligned parts from different products. The strict decrease in §3.2 stops at a pure cut. It does not decrease the number of possible tables on the next child, where the same table is available again.

## 7. The version with inherited rank and the remaining inequality

There is a useful way to avoid transporting a rank lower bound from a sample. Start afresh on the rank-minimized carrier $Q_*$ of [reachable switches, §3](reachable-switches-and-anchored-rectangles.md), of order $N=p^{\omega(1)}$. It has both ranks at most $p^{1+o(1)}$ and for $R=\alpha,\omega$,
$$
 R(D)\ge R(Q_*)(|D|/N)^t,\qquad t=o(1).
$$
No upper relative degree bound is needed. Apply §§2–3 there, for instance with any fixed graph $J$ having EH as the main graph, all its positions old, and no extra tests. The initial count follows by counting polynomial-size subsets exactly as in §2. Use the same auxiliary $F$ for every marked pair, regardless of $J$.

Before sampling, delete from the final records those with more than $Np^{-s/2}$ successful fresh moves at any stopped pair whose saved list has bound $N^{a+1}p^{-s}$ for length-$a$ histories. There are at most $N^a p^{-s/2}$ bad histories there and at most $N^{r-a}$ ways to extend any one to a final record. The loss is negligible in (1). Fix the auxiliary positions and separate the main pools exactly as before. Each chosen row now has at most $Np^{-s/2}$ wrong bits into its opposite projection, since every such wrong bit is a fresh successful move. Therefore all cross error densities are smaller than every fixed inverse power of $p$ on sets of width at least $Np^{-D_J}$, for fixed $D_J$. This version makes no claim of exact emptiness of tests in $Q_*$. It works in any prescribed pair ordering.

In particular for each fixed $k$ both the complete and empty $k$-vertex patterns have such products. Here is a precise size test for finishing on this carrier. Let $u_1,\ldots,u_k$ be the relative widths of disjoint parts, and suppose every pair has error density at most $p^{-2}$ for one homogeneous bit. Set $R$ to its rank. If $k\le p^{1/4}$, then
$$
 \sum_{i=1}^{k}(u_i/2)^t\le 1. \tag{6}
$$
Indeed, remove from each part labels sending more than a $p^{-3/2}$ error fraction to any later original part. This costs a fraction at most $kp^{-1/2}$. Choose a maximum homogeneous set in the first remaining part, then in successive parts after discarding all conflicts with earlier choices. The previously chosen labels together have size at most $R(Q_*)$, so these further removals cost at most $p^{1+o(1)}p^{-3/2}$ of the original part. At least half always remains. Apply inheritance inside each remainder and add the compatible sets. This proves (6).

**Remaining step for this route.** Force a homogeneous collection violating (6), for example $p^\xi$ parts of a fixed inverse-power width for some $0<\xi<1/4$. For equal widths $u$ the strict violation is exactly $u>2k^{-1/t}$. The fixed-$k$ theorem only gives $u\ge p^{-D_k}$, which does not imply $t(D_k\log p+\log 2)<\log k$. Nor does (3) control pairs between parts of a repeated role. Splitting a part preserves only its external bits. No upper bound on the growth of $D_k$ relative to this rank threshold is proved.

## 8. A limit of the product inference

Even simultaneous products of **every fixed ordinary graph** in every fixed-power scope do not force the rank gain. The following example concerns this projection of the result. It does not have the global exclusion or the common negative table of the theorem.

For integer $p\to\infty$ take a graph $T_p$ on $p$ vertices with both ranks at most $4\log_2 p$ such that every subset of at least $\lceil\sqrt p\rceil$ vertices contains every graph of order at most $l(p)$, where $l(p)\to\infty$ slowly. For completeness, use independent fair edges. The homogeneous bound follows by the union bound $2\binom p a2^{-\binom a2}$ for $a=\lceil 4\log_2 p\rceil$. For fixed $j\ge2$ in a set of size $s=\lceil\sqrt p\rceil$ one can greedily pack $\Omega_j(s^2)$ $j$-sets meeting pairwise in at most one label, since one choice rules out at most $\binom j2\binom{s-2}{j-2}$. The prescribed labelled outcomes on these sets are independent. The failure probability $\exp(-\Omega_j(s^2))$ beats the at most $p^s$ choices of the original set and the finite list of patterns. Diagonalize over $j$. Singletons are immediate.

Take the lexicographic power of depth $k=\lfloor\sqrt{\log p}\rfloor$, order $M=p^k$. Each ordinary rank is at most $(4\log_2 p)^k=p^{o(1)}$ by multiplying the ranks at each level. For any fixed $B$ and $|Y|\ge Mp^{-B}$, start at the root and call a child heavy if it contains at least $1/(2p)$ of the current $Y$-mass. The heavy children carry at least half the mass. If there are fewer than $\lceil\sqrt p\rceil$ of them, a heaviest child retains at least $1/(2\lceil\sqrt p\rceil)$ of the mass, increasing relative density by a factor at least $p^{1/3}$ eventually. Thus within $\lceil 3B\rceil+2$ levels one reaches enough heavy children. Any fixed graph occurs on these indices, so the intersections of the corresponding children with $Y$ give an exact product of relative widths at least $p^{-O_B(1)}$. This argument works for all $Y$ at once.

One may enforce inheritance on the dense example by minimizing $\alpha(D)\omega(D)(M/|D|)^t$ with $t=\sqrt{\log_p((4\log_2 p)^{2k})}$. This gives a minimizer of size at least $Mp^{-t}$ by comparison to the whole graph. Both individual ranks inherit with exponent $t$ by monotonicity of the other rank. The product statement survives with $B+1$ in place of $B$. Even singletons cannot give $p^\xi$ homogeneous parts there for a fixed $\xi>0$. Separately, a disjoint union of $p$ identical original powers has maximum degree below its order divided by $p$ and ranks at most $p^{1+o(1)}$. Some component has at least the global relative $Y$-density, so the same product property persists with one more power lost in width. This sparse version does not assert inheritance. Both examples contain $H$.

Thus a finish has to exploit more than the availability of arbitrary fixed ordinary products. The exact negative table and the common unions in (3) remain available for that purpose.

### 8.1. The actual missing word can persist at growing depth in either branch

Here is a second test with an actual negative word in the entire host at the designated jobs. Use $H=C_5$ and old path $0,1,2,3$ with missing word $1001$. Choose either of two fixed quotient graphs $T$.

* For empty cuts take the [19-vertex shell](all-proper-traces-without-cycle.md). The only outside vertex missing all four path labels is the isolated mask-zero vertex. The fifteen other words are present.
* For a wrong pattern take the path and three more labels $w,y,z$, adding exactly $wy,wz,yz,y1,z2$ (here $y1$ and $z2$ denote edges to path labels). The endpoints of the path are leaves. Removing them leaves five vertices with six edges, so there is no induced five-cycle. The row $w$ misses the old tuple and hits the two full replacements $y,z$. Their edge is the wrong bit.

Take $j=\lfloor\sqrt{\log p}\rfloor$ levels of lexicographic substitution by $T$. Replace each terminal vertex by the same graph $B_p$ of order $N=\lceil p^j\rceil$ with both ranks at most $4\log_2 N$ and containing $C_5$. Such graphs follow from the random-graph argument above. Finally take $p$ disjoint copies. The order $m=p|T|^j N$ is $p^{\omega(1)}$, the maximum degree is below $m/p$, and the homogeneous number is at most $p|T|^j 4\log_2 N=p^{1+o(1)}$.

At **each** of the $j$ quotient levels inside a component, select one vertex from each of the four path children of a node. Their whole Cartesian product consists of induced paths. No selected path can be extended to an induced $C_5$ anywhere in the host. A vertex outside the node has constant trace, a vertex in another child has its quotient trace, and a vertex inside a path child cannot have the required bits on the other three roles. Equivalently a crossing $C_5$ must use distinct children by primeness. In the first example the fifteen words persist through the other children. Both endpoint replacements must be inside the node because their required traces are mixed. A row outside the node missing the path has no edge to either replacement. Inside, such a row is in the isolated child, which cannot itself supply an endpoint replacement. Thus the empty alternative persists. In the second example the three extra children still supply the wrong product. All child sizes throughout the selected levels are at least $N=m p^{-1-o(1)}$.

These examples show why a monotone rule that inspects only the two local outcomes and the finite word table cannot charge a fixed improvement at every nested occurrence. The shell repeats its same fifteen words. For the second example, if desired, restrict the levels to those with a common word table by finite pigeonhole along a nested chain. They do **not** refute the recurrence theorem or EH. The terminal graph contains the target, and a whole terminal cell of relative width $p^{-1-o(1)}$ contains no designated splitting path. This is precisely where a proof using recurrence on every polynomial-width subset would have additional information.

## 9. Verification scope

Run `python3 experiments/check_recurrent_products.py` from the repository root with assertions enabled. The script tests both starting signs and every move order on the specified replacement diagrams for the five-cycle, six-cycle and triangular prism. It checks the [15/16 shell](all-proper-traces-without-cycle.md) and its square, the union calculation in (3) on a two-role model, enumerates 32,768 three-role bit tables with targets and checks the pool-separation step in a finite model. These are tests of the finite operations. The extraction and rank arguments are paper proofs. There is no Lean verification of this note and no claim of a general EH exponent.
