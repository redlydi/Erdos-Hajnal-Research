# Round 49 — same-cut trace versus actually paid projection

Companion to [the main proof](../proofs/dot1-round49-separated-majority-cycle-trace.md). **PARTIAL**. The checks use original physical endpoint banks, unaries and actual sign tables; no comparison on a renamed bank is admitted.

## Endpoint overlap pays the entire staged law

Let P be a paid open actual path law with real endpoint law \(\Theta\), and \(\Gamma\) a genuine already paid closing-edge law on those same endpoints and the correct physical sign. Put \(J=\min(\Theta,\Gamma)\) entrywise and use the ACTUAL conditional paths under P with endpoint submeasure J. Its mass is exactly \(|J|\), it retains every old path cap, and it pays the closing cap too. This is the best sublaw of that FIXED path P that can use closing cap \(\Gamma\). For probability-normalized \(\Theta,\Gamma\), when either reverse comparison is finite, Jensen gives overlap at least \(\exp[-D(\Theta\Vert\Gamma)-1/{\rm e}]\) (or the symmetric variant). If two paths are to be joined at both endpoints, use the same common endpoint submeasure and disintegrate both ACTUAL laws there. Shared raw overlaps must be summed in the input budgets, or scaled by the number of real occurrences. No independence of endpoints is asserted.

By contrast a scalar product trace alone does not ensure the normalized cycle law pays the old unaries. Exact example: four disjoint banks of N labels, three required positive path interfaces are literal identity bijections, and the remaining closing interface is a literal permutation with just ONE fixed point (derange the other \(N-1\) indices). Put the true uniform exact marginal on each bank and all four measured deterministic transports on their actual arcs. The product trace is exactly one, because that single physical cycle contributes \(N^4/N^4\), but any genuine cycle law under the common old unary caps has mass at most \(1/N\). Equivalently, almost all the endpoint probability in the separate transports lies on different pairs. This is a reduced obstruction to replacing old projection checks by trace alone, not a fully normalized EH counterexample. In the main theorem the old budgets are paid BEFORE rejection and this problem does not arise.

## Independently crossing components can pay a thinner actual cap too

For two checks between distinct independent forest components, let \(\Gamma_i\) be their actual already verified available native caps, and \(P_i\) their respective old endpoint products. Put \(b_i=\sum \min(\Gamma_i,P_i)\) on the literal correct sign. Retain the common forest proposal by the minimum of one and the two actual cap-to-product densities. Its mass is at least \([b_1+b_2-1]_+\) (subtract forest tag failure if present), from the pointwise minimum bound \(f_1\wedge f_2\ge f_1+f_2-1\) for \(f_i\in[0,1]\). Each checker projection is thus truly within its own original possibly thin cap, not replaced by a product. For an extra rare sign across the same independent components one may retain its actual product event; its raw mass minus the other actual deletion bills is a valid lower bound, even if it is not itself a majority predicate.

## Actual pivot rank produces a trace test with a LOW-density toll

On an actual exact old Markov path split at one physical pivot z; let its real endpoint priors be \(\rho_z,\tau_z\), conditionally independent at the pivot under the very same path. Their barycenters are the original \(\rho,\tau\), and the actual endpoint density is \(Q=(E_z \rho_z\tau_z)/(\rho\tau)\). At each z choose genuine locally optimal old packets for the closing sign, clipped to multiplier R with old incomes \(a_z,b_z\). On the TRUE closing sign table of those conditional priors, their independent local witnesses have expected combined old income \(a_z+b_z\). At the true mincut of a native conditional flow with old pair cap \(\rho_z\tau_z/\max w\), removing actual unaries costs at most R times their cut budget; removing opposite matching conflicts on remaining actual arcs costs at most \(R^2\) times the real arc-price cut. The old homogeneous budget then gives a true conditional flow of mass at least \([a_z+b_z-1]_+/R^2\). This only uses a local matched packet trial in the original comparison; no new graph or owner is assumed.

Average the true subflows across the actual pivot law to get one table \(\Gamma\) with old endpoint unaries \(\le\rho,\tau\), old pair cap at most \(Q\,\rho\tau/\max w\), and mass at least \(\Delta/R^2\) where \(\Delta=E_z[a_z+b_z-1]_+\). The closing subkernel \(\widetilde\Gamma=\Gamma/\max(1,Q)\) is genuinely old-native. For \(0<\theta\le1\) its product trace satisfies
\[
 Z=\int\min(1,Q)\,d\Gamma
 \ \ge\ \theta\left[\Delta/R^2-\sum_{\substack{\text{actual closing sign}\\Q<\theta}}
                   Q\,\rho\tau/\max w\right].
\]
In this measured old-rank test the **low** path-density priced stock is the toll; there is no division by the worst high density. But if it is the full paid law that is desired, the true cycle product may put \(Q\widetilde\Gamma\) above the old closing cap. One may instead join each actual originally funded conditional \(\Gamma_z\) into its two real arms: the path budgets survive by conditional endpoint unaries, and choosing a closing law from that result by the endpoint overlap rule restores the original closing cap. These are separate gates, not an extrapolation from positive Z to paid mixed cycles.

## When the original path itself pays its closing endpoint price

On one true old paid open Markov path with row and column masses at most one, suppose its visible factors have native multiplier at most L. For its endpoint kernel \(Q(x,y)\) against the original endpoint priors, the native cap of the actual first factor gives \(Q(x,y)\le L/w_{\rm first}(x)\): bound the first factor and integrate the entire remaining path backwards with the real old subcolumn bounds. The last factor similarly gives \(Q(x,y)\le L/w_{\rm last}(y)\). Thus
\[
  Q(x,y)\le L/\max(w_{\rm first}(x),w_{\rm last}(y)).
\]
Upon testing a true closing sign, the unchanged path sublaw already pays the resulting old closing cap whenever this is the same consumed sign at BOTH incident ends, or whenever
\(\max(w_{\rm close}(x),w_{\rm close}(y))\le C\max(w_{\rm first}(x),w_{\rm last}(y))\)
on the retained physical entries, with a verified polynomial C. No product-entropy assumption is required for this transfer. Its mass is exactly the actual path probability of the closing condition. The remaining substantive requirement is a lower bound for THAT event; if a sign price is swapped without such an ordering, the conclusion is not valid. Any other demanded chord still needs a true cap calculation.

## Same reflected kernel is not an arbitrary sequence of PSD Markov factors

A real repeated alternating kernel and its reflected physical adjoint give the usual nonnegative Schatten even-cycle trace; this argument is not applicable to unrelated physical kernels. Even heterogenous PSD stochastic factors do not give a superpolynomial-safe lower bound: under the uniform three-label law let \(K_i\) be conditional expectation on the physical partition \(\{i\}\mid ([3]\setminus\{i\})\), for \(i=1,2,3\). On constants they act identically, on mean-zero their rank-one directions have pairwise inner products \(-1/2\). The sequence \(K_1,K_1,K_2,K_3\) therefore has trace \(1-1/8=7/8\): the product of the three off-diagonal overlaps is \(-1/8\). The real support tables of tensor copies on four disjoint physical banks give \(Z=(7/8)^d\), superpolynomial if \(d\gg\log p\). This supplies a separate reduced countertest for careless PSD mixing, not for the **same reflected** operator argument. It does not assert all hypotheses of the full EH optimizer.

## Original-rank status

* On the original macro banks the two physical majority-break criterion or an all-subcut checkerboard now genuinely closes **those** old paid configurations.
* If only one opposite-sign break survives, the end-pair overlap rather than its raw sign density is decisive. One measured original variational route is the pivot \(\Delta\) and its low-\(Q\) toll above. Another is a true lower cost on balanced mixed-sign subcuts, not merely a whole-bank near-unit pair law.
* No proven theorem turns an arbitrary already pinned frame from the general EH normalized owner into these paid gates. Extra chords inside one connected component and atomically thin fixed roles are untouched by the forest independence argument.

Six Astra Max tracks contributed. Separate analytic audits confirmed: no bank recoloring, mincut normalized on the literal stocks, Markov extension and product-law admission on actual signed pairs, and the need to distinguish full trace from paid projection. Finite tests are supplementary; Lean was not run.


## Reproducible checks

The numerical checks enumerate finite signed tables (including deleted pair entries), not synthetic graphs claimed to meet the full optimizer. A checkerboard-free table with a surviving balanced row never has another row with both reverse entries. The \(3\)-label conditional expectations in the PSD fixture have trace \(7/8\) in the indicated heterogeneous order. Product-law checker mass and the min-based overlap estimates were checked separately. No finite test is used in place of a proof.
