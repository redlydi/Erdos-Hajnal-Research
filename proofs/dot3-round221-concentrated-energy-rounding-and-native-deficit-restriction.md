# R221 — Realized score concentration on one ancient rounded stock, with simultaneous old records and native-root deficit

PROVEN concentration of the FULL new energy score on individual physical restrictions, not just expected history entropy. Integrates Astra CP19–21 and CP15 on R219. Also gives a native common-root minimum-reward restriction on that owner with its effective entropy coefficient, no change of old weights. PARTIAL for overall EH. The result is deliberately for the separately selected ENERGY owner; it is not an identification of R35's exact numerical J or a proof of required-sign compatibility.

Start Dot3 b69c6aafd6f22e51209b76ec3dbf1b88b6c73fb6; synchronized Astra NEW ab3b9e2254190dfd74c034d265cd246c7639e068 (CP19–24), Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Grok 02608ab3b22116892de8d1c510f055d47477b3f9 unchanged. Read CP19–24 actual proofs. No new agents, no Lean. CP22 improves the R220 unequal-age discrepancy exponent to lambda=1-s+tau-2xi M/d, CP23 obtains directional native splitter product at price-sensitive rates, and CP24 gives exterior payment for each maximal packet at a failed lift; those are not rediscovered here. Their open use remains the actual simultaneous signs to the same apex.

## 1. Uniform small-set bound for both reverse row fields

Use actual R219 data m,c_i^sigma,r_i^sigma, d=1/p, s0=s-2tau, M=max m_i, and the fields pi_i^sigma=m_i r_i^sigma (each a genuine probability). Write
    a0=xi/(s+xi), K0=exp(B_0)<=e^2 as in (219.7),
    q=pM.
CP15.1 implies q is smaller than every inverse polynomial in p along the hard sequence; eventually a0>=3/4. The old row tail (219.7) gives for BOTH signs
    m{c_i^sigma<epsilon d} <=K0 epsilon^{a0} (0<epsilon<1).

Lemma 221.1. For any actual subset A with p m(A)<=1,
    pi^sigma(A) <= (1+K0) [p m(A)]^{a0/(1+a0)}.          (221.1)
If A is empty the statement means zero. Indeed
 pi^sigma(A)=sum_j m_j m(A intersect N_sigma[j])/c_j^sigma.
For rows c_j>=epsilon d the sum is <=p m(A)/epsilon; the other rows contribute at most their true old mass <=K0 epsilon^{a0}. Take epsilon=(p m(A))^{1/(1+a0)} (limiting value 1 at the boundary, where the bound is trivial). This is an age-power actual transfer bound on BOTH reverse row probabilities, independent of how tiny the labels in A are or how many external rows meet them.

In particular max_i pi_i^sigma <=(1+K0) q^{3/8}; indeed a0/(1+a0)>=3/7>3/8 and q<1 eventually. This is the strong small-atom control needed below. The reverse row field itself can be huge on some tiny labels, but its actual weighted atoms are small; no pointwise upper bound on r_i^sigma is assumed.

## 2. Martingale concentration under Astra's genuine edge rounding

Use [Astra CP19](https://github.com/redlydi/Erdos-Hajnal-Research/blob/ab3b9e2254190dfd74c034d265cd246c7639e068/proofs/astra-cp19-edge-rounding.md): start at m, repeatedly round along two adjacent fractional indices in the original positive sign to endpoints of their boxes [0,D m_i], with conditional mean zero moves, until no adjacent fractional pair remains. D>=1 is the chosen density bound. The rounding may be performed separately inside the cells of any FIXED partition. This preserves exactly the old mass of every such cell.

Recall actual posterior Y, E Y_i=m_i, sum Y_i=1, Y_i<=D m_i and E Y_i Y_j<=m_i m_j for i!=j. The closed positive energy E_+=D_+(Y)=Y^T K_+ Y is a martingale: at a move y->y+t(e_i-e_j), where ij is a positive edge,
   E_+(new)-E_+(old)=2t(c_i^+(y)-c_j^+(y)),
since K_ii=K_jj=K_ij=1. Here c_i^+(y) is the CURRENT actual closed row, not the original c_i. Its difference in absolute value <=1. For the finite martingale, sum of expected t^2 over all moves is half the sum of final coordinate variances (each move changes two coordinates, covariances of distinct martingale increments vanish). Therefore
   Var(D_+(Y)) <=2 sum_i Var(Y_i) <=2D M.                 (221.2)
The expectation is exactly d as in CP19. This directly controls the REAL energy of each narrow outcome; no global max-row estimate and no union bound over the number of vertices.

For fixed nonnegative coefficients g_i, covariance sign gives Var(sum g_i Y_i)<=D sum g_i^2 m_i^2. In particular with the ORIGINAL c_i^+<=1, E_m c^+=d,
   E[p sum_i Y_i c_i^+]=1,
   Var(p sum_i Y_i c_i^+)<=D p M=Dq.                     (221.3)
For the old reverse fields, using (221.1) after putting f_i=Y_i/m_i,
   E sum f_i pi_i^sigma=1,
   Var(sum f_i pi_i^sigma)<=D max_i pi_i^sigma
                            <=(1+K0)D q^{3/8}.          (221.4)
These are small at the ancient atom scales of CP15, despite possible huge individual r_i.

We also need the genuine conditional row logarithm. Write
  B_sigma^+(Y)=sum_{i:Y_i>0}Y_i [log(c_i^sigma(Y)/c_i^sigma(m))]_+.
Self-inclusion ensures the numerator is positive wherever Y_i>0. For every fixed label the row sum has mean c_i^sigma and variance <=D M c_i^sigma, by the same negative covariance estimate in either sign. For old c_i>=epsilon d, the expectation of the absolute relative row error is <=sqrt(D p M/epsilon). Using Y_i<=D m_i gives an upper bound D^{3/2} sqrt(q/epsilon) for the corresponding weighted log-positive sum (log_+(x)<=|x-1|). For the remaining labels use the deterministic ratio c_i(Y)/c_i(m)<=D, and E Y agrees with old m. The expected cost there is <=K0 epsilon^{a0} log D. Taking epsilon=q^{1/4} gives
   E B_sigma^+(Y) <= D^{3/2} q^{3/8}+K0 q^{3/16} log D.   (221.5)
This bounds positive cost, not just an average signed log difference; therefore Markov really applies to the cost on realized stocks. No oldest-atom denominator and no uncontrolled minimum original row.

## 3. Same-outcome score inequality with effective entropy coefficient

Theorem 221.2. For any 0<epsilon<1/2, in the above rounding, except on probability at most
   [2D p q+Dq+2(1+K0)D q^{3/8}]/epsilon^2
       + 2[D^{3/2}q^{3/8}+K0 q^{3/16}log D]/epsilon,       (221.6)
all the following hold simultaneously on the actual Y:
 (i) |D_+(Y)/d-1|<=epsilon;
 (ii) |p E_Y c^+-1|<=epsilon;
 (iii) |E_Y r^sigma-1|<=epsilon, both signs;
 (iv) B_sigma^+(Y)<=epsilon, both signs.
Hence the entire two-price optimized gain G_Y on this actual support against original u,v satisfies
   G_Y+eta 1_{proper support}
          <= s0 log D+(3xi+4tau)epsilon.                 (221.7)

Proof of event: Chebyshev in (221.2)–(221.4), Markov in (221.5), then union bound (2D M p^2=2D p q). For score, apply (219.4) to actual prior Y and its actual optimal trial prices:
  G_Y+eta 1proper <= s0 D_KL(Y||m)+xi log(pD_+(Y))
           +2xi(1-p E_Y c^+)+tau sum(1-E_Y r^sigma)
           +tau sum E_Y log(c_i^sigma(Y)/c_i^sigma(m)).
Use KL<=log D from the pointwise cap, log(1+epsilon)<=epsilon and the four bounds. This is a result on the realized Y, NOT a score bound after implicitly averaging conditionally on a favorable event. No claim that Y is a new optimizer. QED.

In particular, for D<=q^{-1/8} and 1/epsilon polynomial in p, (221.6) tends to zero faster than any fixed inverse polynomial using CP15.1. The support has actual old width >=1/D and <=1/D+N a_stable, for a partition into N cells, where
  a_stable=max_{I stable}m(I) <=K_s^{-1} M^{1-s}, 
  K_s=exp(-2xi-2tau)p^{-xi}.
This follows from CP19's actual fractional leftovers stable in each cell and original singleton prices u_i>=K_s m_i^s. With N polynomial in p and D<=q^{-1/8} it is <=(1+o(1))/D. It is an extremely narrow but actual support when D is superpolynomial in p. The score gain remains bounded by s0 log D, not s log D plus a possibly large uncontrolled radius/row-order change.

For arbitrary further physically retained subsets S of the chosen support, the original floor still applies, not (221.7) as though the posterior were an optimizer. In particular if original old rows of labels in S are >=p^{-L}, (219.4) gives independently
   P(S)>=exp(-2xi-2tau) p^{-xi-2Ltau} D^{-s0}
                    Y(S)^{s0} [min_sigma D_sigma(S,Y_S)]^{-xi}.
Here the true old ranks of S are used; KL(Y_S||m)<=log(D/Y(S)) and the two new closed rows are <=1. This is a direct local-scale input for CP16 on such restricted banks, but corresponding local Z can still be large.

## 4. One physical stock retains actual record laws AND the score bound

CP20 (same Astra HEAD, proof audited) gives a realized-face theorem for a fixed finite collection of true injective sublaws with the diffuseness and extension ceilings (20.1),(20.2), using the SAME edge rounding. We may impose Theorem 221.2 concurrently. In detail let r bounded, C,A,R,1/delta,1/epsilon all polynomially bounded in p, a=o(1), and choose
    D <= min(q^{-1/8}, M^{-1/(4r)}).
The failure bound of CP20 §4 is superpolynomially small by CP15.1, as is (221.6). Therefore simultaneously:
- the actual rounded stock has (221.7) for its genuine optimized rank gain;
- the specified actual signed record laws survive on that very stock after their prescribed deletions, with CP20's realized projection ceilings;
- any prescribed polynomial cell partition retains each original cell mass exactly under the rounding.
No independent stocks need be glued. The surviving record may be a submeasure of the product-multiplied old law, not a renormalized probability. The hypotheses (20.1),(20.2) must actually be checked; in particular this statement cannot promote proper-face caps to full ones or infer a missing joint law. All further score comparisons on individual trims use the proper comparison, not Y's rank bound transferred to them.

## 5. Native common-root minimum-reward deficit on the SAME realized stock

This is an energy-owner analogue of Astra CP21 for only the clipped MINIMUM test; the latter's original R35 order formula stays on its own owner. No identification of our p with R35's p or of their numerical J.

Fix a genuine original network on this R219 graph. Root stock U and endpoint stock X disjoint, root mass w=m(U); actual eligible positive qx pairs, capacities m_q/w, m_x and C m_q m_x/u_q. The original marker product alpha beta and all fixed guard tests are external actual data. For each endpoint x and each pair of markers use the two original clipped private counts A,B formed from assigned actual donor stocks using tariffs m_i/u_i, and let
   H_{qx}=E_{alpha beta} 1_guard min(A,B).
Assume the private donor stocks/tests (other than the final q-guard) do not depend on q; otherwise the row-independent error estimate below cannot be claimed. Let F(H) be the maximum linear reward of true feasible root flows.

Round within U and complement (and any finer fixed cells) to ensure Y(U)=w exactly. Use new true capacities Y_q/w, Y_x and C Y_qY_x/u_q, weights Y_i/u_i in the private counts, same original prices and all literal tests, reward H^Y. Then
    E F_Y(H^Y) <= F(H)+2D v,
    v^2=D K_s^{-2} M^{1-2s}.                            (221.8)
Proof: for any fixed actual donor set, the variance of sum (Y_i-m_i)/u_i is <=D sum m_i^2/u_i^2<=v^2, by covariance sign and u_i>=K_s m_i^s, s<1/2 eventually. Clipping and min are 1-Lipschitz in the sum norm. Thus for each x, |H^Y_qx-H_qx|<=E_x for all q with E E_x<=2v (average count deviations over the fixed marker product). Select a maximizing actual rounded flow after observing Y. Its expectation is feasible on the original network by exact row/column means and E Y_qY_x<=m_qm_x on q!=x, even though the flow was selected adaptively. Its original reward is at most F(H). The perturbation is at most E sum_x Y_x E_x<=2D v. QED.

Further real removal of mobile vertices or private donors with their unnormalized capacities can only decrease this minimum-reward objective. No assertion about a smoothed order from two full counts is needed. Thus if the original network is cold in this minimum test, Markov gives with probability >=1-(F(H)+2D v)/h0 that its rounded minimum optimum, and EVERY such further physical trim's minimum optimum, is <=h0 for any h0>0. CP21 §5 supplies the analogous literal minimum-to-identical-arm implication independently on R35. Our claim is only the indicated min objective on the energy owner.

When F(H) is below h0 by enough powers of p, the rank/score event of §3, the actual record preservation event of §4, and this cold-network event together have positive probability on ONE outcome. For example choose D=p^{B xi/s0} with fixed B, h0=p^{-C0}, suitably polynomial record tolerances, and CP20-compatible arities/ceilings. Then D meets the stated restrictions eventually by CP15.1 and xi->0, and the error 2D v is superpolynomially small. The selected stock has ultraancient old width as above, realizes the given record laws with their claimed caps, yet its same native minimum-root test remains cold and
   G(Y)+eta <= B xi log p+o(1)
by (221.7). Alternatively choose even narrower D within the cap and retain the exact s0 log D budget. No high-row trim, no added radius invoice, no expectation-only good-score substitution. This is a rigorous one-stock bottleneck statement, not an actual lower bound on the cold objective.

## 6. Integration and exact residual gap

The new lower bound on reverse-field diffuseness (221.1), exact energy variance, and log-row trimming-free estimate allow all the realized rank/score constraints on the same ultraancient stock chosen by dependent rounding. They complement CP19's expectation-only energy and tuple bounds, CP20's realized projection law, and CP21's R35 min-root deficit restriction without using the R35 score on the energy owner. CP22–24 give further directional/exterior necessary payments; they do not prove that the contradictory same-stock gain exceeds s0 log D, or that a native common apex plus original q-root must occur.

Missing now is a genuinely new structural inequality using the joint retained signed records, original H-freeness and the true prices to force the needed positive root objective OR rank gain above (221.7), including the global hard regime q log p from CP16. The exact finite combinatorial lift ingredient is already available externally (audited in R220), so extending arbitrary seed gadgets is not enough. This result narrows the analytic problem to a real single restricted carrier; it does not make the required support nonempty. No general EH solution. Narrow-role width OPEN; Strict Overlap OPEN; Cyclic Consistency OPEN globally.

Analytic audit checks the actual reversible row mean, CP19 pair covariance, the energy martingale increment, deterministic relative-row cap on bad old rows, exact entropy and activity terms of (219.4), union of realized-law events, and adapted-flow expected feasibility. No simulated full-owner tests, no new independent workers/Lean.
