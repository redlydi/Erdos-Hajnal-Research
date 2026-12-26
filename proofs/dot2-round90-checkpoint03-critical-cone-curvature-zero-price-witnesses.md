# R90 CP03 — Critical-cone full optimizer curvature, without requiring equality on every active witness
Proved by coordinator. Extends CP02 to one-sided feasible directions. Removes needless equality constraints on zero-multiplier rows, not near-synchrony barrier.

Use R35 §1 actual optimum (m,u,v), chosen sparse max branch with active forms L_j, active mixture θ satisfying (1). In sqrt-m coordinates write e=√m, δm=e⊙z, δu=(u/e)⊙a, δv=(v/e)⊙b. Define R(z)=max_active L_j(e⊙z) and θ_z=⟨θ,e⊙z⟩. Because θ is convex combination of active forms, R(z)≥θ_z. The actual one-sided mass critical cone is W_+={z:⟨e,z⟩=0, R(z)=θ_z}; equivalently all positive-θ active forms attain the max, and remaining active forms no greater. This is a closed convex cone: R(z)≤linear θ_z and max-of-linears convex, reverse inequality automatic.

Define actual price critical cones
 C_s={a:Σ_{i∈I}(u_i/e_i)a_i≤0 for EVERY actual saturated stable I, ⟨e,a⟩=0},
 C_c analogous. The zero derivative condition is exact: via old saturated Nash law, ⟨e,a⟩ equals average of these active linear form derivatives, hence for a feasible first-order tangent zero iff positive-mass old Nash witnesses have zero derivative, others may have negative derivative. No need impose equality on all saturated I. Price critical cones are closed convex, contain the subspaces CP02.

For any z∈W_+, a∈C_s, b∈C_c, perturb along these straight lines for sufficiently small ε≥0. Finite strict slack of inactive constraints means true rank feasibility. Tested branch sparse radius exactly 1/p+ε R(z), actual min no larger. Tested score at 0 equals η and cannot increase. The derivative of m and radius terms by original (1) is ξp(θ_z−R(z))=0; derivatives of prices are ⟨e,a+b⟩=0, so entire one-sided first derivative is zero. Its second derivative is CP02's exact
 −s||z||²+2⟨z,a+b⟩−||a||²−||b||²+ξp²R(z)²≤0.
Maximize over a,b in closed convex cones. For a closed convex cone C, nearest projection q=P_C z satisfies ⟨z−q,q⟩=0 by comparing multiples of q in C, and max_{a∈C}(2⟨z,a⟩−||a||²)=||q||². Thus
 **||P_{C_s}z||²+||P_{C_c}z||²+ξp²R(z)²≤s||z||² for every z∈W_+.**
CP02 follows for its two-sided linear subspaces. This is genuinely more flexible when zero-multiplier active witnesses constrain only one direction. For a proposed occupancy-based perturbation it suffices to make derivatives nonpositive at unused active constraints (and zero at actual positive mass witnesses) rather than zero at all. It still cannot ignore a positive probability witness merely because rare: its derivative must vanish in the zero first-order critical cone. Nor can exact finite slack be presumed uniformly quantitative. Next seek separation of these critical cones via CP01 size-biased nearwhole cells or CP35 partition inequalities. No general EH claim.
