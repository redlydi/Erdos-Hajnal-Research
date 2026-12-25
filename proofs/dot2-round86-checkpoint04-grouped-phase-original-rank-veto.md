# R86 CP04 — actual grouped phase rank veto independent of number of tiny phases

PROVEN audit lane + root checked. Excludes a strong real equality-phase holonomy on broad original carriers; no assumed module structure INSIDE the banks, no inverse phase mass. Other signs or missing foreign chords not inferred. R85 CP16 zero-gain phase veto, CP21 ring, R86 CP02 witness entropy are complementary. Original R35 LOG only.

Let U be union of k≥2 disjoint actual banks A_j, with w=m(U)>0. Each bank partitioned into actual phase cells C_{jp}; allow empty cells. Assume every interbank pair is red iff its two phase labels are equal (all different-phase interbank pairs literally blue); no hypothesis on any intrabank edge. Suppose each bank admits an actual stable witness S_j of old weight a_j≥1−ε. Write h(c) for entropy of physical phase groups weighted under m|U/w.

## Exact case ε=0
For two saturated stable packets in distinct banks, pick in each phase the heavier of their two restrictions, then take union across phases. This is a true stable witness (all cross-bank different phases blue); its weight is sum of coordinate maxima, at most 1. Both profiles total 1, so they have identical phase weights r_p. Vary packets and banks: all saturated packets have the SAME phase vector. For any stable R⊂C_{jp}, combine with saturated packet in any other bank outside phase p; rank≤1 gives u(R)≤r_p. The saturated packet gives equality. A stable packet in P_p=∪_j C_{jp} must lie in one bank because all same-phase cross-bank contacts red, hence α_u(P_p)=r_p and Σ_p α_u(P_p)=1 exactly. All nonempty physical phases have positive r_p, so appear in every bank.

For every phase proper in original V, original proper-support comparison at ρ_p=m|P_p/m(P_p) yields D(P_p)−sH(ρ_p)≥ξlog(p m(P_p)), with actual two local feasible rank constraints. Use original prices u/r_p, v on P_p. Then −E_{ρ_p}log(uv)≥D(P_p)+log(1/r_p). Average with c_p=m(P_p)/w, and use Σ c_p log(1/r_p)≥H(c) since Σr_p=1. With entropy chain and old Euler at μ_U,
```
(1−t)H(c) ≤ t log(1/w)+ξ(1−π(U)/w)−η.
```
If U=V and nontrivial phases this is impossible, even ultraancient cells. Single phase U=V with k fixed impossible late by sparse rows. For partial U broad w≥p^−A, A<1 fixed, each actual C_{jp} has red full connection to an actual label in another bank, so m(C_{jp})≤1/p. Then m(P_p)≤k/p and H(c)≥log(pw/k). For t→0 the displayed inequality is contradicted strictly, for ANY such partial equality-phase structure.

## Robust old rank grouping (ε>0)
For any literal group L of phases let U_L group stock, and R an actual maximum old stable witness in U_L. For each j, remove R∩A_j and add S_j outside L. Remaining cross-bank pairs connect different phases and are literally blue. This one actual packet has weight ≤1, giving
 u(R)−u(R∩A_j)+a_j−u(S_j∩U_L)≤1.
Average over j:
 α_u(U_L)≤k/(k−1)[ε+(1/k)Σ_j u(S_j∩U_L)].
Thus for any disjoint exhaustive partition into n coarse phase groups L, sum α_u(U_L)≤k/(k−1)(1+nε). This is not a sum over all potentially superpolynomial individual phases. Feasible stable weight u/α_u on each group, old v, true proper comparisons and KL with normalized rank vector yield
```
(1−t)H(c_groups)
 ≤ t log(1/w)+ξ(1−π(U)/w)−η
     +log[k/(k−1)(1+nε)].
```
Proof is the same exact entropy chain as above with Σα not necessarily 1; Σ c log(1/α)≥H(c)−logΣα. Each group must be proper; n≥2 suffices.

Unique-to-one-bank physical phases can be trimmed safely: their total stock in that bank is literally blue to every other bank, so its original stable rank ≤ε by adding another full S_j. Its old mass ≤(ε/K)^(1/s) by original rank lower bound α≥K m^s. Trim all k such stocks, old loss ≤k(ε/K)^(1/s), each S_j loses at most ε rank. If this leaves positive broad U', repeat with 2ε. Every remaining original phase exists in ≥2 banks, so each phase old mass≤k/p. Greedy packing into n groups of comparable c mass is possible if n max c_p≤1/10: fill consecutive phase groups until mass≥1/n, overshoot≤max atom, or partition at quantile boundaries with discrepancy≤max atom, yielding group masses between .8/n and 1.2/n. Therefore H(c_groups)≥log n−log 1.2.

Choose integer n≤min(1/ε,pw/(10k)) (after trim substitute 2ε,w' and ensure at least 2). The explicit bound requires
 (1−t)(log n−log1.2)≤t log(1/w)+ξ+log(2k/(k−1))
(drop favorable η and π). Hence no such pattern at broad w≥const and ε→0; if w≥p^−A with fixed A<1, ε≤p^−c fixed and trim negligible, contradiction as t→0, all constants fixed. More generally the actual quantitative comparison is as displayed, independent of fine phase count.

This result needs equality phase across ALL pairs of banks and sufficiently high old stable packets. CP21 periodic ring only constrains successive edges, NOT nonseam chords or same-phase cross completeness. No inference from mere nearfull pair marginals to saturated stable packets. Exact literal signs, actual original rank and entropy payments checked. Next seek an actual bridge from the aperiodic full-support SCC or shortest cycles to a paid grouped phase structure, or show strict failure without such a phase structure.
