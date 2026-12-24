# R62 — Power-repair LP, actual packet witnesses without cancellation

PARTIAL. Safe worker and root. Strengthens the coarse R61 blocker/cancellation LP on a fixed actual compatible matching. Uses both price variations on one retained original induced graph and charges groups by **rank-relative** actual packet incidence. No edit to G.

## Exact theorem

Let disjoint genuine stable-compatible x_i→a_i have donors removed physically: X={x_i}, T=V\\X. Set raw prices u'_a=u_a+t_i ≤u_a+u_x, v'_a=v_a+b_i≤max(v_a,v_x), both increments nonnegative as in R61, leave all other prices old. Write
    ℓ_z=m_z[(u'_z v'_z)/(u_z v_z)]^(1/s), Z=Σ_T ℓ_z,
    Δ_i=ℓ_ai−m_ai=h0(x_i)+d_i.
Thus Z=1−m(X)+ΣΔ_i. They may not be feasible. For each sign w∈{u,v}, let J range over all TRUE matching-sign homogeneous packets in actual T, and e_J=[w'(J)−1]_+. Define true repair LP
    P_w=min Σ_T ℓ_z d_z^w
    subject to Σ_{z∈J} w'_z d_z^w ≥ e_J for every actual J, d^w≥0.
Any solution can be clipped to d≤1: use constraint for J minus clipped labels plus e_J≤Σ_clipped w'_z+e_remainder. Thus repaired prices w'(1−d^w) are feasible, allowing zeros by limiting approximation. Dual: λ_J≥0, Σ_{J∋z}λ_J w'_z≤ℓ_z, Σ_J λ_J e_J=P_w. Feasible primal (all ones), finite duality.

Both repaired prices together give genuine power contribution
    Σ_T ℓ_z [(1−d_z^u)(1−d_z^v)]^(1/s) ≥ Z−(P_u+P_v)/s
by Bernoulli (if d_u+d_v>1 RHS term nonpositive). Apply R139 exact proper cardinal comparison to ACTUAL T, f=|X|/n:
    P_u+P_v ≥ s[Σ_i d_i+Ψγ(f)].                          (62.R)
No optional cancellation or additional deleted blocker stock. Cardinal refund uses each actual donor once, full nonlinear term persists.

## Literal witness extraction from each true packet

Stable J: candidate real labels J plus x_i for every a_i∈J; old weight u_z on retained z, t_i on donor x_i. Total u'(J). Any vertex cover of the genuine positive conflict graph leaves a stable original set with assigned weight≤old u≤1. Therefore weighted integral cover≥e_J, fractional cover/matching≥e_J/2 (threshold 1/2). Actual conflicts only donor–retained or donor–donor; since J stable, any donor x_i to actual z∈J is literal x_i−z positive, a_i−z negative. Donor–donor conflict has source-source positive, recipients nonadjacent. Scale a true fractional matching to exactly e_J/2 (zero if e_J=0).

Clique J: replace every v-boosted recipient a_i by its actual source x_i (assigned v'_a≤v_x), leave unboosted labels. Distinct by original disjointness. Total v'(J), conflict graph uses actual nonedges. Same argument gives real fractional matching e_J/2, each conflict a literal reverse discriminator or reverse donor–donor collision with reference recipients forming original clique.

Average these actual witness matchings with dual λ, both signs. Combined mass
    ≥(s/2)[Σ_i d_i+Ψγ(f)].
Stable source i charged ≤ℓ_ai t_i/u'_ai, retained blocker z ≤ℓ_z u_z/u'_z. At recipient a_i these two tests together cost≤ℓ_ai because raw u_a+t_i=u'_a. Clique replacement source i charged ≤ℓ_ai, unboosted retained z cap≤ℓ_z v_z/v'_z; each physical candidate occurrence linked to exactly one retained label. Combined both sign receiver resource≤2ℓ. This is real witness packing with **same true packet J** and rank-relative label costs, not independent pair-compatible nominal graph. Summing conflicts uses actual fractional matching caps, not summing raw diagonal or all possible edges.

## Broad paid relation

For broad paid actual compatible pair law f_i, unaries≤D m, use R61 matching inclusion p_i=f_i/(D M_i). If d_i=a M_i, Δ_i=h0_x+d_i≤m_x+a M_i. Averaging ℓ_z over matchings gives Eℓ_z 1{z retained}≤m_z+Σ_{i:recipient=z}p_i(m_x+aM_i)≤(2+a)m_z. Thus both signs' aggregate true label tariffs ≤(4+2a)m, and pair tags are retained according to the actual edge and actual rank-relative witness. Jensen for Ψ gives lower total ≥(s/2)[Σp_i d_i+Ψγ(Σp_i/n)], no tangent slack. The coefficient s/2 can be worse than coarse cover's 1/4, but actual packet support and no cancellation are stronger; use whichever genuine hypothesis is relevant. Tag history may be attached from original law conditional on actual pair. NEW mixed face is not automatically paid after attaching.

## Remaining gate

The present LP has no H-safety fiction and obtains actual retained homogeneous packet contexts for every paid discriminator. It can still discharge all power repair on foreign labels or genuine crossing source-source collisions. No guarantee that the tag receiver lies in an original prescribed bank, or that all proper mixed projections are paid. Need a structural/score argument using these actual packet witnesses to localize on same marked history.
