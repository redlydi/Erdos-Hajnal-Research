# Dot-2 R41 — independent audit

**OPEN.** The proofs retain the original graph, old prior and old prices, except in explicit construction of reduced counterexamples. No counterexample below is a true fixed-\(H\) full original optimizer.

## Mathematical checks

1. **Graded matching:** separate independent re-derivation of sample counting and atom errors (MAX ordering and audit tracks). Foreign true \(e\)'s being absent precludes repeats on the other shore too; no width or grade dominance for that other shore is inferred. The signed radius is computed on each actual residual \(X\)-stock from the original degree bound; the atom term is discarded only after the uniform displayed estimate. A finite real mincut has one unary+cross bill, not different independently chosen receiver histories. Pulling out only \(X\) pays *each* projection. This is \(1-O(s)\) output, not raw or an unproved original inverse-max claim.
2. **Compound cut:** independent checks count bad rectangles by the \(A,B\) proper cap, and actual small cofibers by the \(S,A\) and \(S,B\) caps. No conditioning on a tiny separator or tiny rectangle is needed in the raw bound. The factor version uses actual complete old product, not an unnormalized powered measure as a probability.
3. **Star mask boxes:** independent event payment integrates the replaced physical coordinate of one source face. The all-corners event is Jensen on the genuine product; not independence of the sampled center events. Surviving variants really have different labels, with their actual mutual incidence unconstrained unless explicitly forced.
4. **Bounded score scale:** audit recomputed the two-clipped log packet bound \(e^{-g_i-1/(2e)}\) and actual expected crossing invoice \(4\sum m_{ii'}\); redundant endpoint deletions are overestimates, not double-credit. Source and target q_i are two actual laws on the *same* frame and same Z reservoir. Their join is one explicitly capped true flow. Terms with unused wing variants integrate out under the original frame product. Fixed \(j\) and bounded \(\xi\log p\) are essential for the stated fixed exponent. No ordinary full mass follows from a generic atom-power output.
5. **Packet obstruction:** the exact Palm normalization uses a convex combination of actual homogeneous sets, old prices and true unary marginals. Independence is only across sampled rows, not across the role labels of one row. The inclusion-priced probability bound holds for every subset projection. Pure-code orthogonality does not imply a rank contradiction, nor that any packet has ordinary polynomial mass.
6. **Raw versus atom barrier:** checked direct integer radius identity, source conditional count, and use of the candidate's proper leaf marginal on exceptional records. The old-atom bound and actual ambient degree can be satisfied by the construction; the inherited two-sign radius on the leaf banks cannot. The guarded overlay remains raw-only and conditional on a true hard input, not an exact fixed-age optimizer. The two-role specialization of the varying-age R53 control does not become a fixed-age counterexample just by pinning a real first vertex.
7. **Fixed-H obstruction:** the 8-vertex example excludes both signs and arbitrary fixed anchor traces. At most five used anchors ensures at least three bank labels; the one-bank mixed case is excluded by primeness. This is a structural obstruction to the matching-certificate shortcut, not to the underlying two-role gate with full optimization. If a smaller relative omission is used, it is verified in the particular hierarchy, not presumed for arbitrary fixed H.
8. **Operational:** no Lean run, no local Codex run, no paid API. All finite checks are supplementary. General EH, the arbitrary fixed-H narrow-role gate, and the construction of the initial common proper law are not asserted solved.

## Reproducible finite checks

One hosted integer enumeration used all \(16^3\) Boolean edge masks on three 2-label uniform banks and all normalized uniform nonempty sublaws of actual records: 2,397 nonempty boards, 8,547 sublaws, 29,673 nonzero pure-rectangle tests (formula (41.6), sharp prefactor 1), and 205,128 switched-tuple slot checks of the heavy-projection upper bound. Independent MAX audit additionally tested 4,164 directed defect tables on 2–4 roles with 333,540 assignments to three ordered records (strong connectivity iff only the diagonal full transversals, for constant ordered cross table); and 32,768 six-vertex graphs, 2,031,616 bipartitions/sign choices, 139,200 nonempty synchronized matching-cut witnesses, and 2,088,000 actual sign checks for their induced-prism realizeability. These tests are not an asymptotic proof.

Reproduce the exact eight-vertex obstruction using any Python 3 interpreter:

~~~python
from itertools import product, combinations
V = list(range(8))
E = {tuple(map(int, e)) for e in '02 04 05 07 13 14 15 17 23 36 37 46 47'.split()}
def adj(x,y): return tuple(sorted((x,y))) in E
def uniform(x,A): return len({adj(x,y) for y in A}) <= 1
for k in range(2,8):
    for A in combinations(V,k):
        assert not all(uniform(x,A) for x in V if x not in A)
count = {}
for color in product(range(3), repeat=8):
    A,B,U = [[x for x in V if color[x]==j] for j in range(3)]
    if not A or not B or len(A)+len(B)<3: continue
    if not all(uniform(x,A) and uniform(x,B) for x in U): continue
    count[len(U)] = 1+count.get(len(U),0)
    for e in [False,True]:
        assert max([sum(adj(x,y)==e for y in B) for x in A]
                 + [sum(adj(x,y)==e for x in A) for y in B]) >= 2
assert count == {0:254,1:16}
~~~

The branch's input snapshot was Dot-1 `0bb4e9a`, Dot-2 `9409650`, Dot-3 `b43ec3b`, Astra `3f57003`; compare fresh heads when re-entering.

**Late correction.** The bounded-score argument chooses a role differing from the removed vertex. If every role is an exact twin, the omitted graph is homogeneous and the elementary fixed-clique Ramsey bound plus the original radius sample already excludes the hard owner. An exact twin at a *particular* role is not used to infer breadth of a full last cofiber from proper caps. The separate triangle-flip proof was independently checked at the true dependent (Y,Z) step and at the exchangeable reference-slot count.
