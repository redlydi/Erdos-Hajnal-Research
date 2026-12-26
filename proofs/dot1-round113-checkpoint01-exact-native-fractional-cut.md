# R113 CP01 — Exact full-original fractional rooted witness cut, with optimal retention

PARTIAL, genuine necessary original-score comparison on all ages, not an asserted construction of cuts from no-SO. Start 68b9c53bb0c30e2ef030c764ea4d0359b84ca788; Dot2 latest 8cb1a7b2059ad6cc4b730e3674349b00d03d9109 (R95 CP04 proof read), Dot3 7bda52ab4aacc9744b06b0919f69e33af1d8be9f, Astra 0190ba3f028ff06c0a81dbfc9d8ebac0b0b5d83e, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Trace lane; independent audit PASS. R35 original LOG only.

Let q_y∈[m_y/A,1] be an arbitrary vector of independent actual retention probabilities, where max m≤A≤(1+ε)/p is a bound for raw retained atom (A is not a graph bank). Let Z_y=m_y 1_{y retained}/q_y, and B be the actual bad centers whose ORIGINAL open sparse-row raw sum exceeds (1+ε)/p. Delete B, retain actual T, and put g=Σ_T Z, ρ=Z/g on g>0. Since the own coin is independent of its own OPEN row and row variance≤A/p, for each x
Pr(x bad | x retained)≤e=pA/ε².
No global union bound, no minimum atom, no concentration of entropy required. Weighted lost mass ≤e, lost activity p E Σ_B Z θ≤e by exact original E_m θ=1/p. Every surviving row and atom on T satisfies y_T≤(1+ε)/(p g). Use g weighting, allowing g=0 with zero contribution.

For each physical x and w=u,v choose threshold r_xw∈[w_x,1], ℓ_xw=ln(1/r_xw). Let h_xw(y)≥0 be a genuine fractional hitting cover of ALL actual compatible witnesses I containing x with old rank w(I)>r_xw: require Σ_{y∈I\{x}}h_xw(y)≥1, set h_xw(x)=0. No claim that a cover of named private completions covers all witnesses. Write C_xw=Σ_y q_y h_xw(y). Conditional on retaining x, the probability of ANY such witness surviving is ≤C_xw by Markov on Σ_{retained y≠x}h_xw(y). Hence with probability≥(1−e−C_xw)_+, x survives pruning and its actual rooted maximum w-rank on T is≤r_xw. Use the genuine rooted normalization prices w_x/d_x^w(T) simultaneously (R35 §2), feasible on actual support because every denominator on a given compatible witness dominates its weight. Expected g-weighted log gain is at least Σ m_x ℓ_xw(1−e−C_xw)_+.

Original (2), dropping nothing except optional favorable proper eta, gives the EXACT necessary inequality
Σ_{x,w} m_x ℓ_xw (1−e−C_xw)_+
 ≤ s Σ_y m_y ln(1/q_y) + (s+2ξ)e + ξ ln(1+ε) − η E[g1_{∅≠T⊊V}].
Proof of upper: g D(ρ||m)=Σ_T Z_y ln(1/q_y)−g ln g, first term nonnegative and mean≤Σ m ln(1/q); g ln g≥g−1, E g≥1−e. Radius term g ln(p y)≤g ln(1+ε)−g ln g gives cost≤ln(1+ε)+e. Weighted activity E[g−pΣ_T Zθ]≤e. Sum signs via the single pair of true feasible rooted prices; full support omits eta, proper retains it. No assumption of equal denominators, no surrogate price or logcard substitution.

## Optimizing real retention
Drop favorable eta for a sufficient contradiction. For fixed true covers and thresholds, select λ_xw∈[0,1] and let A_y'=Σ_{x,w} λ_xw m_xℓ_xw h_xw(y). The best separable retention is
q_y*=clip_{[m_y/A,1]}(s m_y/A_y')
with q=1 if A_y'=0, by differentiation of convex A_y' q−s m_y ln q. The max over λ (binary subset suffices for fixed q) exactly optimizes positive-part LHS minus entropy cost, since (1−e−C)_+=max_{0≤λ≤1}λ(1−e−C), and the two supremums commute. For each x,w the minimum invoice Σ q_y h_xw(y) is by finite LP duality the maximum fractional packing of genuine high-rank rooted witnesses, y-column capacities q_y (root excluded). This is an all-packet hypergraph capacity, NOT a pairwise native Hall capacity.

## Actual native scale, strict margin with arbitrary ancient labels
Take C=p^A0 (fixed A0 large in corrected hard window), q_y=C m_y/min(u_y,v_y) <1 by old floor min(u,v)≥K m^s and q≤C M^(1−s)/K. Max raw atom≤1/C, ε=p^-δ with A0>1+2δ sufficiently large so e=o(s), radius o(s). Outside hard window one can instead take C=p^4 s^-6, ε=p^-1 s², A=1/C gives e=s²/p=o(s), and q<1 still by the original atom hierarchy (ln1/s=o(1/s)). Use the measured inequalities throughout.
Let I=Σ m ln(1/(uv))=s H(m)+ξ ln p−η. Proper comparison on V\{i}, choosing one i with pθ_i≤1 and old prices, gives η≤t ln(1/(1−m_i))≤t M/(1−M), so η=o(s) in the hard hierarchy. Since E ln(1/min(u,v))≥I/2, exact source entropy tariff at these q is
sΣ m ln(1/q) = sH−s E ln(1/min(u,v))−s ln C
≤ (1−s/2)I−ξ ln p+η−s ln C.
Set r_xw=w_x^(1−s/8). If the LOG-WEIGHTED aggregate of all real fractional cut invoices satisfies
Σ_{x,w}m_x ln(1/w_x) min(1,C_xw)=o(s) I,
then left side≥(1−s/8−o(s))I, strictly exceeding right by ≥(3/8−o(1))s I+ξ ln p+s ln C−η−o(s)>0. Contradiction. Thus full original optimizer forces actual genuine high-rank rooted witness capacity in at least one sign, even under relative thresholds allowing huge extensions on ancient tiny labels. It does NOT prove all-packet cuts from no-SO. Exact formula also handles arbitrary actual prescribed subsets of roots by choosing ℓ=0 elsewhere and actual weighted invoices, without truncating enormous old logs. C is a real retention scale, not a fictional old-price change.

R95 CP04 independent audit PASS: the common nearfull dual f for both signs at L=p^(1−δ) and all actual N[a] is exact. Its clique candidate f/u divided by old v≤L K^-1 M^(1−s)→0. It is local witness incidence, not the required fractional all-packet hitting cut or joint packet. The remaining crucial implication is to extract these genuine cuts (or any positive full-score certificate in the exact inequality) from missing same-q private geometry rather than missing contacts of only a selected pair of paths. No proof of Strict Overlap, Cyclic Consistency, Narrow-Role Width or EH claimed.
