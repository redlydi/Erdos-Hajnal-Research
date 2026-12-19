# All fifteen other words can coexist without the missing five-cycle

This tests the last step of [the common-role lemma](common-roles-and-minimal-missing-traces.md). A single induced path on four vertices can have every external word except the one that closes an induced five-cycle, even with arbitrarily many representatives of every present word and common genuine repair cores. The example has large homogeneous sets. It is not a counterexample to EH or to an inference using the full rank hypotheses.

Use the induced path $0,1,2,3$ in this order. A word has mask $\sum_{j=0}^3 2^j b_j$. The missing mask is $9$, for the two endpoints. Add a vertex $u_t$ for each other mask $0\le t<16$ with the prescribed trace. The only edges among added vertices are
$$
 (5,11),\quad(7,11),\quad(10,13),\quad(13,14)
$$
in mask notation. Call this graph $T$. It has 19 vertices and 37 edges.

**Finite verification.** The following exhaustive decision procedure checks the construction. For each of the $\binom{19}{5}=11628$ five-sets, count the five degrees within the set. Exactly zero give five twos. This is equivalent to induced-$C_5$ exclusion since a simple 2-regular graph of order five is a single cycle. [The direct integer implementation](../experiments/check_common_roles.py) also checks that each displayed additional edge is forced by a five-set containing its ends and three path vertices. A separate Wolfram adjacency-matrix enumeration returned 37 edges, 11628 tested sets, zero cycles and missing mask 9.

**Simultaneous enlargement.** Replace the vertices of $T$ by stable cells of equal size $d$. This preserves exclusion because $C_5$ is prime: any copy crossing cells would use distinct cells, and no cell contains a cycle. Use the union of the four path cells as the old domain. Every induced four-vertex path there takes exactly one label per cell by primeness of the path. Reversing the path preserves the missing mask. Every such path has at least $d$ representatives of each of the fifteen present words at once. All its proper restrictions are realized. For each coordinate $j$ the cell of mask $9\mathbin{\mathrm{xor}}2^j$ is a whole opposite-bit rectangle with the old $j$-th cell. Those four new cells are disjoint.

There is also a common-core version. For $b=0,1$ let $J_b$ be a five-cycle with a single pair changed to bit $b$, marking that pair and choosing a port. Replace that port in $J_0$ by the enlarged $T$, and replace the chosen port in $J_1$ by the entire result. All other quotient roles may themselves be stable cells of size $d$. Both quotients omit $C_5$ by edge count, so primeness again gives exclusion. For each sign the four other quotient roles give simultaneous completions for **all** old labels at the chosen port. External labels have constant trace on the old path, preserving its fifteen-word description. Deleting fewer than $d$ labels cannot destroy any of these fifteen words or the two common templates on a surviving path.

Thus even a full list of simultaneous one-error witnesses, extended to every other possible word, does not by itself fill the last word. The internal order of the four old cells still gives large stable sets. A global argument would have to use more than the displayed traces around a family of paths.
