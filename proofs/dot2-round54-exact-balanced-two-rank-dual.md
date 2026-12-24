# R54 — Exact balanced two-rank joint minimax on actual physical supports

**PROVEN.** Independent structural worker. This is a joint two-rank dual, not separate KKT or a nominal quotient. It searches among trial prices whose product changes by prescribed physical likelihood, with the least combined normalization. General EH OPEN.

Take any actual nonempty support T⊂V, probability nu positive on T, d_i=nu_i/m_i. Original u,v feasible as usual. Define
   E_*(nu)=inf_{a_i>0} [alpha_{u a}(G[T]) omega_{v d/a}(G[T])],
the true maximum stable/clique budgets of these actual unnormalized trial weights. Then exact identity
   sqrt(E_*) = max_{P,Q} sum_{i∈T} sqrt(d_i u_i v_i P_i Q_i),       (54.D)
where P,Q range over laws of genuine stable packets and clique packets of G[T], and P_i,Q_i actual label inclusion probabilities. No joint inclusion presumed.

Proof: multiplying every a_i by scalar keeps budget product fixed, can equalize its two positive budgets. Let a_i=exp(t_i); then sqrt inf product=inf_t 1/2(max_I sum_{i∈I}u_i exp(t_i)+max_C sum_{i∈C}v_i d_i exp(-t_i)). True singleton constraints give coercivity of this expression, all coefficients positive. Replace maxima by maximum over product of finite law simplexes. The function convex continuous in t, affine in law variables, law simplexes compact convex, so finite convex minimax gives same value after swapping min inf and max. Coordinate inf of [u_i P_i exp t_i+v_i d_i Q_i exp(-t_i)]/2 is sqrt(d_i u_i v_i P_i Q_i), with zero limits when a law inclusion zero. This proves identity; no assumption that optimizing P,Q choose same labels independently.

 normalize actual feasible trial u_i a_i/alpha, v_i d_i/(a_i omega) on T. Product ratio to original uv is d_i/E. Full original stationarity and true dynamic comparison imply
   log E_*(nu) >= (1−s)D(nu||m)+xi(E_nu R−1)
                     −xi log(p y_T(nu))+eta 1{T proper}.          (54.D2)
Indeed entropy and inherited original average contribute −sD+eta+xi(E R−1)−xi log(p y_T); trial product contributes D−log E. Apply <=eta or <=0 for genuine proper support; optimize over a. Actual positive original weights ensure all finite quantities. This uses full joint comparison on the exact retained physical graph, not separate one-price KKT.

## Common physical rooted packet law
For nu=m_T and r=m(T), d_i=1/r on T. By (54.D,D2) one pair of actual packet laws P,Q satisfies
   B=sum_i sqrt(u_i P_i v_i Q_i)
      >= r^(s/2) exp((eta 1proper+xi(E_{m_T}R−1)−xi log(p y_T(m_T)))/2).
Actual vectors alpha_i=u_i P_i,beta_i=v_i Q_i each total<=1, so Cauchy
   sum_i min(alpha_i,beta_i) >= B²/2.
This constructs a genuine joint sublaw: choose SAME real root i with subprobability min(alpha_i,beta_i); draw actual P-packet conditioned containing i and actual Q-packet conditioned containing i. Stable and clique actually meet at i and cannot share any other label. Each unrooted stable packet marginal dominated by P because sum_{i∈I}min(alpha_i,beta_i)/P_i<=sum_{i∈I}u_i<=1 (similarly Q). This is simultaneous opposite-rank physical rooting, not a product of separately promised witnesses. No conclusion that this common root satisfies an additional marked sign or that its mass obeys arbitrary preassigned bank power caps.

## Actual partition version and relation to R54.P
If allow a constant a_j per cell of a real partition and d_z=q_j/lambda_j there, same proof gives
   sqrt(E_*^cell)=max_{P,Q} sum_j sqrt[(q_j/lambda_j) E_P U_j(I) E_Q V_j(C)].
This avoids maximum over a single rare pair of packets in earlier partition collision bound, permits true common-cell budget but not physical endpoint identification inside cell. Restriction changes actual optimization domain; never presume equality to labelwise optimum. At nu=m, original KKT gives E_*=1 (direct trial a=1 plus dual with P_i=m_i/u_i,Q_i=m_i/v_i gives equality). For arbitrary nu, D2 can be used as an exact nonlinear obstruction. First remaining implication: show that a cold fixed-bank weak law makes this joint budget too small, or yields a large common root with all required physical signs and caps. Neither follows from the dual alone.

## A separate exact price-flat fixed-H consequence, with explicit canonical-choice hypothesis
Exterior worker: in full hereditary class Forb_ind(H) choose the minimum order admitting positive score, then maximize over ALL finitely many H-free graphs of that order and their priors/prices; among maximizing owner records minimize number of pairs of the recorded attaining sparse sign e. This canonical strengthening must be imposed ONCE before designating banks, not claimed for an arbitrary preselected owner. Compactness / smallest order permits actual positive full support; same proper and full comparisons remain valid.

For a prescribed cut whose consumed old price w is EXACTLY feasible also on the virtual packet family permitting its e-conflict arcs (equivalently zero optimized log-price loss by strict concavity and positive prior, if formulated as in R53), any subset of these cut e-pairs may be switched to opposite in a counterfactual graph while both OLD prices remain feasible. Consumed packet family expands only within the virtual family, opposite constraints relax. Selected sparse e radius at SAME prior cannot increase, so score cannot decrease. If switching a nonempty subset kept graph H-free, it would contradict maximum score or tie-minimum sparse edge count (e still attaining after switching). In particular switching a SINGLE actual xy must create induced H. Therefore ORIGINAL graph contains a genuine anchored H-one-bit-near-copy for this xy: all other induced bits equal H, the xy bit only is wrong. This is a structural consequence from fixed H, not a graph edit in any eventual proof, and not a universal placement or width result. Dense desired sign not covered; approximate price-flat branch not covered, exact ties only. No claim these one-bit witnesses jointly realize H or have polynomial mass.
