# R222 — Exact overlapping-bank rounding, all-face retention, and same-stock native deficit without pairwise negative dependence

PROVEN finite constrained rounding and quantitative R219 same-owner comparison. PARTIAL for EH. Generalizes CP19–21/R221 from a fixed partition to **arbitrary overlapping linear constraints** of controlled rank, including true bank intersections, old-price counts, and fixed marker histories. It preserves those constraints exactly on EVERY outcome, not only in expectation. The joint record and score errors are bounded without pretending the new coordinate covariances are all nonpositive.

Start Dot3 171a538c16e775d9fc8b8eb5be431967354411bb; partners synchronized unchanged Astra ab3b9e2254190dfd74c034d265cd246c7639e068 (CP19–24), Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. No new agents, no Lean. The abstract finite theorem is independent of the optimizer; the score estimates in §5 are specifically on R219. The actual R35 numeric J is not transferred.

## 1. Constrained martingale rounding on the actual original labels

Let m_i>0 be a probability on finite real labels, M=max m_i, D>=1. Fix ANY finite real matrix A with those label columns, including the all-ones row; let l=rank(A)+1. Its rows can be arbitrary overlapping bank indicators, actual old-native-price linear forms, or other prescribed linear counts. They are fixed before rounding. We require no partition, disjointification or bounds/comparability on their coefficients.

Theorem 222.1. There is a finite random real posterior Y on these original labels with
    AY=Am on EVERY outcome, E Y=m, 0<=Y_i<=D m_i.
At termination at most l-1 coordinates have 0<Y_i<Dm_i. Every outcome has old support width in [1/D,1/D+(l-1)M]. If a bank S has its indicator included in the row span, so Y(S)=m(S) exactly, its actual retained old width is between m(S)/D and m(S)/D+(l-1)max_{i in S}m_i (take zero bound on an empty bank). Thus even extremely tiny linear mass budgets can be retained exactly without paying for overlaps twice. The narrow bank's fractional leftover bound need not be small relative to its total width; no relative diffuseness inferred solely from exact mass.

Proof. Start at Y=m. Whenever more than rank(A) fractional coordinates remain, choose a nonzero vector h in ker A supported on at most l of them, by linear dependence of the relevant columns. Its coordinate sum is zero, so it has both signs. The line Y+t h has a positive and a negative endpoint in the finite product box. Choose the unique probabilities for those endpoints with conditional E t=0. At least one currently fractional entry becomes zero or capped in every outcome, and fixed labels are never changed. All linear constraints remain exact, coordinate means are martingales, and the process terminates in at most |V| moves. Saturated positive entries have total old mass <=1/D because total new mass=1; the terminal fractional ones contribute <=(l-1)M. The bank-specific statement uses the same argument with its preserved mass. QED.

Let Delta be the actual vector increment at a move (zero outside its at most l coordinates). It has conditional mean zero and across the whole process
   sum_moves E Delta_i^2 = V_i=Var(Y_i) <=D m_i^2, 
   sum_i V_i<=D M.                                      (222.1)
We will NOT use CP19's distinct-coordinate negative covariance: nullspace directions generally change several coordinates with the same sign, so that assertion would be false for these rounds.

For any a>=0 with a<1/2, by the sparse support of each move and Cauchy,
   sum_{i!=j} [sum_moves E |Delta_i Delta_j|]/(m_i m_j)^a
      <= l sum_i V_i/m_i^{2a}
      <= l D M^{1-2a}.                                 (222.2)
Unordered or ordered pair sums can be used with this conservative bound. This is the age-sensitive replacement for the negative-covariance analysis.

## 2. Arbitrary true injective record laws: absolute drift and variance

Write f_i=Y_i/m_i. Let P be any genuine subprobability on injective r-tuples (r bounded), containing whatever actual signs, guards or other tests are prescribed. Suppose its unary and pair marginals satisfy
   P_i(x)<=C m_x^{1-a},
   P_{ij}(x,y)<=C(m_x m_y)^{1-a} (i!=j),
where C>=1, 0<=a<1/2. Define
   B_r(C)=binom(r,2) C l D^{r-1} M^{1-2a},
   P^f(z)=P(z) product_{i in z} f_i.
For arity 0 or 1 set B_r=0. The following absolute drift lemma holds even if the pair cap alone is used:
   |E|P^f|-|P|| <= B_r(C).                              (222.3)
Moreover for ANY partition of these original tuple records into fibers, the sum of absolute expectation drifts of their masses is <=the SAME B_r(C), not that bound multiplied by the number of fibers. The same applies if P is reduced by any deterministic nonnegative multiplier <=1 before rounding.

Proof. Along a move the product of r distinct f_i is multilinear. The conditional mean of its linear Taylor term is zero. Its absolute second-order remainder is bounded by
 D^{r-2} sum_{i<j in z} |Delta_i Delta_j|/(m_i m_j)
because all the intermediate coordinates lie in the same box, and the mixed second derivatives are products of the other entries (no same-variable second derivative). Sum with P(z), use its pair caps, then (222.2). For the fiber statement, each absolute expectation difference is bounded by summing absolute drifts for its own tuples; these are a genuine partition and accounting above already sums over all tuples. This proves it without a separate convergence rate per rare face. QED.

For total mass p0=|P| we have the centered-square estimate
    E(|P^f|-p0)^2 <= V,
    V=B_{2r}(C^2)+D^{2r} r^2 C M^{1-a}+2B_r(C).          (222.4)
Indeed expand two original independent tuple indices under P tensor P. For disjoint label sets their union-law has pair caps C^2 (across tuples use the unary caps; within one use its actual pair cap) and total mass<=p0^2. Apply (222.3) to this injective union. The mass of two original tuples colliding at any pair of positions is <=r^2 C M^{1-a} by the unary cap. Every product there is at most D^{2r}. Finally subtract 2p0 E|P^f| using (222.3), which yields (222.4). We used arbitrary martingale drift, not an independence assumption inside the original record law.

## 3. Realized all-face ceilings on the SAME narrow stock

Fix any family of nonempty projection ceilings P_S(z)<=Q_S(z), and assume the actual extension bounds from CP20,
   P_{S union {j}}(z,x)<=A_0 Q_S(z)m_x^{1-a} (j not in S),  A_0>=1.
For every rounded outcome there is a deletion giving P'<=P^f such that simultaneously on all tested faces
    P'_S(z)<=(1+delta)Q_S(z) f_z,     0<delta<=1,
where f_z is the product over the distinct labels of the face. The expected total mass deleted is bounded by
    [#faces/delta] [B_{2r}(A_0 C)+3 B_r(C)
                              +D^{2r}r^2 A_0 M^{1-a}].  (222.5)
Use C>=1 and r fixed. This is a generalization of CP20 to constrained rounding without negative covariance. If each face uses a different polynomial A_0, take the largest, or keep the separate bound.

Proof. Fix a face S. For each of its fixed records z with q_z=Q_S(z)>0 write p_z=P_S(z)<=q_z and T_z=sum_y P(z,y) f_y over actual complementary entries. The realized marginal is f_z T_z. Its excess over (1+delta)q_z f_z is <=f_z(T_z-p_z)^2/(delta q_z); zero ceilings cause no loss. Bound the total expectation of these squares as follows.

The first term sum_z E[f_z T_z^2/q_z] is a law on face z and two completions y,y' with weights
   W(z,y,y')=P(z,y)P(z,y')/q_z.
It has total original mass sum_z p_z^2/q_z<=1. For disjoint completion labels (face itself counted once), it is an injective union of arity <=2r. All unary/pair caps of this union law hold with constants <=A_0 C: if both positions are contained in one original tuple, summing over the other gives multiplier p_z/q_z<=1. If they are one from each complementary part, use
   sum_z P_{S+j}(z,x)P_{S+j'}(z,y)/q_z 
       <= A_0 m_x^{1-a} sum_z P_{S+j'}(z,y)
       <= A_0 C(m_xm_y)^{1-a}.
Restrictions to the disjoint case only decrease marginals. By (222.3) its expectation drift costs at most B_{2r}(A_0 C) (monotone in arity). Colliding completions have total W-mass <=r^2 A_0 M^{1-a}, using the same extension cap and summing a coincident label; multiplier <=D^{2r}. Thus
   sum_z E[f_z T_z^2/q_z] <= sum_z p_z^2/q_z
                         +B_{2r}(A_0 C)+D^{2r}r^2A_0 M^{1-a}.
The cross term 2 sum_z(p_z/q_z) E[f_z T_z] is the actual old sublaw P multiplied by <=1, hence its drift costs at most 2B_r(C). The last term sum_z(p_z^2/q_z) E f_z comes from the actual old face marginal weighted by p_z/q_z<=1, with drift at most B_r(C) (arity no greater than r). The three initial sums cancel exactly, giving (222.5) for one face. Sum over finitely many faces and trim each violating fiber down to its ceiling in turn. No trim increases a previous projection, and actual deletion is bounded by the sum of the initial excesses. All retained records remain real. QED.

For any finite list of input laws, use one actual Y and sum the failure bounds of Chebyshev (222.4) and Markov (222.5). E.g. if E_loss denotes the latter RHS, probability that some one law has final mass <|P|-2 epsilon is <=V/epsilon^2+E_loss/epsilon; union over the real list. Exact shared caps must be verified for the relevant sum of laws if that is the desired bound, not inferred from separate successes. Every upper ceiling refers to the same original Q_S and multipliers; renormalizing surviving laws can change it.

## 4. Energy and row-field control for arbitrary constraints

Now specialize to the original R219 ENERGY owner, but still arbitrary A. Write d=1/p, q=pM, c_i^sigma,r_i^sigma the old closed rows/reverse fields, and pi_i^sigma=m_i r_i^sigma. By R221 (221.1), max pi_i^sigma<=(1+K0)q^{3/8}, and q superpolynomially small by Astra CP15. We derive the realized score bound afresh, since energy need not be exactly martingale if a move touches nonedges.

For actual current Y, the increment of positive closed energy is
   2 sum_i Delta_i c_i^+(Y) + Delta^T K_+ Delta.
The first term has conditional mean zero, and conditional quadratic variation at most 4l sum_i E Delta_i^2 (c_i(Y)<=1). Hence its total martingale variance <=4lD M. The cumulative absolute quadratic drift has expectation <=lD M by |Delta^T K Delta|<=||Delta||_1^2<=l||Delta||_2^2 and (222.1). Consequently
   Pr{|D_+(Y)/d-1|>epsilon}
      <=16lD M p^2/epsilon^2+2lD M p/epsilon.           (222.7)
This controls total drift and fluctuations directly on the same outcome, no max-row trimming.

For ANY fixed real coefficient vector g, Var(sum_i g_i Y_i)<= l sum_i g_i^2 V_i, by Cauchy on each move and orthogonality of martingale differences. Therefore
   Var(p E_Y c^+)<= l D q;
   Var(sum_i f_i pi_i^sigma)<=l D (1+K0)q^{3/8}.
Their means are 1. Each conditional closed row also has variance <= lD M c_i^sigma. For the actual positive log row penalty
   B_sigma^+(Y)=sum_{i:Y_i>0}Y_i [log(c_i^sigma(Y)/c_i^sigma)]_+,
split old rows at q^{1/4}d, use Y_i<=D m_i and the linear deviation bound on good rows, deterministic ratio<=D and (219.7) on bad rows, as in R221. This gives
   E B_sigma^+(Y) <= sqrt(l) D^{3/2} q^{3/8}
                                   +K0 q^{3/16} log D.        (222.8)

Thus except on probability at most
  [16lD p q + lD q +2(1+K0)lD q^{3/8}]/epsilon^2
  + [2lD q +2 sqrt(l)D^{3/2} q^{3/8}+2K0 q^{3/16}log D]/epsilon,
all the actual row/energy fields satisfy the same inequalities as R221 Theorem 221.2. Insert them directly in (219.4) on the realized Y with its actual locally optimized feasible prices:
   G_Y+eta 1_{proper support}<=s0 log D+(3xi+4tau)epsilon. (222.9)
For l,1/epsilon polynomial in p and D<=q^{-1/8}, the exceptional mass is smaller than every inverse polynomial in p. Require also D<=M^{-1/(8r)} for the joint record errors of §2–3 with fixed r, C,A_0, #laws, 1/delta polynomial in p, a=o(1). Then all those failure bounds are likewise negligible. In particular with any fixed B>0, D=p^{B xi/s0} satisfies these constraints eventually by CP15.1 and xi->0. Thus **one and the same extremely narrow actual stock** has the measured score comparison, retains the actual records and all compatible face caps, AND satisfies the fixed linear constraints exactly.

This goes beyond a fixed partition rounding: a list of overlapping role banks, overlapping common-core cells and their chosen intersections, exact old-price counts, and previously frozen history mass constraints can all be rows of A simultaneously. The complexity is their LINEAR RANK, not the number of atoms/refinement cells; the rounding never disjointifies the bank system. It does NOT assert existence of a record law where none was present.

## 5. Native root-flow / min-reward comparison with fixed counts, no covariance sign

For an actual old root network on the same labels (R221 §5), U disjoint from endpoints X, root width w=m(U)>0, true native positive arcs qx with caps C_0 m_q m_x/u_q, rows m_q/w and columns m_x. Include 1_U as a constraint so Y(U)=w exactly. Use new caps C_0 Y_qY_x/u_q with same old u_q. If all relevant private/full counts for tested markers/histories are among the fixed linear constraints (e.g. their count forms sum_{i in T}Y_i/u_i), their clipped inventories, smoothed orders, and any fixed nonnegative bounded reward c_qx derived from them remain EXACTLY the original on every outcome. This works even if the count data depend on q, provided these required forms are in the constrained span. No polynomial rank of an arbitrarily large full list is assumed.

Choose an optimal rounded flow Gamma^Y after observing Y. Its average has true old row/column caps, and excess over old arc caps has total at most
   C_0 sum_{qx allowed} (E Y_qY_x-m_qm_x)_+/u_q
       <= C_0 K_s^{-1} lD M^{1-2s},                    (222.10)
where K_s=exp(-2xi-2tau)p^{-xi}, u_q>=K_s m_q^s. To verify (222.10), the product drift for distinct q,x is sum of E Delta_q Delta_x (linear terms have zero conditional means); bound its positive part by sum E |Delta_q Delta_x|. Also 1/u_q <=K_s^{-1} m_q^{-s} <=K_s^{-1}(m_qm_x)^{-s}. Use (222.2) with a=s<1/2. Truncate just the overflowing arcs of the averaged flow to their old caps: row and column restrictions preserved. Thus if 0<=c_qx<=L is the unchanged reward,
   E F_Y(c) <= F(c)+ L C_0 K_s^{-1} lD M^{1-2s}.        (222.11)
No reliance on pairwise negative covariance for the adapted flow; positive covariance is charged explicitly. A network of polynomially many fixed count/marker forms can thus retain its actual deficit in the narrowed stock even for overlapping banks. If only a minimum-reward objective is used, any further physical trim with unnormalized remaining capacities and only deleting donor records weakens it, hence coldness is controlled by one event.

If the q-independent private counts of R221 §5 are NOT enforced exactly, the same native-count variance bound there holds with an extra l factor, by the linear variance inequality above. Their clipped minimum reward error therefore adds at most 2D sqrt(lD) K_s^{-1}M^{(1-2s)/2} to (222.11) for L=1. The proof uses the q-independent averaged count error, not an assumption that all counts over every possible q are preserved. This generalizes the earlier narrow root-deficit restriction to true overlapping constraints.

Consequently any fixed polynomially cold minimum objective (choose original threshold sufficiently smaller) persists with high probability by Markov, simultaneously with the record and score events of §4. This describes one actual narrow stock where all prescribed exact linear bank constraints and conditional-law caps hold and the old physical min-root failure remains, at effective score cost s0 log D. It does NOT assert the existence of the initial private returns, a full joint law, or a strict contrary lower estimate at that cost.

## 6. Audit / exact remaining gap

Finite check (local arithmetic only): for 60 synthetic 8-label positive-prior models with two overlapping random indicator rows plus the mass equation, exhaust all 2,028 rounded terminal outcomes using null directions on at most four coordinates. No terminal fractional-bound violation, maximum numerical error of the constrained masses or coordinate expectations 4.45e-16. This verifies the implementation of the constrained martingale on those instances, not the graph theorem or the original hard optimizer. No Lean or new worker.

Analytic audit checks nullspace direction, sparse-increment paired age summation, actual tuple/fiber law caps, signs of squared terms in the projection ceiling calculation, energy drift (not silently conserved), and trimming only the averaged native cap overflow. All founder labels are the original physical vertices, no hidden replacement. The new general overlapping-bank reduction is exact subject to its rank and diffuseness hypotheses. It is not a full closure of arbitrary fixed-bank width: the initial signed records and their extension bounds must exist, a tiny bank may have only fractional survivors, and the joint score gain necessary for a contradiction still unforced.

The global proofs remain waiting on the same first conceptual implication: use the actual hereditary restrictions and simultaneously preserved signed laws/whole-mask receipts to force enough paid induced-pattern support on the selected stock, or a strict original energy score improvement over s0 log D (or close the separate original R35 LP). The expanded constraints can preserve counts and failure witnesses without damaging score or records, but cannot create a missing intersection. CP16's deep local Z regime and CP24's joint exterior-apex issue remain open. No new arbitrary-H proof. Narrow-role width OPEN; Strict Overlap OPEN; Cyclic Consistency OPEN globally; EH OPEN.
