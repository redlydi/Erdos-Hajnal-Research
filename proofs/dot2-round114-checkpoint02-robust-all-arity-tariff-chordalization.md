# R114 CP02 — quantitative arbitrary-arity tariff gate

Independent adversarial lane supplied the stronger direct induction-free estimate below; joint lane independently derived O(k^6) via fractional P4 packing. Coordinator checked the proof. Input CP01 f34fd0a994b5167fdc8c3ae0a955490919bc2210. No extra graph class assumption, no age/bank-partition hypothesis.

## Theorem
Let k>=2 disjoint actual stable banks I_i of common old u-rank R>0 have union stable rank <=R. Define D=sum_{i<j}(E_ij-R), where E_ij=sum over ALL physical red xy between I_i,I_j of min(u_x,u_y). Then D>=0 by weighted Hall, and the maximum real rainbow clique law beta with unary caps original u satisfies
beta >= R - C_k D,
C_k=4+16 binom(k-1,2)+8(k-2).
In fact deleting actual labels of total old u-cost L<=C_k D leaves a chordal induced graph across the original k stable banks, with a specific perfect elimination order. No lower bound on smallest u is needed.

## Proof
Fix one total order increasing in u, ties broken arbitrarily. For each v in I_i and j!=i define d_{v,j}=sum_{w in N(v) intersect I_j} min(u_v,u_w)-u_v. Every d>=0 from a true old Hall flow of mass R, and the sum over all ordered rows is 2D.

First delete (a) every vertex with >=2 later red neighbors in any one other role, and (b) every earlier neighbor in that role of any vertex having a later red neighbor in that role. For (a), the row has >=2u_v total true tariff, so u_v<=d_{v,j}. For (b), the one later neighbor alone has tariff u_v, hence the aggregate tariff of earlier neighbors (their u-weights) <=d_{v,j}. The union deletion cost L0<=4D. In the actual surviving graph every pair of roles has a star forest: there is at most one later neighbor per vertex in that role, and no increasing two-edge path within those roles. All edges are physical; deletions do not change a sign.

Fix a pivot surviving bank B=I_k intersect survivors (use a different index k here temporarily) and two other role indices i,j. A bad pivot vertex v has a later neighbor x in role i and a later neighbor z in role j which are blue to each other. Each neighbor is unique in its role. Let A_i,A_j be the surviving labels in those two roles with at least one earlier neighbor in B. For each x in A_i or A_j all surviving B-neighbors are earlier, because cleaning removed any earlier neighbor if x had a later neighbor in B. Thus u(N(x) intersect B)<=u_x+d_{x,k}.

The actual bipartite graph A_i,A_j is an induced subgraph of a star forest. Independently choose one full side of each connected component fairly (for isolated vertices choose the occupied side with probability 1/2). The resulting S is actually stable. The two opposite-shore nonadjacent witnesses x,z of any bad v lie in different components of this star forest, so both belong to S with probability 1/4. The actual old stable set S union (B minus N(S)) yields
u(S)-u(N(S) intersect B)<=R-u(B).
Consequently the duplicate B-neighbor rank
sum_{v in B} u_v (deg_S(v)-1)_+
= sum_{x in S}u(N(x) intersect B)-u(N(S) intersect B)
<= R-u(B)+sum_{x in A_i union A_j}d_{x,k}.
Taking expectation bounds the total u-cost of bad pivot vertices by four times this right hand side. Delete all such bad pivot vertices for every pivot and other pair, charging overlaps only once. The R-u(B) terms total binom(k-1,2)L0; the d terms count each at most k-2 times, with full sum<=2D. Total final loss L<=L0+4 binom(k-1,2)L0+8(k-2)D<=C_k D.

Every surviving vertex now has at most one later neighbor per role and any two later neighbors are red: the original increasing order is a perfect elimination order. The induced union is actual chordal. Produce an exact weighted clique cover: take the first positive label v in the elimination order and the actual clique C consisting of v and its remaining later neighbors. Subtract c=min positive remaining u in C from all labels in C; delete zero labels; repeat. Each step reduces the maximum remaining stable weight by exactly c: a stable set meeting C loses c, and any stable set avoiding C could add v (no neighbors outside C in that remaining graph), whose current weight is >=c. At least one label disappears each time. Thus the clique cover has total mass alpha_u(survivors)<=R and exact marginal u on every surviving label. Pad with an empty clique to total R. Every physical clique meets any old stable bank at most once. The mass of missing a given bank is precisely R-u(I_i intersect survivors). Union bound over these omissions shows real rainbow clique mass >=R-L. Its actual labels are distinct and in the original prescribed roles, and old caps hold. Done.

## Boundary and audit
This controls original current tariff, not the output cost of a selected matching. It is not necessary to assume common partitions, exactly equal weights, lower atom cutoff, or preselected joint support. Arbitrary-arity all-red deficit forces a measured total tariff excess D; however full hard R35 does not presently imply D=o(R), nor does a large D automatically supply a particular mixed motif with all requested guards. No conclusion for arbitrary mixed signs follows solely from this theorem. The complementary argument works with clique banks and v-weights. Independent lanes agree that CP11's Gram lower bound may consist entirely of the obligatory common-root spike; it cannot alone force the small D needed here. We will test residual covariance and actual excess as a jointly priced original full-R35 certificate.
