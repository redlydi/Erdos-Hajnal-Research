# R91 CP06 — full max-price native + diffuse physical Hall into EVERY old saturated stable K

Independent audit lane discovered weighted-trace enhancement of CP04/05, directly checked. Original R35 stable sparse branch, t=s+ξ→0, t=p^-o, u_max≤2/p, one old rank bound m(T)≤e^{ξ/t} α_u(T)^{1/t} (R108 CP07). Let any source prior ρ≤D m with D≤p^A fixed exponent, and ANY actual saturated stable K, rank1. Closed contact D_x=K∩N[x]. Choose θ=1−√t, k=ceil(t^-1/2), φ=p^-1/4, b=(1−θ)e^-ξ D^-t p^(-t k/2)/8. Then b=p^-o. There is a genuine physical flow of mass ≥(1−o)b, rows bρ_x, cols u_y on this K, each literal closed contact cap
bρ_x min(1/k,u_y/u_x).
In particular both native price and diffuse conditional cap, not just cheaper direction.

**Weighted trace lemma.** For ANY fixed B⊂K, let L_B={x:u(D_x\B)<θ u_x}. For any actual stable T⊂L_B, saturated K's Hall inequality gives u(T)≤u(∪_{x∈T}D_x) (append K without closed neighbors to T). By union bound u(∪D_x)≤u(B)+θu(T). Thus α_u(L_B)≤u(B)/(1−θ), so m(L_B)≤e^{ξ/t}(u(B)/(1−θ))^{1/t}. No number-of-labels assumption and no independence of D_x.

**Capacitated mincut.** Divide rows by b; for cut B0⊂K with w=u(B0), deficit is
[∑_x ρ_x(1−∑_{y∈D_x\B0}min(1/k,u_y/u_x))_+−w/b]_+.
If w≥b, zero. For w<b, define U low rows with sum<θ. For each x∈U, heavy outside trace H_x={y∈D_x\B0:u_y/u_x≥1/k} has <k labels; remaining outside trace weight <θ u_x. Random B'=B0∪ independent φ thinning of K\B0. Event H_x⊂B' has probability≥φ^k, on which x∈L_{B'}. Therefore
ρ(U)≤D φ^-k e^{ξ/t}(1−θ)^−1/t E[u(B')^{1/t}].
Mean extra rank≤φ; Hoeffding from u_max≤2/p gives tail beyond w+2φ bounded by exp(−c φ²p). Since φ≪b, u(B')^{1/t}≤1, bound
ρ(U)≤D φ^-k e^{ξ/t}(1−θ)^−1/t[(w+2φ)^{1/t}+exp(−c φ²p)].
First term at w+2φ≤2b becomes 4^-1/t p^-k/4=o(1). Tail is o(1) uniformly since t=p^-o, D polynomial. Every remaining row loses at most 1−θ=√t in normalized deficit. This bounds all cuts, so max-flow yields theorem. Equality and any bounded list of actual forbidden labels may be removed at cost O(1/k) relative; actual K stays fixed.

Average over an ORIGINAL matched saturated K, inclusion m_y/u_y: columns≤m_y, and exact point ceiling
F(x,y)≤bρ_x m_y/max(u_x,k u_y)≤bρ_x m_y/max(u_x,u_y).
This is FULL native (both old prices in the stable sign denominator, not merely a directed one); no auxiliary source packet required, no rank-income comparison B_Y≪b. Source conditional row into fixed K still ≤1/k. Relative mass nearfull for arbitrary polynomially tilted actual bank. The sampled K is global old packet, not any prescribed distinct receiver bank.

**CP05 upgrade.** For existing full source master with every ordinary leave-one-out posterior ρ_i≤D m, take the same K independently of the entire master, apply this theorem conditionally per other labels, and remove foreign closed-trace union B_i. Integrated relative lost rank≤(r−1)(1/p+M)/b=o. Same physical source tuple plus r distinct private donors, all other source-donor signs negative, donors compatible in K, all original source signs. Within-arm conditional exact full original native point tariff after averaging K (divide by b): ρ_i(x_i)m_y/max(u_x,k u_y); donor column≤m_y/b. All counts/diffuse caps hold before averaging K. Shared K is not independent across donor arms, so do not claim product faces or required mixed positive contact to several sources.

This establishes that the previously missing cap max(u_x,u_y) is not an obstacle for arbitrary ordinary source priors into one OLD receiver packet. Remaining universal obstacle is prescribed receiving cofibers and common multi-positive contact, also all-age reference when D is superpolynomial. Complement mirror needs separate original high-v truncation at suitable b scale; not assumed here.