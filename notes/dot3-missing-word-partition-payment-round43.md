# Can a missing full mixed word be paid? A signed failure-partition theorem

**GENERAL EH OPEN.** Same prime entropy optimizer, actual labels, original μ,u,v, active prior πθ, score Ψ>1. Not a theorem that arbitrary H-freeness makes the failure partition balanced. Scores use Dot-2's entropy gauge only. This is a global conditional score gain, a fractional failure-assignment dual, and a strengthened donor cleanup; it is not another finite-height calculation.

## 1. One sign failure including whole fixed motifs

Write p=1/y, s=r/q, ξ=ζ/q, t=s+ξ and λ=r/ζ. On the old entropy owner each weight u_x,v_x and product u_x v_x is at least K μ_x^s, K=e^(−ξ)p^(−ξ), and μmax≤p^{−(1−o)/s}. For a fixed present type T with its actual omission norm exponent b_T, every T-free stock U satisfies Σ_{x∈U}(u_xv_x)^{b_T}≤1; see [Dot-2's entropy optimizer and fixed-age recurrence](https://github.com/redlydi/Erdos-Hajnal-Research/blob/46f0cfe8f0f12342594e29e5d4a5c6a4fd8e958b/notes/dot2-round23-entropy-prime-cover-lift.md). Do not use a whole-owner ordinary-rank bound.

Let B have original mass w≥p^{-β/s-O(1)}, fixed β<1. Let D_0 be an actual stock of donors each of whose SIGNED neighbor stock within B omits T; D_0 and B disjoint. Let γ=α_u for required positive incidence and γ=ω_v for required negative incidence (the rank that adds when that requested bit is absent). There is a genuine B'⊂B of relative loss o(1), an actual sign-homogeneous witness in B' of weight a=γ(B'), and D'⊂D_0 of absolute mass loss p^{-ω(1)}, with EVERY requested bit absent between that witness and D'. Thus γ(D')≤1−a on original labels.

Proof: on the dyadic original atom band B_h, h/2<μ_x≤h, the true wanted trace of any failed donor has μ-mass at most C K^{-b_T} h^{1−s b_T}. By Fubini, discard source rows in that band with actual wanted incidence into D_0 greater than C K^{-b_T}w^{-1}h^{1−sb_T−ε}, with fixed 0<ε<1−β. This loses at most w h^ε mass per band and o(w) total. The degree bound divided by its true sign weight is at most C' K^{-(b_T+1)} w^{-1} h^{1−s(b_T+1)−ε}, uniformly p^{-Ω(1/s)}. For a true maximum γ-witness S in the surviving B' of total weight ≤1, the union of its wanted neighborhoods into D_0 therefore has mass p^{-ω}; delete that one real union. The combination with any genuine homogeneous witness in D' is literal in G. The proof does not claim that deleting tiny μ preserves an arbitrary previous rank of D_0. For a singleton T, no cleaning is needed.

## 2. Global score of an actual failure partition

Take a true Cartesian product of f disjoint old role banks B_i for a prescribed F=H−v. For a fixed mixed word ω of the missing role, consider any actual stock D outside the banks. If H is absent, every donor x in D has some role i with no actual bit-ω_i contact into B_i; otherwise choose representatives in its nonempty signed fibers and use the exact Cartesian bits. The same setup works with demanded MOTIFS T_i whenever actual interbank signs certify their union and absence really implies one missing role motif. This is not assumed for approximate mixed interfaces.

Assign each failed donor to ONE genuine failed role, partitioning D into actual D_i. Apply §1 separately if needed, obtaining actual remnants T_i⊂D_i and source packets of weights a_i with P(T_i)=α_u(T_i)ω_v(T_i)≤1−a_i. In the singleton case merely take the exact old γ-optima and T_i=D_i. Put w_i=μ(T_i), z=Σ w_i, c_i=w_i/z, L_i=−log(1−a_i); omit zero-mass roles from terms in c. Normalizing the original feasible u,v restricted to T_i, proper-score comparison and the actual active stationarity give
    0 ≥ log Ψ + q L_i + r log w_i
                + ζ(πθ(T_i)/w_i−1) + ζ log(y/y_{T_i}).
Here y_{T_i} is the true smaller regularized open max degree under conditional old μ. Weight these inequalities by c_i. With T0=∪T_i,
    Σ c_i L_i ≤ s H(c)+s log(1/z)
         + ξ Σ c_i log(y_{T_i}/y)
         + ξ(1−πθ(T0)/z) − log Ψ/q.                     (M)
This charges active contributions once on the true partition union. The old active prior is not the same as the matched witness prior μ.

Finite Gibbs minimization yields the strict obstruction
    −s log Σ_i (1−a_i)^(1/s)
      ≤ s log(1/z) + ξ Σ c_i log(y_{T_i}/y)
         + ξ(1−πθ(T0)/z) − log Ψ/q.                     (G)
The minimum of Σ c_i L_i−s H(c) over c is exactly the left side; adding zero-mass roles only weakens the lower bound. If roles have rank a_i≥Cs, whole retained stock nearly full, geometric mean real degree ≤(1+o(λ))y, and only o(λ) active mass lost, (G) is a strict rank contradiction for sufficiently large C depending only on f. This buys the scale s log f, not the previous t log f, IF the degree inflation is actually paid. R42's active deletion bound turns any fixed negative-guard deletion of true closed mass O(1/p) into active cost O(log p/p); it does not turn a rare p-wide fiber into the whole donor stock.

## 3. Exact fractional failure-assignment dual

For true allowed failure lists I(x) and prescribed positive masses w_i summing μ(D), put assignment mass m_{xi}≥0 on i∈I(x), row sums μ_x, column sums w_i. For every original working-sign open row v require Σ_{x∈N(v)}m_{xi}≤c y w_i. This particular fractional balance is feasible iff for all b_i free and ℓ_{iv}≥0,
    Σ_{x∈D} μ_x min_{i∈I(x)} [b_i+Σ_{v∼x}ℓ_{iv}]
       ≤ Σ_i w_i [b_i+c y Σ_v ℓ_{iv}].
Necessity by summing the assignment; sufficiency by separation of the compact product of donor assignment simplexes from the desired column equalities/degree upper orthant. The minimum uses a cheapest ALLOWED role per actual donor. Failure gives a concrete weighted real row certificate, not a forbidden graph by itself.

If w_i are fixed inverse powers, c=O(1) and max atom p^-ω, independently color each actual x according to its fractional assignment. Weighted Bernstein gives faithful role masses within a relative p^-fixed tolerance and, for each actual row, degree into each role ≤(c+p^-fixed)y w_i with failure p^-ω. Integrate with both original μ and active πθ, not over the vertex count. Fix one realization with p^-ω exceptional mass in both and delete those actual labels. Actual failure property still holds; §1 loses only further p^-ω mass, with active loss p^-ω by R42. Thus the hypothesis above really gives \(y_{T_i}\le(c+p^{-D})y\) for any fixed D. Insert the actual values in (G), for a strict original score comparison. In the critical case c=1+o(λ), true role ranks of order s times a sufficiently large constant suffice when donor mass is 1−O(1/p).

General H-freeness has not been shown to enforce this fractional balance. In particular balancing an almost-full donor population is NOT the same as proving a co-small rank for a preassigned small common-positive fiber. No Lean compilation.
