# R150 CP01 — unconditional global abundance of BOTH signs at the SAME physical center, in the same actual target cell

**PROVED unconditional row-mixed theorem, not full SO or EH.** Parent f75b97a11807074a736816621dc0b332a57df957. Original R35 physical labels/prices, fixed h target. Inspired by actual Dot3 R296 CP04 e7f173d3021d3dcf8e04c7d93c85c0e5b6d8c6ef high-chromatic ambiguous-cell graph (actual proof read), but here no quotient comparison, no H-free hypothesis beyond original hard rank floor. Partner Dot2 525a3c4e28bb4f3ab82fbf4f625e2a852a7f54ee, Astra main 5fc24a5cfca968db4c0cf05554d88ad79b26578a, Astra63 persistent SO 74ba00d65f28580781cb6f44b5d39b88fbf8c099 NRW 60def2324cdc273dc45b17a15f85c779f823892d, Astra62 SO 057ef640b638a168d6ebfe7ed5efe7eec725a47f NRW 3e101fdc0ed861179b51e811fae1ea9db22dea47, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Six real full-proof lanes.

## 1. Physical row-level mixture

Take ANY actual partition V=union U_i, with k=ceil(2p) or k~2p, b_i=m(U_i) between .8/k and 1.2/k. Actual existence by independent uniform coloring + hard M, no edit (Dot3 R296d). Set r_i=m|U_i/b_i. For x outside U_j define
 d_+(x,j)=Σ_{y∈U_j,xy red} r_j(y)/max(u_x,u_y),
 d_−(x,j)=Σ_{y∈U_j,xy blue} r_j(y)/max(v_x,v_y).
All prices old, equality excluded by different cells. A row is mixed at j if BOTH these quantities exceed θ=p^-E (fixed E sufficiently deep). Otherwise choose red-cold type if d_+<=θ, and remaining blue-cold red-type if d_−<=θ. Since v<=1, blue-cold implies ordinary red neighbor mass in U_j >=(1−θ)b_j. Original sparse max row 1/p, so every x has at most 4 red-type targets late, independent of atoms. (Dot3 ambiguity counts both maxflows between entire cells; this theorem concerns SAME x.)

Fix 0<c<1/2. Let L be actual set of x with at most p^(1−c) mixed target cells. **Claim m(L)<=p^(-c+o(1))** (in particular m(L)<p^-c/2 late). For each x∈L, forbid its red-type and mixed indices distinct from own cell, size<=D=ceil(p^(1−c))+4. Independently select indices with probability q=1/(D+1). Retain x∈L iff its own cell selected and none of its forbidden indices selected. Expected retained mass>=q(1−q)^D m(L)>=m(L)/(e(D+1)). Fix one actual selection attaining this. Let S_i retained actual labels in each chosen cell, s_i=m(S_i). For EVERY x∈S_i and j≠i with S_j nonempty, d_+(x,j)<=θ literally; actual red-type and mixed indices were excluded.

Discard cells of s_i<p^-4 (total ≤k p^-4). If m(L)>=p^(-c/2), retained mass ≥p^(-1+c/2)/O(1) and this loss negligible. More generally the same inequalities yield the sharper asserted bound. Use an actual independent flat stable packet per surviving S_i with weighted incidences a_i m_x/s_i, where a_i=(1-t)e^-ξ s_i^t from original R35 hereditary α(U)>=e^-ξ m(U)^t and the flat packet separation. For each actual cross red conflict delete its cheaper old stable weight endpoint. Expected removal price between selected packets i,j at most
  a_i a_j Σ_{x∈S_i,y∈S_j,xy+} m_x m_y/[s_i s_j max(u_x,u_y)]
  <= a_i a_j θ b_j/s_j,
by actual row type of x. Since b_j<=O(1/p), s_j>=p^-4 and k=O(p), total removal <=O(p^5 θ)=o(1) for fixed E>7. Within packets stable, after deletion surviving union is genuinely stable. Original budget gives
  1+o(1)>=Σ_i a_i
   >=(1-t)e^-ξ (max b_i)^(t−1) Σ_i s_i
   >=p^(1−t-o(1)) [m(L)/(e(D+1))−k p^-4].
Rearrange m(L)<=p^(-c+t+o(1))=p^(-c+o(1)). Thus almost all original physical x have at least p^(1−c) actual target cells with both original signs native-visible, for ANY such physical partition (not merely one lucky choice). Pairwise mincut abundance not used. All simultaneous source packets use the original stable price and real labels. No graph edit or quotient assumption.

## 2. Same actual x and same target-bank two-sign law, plus arbitrary fixed star

Choose x by original m restricted to L complement (mass 1-o(1)). Pick uniformly one of its actual mixed cells j, then conditionally independently choose real red y and blue z in THAT SAME U_j with probabilities proportional to the displayed native capacities. These are disjoint by sign; no equality with x since j outside x's cell. The conditional kernel at either leaf <=θ^-1 r_j(y)/max(old w_x,old w_y) <=O(p θ^-1) m_y/w_y, with u for red and v for blue. Therefore all nonempty physical projections satisfy fixed-power cap against products m_i^(1-s): retain x with ordinary cap, each retained leaf with conditional original inverse cap, omit actual leaves by integrating to one; when x omitted first majorize retained leaf factors uniformly and then integrate actual x distribution. This gives a genuinely shared physical x, shared target cell, real opposite signs, full all-face AP, total mass 1-o(1). Tag choice probability <=p^(-1+c) for every center and index. No shared source inferred from two separate pair flows.

Likewise for any FIXED arity h choose distinct mixed indices of each x uniformly and arbitrary prescribed signs at them. All actual star leaves and all faces have the same polynomial AP cap, with an ordinary center mass 1-o(1); R28 pruning gives viable physical exposure in some age order. No signs between leaves inferred, no arbitrary fixed narrow target banks, no cyclic composition asserted.

## 3. What remains

High common row supply does not force a prescribed cell j to be mixed for a given x, and even with ≥p^(1−c) options, finite different centers can have disjoint mixed index sets. Nor can one transfer this to ancient conditional source priors or prescribed banks of superpolynomial ordinary width. Iterative arbitrary H embedding needs joint chord/conditional placement, not star existence. Use this row-level theorem to attack common physical histories/finite-target composition, or exploit repeated actual color partitions to get local pure comparison if mixed rows fail at a proposed history. No unconditional pinned SO or general EH proof.