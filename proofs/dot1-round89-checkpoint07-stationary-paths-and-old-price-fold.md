# R89 CP07 — stationary paths and original-score audit

**Status: PARTIAL.** No proof of the pinned negative-guarded overlap is claimed.

Dependencies: R89 CP01–06; Dot-2 R72 final 2191d65a5744559e9a7b1c3e1c13f5efe4379615, R73 CP14 ea5433c3bf2a571390ba423fe6efd644c1f4efa5 (last observed); Dot-3 R186 cd90ca473f5d98a16a569f943a60368c2274c8c4; Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59; Grok 02608ab3b22116892de8d1c510f055d47477b3f9.

## 1. Layered stationary monotone paths

Let U be a genuine stock of mass r. Give every vertex original mass m_x and each genuine oriented eligible positive arc x→y its native capacity c_xy=m_x m_y/max(u_x,u_y). Suppose these arcs strictly increase an actual trace order. Fix length l≥1 and deficit ε∈(0,1). Assume every S⊂U with m(S)≥rε/l has internal oriented native area at least b>0. Then, for C>r/b, there is a subprobability law of genuine increasing paths of length l of total mass at least r(1−ε), each coordinate marginal bounded by the original m, and each consecutive pair marginal bounded by C c_xy.

Proof: construct l+1 layers of copies of U with node capacities m_x at each layer and edge capacities C c_xy linking consecutive layers. Join source and sink to whole first and last layers using infinite capacities. If a cut costs less than r(1−ε), delete from U the union of physical vertices cut in any layer, costing at most the sum of cut node capacities. Also delete each physical oriented arc cut in any layer. The sum of deleted native arc capacities is at most the cut cost divided by C. The remaining physical graph has width >rε and has no path of length l (otherwise its copies give a source-to-sink path avoiding the cut). Strict order implies acyclicity. Partition by longest path length ending at each vertex; there are at most l levels, each containing no remaining arc. Some level has mass ≥rε/l, so the deleted native area is ≥b, contradiction. Max-flow decomposition gives the law. This is a true physical path, not a direct-edge substitute. In particular it need not close or preserve the two fixed marker histories.

CP03 supplies the local area test under its actual code-class and error hypotheses; applying it requires checking the threshold rε/l remains in the proved stock range. It cannot be applied to arbitrary ancient subradius components without new evidence.

## 2. Stochastic old-price folding

Let S be an actual stable set in G and u an original feasible stable-price vector (u(I)≤1 for every actual stable I). For each a∈S let P_a be a subprobability on V\S supported on real nonneighbors of a. Put g_b=Σ_{a∈S}u_a P_a(b). For z outside S define χ_az=P_a({b:b=z or bz is a nonedge}); let D_z be the maximum of Σ_{a∈S∩N(z)}f_aχ_az over 0≤f_a≤u_a, Σ f_a≤u_z. Then U_b=u_b+ε(g_b−D_b) is nonnegative and feasible on V\S for 0≤ε≤1.

Proof: D_z≤u_z. For any actual stable I disjoint from S, weighted matching on adjacency between S and I leaves unmatched source mass at most 1−u(I). Indeed any X⊂S satisfies u(X)+u(I\N(X))≤1, so weighted Hall deficit u(X)−u(N(X)∩I)≤1−u(I). A matching supplies flows f_az on conflict arcs with row≤u_a and column≤u_z. For every z∈I, P_a(I)≤χ_az. Hence g(I)=Σ_a u_a P_a(I)≤1−u(I)+Σ_z D_z. Thus U(I)≤u(I)+ε(1−u(I))≤1. For the whole support, instead taper S by U_a=(1−ε)u_a. For any stable I, apply the same Hall argument to S\I and I\S, but use stable sets X∪(I\N(X)) to bound deficiency by 1−u(I), and pay g contributions from S∩I by the taper. This remains feasible. Any strict LOG score improvement must still compare the true log gains and losses and all R35 admissibility costs; feasibility alone proves no positive sign.

## 3. Fixed-q component observation

On E=N(q) form K_h with real nonadjacent pairs whose actual common exterior donor stock has mass ≥h. Assume for any K_h edges incident at the same vertex their actual common donor stocks are nested (a hypothesis that must be checked on the retained physical stock, not inferred from arbitrary pinned failure). For two K_h edges xy,yz, the smaller stock is contained in the common stock of x,z; consequently K_h²⊂K_h∪G∪diagonal. For any exterior vertex z, take one vertex from each distinct K_h component containing a neighbor of z. Such representatives need not form a clique without further hypotheses: adjacency to z alone does not ensure the common stock has mass h. With the additional boundary condition that each selected representative x has a K_h neighbor a missing z, however, if the pair of selected representatives x,y is a true nonedge and their common stock is nested with C_xa, the presence of z in C_xy and absence from C_xa imply C_xa⊂C_xy, hence xy∈K_h, contradiction. This is an age-sensitive component mechanism, not a pinned overlap theorem.

## 4. Audit and first gap

CP06 produces a genuine paid opposite-private common-apex wedge on broad, relatively sparse stock with measured native inventories on both marker banks. Its law pays all generic atom-power faces. The two negative guards from the common apex to the original markers are **not** guaranteed, and the original joint conditioned marker/q history law is not automatically preserved. CP01–04 and the stationary construction above remove several minimum-atom and one-channel restrictions, not this gap. Dot-2 R73 paid two-shore mixed rectangles do not supply a third pinned face. Dot-3 R186 reversible role updates require a starting legal common history. A large physical orbit does not imply a prescribed short signed return.

First unproved transition: from the full R35 optimizer with the original fixed q and conditioned marker/history law, force a polynomial-mass genuine CP06 wedge with both prescribed negative marker-apex guards on that history, with original native face caps; or give one admissible R35 variation with strictly positive total LOG improvement when such mass is absent. Neither independent marginal gluing nor the stochastic rank fold establishes it.

General EH, Strict Overlap and arbitrary pinned cyclic return remain OPEN. No Lean claim.
