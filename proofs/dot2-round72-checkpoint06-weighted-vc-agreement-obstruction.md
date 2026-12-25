# R72 CP06 — weighted one-inclusion obstruction and random physical projections

This is a fixed-H structural gate using the **actual** old R35 prices. It rules out a class of highly correlated unique-completion cycles even at arbitrary ancient scales, not arbitrary cyclic inconsistency. Independent direction by the audit worker; full proof below. Uses the rank floor from Astra R35 §1 (56fa40b), not R64 LOGCARD. No new optimizer.

## 1. Weighted shattering capacity

Let H be fixed, v a specified vertex, F=H-v nonempty and EH-certified, i.e. every F-free graph on n vertices has homogeneous set ≥n^δ for fixed δ>0. (If minimal forbidden H in a putative failure, minimality supplies this and may be used for F only.) Let X,Y,Z be pairwise disjoint actual vertex sets in an H-free original graph. Old u,v weights have stable/clique budgets 1, each ≤1. Set k≥2/δ an integer, ℓ_a=(u_av_a)^k/2 for a∈X. If W⊂X contains no induced F, each stock {a∈W:u_av_a≥r} has homogeneous set size at most 1/r, hence its cardinality ≤r^{-1/δ}. Integrate k∫_0^1 r^{k-1} #stock dr≤k/(k-1/δ)≤2. Thus ℓ(W)≤1. Since every actual trace family shattering W would realize the prescribed H-word on an induced F in W, each set shattered by the family S={N(y)∩X:y∈Y} has ℓ-sum≤1; same for T={N(z)∩X:z∈Z} and its complement.

If each of two families has shattered-set capacity ≤1, their union U has capacity ≤2+max ℓ≤5/2. Indeed the standard elementary Sauer inequality |family|≤#shattered subsets follows by splitting a coordinate into union/intersection and induction. If U shatters W with ℓ(W)>2+maxℓ, greedy addition finds subset A with 1<ℓ(A)<ℓ(W)-1. Complement pairs show strictly less than half of all subsets of W have ℓ≤1 (at least this pair has neither). Each of the two trace families has size at most that number by Sauer on W. Their union therefore cannot contain all 2^|W| words. This also applies after arbitrary restriction of the ground set to actual U0⊂X.

For finite family of subsets with max shattered ℓ-sum L, give each unit Hamming edge weight ℓ_a where its two sets differ exactly at label a. Total edge weight ≤L times #sets. Induct on a coordinate a. If U0 is the union of lower/upper traces and I0 their intersection, other-coordinate edge weight ≤E(U0)+E(I0), and a-edges weight ℓ_a|I0|. Shattered sets in U0 have ℓ≤L, those in I0 have ℓ≤L-ℓ_a because adjoining a yields shattering in the original family. Induction gives bound, with empty intersection harmless. Every induced subfamily inherits L. Greedy delete a vertex of weighted degree≤2L and orient its remaining edges outward. Thus actual unit-edge graph of S∪complement(T) on any restricted ground set has an orientation with weighted outdegree≤5; we use 6.

## 2. Arbitrary joint histories, exact weighted agreement inequality

Let Q be a subprobability measure on actual triples (x,y,z)∈X×Y×Z with x∈N(y)∩N(z). We do NOT impose independence or assume any y-z sign; if Q has a required y-z sign it is preserved. Let π_Y,π_Z be original reference probabilities and assume, for each label pair,
Q_{XY}(x,y)≤D π_Y(y) m_x^{1-gs},  Q_{XZ}(x,z)≤D π_Z(z) m_x^{1-gs}.
These are proper projection hypotheses, not a full-triple cap. Let S_y=N(y)∩X, T_z=N(z)∩X and real agreement debris
R(x,y,z)=(S_y∩T_z \ {x}) ∪ [X\(S_y∪T_z)].
For any deterministic inclusion rates 0<r_a≤1 on real a∈X,
∫ ∏_{a∈R}(1-r_a) dQ ≤ 12 D sup_{a∈X} m_a^{1-gs}/(ℓ_a r_a).          (VC1)

Proof. Independently sample a physical subset U0 of X with inclusion rates r_a. Retain histories with x∈U0 and R∩U0 empty, reweight by 1/r_x. Then S_y∩U0 and U0\T_z differ exactly at x. Group actual markers by these restricted traces; no priors are renormalized. The reweighted mass on a unit edge with difference x is at most D m_x^{1-gs}/r_x times either endpoint's total grouped reference mass (sum of π_Y and π_Z there). This follows by the actual pair caps and summing over marker identities; the larger trace always comes from S, smaller from complement T, and endpoints may have both types of markers without double counting. Orient unit edges as above and charge to their tails. Weighted outdegree≤6 and total reference mass≤2 give the right side of VC1, for each U0. Average the independent label sample: x inclusion cancels 1/r_x and the debris exclusion probability is precisely the product in VC1. Unlike heuristic sampling of abstract words, every trace here remains an actual old vertex on the same induced support.

## 3. Age-free quantitative consequences

R35 hard floor u_av_a≥K m_a^s, K=e^-ξ p^-ξ, and M=max m≤p^{-(1-o(1))/s}. For any fixed B>g+k use r_a=m_a^{1-Bs}; for sufficiently small s these lie in (0,1/2]. Then VC1 gives
∫ exp(-2 Σ_{a∈R} m_a^{1-Bs}) dQ ≤ 24 D K^-k M^{(B-g-k)s}.
Indeed ∏(1-r)≥exp(-2Σr) and m^{1-gs}/(ℓr)≤2K^-k m^{(B-g-k)s}. In particular
Q{Σ_R m_a^{1-Bs}≤L} ≤ 24 e^{2L}D K^-k M^{(B-g-k)s}.                 (VC2)
For D≤p^A, L=A0 log p and a target exponent A1 fixed, choose B>g+k+A+2A0+A1+10. Since K^-k=p^{o(1)}, the RHS is <p^-A1 for all sufficiently large p, uniformly over actual labels and ages. Thus any polynomial-mass such law is forced into histories with substantial **joint** atom-power stock in the extra positive or wholly negative cell. Exact complementary singleton-intersection atlases have R empty and therefore cannot carry polynomial diffuse mass under hard original floor for any fixed H with certified deletion F.

A direct original-price version: for any positive τ for which r_a=m_a^{1-gs}/(ℓ_a τ)≤1/2 on all a, VC1 yields
∫ exp(-2 Σ_R m_a^{1-gs}/(ℓ_a τ)) dQ ≤12D τ.
Consequently for a normalized Q Jensen gives E_Q Σ_R m_a^{1-gs}/ℓ_a ≥(τ/2) log(1/(12Dτ)) whenever the latter is positive; for mass b use normalized law and log(b/(12Dτ)). This is a joint physical agreement-inventory invoice.

## 4. Same-history branch and exact limitation

On retained histories with inventory >L, at least one of W11\{x}, W00 has inventory >L/2. Keep the more frequent fixed branch. Each selected cell has actual normalized prior proportional to m_a^{1-Bs}, dominated by 2m_a^{1-Bs}/L, without age-comparability. The existing conditional same-cell sign-flow gate (R71 CP16, under its atom-power hypotheses) then supplies a pair of distinct true labels of either chosen internal sign. Both see the original y,z with the same selected bit; original marker pair/sign untouched. This removes the exact complement-one unique-completion obstruction, even with arbitrary debris cardinality, provided its weighted inventory is small.

Remaining gap: the optimizer has not been shown to upper-bound the actual agreement inventory in the high-debris histories, and the W00 branch cannot be substituted for W11 when positive signs are prescribed. This result is not global cycle closure. In particular it uses H-freeness through F-certified shattering, not circular general EH; it supplies Dot-1 an exact common-history agreement certificate, not an automatic common apex.
