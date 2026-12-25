# R86 CP05 — mixed-sign ordered-lap original rank veto

PROVEN conditional, root extends audit lane's same-sign ordered-level argument. Works on arbitrary fixed signed ring and one measurable common cut, with original price gains controlled for incident signs; no internal edges or nonseam chords assumed. R85 CP09/16 exact old packet extraction, R86 CP03 full-support SCC, CP04 phase payment. Original R35.

Fix k≥3 disjoint actual banks A_i with priors μ_i=m|A_i/m(A_i). For each role choose actual subset P_i (prefix) and Q_i=A_i\P_i (suffix), put c_i=μ_i(P_i). On seam i→i+1 with desired sign σ_i, assume NO actual σ_i edge between Q_i and P_{i+1} (a linearly ordered phase partition with no backward arcs is one source, but any actual cut suffices). Use original w_i=u for σ_i red and v for σ_i blue. For each of the two incident signs at role i assume measured local compatible log-price gains at μ_i relative to original corresponding prices ≤G. Define e=√(2G)+G, Δ=(2k+1)e.

**Theorem.** For every i,
```
|c_i−c_j|≤2ke,
(1−t)h(c_i)≤ t log(1/m(A_i)) + ξ(1−π(A_i)/m(A_i)) − η
                 + log(1+2Δ)
```
when 0<c_i<1. Empty cuts give only the mass comparison. Thus whenever a single actual bank has balanced cut c_i∈[1/4,3/4], moderate entropy width and sufficiently low price gain (e.g. t≤.02, t log1/m(A_i)+ξ≤.4, log(1+2Δ)≤.1), strict original-score contradiction occurs, regardless of mixed seam signs. In the exact zero-gain case no additive defect remains.

Proof. At each relevant sign old feasible w and local optimum a, the actual saturated local packet inclusion wμ_i/a is subprobability A, total t_A≥e^−G. KL(μ_i||A/t_A)=G+log t_A≤G and hence ||A−μ_i||_1≤√(2G)+G=e. In particular old compatible rank on any stock R⊂A_i is ≥A(R)≥μ_i(R)−e by taking expected original rank of the packet restricted to R. Because Q_i,P_{i+1} are disjoint actual and all cross pairs MISS required σ_i, their original w_i-compatible packet union is real, so
 rank_{w_i}(Q_i)+rank_{w_i}(P_{i+1})≤1.
Using the measured lower bounds yields c_{i+1}≤c_i+2e. Go around ring to conclude difference bound. The SAME exact union also gives
 rank_{w_{i-1}}(P_i)≤c_{i-1}+e≤c_i+Δ,
 rank_{w_i}(Q_i)≤1−c_{i+1}+e≤1−c_i+Δ.
Important: these may be DIFFERENT original ranks at a given bank. For proper physical prefix P_i normalize only its corresponding incoming sign compatible price by rank_{w_{i-1}}(P_i), and keep other original price; for Q_i normalize only its outgoing sign price. All actual feasible. Old negative log price averaged on A_i is ≥weighted optimal local D of P_i,Q_i plus price gain c_i log(1/r_P)+(1−c_i)log(1/r_Q)≥h(c_i)−log(1+2Δ) by log-sum inequality. True proper support comparisons on P_i,Q_i give D−sH≥ξlog(p mass). Entropy chain and Euler at original μ_i then give exactly the claimed inequality. This is a joint two-rank payment on physical disjoint subsets of ONE bank, not assuming same-sign incoming/outgoing cancellation.

Generalization: no full phase partition is needed, old rank lower bounds on just the actual opposite-side prefixes/suffixes suffice. If known only ordinary row errors rather than literal absence, the union compatible witness bound fails; use actual native conflict deletion with measured witness costs instead. Universal no-cycle does not imply a balanced backward-free cut in a giant aperiodic SCC (CP03), nor does R35 currently force small local gains for arbitrary narrow banks. Therefore this eliminates ordered-lap obstructions under explicit measurements but not aperiodic holonomy or ancient fixed-bank universal closure.
