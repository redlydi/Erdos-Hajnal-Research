# Round 137 — Conditional narrow-stock occupation amplification from full Gibbs

**PARTIAL / Narrow-role width OPEN.** New theorem: improve Dot2 R59's relative-rank packet hull by keeping the exact full-power inequality instead of just Jensen. An actual source cell, even of ancient tiny ordinary width, can be amplified by a factor L up to exp(o(1/s)) in the occupation of genuine near-unit packets. A layer-cake disintegration of the SAME measured history/source law then pays the tilt entropy ONCE per retained original record, not once per rare history. In particular this removes the otherwise dangerous multiplication of the tilt error by the conditional density. The returned packet really contains the original root and has substantial actual source-cell occupation. It does not force the required receiver-bank edge or a native pair product cap.

Synced HEADs: Dot1 7b02c7c91212e63208656ca27b0d50472ad146f2 (R76), Dot2 914ed5688aa1643fd09352782ce5d2a10093a534 (R59), Dot3 bf73362fd1c4574e4f614c1a2c1bc04876e1f044 (R136), Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read new R76 capped common-terminal and stable-chunk proofs, R58 ordered petal atlas and asymmetric witnesses, R59 [relative hull](https://github.com/redlydi/Erdos-Hajnal-Research/blob/914ed5688aa1643fd09352782ce5d2a10093a534/proofs/dot2-round59-relative-rank-packet-hull-and-rooted-replay.md), [receiver-local Hall](https://github.com/redlydi/Erdos-Hajnal-Research/blob/914ed5688aa1643fd09352782ce5d2a10093a534/proofs/dot2-round59-capped-local-replay-and-graded-receiver-return.md), component entropy, exact power-safe-edit and ambient relative transport. R59 explicitly identifies a rank/occupation mismatch: relative deficit delta rank_w(X) may dwarf ordinary tagged occupation in a narrow stock; we address this mismatch quantitatively, not assuming its complete elimination. No new agents, no Lean.

## 1. Exact graph-only owner, not a transfer of an old prior

Use ONLY Dot2 R58 NEW graph-only smooth-radius selected owner, selected before banks. Original actual graph G, old m>0 and original unit homogeneous prices w=u or v, old dual saturated packet law w_z Pr(z in I)=m_z. Fix s∈(0,1/2], c<s, eps=s-c. For any actual microscopic deletion F, r=1-m(F)>=15/16, T=V minus F, rho=m|T/r, exact comparison for every actual feasible homogeneous price a on T (other price kept old):
    (E_rho[(a/w)^(1/s)])^s <= exp(B_F),  B_F>=0,
    r B_F<=h(F).
Here h is the one original nonnegative immutable R58 graph-only micro deletion tariff, on actual labels. F empty uses full Gibbs, B_F=0. No R57 prior-dependent active term in this argument. All comparisons are graph-only R58 with its original cardinality refund.

## 2. Power support hull, actual source-stock amplification

Let nonempty B⊂T be any REAL stock and beta=rank_w(B)>0. Then m(B)<=beta by original saturated law. Fix 0<delta<=1/4, theta=delta/2, L>=1 with s log L/(1-s)<=1. Set b0=rho(B), ell=max(1,min(L,1/(2b0))), A0=ell b0. Thus
    A0>=min(L b0,1/2), 1<=ell<=L.
Choose the actual tilted probability nu on T with density ell on B, density (1-A0)/(1-b0) outside B (if b0=1 simply use rho). The outside tilt is in [0,1]. This is only a target for an incidence vector, not a new optimum. Let G_delta be the actual w-packets I⊂T with w(I)>=1-delta beta.

**Theorem 137.1.** If G_delta nonempty, there exists ONE actual probability Pi on G_delta with original weighted incidence p_z=w_z Pr(z in I) satisfying
    sum_{z∈B}|p_z-ell rho_z|
      <= (3/delta) [B_F+2s A0 log L].                     (137.1)
If G_delta empty then m(B)<=B_F/delta. No impossible probability on empty support is asserted.

Proof. For any signed f supported B, |f_z|<=1, write A=max_{I∈G_delta} sum_{z∈I}w_z f_z∈[-beta,beta]. The actual trial
    a_z=w_z(1+theta f_z)/(1+theta A)
is positive and truly feasible on T: good packet numerator<=w(I)+theta A<=1+theta A; bad packet numerator<=1-delta beta+theta beta<=1-theta beta<=1+theta A. Exact original Gibbs gives
    1+theta A >= exp(-B_F) ||1+theta f||_{1/s,rho}.
This is stronger than its linear Jensen bound in R59. Let q=1/(1-s), Z=(E_rho[(nu/rho)^q])^(1/q), kappa=e^(-B_F)/Z. Hölder using actual nu gives
    A >= kappa E_nu f -(1-kappa)/theta.                  (137.2)
Since the exterior density is <=1,
    Z^q <= 1+A0(ell^(q-1)-1).
Using (q-1)log L<=1 and exp(t)-1<=2t for t∈[0,1],
    log Z <=2s A0 log L.
Thus 1-kappa<=B_F+2s A0 log L. Finite L1 support-function separation against ALL signed f on B, with one common convex hull of ACTUAL good packet incidences, gives ||p|B-kappa nu|B||_1 <=(1-kappa)/theta. (For clarity, the dual of distance to finite compact convex hull in L1 is the maximum over |f|<=1 of target value minus hull support.) Add (1-kappa)nu(B), use 1+1/theta<=3/delta, prove (137.1). If no good packet exists, actual old rank on T is <1-delta beta. Uniformly normalize old restricted w to its actual rank, feasible, then Gibbs implies B_F>=-log(1-delta beta)>=delta beta>=delta m(B). End proof.

The relevant power feature is that log Z is bounded by the amplified MASS A0 times s log L. It does not contain log(1/rho(B)). Thus multiplying a very ancient stock's own old mass by L need not pay its entire age. A uniform lower on all coordinates of p was not asserted; use exact L1 loss.

## 3. Layer-cake source disintegration and literal rooted amplification

Consider ANY finite history sublaw q_H(x)>=0 (history label H is notation, not the forbidden graph) with total mass one, physical source x in actual fixed X_H, and actual common deleted F_H disjoint from all measured source labels at that history. It can include arbitrary original other vertices of a record. If only a coarser history omits other coordinates, they remain attached via their actual conditional law given H,x, not resampling x. Let mu_H=sum_x q_H(x), and measured original domination q_H(x)<=C_H m_x, C_H>=0, not normalized. Put
    Bbudget=sum_H C_H r_H B_{F_H} <= sum_H C_H h(F_H).
All real F_H are microscopic as in §1. We do NOT assume C_H or their sum bounded by a polynomial or probability.

For each history use exact finite layer decomposition (integral notation is just piecewise constant):
    B_{H,t}={x:q_H(x)/m_x>=t}, 0<t<=C_H,
    q_H(x)=integral_0^{C_H} m_x 1_{x∈B_{H,t}} dt.
Layer mass is m(B)dt; conditional root prior exactly m|B/m(B). This gives a real sampled layer that contains the SAME root x. Apply §2 to actual B=B_{H,t} with its own rho(B), beta_w, ell (ell is the same for both ranks). For a real Pi on its good packets, define genuine conditional packet SUBkernel
    K(I|x)=Pi(I) w_x 1_{x∈I}/max(p_x,ell rho_x).
Its mass is min(1,p_x/(ell rho_x)). Every output contains the unchanged x and avoids real F_H. No condition on any other original role is replaced. Its old-price root/packet joint measure in this layer is bounded by
    dt (r_H/ell) w_x Pi(I)1_{x∈I}.
Summing roots over actual B yields dt(r_H/ell) w(I∩B)Pi(I), not the crude full old rank budget 1.

Under this kernel, losing source mass in a nonempty good family is bounded by
    (r_H/ell) sum_B (ell rho_x-p_x)_+ dt
      <= [3r_H B_F/(delta ell) + (6s log L/delta) m(B)] dt.
If good family empty, m(B)<=B_F/delta<= (16/15)r_H B_F/delta, so count entire layer as rejected, covered by the same upper with ell replaced by 1. Additionally remove packets with w(I∩B)<gamma ell rho(B), 0<gamma<1. The displayed joint bound proves loss at most gamma m(B)dt, because the whole Pi mass is 1. This is actual size-biased occupation, not a claim that the mean occupation forces all packets large.

**Theorem 137.2 (measured-history relative amplification).** Integrating over histories and layers gives, for one rank, a true source/history-dominated law of packets of mass at least
    1 - 3 Bbudget/delta -6s log L/delta -gamma.            (137.3)
Every retained real packet I contains its original x, omits physical F_H, and has simultaneously
    w(I)>=1-delta rank_w(B),
    w(I∩B)>=gamma min(L rho(B),1/2).                      (137.4)
The fine per-layer cap above remains valid. For BOTH ranks, use the same actual layer, choose their respective actual Pi and conditional subkernels (independently conditional on x,H,t is allowed). Union bound doubles the displayed rejection; each real packet is on same physical T and both meet only at x. This is an actual joint construction.

The key cancellation:
    integral_0^{C_H} m(B_{H,t})dt=mu_H,
    sum_H mu_H=1.
Hence the tilt-error contribution is 6s log L/delta (one rank) even for arbitrary conditional C_H and arbitrarily many histories; it is NOT sum_H C_H m(X_H) times an entropy penalty. No new law on source labels. This fixes a genuine obstacle to applying fixed-stock amplification in a high-disclosure history.

For 0<zeta<1, further reject layers with m(B)<zeta mu_H/C_H (ignore zero histories). Their mass at each history is <=C_H times this threshold=zeta mu_H, so an added total loss<=zeta, once for the shared layer, and every remaining packet has occupation
    w(I∩B)>=gamma min(L zeta mu_H/(C_H r_H),1/2).          (137.5)
All newly chosen stock B stays inside actual source bank X_H. The target receiver remains untouched as an original recorded coordinate, not substitute B for its bank. The occupation threshold is relative to the ACTUAL paid conditional width, not a guessed original broad source. We do not silently assume mu_H/C_H polynomial.

## 4. Apply to the same fixed-bank actual R136 records

Start with real pair law Q in declared X,Y, same x,y, same upper-tail blockers D,j,J, same density orientation as R136. Let coarse H record D,j,J and orientation; attach actual y using its true conditional law given H,x. Original conditional packet J is untouched. Thus q_H(x)<=C_H m_x with C_H=4D Pi_old(J)/h_j, as in R136.5. Physical F_H as R136.3 contains actual receiver y and avoids all sources possible in the history. By exact old dyadic odds and density-tail occupancy,
    Bbudget<=sum_H C_H h(F_H)
           <=16 L_o sum_z(f(z)+g(z)) h_z.
This bound applies to each rank on the SAME owner, since the blocker indexing is defined by the original consumed sign, and h is the common true micro deletion tariff for both ranks. For any actual pair with atom-power marginal envelopes on the R58 selectable diagonal, R136 supplies sum(f+g)h <=2(s+2xi/a_min)+n^(-1+o(1))=O(s). Old t price errors and arbitrary atom age are not swapped away.

Thus joint two-rank retention with (137.4) and (137.5) is at least
    1 -96 L_o sum(f+g)h/delta
      -12s log L/delta -2gamma-zeta.                     (137.6)
If L_o is polynomial p0 and the owner parameters are selected so that s L_o/delta ->0, s log L/delta ->0, with delta,gamma,zeta->0, this is 1-o(1). Since p0 is chosen before s, L can be any prescribed fixed polynomial p0 (or much larger on the exp(o(delta/s)) scale). This increases conditional source stock occupation by that factor when L rho(B)<=1/2. Conditions (q-1)log L<=1 and microscopic tariff verified separately. No bound log n from above and no implication that every ancient source has a fixed polynomial width.

Comparison with R59 relative hull: its good rank bound is retained, and for each actual layer OLD weighted source occupation is now at least gamma min(L rho(B),1/2), on the actual packet through the original root. This permits relative rank deficit to be small compared to real tagged occupation if
    delta rank_w(B) << gamma min(L rho(B),1/2),
a strictly weaker quantitative obstruction when L grows. Crucially error for target amplification is paid once on the tagged source distribution despite high-information F histories; applying fixed-stock §2 with a separate additive error per coarse history would not prove (137.6).

## 5. Audit and first remaining gap

Rechecked actual price feasibility on bad and good packets, including A negative; checked Gibbs power dual and correct Renyi exponent q=1/(1-s); the new prior nu is only a test vector through Hölder. Real layer-cake support lies inside retained source stock and every sampled packet still through the SAME real root. Conditional mass estimates use original weights, and normalized layer distribution is exact raw m on that actual stock. No hidden product of root and receiver, no separate independent tuple. Finite JS audit: 1000 variable priors, narrow stocks and tilt factors up to exp((1-s)/s), checks on norm bound, 1000 exact layer reconstructions and 1000 small-layer mass bounds (3000 arithmetic cases, zero failures). This is not a Lean proof or an independent worker audit of existence of a hard owner.

**First open implication:** despite occupation amplification, beta_B/rho(B) can still exceed exp(o(1/s)) on very ancient tagged cells, and conditional donor overlap with the actual required receiver bank may be absent. Even when the amplified occupation pays delta beta_B, Hall matches from the rebuilt packet to a local receiver packet can use FOREIGN source vertices. To obtain the exact R62/R78 narrow-role gate, still need physical noncoincident required-sign receiver occupation from the original source bank and full native pair caps, or strict original score improvement. The actual signed hull and packet cap are not the missing native joint law. Narrow-role width OPEN; general EH OPEN.
