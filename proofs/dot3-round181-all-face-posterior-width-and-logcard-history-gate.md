# Round 181 — All-face physical posterior width, and exact logcard transfer of the same-history gate

**PROVEN:** combine NEW Dot1 R85 CP02 exponential posterior receipt with the R177 same-cut cap conversion and extend the receipt to ALL nonempty projections of an arbitrary already legal fixed-role record. A top-(h-1) divisor keeps mass to the h-th power, not h+1, and yields true old-price caps with one inverse-price factor omitted on every face. Also transfer NEW Dot2 R68 CP05 conditional repair to the actual R64 logcard owner: its conditioned information bill is exactly reduced to epsilon times the role information plus measured nonuniformity/cardinal corrections when reference=prior. Narrow-role width OPEN: neither the low-posterior-debt nor the positive conditional-score margin is forced for arbitrary fixed H and the full owner.

New sync: Dot1 f4f4af7e78ca357017a25b8532ee638078848c26 (R85 CP01–04), Dot2 cf70cd49188ed069906d175f181ad2970a452981 (R68 CP01–05), Dot3 29451936e294cc92e514bb574fedac674b7d1fdb (R180), Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59 unchanged. Read actual Dot1 CP02 and Dot2 CP05, CP01, CP04, relevant transfers. Dot1 CP01–02 explicitly transfers R176–179 to R35 with the true variable radius, not an uncorrected power comparison; Dot2 CP02–04 use exact R35 score, not our R64. CP01 mixed-root invoice concerns a genuine smaller F and its quotient, but doesn't supply the prescribed bank return; CP03/04 cyclic and CP03/04 Dot1 strict-overlap not pursued here. No new agents, Codex or Lean.

## 1. Exponential posterior receipt on the exact already legal history

Let h>=2 fixed, actual disjoint role banks B_i and their actual probabilities pi_i on positive supports. Let Q be ONE already supplied genuine probability on full legal physical records z=(z_1,...,z_h), with these exact unaries. All tested graph signs, distinctness and any other finite eligibility requirements are satisfied on every record used. We do not infer existence of Q from proper projections.

For each i choose ANY one original unit-feasible old price w_i=u or v on that role. Take its actual local Nash weighted packet law from R173: d_i(z)=a_i(z)/pi_i(z), t_i(z)=w_i(z)/d_i(z), with true unit t-saturated packets J_i, expected t-incidence pi_i, and E_pi_i d_i<=1. Draw packets conditional on their physical pivots using the R174.1 exact disintegration for that sign. Given the actual record Q, draw these channels independently conditional on the record. Write P for the resulting joint packet-output law and R for the independent packet law with the same individual packet marginals. Under R (independent pivots), actual conditional pivot probabilities are T_i(z)=t_i(z)1_{z in J_i}. Under P, Q_J is the true legal posterior on the packet family, with unaries q_{i|J}. Define
    D_out=D(P||R),
    K=sum_i E_P D(q_{i|J}||T_i),
    B=D_out+K.
All these quantities use the actual supplied record, no independent conditional law claimed for Q_J. Their exact relation to the original correlation is
    B = D(Q||prod_i pi_i) - E_P D(Q_J||prod_i q_{i|J}).
This follows by the relative entropy chain rule because the conditional channels given the original record are unchanged between the actual and auxiliary product experiments.

For each independently realized packet family J (under R), let f(J) be the actual hypergraph packing optimum on LEGAL FULL tuples with vertices in their respective packets, capacities t_i(z_i) at each role label. Its value lies in [0,1]. Let b=E_R f. The stronger receipt inequality discovered in Dot1 R85 CP02 §3 generalizes with exactly these hypotheses:
    b >= exp[-B-(h+1)/e].                         (181.1)
Proof (checked, reproduced for the precise arbitrary legal-tuple interface). On actual (J,z) of P Q_J assign the weight
    v(J,z)=min(1,R(J)/P(J)) prod_min(J,z),
    prod_min(J,z)=min_i min(1,T_i(z_i)/q_{i|J}(z_i)).
Terms outside actual positive support are immaterial. For any J with P(J)>0, the weighted conditional legal tuple flow q_J(z)prod_min(J,z) has unaries <=T_i, because the divisor bound holds for every i. Multiplying by min(1,P(J)/R(J)) shows that the joint weighted sublaw P(J)q_J(z)v(J,z) divided by R(J) is a feasible genuine packing on that J. Hence b>=E_{P Q_J} v. Now E log_+(P/R)<=D_out+1/e, and similarly E log_+(q_{i|J}/T_i)<=K_i+1/e after averaging; the negative part of the density-log integrand is bounded by 1/e against its normalized reference. Since -log prod_min<=sum_i log_+(q_{i|J}/T_i), log Jensen gives (181.1). This is strictly stronger than requiring a tiny posterior marginal debt relative to the overlap in R177.3: logarithmic debt O(log p) suffices even if overlap trimming by TV alone would give zero. No assumption of small conditional joint correlation of Q_J. QED.

## 2. NEW general all-face conversion with one inverse factor omitted

Theorem 181.1. Under section 1 there is an actual legal sublaw G on the SAME fixed physical roles with, for h>=2,
    |G| >= b [ (h-1)b / ((h-1)b+h) ]^(h-1),        (181.2)
and every nonempty projection J has the cap
    G_J(z_J) <= min_{j in J} [ pi_j(z_j) prod_{i in J minus {j}} pi_i(z_i)/w_i(z_i) ].
                                                        (181.3)
This is not merely star projection width: it holds for arbitrary finite signed record constraints already encoded in the LEGAL full tuples.

Proof. Select an actual maximizing packing for every independently drawn actual packet family, average to get a real sublaw F of total b. Its unaries <=pi_i, and for ANY nonempty face J, the value at fixed actual labels is bounded by min_{i in J}t_i(z_i) times the probability that all of those labels are in their independently selected packets. Therefore
    F_J(z_J) <= min_{i in J} t_i(z_i) prod_{i in J} pi_i(z_i)/t_i(z_i).
This uses independence of AUXILIARY packet families only, not a resampling of legal Q. Put c_i(z_i)=max(1,d_i(z_i)). For a full tuple define D_top(z) as the product of its h-1 largest c_i, equivalently prod c_i / min c_i. Set G(z)=F(z)/D_top(z). For any face J and choice j in J, D_top is at least prod_{i in J minus {j}}c_i(z_i), since these are at most h-1 factors, all >=1. Divide the preceding F_J bound by these fixed factors, use min t_i<=t_j, and note 1/(t_i c_i)=d_i/(w_i c_i)<=1/w_i. This proves (181.3) simultaneously for every face. All true signs are preserved by literal thinning.
For mass, D_top^(1/(h-1)) <= sum_{largest h-1} c_i/(h-1) <= 1+sum_i d_i/(h-1). The actual F unaries imply sum_z F(z) d_i(z_i)<=E_pi_i d_i<=1 for each i. Jensen for log under probability F/b gives
    E_{F/b} log D_top <= (h-1) log(1+h/((h-1)b)).
Another Jensen for exp yields (181.2). No lower bound on d_i or comparable atom ages, and no use of full optimizer of any local normalized t. QED.

Comparison and application. Dot1 CP02 gives a star-specific native face receipt using a divider on specified leaves. The top-(h-1) divider here is independent of the topology and pays the old cap on every face at once. For h=2 its formula is exactly R177 b^2/(b+2); choosing BOTH w_i to be the original consumed conflict price gives (181.3) = old native arc tariff sigma_x tau_y/max(w_x,w_y), plus genuine unaries. Thus a measured entropy condition
    B <= C log(p D)
on original prescribed two-cofiber weak-law unaries of density <=D gives Gamma >= exp[-2(B+3/e)]/3, hence G(C') of R62 uniformly in D after absorbing fixed constants into C'. This would have to hold on the actual trimmed cofibers as well; no automatic bound proved. This is a new logarithmic, rather than tiny marginal-K, sufficient hypothesis for the same R62 all-role grade-free lifting.

For arbitrary h, if the actual unary caps are pi_i(z)<=L m_z^(1-ds) and each chosen old price obeys the actual hard singleton bound w_i(z)>=K0 m_z^s, then (181.3) gives
    G_J(z_J) <= L^|J| K0^(-( |J|-1))
              min_{j in J} [ m_{z_j}^(1-ds)
                             prod_{i in J minus {j}} m_{z_i}^(1-(d+1)s) ].
Thus all nonempty faces have fixed atom-power exponent d+1, and one finest atom per face keeps exponent d. If L<=p^A, K0^-1<=p^C0 and B<=C log p, the mass (181.1)–(181.2) is at least c_h p^(-h C) with explicit c_h=exp[-h(h+1)/e] ((h-1)/(2h-1))^(h-1). Every face coefficient is <=p^(h A+(h-1) C0). Normalization of the resulting mass merely adds h C and a fixed constant to that exponent. This supplies all-order width directly from the actual full law and a measured logarithmic posterior debt, NOT from arbitrary proper projection caps alone. It does not replace the constant-mass-on-every-atom-grade R62 route if B can grow with grades without the density-uniform condition.

## 3. NEW transfer of Dot2 R68 CP05 to the logcard owner

Dot2 R68 CP05 is a different sufficient gate on an already real partial history. Its actual clipping/protected-packet proof was read and checked: the native mincut is paid on the two actual cofibers, one reserve mixture prevents zero rows, and convexity of the fixed-prior old price gain over all real priors accounts for aggregation. It derives its score identity for R35. Here transfer ONLY its price-gain inequality, independently of any R35 hard normalization; use the actual R64 logcard owner in the following identity.

Given a real partial-record probability P, freeze all other tested roles Z. For each realized z the actual two endpoint conditional laws nu_zi (i fair bit 0,1) have disjoint cofibers preserving all old signs (automatic if all other roles fixed). Let g_z be their exact native success flow for one further prescribed bit, G=E g_z. Put bar nu=E_{z,i}nu_zi on its actual support U. The actual flow product P_Z(z) times the real per-z native subflow gives a law of mass G with all old and new verified signs, and faces omitting one endpoint dominated by actual original faces, as proved in CP05. No conclusion that faces containing both endpoints are already paid. (Section 2 is a separate full-record sufficient gate.)

For a real prior nu define the exact old price gain D_price(nu)=sum_w max_{local feasible t}E_nu log(t_w/w), where its actual support is the local graph. This is convex in nu, since every true local price extends by zero off its support (or a vanishing positive original-price mixture), so it is a supremum of linear tests over the same global price polytope. CP05's purely physical clip and cover proof gives
    log2 <= C_price + 1/(e L) -log(1-eps) + L G log(2/eps),
    C_price=E_{z,i} D_price(nu_zi)-D_price(bar nu),      (181.4)
for L>=1,0<eps<1, with no R35-specific radius used. If a positive measured margin kappa=min(1,log2-C_price) exists, its proved choice L=4/(e kappa), eps=kappa/8 gives G>=e kappa^2/[8 log(16/kappa)]. The conditional pair law need not be independent; the auxiliary price packets are independent only in the actual proof.

Now evaluate a permitted R64 fixed-prior locally optimized score V(T,nu,nu) with REFERENCE=that same actual prior on actual T=supp(nu). Use parameter names E0=S-c=epsilon+zeta, f(k)=k^(zeta/E0)/(1+log k)^(chi/E0). Exact identity:
    V(T,nu,nu)=E0 H(nu)+ E_nu log(uv)+D_price(nu)
                    - xi log Y(T,nu) - E0 log f(|T|).
This is a genuine allowed actual local score, not a new hard owner. Let k_zi=|supp(nu_zi)|, k_U=|U|, I=H(bar nu)-E H(nu_zi) (actual role+separator information), Udef(nu)=log|supp(nu)|-H(nu), Llog(k)=1+log k. Then expansion of C_price gives the NEW exact logcard formula
    C_price = E V(T_zi,nu_zi,nu_zi)-V(U,bar nu,bar nu)
           + epsilon I
           + zeta [E Udef(nu_zi)-Udef(bar nu)]
           + chi [log Llog(k_U)-E log Llog(k_zi)]
           + xi [E log Y(T_zi,nu_zi)-log Y(U,bar nu)].   (181.5)
Indeed the old log uv cancels by the actual barycenter; entropy contributes E0 I and cardinal term contributes E0[E log f(k_zi)-log f(k_U)]. Write log k=H+Udef, substitute the actual f definition, and E0-zeta=epsilon, obtaining exactly the claimed cancellation. This is a measurable conditional entropy/cardinality rebate; the coefficient on I itself is epsilon, not s or S, and the actual nonuniformity difference and loglog term must be retained. No assumption that the atoms are uniform, and no claimed smallness of these terms in the hard regime.

If bar nu=m and U=V, V(V,m,m)>=eta-xi log L0 where original reference comparison gives m<=L0 lambda_old, L0>=1. Indeed compare the original old prices at prior m and reference m instead of lambda_old: the log-reference difference c D(m||lambda_old)>=0, and the true radius at m is at most L0 times that at lambda_old (use actual radius definition and positive regularizer if present). The old score is eta; fixed-prior price optimization cannot lower it. Every conditional endpoint support is actual proper, so its score <=0. In that case (181.5) gives the measured upper bound
    C_price <= -eta + xi log L0 + epsilon I
                 + zeta[avg Udef-Udef(bar nu)]
                 + chi[log Llog(k_U)-avg log Llog(k_zi)]
                 + xi[avg log Y_child-log Y_root].
No claim that this is universally <log2: ancient conditional scopes may have huge I or nonuniformity. This is a direct exact interface for the R64 owner rather than mixing R35 and LOGCARD hypotheses.

## 4. Audit / exact open implication

Dot1 CP02 exponential posterior weight is valid on OUR full legal record only, without assuming cyclic compatibility. Both messages' original optimizer objectives differ; no uncorrected R35 power test used. The new divisor on h-1 factors is fixed per actual tuple and bounds the divisor products for every face with one chosen omitted role, so marginalizing omitted roles is safe. The R177 fixed-P5 example has constant output overlap but K growing like 2 log k even at fixed ordinary density, and fails full original power; hence existence of low B is not an automatic consequence of old separate stationarity/fixed H. Even proper projections alone do not control B for a GIVEN full legal law: in a complete graph on h disjoint N-label banks, uniform tuples satisfying sum labels=0 mod N have every proper projection product-uniform. For old stable price u=1, local packets are singleton pivots, so D_out=log N,K=0. The sign constraints may all be positive, and an alternative broad full law exists. This is a counterexample to automatically small debt of every supplied properly capped Q, not to an optimal-law theorem or full EH. Full hard comparison is not satisfied in that graph. In (181.5) all supports, references and old prices are actual; the entropy/cardinal cancellation uses R64 only. No new agents, Lean or full-optimizer existence experiment.

First OPEN implication: force B<=C log(pD) on some actual legal weak pair law and every needed trim, or a positive polynomial actual margin in (181.5) across the needed history, or convert the R180 exponential exterior certificate to strict old score payment. The new results provide explicit density-uniform and all-role width gates when that missing hypothesis is proved. Narrow-role width OPEN; general EH OPEN.
