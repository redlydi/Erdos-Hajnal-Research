# R61 — Power-stationary native criterion on prescribed banks

PARTIAL. Kraft worker, root integration. Uses the independent old-packet Hall replay and original physical prices rather than charging the entire information of an old pair law.

## Theorem (measured return power)

Let original feasible stable/compatible prices w>0 have an actual saturated packet law Π with incidence m_a/w_a. On disjoint fixed banks X,Y take probability priors σ,τ. Set f_x=σ_x/m_x, Z=Σ_X σ_x f_x^r, 0<r≤1, σ_r(x)=σ_x f_x^r/Z. Thus Z≥1 by Jensen (extend f by zero). Choose the LOCAL feasible log-optimal price α on X for σ_r (not σ), so there is an α-saturated local law with incidence σ_r/α; hence Σ σ_r(x) w_x/α_x≤1 since old w is feasible there. Put χ_x=w_x/α_x. Similarly choose actual local β on Y with saturated packet law Π_Y of incidence τ_z/β_z.

Draw actual x~σ and I~Π|x, independently draw J~Π_Y, and use any actual Hall allocation φ_{x,I,J}(a,z) on required sign arcs, rows≤w_a, columns≤w_z. Keep only a∈X with σ_a>0, z∈Y. Any physical guard filtering can be included as thinning, but all subsequent actual returned source moments refer to this thinned law. Let L be the actual sublaw with weight multiplier β_z/w_z on φ (as in R61 actual Hall disclosure). Let ν' be its a marginal. Define A=Σ_a ν'_a f_a^r/Z.

The reference R=Π(I) α_x 1_{x∈I∩X} Π_Y(J) φ obeys R(a,z)≤m_a τ_z χ_z/max(w_a,w_z), χ_z=β_z/w_z: sum α over I≤1, φ≤min(w_a,w_z), and actual packet incidence factors multiply because the receiver packet is independent before conditioning. Pointwise L/R=f_xχ_xχ_z (using this convention χ_z=β_z/w_z, but the stated R bound uses inverse ratio τ_z/β_z; equivalently R(a,z)≤m_a τ_z/(χ_z max(w_a,w_z))). Keep the latter reciprocal convention throughout.

Tilt output L by f_a^r/Z. Its mass is A. On bad records f_a<λ f_xχ_x, tilted mass ≤λ^r Σ σ_x f_x^rχ_x^r/Z≤λ^r. The latter follows via concavity of power r and the preceding true local incidence inequality. This uses that the untitled *conditional* Hall law given x is subprobability: each z column mass≤w_z and Σ_{z∈J} β_z≤1. On good records, L/R≤(f_a/λ)χ_z. Thus after scaling good tilted L by λ its physical (a,z) projection has cap
    P(a,z) ≤ σ_r(a) τ_z / max(w_a,w_z)
and mass at least λ[A−λ^r]_+. No independent resampling of x or z. All signs are actual on fixed X×Y. If atom-power caps on σ are available, σ_r has doubled exponent at r=1 (more generally factor 1+r), since Z≥1. The source and receiver unary caps follow by summation with 1/w at the opposite end or by the actual retained law; exact τ unary is not asserted and may require separate rescaling. If f is bounded polynomially on measured atoms, the tilt itself costs at most that power; otherwise the native displayed cap is the guaranteed result.

For r=1 and A>0 choose λ=min(1,A/2). In the case 0<A≤2 this gives native mass ≥A²/4, full native pair cap; if A>2 use λ=1 and retain A−1 (the constructed finite law and cap still apply, and further thinning can turn it into a subprobability). In particular if ν'=ℓσ for a paid prior σ, A=ℓ and mass ≥ℓ²/4. Exact or approximate paid stationary occupation suffices; existence of a paid prior with polynomial A is NOT proved. In a supercold prescribed cut all such measured returns must have supercold A. This is a genuine power-potential target, stronger than uncontrolled recurrence or mean log disclosure.

For variable true histories the construction needs actual conditional σ,τ and a measured conditional A on the same history, as in R138. Global A cannot be substituted for an arbitrary conditional one. PF spectral radius can be tiny and even a large eigenvalue has no guaranteed paid eigenprior. The theorem rebuilds a law on the stated banks; it does not by itself preserve every marked history face.

## Additional consequences and limits

* Exact bilateral self-swap on a literal required-sign edge implies equal prices and exchange of its two vertices in EVERY original saturated packet (assuming the original packet law has full saturated-packet support). Transitive classes are literal cliques for that sign: in a shared outside slot two compatible members could both be appended to exceed unit price. Class-conditioned representative law is proportional to packet incidences by maximum entropy. These classes need not be graph modules. The opposite old rank bound gives class cardinality ≤(w_C/K) m_min^(−s) if uv=K m^s; microscopic class occupation can still make native mass cold.
* Two-sign mask inequality: construct feasible old-price masks w',c' simultaneously as in the cold-mask file. With r_w=min(k_w,1/b_w), r_c=min(k_c,1/b_c), full-prior Gibbs gives E_m[((1−b_w r_w)(1−b_c r_c)/((1−b_w)(1−b_c)))^(1/s)]≤1. Thus on true simultaneous cold stock C={r_w≤a<1,r_c≤d<1}, μ(C) is bounded by the reciprocal of the minimum integrand there. Any prior supported there pays at least the logarithm of this bound's reciprocal in KL. This is same-owner but does not bound disclosure of a narrow prescribed bank.
* R77 closed-neighborhood Hall age contraction must remove diagonal arcs. Expected diagonal mass ≤E μ(J)≤CT·M under the actual packet cardinality ceiling CT. After deletion receiver marginal is dominated by λτ, not exactly equal. No claim successive rerooted path gives direct original pinned pair.

## Verdict

Actual non-supercold measured power return suffices to activate a prescribed physical two-bank native law. Remaining first implication: under all full hard-owner hypotheses, exclude supercold X-restricted replay power or turn its foreign outputs into a strict old-price contradiction on the same prescribed banks. Neither stationarity alone nor rank prices optimized on unrelated support suffice.
