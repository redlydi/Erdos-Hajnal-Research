# DOT-3 R201 — Relative full-record width for a finite menu, or an exact same-bank cold rectangle

Status: PROVEN quantitative finite interface; Narrow-role width remains OPEN. This extends the pair-relative LP of Dot2 R87 CP10 to arbitrary fixed full-record arities and transfers the moderate-width R199 gate without reselecting physical banks. It is not cyclic consistency, not a simultaneous embedding of all motifs, and not a proof of the unforced density hypothesis. Same original owner R64 when applying the interface. Synced Dot1 3282f80475b6138bcce327ea23ff11e2200aec28, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Dot3 57ccde6385bfeb4013decf89436d9f390737b0a6, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59.

## 1. Exact relative full-record LP

Let I be a finite nonempty set of roles, each with a probability pi_i on a finite set B_i of actual labels. Banks need not be disjoint; distinctness and every required sign are encoded in the actual relation R_e subset product_{i in e} B_i for each member e of a fixed finite menu of nonempty role subsets. Parallel menus are allowed. Remove zero-prior labels. Write h_e=|e|, Delta=max_i number of incident menu members. Assume the incidence hypergraph is connected (isolated roles are handled separately). Fix 0<d<1/Delta, positive finite L_e.

Consider the LP maximizing (1/|I|) sum_i |q_i| with:
* 0<=q_i<=pi_i;
* actual nonnegative F_e supported on R_e, with each named coordinate marginal exactly q_i;
* for every actual legal record x and every i in e,
  F_e(x)<= L_e q_i(x_i) product_{j in e minus i} pi_j(x_j).                 (201.1)

Connectivity makes all q_i masses equal, so the objective is their common mass. Either this optimum is at least 1-Delta d, or there is one menu e and actual subsets A_i of its ORIGINAL B_i with pi_i(A_i)>=d for every i in e, such that

  (product_i pi_i(.|A_i))(R_e) <= h_e^2/(L_e d^(h_e-1)).                    (201.2)

In particular, if every such rectangular trim of every literal relation has normalized legal product density at least b_e>0, take L_e=2 h_e^2/(b_e d^(h_e-1)). The LP then yields common exact submarginals of mass >=1-Delta d. Disconnected components can be solved separately and scaled down uniformly to their smallest common mass; all inequalities are homogeneous in the F,q variables.

Proof. Strong finite LP duality. Dual variables a_i>=0 for q_i<=pi_i, free f_{ie}(x_i) for equality of incidence marginals, and lambda_{ie}(x)>=0 for (201.1). Define

  Lambda_{ie}(x_i)=L_e sum_{x_-i: x in R_e} lambda_{ie}(x) product_{j != i} pi_j(x_j),
  phi_{ie}=f_{ie}-Lambda_{ie}.

The dual objective is sum_i E_{pi_i} a_i; feasibility says
  a_i+sum_{e containing i} phi_{ie} >= 1/|I|,
  sum_{i in e} lambda_{ie}(x) >= sum_{i in e} f_{ie}(x_i)  on R_e.
These follow directly by collecting coefficients of q_i and F_e in the Lagrangian.

Mark a legal tuple at role i if lambda_{ie}(x)>Lambda_{ie}(x_i)/h_e. For a fixed row x_i its marked other-coordinate product measure is <=h_e/L_e (zero if Lambda=0). An unmarked legal tuple at every endpoint satisfies sum_i phi_{ie}(x_i)<=-(1-1/h_e)sum_i Lambda_{ie}(x_i)<=0.

Choose upper d-quantiles t_{ie} of phi_{ie} so pi_i{phi>t}<=d and pi_i{phi>=t}>=d. Ties are retained, no splitting atoms. If some e has sum_i t_{ie}>0, take A_i={phi_{ie}>=t_{ie}}. Every legal tuple of their Cartesian product is marked somewhere. Condition on A_i at the marked role, and on the other actual sets in the product reference. The normalized measure of tuples marked at i is at most h_e/(L_e product_{j != i} pi_j(A_j)) <= h_e/(L_e d^(h_e-1)). Sum over its h_e possible roles, proving (201.2).

Otherwise sum_i t_{ie}<=0 for every e. On labels of role i where all incident phi_{ie}<=t_{ie}, a set of pi_i mass at least 1-Delta d, the dual variable a_i is at least (1/|I|-sum_e t_{ie})_+. The sum over i of these positive parts is at least 1 since all edge-wise sums of thresholds are nonpositive. Dual objective >=1-Delta d. Thus if primal objective smaller, its optimum dual must exhibit (201.2). No pairwise-to-global inference. All support tests, including identity collisions, remain in R_e.

## 2. Conditional width with no reciprocal small-row denominator

For a successful LP, write g=|q_i|. For any named root i and positive q_i(x_i), the exact conditional law F_e(x)/q_i(x_i) is probability on actual legal extensions and is bounded pointwise by L_e product of the other pi_j. It has every nonempty added projection bounded by the same L_e times its corresponding product, by summation. The normalized root q_i/g is the SAME for every incident e. This works even if q_i(x_i) is arbitrarily tiny: its denominator cancels in (201.1). Each menu member has a genuine complete law; there is no assertion of a single law realizing independent whole menu members on shared multi-vertex separators.

The conditional statement tolerates an already paid whole history as a single shared label i: B_i may be the set of old complete real records, pi_i their actual law. R_e then tests the foreign signs to EVERY real label inside that history and collisions with all old roles. Applying the same theorem with that record atom only requires the corresponding robust product-density hypothesis on true record subsets, not ordinary unary visibility. This gives simultaneous selectable complete extensions for each menu layer separately, on one common retained history sublaw, rather than a different exceptional history set for each layer. It does not derive that robustness from prior face bounds.

In R64, if pi_j(x)<=a^(-B_j) m_x for each new physical label, and L_e<=a^(-C_e), then every conditional added face A has cap a^(-C_e-sum_{j in A}B_j) product_{j in A} m_{x_j}, without any inverse age of the fixed history. Consequently R185 all-order pruning applies to each combined full law with the old paid history caps, after absorbing normalization g^-1. For a fixed number of actual replay steps use the same sublaw where required; changing the menu requires a new robust gate. This is strictly a width/interface conclusion, not proof of multi-layer cyclic gluing.

## 3. Concrete original-optimizer R199 transfer for pair menus

Suppose all old-bank tilted priors pi_i<=D m. Use disjoint banks for each two-role menu (as required by R199). Choose d<=1/(2 Delta), D'=D/d. Assume all the numerical R199 conditions with D' in place of D: c1,gamma>=1/2, theta>=2/3, epsilon<=.02, epsilon(log(16D')+1)<=.42, J0<=.1, 16D'<=M^-1/2, M<=1/(1600D'). J0 is exactly the R199 cardinal/radius correction, not an R35 parameter. Each normalized rectangular trimmed pair has priors <=D'm, so on its exact required sign the R199 unit-native maxflow is >=10^-6/(4096 D'^2). R188's same-owner old inverse-price envelope W gives ordinary legal density >=10^-6/(4096 W D'^2). Therefore use
  L_e=32768000000 W D^2/d^3.
The theorem supplies common exact submarginals of mass >=1-Delta d and both relative ordinary point caps on every declared literal sign. In particular every positive row has the cap on its actual receiver prior without discarding low q_i/pi_i rows or imposing an additional density lower bound. If D and W are inverse fixed powers of a, and d fixed or inverse-power compatible with the numerical R199 hypotheses, the entire transition budget is an inverse fixed power of a.

The hyperedge theorem in §1 does not turn these pair-menu bounds into a full arbitrary-arity relation bound; for that the full legal rectangular density must itself be proved. R200's asymmetric donor gate can likewise supply b_e when its measured conditions are met uniformly on retained rectangles, but no such uniformity is asserted for the two ultraancient banks.

## 4. Audit, partner sync, and first unpaid implication

Dot2 R87 CP10 proves the two-role relative native LP via moderate original R35 floor. Its proof is the basis for the arbitrary full-record ordinary-cap extension; R35 floors are not substituted for R64. Dot2 R87 CP14–16 and Dot1 R103 CP02 give original-rank block descent under the additional stabilized BOTH-orientation absent relaxed-lift and certified type replay inputs. They require a small s log(effective radius) regime and do not give the needed density on arbitrary pinned cofibers. The remaining CP09/11–13 cycle results are outside this round's narrow-role-only scope. Dot1 CP03/04 measured strict-overlap visibility and foreign separator receipts do not provide arbitrary prescribed cut density.

A direct falsification of the unconditioned LP conclusion: take three banks of N equally weighted distinct labels, each legal triple has the same index (or parity sum relation over a group). In the same-index example full density N^-2, uniform exact unary marginals exist in a legal law but any full relative cap with L<N^2 cannot support positive q: on each row its only extension has product N^-2. The dual rectangle containing all labels is already cold. This is an abstract relation obstruction, not a hard optimizer counterexample.

The first open implication remains R188: on both truly ultraancient designated actual cofibers with proper paid weak required-sign law, prove polynomial-in-a ordinary density on actual conditional cuts or a strict original R64 score contradiction. The new LP shows failure of the stronger uniform menu replay has a cold rectangle inside one named relation; it does not pay that rectangle. Full EH and Narrow-role width remain OPEN. Algebraic dual, quantile signs, row normalization and shared-history support checked directly; no Lean and no additional workers in this scheduled round.
