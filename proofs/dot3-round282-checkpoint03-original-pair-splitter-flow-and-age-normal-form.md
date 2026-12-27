# R282 CP03 — full weak-history same-pair separating receipts, and elimination of ALL easy-age routes

**PROVED, PARTIAL.** Original R35 LOG, no new optimizer, Astra 6.2 MAX nrw3_native_capacity (star merge/flow), nrw5_countermodel (full relation pruning), nrw2_entropy (age dichotomy); coordinator and independent audit. The receipts below involve the ORIGINAL marked pair, not replacement of a required contact by a path. They do not prove a joint AP law for that pair.

## 1. Exact original twin merge forbids cheap distinguishing covers

Let Q be a probability on arbitrary actual history records r, each containing a specified actual distinct pair x_r,y_r of ONE required sign, in disjoint fixed banks X,Y. Both endpoint marginals≤D m for actual D≥1, possibly depending on a measured grade. A splitter z is distinct from endpoints, with ORIGINAL adjacencies to x_r,y_r DIFFERENT. Define a_r=min(m_x,m_y).

For any physical deleted set Z, if surviving x,y in a given pair have no splitter outside Z, then they are genuinely true twins (equal closed neighborhood if red) or false twins (equal open neighborhood if blue) in G[V\Z]. For each fixed sign the respective relation is an equivalence. Therefore any same-sign star of such pairs lies within a pure homogeneous twin cell; every cross sign to all remaining actual labels is constant across that cell.

Suppose we partition actual V\Z into twin cells W_i each of old mass ≤3M, treating other labels as singleton. For each cell replace by any actual representative, assign total original cell mass and normalize by α=1−m(Z)>0, and choose new prices R_i^w equal the actual maximal OLD compatible w-rank on that cell. Both price systems are feasible because any actual compatible set of representatives can be replaced by old compatible maximizers simultaneously without a wrong cross sign. New sparse radius≤1/(pα), since old actual external rows≤1/p, cell mass≤3M≤1/p late. For cell prior μ_i,
 ln(R_i^u R_i^v)−E_{μ_i} ln(uv)≥H(μ_i).
Indeed for a homogeneous cell one rank is a max, the other a sum; log-sum gives entropy gain for the sum and the max dominates its mean log. Thus with d=m(Z), E=Σ_i m(W_i)H(μ_i), original Euler and entropy decomposition give genuine proper trial
 score≥eta+[ξ(d−π(Z))+(1−s)E]/α+t ln α.
On a proper surviving support score≤0 (if no merge/deletion, E=0). Using −α ln α≤d gives exact necessary
 **(1−s)E≤s m(Z)+ξπ(Z).** (282.6)
If Z=V, E=0 trivial. No reoptimized reference prices, no old row change, no independent outside witness assumption. Both ranks paid.

## 2. History-aware paid actual splitter flow

Set V0=s+ξp+2, s≤1/4 late, 0<ε<1, L1=32V0, L2=128D V0/ε. There exists genuine law Λ(r,z) of mass≥1−ε with
 **Λ_R≤Q, Λ_Z≤L2 m, Λ(r,z)≤L1 Q(r)m_z/a_r,** (282.7)
supported only on actual splitters of the specified original pair. All old history labels preserved by using r itself; any old input caps retained by marginal dominance. No claim Λ_{xy} is full AP if input itself is thin.

Proof: finite maxflow with row caps Q, column L2 m, entry L1 Q(r)m_z/a_r. If residual total δ>ε, set δ_r=Q(r)−rowflow>0 on deficient rows. Every legal splitter of such r lies in set Z0 of saturated columns (m(Z0)≤1/L2), or set Z_r of saturated entries (m(Z_r)≤a_r/L1 by row cap), since otherwise direct augmentation. Choose one direction of larger-mass endpoint as root, smaller-mass endpoint leaf, retaining ≥δ/2 residual mass, so orientation has roots in one bank and leaves other. Put f_r=δ_r/D on this selected direction, b=Σf_r≥ε/(2D); both endpoint marginals≤m.

Independently for each actual leaf y assign it to one history r with that leaf with probability f_r/m_y, or to none. Each real root x receives disjoint leaves of total old mass L_x, E L_x≤m_x, E L_x²≤2m_x E L_x (independence between different leaves and m_y≤m_x). As min(m,L)≥L−L²/(4m), expected B=Σ_x min(m_x,L_x)≥b/2. If L_x>2m_x select actual leaf subset in [m_x,2m_x] by greedy; preserves B, widths of resulting physical stars≤3M. Delete actual union Z=Z0∪⋃_{r assigned}Z_r (before any leaf trim). Its expected old mass≤1/L2+b/L1 because a_r=m_y. Removing Z from the disjoint stars reduces B by at most m(Z): delete a root and lose ≤its own mass, or delete leaves and lose ≤their actual total mass. Surviving root-leaf pairs have zero actual splitters in remaining graph, so twin-cell merge above is valid. For binary shares h, W h(m_x/W)≥2 ln2 min(m_x,L_x) by concavity; the full cell entropy is even larger. Apply (282.6) on each outcome, use π(Z)≤p m(Z), average:
 (1−s) ln2 b ≤(2ln2+s+ξp)(1/L2+b/L1)≤V0(1/L2+b/L1)≤3b/64.
Contradiction. Thus (282.7) proved.

Sharper logarithmic active budget: Dot2 CP11409 proved π(Z)≤d[1+(1+s/ξ)ln(1/d)] on real Z by old comparison. Consequently s d+ξπ(Z)≤t d(1+ln(1/d)). Jensen applies to this concave function, so the very same proof works with V0 replaced by V1=8+4t ln(128D/ε); choose L1=32V1 and L2=128D V1/ε. In fact mean d≤3b/(64V1)≤1, and
 t(1+ln(64V1/(3b)))≤t(1+ln(64/3)+ln V1+ln(2D/ε))≤V1
for t≤1/4, using ln V1≤V1/2, V1≥8. Then the RHS after moving the 2ln2 mean d term is at most (V1+2)3b/(64V1)<b/8. This retains arbitrary D, not a min-age assumption.

If additional forbidden literal histories F_r are to be avoided, include those actual labels in Z_r and common banned F in Z0. Expected union mass charged once is at most m(F)+Σ_r(f_r/a_r)m(F_r); the active term uses same real union and can use π analogously. If this measured expense is small on the b scale, enlarge constants and same proof. An arbitrary ancient named prior guard may cost more than a_r and is not automatically avoidable. On a given grade with min(m_x^s,m_y^s)∈(a/2,a], a measured AP conditional source gives D≤poly·a^-B; the theorem remains valid there, but column factor D and 1/a_r are not fixed atom-power factors by wishful substitution.

Scope test: component family of T copies of k disjoint P3 stars plus a disjoint K_{k,k}, uniform on n=5Tk actual labels, k=ceil exp((ln T)^3), p=5T. Old fixed-prior Nash optimum is explicit: P3 center u=3/n,v=1/3, leaves u=3/(2n),v=2/3; K_{k,k} each u=2/n,v=1/2 (stationarity by actual component/side compatible choices). Weak Q uniform on center–one-leaf edges has ordinary unary≤5m. Exactly one distinct splitter for each record, its other leaf. Thus (282.7) can have mass1 but any conditional AP splitter cap p^C Q(r)m_z^{1-Bs} has total ≤p^C n^{−1+Bs}. Choose s=1/ln T, ξ=1/√ln T; this is superpolynomially small, graph triangle-free fixed H, real tiny M. NOT original positive hard owner: uv=m violates K m^s and score≤0. It proves why 1/a_r cannot be removed solely from weak law+stationarity+degree/age.

## 3. Remove every easy-age LEGAL route, not just those used by a given weak law

For h distinct roles and actual tuple put A_i=ln(1/m_i), D_age=min_i A_i/(s Σ A_i). On D_age≤d fixed, any law with every omit-one face cap L product_{i≠j}m_i^{1-Bs} already has the FULL cap L product_i m_i^{1-(B+d)s} at those actual records (drop youngest slot j; A_j≤ds ΣA_i). Conversely on D_age≥d>B, sparsifying the entire proper-face law as in CP01 gives a supported extreme law with possible full AP mass at most h p^C M^{1-B/d}, no need dyadic factor-2 comparability: assign each record to unique physical face row j and exp(−A_j+BsΣA_i)≤M^{1-B/d}. Thus the information-theoretic age separation threshold is exact for proper-face data alone.

For two prescribed banks and all true legal sign pairs R, let κ_d be maximum flow with ONLY old input unary caps σ,τ across legal pairs D_age≤d (infinite arc caps). If κ_d≥p^-C for some fixed d,C, this already gives desired AP sublaw, no rank calculation needed. If κ_d is superpoly small, actual mincut removes physical rows X0 and columns Y0 with total σ(X0)+τ(Y0)=κ_d and eliminates EVERY separated legal pair. ANY old weak lawful law (not only the chosen maxflow) loses ≤κ_d. On a failing asymptotic sequence where every fixed d fails, diagonal choice d_n→∞ slowly (d_n≤1/√s) removes superpoly-small mass, leaving actual banks and near-full genuine weak law entirely within hard relative age regime, even under arbitrary new rerouting.

For h>2 with genuine fixed proper-face cap reference measures, exact finite packing over lawful separated tuples uses face slots as resources. Dual fractional cover has sum of h nonnegative face coefficients≥1 at every such legal tuple. Delete physical face slots with coefficient≥1/h; total reference-cap bill≤hκ_d and every separated legal tuple eliminated. Any old capped weak law loses at most hκ_d. No product of incompatible conditional distributions. This is finite history filtration, not proof original H-free optimizer forbids hard range.

**First open implication:** show no-original-AP on prescribed sign forces violation of FULL original global score in hard comparable/intermediate age regime, or derive an actual legal rerouting using the paid ORIGINAL pair splitters. These splitters can lie on outside label or wrong same-shore sign, so cannot be identified with the requested edge. No general NRW closure, no Lean.
