# Round 130 — Exact local Gibbs rank-response test on arbitrary physical cells

**PARTIAL / Narrow-role width OPEN.** R129 pays original bilateral compatible gaps when all cross-cut components are small and we erase every required-sign arc by independent masks. Here we remove the condition of a small-component decomposition of the prescribed cross graph: arbitrary disjoint small physical cells may be used, with all original edges between cells retained. The test allows ANY partial subset deletion in each cell, arbitrary (not constant positive) retained prior multipliers, and both actual old rank responses jointly. It yields an explicit exponential necessary rank-response inequality for every subset of almost every paid small cell. It also exactly identifies the limit of certificates using only these per-cell deletion guarantees. Neither the necessary inequality nor the new certificate presently forces arbitrary-H native width.

Synced HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 f16fcd48c8586773cff6d41238000184fbf1faa8, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R114 simultaneous real old-price upgrade, R118 conditional actual row tail and score ledger, R129 exact component entropy. No new agents or Lean.

## 1. Local response, on the full original graph

Use one full original optimizer, original probability m>0, feasible original homogeneous prices u,v, eta>0, s,xi>0, t=s+xi<=1, y=1/p, sparse orientation with old atom/open row mass <=y, original stationary field R=pi/m, E_m R=1. Original score and stationarity are
    eta=s H(m)+E_m log(uv)+xi log p,
    log(uv)=s log m+eta-xi(log p+1)+xi R.
Every actual induced support at every normalized prior and feasible price has score <=eta, with stronger proper-support comparison <=0. We only need the former, so do not debit the proper rebate multiple times.

Take ANY disjoint nonempty actual cells C_i, c_i=m(C_i), b=max c_i, sum_i c_i<=1. Their edges in G, within or between cells, are unrestricted. For a nonempty actual S subset C_i, let A_i=V minus (C_i minus S), i.e. DELETE ONLY the omitted labels of this one cell, NOT other cells. For z in S and w=u,v define
    R_i^w(S,z)=max{w(J): z in J subset A_i, J actual w-homogeneous}.
These genuinely use full original exterior adjacency, signs and prices. Each is in [w_z,1]. Define the measured local deletion credit and its truncated version (in units of s)
    g_i(S,z)=-log(R_i^u(S,z) R_i^v(S,z)),
    f_i(S,z)=min(L,g_i(S,z)/s),      L=log M, M>=2.
Write q_i=m|C_i/c_i, and define the local Gibbs sum
    Z_i(S)=sum_{z in S} q_i(z) exp(f_i(S,z)),
    ell_i=max_{nonempty S subset C_i} [log Z_i(S)]_+.
Thus 0<=ell_i<=L. Every optimizer and every actual cell has this well-defined finite response test; no conditional rank floor or other measure has been introduced.

## 2. Exact threshold for paid local partial deletion

For each nonempty S, let nu be any probability on S. The finite Gibbs identity (relative entropy with respect to the full q_i) reads
    E_nu f_i(S,z)-D(nu||q_i)
       = log Z_i(S)-D(nu||nu_i^S),
    nu_i^S(z)=q_i(z) exp(f_i(S,z))/Z_i(S) on S.         (130.1)
If S is the actual positive support of nu, this is precisely the guaranteed local credit divided by s, minus prior entropy charge. If some entries of nu vanish, still more labels may be deleted so the guarantee is conservative. If every Z_i(S)<=1, every possible local mask has nonpositive guaranteed credit-minus-entropy, regardless of its weights. In particular NO randomized or correlated family of such local masks can have positive expected margin merely from these guarantees. This is not a bound on the actual additional rank gains from simultaneous deletion of other cells.

Conversely, if ell_i>0 choose an actual maximizing S with log Z=ell_i, and nu=nu_i^S. Since Z>1 and f>=0, on its retained labels nu/q_i in [1/M,M]. Mix nu with the physical full-cell compensation
    epsilon_i=min(1/(2M),ell_i/(4M)),
    nu_i^0=(q_i-epsilon_i nu)/(1-epsilon_i).
Choose nu with probability epsilon_i and nu_i^0 otherwise. Both are probabilities on real labels; nu_i^0 has every coordinate strictly positive, with nu_i^0/q_i in [1/2,2]. The mixture is EXACTLY unbiased: E nu_choice=q_i. The total cell mass is c_i in either choice. The compensating branch only uses the nonnegative zero rank-credit guarantee; it does not demand that local normalized rank prices be transported.

With D<=chi-square (by log a<=a-1), and E_q (nu/q)^2<=M, one has
    (1-epsilon_i) D(nu_i^0||q_i)
       <= epsilon_i^2(M-1)/(1-epsilon_i)
       <=2 M epsilon_i^2.
The expected guaranteed credit divided by s, minus entropy cost, is therefore bounded below by
    epsilon_i ell_i-2M epsilon_i^2
       >= epsilon_i ell_i/2
       >= min(ell_i,ell_i^2)/(8M).                     (130.2)
The first inequality uses epsilon_i<=ell_i/(4M), also when the first branch of its minimum is active. The last inequality follows by splitting ell_i<=2 and ell_i>=2. For ell_i=0 choose the full q_i deterministically with no claimed credit. This proves an exact local threshold for existence of positive unbiased credit-minus-entropy masks, with an explicit positive margin in the favorable branch. The mask optimization is NOT a new old rank optimum.

## 3. Account simultaneously on actual original support

Choose the above local masks independently over actual disjoint cells. On cell C_i give the chosen labels raw probability rho=c_i nu_choice; elsewhere use unchanged m. Thus rho is a probability in EVERY outcome and E rho=m. All positive rho_z/m_z are >=1/M (including the compensating branch) and <=max(M,2). There is no assumption of independent coordinates within a cell or of any graph properties between cells.

For any actual old binary atom/open row ell, its raw mass under rho is a deterministic exterior sum plus independent cell contributions in [0,c_i] with variance sum <=b y, exactly as R129. If we condition on one retained label, condition first on its entire realized cell mask containing that label; the conditional mean of the row can increase by at most b and the other independent cells retain the same variance bound. For 0<delta<=1, b<=delta y/2 put
    beta=exp[-delta^2 y/(16b)].
The conditional Bernstein bound (deviation at least delta y/2 above that conditional mean) is <=beta. Delete each physically retained center failing its raw atom or sparse row cap (1+delta)y. Let A be the actual support after this deletion, r=rho(A). Its actual normalized sparse radius is <=(1+delta)y/r if r>0. The expected deleted raw mass d and old stationary mass d_R obey
    d<=2beta,   d_R=E sum_{z outside A}rho_z R_z<=2beta,
by conditional failure for each original label and unbiasedness. Omitted cell labels have raw mass zero. No global cardinality factor is used.

For each w=u,v and retained z construct the feasible actual price
    w'_z=w_z/R_A^w(z),
where R_A^w(z) is its maximum original w-packet weight on A through z. Every actual homogeneous packet J subset A has w(J)<=R_A^w(z) for every z in J, proving feasibility simultaneously for both rank types. In the favorable S_i outcome A subset A_i; all extra deletions can ONLY further lower those true maxima. Consequently the raw log-price gain G_rho on A obeys
    E G_rho >= s sum_i c_i epsilon_i E_{nu_i^S} f_i(S_i,z)-2beta s L.
Indeed conditional row failures can lose at most the expected deleted raw mass times sL from the truncated guarantee. There is only one payment per original label in its unique physical cell, no summation of independently optimized ranks.

By the exact stationary substitution, the actual retained score <=eta, and the true radius bound,
    G_rho <= s sum_A rho log(rho/m)
              -xi sum_A rho(R-1)-t r log r
              +xi r log(1+delta),
with zero interpretation if r=0. The full expected entropy is
    E D(rho||m)=sum_i c_i[epsilon_i D(nu_i^S||q_i)
                              +(1-epsilon_i) D(nu_i^0||q_i)].
Unlike R129 some multipliers can be <1. Restore deleted negative entropy terms carefully: every positive multiplier>=1/M, thus
    E sum_A rho log(rho/m) <= E D(rho||m)+L d.
Unbiasedness gives the exact active cancellation E[-sum_A rho(R-1)]=d_R-d, and -r log r<=1-r. Since r<=1, obtain
    E G_rho <= s E D(rho||m)+s(L+1)d+xi d_R
                               +xi log(1+delta).
Combining this with (130.2) proves the new necessary inequality.

**Theorem 130.1 (local Gibbs test under full original optimization).**
For any actual disjoint nonempty cells of maximum mass b, any M>=2, any 0<delta<=1 satisfying b<=delta y/2, and the measured local actual credit extrema above,
    (s/(8M)) sum_i c_i min(ell_i,ell_i^2)
       <= 2beta[s(2L+1)+xi]+xi log(1+delta).              (130.3)
This is one actual simultaneous physical comparison, both original prices, all edges and nonedges left unaltered. Failure of its inequality is a strict violation of full original score. It does NOT assume small components of the prescribed cross cut, does not erase any foreign edge virtually, and permits arbitrary actual partial subsets and unequal atom ages. The true rank responses may depend on the entire original graph.

## 4. Hard-scale consequence and certified separation from the old entropy threshold

In the hard regime s,xi->0, p>=2, maximum old atom a<=p^{-(1-o(1))/s}, suppose arbitrary disjoint physical cells have c_i<=a^gamma with fixed gamma>0. For M>=2 bounded by p^A a^{-Bs} (fixed A,B), take delta=sqrt(32 b p log(1/b)), beta=b^2; the actual radius conditions hold eventually. The right side of (130.3) times 8M/s is a^{gamma/2-o(1)}: p,M,1/s are a^{-o(1)}, log M is subpower and b log(1/b) is increasing at small b. In particular
    sum_i c_i min(ell_i,ell_i^2) <= a^{gamma/2-o(1)}.     (130.4)
For ANY fixed A',B', if a collection of these cells has ell_i>=p^{-A'}a^{B's}, its total original mass is <=a^{gamma/2-o(1)}. Thus nearly all BROAD collections of such actual small cells obey the exponential local rank-response test
    sum_{z in S} m_z exp(min(L,g_i(S,z)/s))
        <= c_i exp(ell_i)                               (130.5)
for EVERY nonempty real S subset C_i, with no polynomially detectable positive log margin on all but a superpolynomially small union. No restriction on sizes/cardinalities of cells except original mass, and no separate count-of-subsets or cell-count factor. The statement concerns the measured credit of deleting ONLY C_i minus S in the original graph; it is not asserted for arbitrary different cofibers or a freely transferred rank price.

R129 treated one complete independent-support policy and only the compatible rank gaps on prescribed banks. For example, on a balanced four-label physical cell, R129's binary threshold for deleting the opposite shore uses averaged log gap >s log 2. Under (130.5), an actual deletion of just one of the four labels violates as soon as the remaining three have a common both-rank credit >s log(4/3), or substantially heterogeneous credits can violate via the exponential average even when their ordinary mean does not. This comparison assumes the stated actual rank responses, not invented ones. The cell need not be a component of the cross cut. Thus the new local test probes many partial deletions instead of paying to eliminate every conflict before recovering a rank gain.

There is also a rigorous limit: when all local Gibbs sums are <=1, (130.1) shows that merely randomizing partial masks, even with arbitrary retained prior weights or different correlations, cannot yield positive credited margin on those cells. Extra genuine foreign rank gains, radius decreases, proper rebate, or a new native structural argument would be needed. This is an exact limit of the LOCAL-GUARANTEE scheme, not a counterexample to the full optimizer. R128 does not satisfy the hard singleton/positive score conditions, and we do not claim a new full optimizer fixture. One cannot infer violation of (130.5) from ordinary weak pair-law existence or from sparse cross density alone.

## 5. Audit and first remaining implication

Independent internal proof audit: every response uses genuine original homogeneous packets on V minus the omitted actual labels of a single cell; global deletion only strengthens that feasible price upgrade. The unbiased compensation is positive even at the maximum allowed density. Complete cell mass conservation is exact; conditional radius bound fixes one realized cell, not unrelated selected endpoints. The extra entropy restoration term sL d is essential for the compensating prior, because it may lower some positive multipliers. Original active field is never transferred. No use of arbitrary-H EH, no circular global width assertion.

Deterministic JS audit on 200 actual six-vertex signed graphs with arbitrary feasible positive old prices and four-label actual cells: 3,000 subset Gibbs identities, 2,549 positive compensation cases and exact lower credit bounds, 10,196 unbiased coordinate identities, and 50,125 actual retained homogeneous packet feasibility comparisons, using both signs. The theorems use analytic finite convex and score arguments above, not finite extrapolation. These fixtures need not be full optimizers; they check the individual mathematical identities. No new workers or Lean runs.

**First remaining implication:** on the actual prescribed two-bank weak-law cut in a full hard fixed-H optimizer, either obtain the polynomial native pair capacity of R62 G(C)/R78 P_b(C), or force polynomial total violation of a genuine original credit test such as (130.3). The new test works without connected-component iteration, but fixed H has not been shown to force the required local price response, especially in the small-gap case where all (130.5) tests hold. Narrow-role width OPEN; general EH OPEN.
