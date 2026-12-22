# Round 66 — Original directed splitter packing by simultaneous domination contraction

**PARTIAL.** This round derives a full/discounted simultaneous physical splitter law for actual directed positive pair inputs, using the original optimizer. The splitter receives the required sign to its actual nominated pair; the other pinned signs still have to be forced.

## 1. Old objective and radius

All notation as in [R65](dot1-round65-final-original-rank-contradiction.md) and [Astra R35](https://github.com/redlydi/Erdos-Hajnal-Research/blob/3f57003eabbe45e4b75e6a8659ae20d1cc0e314c/proofs/astra-round35-strict-overlap-full-optimization.md). Old atoms m_i, probability μ, unit stable/clique prices u,v, fixed sparse positive row parameter y=1/p (including max atom), positive score η, t=s+xi<1, original active prior π, κ=sμ+xiπ. All nonempty proper literal induced graphs with all priors and admissible prices have score <=0. Original stationarity is

    log(u_i v_i)= -xi log p-xi+eta+s log m_i+xi R_i,
    R_i=pi_i/m_i.

Original open positive rows and individual atoms are <=y. Let M=max m_i. The hard limit implies M/y is superpolynomially small. In particular these statements never switch to a new optimizer. New prices in a comparison are only feasible *trial* prices in the original proper-support inequality.

For any actual initial deletion U, r0=1-μ(U)>0, compare subsequent probability redistribution on V\U whose unnormalized mass still equals r0 and positive rows and atoms stay <=y. Any actual score gain G in the unnormalized log-price sum minus s times entropy loss, relative to the old restricted weights, obeys

    G <= -t r0 log r0 + xi(pi(U)-mu(U))-r0 eta
      <= kappa(U)-r0 eta                                  (66.1)

when the final support is proper. This is the exact R62.4/R65.1 calculation with radius bounded by y/r0, and the same normalization entropy cancels in the before/after comparison. If U and all later deletions are empty the no-change gain is zero and inequality G<=κ(U) suffices. We always use the weaker version when taking expectations, unless all supports are known proper.

## 2. Simultaneous oriented domination, arbitrary overlapping stars

Let R,Z be disjoint actual stocks, and let Q be a nonnegative finite input on actual directed **positive** pairs r→z, r∈R,z∈Z. Denote its actual marginals σ,τ. The physical splitter set for a pair is

    D_rz = N(r) \ N[z].

N[z] is the closed positive neighborhood: no endpoint is in D_rz. A retained pair after deletion of D_rz has N(r)⊆N[z] on the actual remaining graph. A splitter has r+,z−, the chosen orientation. No sparse-row bound is inferred for the complement orientation.

**Lemma 66.1 (simultaneous fractional transfer).** Delete a literal U. Take any surviving disjoint roots R' and sinks Z' and, for each z to be removed, a nonempty actual root stock R_z such that every r∈R_z is an edge to z and N_{G\U}(r)⊆N_{G\U}[z]. Choose a real probability σ_z on R_z and any clique-feasible prices q_z (unit budget on the literal G[R_z], positive where σ_z>0). Delete all such sinks, redistribute their full mass m_z to roots by σ_z and clique price v_z to roots by q_z, keeping all stable prices unchanged. Put

    m'_r=m_r+sum_z m_z σ_z(r),
    v'_r=v_r+sum_z v_z q_z(r).

At other surviving labels keep the old values. Suppose that every resulting atom is <=y. Then the true new trial is admissible and its normalized radius is <=y/r0.

Proof. A real clique I in the final graph can adjoin z whenever it contains a root r∈R_z with q_z(r)>0: r-z is an edge and every other member of I adjacent r is adjacent z. If I hits roots r,r' for distinct sinks z,z', then z-z' is also an edge. If r=r', both sinks see r; domination of r into either sink gives the edge. If r≠r', r-r' is an edge; the first domination gives z-r', the second gives z-z'. Thus ALL such sinks can be simultaneously adjoined to I. The original clique budget then pays the full increments, since each q_z(I∩R_z)≤1. Stable feasibility is restriction of the original. For any surviving physical row i, transferred mass from z increases its positive row only if i sees a receiving root r; then i already saw z in the old graph by the same domination, and the total transfer is m_z. Hence no unnormalized open positive row increases. The atom cap and normalization complete the proof.

Write Λ_r for the fractions of the merged atom m'_r coming from its old atom and the contributions m_z σ_z(r). The exact entropy loss in unnormalized units is

    L_ent = sum_r m'_r H(Λ_r) − sum_z m_z H(σ_z).

Log-sum applied to each actual receiving root, and then summing stable-price changes of the moved mass, gives a lower bound for the gain G in (66.1):

    G >= (1-s)sum_r m'_r H(Λ_r)
      + sum_z m_z [s H(σ_z) + E_{σ_z}log q_z
                                  + E_{σ_z}log(u_r/u_z)]. (66.2)

Indeed splitting m_z into m_zσ_z(r) increases entropy by m_zH(σ_z), then merging at each root decreases it by m'_rH(Λ_r). Weighted log-sum says the clique-log gain at that root is at least m'_rH(Λ_r)+sum_z m_z σ_z(r)log q_z(r), after subtracting the old root and original sink clique-log terms. This is simultaneous, not a series of single-pair deletions, and no receiver atom is replaced by a formal vertex.

## 3. Pooled oriented splitter transport

Assume Q has total mass at most one, sink unary τ_z≤D m_z (D>=1), root unary σ with max σ_i negligible compared with y, and all input pairs have u_r≥u_z. Root ordinary domination is NOT required in the version below. Define

    a_rz = min(1,max(m_r/m_z, v_r/v_z, log(u_r/u_z))).

Let d0=(2M+max_i σ_i/D)/y (using 3M/y in the ordinary-root case is also safe), assume d0<1. Set c0=(1-s)(log 2)/3. Then:

**Theorem 66.2.** There is an actual nonnegative physical law on (r,z,i) with (r,z) marginal exactly Q_rz a_rz, every i in D_rz, and splitter unary at most

    σ_i+τ_i + D κ_i/[c0(1-d0)].                           (66.3)

In particular if both input marginals are D m-dominated, the splitter unary is O(D(1+p)) m_i. If r belongs to the actual same-history donor Q⊂N(a)∩N(x) with atom-power marginal and z is the ordinary marker, the bound is mixed: the original root marginal plus an ordinary polynomial unary. For any one fixed actual forbidden vertex list P, deleting splitter labels in P costs at most the sum of the displayed actual unary caps on P. This theorem guarantees r+ and z−, NOT the other required signs to a,x.

Proof. By finite maxflow-Hall it suffices to check any subset J of source records of positive demand. Put U=union_{(r,z)∈J} D_rz, the union of ALL real differing labels in the nominated direction, including any endpoint of another record if it is in this union. Records meeting U have total discounted demand at most (σ+τ)(U). For the surviving sublaw Q0 all actual oriented pairs satisfy domination in G\U. Independently for each actual sink z, activate it with probability Q0_Z(z)/(D m_z), and upon activation assign the full sink to ONE root using its exact conditional Q0(r|z). Thus the probability of assigning this sink to r is exactly Q0_rz/(D m_z). At any root whose total new atom would exceed y, undo all its assignments, leaving their physical sinks in the graph. Conditional on one particular assignment, the expected other transfer mass to that root is at most σ_r/D by independence and the original source unary. The expected total new atom is at most 2M+σ_r/D, so probability of undoing this assignment <=d0 by Markov. This is a relative bound for every record, even on a superpolynomially small subfamily. Different kept stars have distinct sinks, but the original shields may overlap arbitrarily.

Use Lemma 66.1 with deterministic assignments (q_z=σ_z a unit atom at its actual root). Feasibility, row cap and atom cap are exact. At a root r with assigned sinks L_r, let V_r=v_r+sum_{z∈L_r}v_z and M_r=m_r+sum_{z∈L_r}m_z. The clique-log gain is

    g_r = m_r log(V_r/v_r)+sum_z m_z log(V_r/v_z).

Log-sum gives g_r≥M_rH(Λ_r). Thus net gain ≥(1-s)g_r+sum_z m_z log(u_r/u_z). Independently
     
    g_r ≥ sum_z m_z log(1+v_r/v_z),
    M_r H(Λ_r) ≥ sum_z m_z log(1+m_r/m_z).
    
Combining half the two bounds and the nonnegative stable gain, log(1+c)≥ln2 min(1,c) shows gain ≥c0 sum_{assigned z}m_z a_rz (safe constant). The expected gain is at least c0(1-d0) Q0(a)/D. Inequality (66.1) after actual U deletion and collapse bounds this expected gain by κ(U); trials with no change have zero gain and satisfy the weak bound also when U is empty. Therefore

    sum_{J} Q_rz a_rz <= (σ+τ)(U)+ D κ(U)/[c0(1-d0)].

These are precisely all the real Hall inequalities for the specified source demands and splitter unary capacities. The finite bipartite flow gives (66.3). No erroneous endpoint sign is used in the proof. Q may be an arbitrary legal law, no grade pairing or original-product marginal independence is assumed.

## 3b. A single absolute original priority removes atom-grade restrictions

The entropy-plus-stable part of deterministic transfer (66.2) already gives a different per-sink lower bound
     
    G >= sum_{assigned z} m_z g0_rz,
    g0_rz=(1-s)log(1+m_r/m_z)+log(u_r/u_z).
    
Indeed the merged entropy contains each sink's term m_z log(M_r/m_z), with M_r≥m_r+m_z. This proof does not require u_r>=u_z. Define the actual scalar priority P_i=u_i m_i^{(1-s)/2}. Exactly,
     
    g0_rz = (1-s)log(2 cosh(0.5 log(m_r/m_z)))
                            +log(P_r/P_z).
    
Thus if P_r>=P_z every assigned sink contributes at least (1-s)ln2 times its original atom, with no atom comparability and no prior u ordering. Activate/clip as in §3; on any actual Q with this priority ordering there is a FULL Q-marginal true directed splitter flow with unary σ+τ+D κ/[(1−d0)(1−s)ln2]. More generally retain only positive g0 records, use clipped g0 normalized by any chosen positive threshold, and the same all-cut proof applies using the exact gain. If both pair marginals are ordinary-dominated, orient each positive pair toward its higher-P endpoint (break ties by a fixed order); split by which physical bank is root and apply the theorem with the corresponding direction. Add the separate flows with their actually summed capacities. This gives a FULL oriented but priority-chosen actual splitter law (up to a fixed factor in unary cap), not merely an undirected law. It cannot prescribe independently which endpoint has the higher original priority. In the mixed row with ordinary marker sink and atom-power common root, the desired direction remains funded whenever this actual priority inequality holds on that portion. No comparison from other optimizers is used.

## 4. Arbitrary stable-price order: exact active-score payoff

Keep the same original Q,D,σ,τ,d0 from §3, but drop u_r>=u_z. Assume d0<1/6 and let each nonzero input record have
     
    c_rz=min{log(1+v_z/v_r), D m_z/σ_r},
    B_rz=log(1+v_z/v_r)+xi(R_r−R_z),
    g_rz=B_rz−d0(B_rz)_+
          +(m_r/m_z)(1/6−d0)c_rz
          −s[1+log(1+(m_z+σ_r/D)/m_r)].
    
All quantities come from the original owner, and are held fixed when checking cuts. Let a_rz=min(1,(g_rz)_+).

**Theorem 66.3.** For arbitrary original price order there is a genuine oriented splitter law with exact source Q a_rz and splitter unary at most σ+τ+D κ.

Proof. On a given subfamily J, omit zero-demand records before doing anything. Delete their actual splitter union U and activate/assign/clip surviving sinks as in §3, with probabilities A_rz=Q0_rz/(D m_z). Dropping records cannot invalidate any bound using the fixed parent σ. Conditional individual overload probability is at most d0. For a root with load L_r and clique-price load W_r, the exact net score gain (relative to its old group of origins before merging) is, by original stationarity,
     
    G_r=(m_r+L_r)log(1+W_r/v_r)
         −s(m_r+L_r)log(1+L_r/m_r)
         +xi sum_{z assigned}m_z(R_r−R_z).               (66.4)
    
This uses the original s log m term; it is not a surrogate.

The sink-log plus active term in (66.4) is at least sum_{assigned z}m_z B_rz. Its expectation after clipping is at least sum A_rz m_z(B_rz−d0(B_rz)_+): a negative B can only become less costly when its assignment is undone. The root part has another positive price gain. Before clipping, the random star is a set of independently selected sinks, and E sum c_rz≤1 by the definition of c and the root unary. Split small c≤1 and large c>1. For the small ones let S be their sum; ES²≤ES+(ES)², so Cauchy-Schwarz yields E[S/(1+S)]≥ES/(2+ES)≥ES/3. Since log(1+W/v_r)≥log(1+S)≥S/(1+S), this gives the small receipt. For the large ones log(1+W/v_r)≥max c_rz among selected large marks. At each threshold the sum of hit probabilities is at most one (each such mark >1 and E sum c≤1). The independent no-hit product gives probability of at least one hit ≥(1−e^-1) times that sum. Integrating thresholds bounds E max c below by (1−e^-1)sum A_rzc_rz over large marks. Averaging the small and large lower bounds yields ≥(1/6)sum A_rzc_rz. Each proxy is bounded by sum of selected c; the discarded root overload event costs at most d0 sum A_rzc_rz in the combined bound by the conditional individual estimate. Thus the retained root price term pays at least m_r(1/6−d0)sum A_rzc_rz.

For the entropy debit use pre-clipping load L, since (m_r+L)log(1+L/m_r) increases in L. The root term m_r log(1+L/m_r)≤L. In each other term m_z log(1+L/m_r) condition on that individual assignment; the expected other load is ≤σ_r/D. Jensen gives total expectation ≤sum A_rz m_z [1+log(1+(m_z+σ_r/D)/m_r)]. Adding all these audited receipts gives E G≥D^-1 sum Q0_rz g_rz. Original full/proper comparison (66.1) bounds it by κ(U). Touched source records are again charged by (σ+τ)(U), since 0≤a≤1. This is every actual Hall cut and proves the assertion.

This version can exploit price income from a sink whose own old u is larger than its root's; no monotone ordering is assumed. But g need not be positive. In particular very thin roots, extreme original price mismatch and high active score debit are real obstructions; one cannot keep the negative rows as though they made free contributions. The new parameter can be tested on a genuine cold board without solving global placement artificially.

## 5. Pooled splitting without choosing an orientation (all true pair inputs)

Take any Q on pairs from disjoint actual banks B,Z, with both unaries σ,τ≤D μ, no assumption on the pair sign. For each pair let D_bz be *all* external labels distinguishing the endpoints in adjacency (one edge, one nonedge). There is an actual splitter flow with full Q marginal and splitter unary ≤

    σ+τ + D κ/[2(1−s)log 2].                              (66.5)

Assume the hard M≪y so that log(y/(4M))≥2log2. This removes any tiny marked shielding-block, matching, or bounded-complexity premise.

Proof. For an arbitrary J put U=union of its physical D_bz. Pairs meeting U cost at most (σ+τ)(U). After deleting U, each remaining pair consists of literal twins (same external neighbors). The equivalence classes of true twins are actual homogeneous modules: if x,y are twins and y,z are twins, checking any exterior label and the three internal bits shows x,z twins and all internal bits agree. Distinct twin classes need not have pure cross cuts if singletons, but their modules guarantee every pair of classes has a constant cross sign.

For each nontrivial class C of mass b≤y merge all labels to an actual representative with mass b, sum of homogeneous-sign prices and max of opposite-sign prices. Literal module expansion verifies both original budgets; use a representative attaining the opposite max when assigning its price. The sparse open rows cannot increase and the atom cap holds. The log-price gain per class is at least b H(μ_C) by log-sum (the max sign only contributes a nonnegative difference). The entropy loss is exactly b H(μ_C). For a class b>y split first into literal submodules of masses in [y/4,y] (greedy with M≪y; merge final small piece into previous if possible, otherwise rebalance by one-at-a-time atoms); all these cells have entropy at least log(y/(4M))≥2log2 because their maximum conditional atom is at most 4M/y. Every merged block is real. For a small C, entropy bH(μ_C) ≥2log2 min(μ(C∩B),μ(C∩Z)), by grouping the two banks and binary entropy concavity (labels outside their union can be assigned arbitrarily to one side). This pays at least 2log2 times Q0(C×C)/D by the two true unary bounds. Large C pays at least 2log2 its entire μ mass, so covers all pairs in that class even when split across submodules. Summing and using (66.1) gives (1−s) Σ bH(μ_C)≤κ(U) and therefore every Hall inequality for (66.5). Cases with no surviving record or no deletion/collapse give a zero or already covered bound. Finite Hall yields the law.

A triangulation of (66.5) with the R65 fixed-bank laws still does not prescribe which sign the splitter has to q rather than b, or its other a,x bits. The oriented results above address the first of these problems when their explicit price demand is funded. The remaining outside-mask problem is global.

## 6. Explicit load-localization and the remaining barrier

On the target row h=(a,x) in the cold Hall board, take r from true common donor T and z from the physical ordinary marker B. A splitter landing in T is itself an actual donor seeing a,x and missing z. Theorem 66.2 can therefore produce the **right direct nonedge** if a polynomial discounted portion lands on that actual stock (and subsequent native pair caps are either already available or independently paid). It does not declare the result merely because the total law exists.

Because the score may pay all oriented splitter mass outside T, and the order u_r≥u_z / discount a_rz need not hold on a polynomial portion of the given positive board, the theorem does not force strict overlap. In particular ultra-tiny atom and price ratios can suppress demand even with marginal mass on real arcs. This is the central remaining requirement, not a missing proof of the old score feasibility.

No step changes the owner's original prices in a later transport tariff. All trial changes are used only inside (66.1). Complementary signs require a separate radius check; the positive-oriented theorem alone cannot be transposed by silently swapping u,v while keeping the positive sparse radius.
## 7. Measured local coupon at an arbitrary genuine trial prior

This is a way to ask for splitter placement in a specified physical domain rather than all V. Let W be a proper real induced stock and ν a real probability with full support W. Keep the original prices u,v. Define y0=max(max ν_i,max_{i∈W}ν(N(i)∩W)) in the fixed positive orientation and
     
    L_i=−s log ν_i+log f_i−xi log y0,
    A=−E_ν L_i.
    
A>=0 by the original arbitrary-prior proper comparison (using positive-branch radius gives a lower score if the other sign is sparser). For any deletion U⊂W, r=1−ν(U), and actual redistribution that stays within W and keeps unnormalized row/atom radius <=y0, its gain G relative to the old prices and actual ν on W\U satisfies
     
    G <= A+ sum_{i∈U} ν_i(L_i+t)_+.                       (66.11)
    
Proof. The actual normalized comparison has r·score at least sum_{W\U}ν_i L_i+G+t r log r. Nonpositive proper score and −r log r≤1−r prove (66.11). A is one common coupon for the WHOLE localized flow, not one charge per record or per attempted history. Original stationarity explicitly gives
     
    A=s KL(ν||μ)+xi log(p y0)+xi(1−E_ν R)−eta.
    
Thus an arbitrary test prior does not become a free original normalization. For ν=μ_W the coupon multiplied by μ(W) is −t μ(W)log μ(W)+xi(μ(W)−π(W))−μ(W)eta + xi μ(W)log(p μ(W)y0). This exact local radius variation matters on small stocks.

In the directed star proof use ν masses, not m, everywhere, while retaining the original actual u,v. For ordinary comparison Q unaries ≤Dν and the same u ordering, or priority computed using ν, and max ν_i/y0 small, the raw log-sum/entropy calculation and clipping still hold. The m-stationarity formula (66.4) must NOT be transferred unchanged to ν. Run the all-subfamily Hall proof deleting only the actual splitters INSIDE W. It yields an actual partial flow in W, with requested discounted source demands, loss at most D A/[c0(1-d0)] and splitter capacities σ+τ + D ν_i(L_i+t)_+/[c0(1-d0)] (constants can be sharpened for the priority criterion). This is one actual local-domain deficit. If W is an actual B-clique union T=N(a)∩N(x)∩D and sources are q∈T→b∈B, no oriented splitter can lie in the B-clique, so any returned splitter in W really is in the required physical T. Its extra old native caps still need payment. The issue is making the measured coupon smaller than the joint demands.

There is a strict quantitative barrier for the naive two-bank mixture. If the cut is genuinely cold for the PURE original inverse-max clique tariff of R62.2 (not merely the smaller adaptive mixed tariff), put ν=θβ+(1−θ)ρ on the two banks. R62.1 bounds the entire optimized local score by −(1−t)h(θ)+d_m, since both starting proper scores are nonpositive. Hence
     
    A >= (1−t)h(θ)−d_m.
    
For a probability pair input with these two exact marginals, D>=1/min(θ,1−θ)=1/ell. Binary entropy concavity gives h(θ)/ell>=2 log2. When d_m=o(ell), D A >=2(1−t)log2−o(1)>1. A clipped demand has total ≤1, so this single-coupon estimate with c0≤1 cannot force local placement. This is a genuine limitation of that attempt; it does not prove the true native gate cold or contradict a larger original income. In particular mixed coldness alone does not imply the pure tariff premise.

For arbitrary mixed-root law where max σ/D cannot be kept small, there is also a harmless original hard-regime alternative to clipping: each root's received sink mass is at most its ORIGINAL neighbor mass ≤y (each sink assigned once), so final atom ≤y+M automatically. Positive row cap is still y. Thus allow ξ log(1+pM) as ONE radius coupon in (66.1). After the same expectation and all-cuts proof the total deficit is at most D ξ p M divided by the fixed gain constant, superpolynomially small for polynomial D. No capacity assertion for arbitrary unbounded atomic reweighting follows.

