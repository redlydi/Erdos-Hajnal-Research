# R214 — Fixed-target obstruction to short MIXED-ORIENTATION literal lift chains from every small substitution seed

STATUS: PROVEN quantitative adversarial finite-depth obstruction. This is a new multiple-lap result beyond R212's one-lift obstruction and R213's one-lift decision theorem. It works for arbitrarily large starting seeds, all small/same-order substitution generators except H, both signs in any adaptive order, and all diagonal bits. It does NOT disprove arbitrary target-dependent finite-depth forcing or the original hard-optimizer extraction; all three global barriers and EH remain OPEN.

Start Dot3 53f5cd7d97d81dd6dc6343d7deb85e0891239949, other verified branches unchanged Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. No new agents, no Lean. Uses the precise actual two-labelled lift of R210–213; no optimizer changes.

## 1. Quantitative theorem

Theorem 214.1. For all sufficiently large integers h, put
    k=ceil(1000 ln h),     D_h=floor(h/(100 k)).
There exists a fixed h-vertex graph H with the following property.

Let C_H be the substitution closure of ALL graphs of order at most h except graphs isomorphic to H. For EVERY nonempty starting Q in C_H, an adversary can choose the optional bits of each successive literal lift so that any chain of at most D_h steps stays H-free, even when the constructor freely chooses the orientation (ordinary or sign-reversed) at each step, possibly depending on all previous graphs. The choices of every diagonal z_i b_i are arbitrary, not controlled by the adversary's proof.

In particular, no universal forcing argument restricted to this initial generator menu can use fewer than D_h+1 successive literal lift stages for all fixed targets of this order. The lower bound grows on the order of h/log h, though the target is fixed before the starting graph, all orientations, all atoms and all host scales are chosen. This is not a bound on arbitrary possible proof architectures. The same H may be required to satisfy R212's properties, by intersecting the high-probability events of the two existence proofs, if desired; the present proof uses the sharper localized properties below.

## 2. Robust local properties of a fixed target

For all sufficiently large h there exists H such that:

(A) each vertex has degree and codegree (number of nonneighbors outside itself) at least h/3.

(B) every induced subgraph of H on k vertices contains an induced P4. Consequently every induced cograph in H has order <k. A cograph here is any graph obtained from singletons by disjoint union and complete join. Its induced subgraphs are of the same kind (restrict the expression, discard empties); it cannot contain a P4 because P4 and its complement are both connected, so an induced P4 in a union/join must lie entirely in one component of the construction.

(C) H stays prime under arbitrary edits confined to pairs having both endpoints in one set of size <=h/12.

(D) LOCAL PERMUTATION RIGIDITY: if pi is a nonidentity permutation of V(H), its adjacency disagreements with H cannot all be confined to pairs inside a single set E of at most h/50 vertices. In symbols
  E(H) triangle E(pi(H)) is NOT a subset of binom(E,2)
  for every nonidentity pi and every such E.
Here E(H) denotes the edge set, while E alone denotes the exceptional vertex set.

Proof by a fair random graph on h labelled vertices. Every failure probability below tends to zero, so select one graph once and for all.

(A) follows from the elementary binomial concentration bound as in R212: a sum of h-1 independent fair bits has exponential-in-h tail at deviation h/7 from its mean for sufficiently large h; union over h vertices.

(B) Fix any k-set. Greedily choose 4-subsets no two of which share an unordered pair, until maximal. Each chosen 4-set conflicts with at most 6 binom(k-2,2) 4-sets (including itself), so the number chosen is at least binom(k,4)/(6 binom(k-2,2))=k(k-1)/72. The induced random graphs on these 4-sets are independent because they use pairwise disjoint edge variables. Of the 2^6 labeled 4-vertex graphs, 4!/2=12 are P4, with probability 3/16. The probability this k-set has no P4 is <=(13/16)^{k(k-1)/72} <=exp(-k(k-1)/384). Union over <=h^k k-sets gives exp(k ln h-k(k-1)/384)=o(1) from k=ceil(1000 ln h). This avoids a much weaker product-of-ranks bound on cograph subset sizes.

(C) In addition to (A), with probability tending to one:
(i) each pair u,v is distinguished by at least h/3 other vertices (the bit differences are h-2 independent fair bits, use the same binomial tail and union over h^2 pairs);
(ii) there are no disjoint sets of size at least h/24 each which are complete or anticomplete to one another (union bound <=2*3^h*2^{-(h/24)^2}=o(1)).
Assume these simultaneous properties. Suppose editing within D, |D|<=h/12, gives a module M with 2<=|M|<h. If |M|<h/6, two members of M have at least h/3 distinguishing vertices originally; at least one lies outside M union D, impossible to change either of its relevant pairs by edits inside D. If |M|>5h/6, any outside vertex has both signs into M\D by (A), since the excluded stock has size <h/6+h/12=h/4; again those pairs cannot change. For h/6<=|M|<=5h/6, the two sets U=M\D and V=(V(H)\M)\D each have size >=h/12. If M is a module after edits, each vertex in V must already be uniform to U in the original H, and at least half the V vertices have the same uniform sign. This is a genuine forbidden homogeneous pair from (ii), with both widths >=h/24. Thus (C) holds without any assumption about the edit directions.

(D) Fix a permutation pi moving t>=2 vertices. As in R212 it moves at least F>=t(h/2-1) unordered pairs. Its nontrivial pair cycles impose at least F/2 independent fair-bit equality constraints for the adjacency vector to be invariant. For a fixed exceptional vertex set E of size <=h/50, at most t|E| moved pairs are contained wholly in E, since each moved pair includes a moved vertex (fixed vertices individually cannot form a moved pair). Deleting the corresponding equality constraints loses at most t|E| in their independent rank. Therefore the probability all pair disagreements are confined inside E is at most
   2^{-F/2+t h/50} <= 2^{-t(h/4-1/2-h/50)}.
There are at most 2^{h H_2(1/50)} choices for E (binary entropy bound; use the binomial distribution with success probability 1/50 and bound each term of its lower tail) and at most h^t permutations moving t. Since
   H_2(1/50) < 0.15 < 2(1/4-1/50)=0.46,
the union bound
   2^{h H_2(1/50)} sum_{t=2}^h h^t 2^{-t(h/4-1/2-h/50)}
tends to zero by geometric summation. This proves (D). Notice it is stronger in a different way than a lower bound merely on the TOTAL number of changed pairs: the disputed pairs cannot be localized on a small vertex subset at all.

This establishes existence. Fix a sufficiently large h so that all needed inequalities hold, in particular k<h/100 and h/3-2h/100>k. QED.

## 3. Two protected masks on the arbitrary starting substitution

Put a=h/100 (a bound in vertex count, unrelated to optimizer atom notation). For each generator P of order <=h not isomorphic to H, define two graphs T_P^+ subset P, T_P^- subset complement(P), both on its original labels. These masks will protect edges and nonedges respectively.

If |P|<h, or if there is no bijective labelled copy H' of H on V(P) agreeing with P except for pairs inside some set of <=a vertices, take both masks edgeless. Otherwise such a graph H' is UNIQUE. Indeed if H_1,H_2 both satisfy the condition on D_1,D_2, their symmetric difference is confined to pairs inside D_1 union D_2, of size <=2a=h/50. Relabel by H_1, apply (D) to the permutation between their copies, and conclude equality. (In fact (D) also excludes nontrivial automorphisms.) Since P is not isomorphic to H, choose any one pair e on which P and this unique H' disagree. If it is a P-edge, put e in T_P^+ and take T_P^- empty. If it is a P-nonedge, put e in T_P^- and take T_P^+ empty. Thus the one chosen SIGN is incompatible with every near-H embedding of the indicated localization radius. Both masks are cographs (empty or single edge and isolated vertices).

Choose ANY substitution expression for the actual starting Q in C_H. Define T_Q^+ and T_Q^- on its actual base indices by substitution of these corresponding generator masks along the same expression: for distinct base indices take the mask-bit at their first divergent node. This yields T_Q^+ subset Q and T_Q^- subset complement(Q) because every factor mask uses only the corresponding true sign. Both are cographs: disjoint-union/join expressions remain of that kind after replacing each singleton leaf by another such expression. There are no pair signs protected simultaneously with both orientations.

The mask construction does not use a graph's order bound on Q. Only its generator factors have bounded order. It even allows all same-order graphs except H, not just independently EH-certified ones.

## 4. One strategy valid for EVERY adaptive choice of lift signs

At every stage each current actual vertex has a founder. Initially the founder of index i is i. The two actual labelled descendants z_i,b_i of any current vertex inherit its founder. Each newly created apex has a new founder, distinct from all original base indices and all earlier apices. This is only an ancestry tag of actual vertices; it never equates different vertices.

Maintain the following exact sign invariant. For two distinct original founders i,j, all current vertices descending from i and j are complete to one another if ij in T_Q^+, and anticomplete if ij in T_Q^-.

To take an ordinary positive lift, the adversary chooses its actual b-b layer to have an edge iff the two old indices have DISTINCT ORIGINAL founders whose pair lies in T_Q^+. Otherwise the b-b bit is zero. This layer is a cograph: replace each original founder of T_Q^+ by the independent stock of b-labels with that founder, and put all later-founded b-labels as additional isolated vertices. Every chosen positive bit is permitted by the invariant. All previously protected nonedges are also preserved.

To take a sign-reversed lift, use as the actual b-b layer the complement of the analogous blow-up of T_Q^- with independent founder groups and all later-founded indices isolated. Thus the only nonedges between distinct b-indices are on protected negative founder pairs; all other b-b bits are positive. This layer is again a cograph (complement exchanges unions and joins). Every chosen nonedge is permitted by the invariant. All previously protected positive edges are preserved as well.

Every other offdiagonal bit involving z is inherited from the real prior graph under the corresponding lift definition. For different founders indices cannot coincide, so arbitrary diagonal signs cannot affect protected pairs. In either orientation the invariant follows inductively at the next stage. This is a deterministic response to the constructor's latest orientation decision. It does not need to predict later signs or make independent choices.

Important: the complete b-layer is a cograph at EACH current step in either sign. We do NOT assert that a b-labelled stock at one step stays a cograph when taken to a later step with the opposite orientation. The proof below explicitly works backwards to the current step, paying the accumulated edits of the chosen roles.

## 5. Backward propagation of an actual induced H is impossible up to D_h laps

Suppose an H-copy exists after m<=D_h lift stages of the above strategy. Fix its h abstract role labels once. Track a set D of affected role labels, initially empty, and a real actual induced graph K on those h roles at the current stage. Invariant:
   K differs from H only on pairs wholly inside D,
   |D|<=k times the number of stages already undone.
By (C) K is prime throughout because |D|<=m k<=h/100<h/12.

Undo the current literal lift. Let B be the set of its b-labelled roles in K, excluding apex if present. Its actual induced graph is a cograph by §4. On B\D the actual K-signs coincide with H, by the invariant. Thus property (B) gives |B\D|<k in EVERY case. This is the key additive bound, NOT a repeated squaring of possible rank increases after each restoration.

If the actual new apex belongs to the copy, all its nonneighbors among the remaining roles are precisely B in an ordinary lift, or all its neighbors are precisely B in a sign-reversed lift. In H the corresponding number is >=h/3 by (A), and at most |D| sign changes can affect this role. Therefore
   |B\D| >= h/3-2|D| >= h/3-2h/100 > k,
contradiction. So the copy contains no new apex.

Restore every b-b bit between different indices to its actual sign in the prior base graph (ordinary lift could have deleted, sign-reversed lift could have added). Restore no other signs. This changes only pairs inside B, so the new graph K' differs from H only on pairs inside D'=D union B. We have |D'|<=|D|+k<=m k. By (C), K' is prime. If two roles share an index, necessarily they are its z_i,b_i pair. In K' their adjacencies to ALL other roles coincide, because every offdiagonal same-index label choice now has the genuine prior index sign; no third role can share the index. They would be a 2-vertex module, impossible for prime K' with h>=3. Thus distinct roles project to distinct actual prior indices. K' really is the induced graph on these h actual prior vertices, with the original role labels. This justifies the backward induction of D and K, with no silent projection or same-index collision.

Repeat until the original starting graph Q. We have h distinct actual initial indices carrying a prime K_0 which differs from H only inside a set D of size <=m k<=a. Analyze the substitution expression at the first node with indices in multiple children. Each occupied child's indices form a module of K_0; by primeness, the node has precisely one chosen index per occupied child. Since h roles are present and all generator orders <=h, precisely all h children of a generator P are used. K_0 is isomorphic to P.

By §3, the induced H on these ordered role labels is the unique near-H graph for this P, so one actual discrepancy sign was protected at that node. The two original indices at its endpoints are hence an edge of T_Q^+ if the discrepant P-bit is positive, or an edge of T_Q^- if it is negative. By the exact founder sign invariant in §4, the selected TERMINAL descendants corresponding to these two roles still have that P-bit, not the H-bit. This contradicts the assumed genuine terminal H-copy. The same reasoning applies to each prefix of the chain (and length zero since H prime, forbidden in the generator menu). QED.

## 6. Exact limitations and integration

- R212 alone gives a separate avoiding one-step mask for each orientation from any permitted substitution seed. R214 supplies a SINGLE adaptive strategy for all sign sequences of length at most floor(h/(100 ceil(1000 ln h))). No width or size of the starting seed can overcome this lower bound. Unlike a pairwise local mask counterexample, this controls every actual H-tuple, shared index and new apex at every stage, including when both orientations were used.
- The robust property of H is fixed and its proof does not condition on hypothetical EH failure. The construction is NOT a hard-optimizer obstruction: it does not supply small homogeneous rank in the host, positive score, or any of the R35/R64 variational hypotheses. A hypothetical bad H need not have these random-target properties.
- At larger depth, the accumulated set D can exceed h/100, so neither the unique marked discrepancy at the starting generator nor robust primeness is available by this proof. No infinite chain or obstruction to arbitrary H-dependent depth proved. R210 and R211 remain compatible: their cyclic/near-chordal targets and explicit forcing depths differ.
- The proof gives an exact warning for a proposed universal method that uses only small-order seeds plus boundedly many repair stages: even permitting every same-order supergraph, independent sign choice each stage, unbounded starting width and complete literal signs, a target-dependent number of stages at least order h/log h can be necessary. It does NOT imply a superpolynomial loss in host size because h is fixed.
- Return to the genuine bottleneck: extract a required-sign full record or a sufficiently long paid chain from full positive original optimization, or violate it strictly. R188/R204 and Dot1 R106 (106.5) remain OPEN. The finite target part itself now has a proved mixed-sign multi-lap lower bound; no full EH proof claimed.
- Analytic audit checks both mask polarities, cograph blow-ups, uniqueness of localized H embedding, same-actual-index restoration, previous-apex exclusion, and additive growth of D. Exact probabilistic existence proof; not a simulation, no new independent agent or Lean. Narrow-role width OPEN; Strict Overlap OPEN; Cyclic Consistency OPEN globally; EH OPEN.
