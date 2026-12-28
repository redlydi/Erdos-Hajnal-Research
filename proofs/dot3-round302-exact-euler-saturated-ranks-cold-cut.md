# R302b — exact original Euler and saturated-price laws do not force NRW

**PROVEN.** This strengthens R302 from merely feasible rank weights to exact R35 original fixed-prior global rank optimization, both genuine saturated packet laws, and exact original Euler active-row mixture on the entire probability tangent space. It gives a positive-score hard-scale fixed-F cold two-bank law, not a full globally optimal least-support owner. The unavoidable failed hypothesis is explicit below.

The construction and independent audit are joint work of the coordinator and the real Astra 6.2 MAX barrier-audit lane retained from R301. The external nonEH input was independently kernel-verified in R301.

## 1. Symmetric support maximization

Retain Q_n,F,k, the mirrored matching graph S_n and its k-component disjoint union from R302. Use the fixed s,xi obtained there from the uniform positive-score test (do not redefine s,xi after optimizing). For each nonempty actual T subset V(Q_n), use G_T = k separate literal copies of the two Q_n[T] shores joined by the diagonal matching. All G_T are induced subgraphs of the original F-free graph.

For every G_T restrict for now the prior and the two price vectors to be invariant under component permutations and the independent swaps of the two mirrored shores in each component. Maximize the actual R35 LOG score over these supports and invariant parameters. Allow zero priors for compactness; for 0 log 0 take zero, and positive-prior zero price has score minus infinity. Each feasible price vector lies in [0,1]^|V|; the log terms with the stated conventions are upper semicontinuous (they are nonpositive), entropy is continuous, and y>=1/|V|. The finite family of compact maximizations therefore attains its maximum. It is positive by the uniform test R302. Choose a maximizing T of smallest cardinality.

Every invariant prior has all components of mass 1/k and each shore of each component of mass 1/(2k). If some label has zero mass, its entire symmetry orbit (the same diagonal index in all shores and components) has mass zero. Deleting its orbit is an allowed smaller T, preserves feasibility, entropy and price average, and cannot increase the row radius. Thus it cannot lower the score, contradicting choice of T. All actual prior atoms are positive, and finite positive score forces positive prices.

Write V,m,u,v for this actual selected graph and weights, eta>0 for its LOG score, p=1/y_V(m), M=max m. This is a true physical support, no virtual replicas assumed after construction.

## 2. Unrestricted fixed-prior price optimization

For the fixed positive invariant prior, each log-price maximization over its actual stable/clique unit budget polytope has a unique positive optimum by strict concavity and compactness (with minus infinity at any zero coordinate). Its uniqueness and invariance under the actual graph automorphism group imply that the unrestricted optimum is invariant. Thus the prices selected in §1 really are the unrestricted fixed-prior global log optimal prices, not merely symmetry-constrained price optima. Normalization gives alpha_u(V)=omega_v(V)=1.

KKT separation of the active stable/clique budget constraints gives probability laws on genuine saturated witnesses I,C with

    u_i Pr(i in I)=m_i=v_i Pr(i in C).

For completeness: gradient coordinates m_i/u_i lie in the cone of actual saturated stable-set indicator vectors, since no zero price constraints are active. Dot with u and use sum m_i=1 and saturation to see that the cone coefficients sum to one. The clique argument is identical. In particular m_i<=u_i,v_i<=1.

## 3. Exact Euler in the full probability tangent

All actual red degree rows have mass <=1/k and each atom <=1/k. Every blue row has mass at least 1-1/k from foreign components. Because k>2, the sparse sign is strictly red, and remains so in a neighborhood of the selected prior. The radius is thus the maximum of the finite actual red rows and singleton rows. Write R_active for these rows attaining y=1/p.

For any real perturbation h with sum h_i=0, holding the chosen u,v fixed, the one-sided derivative of LOG is

    D(h)=sum_i h_i [s log(1/m_i)-s+log(u_i v_i)]
             - xi p max_{r in R_active} r·h.

This derivative is concave in h and invariant under the finite group of component permutations and independent mirrored swaps. If any unrestricted direction h had D(h)>0, average h over this group. Jensen's inequality gives D(average h)>=D(h)>0. The averaged direction is invariant, feasible for a sufficiently short positive step (m has all atoms positive), and strictly improves the score, contradicting symmetric maximization. Hence D(h)<=0 for EVERY tangent direction, not merely invariant directions.

Separate the vector of the linear term from xi p times the convex hull of active rows modulo constants on the tangent hyperplane. Since D(h)<=0 for all tangent h, separation gives some actual convex mixture theta of active rows such that

    s log(1/m_i) - s + log(u_i v_i) - xi p theta_i = constant.

Every active row has m-mass 1/p, so E_m theta=1/p. Averaging the displayed identity and substituting the actual eta yields the exact original R35 Euler equation

    s log(1/m_i)+log(u_i v_i)=eta-xi log p+xi(p theta_i-1).       (302b.1)

This is the actual full original tangent equation, not an approximate symmetry surrogate. The combined first-order derivative in prior and prices is nonpositive as well: the fixed-prior price derivative is nonpositive by §2 and the prior derivative by this section. No second-order, full-prior global maximum, or unrestricted support comparison is asserted.

## 4. Hard scales on this nonuniform owner

The radius bound gives p>=k. Any maximal independent set dominates V by closed red neighborhoods, each of mass at most 2/p; thus alpha(G_T)>=p/2. Since alpha(G_T)<=2k alpha(Q_n),

    k<=p<=4k alpha(Q_n)=n^{o(1)},      p->infinity.

s,xi,s/xi tend to zero from their original R302 definitions, and s log p/log(1/s)->infinity since both the old uniform p and the optimized p have log at least log k >= (log n)^{3/4}. Here s log p >= 2(log k)^2/log(2nk), while log(1/s)=O(log log n).

We verify the hard atom bound with no assumption that the optimized prior remains uniform. For any saturated old-price stable set I, replacing I∩N(i) by the vertex i if i not already in I gives a genuine stable set. Its old weight cannot exceed one, so u_i<=u(I∩N[i]); the inequality also holds when i∈I. Average over the saturated witness law of §2 to get

    u_i<=m(N[i])<=2/p.

Since v_i<=1 and theta_i>=0, the exact Euler (302b.1) with eta>0 gives

    K m_i^s <= u_i v_i <= 2/p,       K=exp(-xi)p^{-xi}.
    M^s <= 2 exp(xi) p^{-1+xi}=p^{-1+o(1)}.

Thus M<=p^{-(1-o(1))/s}, the hard original tiny atom condition, derived from actual packet stationarity and original Euler. There is no assumption comparing the atom ages of different labels.

## 5. Genuine prescribed two-bank weak law and AP failure

In the first actual component, keep the exact two shores X,Y. Let x_i,y_i be matching labels with i∈T; symmetry gives m(x_i)=m(y_i), and sum_{x∈X}m(x)=1/(2k). Define W on precisely the actual diagonal edges by

    W(x_i,y_i)=2k m(x_i).

It is a real probability law and both original marginal densities are at most 2k<=2p relative to the original m. The banks and legal sign are fixed: no other cross edges exist.

For arbitrary fixed B,C>=0 and all late n (1-2Bs>0), every candidate Gamma with the full AP cap p^C(m_x m_y)^{1-Bs} has

    |Gamma| <= p^C sum_{i∈T} m(x_i)^{2-2Bs}
             <= p^C M^{1-2Bs}/(2k)
             = p^{-omega(1)}.

The bound uses the hard tiny-atom estimate proved above, not a ratio bound between different old ages. Thus even a genuinely old rank-optimal pair of price functions, true old saturated packet laws, exact full-tangent Euler, positive score, actual sparse radius and hard original scales cannot force the fixed-bank AP upgrade. Complementation swaps stable/clique prices and sign of the law, preserving LOG and radius; the dual statement holds for co-F with the nonedge sign.

## 6. Precise reason this is not full R35

Take the actual restriction to a single component S. Original alpha_u(S)=1/k because stable maxima add over disjoint components and symmetry makes them equal. Original omega_v(S)=1 because clique maxima are the maximum of equal component clique ranks. Normalize u -> k u on S and keep v unchanged. Its conditional probability is m_S=k m; its entropy is H(m)-log k, and its actual radius is at most k/p (use the red maximum and the atom maximum after conditioning; the min over signs can only help). Hence its true proper-support LOG score satisfies

    LOG(S,m_S;k u,v) >= eta+(1-s-xi) log k > 0.

So the selected owner violates the full minimum-positive-support comparison by a strictly positive, indeed growing, margin. It also explicitly violates the weaker hereditary old-rank floor: P(S)=1/k and m(S)=1/k, so the log ratio of required K m(S)^s to P(S) is (1-s)log k-xi(1+log p), which tends to +infinity (k was chosen to dominate alpha(Q_n) and p<=4k alpha(Q_n)). These violations are on the SAME actual physical support and original weights. This example does not settle NRW under all hypotheses; the first missing step must use more than the exact original first-order Euler and saturated witness laws, with actual proper-support comparison essential.

## 7. Audit and scope

The real independent Astra 6.2 MAX barrier-audit lane supplied the symmetry-constrained maximization and full-tangent averaging argument. Coordinator checked upper semicontinuity at zero atoms, orbit deletion, unrestricted price uniqueness, the active-row separation and stable replacement proof of the atom estimate, and the explicit proper-support cost. No second-order or unrestricted global maximization is inferred from first-order stationarity. No claim of Lean formalization of this new elementary result; the fixed external EH-negative input was independently verified in Lean, R301. General affirmative EH remains refuted. The stand-alone full-optimizer NRW remains OPEN.
