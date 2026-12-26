# R104 CP03 — simultaneous capped two-rank receipts and exact true-quotient score

**PARTIAL.** Audit lane proved a stronger use of CP01 44b1af774cdd1d0e0ee182dd5a75ee08d6164ea5: product income costs exponent t rather than 2t, and fixed-tolerance local Rödl yields a strict ORIGINAL proper-support score test on an actual cold quotient. Inputs R35 §1,3 (56fa40b5868f6d734115c2f08eca4e3cd4695d16), weighted prime-clone Rödl in R23 aa5c84ba7ed91d0088025f30620a8a92d847e7b3, R69 CP14 7146642cc5af24234e356acd09ad149f8d5bbbb9. This does not claim high chromatic mixed shadow implies global placement.

## 1. Simultaneous trims on one true stock, two old-price receipts

Use CP01 clipped actual ν<=L m (L=O(log p)), q_i=ν(B_i)>=m(B_i)^2/3 on actual disjoint proper cells B_i of m_i>=p^-D, fixed D. Let ρ_i=ν|B_i/q_i. For each sign w=u or v define κ_i^w maximal expected OLD rank of a random actual stable/clique packet in B_i subject to weighted inclusion coordinatewise <=R ρ_i, R=p^C. R35 Theorem 2 finite LP dual gives
 κ_i^w=min_{0<=f<=1} [max_{actual witness I subset B_i} sum_I w_x f_x + R E_ρ_i(1-f)].
Because κ<=1, at a minimizing f the actual high set S_i^w={f>=1-ε} has ρ_i-loss<=1/(R ε) and rank_w(S_i^w)<=κ_i^w/(1-ε). Intersect BOTH high sets S_i=S_i^u∩S_i^v, same physical stock. Then
 κ_i^u κ_i^v >=(1-ε)^2 α_u(S_i)ω_v(S_i)
 >=(1-ε)^2 exp(eta) [q_i(1-2/(Rε))]^t.
This is product exponent t, not 2t. Both receipts are distributions of actual old feasible witnesses on ORIGINAL B_i; their maxima need not lie inside the trims. The trims only LOWER bound their true incomes. No incompatible local price optimization.

For any family of cold announced nominal stable pairs (actual symmetric C^u_ij<=h from CP01), combine the u-receipts independently on each index set I where all such pairs are cold. Expected endpoint deletion <=R² L² m_i m_j h/(q_i q_j) per pair <=9 R² L² p^(2D) h. Same for v and cold announced clique pairs. Since k<=p^D, total error <=δ=9R² L² p^(4D) h. Thus on the nominal quotient both prices κ_i^u/(1+δ) and κ_i^v/(1+δ) are feasible, using exact old budget one on each true union. The nominal graph needs not be physically induced for this intermediate capacity statement; to use R35 on it one MUST find real representatives.

## 2. Fixed-H local sparsity rebate, retaining both ranks

The ordinary mass lost by both trims is tiny uniformly over cells: with E=B_i\S_i, ν(E)<=2q_i/(Rε), while ν(E)>=m(E)^2/2-Delta. Choose polynomial R sufficiently large depending on D and ε's fixed exponent and choose CP01 clipping parameter B correspondingly; then m(E)=o(m_i). 

Use fixed-tolerance weighted Rödl on actual S_i, as justified by prime forbidden supergraph/independent-clone blowups in R23 (the class is fixed H-free, no EH of H invoked). At any fixed tolerance e^-K0, K0>0, obtain an actual fractional stock 0<=σ<=m|S_i of mass w_i>=c_(H,K0) m_i and relative sparse-sign row maximum <=e^-K0 on its actual support, after choosing a fixed smaller tolerance if needed. The atoms are ultra-small so max relative atom negligible. It is not necessary to round fractional stock into a vertex subset: use its ACTUAL prior ρ=σ/w_i on its actual support, which is proper. R35(2) with original normalized ranks on S_i (or the smaller support, whose ranks are no larger) and the inequalities D(ρ||m)<=ln(1/w_i), activity >=0 imply
 α_u(S_i)ω_v(S_i) >= exp(eta-xi) w_i^s [p y_supp(ρ)]^-xi
 >= exp(eta+(K0-1)xi) p^-xi [c_(H,K0) m_i]^s.
For fixed K0 and s/xi→0, take ε=o(xi) to get
 κ_i^u κ_i^v >= exp(eta+(K0-2)xi) p^-xi m_i^s
eventually (enlarge the subtraction 2 by any fixed small slack). Both ranks undergo one intersection trim, so no sequential loss of independent widths. This avoids conditioning on unknown local optimum or transferring an auxiliary measure as reference. Applicable in unresolved hard s log p>=1, where xi>=s>=1/log p, hence fixed inverse polynomial errors are o(xi).

## 3. Strict actual quotient exclusion

Let selected B_i have total original r=sum m_i and max m_i<=(1+γ)/p. Assume on EVERY pair between selected cells at least one of the two conflict averages C^u_ij,C^v_ij is <=h. Announce blue if stable-conflict cold, red if clique-conflict cold (choose any if both; ordinary complementary densities rule out both for h<1/2). Because original prices <=1, the actual ordinary wrong-sign conditional product probability is <=h. Independent actual m|B_i representatives satisfy ALL the announced signs simultaneously with positive probability when k²h<1 (union bound). This is an induced proper graph Q on actual representatives; k<=p^D<<|V|. Push original masses β_i=m_i/r onto them. For any nominal red neighbors j of i, original row sparsity gives
 (1-h) sum_j m_j <= E_(x∼m|B_i) m(N(x)) <=1/p.
Hence y_Q(β)<=max(1+γ,1/(1-h))/(p r). These are actual Q signs, never edited. From §1 prices and §2 product, evaluating the ORIGINAL score at β yields
 L(Q,β;κ^u/(1+δ),κ^v/(1+δ))
 >= eta+(K0-2)xi + s ln r - xi ln(p y_Q) -2 ln(1+δ)
 >= eta+(K0-2)xi + t ln r -xi ln(max(1+γ,1/(1-h))) -2 ln(1+δ).
All entropy H(β) terms cancel EXACTLY with the s ln m_i product term. In particular for ANY fixed r0>0 and bounded γ (e.g. γ<=1), choose K0 fixed larger than 5+2 ln(1/r0)+ln(1+γ). Take R polynomial, ε and h sufficiently tiny fixed inverse powers, δ=o(xi) in the hard regime. Then no such actual collection with r>=r0 can exist: the proper graph Q would have strictly positive score, without assuming any positive lower bound on eta. Constants in weighted Rödl may depend on fixed H,K0, not p or atom ages. If xi superpolynomially small the stated fixed-power error comparison is not justified; do not extend silently (that is outside s log p>=1).

This is a capped-OLD-price version of the true quotient test, stronger than multiplying two equal α- and ω-income floors. It applies to wildly unequal cells with specified polynomial minimum widths, not just equal panels, and both local ranks use the SAME actual trimmed physical stock. Equivalently for the graph whose edges are pairs BOTH conflict averages exceed h, every independent set of such fine partition cells has original mass o(1) in this hard regime (for each fixed r0 choose K0 and thresholds as above). The quantifiers matter: thresholds may depend on r0, so no one threshold is inferred for all varying r0. R69 already had a bounded-color mixed-shield exclusion; this version has direct rank witnesses and the stronger exponent-t price product. No assertion that arbitrary large mixed cliques have a compatible global cycle.

## 4. Exact new reference growth (additional original-price tool)

On any actual proper C with c=ζ(C)>0, R103 rank floor gives flat OLD stable packet with mean γ=(1-t)e^eta c^t, coordinate incidence γ ζ_y/c, by CP01 layer-cake with ζ (no clipping if used within this comparison). Define S_ζ(x,C)=sum_{y in N(x)∩C} ζ_y/max(u_x,u_y), and C^+=C∪{x:S_ζ(x,C)>=θ c}, 0<θ<1. Take a true maximum stable I in E=V\C^+. Delete cheaper endpoints between independent flat C packet and I. For each x∈I expected deletion <=u_x γ S_ζ(x,C)/c<θγ u_x. Consequently (1-θγ)α(E)+γ<=1. If E is empty result trivial; otherwise it is proper and α(E)<=1-(1-θ)γ. Original ζ rank constraint gives
 ζ(C^+)>=1-exp(-(1-θ)γ/t)
using eta>0 and log(1-z)<=-z. Exact all-age growth, with no transfer of optimizer. For ordinary m-native cut versions clip to ν as in CP01 and retain its total mass explicitly. Iterating this gives broad reachable stocks, NOT a direct edge or simultaneous prescribed pattern. Root-cold/both-dark residual still need a structural containment/transport argument.

## 5. Remaining barrier

The quotient score test rules out genuine physical near-modular decomposition, but absence of cyclic law need not create pairwise cold cuts. The CP02 cloned triangle obstruction shows why AP/omit-one alone cannot manufacture every cross chord; full R35 required. Need derive either actual sign-coherent partition under no-J or direct higher-order exact placement. R245 free word panels and certified substitutions cannot simply replace pinned histories. Full Cyclic Consistency/EH remain OPEN.
