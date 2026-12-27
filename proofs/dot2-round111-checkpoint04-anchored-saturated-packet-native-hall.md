# R111 CP04 — original saturated-packet anchored native rerouting with old column budget

**PROVED, PARTIAL.** Parent 5a8c841b339ab9906e226b1896cdad36c1dcb74a. Rank/seam/descent MAX lanes derived common fixed-I extension, using original R35 LOG. Prior art Dot1 R126 CP03 b8d1133 (independent-row BAD_k, chooses new stationary roots), R125 CP04 and Dot3 R275d 60b169e9. This result preserves an EXISTING original root x and arbitrary attached history, with original old native cap and subpower ordinary column when input L subpower. Same actual saturated packet; no local objective.

## 1. Conditional original packet model and theorem

Fix actual history h (or a finite probability τ over such histories), exogenous forbidden receiver E_h of original m-width ≤p^−a for fixed a>0, and a genuine source law F(h,q,x,aux) on qx red, x outside E_h, with measured projections
    F(h,q,x)≤D τ(h) σ^h_q m_x/max(u_q,u_x),
    F(h,x)≤L τ(h)m_x,    σ^h≤p^C m,
where σ^h is a probability and D,L fixed polynomial; L may be p^o. Keep actual aux arbitrary, never use its conditional independence. Attach actual original saturated stable packet I through x using its exact Palm conditional, P(I|x)=P(I) u_x 1_{x∈I}/m_x. It is well-defined from true original stationary law and q≠x red implies q∉I.

After dividing by τ(h)P(I), source row law H_I on complete actual (q,x,aux) obeys projected cap Dσ_q c_x(q) on its actual support, where c_z(q)=u_z/max(u_q,u_z) for actual qz red, and x-column≤L u_x, total mass≤L. For each row exclude any k named actual I labels (history dependent, includes x), fixed k. We construct actual z∈I\E_h, distinct from banned labels, qz red, xz blue, all h/aux retained, with
    P(h,q,z)≤D′ τ(h) σ^h_q m_z/max(u_q,u_z),    D′=D(1+2k),
    P(h,z)≤L′ τ(h)m_z,    L′=64 L/γ,
    γ=K p^{−Bs}, B fixed sufficiently large.
Mass loss ≤ O(L m(E_h)/γ) integrated h + D p^C O(k+1) (64/γ)^k p^−B. For L=p^o, first loss p^{−a+o}; choose B deep fixed (then γ=p^−o) to make second any fixed inverse power. No minimum atom or parameter restriction on s log p. Pointwise source ordinary comparison is essential, not a local conditional prior inferred only from unary caps.

## 2. Finite maxflow proof

Fix h,I; if u(I∩E_h)>γ/64 discard this packet. Averaged loss ≤L P[u(I∩E_h)>γ/64]≤64L m(E_h)/γ by original matched stable law. In remaining packets use three-layer network: actual source row (q,x,aux) with cap its H_I mass → pair (q,z) for all allowed z (infinite arcs) → z with cap D′σ_q c_z(q) → sink L′u_z. Let cut source-side rows S and paid target slots Y. Cut pays H_I(S^c)+L′u(Y), plus all pair caps into z outside Y from any eligible row in S. If u(Y)≥γ/64=L/L′, already pays all. Else pay rows whose old x∈Y by L′u(Y) (their total ≤L u(Y), L′≥L).

For every q with an unpaid row whose x∉Y, put C_q=Σ_{z∈I\(E_h∪Y)}c_z(q) (red candidates only). Total such H_I rows≤Dσ_q C_q. Their allowed set in at least one row removes at most k slots, so native area at least C_q−k. If any row has candidate sum≥max(1/2,C_q−k), pair cap pays all such q rows since (1+2k)max(1/2,C_q−k)≥C_q. Otherwise C_q<k+1/2 and one row's actual forbidden set Z_q of ≤k labels leaves clipped native sum <1/2. Every remaining receiver price is <u_q (or contributes 1), hence true total retained-neighbor u rank <u_q/2.

Uniform bound on ordinary m of all bad q: independently mark each slot in I\(E_h∪Y) with probability r=γ/64, obtaining actual B_0. For any bad q, its chosen Z_q restricted to this stock is all marked with probability at least r^k. Conditional on it, E u(B_0)≤r+k(1/p+M)≤2r eventually (γ=p^−o). Markov gives conditional probability≥1/2 of u(B_0)≤4r. For a fixed such B_0, let W be the actual q with Z_q caught. For ANY actual stable S′⊂W, disjoint I, replace neighbors in SAT I by S′. The true old total of deleted neighbors≤u(I∩E_h)+u(Y)+u(B_0)+u(S′)/2, giving α_u(W)≤2(γ/64+γ/64+4γ/64)≤γ/4. R35 point-set rank floor α_u(W)≥K m(W)^s gives m(W)≤p^−B. Average captures to obtain m(bad q)≤2 r^−k p^−B. No dependence on the age of q or z. Any remaining unpaid rows total≤D(k+1)σ(bad)≤D(k+1)p^C 2r^−k p^−B. Every cut deficit bounded; maxflow produces the sublaw. Average with original P(I): z cap L′E[u_z1_I]=L′m_z, qz cap D′σ_q E[u_z1_I]/maxu. All signs literal and x remains named.

## 3. Complete old history and multi-slot use

Iterate with the exact original x still part of source history, enlarging bans by all earlier chosen z; old (q,x) projection continues dominated by F. Each step uses the SAME I (no new sampling), with marginal caps after averaging, q positive to every new z and all new apexes mutually blue and miss original negative guards. Fixed k only; per-slot caps do NOT alone imply full product AP on arbitrary old I co-inclusion. Symmetrizing a single extension under exchange x,z makes a new exact common (h,q,apex,I) marginal and genuine stationary q-preserving replay; that symmetrized marginal is not asserted identical to an externally fixed input law. The unsymmetrized law retains the original x distribution up to the stated actual loss.

Averaged KL generalization: if σ^h not pointwise ordinary but ∫D(σ^h||m)≤C log p and actual initial H_I row law still measured, take γ≈p^−c with c→0 slowly, c≫s+ξ, and the same thinning/old rank argument gives m(bad)≤exp(−(c+o(1))log p/s). The unpaid submeasure R(h,I,q) is on a rare event under τP(I)m and ≤D(k+1)τP(I)σ^h; also R_hq≤τ σ^h if the initial source has that projection. Log-sum gives
    |R| ln(|R|/b)≤|R| ln(D(k+1))+∫τ D(σ^h||m)+1/e.
Hence |R|=O(s/c)=o(1), L′=p^o L. This additional conclusion needs the explicit source q projection and finite mean KL; not an arbitrary history-conditioned root. It does not allow E depending on q after the test with no information control.

## 4. Gap

This removes the absolute ancient-rank vs guard-deletion charge for one *existing* rooted q+ pivot, genuinely on the original old saturated packet. It does not force a second positive guard or prescribed mixed private arms, because restriction to a small subset S⊂I loses the saturation inequality by an additive 1−u(S). Exact simultaneous private return from all three fixed banks still unpaid. Old activity/price shifts not substituted for edges. General EH OPEN.
