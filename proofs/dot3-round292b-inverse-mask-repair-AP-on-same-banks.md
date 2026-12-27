# R292b — Inverse-probability rare payer masks: a full AP law on the actual specified cut from ANY polynomial repair activation

**PROVED, PARTIAL.** This is a more direct interface than CP01. It turns a masked price-repair event into a genuine full and marginal atom-power law on the exact X,Y, with no relative atom-age, active-rank threshold, or independent endpoint assumption. What is not proved is that the full original R35 optimizer must activate such a repair on the prescribed bank. The rare mask is an actual random subset of the bank; inverse-probability objective weights are a comparison device, not a transfer of an optimizer.

## 1. Exact setup

Work on original G, old probability m>0 and feasible original w (u for stable, v for clique). Assume w_i >= K m_i^s, as in hard R35. Fix DISJOINT physical banks X,Y. The requested sign is the compatible sign for w: blue for u, red for v (not its opposite).

One may use G itself, or a comparison graph G' which only changes signs *within X* and only REMOVES compatible old packets for this sign (e.g. joins some pairs for stable w, or deletes some edges for clique w). Thus all G'-compatible packets are also G-compatible for this sign and every X–Y sign remains literally original. In particular old w is a genuine feasible trial. No assumption needed that G' is H-free to prove the extraction, but only allowed comparisons may contradict an H-free global maximum.

Choose arbitrary fixed active objective weights d_x>0 with d_x <= D m_x for x in X. For each y in Y choose retention probability 0<q_y<=1 and independently sample a real subset T of Y retaining y with that probability. (Only the individual probabilities are actually needed for the output law; independence useful for verifying physical mask concentration.) For each T solve the finite program:
    maximize sum_{x in X} d_x ln(a_x/w_x) + sum_{y in T} (m_y/q_y) ln(a_y/w_y)
    subject to all actual G' w-compatible rank constraints,
    a_y <= w_y for y in T,
    a_i = w_i for i outside X union T,
    all a_i>0.
There is a positive feasible baseline w. The unique optimum exists on variable coordinates by compactness, singleton bound and log divergence. The polytope normal-cone KKT applies even if some constraints have unavoidable tightness due to frozen labels; it requires positivity of the optimum, not full-dimensional strict feasibility. Let lambda_C>=0 be rank constraint multipliers, cap multipliers on T nonnegative. Then
    sum_{C contains x} lambda_C = d_x/a_x (x in X),
    sum_{C contains y} lambda_C = (m_y/q_y)/a_y (y in T with a_y<w_y).
Only actually tight rank constraints have positive multipliers. Constraints entirely on frozen coordinates can be omitted from this program. There is no assertion of stationarity at a frozen label.

Call P_T = {y in T: a_y<w_y} the strict payer stock. For any C with lambda_C>0 containing such a payer y, there exists x in C intersect X with a_x>w_x. Indeed a(C)=1, w(C)<=1 because C is original compatible, a_y<w_y, all nonactive prices either unchanged or decreased. Without a raised active label, a(C)<w(C)<=1. This is the essential old-feasibility test and fails for arbitrary compatible-packet-creating edits.

## 2. Actual trace from the SAME payer mask, full paid cap

For each T choose any numbers 0<=b_T(y)<= (m_y/q_y) 1_{y in P_T}. They may depend on the exact optimization, e.g. use full payer mass or its relative price loss 1-a_y/w_y. Choose a root y with mass b_T(y); conditionally draw a genuine tight packet C containing y with law
    lambda_C a_y q_y/m_y.
This is a probability by the exact payer KKT equality. Select ONE actual raised active x in C deterministically (e.g. a fixed physical order); no minimum active rank or active-label sampling probability required. The pair x,y is a true original requested-sign pair, since their packet is compatible and the banks disjoint.

The marginal weight of any packet C in this experiment is at most
    lambda_C sum_{y in C intersect P_T} (b_T(y) q_y/m_y) a_y <= lambda_C.
Thus its active label marginal satisfies
    Q_T^X(x) <= sum_{C contains x} lambda_C = d_x/a_x <= d_x/w_x
              <= D K^-1 m_x^(1-s).
(The bound applies only to actual selected raised x, exactly why we can use an old atom-power lower price without transferring the optimum.) The payer marginal is exactly b_T(y). Average these *submeasures* over the ORIGINAL mask probabilities, never separately normalize individual experiments. Then
    Q_X(x) <= D K^-1 m_x^(1-s),
    Q_Y(y) <= m_y,
    **Q(x,y) <= (d_x/w_x) q_y,**                         (292.3)
    **|Q| = E_T sum_y b_T(y).**                          (292.4)
Indeed Q_T(x,y)=0 unless y is retained, and its per-mask active marginal is bounded by the same d_x/w_x for all T. This is not a product of dependent events. Total mass may be as large as 1 in expectation (sum m_y over Y); per-mask masses need not be <=1, which is why we use finite measures until averaging.

Set q_y=min(1,L m_y^(1-Bs)) for fixed B with 1-Bs>0. Then (292.3) yields the full actual pair AP cap
    Q(x,y) <= D L K^-1 m_x^(1-s) m_y^(1-Bs).
For B>=1 this is bounded by D L K^-1 (m_x m_y)^(1-Bs), and all proper face caps follow from the explicit unaries. For D,L polynomial in p and actual expected payer mass >=p^-C, this is a bona fide polynomial full-AP law on the SAME fixed physical X,Y at arbitrary ages. No initial full AP law, mass of X or Y, or common guide law has been assumed. The target prior m_y/q_y is chosen only as a KKT objective on a sampled mask; it is not claimed to be an original normalized prior or to satisfy inherited optimization inequalities.

## 3. Quantitative cold-cut consequence and no price-angle loss

Conversely let A_B be the absolute cap mass
    A_B = sum_{xy of required sign, x in X,y in Y} (m_x m_y)^(1-Bs).
With q_y above, every such family of true optimizers necessarily satisfies
    **E_T sum_{y in P_T} m_y/q_y <= D L K^-1 A_B.**        (292.5)
Use b_T=m_y/q_y on all strictly repaired labels. More generally one can replace the right side by the finite full-AP packing optimum under the exact unary caps in section 2, which can be much smaller than the raw AP area. Thus an AP-cold fixed cut forces negligible *inverse-probability weighted actual strict payer activation*, uniformly across ANY such compatible-packet-removing edit inside X and ANY active objective with d_x<=D m_x. This includes arbitrary ancient price ratios. It is not only the magnitude of the rank loss that is small: even the total compensated mass of the strictly decreased labels is small. A positive polynomial activation would already solve this two-bank width instance. The original weak law is unnecessary for this implication; it is needed in the unresolved forcing step.

If each actual price-decrease log cost is clipped at J>0, then
    E_T sum_{y in T} (m_y/q_y) min[J,ln(w_y/a_y)]
      <= J D L K^-1 A_B.
No unbounded log-cost estimate follows without an additional tail argument. For actual per-mask constraints the total rank payment is not inferred by replacing a rare mask by its expectation.

## 4. Audit, essential hypotheses and remaining gate

- Per-mask inverse weights m_y/q_y are essential: unweighted payer masses would on expectation be at most sum m_y q_y, much too small at ancient ages. The source KKT bound is uniform over masks and permits averaging before any normalization.
- No separate conditional target probability is multiplied with source. The projection cap comes from the actual physical retention indicator and KKT upper marginal, both for the SAME optimized mask.
- The step selecting a raised source label, rather than choosing an active label proportional to its price, costs only one old inverse w_x <=K^-1 m_x^-s. That loss fits AP, removes the CP01 active-rank threshold, and never requires a bound on log atom age or an artificial common-prior guide. Frozen labels have no stationarity assumption.
- If an edit creates new w-compatible sets, a repaired payer may be in a tight newly compatible packet with no raised active label; (292.3) is not valid by this reasoning. Edits removing compatible sets maintain true original feasibility and literal required cross sign.
- With G'=G and d_x=m_x, the original fixed-prior optimum w is still optimal: inverse weighting makes decreases on T MORE expensive, so no positive repair activation at all (strict concavity gives unchanged optimum). Therefore (292.5) is a new exact forcing target, not a proof of activation. A tilted active objective or a rank-compatible-set-removing edit may change the result, but the full original score must pay its exact comparison/radius/reference costs.
- The remaining first implication is: on a genuine prescribed weak-sign cut of a positive global least-support R35 owner of fixed H-free graph, force polynomial E_T sum_{strict payer} m_y/q_y by an admissible active tilt/edit, or find a genuine strict original-score improvement. The mask criterion already supplies full AP and both marginal caps if this specific activation is forced. No width closure or general EH claim; no Lean/new agents.
