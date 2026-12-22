# Round 46 — Price-scale Poisson return with source-faithful retagging and a common physical packet pool

**PROVEN quantitative alternatives. PARTIAL for arbitrary fixed H and prescribed two banks.** This is a joint synthesis of the independent native, overlap, price and audit attacks with 46.U/S. It eliminates a separate high-congestion explanation for a paid pooled return, even if individual target priors have unbounded likelihoods and there are arbitrarily many histories. It also removes the old exterior-income threshold for diffuse target mixtures when a genuine common packet pool is affordable. It does NOT prove that off-bank exits cannot occur.

## 1. Inputs and exact marked ticket

All data on ONE original R35 owner. Fix one consumed price w (u or v), required literal conflict sign e for distinct vertices; ~ is distinct compatible pair. Histories i with lambda_i>0 summing to one, actual allowed endpoint priors sigma_i,tau_i (disjoint on each i). Let nu_i be the true unit-native maxflow for e, both original unaries and entry sigma_i(a)tau_i(z)/max(w_a,w_z). Let bar_nu=Σlambda_i nu_i. Actual old homogeneous source packets A_i have weighted incidences r_i(a)=w_a P(a in packet_i)≤R sigma_i(a), income gamma_i=Σ r_i≤1, R≥2. Write bar_gamma=Σlambda_i gamma_i. These may be the R45/R67 clipped true packet laws. Put T(z)=Σlambda_i tau_i(z), choose beta>0 with beta T(z)≤m_z, and rho_i(z)=tau_i(z)/m_z. Source and target supports include frozen physical bits. Pooling loses none of those bits on the original source record.

Let k≥1 be an integer. In each finite actual ticket independently sample level-slots (i,t) with intensity k beta lambda_i dt on 0<t≤max_z rho_i(z). A slot includes z in its target bank precisely for t≤rho_i(z). This is an ordinary finite Poisson construction: finitely many distinct level intervals per owner, independent Poisson multiplicities, each copy has independent uniform level on its interval. The number of slots can be huge but is finite almost surely; this is a mathematical proof, not an algorithm bound or an externally executed loop.

For each physical z independently, conditional on slots, n_z=#slots including z, assign at most ONE tentative tag, with probability per eligible slot theta_z/max(k,n_z). Here a_z=beta T(z)/m_z≤1, n_z~Poisson(k a_z), f_k(a)=E_{N~Poisson(ka)} min(1,k/(1+N)), g_k=f_k(1)=1-P(Poisson(k)=k), theta_z=g_k/f_k(a_z)≤1. At a_z=0 there is no eligible slot. The equality for g_k follows by shifting the Poisson tail k P(N=n)/(n+1)=P(N=n+1). In particular g_k=1-O(k^-1/2). Each actual tag still has its original source history i. Independently color every real physical label red/blue fairly; sources red, designated targets blue tagged U. For each slot draw its old packet law; all such draws can be correlated with each other but are independent of target-slot data and tentative assignments. Each true source packet restricted to red is homogeneous and disjoint from ALL targets. Thus the original R45.P1 feasibility and nested network work unchanged in every realization (no independent graph vertex invented).

Palm identity used below: in expected sums indexed by one actual slot, integrate k beta lambda_i dt and independent remaining process. For distinct ordered slots integrate the product of their intensities, even when i is the same. In the finite interval description this follows from n P(N=n)=mean P(N=n-1) and n(n-1) P(N=n)=mean² P(N=n-2) for independent Poisson counts. No endpoint independence is inferred from this identity.

For a real source compatible pair (a,b), the slot contains b when t≤rho_i(b). Other slots including b have distribution Poisson(k a_b); conditional assignment probability to this slot averages theta_b f_k(a_b)/k=g_k/k. Distinct a,b red/blue probability 1/4. Hence exact expected gross with the true metadata (i,a,b) equals
    G(i,a,b)=ell beta g_k/4 * lambda_i r_i(a) tau_i(b) 1_{a~b},     (46.PG)
where ell=log(1+epsilon), c=-log(1-epsilon), 0<epsilon<1. The source level conditional on gross i,a,b is uniform on [0,rho_i(b)]. Gross total ≥ell beta g_k(bar_gamma-R bar_nu)/4, since raw forbidden product mass on each disjoint pair of banks ≤nu_i (w≤1). Every received non-exterior record retains literal a~b, z~b, az=e and distinct a,b,z, as in R45 (the latter two compatible bits refer to consumed w, no extra chords claimed).

## 2. Source-faithful level retagging; no high-congestion alternative

Let F be the real received law into designated targets, retaining source slot, original actual b, receiving slot. Sum over tickets and normalize by 4/(c R beta), call P. Its (i,a) projection ≤lambda_i sigma_i(a) by original expected gross. For receipts back to the **same slot**, elementary one-slot Palm and the R45 group cap give:
    (P_self)_{i,a}≤lambda_i sigma_i(a),
    (P_self)_{i,z}≤(2/R)lambda_i tau_i(z),
    (P_self)_{i,a,z}≤lambda_i sigma_i(a)tau_i(z)/max(w_a,w_z).
Indeed for a slot at level t its per-label target lottery probability is at most 1/k and only for z in the true level-set bank. Conditional on the slots, the R45 arc bound dropping the actual turn factor is cR sigma_i(a)m_z 1_{t≤rho_i(z)}/(4k max w); column is c m_z 1_{t≤rho_i(z)}/(2k). Integrate source intensity and use ∫1_{t≤rho_i(z)}dt=rho_i(z). Thus |P_self|≤bar_nu.

For distinct ordered source/target slots use two-slot Palm. After summing the target level slots, its membership intensity at z is k beta T(z)/m_z. For a fixed source i at level t, the normalized arc bound per dt becomes
    k beta lambda_i sigma_i(a)T(z)dt/max(w_a,w_z),
column bound (2/R) k beta lambda_i T(z)dt.
The row bound over ALL receivers and levels remains lambda_i sigma_i. On ANY actual event t≤D rho_i(z), D≥1, integrate the source levels. beta T≤mu gives the same row, target and native arc bound times kD (column factor 2/R≤1). Hence scaling this retained **source-faithful** law by 1/(kD) gives real same-history native law F_i with all requested original bank bits and the original actual b unchanged. At t≤rho_i(b) from source membership, a receipt not in this good event satisfies the real likelihood **downshift**
    rho_i(b)>D rho_i(z).                                         (46.PD)
For conditional cofiber tau_i=mu_{Y_i}, any receipt with z in Y_i is good already for D=1. In general rho_i(z)=0 is allowed (actual source target bank missed). There is no separate high-congestion requirement, no dependence on min history weight, no comparability of actual prices or raw atom widths, and no counting of a path as the requested direct edge. It does not pay additional three-role tariffs for b that were absent in the original ticket.

Let Ext denote actual expected non-designated receipt plus all extra original comparison/deletion loss under the chosen fold. Then the mass of real retained source-likelihood-downshift receipts satisfies
    P{rho_i(b)>D rho_i(z)}
     ≥ (ell g_k/(cR))(bar_gamma-R bar_nu)
          - 4 Ext/(cR beta) - (1+kD)bar_nu.                      (46.P)
This uses same-slot cost plus good-cross cap, no false assertion that every nonself return misses its original bank. It applies for arbitrary real priors even superpoly individual densities. If bar_nu=p^-omega and the right gross minus expense is p^-C, any fixed polynomial k,D leaves real downshifts of polynomial mass. This is stronger than treating R56's high native congestion as independent unavoidable obstruction. The source witness b is not discarded by retagging. It still fails to force localization; high income alone can fund actual foreign histories.

## 3. Combine with soft old-price cuts, arbitrary target likelihood

Use 46.S3 in each marked ticket instead of old R45 hard cuts. It leaves all designated bounds above unchanged. Exterior loss ≤Lt+A_U with L∈(0,1] and A_U=s mu(U)f(L)+xi(1-L)(B_U-pi(U))_+, B_U=p max_R mu(R∩U), f(L)=log(1/L)-1+L.

Define true target active mismatch
    Xi(T)=p max_{R} T(R) - Σ_z T(z) pi_z/m_z ≥0
over the actual old sparse rows AND singletons. The positivity follows because the second term is the old active row mixture average. It may be large.

Conditional on slots, the tentative ownership probability b_z=theta_z min(1,n_z/k). Palm gives E b_z=g_k a_z. Its variance ≤a_z/k: the function of n_z is 1/k-Lipschitz and the independent-copy variance identity gives this bound, using Poisson variance k a_z. Thus
    E Σ m|b_z-g_k a_z| ≤sqrt(beta/k).
Conditional on slots, U membership is independent per ACTUAL label with mean b_z/2. Uniform (46.U) gives negligible expected supremum error for actual row masses; π(U) by ordinary weighted variance (max π≤pM), mu(U) by same. Therefore E mu(U)=g_k beta/2 and
    E (B_U-pi(U))_+ ≤g_k beta Xi(T)/2 + p sqrt(beta/k) + negl.    (46.R)
For oriented rows of complement no transfer needed. Alternatively trim rare true bad row centers via independent-label Bernstein; do not union over |V|. A rare-center trimming deletes only real target records at those centers, loses measured old target mass, and forced deleted centers regroup into Lt, not an extra t bill. Optional deterministic anomalous-center trim permits using a quantile of intrinsic target rows with its actual target mass loss. See audit.

It follows that in (46.P) one may use
    Ext≤Lt+s g_k beta f(L)/2
            +xi(1-L)[g_k beta Xi(T)/2+p sqrt(beta/k)+negl].      (46.PS)
If beta≥p^-C, choose k polynomial large to make normalized additive error smaller than any fixed power. Balanced T=mu has Xi=0. Optimizing L=s g_k beta/(2t+s g_k beta) makes 4Lt+2s g_k beta f(L)=2s g_k beta log(1+2t/(s g_k beta)). Thus in this real diffuse atlas the old income threshold t can be replaced by O(s log(1+t/(s beta))). Direct endpoint L=0 via 46.S4 instead gives expected loss ≤s E[u log(1/u)] + xi [g_k beta Xi(T)/2+p sqrt(beta/k)+negl], u=mu(U), and Jensen E[u log(1/u)]≤(g_k beta/2)log(2/(g_k beta)). This may be better. No claim T=mu in arbitrary preassigned histories.

## 4. Small common packet pool; no red/blue sacrifice, no exterior

Suppose all source packets, across arbitrary many Poisson slots, can instead be selected as subsets of a common pool of N≤p^C actual old homogeneous packets, with averaged incidence ≤R sigma_i and actual aggregate mean income bar_gamma. The pool is sampled independently of slots and tentative target lottery. Let S0 be the union of all N packets. Every old homogeneous packet has mu mass ≤K0^-1 M^(1-s), since w>=K0 m^s and its old rank ≤1. Thus mu(S0)≤N K0^-1 M^(1-s)=negl, also pi(S0)≤p mu(S0). No matter how many histories use these source packets, this union is paid once.

Tentatively assign tags with full probabilities as §1 but **do not red/blue split**. Exclude all source union S0 from designated U. Every chosen source packet is wholly outside U, so R45's feasibility on V\S0 holds. The expected gross before exclusion is now ell beta g_k lambda_i r_i(a)tau_i(b)1_{a~b} without /4. Loss by excluding b∈S0 is ≤ell mu(S0), since each physical b has at most one tentative tag and each source packet has old rank ≤1. Conditional arc/column bounds are those in §2 without factors 1/4 or 1/2; drop the restriction z∉S0 for these upper bounds, then average the source packet membership independently of tentative ownership. Normalize by 1/(cR beta); row and native arc bounds still valid, column even ≤lambda_i tau_i/R or ≤lambda_i tau_i after harmless enlarging. All source-faithful same-slot and cross-slot assertions of §2 follow with the same kD factor. All literal a,b,z remain distinct because source labels excluded, and R45 distinctness of b,z. No arbitrary assumption of independent actual output endpoints.

For EVERY record subset use feasible price restricted to designated **U alone**, i.e. (46.S4). Its donor set disjoint from U even if all other source packets mutually incompatible. The nested network need only contain designated U receipt nodes and ONE common loss A_U^0. Thus no exterior kappa bill at all. In particular with beta=1,T=mu:
    E[1-mu(U)] ≤1-g_k+mu(S0)=O(k^-1/2)+negl,
    A_U^0 ≤ s(1-u)+xi p(1-u).
This last follows simply B_U≤1 and pi_z≤p m_z, no VC assumption needed for this balanced conclusion. Choose k polynomial large enough to make expected loss smaller than any prescribed fixed power. Hence any polynomial bar_gamma and negligible bar_nu yields polynomial REAL same-source downshift mass, with no low-income restriction relative to t or s. If additionally the actual output targets have no superpolynomial same-history downshifts, the direct native diagonal is paid. For nonbalanced target mixtures keep (46.R) with full lottery density and actual source deletion loss.

### A quantitative construction of the common source pool from income-weighted packet information

Start with ANY true source packet laws A_i as §1, bar_gamma=g≥p^-B. Empty packets allowed. Write A=Σlambda_i A_i a probability on actual packets (identical physical sets identified) and L_i=dA_i/dA. Consider genuine income-biased joint law
    Q(i,I)=lambda_i A_i(I) w(I)/g.
Its history marginal lambda_i^+=lambda_i gamma_i/g and packet marginal A^+(I)=A(I)w(I)/g. Omit zero-income tags from this law. The mutual information J=I_Q(i;I) is computed on real physical packets. The actual density against lambda^+⊗A^+ equals L_i g/gamma_i. When L_i>D, this density>Dg since gamma_i≤1; positive log mean ≤J+1/e (negative part bounded by x log_-(x)≤1/e under the reference probability). Thus Q{L_i>D}≤(J+1/e)/log(Dg). Choose D=g^-1 exp(4(J+1)), yielding at most 1/4. If J=O(log p), D=p^O.

Sample N independent actual packets I_l~A. For each slot of history i, choose slot l with probability
    L_i(I_l)1_{L_i(I_l)≤D}/[N max(1, bar_L_i)],
    bar_L_i=N^-1 Σ_l L_i(I_l)1_{L_i(I_l)≤D};
otherwise empty. This is valid for each realization. It never uses any packet outside the common pool. Because denominator≥1, averaging over common pool gives selected packet sublaw ≤A_i pointwise; thus actual original weighted incidence remains ≤R sigma_i EXACTLY. Truncation loses ≤g/4 aggregate income. Empirical normalization loses ≤E(bar_L_i-1)_+≤sqrt(D/N) for each i by its mean≤1 and second moment≤D. With N≥16D/g², total income retained ≥g/2. This N is polynomial. Shared pool induces correlations of source packet draws, expressly allowed by R45.P1; it is generated independently of the Poisson level slots and target lottery. Do not claim conditional-on-pool incidences equal the old priors; every averaged source cap uses the unconditional pool law and the domination proved here.

Consequently any balanced atlas with polynomial source income, O(log p) income-weighted packet information, and negligible diagonal either has actual price-faithful huge downshifts or the genuine prescribed direct native flow. This is valid even for superpoly narrow target priors and arbitrarily many histories; no separate occupancy, congestion, low-income or packet count obstruction in those hypotheses. The common pool condition NOT established for arbitrary prescribed histories; high income-weighted information, nonbalanced target, and genuine likelihood downshifts are still possible. In particular a warm foreign target does not get reclassified as the originally appointed bank.

Independent internal audit confirmed both single/double Palm bounds, source-faithful true b, uniform original price cuts, and common-pool selection. No external certification or general EH proof.
