# Round 129 — Optimal physical component masks pay both compatible shore gaps at the exact cut-entropy rate

**PARTIAL / Narrow-role width OPEN.** R128 defeats the conversion of an old-price multicontact receipt into native width. Instead of that conversion, the full original comparison directly excludes a class of separated cold obstructions even with full trace span and many contacts. The new test pays BOTH actual shore gaps simultaneously, using independent small physical components and the optimum weighted independent-support entropy within each component. It does not impose a common atom grade, a one-contact hypothesis, or bounded component cardinality. The threshold is improved from the R123 individual price scale s to the cut-entropy scale at most (log 2)s. It does not force any such gaps or separator for arbitrary H.

Synced HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 7f63789b574fb7409f514aaaf073bc32ac4fbdeb, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R114 actual rank upgrades, R118 conditional row-deletion ledger, R119 source-group masks, R120 global two-bank mask and R126–128 small physical components. No new agents or Lean.

## 1. Optimal actual independent masks

Use one full original optimizer, original probability m>0, feasible original homogeneous prices u,v, eta>0, s,xi>0, t=s+xi<=1, y=1/p, sparse orientation with true atom/open row mass <=y, and original stationary field R=pi/m, E_m R=1. The original score and stationarity are
    eta = s H(m)+E_m log(uv)+xi log p,
    log(uv)=s log m+eta-xi(log p+1)+xi R.
Every actual induced proper support at all priors and feasible prices has score <=0; full score <=eta. These are precisely the old full-optimizer hypotheses, not a local optimum.

Fix two actual nonempty disjoint banks X,Y and required sign e (0 or 1). Let w=u for e=0 and w=v for e=1, the compatible old rank price. Let F be ANY fixed real deleted stock. On B=(X union Y) minus F take the literal bipartite graph E of required-sign cross incidences. Use its actual connected components C_i (isolates included), or any partition into nonempty cells such that no required-sign cross incidence runs between distinct cells. Put c_i=m(C_i), b=max c_i, c=m(B)>0. No condition on the actual graph edges inside a shore is imposed. All legal labels retain their literal physical identity.

A mask inside C_i is an independent set in the bipartite CONFLICT graph E[C_i], not necessarily homogeneous in the original graph G. Let P_i be a maximizer of
    sum_{z in C_i} m_z log P_z
over the convex hull of indicators of independent sets of this actual E[C_i]. All coordinates of P_i are positive (singleton masks give a positive feasible vector; m_z>0). Denote the optimal nonnegative mask entropy
    E_i = sum_{z in C_i} m_z log(1/P_z).
This optimization is ONLY of the physical mask, not a new optimum of old homogeneous prices or a new original owner.

**Lemma 129.1.** There is an actual independent-mask law I_i whose inclusion probabilities are P_i and for every outcome of positive probability
    sum_{z in I_i} m_z/P_z = c_i.                       (129.1)
The original-mass-rescaled mask rho_z=m_z/P_z for z in I_i and zero otherwise is therefore unbiased and preserves total cell mass exactly. The entropy cost satisfies
    E_i <= c_i h(m(C_i intersect X)/c_i),               (129.2)
where h(q)=-q log q-(1-q)log(1-q) with zero terms interpreted continuously (in particular E_i=0 on an isolate).

Proof. The optimum first-order condition against each feasible indicator 1_I is
    sum_{z in I} m_z/P_z <= sum_z m_z=c_i.
Represent P_i as a convex combination of actual independent-set indicators, which exists by its definition. The expectation of the left side in that representation is c_i, so every positive atom is an equality. For (129.2), the two real shores are independent in E; take them with probabilities proportional to their original masses. This gives a feasible vector of the indicated binary entropy, treating an empty shore as never selected. Optimality can only reduce the entropy. QED.

Choose I_i INDEPENDENTLY across the disjoint real cells, and use the rescaled rho as above on each cell, unchanged m elsewhere including F. This is a true probability rho for EVERY outcome, E rho=m. Every nonzero rho_z>=m_z. No required-sign pair of B is co-selected, not because of independence of endpoints but because no conflict spans cells and each I_i is independent in its actual conflict graph. In each outcome delete F and all zero-mass labels.

## 2. Radius test uniform in cardinality, atom age, and mask probability

For any actual old binary atom/open row ell let U=E_rho ell. It is the unchanged exterior sum plus independent random cell contributions in [0,c_i] with true mean sum_{z in C_i}m_z ell(z). Hence E U<=y and sum of cell variances <= b y (for Z in [0,b], E Z^2<=b E Z). Fix an actual label j of positive retention probability. If j lies in B, condition on its entire realized cell mask containing j; all other cell laws are unchanged, and the upward shift of U's conditional mean is <=b. If j lies outside B, nothing is conditioned. Thus for 0<delta<=1, b<=delta y/2, standard Bernstein's inequality gives, uniformly under this conditioning,
    Pr(U>(1+delta)y | j retained) <= beta,
    beta=exp[-delta^2 y/(16b)].                       (129.3)
Indeed the deviation above the shifted mean is >=delta y/2, increments have magnitude <=b, sum of variances <=by, and the bound exp[-d^2/(2(by+bd/3))] at d=delta y/2 is at most the stated beta. This is the same bounded-increment exponential argument as R118. Conditioning on the full cell mask and then averaging is legitimate; the other cells remain independent. No lower bound on P_z or ratio of physical atoms is needed.

Now also delete EACH actual retained center whose old atom row or chosen sparse open row exceeds the raw cap (1+delta)y. Denote the final actual support A and raw mass r=rho(A). Actual retained radius <=(1+delta)y/r if r>0, since deleted columns are nonnegative. By (129.3), the probability of either failure conditional on retention is <=2beta, and raw mass of retained j always equals m_j/P_j (or unchanged m_j outside B). Therefore expected removed raw mass d=E rho(V minus A) and active mass d_R=E sum_{z outside A}rho_z R_z obey
    d <= m(F)+2beta,    d_R <= pi(F)+2beta.             (129.4)
There is no union bound over the number of labels or number of components.

## 3. Exact original-score bilateral inequality

For every z in B define its exact outside-compatible maximum
    a_z = max{ w(J): z in J, J original w-homogeneous,
                         J disjoint from the ENTIRE opposite original bank}.
Here the opposite bank is Y if z in X and X if z in Y. Put k_z=1-a_z and G_B=sum_{z in B}m_z[-log a_z]. The singleton packet ensures a_z>0, and a_z<=1. A retained z cannot lie in any compatible packet with a vertex of the opposite original bank: every genuine required-sign neighbor there either lies in F or is not in the same independent-mask support. The assertion includes all original remaining opposite labels, not just selected witnesses. Thus its true maximum compatible old packet weight on A through z is <=a_z.

For each original price q in {u,v}, at each retained physical label define R_A^q(z)=max{q(J): z in J subset A, J actual q-homogeneous}, and q'_z=q_z/R_A^q(z). Both price vectors are actually feasible on G[A]: for any nonempty homogeneous packet J subset A, each R_A^q(z)>=q(J)>0 for z in J, so sum_J q'_z<=1. They are true retained prices, no hypothesized rank inheritance for a changed prior. Let
    G_rho=sum_{z in A}rho_z log(u'_z v'_z/(u_z v_z)).
The two original prices can be upgraded simultaneously, and the compatible upgrade alone gives
    E G_rho >= (1-2beta)G_B.
This counts all sources AND receivers at once, by their own original weighted label, no separate charges for shared components.

Let chi=1 if F is nonempty or E has any edge, and chi=0 otherwise. When chi=1 every nonempty actual retained support is proper, since F is deleted or each independent support misses at least one endpoint of an actual conflict edge. Insert the upgraded prices and actual normalized rho|A/r into the original score and stationarity. For r>0, the retained score is <= (1-chi)eta, so substitution gives
    G_rho + chi r eta <= s sum_A rho_z log(rho_z/m_z)
            -xi sum_A rho_z(R_z-1) -t r log r
            +xi r log(1+delta).
For r=0 all terms have continuous zero interpretation. Expected entropy sum is <=sum_i E_i because all nonzero multipliers >=1. By unbiasedness, E[-sum_A rho(R-1)]=d_R-d. Also -r log r<=1-r and r<=1. Taking expectations, the xi d terms cancel identically. Hence

**Theorem 129.2 (optimal component cut-entropy invoice).**
    (1-2beta) G_B + chi eta [1-m(F)-2beta]_+
       <= s sum_i E_i + s m(F)+xi pi(F)
                   +2beta(s+xi)+xi log(1+delta).         (129.5)

In particular sum_i E_i can be replaced by sum_i c_i h(m(C_i intersect X)/c_i) <=c log 2. This is one actual original score comparison, not adding incompatible separate local gains. R120's single bank-wide mask can incur macroscopic radius variation and forces a conditional separating row law; here the small real components give the unconditional original radius control (129.3), while the exact optimum within a cell can reduce even its binary entropy charge. Unlike R126/127, no count of contacts per packet, linear packet trace relation, or measured imbalance is used.

The entropy optimization may genuinely improve the binary bound. Take a real four-label path in the conflict cut, X={0,1}, Y={2,3}, conflict edges 02,12,13, original cell masses (0.4,0.1,0.1,0.4)c_i. Choose actual independent sets {0,1},{2,3},{0,3} with probabilities 1/5,1/5,3/5. Then P=(4/5,1/5,1/5,4/5). Every chosen set has rescaled mass c_i, and every independent set has rescaled mass <=c_i because every label now has mass c_i/2 and independence number is 2. The first-order concavity condition proves optimality. Entropy per c_i is h(1/5) < log 2 although the two original shores have equal mass. Nonedge and edge incidences in G outside this literal cut are unrestricted.

## 4. Hard-scale consequence: a genuine strict comparison for full-span multicontact cuts

Consider the hard scales s,xi->0, p>=2, maximum original atom a<=p^{-(1-o(1))/s}, and assume actual retained cut has c>=p^{-A}a^{Bs} for fixed A,B; real separator F has old deletion tariff s m(F)+xi pi(F)<=a^gamma' for some fixed gamma'>0; every actual remaining cross component has mass <=a^gamma for some fixed gamma>0. These are measured cut conditions, not claims forced by arbitrary fixed H. Use b=max actual component mass, delta=sqrt(32 b p log(1/b)) and beta=b^2. The conditions of (129.3) hold eventually since bp->0. All row/deletion error terms in (129.5) are o(sc): indeed p<=a^{-o(1)}, s^{-1}=a^{-o(1)} from the stated hard scaling, and b<=a^gamma with b log(1/b) monotone for sufficiently small b. Also c>=a^{o(1)} in the sense c>=a^{epsilon} eventually for each fixed epsilon>0. The left coefficient 1-2beta tends to one. Dropping the nonnegative proper-rebate term yields the necessary inequality
    (1/c) sum_{z in B}m_z[-log(1-k_z)]
        <= s (sum_i E_i/c)+o(s) <= (log 2+o(1))s.       (129.6)
Thus even a full-span multicontact obstruction with no one-contact restriction contradicts full optimization if its actual bilateral average gap exceeds (log 2+epsilon)s for ANY fixed epsilon>0. In particular if all its real labels have k_z >=(log 2+epsilon)s, there is a strict original-score violation for all sufficiently hard parameters under the stated component/separator tests. This is stronger at the relative gap scale than merely excluding a gap greater than (1+epsilon)s using R123's high-price tail. If gaps are lower, the exact entropy expression rather than log 2 is the correct threshold. The inequality includes the positive proper rebate if large enough to help; it is not accumulated over different owners.

Fixed bounded treewidth or literal bounded-size components yield the requisite small component condition when their actual separator price is sufficiently small (R126). A native-cold cut need not have this structure, and it need not have comparable bilateral occupancy at all. In particular the R128 constant gap family violates full comparison (129.6) by a large amount, consistent with its explicit failure of the hard floor and positive full score; no counterexample to full EH is claimed. This argument also allows the putative R128-style gap to be scaled down to near s before contradiction, rather than relying on its constant large prices. We have not proved elimination of every smaller-gap or unseparated structure.

## 5. Audit and first remaining implication

Independent internal proof audit: the only auxiliary optimum is the local independent-mask probability vector, whose exact original mass & feasibility follow from the first-order condition in Lemma 129.1. Independent component choices preserve the entire original prior in expectation and total mass in each outcome, irrespective of individual retention probabilities. Conditional row tail conditions on one actual full component rather than falsely conditioning independent endpoints. Raw deletion active field is the OLD pi; actual homogeneous-upgrade feasibility holds packetwise for both prices. Opposite-bank exclusion uses all real required-sign edges and includes originally deleted F labels. Proper comparison is invoked only when every nonempty retained support is genuinely proper. No graph modified, no new owner.

Deterministic JS audit on 200 actual four-label cut path fixtures with varying supported independent-mask probabilities (additional arbitrary actual graph incidences on six labels): 600 physical conflict-independence checks, 800 unbiased label marginals, 600 constant cell mass checks, 3,200 actual binary row mean/variance checks, 200 entropy comparisons, 4,365 retained feasible compatible-packet sums, 1,200 literal outside-compatible gap comparisons. The proof holds for arbitrary finite cells by the stated entropy optimum and exact score algebra, not by extrapolating these checks. No independent new worker or Lean.

**First remaining implication:** from a true weak required-sign law on the two prescribed cofibers of an arbitrary fixed-H hard optimizer, force polynomial native pair mass (R62 G(C) or R78 weaker gate) or an actual low-cost component partition with bilateral compatible rank demand beating its original-mask entropy and deletion/radius bill (129.5), or another strict original comparison. Neither sufficient occupancy nor small-component separation follows from the hypotheses established so far. Narrow-role width OPEN; general EH OPEN.
