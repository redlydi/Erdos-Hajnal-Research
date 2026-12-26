# R94 CP01 — Correlated-mask elimination of old forbidden packet pairs

PARTIAL. This joins R93 CP03/addendum (b28d1b21a5d58d341f76b066ef7fc664318de279) to Dot3 R235 (46c0524fd0ed89b6bbe87804c15357c3bc136e03), with R35 LOG only. Other synchronized heads: Dot1 d990b23881b104cd6550ff07d76afb75c7821e56, Astra 0190ba3f028ff06c0a81dbfc9d8ebac0b0b5d83e, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. No graph edges are edited.

## 1. Correlated random masks with original row control

Maintain R35 notation. Take true age grade U, a/2<m_x<=a there, b=m(U)>=a^(Bs), and actual disjoint blocks B_j covering U with m(B_j)<=δ. In each block independently select a random subset S_j by ANY joint law within that block, with actual inclusion probabilities q_x>=q>0. Outside U retain labels deterministically. Let Z_x=m_x1_{x retained}/q_x on U and m_x outside U, g=sum Z. For each physical row, mass difference has mean zero and the independent block contributions have range <=m(B_j)/q. Their squared ranges sum <=δ b/q². Include the total mass and original active row mixture (the latter bounded by convex averaging of rows). If the open-row VC bound d of R93 CP03 is available, take
 e=C q^(-1) sqrt(δ b [(d+1)ln(2/a)+ln(2/ε)]).
Hoeffding and the original trace count yield an event A of probability >=1−ε on which all real row differences and |g−1| are <=e. Include atoms and both signs if needed; the fixed original sparse sign suffices. Assume e<1/4, ε/q<1/4. The retained physical support R has actual prior ρ=Z/g, y_R(ρ)<= (1/p+e)/g, and pE_ρθ differs from one by at most O(pe). Its retained U prior mass differs from b by O(e) (include the U trace).
 
By the original R35 comparison (2), old one-sign gains G_w and G_u+G_v satisfy, on A,
 0<=G_u+G_v<= B0:=s(b+O(e))ln(1/q)+O(t p e),
with a fixed absolute constant in the O terms, which can be replaced by a larger numerical constant to make B0 nonnegative. Indeed D(ρ||m)=sum_{retained U}ρ_x ln(1/q_x)−ln g, and the original radius/activity errors are bounded as above. Proper support term −η can only strengthen. The old dual Astra R35 (6) gives for each sign a law on genuine old-compatible packets I⊆R, with weighted incidence r^w_R and D(ρ||r^w_R)=G_w, subprobability KL interpreted through the cemetery.

## 2. One actual packet law over all masks, exact aggregate control

Let hat m_x=E[Z_x 1_A], A0=sum hat m. Since E Z_x=m_x and Z_x<=m_x/q, (1−τ)m_x<=hat m_x<=m_x, where τ=ε/q. Mix the good masks with original probability weighted by g/A0. Their aggregate prior barρ=hat m/A0 lies between (1−τ)m and m/(1−τ) pointwise. Average their actual packet laws for either sign to obtain a SINGLE common law P, with reference r=E_P[w1_I]. Convexity of KL gives D(barρ||r)<=B0. Since barρ=(1−τ)m+τν (τ=0 interpreted directly), chain rule for mixture KL gives
 D(m||r) <= [B0+h_bin(τ)]/(1−τ).
Indeed the extra Jensen-Shannon term is I(J;X)<=h_bin(τ), and D(ν||r)>=0. This needs no lower bound on any atom. Finite KL and barρ>0 make r positive everywhere. Both signs can use exactly the same mask mixing and the same original physical carrier; their packet laws need not be coupled to each other as witnesses.

Optional dominated-reference version: inside each actual packet in a good mask, independently retain occurrence x with probability min(1,ρ_x/r^w_R(x)); define zero-denominator cases arbitrarily as they do not occur. Resulting weighted incidence is r'_R=min(r^w_R,ρ) pointwise, and remains a law on actual compatible subsets of R. Its KL increases by at most sum_{r^w_R>ρ}(r^w_R−ρ)<=sqrt(G_w/2) (Pinsker on completed probabilities). Mix as above then scale incidences by A0 (add an empty packet) to obtain r<=hat m<=m. Its positive KL tax is bounded by
 D(m||r) <= [B0+sqrt(B0/2)+ln(1/(1−τ))]/(1−τ).
This follows from D(barρ||r)≤B0+sqrt(B0/2)+ln(1/A0), log(m/r)>=0, and barρ≥(1−τ)m. For R235's chain rule the first, untrimmed bound is usually sharper.

## 3. Physical exclusion of forbidden pairs, not only suppressing marginals

Let D be any fixed graph of forbidden packet co-occurrences on U (an auxiliary relation, not an edit of G). Suppose each D-component is a block of m-mass <=δ and admits a random actual independent subset with every label inclusion >=q. Example: bipartite D and choose one shore independently per component, q=1/2 (isolated vertices can be retained deterministically). Every packet in the above common laws then contains NO D-pair. No old matched decomposition before this variation needs to avoid D.

When d<=a^(-C_H s)K^(-C_H)+C_H, b>=a^(B s), choose δ<=a^(L s) with fixed L sufficiently large depending on B,C_H and the desired error exponent, q=1/2, ε=a^s. Hard M<=p^{-(1-o(1))/s} implies pe/b=o(s), since K factors p^{O(ξ)} absorb into an arbitrarily small extra age exponent. More explicitly pe/b <=C p sqrt(δ/b [(d+1)ln(2/a)+ln(2/ε)]), which is at most p sqrt(a^{(L-B-C_H-o(1))s} poly(ln 1/a)); choose L>B+C_H+10, increasing it as needed. This shows B0=O(sb). In extremely ancient regimes the term h_bin(τ) may not be o(sb) merely with ε=a^s; choose ε=a^{L' s} for fixed L'>B+3 (the additional logarithm changes only the harmless factor), giving h_bin(τ)=o(sb). Thus D(m||r)=O(sb) by the first construction.

In particular, if every actual old-compatible packet avoiding D has rank<=1−κ, then its incidence reference is a subprobability of mass<=1−κ, forcing D(m||r)>=−ln(1−κ). A fixed κ>0 contradicts the preceding hard comparison. This is a true original score exclusion of small-component parity/order gadgets whose old near-tight witnesses necessarily co-occur on D. It is not a claim that arbitrary cold two-bank relations have small components.

## 4. Corrected old-channel chain rule for a common approximate reference

R235 uses exact matched old P, w_x Pr(x∈K)=m_x. It also works for ANY one law P on actual w-compatible packets of old rank<=1, with positive reference r_x=w_x Pr(x∈K) (subprobability). Set the genuine channel P(K|x)=P(K)w_x1_{x∈K}/r_x. For actual prior ρ let D_ρ(K)=sum_{x∈K} w_xρ_x/r_x, posterior r_ρ(K)=P(K)D_ρ(K), and conditional t_K(x)=w_xρ_x/(r_x D_ρ(K)). The exact expansion, with a_w(ρ) the actual local optimum, is
 E_K D(t_K||a_w(ρ)1_K)=D(ρ||r)−D(r_ρ||P)−G_w(ρ)>=0.
All role-splitting, entropy repair, and chain arguments of R235 §§1–3 are unchanged: they only use actual compatible packets, the true channel, and local feasible prices. The exact extra aggregate price tax relative to m is E_{barρ_history} ln(m/r); when aggregate history prior is exactly m it is D(m||r), not amplified by minimum atom ages. If aggregate history is different, this identity gives the precise extra term, not automatic control.

For disjoint physical role supports, if D includes all actual forbidden compatible cross-pairs of a given sign over the SAME measured histories, the above packet law has zero wrong-role posterior mass for that sign on every such history. Thus R235's high Palm-tail term in that sign disappears, at the explicit common-reference tax. One may choose separate relations D for the two signs or their union when allowed; common aggregate precondition is not changed. Equality collisions for overlapping roles need independent payment and are not covered by this statement.

## 5. Remaining gate

The known native area estimate only controls weighted partner mass, not connected-component mass or the cardinal/dependence complexity of D. Choosing D from one old decomposition does not automatically control newly high-Palm edges in the replacement law. Need a structural theorem for the union of forbidden actual pairs across relevant histories, or an optimizing dual separating every possible avoiding old packet. CP01 establishes a globally admissible repair in the bounded-component case with an age-free entropy cost, but does not close arbitrary cyclic consistency. Independent audit requested.
