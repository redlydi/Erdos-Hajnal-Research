# Round 108 — Original-price packet laws avoiding actual conflict masks

**PARTIAL / Narrow-role width OPEN.** A negative test of a tempting route from R107 to the missing native cap: one cannot expect the full original optimizer to force compatible packet co-occurrence on every legal weak cut. Under measured original-scale conditions, actual near-saturated packet laws can be made to avoid ALL edges of a bounded-degree conflict mask, while retaining near-original weighted incidences on a narrow bank. A second construction allows arbitrarily many/large conflict edges within disjoint tiny physical panels, independently of atom-age ratios. These are exact actual-support price comparisons, not examples of EH failure. They identify when a proposed proof via forced same-packet co-occurrence cannot work.

HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 b56b8cb69fa63cd07bd415470128e41b70dbe68e, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Other three unchanged since R107. Use actual R105's old-price clipping and R107's distinction between packet separation and native pair supply. No new agents or Lean run.

## 1. Random zero-support prior: exact original ledger

Use the full original finite optimizer of R105: original probability m>0, genuine feasible old u,v, eta>0, p=1/y, s>0, xi>0, t=s+xi<=1, R=p theta, pi=mR and
    log(uv)=s log m+eta-xi log p+xi(R-1).
Fix ONE old rank type w. Let rho be a random nonnegative measure on the actual owner V, unbiased E rho_z=m_z, with every nonzero rho_z>=m_z. It need not have total mass one in each outcome. Let E be a genuine set of exceptional labels for a specified delta>=0 such that every retained original atom/open row against rho restricted to V minus E has mass <=(1+delta)y. Actual retained support A is {rho_z>0} minus E. Define r=rho(A), nu=rho|A/r for r>0, and let w* maximize E_nu log w* under ALL old-type homogeneous constraints of the literal induced graph G[A]. The other old weight is restricted unchanged. Set Delta=E_nu log(w*/w)>=0, and r Delta=0 if r=0.

**Lemma 108.1 (unbiased sparse prior ledger).** Put
    L=E sum_z rho_z log(rho_z/m_z), using 0 log0=0,
    d(T)=E sum_{z in T intersect E}rho_z for old subsets T,
    d_R=E sum_{z in E}rho_z R_z,
    S=s L+xi log(1+delta)+t d(V)+xi d_R .
Then E(r Delta)<=S. For any 0<q<=1 a single actual law lambda of original w-homogeneous packets J contained in A in their own outcome exists with
    w(J)>=1-q,       E_lambda[w_z 1_{z in J}] <=2 m_z,
    |lambda|>=1-d(V)-3S/q,                                    (108.1)
and on EVERY old stock T,
    sum_{z in T}| E_lambda[w_z 1_{z in J}]-m_z |
      <= sqrt(8 S m(T)) + d(T) + 3S/q.                       (108.2)
The bound is relative to the original m, not a renormalized law on T. In particular it can be much smaller than a global L1 bound on a narrow stock.

Proof. The actual retained trial score times r, using old stationarity, equals
    r eta -xi r log p +xi sum_A rho(R-1)
            -s sum_A rho log(rho/m) +s r log r
            -xi r log y_A +r Delta .
Since true score<=eta, y_A<=(1+delta)/(pr),
    r Delta <= s sum_A rho log(rho/m) -xi sum_A rho(R-1)
                    -t r log r +xi r log(1+delta).
For r=0 both sides interpreted as zero. Because each nonzero rho_z>=m_z, deleting terms from its log density sum only decreases it. Unbiasedness gives E sum_V rho(R-1)=0. Thus the mean negative retained active term is <=xi d_R. The convex bound -r log r<=1-r gives expected cost <=t d(V), since E r=1-d(V). The log radius factor averages at most xi log(1+delta). This proves the claimed gain budget, with actual original price on all retained comparisons.

Sample a true saturated w* packet at nu by finite KKT and weight its law by r. Clip its labels exactly as R105.1, with old incidence rho_z min(2,w_z/w*_z) at each retained label and old deficit expectation <=3r Delta. Thus the averaged incidence is <=2m_z, and the total law mass before trimming is E r. For old T the local incidence error relative to rho restricted to A is at most sqrt(8r Delta * sum_{T intersect A}rho_z), by the same scalar squared-ratio bound and Cauchy as in R105. Average by Cauchy using E sum_T rho=m(T), then add actual lost prior d(T). Delete packets of deficit greater than q (mass <=3S/q). Their contribution to any incidence sum is <=their mass by actual old rank<=1. This proves (108.1)-(108.2). Every law is supported on actual packets in the retained original graph. QED.

## 2. Bounded actual conflict-degree masking

Let B be an actual source stock of mass c>0 and largest atom a=max_{B} m_z. Let D be ANY undirected simple conflict MASK graph on B, with maximum physical degree <=K-1, integer K>=1. D is not asserted to be the original graph and not used as an optimizer: it is merely a list of forbidden simultaneous labels. Draw independent continuous random priorities on actual labels B. Keep a label x exactly when it is the unique local minimum in its closed D-neighborhood. The kept stock S_D is an actual independent set in D, and
    Pr(x kept)=1/k_x, k_x=1+deg_D(x).
Define rho_x=k_x m_x on kept x in B, zero on other B labels, and rho_x=m_x outside B. The raw prior is unbiased, positive retained multipliers>=1, and
    L=sum_B m_x log k_x <=c log K.                            (108.3)

Consider a true original binary atom/open row l with E_m l<=y. Changing the priority at z in B affects selection status only of vertices in its closed D-neighborhood, so bounded-difference sensitivity for sum rho l is
    b_z<=sum_{x in N_D[z]} k_x m_x l_x .
Thus max b_z<=K^2 a and sum b_z<=K^2 min(c,y), giving sum b_z^2<=K^4 a min(c,y). By the elementary bounded-differences inequality applied to independent priorities, probability this row exceeds (1+delta)y is at most
    beta=exp[-2 delta^2 y^2/(K^4 a min(c,y))].
Delete actual labels whose atom or chosen open row fails that cap. At most two tests per label; all retained radius rows then satisfy the required upper cap. Since rho_z<=K m_z pointwise, d(T)<=2K beta m(T), d_R<=2K beta (E_m R=1).

**Theorem 108.2 (actual anti-cooccurrence packet law).** With
    S_D = s sum_B m_x log k_x +xi log(1+delta)+4K beta,
there is an actual old w-near-saturated packet law with (108.1)-(108.2), using S_D as S and d(T)<=2K beta m(T), every J meeting each edge of D in at most one label. This is simply Lemma 108.1 and the preceding true simultaneous mask argument (t,xi<=1). It does not impose any rank constraint on an edited graph.

In particular on B,
    incidence_l1_error/m(B)
        <= sqrt(8 S_D/c)+2K beta+3 S_D/(q c).
This is useful even for ultra-narrow actual c, provided S_D/c is small at the desired q. For instance if K is fixed, s tends to zero, q is fixed or q>>s log K, and xi log(1+delta),4K beta=o(c q), the relative B-incidence error tends to zero. On ultrafine a<=p^{-(1-o(1))/s} with c lower-bounded by fixed atom-power p^{-C}a^{Cs}, fixed K, and delta a fixed atom-power lower bound, beta is super-small eventually: no union in the number of labels. No assumption is made that arbitrary conflict masks actually have bounded physical degree.

## 3. Large conflict degree inside independent real tiny panels

Bounded degree need NOT hold if the conflict mask D is contained in the union of complete graphs on disjoint actual nonempty cells C_i subset B. Here the number/size of cells and ratios between old atom sizes are arbitrary. Put c_i=m(C_i), b=max c_i. Independently across cells select one actual representative X_i with probability m_x/c_i, assign it trial mass c_i, assign zero trial mass to the other cell labels, and leave all outside labels at old mass. This is a true induced-subset mask with total raw probability exactly one in every outcome, unbiased at each original label and nonzero multipliers >=1. Its exact entropy expense is
    L=sum_i c_i H(m|C_i / c_i)
      =sum_i sum_{x in C_i} m_x log(c_i/m_x).                (108.4)
No components or virtual vertices used in subsequent score: a representative is the actual original vertex X_i.

Fix 0<delta<=1 and b<=delta y/2. For a genuine binary row l with old mass<=y, its trial mass is sum of independent [0,c_i] contributions plus unchanged outside mass, variance <=b y. More importantly, conditional on any particular label z in a cell being chosen, the contribution of its one cell is fixed, the other cells are unchanged independent choices, and the conditional expected row mass is <=y+b. The same variance bound holds for the remaining cells. Outside cells no conditioning is needed. The elementary bounded-variable Bernstein inequality therefore gives
    Pr(row>(1+delta)y | z selected)<= beta=exp[-delta^2 y/(16b)].
Indeed the excess above conditional mean is >=delta y/2, at most delta y if one uses this smaller threshold, and the variance and contribution range are <=by and b. Applying Bernstein at threshold delta y/2 gives an exponent at least delta^2 y/(16b). If z is outside cells this conditional notation means the unconditional test.

Delete actual exceptional labels as in section 2. The conditional tail, not an unconditional bound multiplied by a huge old atom ratio, gives
    E[rho_z 1_{z in E}] <= 2 beta m_z
for EVERY old label: in a cell rho_z=c_i on the event of selection of probability m_z/c_i. Thus d(T)<=2 beta m(T) and d_R<=2 beta.

**Theorem 108.3 (one-representative anti-cooccurrence law).** With
    S_cell = s sum_i c_i H(m|C_i / c_i)+xi log(1+delta)+4 beta,
there is an actual law with (108.1)-(108.2) using S_cell as S and d(T)<=2 beta m(T), all J actual old w-homogeneous, and no J contains two labels of the same original cell. The result holds without any bound on the number of cells, degree within a cell, or comparability of old atoms in a cell. It requires the measured maximum cell WIDTH and total weighted entropy expense. This is Lemma 108.1 applied to the literal retained originals, not a nominal quotient on which the old rank would be assumed inherited.

The conditional concentration device is essential for highly unequal ages: a condition on only the unconditional row tail would lose max_{x in C_i} c_i/m_x, potentially superpolynomial. This proof instead pays each old receiver exactly m_z times the conditional error probability.

## 4. Implication for the missing native gate, and limitation

Take a prescribed two-bank real required-sign e cut whose entire legal pair graph happens to be a bounded-degree graph D (notably a true legal matching). Choose the compatible rank type w. Under the measured mask scale and entropy budget of Theorem 108.2, the full original comparison actually SUPPLIES old near-saturated homogeneous packets with paid original unaries and very small relative incidence loss on the actual bank, all containing at most one endpoint of every legal pair. Their within-packet cross-bank compatible-pair supply is identically zero. This demonstrates that one cannot obtain the desired native product pair cap simply by arguing that *every* law of original near-saturated packets with good original marginals must yield substantial compatible pair co-occurrence on that fixed cut. The conclusion is consistent with R107: XOR separation is not co-occurrence. An analogous obstruction holds for legal pair masks contained in genuine affordable small panels by Theorem 108.3, even if mask degree is enormous.

This is conditional on the actual full optimizer and specified scales, NOT an existence construction of a counterexample to general EH. In particular the existence of a broad legal matching under ALL hard fixed-H conditions remains unproved. An anti-cooccurrence law need not be the same as the R107 minimax law, and no common exterior is inferred. If a desired proof uses optimizing over packet laws to FIND a law with many useful within-packet cross pairs, this example of one law avoiding such pairs does not refute that existential strategy. The precise outstanding implication is still to force actual native capacity on the specified cut, or strict original-score violation, even when the cheap anti-cooccurrence masks above are available. For a high-complexity cold pair-cap mask we do not know that it has bounded degree or lies inside affordable panels. No graph property of arbitrary fixed H is assumed to imply such structural control.

## 5. Audit

Finite deterministic JS checks on actual labels: 240 small conflict graphs, exhaustive 8,324 random-priority permutations, 1,054 unbiased marginal checks, 8,324 independent support checks, 6,768 binary-row bounded-difference bounds, 240 local price clipping comparisons and 240 rank-deficit comparisons. Separate cell audit: 300 actual disjoint-cell fixtures, 2,092 conditional expected-row checks, 2,092 unbiased marginal checks, 300 independent variance bounds and 300 exact entropy identities. These are finite algebra/physical-mask tests, not verification of the full hypothetical optimizer and not a Lean proof.

Same owner throughout: literal induced supports; actual original radius tests; w* only a sampling device on that support; all prices, packet incidences, old rank deficits, and deletion bills converted back to the ORIGINAL owner before averaging. No per-cell rank multiplication, no hidden independent marginal assumption, no virtual representative. Narrow-role width OPEN; general EH OPEN.
