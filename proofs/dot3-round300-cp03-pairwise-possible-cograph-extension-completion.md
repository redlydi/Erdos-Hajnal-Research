# R300 CP03 — Pairwise POSSIBLE extensions of a fixed cograph admit a joint abstract completion; high-price actual rank consequence

**PROVED finite combinatorial theorem + conditional alternate-cograph-owner rank gate.** Parent 405885994c8cab3b255d316838dbed7521ea9b1b. This is different from the FALSE claim that pairwise ACTUAL cograph extensions are jointly cograph (R298 counterexample). Here the intercandidate bits are FREE TO CHOOSE in a nominal graph. We then derive an actual rank budget when original price forces the opposite bits. No original R35 price transfer or unconditional EH.

## 1. Statement

Let O be a fixed finite actual cograph (nonempty, empty trivial). A collection of exterior candidate labels has prescribed individual adjacency words on O, each of which makes O+x cograph. Suppose for every distinct pair of candidates there exists SOME choice of their mutual bit (possibly different from actual graph) such that O+x+y is cograph. Then one can choose ALL candidate mutual bits simultaneously so that the graph induced by O and all candidates is cograph, with every prescribed original word to O unchanged.

This is a finite completion theorem for these very specific words; it is NOT an assertion that arbitrary pair marginals glue, or that the chosen bits are present in an arbitrary host.

## 2. Recursive proof via canonical cotree

Use the elementary cograph characterization proved in R298 CP03. At each nontrivial cograph node, write its canonical children: actual connected components for union label 0 (each singleton or connected), or complement connected components for join label 1. Children have uniform cross sign sigma of the root. Complement temporarily to consider sigma=0; all arguments symmetric in signs.

For a single candidate x in O+x cograph:
- It cannot be mixed in two distinct root children. Indeed if mixed in child A, there is an actual edge aa' in connected A with x adjacent to a and nonadjacent to a' (walk along a path across the boundary). If x has any neighbor b in another child, a'-a-x-b induces P4. Hence whenever mixed in A, x is anticomplete to ALL other children. Such x is a recursively admissible extension of A.
- If x is uniform on every child, let S_x be set of children complete to x (opposite sigma). If |S_x|=1, regard x as recursively attached to that unique child; it is anticomplete to all other children, and within that child its uniform adjacency individually gives a cograph. If |S_x|=0 or >=2, regard it as ROOT-LOCAL with anomaly subset S_x. This deterministic classification suffices; no unique cotree extension hypothesis. For singleton O, every extension uniformly sees its sole vertex; build a cograph of that vertex with groups of adjacent and nonadjacent candidate twins (choose their mutual signs appropriately by join/union), so base case holds. Empty O choose all candidates independent.

The recursively assigned candidates in any one child satisfy pairwise possibility on that child's actual core: restrict the possible O+x+y cograph to child union candidates. Induction supplies simultaneous cograph extensions of each child (the finite core size strictly decreases).

For two ROOT-LOCAL anomaly subsets S,T, they cannot overlap incomparable. If they do, pick actual child representatives a in S\T, b in T\S, c in S intersect T, all distinct children (actual cross nonedges). If xy assigned red, path a-x-y-b is induced P4. If xy blue, path a-x-c-y is induced P4. Both choices fail. Thus the finite family of nonempty root-local subsets is LAMINAR (equal, nested or disjoint).

Construct new cotree:
- Start with separately extended original child graphs as above, preserving all original cross signs between them by union operations.
- Organize distinct nonempty S sets in their inclusion forest. For each S recursively take disjoint union of graphs of maximal proper included sets and the extended old children in S not covered by one of them. Then COMPLETELY JOIN this graph with a cograph on all root-local candidates of the EXACT subset S (e.g. independent set). This adds opposite-root sign from each such candidate to every original child in S and no other original child, as required. Nested candidate-to-candidate signs are chosen by this join, disjoint signs by unions. The original O children remain mutually anticomplete because the only join operation adds a new candidate cluster to a previously formed union, never joins old child graphs to each other.
- At top disjoint-union the maximal set graphs, all remaining original children (already recursively extended), and the root-local empty-subset candidates as isolated labels.
Everything a genuine nominal cograph via recursion, and all candidate words into ORIGINAL O correct. Complement back for sigma=1. This proves theorem. No requirement all actual bits inside the original host between candidates equal the nominal ones.

## 3. Application to genuine high-price cograph blockers

Use separate global cograph-rank owner CP298.1 (NOT old R35). Fix actual cograph core O with slack d=1-q(O). High candidates x outside O have q_x>d/2 and individually extend O as above. Define actual compatibility graph P_O on high labels by adjacency iff at least one choice of x-y bit allows cograph extension of O. This graph depends only on actual core words, not observed x-y bit.

For any P_O edge xy, the ACTUAL sign must be a nonpermitted sign: if permitted, real O+x+y cograph has old weight>1. Therefore no pair of high candidates can have BOTH bits permitted. In particular identical literal O words impossible among high candidates because twins can be duplicated with either bit (closure of cograph substitution).

Take any actual clique K in compatibility graph P_O (pairwise POSSIBLE). By theorem, choose global nominal cograph extension on K, necessarily unique sign on each pair because both-permitted would violate old q. Actual induced graph on K is the COMPLEMENT of that nominal cograph restricted to K. Complement cograph, actual old q budget. Thus
   **sum_{x in K} q_x<=1 for every actual clique of P_O.** (300.8)
This is a genuine old-price clique-budget on the profile compatibility graph, even when insertion sites overlap, different depths or not an antichain. No requirement actual candidates form cograph with O; in fact they cannot pairwise with O by overrank. This strengthens CP300.2 antichain max-price bound structurally.

For a weak rank-blocked pair law W with same actual O, every record satisfying q_x,q_y>d/2 and O+x+y cograph after flipped bit is a genuine compatibility edge. Claim (300.8) gives price constraints on all its compatible-profile cliques. If this compatibility relation on candidate types is itself a cograph / certified quotient with appropriate actual constant sign, previous certified-profile width smoothing may apply, but (300.8) is NOT a homogeneous rank product for arbitrary P_O; cannot just assume cograph.

## 4. Honest obstruction: compatibility graphs can be arbitrary

Even for independent core O, nonempty distinct neighbor subsets S,T are pairwise possible iff laminar (disjoint or nested), with some empty/equal cases allowing both. Overlapping incomparable impossible by the two P4 tests; disjoint can attach by union, nested by join-in-level as proof. Any finite abstract graph R can be realized as the **incompatibility** graph of such profiles: core has one distinct label per edge of R and one private label per vertex. For each vertex v set S_v to the edge labels incident v and its private label. S,T never contain another (private), overlap iff corresponding vertices adjacent in R. Thus possible-profile graph is complement of arbitrary R. This construction is a set-system/cograph-core example, not a full positive cograph optimizer counterexample; old high-price feasibility constraints remain additional. It proves we must not assume laminarity of ALL high candidates merely because weak-law supported pairs admit some flip, nor claim this compatibility graph automatically H-free or EH-certified. The theorem supplies clique-budget and true complement structure on actual compatible cliques; missing step is low-information core/compatible-family coverage or rank/structural alternative for arbitrary H.

Finite exhaustive audit: all P4-free cores on 1–4 vertices and distinct candidate-word families of size 3–5 passing pairwise possibility, 15,490 instances, search over allowed bits found a simultaneous cograph in every case. Analytic proof above, no Lean. Original NRW and general EH remain OPEN.