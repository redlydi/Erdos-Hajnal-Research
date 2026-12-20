# Arbitrarily deep same-apex full-projection obstruction

**Proven for the explicit recursive family. Not a normalized counterexample and not a counterexample to Erdős–Hajnal.** Dot-2 [checked depths 1 and 2](https://github.com/redlydi/Erdos-Hajnal-Research/blob/552ce7d93fb9170f10f75abd6fb29c97b1641491/experiments/check-round25-recursive-word-fixture.mjs). Both the realization and the C5-free proof below work for every finite depth. An independent finite-state check is also supplied.

## 1. Literal vertices and edges

Fix any integer depth h≥1. Internal nodes and terminal labels are words over {0,1,2,3} in the complete ordered quaternary tree: terminals have length h; other nodes have length <h. At each internal node p put 15 distinct donor labels (p,m), one for every four-bit mask m except decimal 9. There is one extra apex x. The total graph has 4^h terminals, 5(4^h−1) donors and one apex. Port order is 0–1–2–3. The following bits describe the **actual** undirected graph.

* Between different terminals use the P4 bit of their diverging child indices.
* A donor at p sees all terminals inside child j by its mask bit j. To a terminal outside p use the P4 bit at the first divergence.
* Two donors at disjoint tree nodes are adjacent. At the same node the only nonedges have mask pairs (1,4), (1,12), (2,8), (3,8). Between an ancestor donor and a strict descendant donor, the only nonedges are ancestor mask 1 into child 3 and ancestor mask 8 into child 0.
* x is complete to all donors and anticomplete to all terminals.

All parts are genuine disjoint physical sets. Work in this orientation; complement statements switch all bits.

## 2. Every terminal P4 has one common pool of fifteen proper words

Every terminal P4 meets four different children at its first split node q. Indeed its terminal intersection with any child, if nonempty, is a module of the induced P4. Because P4 is prime and the copy meets several children at q, each child contains at most one label. Up to reversing path order, the four roles are the four ordered children. All 15 masks occur on this very core through the actual donors at q, hence within N(x). A donor outside q, including a strict ancestor of q, has a constant word on the core. A donor strictly within child j of q cannot give endpoint-only word 9: its bits to the other three roles are the row of child j on P4. For j=0,3 one far endpoint is absent; for j=1,2 the far endpoint is absent and a forbidden middle bit is present. This also covers any donor whose local bit on its own child is unknown. The omitted mask is invariant under path reversal. Thus the pool N(x) gives exactly 15 words on EVERY terminal P4, with all proper-coordinate projections full.

## 3. No induced C5 at any depth: analytic proof

**A.** If two donors are nonadjacent, they cannot have opposite exclusive contacts to two ADJACENT terminals. For two donors at the same node, each of the four explicit nonedge mask pairs has disjoint opposite differences among child indices, and no P4 edges connect the opposite differences. Outside their shared node they have identical terminal bits. For an ancestor nonedge of type (mask 1, child 3), the only ancestor-exclusive index within its node is 0 and the descendant-exclusive terminals can only be in children 2 or 3. There is no P4 adjacency between child 0 and these children. Outside that node both have identical bits. The mask-8 case is its reflection.

**B.** The complement on all donors is a cograph. The connected parts at a node are built by joining its mask-1 singleton to the disjoint union of mask 4, mask 12 and the complete child-3 donor subtree in the complement; and its mask-8 singleton to the disjoint union of mask 2, mask 3 and the child-0 donor subtree. The child-1 and child-2 donor subtrees and the other local masks are further disjoint components. This description uses only disjoint union and complete join with a singleton, and directly accounts for every listed complement edge. It implies the donor graph is also a cograph.

If x is in a putative C5, its two cycle neighbors must be nonadjacent donors, its two nonneighbors adjacent terminals, contrary to A. Now suppose x is absent; count donors on the cycle.

* Zero donors: the terminal graph is an iterated actual P4 substitution. An induced C5 in a substitution either lies in one module, or, by primeness of C5, uses at most one label per child and projects to C5. This proves impossibility by induction; P4 is too small to contain C5.
* One donor: its four terminal cycle labels induce P4; the donor would realize prohibited word 9 by §2.
* Two nonadjacent donors: reading the C5 gives two adjacent terminals with opposite exclusive contacts to the donors, contrary to A.
* Two adjacent donors: the other three labels form a terminal P3. At its first split q, if only two children are used, the two endpoints share a child, and the center lies in an adjacent child (otherwise it is not P3). Any donor distinguishing the endpoints must lie in their shared child; every such donor sees the center. This contradicts the required cycle bits. With three children, they are consecutive, either 0,1,2 or 1,2,3. In the case 0,1,2, the donor seeing only the left endpoint must be the same-node mask 1 (mask 9 is unavailable). The donor seeing only the right endpoint is same-node 4 or 12, or is strictly below unused child 3. To verify the latter alternatives, a donor in used child 0 or 2 sees center 1; one in child 1 sees both endpoints. Outside q all bits are equal. Each permissible right donor is nonadjacent to mask 1, contradiction. Reflection proves the other case.
* Three donors and adjacent terminals: the \(P_3\) on donors has nonadjacent endpoints with opposite exclusive contacts to the two adjacent terminals; apply A.
* Three donors and nonadjacent terminals: in the **complement on donors**, they form a P3 with center c seeing both terminals in the original graph and each leaf seeing exactly one. A complement neighbor of c at a strict ancestor is adjacent in the complement to all other complement neighbors of c: descendant neighbors remain in the ancestor's exceptional child, and for two ancestor neighbors the higher exceptional child contains the lower one. Thus neither leaf of this complement P3 is a strict ancestor. A nonspecial mask has at most one remaining complement neighbor, so c is mask 1 or 8 at some node p. If mask 1, every remaining complement neighbor is local mask 4/12 or below child 3. All share c's terminal bits outside p, so for the two terminals to distinguish the leaves while c sees both, both must be in child 0 of p. Every listed complement neighbor misses all such terminals, contradiction. Reflect for mask 8.
* Four or five donors: they would induce a P4 or C5 in the donor graph, contrary to B.

There is therefore no induced C5. Primeness used above is elementary: for P4 or C5, starting from any two vertices in a module, successively add any outside discriminator; checking pairs by path reflection or cycle symmetry forces the entire graph, unless the starting module was a singleton.

## 4. Independent finite-state audit, not a depth cutoff

The program [check-round44-recursive-profile-closure.js](../experiments/check-round44-recursive-profile-closure.js) stores all induced colored profiles on ≤5 labels (terminal versus donor) BEFORE adding x. The four subtrees interact only by original child indices and terminal/donor colors. Root donors interact with each child only by its index and the color. Thus the profile recurrence is exact: any selected labels induce one generated profile, and any generated profile is realized by independently choosing witnesses in the four disjoint literal child subtrees. Color-preserving canonicalization changes only label names. Appending x with its prescribed bits to all order-four profiles checks the cycles containing x. The five-label 2-regular test is exact because a simple 2-regular graph on five vertices is connected.

Profile counts at sizes 0,..,5:
    depth 0: 1 1 0 0 0 0
    depth 1: 1 2 6 16 48 137
    depth 2: 1 2 6 20 83 395
    depth 3: 1 2 6 20 85 427
    depth 4: 1 2 6 20 85 429
Depth 4 is an exact fixed point as a SET of profiles, not just in counts. No forbidden profile occurs up to it, hence none can appear at any depth. The case proof above does not rely on computation.

The omitted word persists at arbitrarily many levels on the same apex. This conclusion is stronger than the two previously checked levels but does not assert that every missing-word system resembles this graph. The separate weighted audit examines exactly that distinction.

