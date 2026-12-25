# R72 CP16 — common dummy-clock repair, no minimum cell mass

Late Rank direction, rigorously improves CP15. CP15 independently audited by Counter (KKT, entropy sign, deletion, old witness mixture and Jensen valid). This addendum removes entirely the polynomial lower bound on each eligible cell mass. It is not a new vertex or a change of graph.

Use CP15 notation, but eligible cells need only w_i≤W with 0<2W<1−γ, total mass≥1−δ, and no lower bound q_i≥r. Use the same γ-floor local actual stable packets, inclusion ≤(1−γ)m_x/(γ q_i u_x) for x∈C_i. As in CP15, take actual nominal cell exponential clocks of rates q_i, and add ONE common independent exponential clock of rate W as a *selection random variable*, not a physical label. Select cell i iff it is a local minimum in J and its clock beats the common dummy. Thus selected cells are independent in J, and individual probability q_i/z_i, z_i=w_i+W∈[W,2W] on eligible cells.

For two distinct NONADJACENT i,j, let c be the total shared clock-blocker rate (including dummy). Then c≤min(z_i,z_j). Direct integration on T_i<T_j and T_j<T_i gives
Pr(i,j both selected)=q_i q_j (1/z_i+1/z_j)/(z_i+z_j−c)
≤2 q_i q_j/(z_i z_j).
Indeed on T_i=s<T_j=t, common blockers must exceed t, unique i-blockers exceed s, unique j-blockers exceed t; integrate q_i q_j exp(−(z_i−c)s−z_j t) over 0≤s<t; reverse symmetric. There are no mutual blockers because i,j nonadjacent. Local physical packets sampled independently of this selection, so for every literal wrong-red edge x,y across eligible nominal nonadjacent cells, product of local unaries times selection probability cancels q_i q_j. Delete smaller-u endpoint of each actual conflict (once per label); total expected old weight deletion ≤2[(1−γ)/γ]² Δ/W². Here Δ exactly CP15 native cost on actual cross errors. No smallest atom/cell penalty.

Initial inclusion f0_x=(1−γ)m_x/(z_i a_x). Repeat CP15 with e=δ+2[(1−γ)/γ]²Δ/W²≤1 to get exact necessary inequality
0≥η−log2−t H(q)+(1−e)log((1−γ)/(2W))−e log(1/γ).       (C16)
Same global original stable witness law, same true local gain upper tH(q)−η, same Jensen; only the selection receipt and deletion bill changed. For W=p^-c fixed c>0, H(q)=O(log p), δ=o(1), Δ=o(W²), and fixed γ, strict contradiction. Applies regardless of any tiny cell grade or mass, even superpolynomially many cells if the entropy condition is actually verified.

**Strengthened approximate synchronized code theorem.** On nearfull true cover with δ0≤p^-c0, polynomial count of token banks each ≤1/p, a single nominal equality code with ANY polynomially vanishing actual native discrepancy Δtot≤p^-D, D>0 fixed, is impossible. By CP15 class masses≤2/p+sqrt(2Δtot). Choose W as a sufficiently large constant times p^-c for c<min(c0,1,D/2), group whole classes into bins of mass O(p^-c), yielding polynomial token×bin count. Nominal closed support w_i≤W for all cover cells, remainder ineligible. H(q)=O(log p), Δ≤Δtot=o(W²), δ=δ0. C16 strict contradiction. No truncation of tiny cells is required. This is stronger than CP15's crude Δ threshold depending on token count.

The actual remaining gap is not minimum cell mass anymore, but existence of ONE nominal sparse cell graph with entropy O(log p) and polynomially vanishing native actual wrong-red area on all relevant eligible cells. Arbitrary Tomon blockades from CP13 may have entropy growing beyond O(log p); C16 cannot be plugged into them without measuring actual entropy and error at that scale. Arbitrary pair-specific cyclic port maps do not automatically synchronize. NO general cyclic closure or EH proof claimed.
