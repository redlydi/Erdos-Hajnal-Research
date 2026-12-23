# Round 116 — A single coupled original-budget law of occupancy transport and near-active physical rows

**PARTIAL / Narrow-role width OPEN.** R114 obtained a shared receiver Hall payment for both old rank types; R115 obtained a diffuse old stationary approximation. The two laws, taken separately, need not share one budget. We now derive a **joint** law from the same exact proper-support comparison, retaining nearly all requested occupancy demands and funding the near-active row centers from a single enlarged, explicitly accounted old tariff. The key is to insert R114's simultaneous actual retained price upgrade into the row-center deletion test of R115 before using Hall and minimax. This is a joint physical budget theorem, not a native product cap on the original required-sign arc.

Synced HEADs, other branches unchanged: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 0a5d970c4cc7964c5c4d6953aa11fa6f508c3344, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R114.1/.2 and R115.1/.2; no additional agents or Lean.

## 1. Original quantities and requested physical demand

Use exactly the original full optimizer m,u,v,p,s,xi, eta>0, xi>0, stationarity R=p theta, pi=mR, E_mR=1, 0<=R<=p. Old chosen sparse radius is y=1/p; row labels (z,j) consist of actual old atom and chosen open rows with centers z and binary incidence ell_{z,j}, E_m ell<=y. Slack a_{z,j}=1-p E_m ell_{z,j}>=0. Both actual old rank types are feasible. Stationarity and full/proper score comparisons are those of R104.

Fix disjoint original X,Y. A source tag (x,e) has x in X and required original adjacency sign e. Receiver z is eligible exactly when z in Y and G(x,z)=e. Let d_{x,e}=m_x log(1/a_{x,e}) be R114's old outside-rank demand, where a_{x,e} is the maximum compatible old packet weight containing x and excluding Y. To control original source atomic bills without a lower bound on old prices, one may use any measured truncated demands
    0<=D_{x,e}<=d_{x,e}.
The natural bounded option is D_{x,e}=m_x(1-a_{x,e})<=m_x. Let D(T) mean sum over a source tag subset T, and D_z=sum_{e}D_{z,e} for z in X and zero elsewhere. R114 implies exact weighted Hall
    D(T)<=b(N(T)),    b_z=s m_z+xi pi_z,
where N(T) is the union of actual eligible receivers in Y. This holds for every tag subset including both signs.

Fix 0<epsilon<=1; lambda=s/xi,
    q=min(1/2,epsilon/(8 lambda)),   t0=xi epsilon q/4
(with q=1/2 when lambda=0). Set
    b^q_z=(1+q)[xi pi_z+(s(1-log(1-q))+xi q)m_z],
    B_z=b^q_z+(1-q)D_z.                                     (116.1)
The second summand is an explicit **source deletion demand** debit, not an unexplained additional budget. It is zero on Y. We always have b^q_z>=b_z+xi q m_z. On the bounded demand option, D_z<=2m_z. On an even more economical truncation D_z<=K_d xi m_z, the coefficient B_z/(xi m_z) is polynomial in p,K_d,lambda for polynomial K_d. No such economic truncation is asserted to preserve all old occupancy in the general hard regime.

## 2. Simultaneous high-row Hall inequality (the key comparison)

For actual mean-zero h with |h|<=1, rho=m(1+qh), let
    T_{z,j}(h)=p E_m[(ell_{z,j}-theta)h]-a_{z,j}/q .
As in R115, let L_h consist of physical centers z with at least one true row T>=-epsilon. R115.1 shows L_h is nonempty.

**Lemma 116.1.** For every source tag subset T, writing F=N(T) union L_h (true union, not one charge per tag),
    B(F) >= (1-q)D(T)+t0.                                  (116.2)

Proof. Let r=rho(V minus F). If r<1/2 (including F all V), then m(F)>1/[2(1+q)]>=1/3. By R114 and N(T) subset F,
    b(F)>=D(T).
Since b^q(F)>=b(F)+xi q m(F), the excess >=xi q/3>=t0. This case needs no comparison on an empty support.

Otherwise A=V minus F is nonempty, and F nonempty by R115.1. Use both actual retained trial prices from R114.1:
    w'_x=w_x/R^w_A(x),
where R^w_A(x) is the maximum true old homogeneous packet weight in A containing x. Each price type separately feasible on literal A by R114. If a requested source x survives in A and its tag belongs to T, every eligible receiver from Y for that tag was removed in F, and possibly some additional compatible labels were removed. Consequently R^w_A(x)<=a_{x,e}. This direction does not require the deleted stock to be contained in Y; it is an inequality rather than equality when other labels were removed. The actual gain at trial masses is
    G_rho(F)=sum_{x in A}rho_x[-log R^u_A(x)-log R^v_A(x)]
        >= (1-q)[D(T)-sum_{(x,e) in T,x in F}D_{x,e}].      (116.3)
If both signs are requested at one surviving source, both rank terms are paid simultaneously.

Let U be the maximum E_rho ell over centers outside F. It upper bounds the true unnormalized retained radius and is positive by atom rows. Put KL=D(rho||m)<=q^2. Exact original score comparison at rho|A/r and the two upgraded prices gives
    xi r log(p U) >= xi q E_m R h -s KL
        -xi sum_F rho(R-1)+s sum_F rho log(1+qh)
        +(s+xi)r log r+G_rho(F).
We dropped the positive r eta proper rebate, not a new loss. Use -r log r<=rho(F), log(1+qh)>=log(1-q), log(pU)<=pU-1, subtract xi r q E_mRh, and bound |E_mRh|<=1. Exactly as in R115, but retaining the sharper coefficients, this yields
    xi r q max_{center outside F,j} T_{z,j}(h)
        >= G_rho(F)-s KL-b^q(F).                           (116.4)
Indeed the deletion term is bounded by (1+q)[xi pi(F)+(s(1-log(1-q))+xi q)m(F)], which is b^q(F). Every center outside F has all row tests <-epsilon because F includes all of L_h. Since r>=1/2,
    b^q(F) >= G_rho(F)+xi r q epsilon-s KL
             >= G_rho(F)+3xi q epsilon/8
             >= G_rho(F)+t0.
Here s q^2<=xi epsilon q/8 by choice of q. Apply (116.3); the missing source demands are at most sum_{z in F}D_z, already paid by the second term of B(F) in (116.1). This proves (116.2) with the actual same physical union F. QED.

The deletion invoice is shared across every requested sign and every real high-row center. It is not the sum of separate local optimum comparisons.

## 3. Joint law by Hall and minimax

**Theorem 116.2 (coupled occupancy and active row payment).** There exist simultaneously:

* one true required-sign transport f_{x,e,z} with source-tag demand exactly (1-q)D_{x,e};
* one genuine row probability nu over actual labeled rows;

such that for every original label z,
    sum_{x,e} f_{x,e,z} + t0 sum_j nu_{z,j} <= B_z,          (116.5)
where the first sum is zero outside Y. Moreover A(x)=E_nu ell(x) satisfies
    E_nu a<=q epsilon,
    sum_x |p m_x A(x)-pi_x|<=2epsilon.                       (116.6)

Proof. For fixed h, augment the actual bipartite flow network by ONE extra source commodity of demand t0, whose allowed receiver labels are L_h. All original tag arcs remain actual sign edges into Y; all sink capacities are the original B_z. For any source subset without the additional commodity, Hall holds by R114 since B>=b. For a source subset including the extra commodity, its true receiver union is exactly F of Lemma116.1, so (116.2) is Hall for the augmented demands. Finite maxflow/mincut yields one joint flow saturating all demands. Normalize the extra commodity by t0 and choose at each of its actual receiver/center labels a corresponding real high row to obtain a genuine row probability nu_h. Its expected T(h)>=-epsilon, and the same f_h shares capacity with it as in (116.5).

Now remove the high-row restriction but keep the fixed joint feasible polytope of (f,nu) satisfying all demands, real supports and (116.5). It is compact, convex, and nonempty. For every h the preceding construction gives a pair in this SAME polytope with E_nu T(h)>=-epsilon. Bilinear minimax against centered |h|<=1 therefore produces a single pair (f,nu) satisfying this inequality for all h. The centered weighted L1 duality of R115.2 yields E_nu a/q+p inf_k E_m|A-theta-k|<=epsilon. Since E_m(A-theta)=-E_nu a/p, the same mean correction gives (116.6). No independent selection of f after fixing the row law. QED.

Thus on the prescribed receiver bank Y,
    incoming actual occupancy flow + t0 center mass
        <= (1+q)[xi pi_z+(s(1-log(1-q))+xi q)m_z].
There is **no** lost-demand debit on Y, and for q tending to zero the active tariff inflation tends to one. The additive xi q ordinary-mass cost is explicit. On source centers X the second summand in (116.1) is necessary for this argument because a deleted center might remove a source demand; it has been paid once, not silently inherited. In particular we may use the economically bounded demand choice above to obtain a diffuse joint center cap with no inverse-xi loss. On all centers outside X, regardless of demand choice,
    nu_z <= (4/(epsilon q)) (1+q)[pi_z+(lambda(1-log(1-q))+q)m_z].
This is polynomial relative to m when epsilon^{-1},lambda,p are polynomial (q as defined). On X the extra term D_z/t0 must be retained.

## 4. What this yields for original active-arm receipts

R115.3's exact physical disintegration now applies to the **same joint** pair (f,nu), rather than separately chosen components. Define open-row L(a,z)=p nu_{a,open} m_z 1_{G_sparse(a,z)=1}, atom part as before. Combined receiver marginal is tilde pi close to original pi by (116.6). Write
    ordinary coefficient A_q=(1+q)[s(1-log(1-q))+xi q],
    active coefficient B_q=(1+q)xi .
The incoming f on Y lies under A_q m_z+B_q pi_z (indeed has the extra center charge paid). Clip only its active remainder to B_q tilde pi; total approximation loss <=2B_q epsilon. Disintegrate over the true common receiver z and row centers. Discard atom rows at cost <=B_q p max m. The resulting tagged genuine law has mass at least
    [(1-q)D(all tags)-A_q m(Y)-2B_q epsilon
                        -B_q p max m]_+.                    (116.7)
Its required original x,z sign is untouched and sparse active arm a,z is literal. On that arm its pair and unary caps are
    sum_{x,e} T(x,e,z,a)<=B_q p m_z B_a/t0,
    sum_{x,e,z} T(x,e,z,a)<=B_q B_a/t0.
These follow directly from the shared-center cap, not multiplication of independent transport marginals. Both components can reuse a given physical label only according to (116.5) on the original tariff. New arm endpoints may be outside the prescribed source or opposite sign; no arbitrary H composition follows.

When the true center a is on the SAME required-source bank and sign is the chosen sparse orientation, the direct native cap of R115.7 can be applied using B_a/t0 in place of its original center bound. The extra source-demand debit cannot be dropped. Under D_z<=K_d xi m_z with polynomial K_d this cap is polynomial whenever the earlier q and epsilon scales are polynomial. No assertion that this truncation retains a sufficient mass of demands for every hard cofiber.

## 5. Audit and exact remaining gap

Finite deterministic JS checks on actual seven-label graphs: 240 graphs; 73,263 true homogeneous-set scaling checks on retained graphs, 6,211 deleted-source demand comparisons, 3,683 large-deletion threshold checks, 6,211 quantitative perturbation budget checks. These are finite checks of algebra and physical scaling, not existence of a hard optimizer. Hall and minimax steps proved above, no Lean or agent certificate.

The new theorem jointly pays rank occupancy transport and diffuse physical active centers with explicit nearly full requested mass and shared original receiver tariff. It corrects the potential double use of receiver budget if two separately optimized laws were treated as one fee. It is not a solution of arbitrary narrow-role width: the original f_{x,e,z} still has only old unary/receiver caps, and the native product cap is on the active arm, which may be foreign or have the wrong sign. First missing implication: use fixed H and the joint paid physical law (or absence of any substantial occupancy demand) to force polynomial mass of required-sign paid arcs on the *specified* original cofibers, or a strict original optimizer violation. Do not equate (116.2)/(116.5) to R62's native gate G(C). Narrow-role width OPEN; general EH OPEN.
