# R85 CP12 — heterogeneous receiver credit has exact finite-tag information ceiling

PROVEN by counter lane (disjoint tags), root extends to arbitrary overlapping soft tags on original actual labels. Strengthens R84 CP03 zero-credit obstruction. In particular simply certifying more heterogeneous positive debts on every viable intersection cannot rescue ancient narrow fixed receiver credit.

## Theorem
On original R35 owner take actual source demand submeasures a_i on V, ∑_i a_i(x)≤m_x pointwise, certified positive debts D_i (as R84 CP03). Define weighted old demand P(W)=Σ_i D_i a_i(W). Fix arbitrary nonempty actual receiver subset W of width w=m(W)≤1/p. Add leftover a_0=m−Σ a_i on W, D_0=0 for this leftover only. Write c_i=a_i(W) and ρ_i=a_i|W/c_i for nonzero parts, and actual tag I selected with conditional probabilities a_i(x)/m_x on X~m_W (so exact mixture m_W). Define old log debt B(ρ)=−s H(ρ)−E_ρ log(uv), and exception
 E_W=Σ_{i≥1} c_i [D_i−B(ρ_i)]_+ .
Then
  P(W)−C_ex(V\W)
    ≤ w [s I(X;I)−η−ξ log(1/(pw))]+E_W .
Here C_ex is exact same original receiver deletion cost, not a local surrogate. Thus if every nonempty measured restriction really certifies its debt D_i≤B(ρ_i), E_W=0. With at most k source tags plus leftover, I≤log(k+1), so W width≤p^-1 (k+1)^(-s/ξ) can NEVER have positive heterogeneous summand even when debts D_i vary arbitrarily. For any target Y satisfying this for EVERY W⊂Y its exact R84 CP03 receiver credit is zero. More generally positive narrow credit needs a real exception large enough or actual tag information > (ξ/s)log(1/(pw))+η/s. Tags may overlap or repeat and information, not raw multiplicity, controls the bound. No assumed viable narrow pieces: if they fail, charge E_W explicitly.

## Proof
CP03 old Euler identity (CP01 R84) gives exactly
 C_ex(V\W)=w[B(m_W)+η+ξ log(1/(pw))].
Every ρ_i supported on proper W has B(ρ_i)≥0 because old feasible prices and original proper comparison imply sH(ρ_i)+E log uv≤ξ log y_support(ρ_i)≤0. Thus leftover term can be added without undercount. Pointwise debt plus exception yields P(W)≤Σ_i c_i B(ρ_i)+E_W. True entropy chain for original soft tag:
 Σ_i c_i B(ρ_i)=−s w E H(X|I)−w E_mW log uv
                 =w B(m_W)+s w I(X;I).
Subtract displayed exact old deletion cost. All measures actual, no reweighted local rank assumed, no dependence on min atom. For uniform overlap tags with a_i identical conditional laws, I=0; splitting a tag independently of X cannot increase the information. Disjoint deterministic tags recover old partition entropy precisely.

Implication: the heterogeneous receiver polymatroid alone cannot supply universal narrow same-bank capacity via more certified debts for a fixed number of roles. Any method bypass must exploit measured nonviable exceptions, a different target-local variational receipt, or construct actual signed history directly. This is a sharp limit of that CERTIFICATE, not a counterexample to R35 or EH. Dependencies R84 CP01 beefeb69 / CP03 def965af, CP02/08/11 R85. Original prices only.
