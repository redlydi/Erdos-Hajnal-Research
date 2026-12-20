# Recursive restoration on the prime entropy owner: exact duals and the active debt

**General Erdős–Hajnal OPEN.** Use the actual prime entropy optimizer of [Dot-2 round 23](https://github.com/redlydi/Erdos-Hajnal-Research/blob/46f0cfe8f0f12342594e29e5d4a5c6a4fd8e958b/notes/dot2-round23-entropy-prime-cover-lift.md), not the cardinality or minimum-capacity gauge except where explicitly stated. All ranks in the construction below are the original physical u,v ranks. A new prior only appears on a literal smaller graph on actual representatives and must pay the displayed score.

## 1. Universal active deletion debt, without a 1/y loss

Work in the chosen sparse sign. Write μ for the physical measure, y its regularized OPEN cap, q,r,ζ for the score parameters, λ=r/ζ, s=r/q, ξ=ζ/q and t=s+ξ. Set π_θ(x)=μ_x θ_x/y for the optimum's fixed active-row mixture; this is a probability, not the matched stable/clique witness law (which remains μ). Stationarity gives
    R_x=r log(1/μ_x)+q log(u_xv_x)
       =log Ψ+ζ log y+ζ(θ_x/y−1).
For ANY actual T of μ-mass w>0, restrict the same u,v to μ_T without reoptimizing them. The proper-support score is ≤1, and its degree parameter y_T≤y/w. Thus
    0 ≥ log Ψ(T,μ_T)−log Ψ(G,μ)
      ≥ r log w+ζ(π_θ(T)/w−1)+ζ log(y/y_T)
      ≥ (r+ζ)log w+ζ(π_θ(T)/w−1).
Hence the actual universal bound
    π_θ(T) ≤ w[1+(1+λ)log(1/w)].                       (A)
At T=G use equality. There is no pointwise replacement of π_θ by μ. Applying layer cake and concavity gives the same bound on ∫f dπ_θ for any real 0≤f≤1, with w=∫f dμ. In particular every actual chosen-sign closed neighborhood costs O(log p/p) ACTIVE mass, uniformly over its real vertex. A mixture concentrated on a tiny part of the carrier cannot have arbitrary total active mass.

The complementary inequality is also useful:
\(\pi_\theta(T)\ge w+(1+\lambda)(1-w)\log(1-w)\ge (1+\lambda)w^2/2-\lambda w\).
Thus the real set where the active density θ/y is at most ε has μ-mass at most \(2(\varepsilon+\lambda)/(1+\lambda)\). In fact the support bound is sharper for the active row mixture itself. Set \(T=\{x:\theta_x=0\}\) of mass w and take the one-sided physical tangent \(h_x=\mu_x(w-1_T(x))\). Each positive-weight row of the KKT mixture is disjoint from T and hence attains the largest active directional slope wy. The first fixed-weight derivative is zero by this same mixture, so the one-sided second derivative must be nonpositive: \(\zeta w^2-rw(1-w)\le0\). Hence \(w\le\lambda/(1+\lambda)\). This is actual almost-full coverage of the original labels by the active donor law, not independence of active contacts of distinct roots.

For an actual deletion X of mass d, the old stationarity loss in the entropy numerator is bounded by ζ[π_θ(X)−d]/(1−d)≤ζ(1+λ)d log(1/d)/(1−d), in addition to the stated r log(1−d) normalization. This replaces the old crude ζd/[y(1−d)] bill. In the [R41 independent representative rounding](dot3-entropy-quotient-degree-round41.md) one can do even better: the same conditional uniform Bernstein bound on a high real quotient row integrates against BOTH original bank masses μ(B_i) and π_θ(B_i), fixed before representatives are chosen. Use Markov on their sum and discrepancy separately. Thus there is one literal quotient selection with both bad mass and bad active mass O(exp(−c ε² y/w_max)). The small-width threshold w_max≪y/log n is NOT needed. For a broad cover with fixed local degree gain and fixed ε, w_max≤c_0 y suffices for this component of the payment when c_0 is a sufficiently small fixed constant. Wrong-edge entropy must still be paid independently.

A useful second-order audit: for any signed tangent h on the actual labels (Σh_i=0) whose sum on every true active open row or tied singleton row is a common b, the same winning degree branch has y(μ+εh)=y+εb for sufficiently small |ε|. The unchanged u,v remain feasible. Taking the second derivative of the fixed-weight score along this physical prior variation gives
    (b/y)^2 ≤ λ Σ h_i²/μ_i.
For A the union of ALL active rows, take h_i=μ_i(1_A(i)−μ(A)); each row is contained in A and μ(row)=y. It follows that μ(A)≥1/(1+λ). After atoms are much smaller than y, this is coverage by actual maximum OPEN-degree rows. It is not a claim that those row centers themselves have large μ-mass. The associated projection onto the affine hull of row indicators is not a positive fractional cover; signed coefficients may be required.

## 2. Arbitrary mass reallocation: an exact entropy primal and convex dual

Let X be actually deleted. Partition the survivors into actual exact modules C_i of the induced residual (singletons allowed), with at least one contraction. Use one literal representative per C_i, giving actual quotient Q. No edits to old edge bits. Let w_i=μ(C_i), y_i its local degree with conditional original prior, and \bar θ_i=E_μ[θ|C_i]. Its genuine local ranks a_i,b_i are measured with original u,v. Exact module bits make these a,b feasible quotient weights: each quotient homogeneous set lifts with real witnesses from the disjoint cells. On proper C_i the original-weight restriction comparison gives
    q log(a_i b_i) ≥ log Ψ+ζ log y−ζ
                     +ζ(\bar θ_i/y−log y_i)+r log w_i.  (B)

For any proposed quotient degree cap Y, allow a NEW prior ν on the literal labels of Q with total 1, each atom ≤Y and each working-sign open row sum ≤Y. Denote this explicit polytope K(Y); the original u,v are not optimized again and no old floor is asserted on ν. Define
    a_i^* = ζ(\bar θ_i/y−log y_i),
    F(ν)=Σν_i a_i^*+r Σν_i log(w_i/ν_i).
Then exact lifting and (B) give the paid score comparison
    log Ψ(Q,ν)−log Ψ(G,μ) ≥ F(ν)−ζ+ζ log(y/Y).         (C)
Consequently any ν∈K(Y) with F(ν)≥ζ−ζ log(y/Y) gives a strict smaller-support contradiction, even if the old margin above 1 is infinitesimal. The cost term is r log(Σw)−r KL(ν||w/Σw); the active gain and true local-degree gain are the other two explicit terms. Taking the ordinary pushed prior ν_i=w_i/Σw recovers the active deletion bill; optimizing ν can move existing as well as deleted mass.

For nonempty K(Y) the EXACT dual of this certificate is
    sup_{ν∈K(Y)} F(ν)
    = inf_{l_j,g_i≥0} {
        Y(Σ_j l_j+Σ_i g_i)
        + r log Σ_i w_i exp[(a_i^*−g_i−Σ_{j∈N_Q(i)}l_j)/r]
      }.                                              (D)
Here l_j prices a true open row and g_i prices the atom cap. This follows by the entropy variational formula on the simplex and finite concave-program duality. If there is no strict feasibility at Y, use Y+ε: mix any feasible prior with a tiny uniform prior to obtain strict inequalities and full support. Values converge by compactness as ε↓0; for any dual candidate its objective at Y is ≤ its objective at Y+ε, giving the desired reverse inequality as well as weak duality. If K(Y) is empty, the linear packing dual from R41 applies before this optimization. At interior optimal ν with strict feasibility a Gibbs law realizes the displayed exponential coefficients after subtracting the active row and atom prices. This is a genuine simultaneous reconstruction payment. A dual failure does not by itself certify H.

## 3. Restricted nonnegative restoration: exact dual and a near-full counterexample

For comparison in the distinct R41 minimum-capacity gauge, suppose the same actual residual modules have positive raw capacities and pretrim masses w_i. Put cap C_i=min(y,(P_i^q/F_*)^{1/c}) as in R41, and assume C_i≥w_i. Set d_j=y−Σ_{i∈N_Q(j)}w_i (the actual open slack). To restore only by ADDING mass h_i≥0 to each current module requires Σh_i≥η=μ(X), Ah≤d, h_i≤C_i−w_i. Its dual certifies max added mass
    inf_{l,g≥0, g_i+Σ_{j∈N(i)}l_j≥1}
            [Σ_j l_j d_j + Σ_i g_i(C_i−w_i)].
If this is <η, it pays for covering every real index while concentrating on little old slack. In particular the slack d_j contains the true old row slack, the actual deleted neighbor mass, and the old internal open degree of the representative; all three weighted terms are individually <η. Averaging over deleted x gives one actual x with Σ_{j:r_j∼x}l_j<1. If arbitrary mass moves are allowed, these are not the right feasibility constraints: one can reduce an old mass. Failure of monotone restoration does not prove failure of the unrestricted (or entropy) test.

Explicit H-free fixture: let Q=P5 on labels 0,…,4, y=7/20, and all caps equal y. For any 0<δ<1/100 use the actual original survivor masses
    (0.30−δ, 0.175−δ/2, 0.05+δ, 0.175−δ/2, 0.30−δ).
The original graph adds one isolated label with mass 2δ; working open cap is exactly y. The three degree rows 1,2,3 sum to total new mass plus the mass at 2; retaining that mass ≥0.05+δ limits total to ≤1−δ, so nonnegative restoration is impossible. The explicit covering dual assigns price one to these three rows, no cap prices: its slack bill is δ<2δ. Unrestricted prior (0.30,0.175,0.05,0.175,0.30) is feasible at the SAME cap y. Repeat k anticomplete copies, scale their masses and y by 1/k, and replace every label by an actual equal independent atom blow-up as large as desired. All masses, modules, row certificates and μ_max≪y then have literal realizations, with deleted mass still arbitrarily small. For example these graphs omit C6 and the prism by prime substitution, and they omit any fixed connected prime H with more than five vertices. They do NOT satisfy the full entropy-optimizer rank floors at this scale. This is a guard against an inference from small mass loss, true components and spare capacity alone, not an EH counterexample.

**Unclosed:** force the score payment (C) under H-freeness or show that a bad dual in (D) has an actual typed extension. The dual identities only give true price concentration; they do not supply edges, a successful lift, or a modulus-independent bound. No Lean compilation.
