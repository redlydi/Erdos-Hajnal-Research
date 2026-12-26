# R98 CP04 — original rank payment for arbitrary overlapping exterior cover, no coloring premise

**PROVED conditional exclusion.** Strengthens CP03 §1 by removing the entire assumption that E has a polynomial stable coloring. Integrates the actual conditional random assignment from Dot1 R115 CP04 (e8c323b3), but applies it to arbitrary overlapping exterior sets, hence does not need the fixed-marker noSO perfect quotient. The first missing step remains deriving a sufficiently short physical cover from the full model.

## 1. Deterministic one-cover theorem (all ages, no s log p bound)

Use the original assumptions of CP03 §1. Fix a and E=N(a), X=V\N[a]. Let G⊂E be any actual donor stock. A finite family of actual subsets P_i⊂X has m(P_i)<=1/p and total weighted load L=sum_i m(P_i). Suppose each q∈G is assigned one index i(q) such that
 m((N(q) intersect X)\P_{i(q)}) <= ε u_q,
where 0<=ε<1 is fixed. Then
 m(G) <= (p L+1) [4/((1−ε) K p)]^{1/s}.            (1)
In particular for L<=p^A fixed A, m(G) is superpolynomially small in p, uniformly over all ages of q. This includes CP03's exact disjoint-profile situation WITHOUT its stable-color premise.

Proof. Partition indices into bins by sequentially accumulating until adding the next weight would exceed 2/p; open a new bin. All closed bins have mass sum >1/p since each summand <=1/p. Total bins <=pL+1; the last bin may be smaller (zero-mass sets are harmless). Partition G into physical cells E_j according to i(q)'s bin. The union U_j of the bin's exterior P_i has ordinary mass <=2/p, even if they overlap. For ANY actual stable I⊂E_j draw an original saturated stable packet S. Remove from S the closed guard region E∪{a}, U_j, and all remaining actual exterior neighbors of each q∈I. The expected original u-cost of the first two deletions is <=1/p+M+2/p<=4/p; the total expected cost of the last is <=ε sum_{q∈I} u_q. Overlap only reduces physical costs. The remaining packet and I form one actual stable set (neither label duplication nor hidden sign assumption). Original optimum stable budget and saturation give for every such I:
 (1−ε)u(I)<=4/p.
In particular alpha_u(E_j)<=4/((1−ε)p). Original hereditary floor with omega_v<=1 implies m(E_j)<= [4/((1−ε)Kp)]^{1/s}. Sum over bins proving (1). When L<=p^A, log RHS <= -(1−xi−o(1))log p/s. QED.

Conversely, if m(G)>=p^-D0, every such one-cover family has pL+1 >= p^-D0 [(1−ε)Kp/4]^{1/s}, forcing superpolynomial load (unless no cover exists). This is an actual original-price necessary condition, not an ordinary row count.

## 2. Arbitrary short multi-cover: shared physical rank cost and survival exponent

Let P_i as above with L<=p^A, A>=0 fixed. For each q∈G suppose a list F_q of at most D distinct exterior sets satisfies
 m((N(q) intersect X)\(union_{i∈F_q} P_i)) <= ε u_q.
No disjointness, fixed-marker noSO, or exact profile assumption. For fixed 0<δ<1 let k=ceil(p^{A+δ}). Assume D/p=o(p^-δ), and take p sufficiently large. Then
 (1-o(1))m(G) <= k^D [4/((1−ε)K p^δ)]^{1/s},        (2)
where if D=0 interpret k^D=1. In the corrected hard hierarchy s=p^-o, for any fixed ζ>0 with δ>ζ, the condition
 D <= (δ−ζ)/(s(A+δ))
makes the RHS superpolynomially small. For A=0, permitting δ and ζ suitable gives essentially every D< (1−fixed gap)/s, consistent with Dot1 CP04. For overlapping polynomial load L, the threshold is correspondingly reduced.

Proof. Color indices independently uniformly in k bins. For a fixed bin, sum of its weights has mean <=L/k<=p^-δ, total variance <=p^{-1-δ}, each random summand <=1/p. By Bernstein, probability a bin has load >3p^-δ is <=exp(-c p^{1-δ}). The uniform union bound over the polynomial k makes all bins good with probability 1-o(1). Importantly, CONDITION ON all d(q)<=D entries of a specified nonempty F_q receiving a specified color j. Their forced weight is <=D/p=o(p^-δ), all remaining labels are independent, and the same Bernstein/union bound (with an adjusted fixed constant c) holds uniformly over q and j. Hence on good colorings retain q in the unique E_j if all its list entries have color j. Empty lists may be assigned uniformly to a bin independently. Summing the genuine conditional survival probabilities yields
 E[1_good sum_j m(E_j)] >= (1-o(1))m(G) k^{1-D}
for D>=1 (if D=0 all q survive). These E_j are disjoint actual donor cells. No subtraction of an unconditional error from an arbitrarily tiny survival probability.

For a good coloring define U_j as union of P_i in j. Its ordinary mass <=3p^-δ, irrespective of overlap. For an actual stable I⊂E_j, repeat exactly §1's saturated-old-packet deletion: remove E∪{a}, U_j, and each uncovered actual exterior neighbor of q∈I. Expected old cost <=1/p+M+3p^-δ+ε u(I) <=4p^-δ+ε u(I) eventually (δ<1). Thus m(E_j)<= [4/((1−ε)K p^δ)]^{1/s}. Compare its deterministic sum bound with the CONDITIONAL survival estimate, giving (2) for D>=1. D=0 use §1 with P_1=∅, or directly delete E∪{a} and uncovered neighbors in one cell, obtaining the asserted weaker bound. Taking logs in the stated deep hierarchy:
 D log k + (log(4/(1−ε))+xi+(xi−δ)log p)/s
 <= -(ζ−xi−o(1))log p/s.
Strict, with no upper bound on s log p. QED.

## 3. What is actually unpaid

In §1 partitioning physical profile indices is only an accounting device; no graph editing, new optimizer, replacement of original prescribed histories, or unknown reference measure is used. Section 2's short-list hypothesis is NOT the desired joint configuration; it is an independently testable sufficient structure for an actual original contradiction. Identical and overlapping exact profile cases are covered if their measured total load is polynomial. Neither absence of an arbitrary induced H nor cyclic no-J has been shown to provide such a shared low-load list cover. Tiny disagreements can make exact profile load superpolynomial, and reducing them at the old price εu_q, rather than ordinary mass, is necessary. A large profile count alone does not force the sign pattern of arbitrary H.

Audit: deterministic binning and native packet deletion checked by the coordinator. Random assignment is the actual Dot1 R115 CP04 proof conditional on forced list entries, with Bernstein variance directly recomputed for the polynomial-load weighted/overlapping index family. The physical stabbing sets need never be disjoint; we bound their actual union by total load, and delete once in the old packet. Dependencies R35 56fa40b; Dot1 R115 CP04 e8c323b3553f929a2f22df5b493d36b227be34b3; CP03 49f7f471f1b9b789c8c4485fbc7c95b706a48276. No LOGCARD transfer or full EH claim.