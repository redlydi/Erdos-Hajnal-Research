# Round 49 — Conditional heavy-pivot gate and price-diffuse fixed histories

**PROVEN.** Coldness of the full conditional native/atom-power problem itself supplies a dispersion hypothesis on arbitrary frozen physical histories. This is stronger than merely presuming comparable atom ages, but not a proof of the required light-sector placements.

## 1. Actual input and the complete direct heavy-sector law

Use Astra R35's original owner, original positive m, u, v and K with uv≥K m^s, K≥p^-2, u,v≤1. Fix required sign e; w is the consumed old price (u for positive edge, v for negative edge). In particular w_x≥K m_x^s. Let P be a true probability law of h≥2 distinct physical labels (b,x,y), with b the ordered tuple of h−2 fixed history roles, actual prescribed cofibers X_b,Y_b disjoint. All literal pins and required signs hold, including xy=e. Every nonempty proper original projection P_I has bound D prod_{i∈I}m_i^(1-ds), D≤p^A fixed, d fixed. In h=2 this means both unaries. Write β_b=P(b), σ*_b=P(X|b), τ*_b=P(Y|b); these are its own true conditional priors. If the gate specifies other conditional priors σ_b,τ_b require explicit domination σ*_b≤D_1 σ_b, τ*_b≤D_1 τ_b on the intended histories. Never assume this domination for different priors.

Fix ε=p^-E, E>0 fixed. Discard histories β_b<ε prod_{z∈b}m_z; total loss≤ε, since sum of products over all histories≤1 (for empty history β=1). Given any B>0 fixed, call a real pair heavy if
    w_x≥w_y and σ*_b(x)≥p^-B w_x,
or
    w_y≥w_x and τ*_b(y)≥p^-B w_y.
Ties resolved by a fixed role order. Let Q be exactly P restricted to the surviving histories and these heavy pairs. Then Q is one actual sublaw of the original required-sign graph and history frame, and
    Q(x,y|b; unnormalized restriction of P_b) ≤ p^B σ*_b(x)τ*_b(y)/max(w_x,w_y).
Here the displayed Q conditional means Q(b,x,y)/β_b, with the original history weights, not renormalization at surviving histories. Proof: in the first case P_b(x,y)≤τ*_b(y), and p^B σ*_b(x)/w_x≥1. Symmetric in the other case. Thus on each actual b the required old native bound holds also with σ_b,τ_b at multiplier p^B D_1² if those dominate. No bank, edge, or history was changed.

The proper face caps all survive because Q≤P. For its full face, use the two *proper* input caps
    β_b σ*_b(x) ≤ D prod_{z∈b}m_z^(1-ds) m_x^(1-ds),
    β_b τ*_b(y) ≤ D prod_{z∈b}m_z^(1-ds) m_y^(1-ds).
Multiply and divide by β_b≥ε prod_b m_z. Since max(w_x,w_y)≥K m_x^s and also ≥K m_y^s, this gives
    Q(b,x,y) ≤ p^B D²/(ε K) prod_{z∈b}m_z^(1-2ds)
                        m_x^(1-(d+1)s) m_y^(1-ds).
In particular the uniform full atom exponent d'=max(2d,d+1) suffices for ALL faces and factor ≤p^(B+2A+E+2). The native and full atom caps hold simultaneously on the same labels. For h=2 the empty products and β=1 are used. This proof neither assumes nor concludes any relation of the atom ages of b,x,y.

Consequently, if every target full LP with fixed polynomial inflation of conditional native and atom caps is superpolynomially cold, the original mass of the heavy sector is at most ε+poly times this cold capacity, for every fixed B,E. (Scale Q by the largest applicable inflation when the LP uses a smaller fixed normalization.) If it is polynomially visible, the gate succeeds outright. This is an exact old-price direct return, not a separate receiver hypothesis.

## 2. Coldness produces conditional price dispersion

Fix any polynomial arity k≤p^C, and choose B larger than all fixed normalizers below. Trim low histories as before and the literal heavy pairs. In each remaining history orient each pair to the larger consumed old price, split into the two literal pivot types, and discard orientation sectors of conditional mass less than δ=p^-E'. Their TOTAL lost P mass is ≤2δ, regardless of history count. Normalize each other sector at its true conditional mass r≥δ. Because the untrimmed actual pivot marginal at each light pivot is <p^-B w, its normalized pivot law λ_b satisfies
    sup_z λ_b(z)/w_z ≤ p^(-B)/δ.
This follows even if conditioning on the complete fixed history initially makes old atom-power unaries fail. R49 price-pivot replay now applies within each such b. The statement of the dispersion uses actual consumed prices, not an ordinary or atom-power cap inferred from the old unconditional projection.

The conditional mixed foreign pair law from the replay is at most poly σ*_b(x)τ*_b(y)/max(w_x,w_y) when measured back at the true sector weights (normalization costs at most δ^-1); it also inherits the full (b,x,y) atom cap above, with the replay multiplier. However the same formula must NOT be summed over omitted history coordinates to assert all proper mixed projection caps, because sum_z m_z^(1-2ds) need not be bounded. A sufficient measured condition is that for every proper history projection b_I,
    sum_{b extending b_I} β_b σ*_b(x)τ*_b(y)/max(w_x,w_y)
       ≤ p^A' prod_{z∈b_I} m_z^(1-D's) m_x^(1-D's)m_y^(1-D's)
for fixed A',D'. No such condition follows merely from the original proper caps. The heavy sublaw has no such issue, as EVERY proper projection is inherited from P. Light replay can be used without this condition for the two-bank conditional native problem alone, or in the full problem if all those shadow projection bills are independently paid (e.g. existing measured sufficient conditional caps).

This identifies a first rigorous gain over the R48 history-first restriction: heavy consumed-price pivots on arbitrary histories no longer require a separate log-age assumption. It does NOT solve the light sector, eligibility in arbitrary histories, or arbitrary fixed-H extraction. No assertion about a native denominator relative to a different global pair prior is made.
