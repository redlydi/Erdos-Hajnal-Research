# R300 CP02 — Cograph rank-blocker slot compression: exact prescribed width without preserving entire core words

**PROVED conditional same-bank width in the SEPARATE cograph LOG optimizer of R298.** Parent d0999187a59392a04e96ba12d30d4d3e40b853c9. An actual near-saturated cograph core with disjoint module insertion slots permits old-rank smoothing even when labels in one slot have DIFFERENT internal adjacency words to the core. This weakens fixed-complete-word certificate cover in one genuine direction. No identification of q with R35 uv; not an original R35 universal proof.

## 1. Old rank blocker as actual cotree slots

Let O be a fixed actual induced cograph in original graph, q(O)<=1, slack d=1-q(O). In its actual recursive cotree pick a finite ANTICHAIN of nonempty subtree modules S_i (disjoint actual sets of O). Every two slots have a constant actual cross bit e_ij inherited from the cotree LCA. Quotient on chosen slots is cograph (actual choose one vertex per slot).

An exterior candidate z has slot i if it is an actual vertex outside O, has exactly the same literal signs to EVERY o in O\S_i as the labels of S_i have (this is defined because S_i a module), and G[S_i union {z}] is cograph. The profile of z WITHIN S_i can be arbitrary satisfying the last condition; no complete word agreement with other candidates in slot. Fix a deterministic eligible slot assignment on actual disjoint X,Y, both outside O, all candidate slots from this SAME antichain.

For any two candidates x,y at DISTINCT slots i,j: if their actual bit G(x,y)=e_ij, then O union {x,y} is literal cograph, by substituting the two ACTUAL enlarged cograph modules in the cotree. Hence
  **if q_x+q_y>d, their actual bit MUST be opposite e_ij.**   (300.5)
This uses q feasible on actual original induced cographs. It is exact overrank, not comparison of approximate labels.

This structure occurs for a rank-critical single-pair edit when the two edited-cograph LCA children have nonempty disjoint residual modules after removing the two endpoints and they coincide with chosen cotree slots of O. Empty child slots, merged/suppressed nodes, overlapping/comparable slots, variable core across records are NOT included automatically. We do not assume arbitrary certificates meet one common antichain.

## 2. Old cograph rank pays high-slot sums

Let H_i be actual candidates in slot i with q_z>d/2. For each nonempty H_i pick any z_i maximizing q. All distinct-site high-price pairs have sum>d, so by (300.5) their actual signs are COMPLEMENT of the actual cograph slot quotient. Complement of cograph is cograph (swap union/join), hence
  **sum_i Q_i<=1, Q_i=max_{z in H_i}q_z** (empty zero).   (300.6)
This is a genuine old price budget on physical representatives. Does not require H_i internally homogeneous or same full O word. No separate compatibility witnesses multiplied.

## 3. Exact required-sign smoothing of weak rank-blocked pairs

Let W be actual weak desired-e pair law of mass g, upper marginals alpha,beta <=D_X,D_Y m^(1-Bs). On every W pair assume distinct assigned slots and q_x+q_y>d, and desired bit e opposite the slot cross bit (the latter actually follows from (300.5)). These assumptions concern the SAME actual O and slot family for all records.

At least one endpoint is high q>d/2. Split W into two directional sublaws using first high endpoint (ties consistently). Keep one direction of mass >=g/2, say source x high. Restrict its actual X marginal alpha'<=alpha and slot masses b_i. Remove source slots b_i<delta Q_i using (300.6), loss<=delta. Here Q_i max over actual high candidates, could include labels not in retained weak law; still sum<=1, no reuse. Remaining b_i>=delta Q_i>=delta q_z>=delta K m_z^s for each retained high candidate in slot i.

For each remaining slot, given actual old W pair (x,y) replace x by independent z drawn from the actual old source conditional within SAME slot. BEFORE integrating y, keep only cases q_z>=q_x. Old x and new z have symmetric joint law after marginalizing y, so retains at least half the mass (ties retained). On every accepted actual record, q_z+q_y>=q_x+q_y>d and distinct slot i vs slot of y unchanged. By (300.5) z-y true desired e, regardless of differing original O-profile within slot. Guards outside slot as specified are not resampled; no claim to preserve arbitrary hidden guard history against internal slot labels.

New pair law L(z,y) has source<=alpha', target<=beta, mass >=(g/2-delta)/2, and point bound
  **L(z,y)<=alpha'_z beta_y/(delta Q_i)
     <= D_X D_Y/(delta K) (m_z m_y)^(1-(B+1)s).**  (300.7)
Here b_i denominator from actual conditional, orientation trimming can only decrease law. Reverse high-root direction symmetric. For delta=g/8 and polynomial g, gives genuine full+unary AP width at arbitrary ancient scales, on EXACT original X,Y. This solves rank-blocker gate IF actual slots as stated are supplied; doesn't assume exact same O words.

## 4. Limits

Cannot simply take all possible insertion sites from arbitrary O and invoke (300.6): overlapping/nested modules are not one antichain, and representatives may no longer be jointly substitutable. Insertion type at a cotree node may encode arbitrary subset of its children (already for a stable O, exterior vertex can be adjacent to any subset and remain cograph). Multiple incompatible insertion rows do not force a cheap common core tag. Actual single-flip overweight cograph proves existence of some O and some compatible placement, not fixed O and fixed antichain on polynomial weak record mass. This theorem suggests compressing certificate *slots* rather than entire profiles, but the cheap common-core generation and overlapping-site decomposition remain OPEN. Adjacent core role or forbidden H witness case not solved. Original NRW and general EH remain OPEN.