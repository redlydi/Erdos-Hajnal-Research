# R278d — exact ternary cyclic return with ONE binary interface; first sharp three-index obstruction

**PROVED** (coordinator). Original old u prices, real finite packets. Strengthens Dot2 R112 CP07 triangle-through-one-vertex to a full capacity law in a genuine special but non-common-partition regime; refutes its unrestricted full-marginal extension already at arity three. No overall EH claim.

## 1. Physical three-bank algebra

Let A,B,C be disjoint actual stable packets, each u-rank 1, original global stable budget ≤1. Between each pair suppose the ACTUAL red relation is a disjoint union of complete rectangles (pair-specific partitions allowed). Treat isolated physical labels as one-sided components. Taking the heavier shore of each component produces an actual stable set, so sum of component maxima≤1; since each total=1, every component is balanced and nonempty both sides. Let P,Q,R be the component index sets for interfaces AB,AC,BC respectively. Every A label has indices (p,q), B label (p,r), C label (q,r). Write physical cell weights a_pq,b_pr,c_qr (sums of old u). All matrices have total1, and each incident index marginal matches exactly by component balance.

A real rainbow triangle occurs exactly when the three chosen cells share indices p,q,r. A full sublaw with exact original u marginals is equivalent to a nonnegative array t_pqr with pair marginals a,b,c. A sublaw of smaller mass has these three matrix capacities. To pass from array to actual physical triangle law, independently sample actual label inside each of its three named cells with probability proportional to original u; all three true red edges then automatic and no vertex collision (disjoint banks).

Original true stable budget is equivalent to directed-cut inequality: view a,b,c as directed edges P→Q, R→P, Q→R respectively of those weights, max directed cut≤1. For a cut assignment each label is selected iff both indices orient toward its role (tail OUT, head IN), so no actual red cross; rank exactly cut weight. Conversely any actual stable set uses a component index on at most one incident role; choose the corresponding orientations, giving a stable cut-stock containing it. This is exact literal compatibility, not a transfer to new optimizer.

## 2. THEOREM: one binary index suffices, not all three binary

If |P|≤2 (or any of the three indices), then full old rainbow triangle law exists, even when Q,R arbitrary large and partner-specific partitions unrelated. Proof: label P={0,1}, permitting one empty type. Need split C matrix into two layers with capacities. Let π1=Σ_q a_1q=Σ_r b_1r. Seek f_qr∈[0,c_qr] with row sums a_1q and column sums b_1r. By actual finite maxflow/mincut this is equivalent to all S⊂Q,T⊂R satisfying
    a_1(S)+b_1(T)−π1 ≤ c(S,T).                            (278.8)
Use original stable cut with p=0 OUT, p=1 IN, q∈S OUT, r∈T OUT. Its value
    a_0(Q\S)+b_1(T)+c(S,R\T)
    =π0+a_1(S)+b_1(T)−c(S,T) ≤1
by consistent Q marginal. This is exactly (278.8). Set t_1qr=f_qr, t_0qr=c_qr−f_qr; consistency gives ALL exact original a,b,c marginals. Actual sampling as §1 yields simultaneous old triangle law with no price or mass loss at any atom age. It is not a consequence of pairwise marginals alone: the entire original stable-cut budget is used. It works for one binary interface, not requiring a common partition across roles.

## 3. Quantitative near-saturated and extra-conflict version

Let old u(A),u(B),u(C)≥1−ε, each ≤1, all actual stable. Suppose for each interface a template consisting of disjoint actual complete-red rectangles, one pair AB has at most two nonempty rectangles. Extra actual red cross edges outside template may exist; assume ONE original deletion ledger B0 so every independent template block selection (or actual independent stock in template graph) can be cleaned to real stable at rank loss ≤B0. This is satisfied by the total sum, counted once, of min(u_z,u_w) over extra actual red cross conflicts. No false red templates. Then there exists a true old rainbow triangle sublaw with marginals ≤u and mass≥max(0,1−100(ε+B0)), independent of all block sizes/old ages.

Proof. Write δ=ε+B0. Per pair choose larger shore of every template component, including one-sided isolates. This stock cleaned at ≤B0, so Σ max≤1+B0, hence Σ|shore rank difference|≤2δ. Remove from each bank any label in an unmatched one-sided component of either incident pair; total old rank removed per bank ≤4δ. Remaining A',B',C' ranks≥1−5δ. Keep original matched component IDs even if later one shore empties. P still has ≤2 IDs. Each pair ID marginal discrepancy L1 between endpoint matrices is now ≤10δ (original ≤2δ plus each bank deletion ≤4δ). For cleaned template independent set the old rank bound is 1+B0. For layer1 desired row a_1q and col b_1r, use exactly the same cut with S,T, without assuming consistent Q:
 a_1(S)+b_1(T)−c(S,T)
    ≤a_1(Q)+[1+B0−u(A')]+[a_Q(S)−c_Q(S)]
    ≤a_1(Q)+16δ.
Since |a_1(Q)−b_1(R)|≤10δ, every mincut deficit for row a_1 is ≤26δ. Obtain true fractional flow F≤c of mass≥a_1(Q)−26δ, row/col ≤a_1,b_1. Its unused col total≤36δ. Residual matrix c−F has row excess over a_0 totaling ≤10δ+(a_1(Q)−|F|)≤36δ, col excess over b_0≤10δ+(b_1(R)−|F|)≤46δ. Delete these excesses by actual row-then-col submatrix trimming (later removal never creates excess). Take layer0 the resulting residual, layer1 F. Full packed array mass≥u(C')−82δ≥1−87δ. All cell capacities respected, actual triangles by template; relaxed constant 100. No new optimizer, and extra errors paid at ONE actual rank ledger. If δ≥.01 the asserted trivial bound needs no selection. This is a true three-role cyclic completion for these profiles, not arbitrary arity or arbitrary prescribed signs.

## 4. Sharp failure once ALL three interfaces can have three indices
Explicit actual 18-label fixture: P,Q,R each {0,1,2}. One real vertex for each positive cell of the matrices below; its role A/B/C and pair of indices are as in §1. Old stable price = displayed cell /9. The actual red edges are exactly equality of shared indices between different roles. No within-role edges. Matrices (integer units, each row and column sums 3):
 a = [[2,1,0],[0,2,1],[1,0,2]]
 b = [[2,0,1],[0,1,2],[1,2,0]]
 c = [[2,1,0],[1,0,2],[0,2,1]].
Thus every pair has exact complete-component full native law, every original packet rank1. To verify original stable budget exactly, use §1 directed cuts on integer weights. Given OUT bitmasks p,q∈{0,...,7}, maximize over OUT choices at each r independently. The following exact 8×8 max values, rows p, columns q, certify max≤9:
 9 9 9 9 9 9 9 9
 9 8 8 8 9 8 9 9
 9 9 8 8 8 9 8 9
 9 8 8 8 9 9 8 9
 9 8 9 9 8 8 8 9
 9 8 9 8 8 8 9 9
 9 9 8 9 8 8 8 9
 9 9 9 9 9 9 9 9.
For independent reproducibility each entry equals Σ_{i bit p=1,j bit q=0} a_ij + Σ_k max(Σ_{j bit q=1} c_jk, Σ_{i bit p=0} b_ik). All finite entries integer, equality on full bank confirms saturation.

There are exactly nine triangles, listed (p,q,r):
 000,010,012,112,121,122,200,201,221.
Every positive cell occurs in at least one, in agreement with Dot2 CP07 triangle-through-any-vertex. Yet no full rainbow law exists. Give dual vertex-cover weight 1/2 to A cells 01,12,20; B cells 00,12,21; C cells 00,12,21; zero to others. Each listed actual triangle uses exactly two marked cells, total dual price1. Weighted total dual cost = (3+6+6)/(2·9)=5/6. The actual feasible triangle sublaw in listed order, in units of 1/18, is (3,1,1,3,1,1,1,1,3); direct row/column pair sums respect doubled integer cell capacities. Thus exact maximum total mass=5/6<1. Not only marginal coupling nonuniqueness: TRUE capacity obstruction despite old saturated stable budget and full both-end pair laws.

Both old stationary price optima can hold: choose uniform one of three actual saturated stable banks as packet, m_z=u_z/3. This supplies exact stationary u law. At this actual m, positive clique-price log optimum exists on finite clique polytope, with exact stationary saturated clique witness law by original KKT. We do not claim new variable-reference optimization. Sparse-ancient variant: take N disjoint copies; replace each cell label by T independent physical twins, split its original u weight by NT; total stable rank1 (each outer comp rank1/N); in each comp sample one stable bank independently uniformly, giving m=u/3. Three role banks are union of corresponding actual roles across comps, each rank1. Pair interfaces still complete components, rainbow triangle necessarily inside one comp, total packing exactly5/6. Original max sparse row O(1/N), u_max O(1/(NT)), tiny M as T→∞, fixed absent connected prime P19 (18-base substitution by independent twins, plus disjoint union). Fails hard R35 singleton floor since uv≤u=3m and arbitrarily tiny m, and full positive score not asserted. Not a counterexample to EH or full hard optimizer.

## 5. Meaning for actual global proof
At t=3 the exact obstruction is a genuine multicommodity contingency-table packing issue; with ANY binary shared-index interface it collapses to ONE commodity mincut, fully paid by original stable budget (with robust B0/ε cost). With all three alphabets ≥3, even complete actual pairwise component laws plus exact stable and clique stationary normalizations cannot force full joint marginals. This is an explicit sharp finite obstruction to the attempted generalization of Dot2 CP07, not to CP07 itself (which only forces some triangle through each root). Dot2 CP08 common physical partition theorem is consistent; this fixture has partner-specific partitions. Remaining universal step must use FULL original score/fixed-H to force binary or other compatible structure, or convert the genuine residual into desired mixed signs. R278c connects this deficit to paid P4 packing. General EH OPEN. No Lean; exact matrices, max-cut table, feasible primal and dual checked by independent deterministic finite arithmetic in hosted JS.
