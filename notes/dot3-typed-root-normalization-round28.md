# Normalization for genuine typed root tuples

**Conditional setup, exact conclusion.** Assuming a hypothetical failure of EH for H, one can normalize on a single induced graph so that the usual two ranks and two-sign degree inherit, and uniform true copies of any fixed list of **known-EH** root motifs have quantitative hereditary occurrence and small-hit bounds. This replaces independent untyped test rows in the common-bank alteration argument. It does not construct the required common physical banks.

Let the bad sequence have order n and P(G)=α(G)ω(G)=n^ρ, ρ→0. For a graph U, set y(U)=(1+min(Δ(U),Δ(complement U)))/|U|. Let R_1,...,R_l be a fixed list of graphs with known EH exponents, of orders r_i≥2; include their complements. For u=|U| put T_i(U)=c_i(U)+u^(r_i−1), where c_i counts injective labelled induced copies. Define
~~~
c=ρ^(1/2), η=ρ^(1/4), θ=ρ^(3/8), d=c+θ Σr_i .
~~~
On the original bad graph minimize P(U)y(U)^η ∏_i T_i(U)^θ / u^d over nonempty actual subsets. The 1-vertex motifs need no factor.

Every T_i(U)/u^r_i is at least n^(−O_H(ρ)) times a positive fixed constant, uniformly over U. In fact, all subsets of size m_i=ceil((2 max(α(G),ω(G)))^(1/c_i^EH))+r_i contain R_i, by its known exponent. For u≥m_i count incidences of copies in m_i-subsets to lower bound c_i(U)≥(u)_(r_i)/(m_i)_(r_i); for u<m_i use smoothing 1/u≥1/m_i. Also P(U)y(U)^η≥1 by greedy in the sparser orientation. Comparing the minimum with U=G therefore gives z=|Z|≥n^(1−O_H(ρ/c)−o(1)), with constant-factor logarithms absorbed because c log n grows. In particular P(Z)=z^o(1). Diagonal smoothing at Z costs at most z^−1+o(1) probability for each motif.

On any Z'⊆Z of width β, monotonicity of T_i and P and the upper bound y(Z')≤y(Z)/β yield
~~~
P(Z')/P(Z) ≥ β^t,    y(Z')/y(Z) ≥ β^λ,
T_i(Z')/T_i(Z) ≥ β^L,
t=d+η, λ=d/η, L=t/θ .
~~~
For the third comparison use monotonicity of every factor other than the i-th, except y whose upper bound is just as above. Monotonicity of the opposite rank gives both individual rank floors. Here t,λ→0, L→∞, tL→0, and λ=O(1/L). These comparisons use actual subsets on the one minimizer. Passing to the complement only permutes the motif list; retain the corresponding forbidden orientation throughout.

Put p=1/y(Z). For any fixed ε the qualitative sparse-set theorem followed by degree trimming and the degree floor imply p→∞. More precisely L=p^o(1). If along a subsequence p≤L^K for fixed K, then log²p=O_K(log²log n)=o(log z) (ρ≥log 2/log n). Apply [Fox–Sudakov, Theorem 1.1](https://people.math.ethz.ch/~sudakovb/induced-ramsey.pdf) at ε=p^−2. Its quasi-polynomial width guarantee exp(−O_H(log²p)) is nontrivial in this restricted range. Trim at most half the labels to obtain an induced set of width β≥exp(−O_H(log²p)) with y≤5/p² (the self term is negligible because the set has z^(1−o(1)) labels). The inherited degree is at least p^−1 exp(−O_H(λ log²p))=p^(−1−o(1)), a contradiction. Since this works for each fixed K, L=p^o(1). This argument does not assert a polynomial version of Rödl or apply a tiny width guarantee without checking its size. Greedy gives p≤P(Z), so z=p^ω(1).

For a uniform genuine R_i-copy in the sparse orientation of Z and any true region W,
~~~
Pr(all its labels lie in W) ≥ (|W|/z)^L−z^−1+o(1).
~~~
Use the previous smoothed estimate and subtract the total artificial weight on Z. Thus a true forbidden root set D of width O(1/p) is met by the copy with probability at most O_H(L/p)+z^−1+o(1). On the other hand for any broad positive bank B of width ≥p^−C, add stable witnesses in B and outside N[B] to obtain |N(B)|/z≥(|B|/z)^t−α(Z)/z. Since tL=o(1), the WHOLE motif simultaneously hits B (each vertex has some neighbor in B) with probability p^−o(1). This is only a hit statement; the neighbors need not coincide and no extra internal bits are inferred.

**Application to common-bank jobs.** Keep true shared banks B_i and one certified job per positive index support e, with disjoint banks and correct internal bits within each job, and at most h_- fixed negative anchors, as in the previous alteration lemma. If one actual vertex hits all banks of e and avoids the closed neighborhoods of its anchors, H is embedded. Consequently if every vertex of a true R_i-copy hits all banks of e, that copy meets the union of the negative closed neighborhoods (indeed all its labels lie there). Sample ℓ independent true R_i-copies on Z. Retain an index only if every vertex of every tuple hits its bank. The expected number retained is Σ μ_i^ℓ, where μ_i≥p^−o(1) is the typed hit probability; at most |E|(O_H(L/p)+z^−1+o(1))^ℓ surviving edges are expected, because the fixed negative anchors for that job are tested against the same tuple law. Remove one index per surviving edge. For polynomially many indices and fixed role count choose fixed ℓ large enough, obtaining a genuine independent index set of size k p^−o(1). The typed tuples are distinct internally by sampling real labelled copies; if desired a bounded collection can be chosen label-disjoint at negligible failure probability by the same small-hit bound on singleton sets.

**First open implication:** force a single common broad-bank family with a definite independence deficit, or the colored role-deletion density on a same-root frame isolated in the [compatibility note](dot3-rare-transfer-and-global-compatibility-round28.md). The tilt supplies a whole proper-motif root law with controlled loss; it does not pin arbitrary signs between vertices taken from different packets, and it does not automatically transfer the selected finite pivot age to a new carrier. No general EH proof or Lean certification is claimed.
