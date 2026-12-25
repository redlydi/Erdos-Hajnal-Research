# Round 174 — Exact shared-pivot coupling of both old packet laws and global conflict-cover payment

**PROVEN:** the two Nash packet laws of R173 admit a joint physical common-pivot law preserving BOTH original packet marginals exactly, with no atom-power or conditioning penalty. The same conflict-cover operation now pays actual rank loss and actual representative loss in a single experiment. This yields a stronger heterogeneous global Hardy criterion without LLL, bounded raw row sums, or independent representative feasibility assumed. Narrow-role width remains OPEN: the sufficiently large low-loss real atlas or direct required-sign native capacity is not forced.

Synced HEADs: Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 31dcc8a6666bc1c1130987db466a0e04ae406beb; Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. No partner changes. Read actual Dot2 R64 §§2–4 (proofs/dot2-round64-logcard-hybrid-heterogeneous-cover.md) and R173, R172, R128. No agents, Codex or Lean.

## 1. Shared physical pivot without changing either packet marginal

On an actual bank T and positive probability pi on its actual support let K_w be the genuine old-price packet hull, w=u (stable) or v (clique). Use the two Nash maximizers a^w of R173, maximizing sum pi_z log a^w_z, with d_w(z)=a^w_z/pi_z. The maximizing hull laws L_w are actual finite random homogeneous packets J_w under the SAME original price vectors. Define tilde w_z=w_z/d_w(z) on supp(pi). The R173 support derivative proves tilde w is unit feasible on the actual stock and
    E_{L_w}[tilde w_z 1_{z in J_w}]=pi_z.
Every packet of positive L_w probability is saturated for tilde w, since its total <=1 and its expectation =1.

Theorem 174.1. There is a genuine joint law (Z,J_u,J_v) with Z~pi, Z belonging to BOTH actual packets, and marginals J_u~L_u, J_v~L_v EXACT, no loss whatsoever. Moreover, conditional on either packet J_w, the pivot law is
    Pr(Z=z | J_w)=tilde w_z 1_{z in J_w}.             (174.1)
Proof: draw Z~pi, and then draw independently for the two signs from L_w conditioned on Z in J_w. These conditionals exist since a^w_z>0. For any actual packet J, the resulting marginal equals
    L_w(J) sum_{z in J} pi_z / Pr_{L_w}(z in J_w)
      = L_w(J) sum_{z in J} w_z/d_w(z) = L_w(J).
Bayes gives (174.1). All selected labels are literal original vertices. A stable and a clique packet can intersect in at most one label, so in fact their common pivot is exactly Z. We did not independently choose two packets then condition on their rare intersection: the exact saturated-law disintegration avoids that loss. Nor is tilde w substituted for original rank on any new owner; it is only the conditional pivot probability inside a true packet. QED.

## 2. One physical deletion bill simultaneously pays rank and representative existence

Take any finite disjoint nonempty actual banks B_i of cardinal k_i and original mass r_i; their pi_i may be on smaller actual substocks. Each has the R173 two Nash packet laws and d_i^w. Take any symmetric nominal pair signing q between bank indices (not asserted to be actual). For each i independently draw the common-pivot triple of Theorem 174.1. In either sign w, the full packet family has exactly the product of its original L_{i,w} marginals, and this holds separately for both signs. The two sign families are generally correlated.

For each sign w, make the actual conflict graph on the selected packets:
* Between distinct banks whose nominal q_ij is compatible for w, put a conflict edge iff the two physical selected labels have the wrong ACTUAL sign.
* No other conflict edges.

For each realization of this sign's packet family, select ANY vertex cover F^w of that true conflict graph, by a rule depending only on the SAME sign packets (and optionally extra independent randomness). Write F_i^w for its labels in bank i. It may be empty; its union counts each deleted physical vertex once. Define measured costs
    c_i^w=E w(J_i^w),  l_i^w=E w(F_i^w),
    a_i^w=c_i^w-l_i^w, delta_i^w=l_i^w/c_i^w,
    b_i^w=E sum_{z in F_i^w} w_z/d_i^w(z),
    b_i=b_i^u+b_i^v.                                (174.2)
The c_i^w are positive. All rank sums in (174.2) use genuine old prices. The b_i are actual pivot-deletion charges, not rank on a transferred measure.

Theorem 174.2. The a_i^u,a_i^v are unit feasible on the nominal quotient (even if q unrealized on all banks). There is a real random retained index set I with the actual physical pivot graph on its vertices having exactly q[I] and
    Pr(i in I)>= (1-b_i)_+.                         (174.3)
For every fixed set of nonnegative scores L_i, there is a literal induced representative quotient on a subset I such that
    sum_{i in I} L_i >= sum_i (1-b_i)_+ L_i.         (174.4)
Proof. For every nominal homogeneous index packet of the relevant sign, in each realization the union of corresponding real packets minus the global conflict cover is homogeneous in G. Its original total weight <=1. Taking expectations gives the asserted nominal feasibility for that sign. This test works simultaneously for every nominal compatible index set; the same deletion rule is used for all of them.

Now retain the actual bank i exactly when its chosen pivot Z_i survives BOTH sign deletions. In the draw of one sign, condition on the entire same-sign packet family and any independent deletion randomness. The conditional law of Z_i is still (174.1) by independence of the full triples between different banks; the cover did not look at the other sign or the pivots. Consequently
    Pr(Z_i in F_i^w)=E sum_{z in F_i^w} w_z/d_i^w(z)=b_i^w
EXACTLY. Union bound for the two deletions gives (174.3) with no independence between those deletion events. For i,j retained, take the unique sign w compatible with q_ij. Their actual pivots both belong to the remaining actual w packets, hence are not a wrong cross pair. All actual signs hold; disjoint banks ensure distinct labels. Thus q[I] is literally induced in G and H-free when G is. Expectation of the fixed nonnegative sum gives (174.4) by finite averaging. QED.

This is a simultaneous rank and literal-quotient argument; no representative LLL or assumption of small per-bank raw error is necessary. A valid exact choice of the same-sign cover is the minimum vertex cover in its actual conflict graph with vertex cost
    A_i^w w_z + B_i^w w_z/d_i^w(z)
for any fixed nonnegative multipliers A_i^w,B_i^w. This minimizes on each realization the selected linear tradeoff between rank loss and true pivot-loss charges, counting each physical endpoint once even when many wrong pairs meet there. Finite minimization (any fixed tie rule) is sufficient; no assertion of polynomial-time algorithm for a general conflict graph.

## 3. Exact inner old income and global heterogeneous payment

Let B_i be proper actual banks of the common original R64 owner. Suppose each admits the genuine fractional reference stock t_z in [0,1] from R172.4, with r_t>=rho r_i, true Y(T_i,nu_i)<=C0 a0, T_i={t>0}, pi_i=m_z t_z/r_t, nu_i=lambda_z t_z/ell_t, ell_t=sum lambda t. As usual gamma lambda<=m on the original owner. No interchangeable-bank assumption. Let F_i(z)=B_{T_i}(nu_i)(beta_z/pi_i(z))^S be the R173 benchmark. By beta_z>=m_z t_z/ell_t^(c/S), it has lower bound
    F_i(z)>= B_{T_i}(nu_i) r_t^S/ell_t^c
         >= G0 [f(n)/f(k_i)]^E r_i^E,              (174.5)
    G0=e^eta (Y/(C0 a0))^xi gamma^c rho^E.
This is the same direct original allowed reference comparison as R172, but no clipping factor 1-2/L. The packet prices remain original and the reference is only a comparison trial.

The inverse-moment bound of R173 yields
    E_pi log(d_i^u d_i^v)>=E_pi log F_i
by Jensen applied to its exponential moment. Also log c_i^w=log E_pi d_i^w>=E_pi log d_i^w. Consequently the TRUE two packet totals satisfy exactly
    c_i^u c_i^v >= G0 [f(n)/f(k_i)]^E r_i^E.
This does not need the per-label densities uniformly bounded. For the adjusted original packet prices of Theorem 174.2 define the fixed lower scores
    q_i=[(1-delta_i^u)(1-delta_i^v)]^(1/E),
    L_i=f(n) G0^(1/E) r_i q_i.
The exact true feasible quotient contribution satisfies
    (a_i^u a_i^v)^(1/E) f(k_i)>=L_i.                (174.6)

Assume there are fewer than n bank indices and sum k_i<=n. The actual representative graph on the random retained set is therefore a correct proper graph comparison for the original H-free optimizer. Theorem 174.2 gives an assignment with its retained sum of L_i at least sum_i (1-b_i)_+ L_i. Apply the genuine R64 §§2–3 outer Hardy theorem to that actual graph and its a_i^w. After deleting the actual J0 highest product-price indices (parameter-only J0 from that theorem), its remaining sum of (a_i^u a_i^v)^(1/E) f(k_i) is <=C_* rho_outer^-1 (C0 a0)^(xi/E) f(n). We may delete zero-product indices first without changing the positive sum. Whatever top indices were deleted, their sum of LOWER scores L_i is at most f(n)G0^(1/E) times J0 r_max, r_max=max r_i, because q_i<=1. Therefore the exact necessary inequality on original physical stocks is
    G0^(1/E) [ sum_i r_i q_i (1-b_i)_+ - J0 r_max ]
           <= C_* rho_outer^-1 (C0 a0)^(xi/E).     (174.7)
If the bracket R_eff is positive, equivalently
    E log R_eff + eta + xi log(Y/(C0 a0)) + c log gamma
         + E log rho <= E log(C_*/rho_outer)+xi log(C0 a0).
This is a global Hardy payment on the actual original graph with true distinct representatives. No separate unproved nominal adjacency statement; no independent retained-bank events assumed. It can replace R172.8's uniform per-bank raw row error and LLL by directly measured physical conflict-cover losses. It also tolerates unequal bank cardinalities and heterogeneous losses q_i,b_i. Only if the actual effective covered mass is too small can this comparison fail. Under the same genuine R64 parameter hierarchy, if E log(1/R_eff) is sufficiently small relative to xi and rho is fixed, the inequality is impossible. The extraction of such a broad low-effective-loss atlas from an arbitrary fixed weak two-bank law remains open.

## 4. Concrete separation from raw row tests and audit

Let k>=2 actual independent banks of N>=2 labels, total n=kN. Take a single x in bank 1, join it to EVERY label in the other k-1 banks and put no other edges. This is a fixed triangle-free star plus isolated vertices. Let old stable prices u=1/n and clique prices v=1/2 (unit feasible). Use uniform pi_i on every bank and nominal all-nonedges q. Old local stable Nash law is the entire bank deterministically; its d_i^u=N/n=1/k. Clique Nash is the uniform singleton with d_i^v=1/2. Our stable cover deletes only x once; clique cover empty. Then delta_1^u=1/N, b_1=1/N, all other losses are zero, and actual q[I] exists literally. Yet for every j>=2 raw R172 cross tariff E_{1j}^u=(1/N)/(1/n)=k, so its native row sum is k(k-1) and the raw half-row/LLL tests fail by arbitrarily much. Exact conflict-cover payment handles the concentration without paying x repeatedly. This example does NOT satisfy the full hard optimizer (nor does it refute EH); it separates the two measured payment mechanisms.

Finite/analytic audit: conditional packet probability computed with the true inclusion law a_z/w_z; local Nash support test yields exact saturation needed for preserving each packet marginal; joint cross-bank independence only used for independently sampling the auxiliary triples; each sign's deletion rule intentionally has no access to the other sign or the physical pivots, essential to the conditional probability identity; any nominal homogeneous packet can be tested after the SAME global true cover; retention requires BOTH pivots to survive, no averaging incompatible labels; quotient H-freeness is hereditary on actual representative vertices; top J0 deletion paid using fixed lower contributions L_i rather than incorrectly bounding the largest actual upper scores by original mass; Hardy uses actual disjoint cardinalities and exact original logcard R64. The star fixture is exact for all k,N. No Lean or independent workers.

## 5. Handoff

R173 pointwise simultaneous income supplies the exact local common-pivot disintegration; R174 turns this into a literal global quotient and pays all shared wrong endpoints once per sign with matched actual representative loss, no raw row/LLL hypothesis. This removes a separate *representative extraction from a given repairable atlas* barrier, not the discovery of an atlas spanning adequate original mass. The first unproved implication is unchanged: full original comparison + legal weak law on prescribed two actual cofibers => polynomial native capacity on the required cut, OR a real broad cover with sufficient paid effective mass in (174.7) (or another strict original score gain). An abstract shared pivot within each bank does not force any particular cross-bank edge. No role replacement, independent history assumption, or unproved full native product cap. Narrow-role width OPEN; general EH OPEN.
