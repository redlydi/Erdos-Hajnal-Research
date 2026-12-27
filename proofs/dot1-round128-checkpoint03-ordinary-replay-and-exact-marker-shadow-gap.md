# R128 CP03 — exact native B-to-ordinary-A cold-cut gate via reversible ORDINARY replay

**PARTIAL, new constructive gate.** Parent 344872ddf47d9b3feba33063a81542aeb13690ed. Bypass lane ordinary red replay; coordinator extends to ANY fixed-power A-visible dyadic bin (rather than only d_A>=1/p) and verifies all projection/guard costs. Actual R35 LOG, R124 measured original rectangle with stabilized input, R127 CP07–09 and R128 CP01. Dot2 23765fb5a7fe8cd11364e4965eec524a3af16c40, Dot3 60b169e920eaccb0b3ee4b600f1d217b9dadd36a, Astra6 e7a58c99517c7f5d06181473365b00bdf96aafee.

## 1. Reversible actual ordinary red subtransport within ANY fixed physical stock

Fix a physical W ⊂ V and fixed E>0. There is a symmetric nonnegative actual open-red subtransport T(z,x)=T(x,z), supported on W×W with both marginals <=m and cap T(z,x)<=K0 m_zm_x, total mass >=m(W)−p^-E for K0 sufficiently deep FIXED power (depending E, not min atom or W). Proof: greedily fill undirected edge masses simultaneously in both rows up to individual row m slots or edge cap. At termination take S of all vertices with slack row. Any actual red edge inside S is saturated. If m(S)>=p^-E, R35 (3), with tiny max atom, gives an actual internal open red row of original mass >=(ep)^-1 m(S)^(1+λ)≥(ep)^-1 p^(-E(1+λ)); choose K0 larger than its reciprocal. Its entire edge sum from S exceeds m_x, impossible. Vertices outside S saturated, total row deficit <=m(S)<p^-E. Reversible true subkernel T(z,x)/m_z, not a resampled surrogate graph and not native cost. Note W may be empty or narrower than threshold (trivial).

## 2. No substantial paid B-native input into a natural fixed-power A-visible, sufficiently B-dark root bin

Use exact original marker-blind root transport F(q,x) of R124, F_X<=L0 m, L0=p^o. Take actual bin W subset D\U with
    a/2 < d_A(x)=tau_A(N(x)) <=a, a>=p^-D,
    d_B(x)<=p^-E_B,  F_X(x)/m_x>=p^-D0
for constants D,D0,E_B. The chosen rectangle purity deep enough for all fixed factors. On W let Γ be any actual positive B-marker-to-W flow Γ(b,z) with 
    Γ_B<=tau_B, Γ_Z<=L1 m (L1=p^o), 
    Γ(b,z)<=C1 tau_B(b)m_z/max(u_b,u_z), C1 fixed polynomial.
Take E deep fixed (to make L1 p^-E tiny), construct T on this SAME W as §1. Then
    P(b,z,x)=Γ(b,z) T(z,x)/m_z
is a genuine replay with measured loss <=L1 p^-E. Both x,z marginals <=L1 m; b,x pair cap <=K0 tau_B(b)m_x, since T<=K0 m_zm_x and Γ_B<=tau_B. Full joint bound
    P(b,z,x)<=C1 K0 tau_B(b)m_x m_z/u_z.                   (128.4)
This is enough to pay native z row deletion; no extra inverse-x/-b price is inserted. Remove bx+ with loss <=K0 p^-E_B (sum tau_B(N(x))m_x over x∈W<=p^-E_B). Choose E_B sufficiently deep AFTER determining K0 from absolute E, so T is always built on the already physically dark W and K0 uniform. z is actual b-positive and actual x-neighbor.

Attach original q|x from F. Since x marginal <=L1 m<=L1 p^D0 F_X on W, and the b,x cap is fixed polynomial against tau_B F_X after the same conversion, original root-sign/low-density/CP07 chart failures can be made arbitrarily deep measured inverse power by the actual R124 purity and noSO j=p^-omega. The test A panel is drawn globally independent of all earlier roles at this dyadic bin; E_x depends on actual x,b,panel but not z, so (128.4) pays deleted z by original n(x,E_x) times fixed polynomial. In particular P is not being asserted to obey every original native cap, only the projection estimates needed for that literal CP01 panel/live argument.

For every z,x in W we have d_A(z)<=2 d_A(x), hence tau_A(N(z)\N(x))<=2d_A(x). For large p this is <=p^δ d_A(x) for ANY fixed δ∈(0,1). More simply choose test A panel of size max(1,floor(1/(3a))) giving absolute constant probability to hit N(x), avoid the extra N(z)\N(x) (same bin); b singleton misses x and sees z. Generalized live lemma CP01 §1 now applies. Each fixed live set has m-width <=O(p^-1+t); unconditional P_x<=L1 m but conditional in b bounded by K0 tau_B m, which is not necessarily subpower! To avoid a polynomial loss here, use the actual identity Γ→T with b dependence: for each fixed b the bound P_bx<=K0 τ_B m_x only gives K0 factor, not L1. Accordingly direct live bound for variable b is ONLY <=K0 p^-1+o unless a stronger uniform b,x coupling is supplied. This is a genuine remaining issue with using a B-singleton chart: L1 m is only marginal in x. We do NOT infer E∫_{live(b,A)}P_bx≤L1 p^-1. 

There is a rigorous repair in the doubly-guarded chart if one chooses a **global B panel** large enough to hit the *actual b* via its conditional probability with a fixed polynomial cost small enough, or if one proves a common live physical stock uniform over b. Neither follows from (128.4) without further argument. For the useful SPECIAL case P_bx≤L2 tau_B m_x with L2=p^o (e.g. supplied nearly product ordinary B replay), generalized-live bound gives
    |Γ| <=p^(-1+o(1))+L1 p^-E+L2 p^-E_B+deep chart errors, (128.5)
under noSO, on ANY such dyadic bin of A visibility. This is a genuine cold-input conditional theorem on original bank and original x.

## 3. Exact gap and possible global B-panel repair

The projected conditional b price is the necessary input, not a mere ordinary z marginal. To get an unconditional native B→W width bound, must avoid the K0 factor in the final live mass by using a global B-panel drawn independently of x,z at suitable original probability and measured chart loss, and retain b-positive donor witnesses conditionally on that panel. The ordinary symmetric replay removes all extra native inverses in (128.4) but does NOT itself supply subpower conditional b,x. Any maxflow-to-cut conclusion using (128.5) on arbitrary Γ must wait for this repair. In particular do not present this as strict overlap closure. Strict Overlap and EH OPEN.
