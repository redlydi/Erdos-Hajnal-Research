# Round 112 — A native cut gate from forced old rank occupancy and actual receiver masking

**PARTIAL / Narrow-role width OPEN.** R111 required actual full score/floor input rather than fixed-H/prime coding alone. This round uses the FULL original score via R108's actual receiver-cell masking to prove a new direct sufficient native-cap gate: if a broad real source stock has a measured old homogeneous rank deficit whenever the specified receiver bank is forbidden, an affordable independent coarsening of that receiver forces a true native pair on the SPECIFIED cut. The alternative form shows that a cold native cut under the same budgets yields paid near-saturated packets whose source incidences largely survive without ANY receiver labels. No weak pair law or exterior-decoder assumption is needed. The missing general implication is forcing the necessary old rank occupancy (or another contradiction when occupancy is avoidable).

HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 e4fa70d05df49f293b2362423e25bb30b13e4883, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Other three unchanged since R111. Use original R108.1/R108.3 actual reoptimization and conditional row tail; the prior hard singleton and exact comparison are always those of the original owner. No new agents or Lean run.

## 1. Forced occupancy is a genuine old rank measurement

Work with exactly the original full optimizer m,u,v,p,s,xi, eta>0 and original stationary R, pi=mR. Positive old prices <=1, t0=s+xi<=1, y=1/p, R_z<=p. The original chosen sparse radius branch has every true atom/open row mass<=y.

Fix GIVEN disjoint actual X,Y, nonempty, and required sign e (0 or 1). Let w be the old rank type COMPATIBLE with e (clique v for e=1, stable u for e=0), and w_e the other old price consumed by e (u for e=1, v for e=0). Denote by r_w(U) maximum actual old w-homogeneous weight on real U. Let sigma,tau be actual bank probabilities with
    m|X<=D_X sigma, m|Y<=D_Y tau, D_X,D_Y>=1.
The native optimum n on the prescribed cut has these two unaries and arc cap sigma_x tau_z/max(w_e(x),w_e(z)) on each actual required-sign pair.

For each x in X define its actual old outside rank
    R_out(x)=w_x+r_w({z in V minus (Y union {x}): G(x,z)=e}).
It is <=1 by adjoining x to any compatible homogeneous set. The gap condition R_out(x)<=1-kappa implies that EVERY actual old compatible packet J of weight >=1-q containing x must have w(J intersect Y)>=kappa-q. This is simply restricting J outside Y, never a conditional optimizer or an inference from nonemptiness of a cofiber. Fix a candidate stock B subset X of original mass c>0. We will not assume a gap until the final gate.

Write
    O_X=max_{x in B} w_x/m_x,    W=max_{z in Y} w_z,
where the first is true original odds for this compatible price, not assumed comparable across the banks. Parameters below are finite measured conditions and all dependencies explicit.

## 2. A small native cut gives a sparse REAL interface after a single mincut

Exact bipartite native maxflow/mincut supplies physical deleted stock F_X subset X and F_Y subset Y such that
    sigma(F_X)+tau(F_Y)+
        sum_{x in X minus F_X,z in Y minus F_Y : G(x,z)=e}
                   sigma_x tau_z/max(w_e(x),w_e(z))=n .
This is the standard source/arc/receiver cap cut; no nominal graph. Write Y'=Y minus F_Y. Since w_e<=1 and by old domination,
    m(F_X)<=D_X n, m(F_Y)<=D_Y n,
    sum_{x in X minus F_X,z in Y':G(x,z)=e} m_x m_z<=D_X D_Y n.
For any threshold h>0 define the actual source trim
    T={x in B minus F_X : m(Y' intersect N_e(x))<=h}.
Then
    m(T)>=c-D_X n-D_XD_Y n/h.                                (112.1)
The sign neighborhood here is measured on the genuine fixed receiver Y', not moved to a different convenient stock.

## 3. Affordably coarsen only the receiver, with pointwise old-price packet recovery

Choose b0>0 and 0<delta<=1 satisfying
    max_{z in Y} m_z<=b0/2,       m(Y)>=2b0,
    3b0<=delta y/2.
If D_Y n<=m(Y)/2, then m(Y')>=b0. Partition the ACTUAL Y' greedily into cells of mass c_i in [b0,3b0]: append each old label until mass reaches b0, then close; merge a final remainder <b0 into the preceding cell. Atoms <=b0/2 give the upper bound. This is a true physical partition within the required receiver; no graph module assertion is made.

Independently in each cell select one actual representative z with probability m_z/c_i and give it trial mass c_i. Other cell labels get trial mass zero; outside Y' keep m. Predelete the real stock F_Y. This is exactly R108's unbiased representative mask before deletion, uses true retained label choices, and raw mass is 1. The conditional row-tail beta of R108.3 is uniform with b<=3b0:
    beta=exp[-delta^2 y/(48 b0)].
For each true original row, conditional on any particular selected real label its failure probability <=beta; designate actual atom/open failures for real deletion. Hence deleted raw mass per label from row failures is <=2beta m_z, and old active deletion <=2beta. Fixed F_Y costs m(F_Y) in raw mass and pi(F_Y)<=p m(F_Y) in old activity. This is ONE actual deletion union, overcharging only once in the upper bound.

Let
    S0=s sum_{z in Y} m_z log(3b0/m_z)
             +xi log(1+delta)+4beta,
    S=S0+(t0+xi p) D_Y n.
The old entropy expense of the representative selection is <=sum_Y m_z log(3b0/m_z), which is nonnegative, and R108.1 bounds averaged one-rank log reoptimization gain by S. For 0<q<=1, the actual clipped old near-saturated packet law lambda from R108 therefore has every J in its own real retained support, w(J)>=1-q, label incidence<=2m, and, for the source T outside Y,
    E_lambda w(J intersect T) >= m(T)-sqrt(8S m(T))-2beta m(T)-3S/q.    (112.2)
The fixed deletion F_Y lies outside T. This is the LOCAL incidence bound of R108, not a global L1 approximation larger than the source width. Each conditional mask law is multiplied by its own r<=1 (raw total exactly1), so its probability mass is <=1 in every outcome. This property is essential below. Reoptimized prices at each retained graph are used only to sample genuine packets and clipped back to original w; no hard optimizer condition is transferred to that new graph.

## 4. True cut warmth from a receiver that is needed by old rank

Fix 0<kappa<=1, 0<q<=kappa/2. Take
    h=kappa b0/(8W).
For x in T, let Z_i be the actual independent representatives in Y'. Its entire AVAILABLE legal receiver weight in this mask, before optional row deletions, is
    L_x=sum_i w_{Z_i} 1_{G(x,Z_i)=e}.
Then E L_x<= (W/b0) m(Y' intersect N_e(x))<=kappa/8. Each independent summand belongs to [0,W]; its total variance <=W E L_x<=W kappa/8. Bernstein at deviation 3kappa/8 shows
    Pr(L_x>=kappa/2)<=exp[-kappa/(16W)].                        (112.3)
For example the usual bounded-variable exponent is at least 9kappa/(32W) at that deviation, so the stated bound is conservative. Actual subsequent deletions can only lower available receiver weight.

For any mask outcome and old compatible homogeneous J containing x, all vertices of J intersect Y are real compatible selected receivers in Y', and w(J intersect Y)<=L_x. Therefore the SAME packet law lambda, if we discard packets with w(J intersect Y)>=kappa/2, loses source-T incidence at most
    sum_{x in T}w_x Pr(L_x>=kappa/2)
     <= O_X m(T) exp[-kappa/(16W)].                           (112.4)
Indeed conditional law mass <=1 in each original mask; this is a labelwise expectation bound, not a union bound over the number of fine labels. We now have the following real alternative.

**Theorem 112.1 (cold-cut omission law).** Define
    n0=min( m(Y)/(2D_Y),
            c/[2D_X(1+D_Y/h)],
            q c/[1024 (t0+xi p)D_Y] ).
Suppose the finite measured conditions of section 3 hold and
    S0<=q c/1024,  beta<=1/16,
    O_X exp[-kappa/(16W)]<=1/4.                               (112.5)
If n<=n0, there is an actual paid sublaw supported on old compatible packets J' which omit ALL of Y, with
    w(J')>=1-q-kappa/2,
    E[w_z 1_{z in J'}]<=2m_z for all original labels,
    E w(J' intersect T) >= m(T)/4 >= c/8.                    (112.6)
In particular a genuinely broad set of the original source incidences is witnessed by nearly saturated actual packets without a receiver, despite the old cut being physically cold.

Proof. From (112.1), m(T)>=c/2, and S<=q c/512. The lower bound (112.2) is strictly greater than m(T)/2: dividing by m(T) the three debits are <=sqrt(16q/512)+2beta+6/512<1/2. Discard true packets with receiver weight>=kappa/2. By (112.4)-(112.5) this loses at most m(T)/4 of source incidence. Then delete the remaining actual Y-labels from the surviving packets, losing old w-weight <=kappa/2 per packet, preserving literal homogeneity and all source identities. All unaries remain paid. QED.

**Theorem 112.2 (direct native gate).** Under the same conditions, if every x in B has R_out(x)<=1-kappa then
    n>n0.                                                    (112.7)
Thus there is a strictly positive genuine native required-sign law on the SAME fixed banks with the explicit displayed mass bound. No assumed weak pair master, no common exterior or metric/affine decoder hypothesis is needed.
Proof. If n<=n0, use the law before the final Y deletion in Theorem 112.1. It has positive old incidence on T, consists of packets of weight>=1-q using receiver weight STRICTLY less than kappa/2. But by the forced occupancy gap every such packet containing any x in T subset B needs receiver weight >=kappa-q>=kappa/2. Impossible. The strict lower bound on n follows, and finite native maxflow attains its optimum. QED.

The result can also be expressed as a necessary condition when the native cut is cold: there is a true old paid near-saturated omission law on a broad sector of the pinned X, not simply a set of wrong-sign testers on an exterior. If forced occupancy fails, this alternative is a genuine obstruction to that proof strategy, not an actual counterexample to EH.

## 5. Quantitative limits, fixed-H use, and audit

No cardinal-count factor appears in (112.2)-(112.4); the price tail O_X exp(-kappa/(16W)) is measured on the true old odds. The theorem may be effective at deep grades when receiver old prices are very small compared with the necessary old rank occupancy kappa, and its actual width and weighted entropy allow profitable masking. But neither W small enough nor the old entropy budget S0<=q c/1024 is inherited from mere joint marginal width. For supertiny atoms, choosing b0 large enough for native scale can make s sum_Y m_z log(3b0/m_z) large; the displayed measured budget is not suppressed or replaced by a count of cells. If Y has arbitrary larger atoms, the proposed partition may be unavailable. These are explicit limits, rather than a proof that all old cofibers satisfy the gate.

R111's actual high-order code models encode balance using external homogeneous groups; their full positive hard optimizer already fails. The present theorem attacks a different implication using the genuine full comparison to force paid omissions or an actual native receipt. It does NOT prove that fixed H makes the receiver mandatory for some old stock, or that omission on both rank types forces a strict old-score violation. In particular a broad weak matching can have actual near-saturated packets omitting the partner bank, as earlier fixtures illustrate. A new arbitrary-H argument must eliminate that rank-avoidability alternative, or circumvent it by another physical replay mechanism.

Finite deterministic JS checks: 300 actual greedy cell partitions; 600 actual representative mean/degree comparisons; 114 exhaustive independent-representative tail checks in the measured small-mean regime; 7,490 actual homogeneous-set outside-rank comparisons in random small graphs; 300 numerical local-incidence budget tests. Standard finite bipartite mincut used in proof, not a result inferred from finite experiments. No Lean certificate or existence claim for a hard optimizer.

First open implication after this round: in the general fixed-H full original optimizer, force a source stock with the measured old outside gap and affordable receiver budget of (112.5), or show that the genuine near-saturated omission law (112.6) leads to strict old-score gain or native replay on the still unchanged banks. Narrow-role width OPEN; general EH OPEN.
