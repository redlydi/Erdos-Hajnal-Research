# R82 CP01 — original-score all-face exterior Hall on actual conditionally paid histories

PARTIAL. Continuation R81 CP17/19 (c12e806d7faa140f7cc3ae4cbc1da71708b64796, e9570fcbb4503ce411aef6d4524e72b7d3b05b14). Synchronized Dot1 R96 416cfec72b6ec89585c651853b4b83f4ab126d9b, Dot3 R194 04fff3e985ec423a63acf8f4b63d1236390edc7f (LOGCARD only, not imported), Astra CP13 d4c0d12d4309d9b8499805876e1e39f4c3bd9d59, Grok R3 02608ab3b22116892de8d1c510f055d47477b3f9.

## Statement

Original R35 LOG only. Use CP17's uniform union Hall inequality for any family of strongly diffuse conditional sources on ORIGINAL stocks A_z of old mass <=1/p, mixture <=m. Set its loss epsilon0 and delta_H=lambda log2/a, receiver sigma=m+(lambda m+pi)/a. Allow diffuseness margin sufficient for one additional conditional trim of fraction epsilon0. Let P(x,z) be actual source/history sublaw, total g<=1, source marginal <=m, h guard roles on disjoint banks, A_z actual source stock. Assume each conditional source prior P(x|z) has the required strong diffuseness. Set r_y=m_y^(1-Bs). Quantitatively assume for EVERY nonempty projected guard-position set S,
P(x,z_S)<=rho m_x product_{j in S} r_(z_j),
and sigma_y<=rho r_y, with rho tiny. These are conditional history face caps GIVEN x, not consequences of ordinary unconditional all-face caps. They hold for a measured true native forest rooted at x under a sufficiently increased exponent B, not arbitrary history.

Then there is one genuine exterior mixed tester law Q(z,y), row <=P_Z(z), supported on y outside ORIGINAL A_z and with both literal signs into A_z, of total mass at least g-O_h(delta_H+epsilon0+rho^(1/4)), and every nonempty projected face (guards and tester) bounded by product r. No inverse min atom or age-tier charge. Distinctness from all guards can additionally be imposed at loss <=h sum r_y², which is <=h M^(1-2Bs) when Bs<1/2. This does not claim x-y sign or that y lies in a specified OTHER bank.

## Finite LP proof

Take packing LP on actual arcs (z,y), with row bound P_Z(z), face caps prod r. Suppose optimum <g-epsilon, 0<epsilon<g. Dual nonnegative row f(z) and face weights l_F, total cost <g-epsilon. Let F0={z:f(z)<=1-epsilon/2}; P_Z(F0)>=epsilon/2 since row cost alone is <g-epsilon. Mark expensive faces l>=c=epsilon/2^(h+2). Every arc from F0 contains an expensive face (at most 2^(h+1)-1 nonempty faces). Sum product-r tariff of expensive faces <=1/c.

Independently sample actual guard labels at probability r. Each z in F0 with every guard sampled is selected; amplify its original source submeasure by 1/prod r_z. Let S_x be random total amplified source. E S_x<=m_x. With disjoint guard banks the overlap of two guard records is exactly the common-coordinate set. Expanding variance and grouping nonempty overlaps bounds
Var S_x <= sum_{nonempty S} sum_{z_S} P(x,z_S)^2/prod r_zS <=(2^h-1)rho m_x².
(The first upper bound may double count, harmless; each covariance ratio minus one is at most the sum over its nonempty common-coordinate subsets of the reciprocal products.) Common pointwise clipping min(1,m_x/S_x) costs expected source mass <=2^(h/2)sqrt(rho). Drop selected tags containing expensive guard-only faces: expected amplified mass equals original mass, <=rho/c using guard projection upper bounds. Drop clipped tags retaining <epsilon0 initial amplified mass (expected loss <=epsilon0); remaining source conditionals retain strong diffuseness and original bank A_z unchanged.

Every surviving selected tag has all its actual eligible mixed testers in K(sample), the union of y for which an expensive face containing y has its guard labels sampled. Consequently
E sigma(K)<=sum_{expensive tester-containing F} sigma_y product r_guards<=rho/c.
This includes singleton y faces, whose guard product is 1. Apply CP17 overlap union inequality to the remaining actual amplified clipped source family (mixture <=m exactly) and use that its tester union is in K. Expectation gives
(1-epsilon0)(epsilon/2-2^(h/2)sqrt(rho)-rho/c-epsilon0) <=rho/c+delta_H.
For epsilon greater than a sufficiently large h-dependent constant multiple of delta_H+epsilon0+rho^(1/4) this is impossible (rho<=1, rho/epsilon small). Thus the primal has stated mass. Distinctness collision bound follows from the actual two-position face cap, summed along diagonal; no independence assumption. Attaching source x using original P(x|z) retains the source/history sublaw dominated by P; FULL x-containing face caps need a separate conditional bound on x given z, not implied by the above. Aggregate source/tester arc cap can use sigma or face caps if combined with explicit conditional source caps.

## Boundary

Uniform CP17 applies to all clipped amplified source families because membership eligibility is tied to original A_z, not a resampled substock. This removes CP19's need to multiply a per-history conditional source density on *genuine conditionally paid histories*. For arbitrary currently missing signed placement there is no initial measured conditional history law. Exterior tester y may be foreign to the prescribed receiving role and opposite wings remain unmeasured. No proof of cyclic consistency or LOGCARD transfer.
