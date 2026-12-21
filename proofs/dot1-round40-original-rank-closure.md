# Dot-1 Round 40 — Original-rank closure attempt

**PARTIAL.** No universal original-price contradiction, no universal fixed-bank strict overlap, and no full Erdős–Hajnal proof. This draft records proved statements on the actual owner as they are checked. All logarithms are natural. Original stable and clique prices and original conditional laws remain distinct from prices compared on proper induced restrictions.

## 1. The raw triangle information threshold cannot be beaten in the intended sparse regime

Let the physical owner have original probability mu with max_x mu(N(x))<=1/p. Two actual banks have masses z_i,z_j>0 and conditional old laws nu_i,nu_j. Let gamma be ANY nonzero true positive-edge subflow of mass m with unaries bounded by these two laws, and set Q=gamma/m. For every x in its first support,
```
 Q_Y(N(x)) <= nu_j(N(x))/m <= 1/(m p z_j).
```
Relative entropy of a probability supported on an event of Q_Y-mass d is at least log(1/d) (compare to Q_Y conditioned on that event). The actual conditional Q(Y|X=x) is so supported. Thus
```
 I_Q(X;Y) >= [log(m p max(z_i,z_j))]_+.
```
The second direction follows by the same argument with x,y reversed. This holds for every choice of original capped edge laws, no matter whether a true positive transversal triangle exists, and requires NO optimizer premise beyond ordinary degree. For z_i,z_j=p^(-o(1)) and m=1-o(1), even one positive edge law costs (1-o(1))log p, already exceeding the old three-pair no-triangle threshold of order log(1/delta)=o(log p) in the intended broad-stock regime. The old inequality is mathematically valid; what is refuted is beating that raw threshold by optimizing these positive choices. It is not a discriminating test at these scales.

An elementary normalization illustrates what any replacement has to exclude. For one correct-sign relation R of product mass d under Pi=nu_i x nu_j, every Q supported on R satisfies
```
 D(Q || Pi conditioned on R) = I_Q + D(Q_X||nu_i) + D(Q_Y||nu_j) + log d .
```
This follows by expanding the log and applying the chain rule with the actual Q-marginals. The subtraction is genuine, unlike subtracting an assumed entropy bound on the optimizer. On d-regular pair graphs the normalized uniform edge law may give zero residual despite global incompatibility of several edge laws. No implication from sums of these pair residuals to cyclic closure is used.

## 2. Original variational test with a single actual radius price

Let the original optimizer be exactly Astra33–35, including [Astra 56fa40b equation (2)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/56fa40b5868f6d734115c2f08eca4e3cd4695d16/proofs/astra-round35-strict-overlap-full-optimization.md), with active prior pi_i=p mu_i theta_i and positive parameters s,xi,eta. Fix a real proper set T. For a fixed sign sigma on T let A_l range over actual open neighborhoods in that sign intersected with T, and all singletons of T. Choose a>0, r=a/p. Take any two genuine feasible prices u',v' on this same T, not on independent imagined restrictions. Define
```
 f_i=log((u'_i v'_i)/(u_i v_i))+xi p theta_i .
```
They can, for example, be the actual two-sign combination of a smoothed stable covariance charge and a clique price certified by the nonexistence of a positive transversal; only both proved budgets matter. If ρ is an actual probability on T with ρ(A_l)<=r, its radius satisfies p y_T(ρ)<=a. The exact test (2) therefore gives
```
 sup_{ρ probability on T, ρ(A_l)<=r} [ E_ρ f - s D(ρ||mu) ]
       <= xi log a + xi - eta .
```
The left side has the exact physical dual
```
 inf_{λ_l>=0} [ r sum_l λ_l
    + s log sum_{i in T} mu_i exp((f_i-sum_{l:i in A_l}λ_l)/s) ].
```
For weak duality penalize each original linear row bound; the unrestricted probability optimum is the explicit finite Gibbs log-sum formula. If a strictly feasible probability exists, finite convex Lagrange duality gives equality (zero coordinates may be removed from the relative interior). In the general nonempty feasible case solve at r+h, h>0, where a feasible original vector is strictly feasible, and let h decrease to zero. Compactness and continuity of the primal objective yield convergence of the optimal values, and the original infimum is bounded by the inflated infima by nonnegativity of the multipliers. Thus equality holds even at radius ties, without assuming existence of a finite dual minimizer.

This says more than taking a maximum original row after an arbitrary cutoff. For any approximate minimizing old actual row prices with total R and slack eps, the SAME family of rows must satisfy, for every real S subset T on which f_i>=g,
```
 sum_l λ_l mu_S(A_l) >= g + r R + s log mu(S) - (xi log a+xi-eta+eps).
```
Indeed apply Jensen just on S inside the one dual log-sum. Thus every cold substock with sufficient gain is covered by one original row-price distribution in a quantified mass-weighted sense; conversely a feasible prior beating the displayed budget is a strict original-price contradiction. This is an exact simultaneous certificate, not an assertion that the prices are a cheap vertex cover or come from a single prescribed foreign arm. Radius control is on the physical candidate prior, including its largest atom, not on the unchanged broad carrier. In the hard branch one still has to force violation of this dual (or complete the placement); the test itself does not assert such a violation.
