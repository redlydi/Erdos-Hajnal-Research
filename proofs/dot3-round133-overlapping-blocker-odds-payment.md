# Round 133 — Overlapping physical blocker invoices and an improved same-record odds veto

**PARTIAL / Narrow-role width OPEN.** Dot2 R54 has just supplied true rooted near-unit tiles, a rooted deletion-resilience minimax, and a same-record hereditary odds veto. Its remaining audit explicitly notes that label-dependent blockers cannot be invoiced as disjoint without proof. R131 previously only paid disjoint small deletion cells with actual padding. We now remove BOTH disjointness and padding, using fractional occupancy of arbitrary overlapping microscopic deletion stocks. This gives a common tiny dual blocker tariff and, using Dot2's literal odds-shadow decomposition, improves its probability bound from O(D L(s+xi)/tau) to O(D L s/tau) plus an explicit negligible hard-scale error. This uses the same original full optimizer, not new local weights. It still does not force both near-unit packets to the prescribed banks.

Synced HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 f300236c660c0f2c929614157739a52f661ff7c8 (NEW, [R54 rooted resilience and exchange tiles](https://github.com/redlydi/Erdos-Hajnal-Research/blob/f300236c660c0f2c929614157739a52f661ff7c8/proofs/dot2-round54-rooted-resilience-and-exchange-tiles.md)), Dot3 558ac53d08133f2682dc7b6d63c9439518dd302e, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read full new Dot2 proof. Its rooted convex separation correctly yields actual conditional weighted incidences; its tile trimming uses independent whole records and old hard singleton; its odds-shadow sum uses actual same-record conditional packet law and geometric bands. No invented resilience inside banks. Inputs R118 actual Bernoulli group influence, R131 foreign deletion demand and count. No new agents or Lean.

## 1. Arbitrary overlapping physical deletion blockers

Use exactly one full original optimizer, original m>0, feasible original homogeneous prices u,v, eta>0, s,xi>0, t=s+xi<=1, y=1/p in the chosen sparse orientation, original active field R=pi/m, E_mR=1. The original atom/open rows have old mass <=y, and
    eta=s H(m)+E_m log(uv)+xi log p,
    log(uv)=s log m+eta-xi(log p+1)+xi R.
Every actual induced support at any normalized prior and feasible price has score <=eta (proper supports even <=0; we use only the former). Both price optimizations at m are separately exact and yield original saturated-packet laws w_z Pr(z in J)=m_z for w=u,v. In particular every actual label belongs to a true saturated packet of each type.

Let F_i be ANY finite list of nonempty actual deletion stocks, maybe overlapping, repeated or inside different banks, with m(F_i)<=b. Assign nonnegative fractional usage lambda_i with the physical occupancy constraint
    sum_{i:z in F_i} lambda_i<=1               for every original z.  (133.1)
Each lambda_i<=1 because F_i is nonempty. We impose NO disjointization. Define D_F=sum_i lambda_i m(F_i)<=1. For x outside F_i, w=u,v, let the original score response
    g_i^w(x)=-log max{w(J): x in J subset V minus F_i,
                                  J true w-homogeneous}.
For 0<theta<=L_g define
    G_i=sum_{x outside F_i} m_x sum_{w=u,v}
                              [min(L_g,g_i^w(x))-theta]_+,
    T=sum_i lambda_i G_i.
All quantities are on the literal old owner.

Choose 0<epsilon<=min(1/4,1-exp(-theta)). Activate F_i independently with probability P_i=epsilon lambda_i. An actual vertex survives iff NO activated F_i contains it. Its actual marginal retention is
    h_z=prod_{i:z in F_i}(1-P_i)>=exp(-epsilon/(1-epsilon)).
Set the raw physical prior rho_z=m_z/h_z when retained and zero otherwise. This raw prior is exactly unbiased. Its total may differ from one (we account for that below). All positive multipliers>=1 and <=exp(epsilon/(1-epsilon)). The exact expected entropy ledger is
    E sum_z rho_z log(rho_z/m_z)
      =sum_i [-log(1-P_i)] m(F_i)
      <=epsilon D_F/(1-epsilon).                     (133.2)
Every selected blocker vanishes from the actual support, even if selected and unselected blockers intersect. There is only one raw mass for each original label, no separate priors or duplicate vertices. This is the key difference from independently masking overlapping cells as if their labels were distinct.

## 2. Simultaneous foreign demand is a valid expectation of a maximum

For each x,w choose ONE true original saturated packet J through x. For i with x outside F_i, J minus F_i is a true packet through x and yields
    w(J intersect F_i)>=1-exp(-g_i^w(x)).
Fractional occupancy (133.1), not disjointness, gives
    sum_{i:x outside F_i} lambda_i(1-exp(-g_i^w(x)))<=1.
Thus for all h>0,
    N_x^w(h):=sum_{i:x outside F_i, g_i^w(x)>h} lambda_i
                 <=1/(1-exp(-h)).                    (133.3)
This is one packet-incidence bound; it does not add actual maximum-rank gains.

For x surviving the raw mask, condition on every blocker containing x having been inactive. All other blocker choices remain independent with their original probabilities. Let Y_x^w be the maximum of min(L_g,g_i^w(x)) over active blockers not containing x, empty maximum zero. The actual surviving maximum packet weight through x is at most exp(-Y_x^w): actual retained support avoids each selected deletion. For h in [theta,L_g], conditioned on retention,
    Pr(Y_x^w>h | x retained)
       =1-prod_{i:x outside F_i, g_i^w(x)>h}(1-epsilon lambda_i)
       >=epsilon N_x^w(h)-epsilon² N_x^w(h)²/2
       >=epsilon c_theta N_x^w(h),
    c_theta=1-epsilon/[2(1-exp(-theta))]>=1/2.
The first lower bound is the first two Bonferroni terms for independent actual blocker choices, and the second uses (133.3). Integrate h from theta to L_g and multiply by the raw mass on a retained x, whose expected value is m_x. We obtain
    E sum_x rho_x sum_{w=u,v} Y_x^w >= epsilon c_theta T. (133.4)
Even overlapping blockers have been paid using ONE actual price gain per label per rank, not a sum of separately realized gains. The sum arises only in the lower bound on the EXPECTED maximum.

## 3. Uniform original radius and exact score comparison

Put W0=exp(epsilon/(1-epsilon)), J0=W0 b. For an original binary atom/open row ell with old mean <=y, changing one blocker activation changes its raw mass by at most
    J_i(ell)=sum_{z in F_i} m_z ell(z)/h_z <=J0.
The Doob martingale revealing the independent blocker variables has increments bounded by J0 and conditional variance sum at most
    sum_i P_i J_i(ell)²
       <= J0 sum_z (m_z ell(z)/h_z) sum_{i:z in F_i} P_i
       <= J0 W0 epsilon y <=J0 y,
since epsilon<=1/4. Conditioning on an actual label x surviving fixes only the blocker choices containing x to inactive. The other choices remain independent. Comparing their means by a coupling that sets these choices to zero raises the row mean by at most
    sum_{i:x in F_i} P_i J_i(ell) <=epsilon J0.
The same variance bound applies after this conditioning. Thus whenever 0<delta<=1 and J0<=delta y/2, Bernstein at deviation delta y/2 yields
    Pr(raw row>(1+delta)y | x survives)
       <= beta:=exp[-delta² y/(16J0)].                  (133.5)
This pays the real shared label dependence through a weighted influence sum; it is not an independence assertion on vertex survival.

Delete every actually retained center whose old atom/open row fails the cap. Write A for retained actual support, r=rho(A), d=E sum_{z outside A}rho_z and d_R=E sum_{z outside A}rho_z R_z. The two row failures per label and unbiasedness give d,d_R<=2beta. Actual normalized radius on nonempty A <=(1+delta)y/r. Note that E r=1-d, even though rho was not normalized in each outcome, and -r log r<=1-r is valid for ALL r>=0.

For retained z use the TRUE original upgraded price w'_z=w_z/R_A^w(z), where R_A^w(z) is its actual maximum old packet weight on A through z. This is feasible for every actual retained homogeneous packet J because R_A^w(z)>=w(J) for all z in J, in each rank. Its raw log gain G_rho obeys
    E G_rho>=epsilon c_theta T-4 beta L_g,
by (133.4) and at most 2L_g lost gain per unit of deleted raw mass. The retained original-score comparison against eta gives
    G_rho <= s sum_A rho log(rho/m)
              -xi sum_A rho(R-1)-t r log r
              +xi r log(1+delta).
For r=0 all terms are zero. Nonzero rho_z>=m_z hence the retained entropy sum is at most the full raw entropy. Unbiasedness gives the exact expected active cancellation d_R-d, and E r<=1. Therefore
    E G_rho <= s E sum_z rho log(rho/m)
                        +s d+xi d_R+xi log(1+delta).
With (133.2) this proves the required theorem.

**Theorem 133.1 (overlapping blocker invoice).**
For ANY real F_i with actual mass <=b, ANY real fractional occupancy (133.1), and the parameters above,
    c_theta T <= s D_F/(1-epsilon)
             +[2beta(s+xi+2L_g)+xi log(1+delta)]/epsilon. (133.6)
All original active charges are paid once via the actual unbiased mask and the real radius tail. No disjoint padding, bounded overlap cardinality, grade comparability or per-blocker active bill is assumed. The only overlap control is actual fractional occupancy.

At hard scale s,xi->0, p>=2, max atom a<=p^{-(1-o(1))/s}, b<=a^gamma with fixed gamma>0, theta<=1 and theta>=p^-A a^(Bs) for fixed A,B, theta<=L_g<=a^{-o(1)}, choose epsilon=s(1-exp(-theta))/4, delta=sqrt(32 J0 p log(1/J0)), beta=J0². The radius conditions hold eventually and c_theta=1-s/8. All errors divided by epsilon, as above, are <=a^{gamma/2-o(1)} since J0<=2b, p and 1/(s theta) are subpower in 1/a. Thus
    T <= (1+o(1))s D_F + a^{gamma/2-o(1)}.             (133.7)
This improves R131's 2 log 2 coefficient without requiring actual ballast. Its proof covers weighted overlap. This is an original comparison, not a statement that all measured log-gaps themselves add deterministically after deleting all F_i.

## 4. One physical dual tariff for ALL overlapping possible blockers

Fix b,theta,L_g,epsilon and a common J0=W0 b, delta,beta as above. Write
    C0=s/[c_theta(1-epsilon)],
    E0=[2beta(s+xi+2L_g)+xi log(1+delta)]/(epsilon c_theta).
Consider the finite list of ALL nonempty actual F with m(F)<=b, and true excess d(F)=[G_F-C0 m(F)]_+. Theorem133.1 implies
    sum_F lambda_F d(F)<=E0
for every nonnegative occupancy-feasible lambda: set to zero coefficients on negative excess before applying the theorem. Finite packing-cover LP duality now yields ONE nonnegative physical tariff z_v with
    sum_v z_v<=E0,     sum_{v in F} z_v>=d(F) for EVERY such F. (133.8)
This is an exact simultaneous dual on a given actual owner, not one optimized choice of blocker for each source and not an unsupported disjoint selection. The price z_v is a derived covering tariff, not an old homogeneous price or new prior. If b<=a^gamma and the hard-scale gates above hold, E0 is superpolynomially small at p and a^s grades. Broad blocker families whose demands beat the old entropy tariff must therefore meet a COMMON tiny-total price certificate. This does not imply the support of z_v has small ordinary original mass without additional pointwise restrictions.

## 5. Direct integration with NEW Dot2 R54: same-record odds shadow, improved by s/(s+xi)

Use the actual same-record setup of Dot2 R54.O. Let Q be a true required conflict pair law (x,y) with source marginal sigma<=D m. Let w be the consumed original rank, e.g. u if the required sign is positive, so any true w-homogeneous packet containing y cannot contain x. Choose J via genuine conditional original saturated w-law through this actual y, not a separately resampled y. Put q_z=m_z/w_z (actual inclusion probability). For any L_o>0 let
    F_y(J)=J intersect {z:q_z<=L_o q_y}.
Each actual F_y avoids x. We bound Pr_Q,J[g^u_Fy(x)+g^v_Fy(x)>tau], for 0<tau<=1.

Use dyadic bands h_j/2<q_y<=h_j, h_j=2^-j, j>=0, and larger actual F_j(J)=J intersect {z:q_z<=L_o h_j}. Actual log gaps are monotone in real deletions. The old conditional law through y is Pi_w(J)1{y in J}/q_y<=2Pi_w(J)/h_j on its band. Drop the y-in-J restriction only AFTER this density bound and keep the original x outside F_j. Sum Q on y in each band using source marginal <=D m. As in Dot2,
    Pr(event) <= 2D sum_{j,J} Pi_w(J)/h_j
             * sum_{x outside F_j}m_x 1{g^u_Fj(x)+g^v_Fj(x)>tau}.
Use theta=tau/4, L_g=tau: for any nonnegative g1,g2 with g1+g2>tau, the sum of [min(tau,g_i)-tau/4]_+ is >=tau/2. Hence
    Pr(event) <= (4D/tau) sum_{j,J} Pi_w(J)/h_j G_{F_j}.
The required overlapping family is now the TRUE actual F_j(J) for every nonempty one, with fractional weights
    lambda_{j,J}=Pi_w(J)/(2L_o h_j).
For a physical label z, their total occupancy equals
    sum_{j,J:z in F_j(J)} lambda_{j,J}
       = (q_z/(2L_o)) sum_{j:h_j>=q_z/L_o} 1/h_j <=1,
by original inclusion Pr(z in J)=q_z and a finite geometric sum. Since original graph is finite and q_z>0, all relevant nonempty bands and packets form a finite family. Empty F_j contribute zero and need not be included. Thus Theorem133.1 applies with NO assumption that these packet-indexed blockers are disjoint.

The original hard singleton uv>=K m^s, K=e^(-xi)p^-xi, gives w_z>=K m_z^s. With maximal old atom a, every old saturated packet has actual mass <=K^-1 a^(1-s), since m_z<=K^-1 a^(1-s) w_z and w(J)=1. Hence all the F_j are genuinely microscopic: choose b=K^-1 a^(1-s). If this bound permits the radius gates of section 3, we have the exact new estimate
    Pr_Q,J[g^u_Fy(x)+g^v_Fy(x)>tau]
         <= (8 D L_o/tau) [C0+E0].                    (133.9)
Here C0,E0 are the explicit old-score constants above at theta=tau/4,L_g=tau,b as stated, and D_F<=1 by fractional occupancy. This is a true same-record statement, not an independent sender resampled after a blocker is chosen.

At hard scale with tau at least p^-A a^(Bs), s,xi->0, max atom a<=p^{-(1-o(1))/s}, take the parameters for (133.7). Since K^-1=a^-o(1), b=a^(1-o(1)) and E0=a^(1/2-o(1)). Therefore
    Pr(event) <= (8 D L_o/tau)
                    [(1+o(1))s + a^(1/2-o(1))].       (133.10)
This improves Dot2 R54.O's 4 D L_o(s+xi)/tau up to an absolute factor, and becomes genuinely stronger in the hard regime s/xi->0. For example D L_o s << tau << D L_o xi (with tau<=1 and measured scales) yields vanishing failure under the new bound while the old bound may be vacuous. All factors D,L_o,tau remain explicit. Grade ratios never enter the proof. If D grows too rapidly or tau below the paid scale, the bound may still be vacuous; do not silently claim uniform good histories.

R54.O's conclusion now pays the odds-shadow deletion relative to s, not the larger original active tariff. It still permits higher-inclusion-odds exits and near-unit packets outside the fixed banks. In the exact narrow-role gate G(C), we require actual native return on the specified physical cut; foreign packets or independently feasible old transport laws are not substitutions for that return.

## 6. Audit and first remaining implication

Independent internal proof audit: every shared original label is removed if any real activated blocker contains it; its unique raw mass is its actual conditional retention correction. Fractional occupancy gives both the true simultaneous saturated-packet count and row influence variance, with conditioning on one label fixing exactly its own incident activation choices. Expected-max lower bound, not an additive gain assumption, pays overlapping original log demands. Raw priors may have total >1, but retained mass and full exact score algebra account for this through -r log r<=1-r and E r<=1. R54's odds expansion uses true conditional law Pi/q and band density before dropping y-in-J; the weighted occupancy of all resulting physical F_j equals the stated geometric sum. No metric, rank, active field or physical carrier transferred to another optimizer.

Deterministic JS audit on 200 actual six-vertex complete multipartite fixtures with five overlapping label stocks and variable fractional usage: 1,200 exact unbiased mass checks, 200 simultaneous entropy invoices, 2,400 weighted saturated-packet incidence counts, 2,400 expected-maximum inequalities, 12,000 truly conditioned binary row mean inequalities, 2,000 martingale variance bounds, and 5,000 geometric odds occupancy tests. These check finite algebra, not existence of a hypothetical hard owner. No new Lean or independent worker.

**First remaining implication:** use the improved same-record resilience and single overlapping-blocker tariff to force enough true near-unit packet/transport mass INSIDE the prescribed original banks, or a strict original score violation, for arbitrary fixed H. R54's external tiles and this improved hereditary odds veto still do not supply that locality or rule out every noncoarse exit. The literal required-sign native gate (R62 G(C)/R78 P_b(C)) remains OPEN. Narrow-role width OPEN; general EH OPEN.
