# R67 — Fractional overlapping actual histories: original-rank group Hall
Root, Pin and independent Audit. PARTIAL. This removes disjointness of R66 group rows for normalized physical banks, without paying a physical atom twice in an original comparison.

## Hypotheses
Use the original owner, original m and exact no-contraction inequality R66.L: for disjoint actual surviving literal modules B'_i in V\F possessing local redistribution gap >g0, their total original mass is <= kappa m(F). In particular the original local gap test applies to each of the real groups below after any deletion of <= theta fraction of its mass (0<theta<=1/4), on the same stated parameter range as R66. For instance two designated relatively substantial banks and robustly cold normalized-m native law as in R66 §3 imply this robustness. No claim for arbitrary conditional priors unequal to normalized original m on B_i.

Take FINITELY MANY actual groups B_i (arbitrary overlap, even repeated), r_i=m(B_i)>0, row demands d_i=lambda_i r_i with 0<=lambda_i<=1 and pointwise original fractional load ell(z)=sum_i lambda_i 1_{B_i}(z)<=1. (For actual history law with conditional prior exactly m_{B_i} and global unary dominated by m, lambda_i=history mass/r_i.) Let D_i be actual exterior mixed labels, z outside B_i having both literal signs to actual members of B_i. All B_i have the robust local gap above. Put K=1+1/theta. Choose 0<alpha<=1 with A=1-alpha(K+kappa/2)>0.

## Exact theorem
There exists actual group-to-label flow of FULL demanded row masses d_i, supported only on i,z with z in D_i, with column capacities
 c_z = m_z [K ell(z)+kappa/alpha]/A,
and individual arc capacity
 c_iz = lambda_i m_z (K alpha+kappa)/A.
No sum of local objectives on overlapping supports is invoked. For alpha=1/[4(K+kappa)] we have A>=3/4. Thus arc coefficient and membership column coefficient are controlled by theta and kappa, which do not depend on age, number of rows or overlap multiplicity. Exterior part of the column budget is absolute on original m, not relative to arbitrarily small total requested mass. No sign-specific physical placement follows automatically.

## Proof
For arbitrary row subset P and actual label subset F, set
 D=sum_{i in P} d_i,
 M=sum_{i in P} lambda_i m(B_i intersect F)=integral_F ell_P dm,
 C=sum_{i in P} lambda_i m(D_i minus F).
Independently mark each i in P with artificial probability alpha lambda_i; this is merely randomization over actual comparison trials, not independence of physical sign laws. Let O be actual labels outside F belonging to at least two marked B_i, and Z union of D_i minus F over marked i. Delete the actual union F'=F union O union Z from original carrier.

Let t_z be number of marked groups containing z. Then E t_z=alpha ell_P(z), E t_z(t_z-1)<=alpha^2 ell_P(z)^2. Since ell_P<=1, E m(O)<=alpha^2 D/2, E sum_marked m(B_i intersect O)<=alpha^2 D. Also E m(Z)<=alpha C. For Z intersect marked B_i, the event of marking i and j factorizes when z in B_i and z in D_j: i != j because D_i is EXTERIOR. Union bound gives E sum_marked m(B_i intersect Z)<=alpha^2 integral ell_P(z) [sum_{j in P}lambda_j 1_{D_j minus F}(z)]dm<=alpha^2 C. Finally E sum_marked m(B_i intersect F)=alpha M. No replacement of actual union cost by an unsupported independence assumption.

Cancel each marked group whose deleted mass exceeds theta r_i. Its entire mass <= its deleted mass/theta; thus retained active mass is at least total marked row group mass minus K times total marked counted deletion (some loss counted twice, harmless lower bound). Its expectation is >=alpha[D-K M-K alpha(D+C)]. The surviving marked groups B'_i=B_i minus F' are disjoint by O, retain their robust gap by threshold, and are literal modules in the actual G[V minus F']: every label outside original B_i mixed to B_i was deleted in F or Z, and B_i members removed by F' are physically absent. Canceling a group does not remove any extra labels or invalidate the other modules. R66.L applies pointwise on the actual original deletion and disjoint actual groups; if none survive the inequality is trivial. Hence
 alpha[D-K M-K alpha(D+C)] <= kappa E m(F') <= kappa[m(F)+alpha C+alpha^2 D/2].
Consequently
 A D <= K M+(kappa/alpha)m(F)+(K alpha+kappa) C.
Since M<=integral_F ell dm, this is precisely D <= sum_{z in F}c_z + sum_{i in P,z notin F,z in D_i} c_iz. The finite actual maxflow-mincut theorem yields full row demand. Every capacity uses old original labels and m; an original comparison is always one true deleted union and disjoint physical modules. This proves the claimed overlap-safe Hall certificate.

## Marginal and localization boundaries
Dividing a row by d_i gives a conditional arc bound <= (K alpha+kappa)m_z/(A r_i) (when d_i>0). On a true assigned-history tag, old marginal is preserved by attaching this actual conditional law. The column bound bills membership according to aggregate true original fractional load, with no age or row count factor. A normalized history prior m_{B_i} naturally meets the load condition when its aggregate old unary is dominated by m; arbitrary diffuse conditional priors may instead need a genuine comparable-stock decomposition. A mixed exterior label can distinguish an atypical pair, may be foreign to the prescribed cofiber, or have the wrong direct contact. Neither the overlap Hall proof nor the row cap resolves that localization. General EH OPEN.
