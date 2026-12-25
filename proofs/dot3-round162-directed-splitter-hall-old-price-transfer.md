# Round 162 — Directed splitter Hall from exact old-price transfer

**PROVEN directed full-coverage splitter law at measured occupancy odds; Narrow-role width OPEN.** R161 gave a full Hall law of undirected distinguishing vertices for microscopic disjoint pairs, with a radius-size condition. We now force the SPECIFIED separating orientation for every pair whose original compatible-price occupancy satisfies an explicit inequality. In particular every actual pair canonically has a paid direction, and both directions can be paid simultaneously unless old occupancy odds are very unbalanced. No actual reference change, radius-size threshold, bank width, atom equivalence or literal matching graph is used in the Hall inequality. The price transfer is feasible on the SAME retained graph by genuine directed-neighborhood inclusion; its proof treats all pairs simultaneously. The product/native cap and eligibility in the original opposite bank remain OPEN.

Synchronization Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 fdaffb6cf492394dbfc680412bc5eae7a5c86fb3; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: actual R159 exact fixed-reference R64 logcard star tariff; actual R161 undirected twin-pair Hall. No new agents, Codex or Lean.

## 1. Statement

Use the separately selectable R64–R65 owner, with original positive m,lambda,u,v, full fixed-reference Gibbs power comparison exponent S<=1/2, true actual proper deletion tariff T_F from R159:
    S [sum_{x outside F} m_x Lambda_x^(1/S) -(1-m(F))]
               <=T_F<=S m(F)                           (162.1)
for every actual feasible two-price trial on true retained graph. Lambda is product ratio to original prices; F empty exact bound <=0, F all labels shall be handled trivially below. Sharper T_F<=E m(F)-(zeta-chi)|F|/n+xi C_star m(F)^2 remains available. No assumption whatsoever about individual bank sizes.

Let M be any family of pairwise vertex-disjoint ACTUAL pairs i=(s_i,t_i) with chosen orientation, literal sign e_i of each pair (edge or nonedge, may vary), and old compatible price w^i=v for positive signs, u for negative. Thus s_i,t_i are compatible for w^i; this deliberately differs from the native conflict denominator. Define actual directed splitter neighborhood
    D_i^s = {z distinct from s_i,t_i:
                    sign(s_i,z)=e_i and sign(t_i,z)=opposite e_i}.
The desired orientation is from s_i towards z. Pick a common kappa>0 and assume for EVERY chosen directed pair
    m_si / w^i_si >= (1+kappa) S m_ti / w^i_ti.          (162.2)
Put b_i=min(m_si,m_ti)>0. Then for EVERY subset I of actual tags,
    sum_{i in I} b_i <= (1+1/kappa) m(union_{i in I} D_i^s).
                                                               (162.3)
Consequently there is a SINGLE actual directed splitter law with exact tag masses b_i and tester cap (1+1/kappa)m_z. In particular, if f is any true weak actual pair law on these tags with unary atom-pay cap f_i<=D m_si^(1-a) and <=D m_ti^(1-a), 0<=a<1, then on the R65 owner (uniform original c1/n<=m<=C1/n) the f-projection can be kept EXACTLY with tester cap
    (1+1/kappa) D (n/c1)^a m_z
       <= (1+1/kappa) D (C1/c1)^a m_z^(1-a).              (162.4)
These are genuine correctly oriented physical edges/nonedges, not separate donor existence. This is a union Hall/paid unary result, not a product arc cap.

In particular orient each pair by the larger original compatible-price occupancy m_x/w_x (ties arbitrary). Then (162.2) holds with kappa=(1-S)/S and column factor 1/(1-S), nearly ONE at small S. This canonical receipt, though not necessarily the orientation the target wants, holds for all disjoint actual pair tags independently of signs, original pair sign density, reference ratios, and n. If an originally prescribed orientation has occupancy ratio >=2S it too works with kappa=1; if the opposite orientation ALSO has ratio >=2S, both directions can be covered in one joint family with tester cap 4 m_z at b_i tag mass each (see section 4). No assertion that both odds conditions must hold.

## 2. Simultaneous genuine price transfer under a real directed-splitter deletion

Fix ANY tag subset I, let F=union_{i in I} D_i^s (actual labels), d=m(F). Discard those selected pairs hit by F (either endpoint). The discarded sum b_i is <=m(F), since pairs disjoint and b_i<=old atom of either endpoint. Let R be surviving pair indices. If d=1 the desired bound trivial. Otherwise on actual T=V minus F, each surviving pair s_i,t_i has the exact directed dominance
    every exterior label compatible to s_i for sign e_i
                    is also compatible to t_i.
Here exterior means any retained label distinct from the two, including labels of other surviving pairs. It follows directly from removing D_i^s; no approximation or row-cluster assumption.

On T transfer, for every surviving i, its entire compatible price w^i_ti from t_i to s_i, setting that price at t_i to zero. Opposite-sign price at both endpoints unchanged by this pair. Do both types of transfer on their own price vectors simultaneously; disjoint supports ensure each label has at most one altered price. We prove each actual transferred price vector is unit feasible on T.

Fix one sign w, and any actual w-compatible packet J in T. Consider only pairs of that sign. Transfers where J contains both endpoints cancel exactly. Transfers where it contains only mate t_i decrease weight. Those where it contains source s_i but not mate t_i increase weight by w_ti. APPEND all these missing actual mates to the original J. Each appended mate is compatible to every old label of J: its source is compatible to all old J labels, including itself by the explicitly compatible actual pair sign; for the other old labels this is true directed dominance on T. Distinct appended mates t_i,t_j are also compatible: t_i is compatible to actual s_j in J, and by j's dominance t_i is compatible to t_j. This uses all physical labels and the actual sign, not independent pairwise capacities. Thus enlarged packet is truly w-compatible in T, original weight <=1. Actual transferred weight of J is no larger than that enlarged OLD original weight (negative transfers can only help). Hence new feasible rank price. Same proof for the other compatible sign on its own selected pairs; all unchanged/exterior labels accounted. No new graph, no contraction, no reliance on H-free substitution closure.

## 3. Exact gain and actual deletion tariff

Keep original reference on T normalized as in the actual comparison, optimize prior by exact Gibbs. With no change in pair product except from its one transferred compatible price, a surviving pair changes its original power partition contribution from m_si+m_ti to
    m_si (1+w^i_ti/w^i_si)^(1/S).
Bernoulli's convex inequality (1+t)^(1/S)>=1+t/S yields gain
    >= (m_si/w^i_si) w^i_ti / S - m_ti
    >= kappa m_ti >= kappa b_i                          (162.5)
by the measured directional condition. This is strict whenever actual pair has positive old masses. Price zero at t_i is legitimate trial (zero Gibbs contribution), not a forbidden transfer of mass. Sum over all surviving pairs: actual partition excess >=kappa sum_R b_i. Apply (162.1) to BOTH transferred price vectors together, whose feasibility was proved on T; no double counting of gains since pairs disjoint. Thus
    kappa sum_R b_i <= T_F/S <= m(F).                    (162.6)
If F empty same comparison gives no surviving nontrivial transfer; if F=V bound trivial. Restore discarded b_i<=m(F); this proves (162.3). The sharper real star tariff yields the optional quantified refinement
    sum_{i in I} b_i <= m(F)+ T_F/(S kappa)
for proper F. No radius cost from moving original reference within a pair; only the real F deletion comparison already paid. No atom ratio needed in this theorem or its gain bound.

Flow proof: literal bipartite tag→tester graph with arcs z in D_i^s (one edge per true sign witness), tag supply b_i, column L m_z, L=1+1/kappa. For every tag subset its true union of neighbors satisfies weighted Hall (162.3); finite maxflow/mincut supplies one common law with exact row b_i, column cap L m. Every output z distinct from both endpoints has the DESIRED two signs. To retain f exactly, multiply row i by f_i/b_i<=D(n/c1)^a when actual uniform atoms apply and both original unary caps given. Sum column bound and use n m_z<=C1. This proves (162.4). Sampling a row and tester then yields a physical signed triple with all original tag projection constraints; this does not assert any other guard sign.

## 4. Both directions and exact imbalance obstruction

Canonical direction (larger original occupancy) satisfies (162.2) with (1+kappa)S=1, i.e. kappa=(1-S)/S. Thus the Hall column factor is 1+S/(1-S)=1/(1-S) without requiring prior dominance rho<=D m. Under true arbitrary atom-paid f the stated row rescaling gives exact paid tester unary.

For fixed pair with prescribed source s, define odds
    R_s=(m_s/w_s)/(m_t/w_t)>0.
If R_s>=2S then desired direction has kappa=1. Reverse direction has odds 1/R_s and also qualifies precisely when R_s<=1/(2S). If S=1/2 the interval is the equality point; at smaller S very heterogeneous odds are allowed. For all disjoint pairs satisfying both, to obtain a law on duplicated ORIENTED tags with supplies b_i per orientation, use any subset of duplicate tags: keep at most one orientation per pair, retaining at least half the total b-mass, apply (162.3) to that disjoint actual pair family. The neighbor union of retained oriented tags is contained in the original tested union, hence total tested b-mass<=4 m(union); weighted Hall gives tester cap 4m. This is actual simultaneous coverage (not a product law for two testers). If only one desired orientation passes, its supply alone can be given cap 2m. One can mix separate oriented tag subsets in the same Hall test by the same argument. The two eventual tester vertices might coincide if their true signs allowed it, but for opposite strict orientations of one pair their D-sets are disjoint by definition, so any two actual witnesses for THAT pair are distinct; further adjacencies unverified.

Failure of the useful fixed-direction odds gate is hence concrete: for desired direction s, original old compatible price obeys w_s/w_t > (m_s/m_t)/(2S). Original product Gibbs also gives exact ratio of opposite price
    other_s/other_t = (m_s/m_t)^S (lambda_t/lambda_s)^c (w_t/w_s),
so the imbalance is measured, not inferred from global graph density. No proof that such extreme directional ratios cannot occur in arbitrary pinned histories. One cannot silently swap source roles if the target sign prescribes them.

## 5. Audit and exact remaining gap

Analytic audit: real F contains all DESIRED directional distinguishing labels only, not necessarily reverse distinguishers; after deletion true dominance is one-sided and sufficient for append-mate argument. Compatibility between two added actual mates was explicitly verified via the two source constraints on the same retained graph. No invented representatives, graph edit or normalized new local price argument. Transfer ratio only changes one price per given label, so summing Gibbs gains valid even when edge/nonedge tags mixed. Exact full star tariff applies to the actual retained graph; no size requirement or moving reference relative to original curvature. Bernoulli lower gives correct strict factor, exact discarded charge at min prior atom avoids old ratio penalty. Hall flow is on actual directional tester sets, preserves original f precisely after row rescaling but not product caps. No Lean/new agent.

What improves: R161 direct Hall could select either direction, needed explicit large-order radius threshold and c1/C1 dependent gain. R162 supplies a same-owner directed law with universal factor 2 at odds threshold 2S, and always one canonical direction with nearly unit capacity, without absolute width, matching-only hypothesis or n-size threshold. This is distinct from R160's signed saturated packet receipt: it need not select a saturated packet, but covers every actual pair tag of the qualifying direction.

**First remaining implication:** turn this exact directed unary Hall law into a product-paid direct return on the required other pinned bank, or derive original score contradiction from the small arc-cap obstruction; additionally pay the undesired extreme directional odds if the actual role fixes the source. Neither separate unaries nor reverse-orientation witnesses can be accepted as the required full law. Narrow-role width and general EH remain OPEN.
