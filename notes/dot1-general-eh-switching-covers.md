# Chord hierarchy extensions: diagonal switches and a depth budget

**PROVEN conditional transfers. OPEN:** extract their hypotheses from forbidding one arbitrary H. This augments [round 2](dot1-general-eh-chord-hierarchies.md).

## 1. Diagonal antipodal toggle

In one child-pair-uniform hierarchy node suppose a two-role subtable of its cross matrices, in the two possible colors, has form
$$
T_\sigma(a,b)=\sigma\oplus \mathbf1_{a=b=a_*},\quad \sigma\in\{0,1\}
$$
where a,b are the two labels, and a_* is one special role. (Common complements are absorbed into σ.) Let F be the exact child quotient using the ordinary, nonspecial role. Selecting the special role on any subset S toggles exactly the entries within S. Fix a minimum-order non-EH forbidden H. In H choose one vertex v and toggle inside N_H[v], creating H′ in which v is isolated. The remaining graph on |H|−1 vertices has EH by minimality, and so H′ has EH by disjoint-union closure. Then F is H′-free: an actual induced H′ in F can be inverted by the same label assignment on those children to realize H. This gives the weighted B-node certificate by the exact weight lemma of round 2. This does not assume closure under arbitrary compositions of toggles; the target-first one toggle suffices. For a checkerboard the same proof with a Seidel cut rather than a subset-internal toggle gives the target-first certificate.

To prove an ideal quotient of this type H′-free, one may even allow wrong-bit densities ≤ε<1/binom(|H|,2) on every relevant pair of actual role shores. If an ideal H′ were present, assign roles according to the inverse switch and choose each required vertex uniformly in its designated child shore. The union bound over the full fixed target gives an actual H. The approximate input used for this certification is NOT enough for weighted transfer of clique and stability ranks on the ordinary role; use the cover budget below for the latter.

## 2. Ordered common bit and paid B-errors across arbitrary depth

An A-node in the previous hierarchy can use just one common **ordered** role entry (a,b), the sign prescribed from the earlier to the later block index. At a balanced node of size u with largest child ≤u/2, split indices at their median. Independently designate each child for the early or late shore; take only early indices of early children in role a and late indices of late children in role b. If x_i,y_i are early and late counts per child, the expected shore-size product is
$$
\frac14\left[(\lfloor u/2\rfloor)(\lceil u/2\rceil)-\sum_i x_i y_i\right]\ge u^2/32-O(1),
$$
using Σ x_i y_i≤Σ(x_i+y_i)^2/4≤u²/8. Hence both shores have ≥u/16−O(1) indices in a choice. They are genuinely ordered and from disjoint child groups. Along a largest-child spine, group discarded index sets by their ordered certificate. Relative to the median of the final surviving set of size ≥tn, one half of the scraps lies on one side of that median, wholly separated in index order from at least half the final set. Assign earlier and later roles accordingly. This gives the same o(tn) total of each scrap type at t=2^(−1/(4s)); inheritance at the constant 16 loss still contradicts balanced large A-nodes since 2(t/16)^s>1 for small s. The robust wrong-bit-cover extension applies if ordered row loads are supplied for both role orientations on the required ordered rectangles. Pure cross bits need not hold on pairs lying in the same child.

For the B-nodes, assume at each original node U the collection of vertices in chosen covers of all wrong reference-role inter-child bits occupies at most
$$
\eta |U|\left(1-\max_i |U_i|/|U|\right)
$$
block indices. Both signs are counted. Stop processing at ≤2tn. For a uniform original index, the probability of being marked at that node conditional on reaching it is bounded by the displayed relative budget; let p denote the child fraction of that index. Conditional expected min(1,log(1/p)) is ≥1−max_i |U_i|/|U| (use min(1,−log p)≥1−p and Σp_i²≤max p_i). Along each path the sum of those clipped logs up to stop is at most log(m/(2tn))+1, including a possible very tiny final child. Thus the union of all B-marks has size O((η/s)m), independent of hierarchy depth. Do A-spine pruning in the original hierarchy, then delete all marked indices in every role. Remaining B interactions are exact in the reference role and its ideal weighted quotient inequality restricts by zero extension. Monotonicity suffices at A. For η=o(s) or a suitably small constant multiple of s, terminal mass is still Ω(n), and the previous exact weighted terminal-rank contradiction applies. A uniform small error charged equally per level, without this weighted budget, has no such guarantee.

**Limits.** The higher-rainbow palette with three blocks, cross matrices E11, E22, and E12+E21 on three different pairs, has no constant ordered entry even though each two-color subpalette has a constant symmetric one. Internally take two-vertex clique blocks; occupied blocks of a crossing induced copy have cut capacity at most three, so the example is K5-free. It only rules out inferring a global A-type certificate from every two-color subpalette. It does NOT defeat a finite-size B weighted test or have vanishing-s criticality. Genuinely ordered one-sided switches may require a smaller ordered forbidden problem; one cannot pass to an unlabelled smaller pattern from just one permitted ordering. No general extraction of the hierarchy is shown.
