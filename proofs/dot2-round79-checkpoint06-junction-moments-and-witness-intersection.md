# R79 CP06 — measured junction upgrade and exact two-witness information

Status: PROVED conditional interfaces, not universal cyclic consistency.
Inputs: R78 CP12 actual junction law, R79 CP01, Dot1 R93 CP05 (62355bb59a8c2ee465291fd00206b1ec6cbd38ee), Dot3 R191 (7d4b0103f3ab7a0bc12879824c92b391fb7aaca5). All measures below are on actual labels.

## 1. Conditional moment upgrade

Suppose an actual subprobability Q on compatible junction histories has mass at least p^{-B}, and its bag marginals are dominated by the corresponding bag laws P_v. For each oriented junction seam C separating a bag from its parent and each nonempty introduced face T, suppose
 E_{P_v(C,T)} [(P_v(T|C)/m^{⊗T}(T))^{a-1}] <= p^A, a>1.
Delete from Q all records where a listed ratio exceeds p^D. Each deletion is at most p^{A-(a-1)D} by Markov and bag domination. For a fixed finite number N of tests choose D>(A+B+2)/(a-1); total lost mass <=N p^{-B-2}. On the retained records every listed conditional *original bag kernel* has ordinary cap p^D m^{⊗T}. In the original junction construction in which Q is obtained by restricting the product of those kernels and an ordinary capped root law, rerooting at a designated ordinary root and projecting any face through the tree pays these ordinary factors (integrate unused subtree variables using kernel normalization). Restrictions only reduce the sublaw. This gives ordinary face caps with fixed polynomial loss after normalization by the surviving mass. This last assertion requires the junction product domination, not just bag marginal domination. No conditional kernel of the normalized restricted Q is implicitly claimed to equal the old kernel.

A KL bound alone under P_v cannot imply polynomial-mass tail deletion. For constant mass Q, a bound O(log p) on expected positive log ratio suffices by Markov at C log p for arbitrarily large constant C. For polynomial mass Q, KL under the normalized accepted Q suffices if already O(log p). The negative part under P_v has expectation <=1/e, by t log(1/t)<=1/e. Alternatively an ordinary full bag cap divided by a measured lower bound on the actual separator density directly controls the conditional ratio. No ordinary Rényi chain rule is assumed.

## 2. Old witness intersection
Let m be the old optimizer law. Old saturated stable and clique packet laws have inclusion probabilities m_x/u_x and m_x/v_x respectively; normalized weights on each packet sum to one. Draw X~m, then independently conditional on X draw the old posterior stable witness I and clique witness C with probabilities old(I)u_x 1_{x in I}/m_x and old(C)v_x 1_{x in C}/m_x. Their intersection is exactly {X}: two different common labels would have to be both joined and nonjoined. Thus independent OLD packets (not these conditional draws) intersect at x with probability m_x^2/(u_xv_x). The density of the posterior-pair law over the product old packet law on an intersection at x is u_xv_x/m_x. In particular
 I(I;C)=H(m)+E_m log(uv).
For X~b instead, the pair density is b_x u_xv_x/m_x^2, so the divergence to independent OLD packets is D(b||m)+E_b log(uv/m).
If J is an actual tag sampled conditional on X, chain rule and X determined by (I,C) give
 I(X;J|I)+I(X;J|C)=I(X;J)+I(I;C|J)-I(I;C).
No monotone cancellation: conditioning can increase I(I;C). At b=m the old R35 score equals I(I;C)-(1-s)H(m)-xi log y. For any fixed packet channel supported on packets containing X and inside its actual tagged support, the local price entropy loss E D(b(X|I,J)||u|_I) decomposes as I(X;J|I)+E D(b(X|I)||u|_I) (and similarly clique). This follows by adding/subtracting log b(X|I) inside the expectation. It identifies exactly the disclosure term which an optimized old packet channel must pay; neither independent witnesses nor an arbitrary tag can cancel it.

Gap: actual low conditional moment budget on every seam and enough surviving mass are not established for arbitrary fixed cyclic histories. The two-witness identity is an exact accounting equality, not a bound forcing such moments.
