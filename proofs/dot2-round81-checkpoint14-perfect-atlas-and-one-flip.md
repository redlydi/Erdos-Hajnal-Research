# R81 CP14 — quantitative perfect-atlas native receipt and saturated one-flip law

PARTIAL. R35 original Nash packet laws and CP08, actual physical labels. Independent audit lane derived and proof checked below.

## Original quantitative perfect-atlas receipt

For h>=3 sample h independent exact original saturated stable packets, with physical copies tagged by packet. Treat equality as red conflict. Old u rank on each physical stable stock is <=1. Apply CP08 pair pruning and bad-center deletion, giving a chordal graph on retained copies, with total removed vertex u mass <=C_h D and removed red conflict native cost <=2D, where D=sum pair native surpluses. This uses the PEO part of CP08, not its no-clique hypothesis. Any stable set of the remaining repaired graph can be made stable in the original copied graph by paying <=2D old u rank (delete cheaper endpoints of deleted red conflicts, equality included). Therefore u/(1+2D) is stable-feasible there. For each retained copy of x let v'_x=v_x/n_x, where n_x is the number of copies of x in the FULL atlas. Any clique in the repaired graph projects to a real clique of distinct original labels and its v' sum <=1 (multiple copies use at most their original v). Hence v' is clique-feasible.

For a finite perfect graph, clique inequalities describe the stable-set polytope, so the dot product of a stable-feasible price and a clique-feasible price is <=1 (apply the stable-set polytope theorem, independent of EH). Chordal graphs are perfect by reverse greedy coloring on every induced subgraph. Equivalently one can use the classical perfect-graph weighted coloring theorem. Thus sum over retained copies of u_x v_x/n_x <=1+2D. Removed copies contribute at most their u sum (v<=1), so summing over DISTINCT physical labels sampled gives <=1+(C_h+2)D. Average independent packets, P(x included in one packet)=m_x/u_x. Then for EVERY h>=3,
sum_x u_x v_x [1-(1-m_x/u_x)^h] <= 1+(C_h+2) binom(h,2) Gamma_u,
Gamma_u=sum_{actual red or equality}m_xm_y/max(u_x,u_y)-1.
Blue/clique mirror interchanges u,v. No atom age cutoff. This sharpens the exact Gamma=0 veto. If E_m v=e>0, take h=ceil(3/e). If h max(m/u)<=1/4 (e.g. e>=p^-A in the hard singleton regime), LHS >=(7/8)h e by elementary Bernoulli expansion and is >2. Since C_h=O(h³), Gamma_u>=c e^5. Ultraancient e can be extremely small, so this is not uniform polynomial at scale p without a further age estimate. Nor does it give the UPPER Gamma bound needed for CP11 path repair.

## Saturated ordered-parity stack: robust literal one-flip

Use exact ordered-parity classification of CP07 for a missing desired h-ring, common level masses q_l and two equal phases per level. Each seam between different levels imposes one consistent ordered direction (after expressing signs as agreement with the missing word); within a level its matching phase permutation has odd total parity. Fix any odd nonzero number of flipped seam bits.

If some level has mass >=1/(2h²), all h independent labels lie in this level with probability >=(2h²)^(-h). The demanded phase equations now have even total parity (the original odd one was toggled odd times), exactly two solutions, so probability >=2^(1-h)(2h²)^(-h).

Otherwise iid levels are all distinct with probability >=1-binom(h,2)/(2h²)>1/2. If the flipped subset is proper (so the comparison directions are mixed), they form an acyclic orientation of the simple cycle, with at least one linear order satisfying them. Conditional on distinct iid levels each ordering has probability 1/h!, so probability of literal desired/flipped word >=1/(2h!). This second argument is not applicable when ALL seams are flipped: the comparisons then remain a directed cycle. In that case the first same-level argument gives positive mass, but without a large level no constant product bound has been proved. A single flip always qualifies.

All roles remain on their prescribed banks, product sampling uses the exact original b priors, and every face inherits product prior caps before conditioning. This result is independent of atom ages; it is a paid alternative word, not the missing prescribed word, and does not resolve foreign chords.

## Context

Astra CP13 d4c0d12d4309d9b8499805876e1e39f4c3bd9d59 remains a genuine obstacle to gluing from marginals. CP07 saturation may not follow from near saturation (CP10). Both receipts are independent of LOGCARD.
