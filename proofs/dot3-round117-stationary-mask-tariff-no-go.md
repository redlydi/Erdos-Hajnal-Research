# Round 117 — Stationarity rules out the marginal-mask tariff gate on all hard fine grades

**PARTIAL / Narrow-role width OPEN.** A stronger obstruction than R114: its possible high-active-receiver escape for the **R113 marginal mask tariff criterion** was due to using a uniform minimum age and forgetting the pointwise upper bound on the ORIGINAL stationary field. Combining stationarity, the old price cap and R114's exact Hall payment rules out *every polynomial positive bound from the R113 variable criterion* on hard fine banks, including arbitrarily disparate atom ages and arbitrarily high original activity. The result extends beyond panel masks to any gate based only on independent marginal selection probabilities. It identifies exactly the strong negative dependence that a different mask-based argument must use. This is a rigorous no-go result for a sufficient criterion, not a counterexample to narrow-role width or general EH. Further attempts should not try to force this criterion universally.

Synced HEADs, all other branches unchanged: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 c3f18ed765faf49ea43ef6bfe67bc668283ec009, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: full original stationarity, R114.2 exact occupancy Hall on actual banks, R113.6 variable native gate. No new agents or Lean.

## 1. Pointwise stationary tariff lower bound (no activity bound)

Use the original owner m,u,v,p,s,xi, eta>0 and original R, pi=mR. Set
    B0=xi(log p+1)-eta,
so that for L_z=log(1/m_z),
    log(u_z v_z)=-s L_z-B0+xi R_z.
Both original rank prices are individually <=1, hence
    xi R_z<=s L_z+B0.                                      (117.1)
This upper bound is pointwise and does not transfer a degree or rank to a different owner. Assume 0<s<=1/2.

Fix any actual disjoint X,Y and source stock B subset X; all participating labels in B union Y have m_z<=a. There need NOT be a lower bound on any atom. Write L_min=log(1/a), required sign e, compatible price w (v for positive, u for negative), other price w_e. Use R113's actual representative masses c_z>=m_z (singleton unmasked mass included), L=sum_z m_z log(c_z/m_z), S>=sL. For a fixed tariff cutoff A>=1 define C(A) to consist of actual labels z in B union Y with
    c_z>=u_z v_z/A.
Only the original labels and scalar trial masses enter this definition.

**Lemma 117.1.** Suppose
    s[(1-s)L_min-B0-log A]>=1/2,
    s L_min>=B0+2s log A+s.                                (117.2)
Then at every z in C(A) both
    s log(c_z/m_z)>=1/2,
    s log(c_z/m_z)>=(s+xi R_z)/2.                          (117.3)

Proof. The first lower bound follows from the actual stationary identity:
    s log(c_z/m_z)
      >= s[(1-s)L_z-B0-log A]+s xi R_z.
Use R_z>=0. For the second, subtract (s+xi R_z)/2 from this lower bound. The coefficient of xi R_z is s-1/2<=0, so use its genuine UPPER bound (117.1) to obtain the lower bound
    (s L_z-B0-2s log A-s)/2 >=0.
All age estimates use L_z>=L_min, never a comparability of ages. QED.

Thus in the hard regime the local mask entropy per old atom pays a constant fraction of its ENTIRE old active tariff as well as a constant fraction of any unit old source rank deficit. This is the step missing from R114. It eliminates the supposed escape through arbitrarily fine, highly active receivers.

## 2. A cutoff bound on all low-tariff SOURCE rows

For each real legal pair (x,z) with x in B and z in Y, the marginal mask pair tariff of R113 is
    M_xz=max(w_e(x),w_e(z))*min(w_z/c_z,w_x/c_x).
Put A_x=max(1,max_{legal z in Y} M_xz), empty maximum zero, and actual outside-rank gap k_x=1-a_{x,e} in [0,1), using R114's true maximum compatible old packet excluding Y and containing x. Let B_A={x in B:A_x<=A}.

Every legal pair from B_A has at least one endpoint j in C(A), since M_xz<=A gives
    c_j>=w_j max(w_e(x),w_e(z))/A>=u_j v_j/A.
Hence ALL eligible receivers of B_A minus C(A) lie in C(A) intersect Y. R114's actual Hall inequality, and -log(1-k)>=k, give
    sum_{x in B_A minus C(A)} m_x k_x <= b(C(A) intersect Y),
where b_z=s m_z+xi pi_z. Add the source contribution of B_A intersect C(A). By (117.3), k_x<=1, and the original disjointness of B,Y, the two costs on these real disjoint subsets are bounded by 2sL in total.

**Theorem 117.2 (variable occupancy tariff obstruction).** Under (117.2),
    sum_{x in B:A_x<=A} m_x k_x <= 2 s L <= 2 S.            (117.4)
This holds for any original masks of R113 irrespective of their actual representative width or row-tail, since only their entropy cost and the scalar tariff formula are used. No assumption of uniform kappa or bounded R was made. It uses full original proper comparisons through R114, not merely rank floors on tiny stocks.

## 3. No polynomial return from the entire R113 variable sufficient bound

Recall R113.6 for any q in (0,1], f_x=1_B(x)(k_x-q)_+/A_x. Put
    F0=max_x f_x, E0=sum_x m_x f_x.
That theorem lower-bounds the actual native mass n by the positive part of
    V=E0 - sqrt(8 S sum m_x f_x^2)-2 beta E0-3 S F0/q
divided by 2 D_X D_Y. This is a proven sufficient lower bound; the following is a LIMIT on what it can certify.

On rows A_x<=A with f_x>0, k_x>q and f_x<=F0*k_x/q. Theorem117.2 therefore bounds their whole contribution to E0 by 2 S F0/q. On all other rows A_x>A, f_x<=1/A and their original mass <=1. Consequently
    E0 <= 2 S F0/q+1/A,
    [V]_+ <= [1/A-S F0/q]_+ <= 1/A.                       (117.5)
This holds also when F0=0 or S=0. It is not merely the failure of one successful-looking choice of q or a uniform tariff: it covers the actual grade-sensitive full variable lower bound of R113.

**Corollary 117.3 (hard-scale no-go).** Along any hard sequence p->infinity, s->0, xi->0, a<=p^{-(1-o(1))/s}, eta>0, for every fixed D,E>=0 take A=p^D a^{-E s}. Conditions (117.2) hold eventually. Indeed s L_min>= (1-o(1))log p, B0<=xi(log p+1)=o(s L_min), and s log A=s D log p+E s^2 L_min=o(s L_min). Both inequalities follow with a positive margin for sufficiently large p. By (117.5), the certified R113 positive numerator is at most p^{-D} a^{E s} for every such fixed D,E, uniformly for all actual masks and q.

It follows that the whole direct marginal-mask bound of R113 CANNOT yield a fixed-power native receipt at this hard scale (in p, or in a grade-dependent density polynomially bounded by p^C a^{-C' s}). This does NOT upper-bound the true native optimum n; the latter might be large for entirely different reasons. The failure is the *certificate* being too expensive even with exact original full optimizer comparisons. It does not assert existence of a counterexample hard optimizer for any fixed H.

## 4. General sparse masks and the exact missing negative dependence

The pointwise proof did not really require panels. Let rho be any unbiased random nonnegative physical prior E rho_z=m_z, with retention probability h_z=Pr(rho_z>0)>0. If using the R108 near-saturated clipping lemma, also impose its usual nonzero multiplier>=1 and actual radius/deletion budget. Put effective c_z=m_z/h_z. Jensen's inequality under the real event rho_z>0 gives
    E[rho_z log(rho_z/m_z)] >= m_z log(1/h_z),
so mask entropy L dominates sum m_z log(c_z/m_z). Thus all of (117.1)--(117.5) holds for a gate using the **marginal** tariff M from these c_z. For example independent Bernoulli thinning pays exactly that expected entropy at constant positive retained masses. The usual conditional cap on an old packet gives Q_xz<=2w_z E[rho_x 1_{rho_z>0}], which reduces to the marginal tariff if these selections are independent, or if one merely uses their product as an upper bound.

For general actual masks define the more informative directed conditional retention
    h_{z|x}=E[rho_x 1_{rho_z>0}]/m_x .
The actual conditional packet cap uses the ARCED tariff
    M^act_xz=max(w_e(x),w_e(z))
                 *min(w_z h_{z|x}/m_z, w_x h_{x|z}/m_x).
A bound h_{z|x}>=delta h_z (and reverse) on a given pair implies M^act_xz>=delta M_xz. Thus a mask gate with no more than polynomial loss of retention relative to marginals is also subject to (117.4) on rows with all actual tariffs polynomially bounded: use cutoff A/delta. More pronounced dependence is required to evade the obstruction.

Here is a precise strong necessary depletion under any feasible cheap uniform actual tariff scheme. Assume (117.2), B mass c, k_x>=kappa>0 on B, S>=sL and S<=kappa c/1024, M^act_xz<=A for every true legal B--Y pair. Define the actual moderately coarsened set
    C_half={z in B union Y: log(c_z/m_z)>=
                         (1/2) log(u_z v_z/(A m_z))}.
The threshold on the right is strictly positive by the first condition of (117.2) and R_z>=0. For z in C_half, the proof of (117.3) gives
    s log(c_z/m_z)>=1/4,
    s log(c_z/m_z)>=(s+xi R_z)/4.
Use R114's exact Hall transport from original demand m_x k_x (this is at most its log demand), receiver capacities b_z. Source mass charged at C_half intersect B is <=4sL on that source piece; received mass at C_half intersect Y is <=4sL on that separate receiver piece. In total at most 4S of the real flow touches either part. Thus at least
    sum_{x in B}m_x k_x-4S >= (1-1/256)kappa c
of actual demand crosses pairs with BOTH endpoints outside C_half.

For each such pair, M^act_xz<=A forces at least one of its two directed conditional retentions, toward some endpoint j from the opposite endpoint i, to satisfy
    h_{j|i}/h_j <= A c_j/(u_j v_j)
                < sqrt(A m_j/(u_j v_j))
                <= sqrt(A/K) m_j^{(1-s)/2},
where K=e^{-xi}p^{-xi} is the hard singleton floor constant. The strict middle inequality is exactly j outside C_half. If h_{j|i}=0 the conclusion holds literally. With A=p^D a^{-Es} this depletion is superpolynomial in the hard fine scales: it is bounded by sqrt(A/K) a^{(1-s)/2}, and its log is -(1/2-o(1))L_min as s,xi->0. All the above is on actual required-sign pairs of the R114 old flow, not on independent alternative vertices. It identifies a genuine alternative program: build a strongly anticorrelated mask on the actual cold required cut, rather than pay for masking both endpoint ages through independent marginal entropy. Bounded actual-degree masks from R108 illustrate the special case of zero co-selection, but arbitrary fixed H and the full optimizer have not been shown to give such a mask of acceptable entropy and original radius.

## 5. Audit and first remaining implication

Finite deterministic JS checks: 19,348 valid random stationary scalar/price tariff cases satisfying the exact numeric gates (652 outside-gate cases skipped); 5,000 actual bipartite graph, weighted Hall-flow and cover checks and 5,000 variable-bound checks. The stationary inequalities, Hall and Jensen proofs are exact, not experimental claims; no new Lean or agent audit or existence claim for the hypothetical hard owner.

R114's high-activity interpretation is corrected: if one stays with R113's marginal mask tariff route, the full original stationary identity disallows the supposed high-activity escape on all hard fine grades, not just those of comparable ages or bounded R. The R115/R116 active row law remains valid as a DIFFERENT possible receipt mechanism, but is not a way to make the failed uniform R113 criterion affordable. The first remaining native gate G(C) from R62 is still open: use arbitrary fixed H and full original comparisons to force a genuinely paid required-sign arc on the specified cut; in mask approaches, prove actual strong conditional depletion at low entropy and old radius, or derive a strict score violation by another mechanism. Mandatory occupancy itself need not have substantial width and the last part only diagnoses the case in which it does. Narrow-role width OPEN; general EH OPEN.
