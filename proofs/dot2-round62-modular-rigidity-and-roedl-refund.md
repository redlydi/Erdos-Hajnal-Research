# R62 — Structural rigidity: literal modules on the R58 owner

PARTIAL. Audit worker and root. Uses actual graph-only original power maximization, original proper comparisons and original atom floor. This excludes real modular diagnostics in substantial regimes; it is not an assumption of global primeness or a theorem that cold pinned banks are modules.

## Factorization on a literal module partition

Let disjoint actual nonempty modules B_i partition V(G); all cross bits between any two modules constant. Q is graph on one actual representative from each module, an actual induced graph. U_i=max old-u stable weight on B_i, V_i=max old-v clique weight. For any actual homogeneous packet of quotient Q, choose literal maximizing packets in its modules. True uniform cross signs make their union an actual homogeneous packet of G. Hence U,V feasible on Q. Conversely any feasible trial quotient price lifts by scaling feasible within-module prices. For
    P_s(J)=max_{a,b true feasible} Σ_{x∈J}(a_x b_x)^(1/s)
the exact factorization is
    P_s(G)=max_{U,V feasible on Q} Σ_i (U_i V_i)^(1/s) P_s(G[B_i]).
Proof both directions by local budget normalization and literal lifting (zeros by limits). No reuse of an atom across modules. R58 graph-only penalty independent of prior and price ensures old prices maximize P_s(G); local normalized prices u_i/U_i,v_i/V_i therefore maximize P_s(B_i), and old quotient prices must be extreme: any nontrivial feasible convex decomposition scales the old within-module prices into a nontrivial decomposition of the old global price, violating R58 strict extremality. All prices positive.

## No bounded-size genuine module or quotient on selectable diagonal

For any finite k-label stable/clique-price polytope, positive extreme points are fixed by k independent 0/1 active rows (nonnegativity not binding). Hadamard gives denominators ≤k^(k/2). On k>1 positive feasible opposite prices cannot both equal 1 on a label, since some other positive label is either adjacent or nonadjacent. Thus for extreme pair U_iV_i≤1−k^(−k/2). This uses only 0/1 actual packet constraints, not a random model.

For an actual module B of fixed size 2≤k≤K, its locally optimized normalized positive prices are also extreme by strict convexity at P_s optimum (or lifting decomposition). Then P_s(B)≤k(1−k^(−k/2))^(1/s)<1 for s sufficiently small for fixed K. But singleton price choice gives≥1. Contradiction. Any nontrivial true module must grow without bound along parameter selection (not claimed absent for arbitrary s).

If true quotient Q has 2≤k≤K modules, take largest B size fraction θ≥1/k. Original proper Gibbs on B normalized old prices gives
    U_B V_B ≥ e^eta γ^s θ^eps (Y_G/Y_B)^xi
             ≥ γ^s k^(−eps)(p0+1)^(−xi).
Here m(B)≥γθ, radius ratio≥1/(p0+1). For fixed p0,K, choose parameters small in original permitted order; lower→1, contradicts quotient extreme gap. Thus neither bounded nontrivial module sizes nor bounded nontrivial quotient sizes survive on diagonal. Cannot import this as a finite-s absolute exclusion.

For a single actual module B, collapse to one actual physical representative and retain all other actual labels; true feasible old local rank prices U_B,V_B on representative. By proper cardinal inequality and exact local factorization,
    m(B)(1−1/P_s(B))≥γ(|B|−1)/n.
Thus h0(B)≥m(B)/P_s(B)−γ/n; also proper bound P_s(B)≤ |B|^(c/s)Y_B^(xi/s) gives h0(B)≥(γ/n)(|B|^(eps/s)Y_B^(−xi/s)−1). Disjoint module collection consumes same original h0(V). No global contradiction for arbitrary old sizes.

## New double-Rödl exclusion of equal-size large true modules

Choose original p0 large first, a0=1/p0; for any fixed H Rödl yields ρ=ρ_H(a0)>0 and finite size threshold L=L_H(a0) so every actual H-free graph above L has real induced stock size≥ρ order with true sparse sign max row density≤a0/10. On such stock Y≤C a0 for absolute C (handle diagonal via size threshold). Work on original parameter diagonal eps≪xi≪s, eps/xi small depending on ρ. This is the same known sparsity input R58; no assumption of same sparse sign in different modules or quotient.

Suppose real modules equal size ℓ=n/k, ℓ,k≥L, k>1. Choose separate actual sparse T_i within each B_i, |T_i|≥ρℓ. Restrict normalized prices u/U_i, v/V_i. Proper score on actual T_i using m atom floor gives
    m(T_i)/(U_iV_i)^(1/s)
        ≤ e^(−eta/s)(|T_i|/n)^(c/s)(Y_Ti/Y_G)^(xi/s)
so
    (U_iV_i)^(1/s)
      ≥ e^(eta/s) γ ρ^(eps/s) k^(−eps/s)(Y_G/(C a0))^(xi/s).
Now choose actual sparse quotient induced S of |S|≥ρ k and Y_Q[S]≤C a0. Q[S] is actual original induced subgraph of order< n. Its feasible quotient U,V satisfy (absolute Gibbs)
    Σ_{i∈S}(U_iV_i)^(1/s)≤|S|^(c/s)(C a0)^(xi/s).
Combine and raise to s:
    e^eta γ^s ρ^(2eps) Y_G^xi ≤ (C a0)^(2xi).
But Y_G≥a0, s logγ=−O(xi+eps), eps log(1/ρ)≪xi, and p0 chosen sufficiently large relative to C and absolute constants. Strict contradiction. Exact same conclusion for modules comparable sizes within fixed factor after including its bounded eps log term in inequalities. This does not rely on equal inner graphs, common sparse sign, or exact radius factorization under substitution.

More generally if a measured bin of genuine modules contains ≥L comparable-size modules each ≥L, bin covers actual cardinal fraction r, the same computation incurs factor r^eps (and comparable-size constant); bins with r≥exp(−κ xi log p0/eps) for sufficiently small absolute κ contradict. If every bin ancient or thin, there can be many bins. A scalar harmonic size profile ℓ_i≈n/(i log k) exhibits the loophole: no uniform bin mass and weighted power prefix allocation can carry a log(k) factor. No assertion such scalar sizes satisfy full graph optimizer.

## Limits

These arguments use true modules (ALL cross bits literal), not an approximate code cell or saturated packet equivalence class. R61/R62 discriminator LP may expose dense real mismatch between pair groups rather than module partition. Universal fixed-bank completion would require showing such actual mismatch geometry yields forbidden H or a joint full-price gain; no such theorem yet. This is strict structural progress against modular counterdiagnostics, not closure.
