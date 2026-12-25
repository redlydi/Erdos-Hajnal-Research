# R80 Addendum — Exact original-price entropy bound for the local tilt

Dependency CP09 5f0c4ea4a014641b0519f2cbe4be1d6a70d5be88, Astra R35 equations (1),(2). Independent audit lane. This checks one potential bridge to original optimizer without identifying local and global objectives.

On a proper real support T let ν be a probability positive on its support, u,v original prices. Maximize Z=Σ_T ν_i a_i b_i/(u_i v_i) over actual feasible local stable/clique prices a,b. CP09: Z≥1, tilted ν probability ρ_i=ν_i a_i b_i/(u_i v_i Z), both a,b log-optimal on actual ρ by Jensen. Exactly
 log Z=E_ρ log(ab/(uv))−D(ρ||ν).
The original R35 proper comparison (2), using a,b actual feasible, gives
 log Z≤−η+ξ log(p y_T(ρ))+ξ(1−pE_ρθ)+sD(ρ||m)−D(ρ||ν).
This is a real original inequality on T, no transfer of optimizer. If ν≤D m pointwise in ordinary mass, then y≤1 and θ≥0 give
 log Z + (1−s)D(ρ||ν)≤ξ log p+ξ−η+s log D.
Proof simply D(ρ||m)=D(ρ||ν)+E_ρ log(ν/m). A fortiori tilt entropy cost bounded by the same RHS/(1−s), nonnegative since log Z≥0. The cost is a joint bound, not two independent allowances each spendable. On T=V replace −η by zero as R35 prescribes.
If merely ν≤D m^(1−gs), the correct extra term is g s² E_ρ log(1/m); can be enormous for ancient labels. Thus not an age-free closeness theorem in the hard regime. CP09's native transport only uses local feasible prices and age caps and need not claim original optimality. This addendum may be used for ordinary-comparable original stocks, not arbitrary independently optimized narrow roles.

Final independent audit update: CP16 actual path interior denominator accounting, strong threshold, and modulo-three barrier all independently checked PASS. CP14 direct odd-ring-or-flip and CP15 same-history nearfull proofs independently checked PASS. No remaining contradiction to FULL R35 in arbitrary prescribed history established.