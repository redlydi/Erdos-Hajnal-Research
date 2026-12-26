# R90 CP02 — Simultaneous two-price tangent curvature at the original global maximum
Proved (audit lane, coordinator checked). Stronger than CP01 null firewall and fixed-price curvature. Original R35 LOG, finite full optimizer, no asymptotic approximation.

Let real variable z represent the mass tangent δm_i=√m_i z_i, and a,b represent price tangents δu_i=(u_i/√m_i)a_i and δv_i=(v_i/√m_i)b_i. Define actual linear subspaces
 T_s={a: Σ_{i∈I}(u_i/√m_i)a_i=0 for EVERY literally saturated old stable witness I};
 T_c analogous with v and actual saturated cliques.
Let W consist of z with Σ_i√m_i z_i=0 and such that EVERY active linear form of the tested original sparse-branch radius (open rows and atom forms) has SAME directional value R(z)=L_j(√m z). Here sparse branch radius is the max of actual open row masses and maximum atom in that chosen sign; all active forms equal original 1/p, all other finite constraints have positive slack. On sufficiently small positive and negative ε, m+εδm positive; u+εδu and v+εδv strictly positive and feasible by saturation equalities and actual inactive slack. The tested branch radius is exactly 1/p+ε R(z); if two branches tie initially the actual min radius is no larger than tested, hence score using tested radius is no greater than the actual feasible score. Thus that smooth tested comparison score has a local maximum at ε=0, even when actual sparse branch changes under perturbation.

Differentiate the full original R35 objective sH(m)+Σm log(u v)−ξ log y. Its second derivative along these exactly feasible straight paths is
 −s||z||² +2⟨z,a+b⟩−||a||²−||b||²+ξ p² R(z)².
By local maximality ≤0 for ALL z∈W,a∈T_s,b∈T_c. In particular optimize over actual subspace tangents a=Proj_{T_s}z, b=Proj_{T_c}z to obtain
 **||Proj_{T_s}z||²+||Proj_{T_c}z||²+ξ p² R(z)² ≤ s||z||² for every z∈W.**
All inner products Euclidean in the sqrt-mass coordinates. The two prices and radius are paid simultaneously; no fixed-price approximation.

Consequences: W∩T_s=W∩T_c={0} for s<1; principal angle cosines between these actual tangent spaces ≤√s. Trace over orthonormal basis of W gives tr(P_W P_Ts)+tr(P_W P_Tc)+ξp²||R|_W||²≤s dim W. If r_s,r_c are real ranks of active weighted stable/clique normal arrays, then tr(P_W P_Ts)≥dim W−r_s, etc. Hence each r_s,r_c≥dim W (from intersection zero) and the displayed trace yields r_s+r_c≥(2−s)dim W. These statements concern ALL actual active constraints, not just the witnesses sampled by one Nash law. In particular a rare active witness may eliminate a tangent even when average cell occupancy is highly synchronized.

CP01 exact synchronized cell twin contradiction is a special case. New open step: convert CP01 measurable near-synchrony into a nontrivial approximate price tangent satisfying exact active equalities, or exploit the necessary large active normal span and true H-free geometry to force a desired physical edge. Merely adding low-probability rows to a linear span can kill null directions; no valid conclusion from a small averaged occupancy defect alone. Source original Astra R35 56fa40b, Grok R3 (fixed-price multi-shore), R90 CP01. No claim unrestricted EH or cyclic closure.
