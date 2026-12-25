# Round 168 — Uniform local power gap and arbitrary-depth adaptive rank-payment tree

**PROVEN global exclusion of every sufficiently low-debt bounded-quotient physical hierarchy, without a depth bound, atomic comparability or fixed factor prices. Narrow-role width OPEN.** R167's entropy shell has an additional consequence: in the regime of arbitrarily ancient full logcard owners, all bounded-order actual H-free quotient graphs have a uniform power gap above the original epsilon. Compactness alone is insufficient at single-support boundary prices; the true pair constraints control that boundary. The gap telescopes on ANY adaptive quotient tree, even varying prices and arbitrary branching histories, provided the actual rank-repair invoice is less than a fixed fraction of original entropy. This gives one precise global route for cold cuts. The extraction of such a low-debt tree from general prescribed cofiber failure is not established.

Sync Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 67af11b7b8bb03954b09209d93054dde7e0e1c86; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R167 entropy shell, actual R64 logcard hybrid (proofs/dot2-round64-logcard-hybrid-heterogeneous-cover.md), R65 actual prime/minimal-bad selection. No new agents, Codex or Lean.

## 1. Uniform gap beyond the selected exponent

Fix prime forbidden H (as in the actual minimal-bad reduction), fixed logcard parameters of R167 with 0<epsilon<1, chi=2epsilon, and N>=2. Let q=1/epsilon. The following case split is exhaustive:

(A) Some actual H-free graph of order <=N with feasible prices has at least two positive products and epsilon-partition >=1. This supplies, by R167, an actual finite H-free entropy-shell witness of fixed order with strictly positive full logcard score. Every full selectable least-positive owner has order at most that witness order.

(B) There exists a fixed epsilon'>epsilon such that EVERY actual H-free graph Q of order <=N and EVERY feasible nonnegative homogeneous price pair a,b on it satisfies
    sum_{z in Q}(a_z b_z)^(1/epsilon') <=1.            (168.1)

More precisely, if any supported feasible pair on a graph of order <=N has at least two positive products and sum (ab)^q>=1, use (A), via the genuine entropy-shell witness Theorem 167.1. Otherwise derive (B) with the explicit bound below. This avoids claiming (B) is contradicted by all possible positive witnesses of unrelated order.

Proof of (B). Include all labeled H-free graphs of orders 1,...,N, of which there are finitely many. Their feasible price polytopes are compact in the unit cube of the relevant dimension (singleton constraints are included). Set q0=(q+1)/2>1 and
    d0=min(1/2,[1/(2(N-1))]^(1/(q0-1)))>0.
Write P_i=a_i b_i. If its maximum P_x=1-d with 0<=d<=d0, both a_x,b_x>=1-d because each price <=1. For every other real vertex y, if xy is an edge then b_x+b_y<=1 and b_y<=d; if nonedge then a_x+a_y<=1 and a_y<=d. Thus P_y<=d in BOTH cases, with no assumption that all vertices have the same sign to x. For q' in [q0,q],
    sum P_i^q' <=(1-d)^q'+(N-1)d^q'
                 <=1-d+(N-1)d^q0<=1-d/2.
At d=0 this permits the exact single-support boundary without demanding a nonexistent strict gap there.

On the compact complement max P_i<=1-d0, every q-partition is strictly <1. Otherwise at least two products would be positive and the excluded entropy-shell case would apply (one positive product of size <1 is insufficient). Let g=1-max sum P_i^q over this compact complement, across the finitely many graphs. Then g>0. For x in [0,1] and t>=q0 the absolute derivative of x^t with respect to t is <=1/(e q0), extended continuously at zero. Put
    Delta=min((q-q0)/2, g e q0/(2N))>0,
    q'=q-Delta, epsilon'=1/q'>epsilon.
In the compact complement the q'-partition is <=1-g+Delta N/(e q0)<=1-g/2; the near-boundary case already holds. Thus (168.1) universally for these fixed finite parameters. QED.

In particular, along a hypothetical unbounded sequence of full selectable hard owners at fixed parameters, alternative (A) from the bounded graph library cannot occur. This is a genuine uniform gap for arbitrary VARYING feasible prices even if their support degenerates toward one atom. The finite-alphabet price library in R167 was fixed; here only an order bound N is needed, with no positive lower bound on local prices. This conclusion is not an assumption of general EH; it covers bounded order only and uses the original least-positive-order rule for the case split. The constants may be very nonuniform in H,N,epsilon.

## 2. Arbitrary adaptive price codes, including lossy labels

Under (168.1), let any finite rooted tree have each nonleaf's child index set identified with a genuine H-free graph Q_C of order <=N and any genuinely feasible local prices a_C,b_C. These can vary with every node, and the tree can have unbounded height as n varies. For each leaf l define
    W_l=product over its root-to-leaf child indices of a_C(child)b_C(child).
Then exact induction gives
    sum_leaves W_l^(1/epsilon') <=1.                  (168.2)
The inductive step uses (168.1) and the true sum over the actual descendant leaves of each child; no factor independence or uniform branching law is postulated. Tree nodes need not themselves be vertices of the original graph; the tree is only a comparison code, never a purported induced copy.

For an original graph G/prior m with actual feasible prices P_z=u_z v_z, assign each real vertex z to ONE code leaf phi(z), possibly noninjectively. Suppose each used W>0 and let r be the actual pushforward probability on leaves. Define the real original income/debt
    D_code=sum_z m_z log(P_z/W_phi(z)).
By Gibbs and (168.2), sum_z m_z log W_phi(z)<=-epsilon' H(r). R167 (167.1) on the SAME original graph gives
    F <= -(epsilon'-epsilon)H(m)
           + epsilon' H(m | phi) + D_code
           +chi log(1+log n)-xi log a0.                (168.3)
Here H(m|phi)=H(m)-H(r) counts exactly the multiplicity entropy of original labels assigned to a code leaf, not fictitious atoms. In particular injective labels have no multiplicity debit. This bound holds for every original reference. No positivity claim from a merely nominal quotient or from a moved optimizing measure.

For an original full R64 logcard owner we have the genuine original max-atom estimate m_max<=n^(-beta), beta=(zeta-chi)/E>0 (R64 logcard section 1). Hence H(m)>=beta log n. At fixed parameters, any sequence of such price codes with H(m|phi)=o(log n) and D_code=o(log n) is impossible on sufficiently large full owners. More generally the explicit strict threshold is
    epsilon' H(m|phi)+D_code
          < (epsilon'-epsilon)H(m)-chi log(1+log n)+xi log a0.
This alone would force F<0, contradicting original positive score. It uses no atom comparability and no bound on depth.

## 3. Actual physical rank code with a checkable wrong-edge tariff

Here is a concrete SAME-OWNER way to construct the code and pay ALL old physical errors along a hierarchy. Let a tree consist of actual nonempty stocks C, rooted at V(G), each nonleaf partitioned into k_C distinct nonempty children, 2<=k_C<=N. For each internal C select one true actual representative from each child and let Q_C be their actual induced graph (or use another separately verified actual H-free signing; representative construction is sufficient). This is an induced H-free graph, but no assertion that its bits hold throughout its banks is made.

Let U_C=alpha_u(C), V_C=omega_v(C) be ranks for ORIGINAL prices. Use notation R^w_C for U_C or V_C in the corresponding compatible sign w. For each child D select one actual maximum old compatible packet J_D^w achieving its true R_D^w. For every compatible-index packet I of Q_C, inspect actual cross pairs between these old maximum packets in different children indexed by I. Let W_C^w(I) be the sum over their WRONG-sign cross pairs {x,y} of min(w_x,w_y); define
    L_C^w=max_{I a true compatible packet of Q_C} W_C^w(I).
These are finite physical error tariffs, not global density proxies. No assumption that different signs choose the same maximizing packets; their actual costs are both accounted.

For each such I delete the cheaper actual endpoint of every wrong-sign pair, taking the union of deletions. The remaining original vertices are genuinely w-compatible (each old packet already compatible, and all cross errors in this union removed). Thus
    sum_{D in I} R_D^w <= R_C^w+L_C^w.
It follows that the local prices
    a_C(D)=U_D/(U_C+L_C^u),
    b_C(D)=V_D/(V_C+L_C^v)
are genuinely feasible on the actual representative graph Q_C. This proof includes nonedges and edges in their own sign, verifies representative H-freeness by actual inducedness, and does not use a nominal quotient as if it were the original graph. The error charge counts each physical pair once within that tested sign and index packet. Reuse across tests uses the maximum, not the sum of all possible tests.

For each actual singleton leaf z, the code product telescopes:
    W_z = (u_z v_z)/(U_V V_V)
          product_{C on path to z} [(1+L_C^u/U_C)(1+L_C^v/V_C)]^(-1).
If all leaves are singleton, phi is injective. Since U_V,V_V<=1,
    D_code <= sum_internal C m(C)
                 [ log(1+L_C^u/U_C)+log(1+L_C^v/V_C) ] = L_tree.  (168.4)
This is exact telescoping on original ranks and actual original masses. Distinct physical pairs lie across different child banks at only their lowest common ancestor, so the actual interbank conflict tests are not replicated at every ancestor. Even if other charges on their endpoints occur at different levels, each such real local relative loss enters precisely with its original m(C) weight in (168.4); there is no unsupported multiplication of independent events.

For nonsingleton terminal stocks A use the leaf code W_A and assign original z in A to that leaf. Then telescoping has interior rank product U_A V_A instead of P_z, and P_z<=U_A V_A (singleton packet bound). Thus (168.4) still holds as an upper bound; H(m|phi)=sum_A m(A)H(m conditioned on A) is the exactly paid terminal multiplicity. Formula (168.3) applies unchanged.

Theorem 168.3 (physical adaptive global rank exclusion). In the unbounded-owner regime of section 1 any actual hierarchy of bounded-order H-free representative quotients with
    L_tree + epsilon' sum_leaves A m(A) H(m conditioned on A)
       < (epsilon'-epsilon)H(m)-chi log(1+log n)+xi log a0
is impossible. In particular for fixed N, any such hierarchy with total old error L_tree=o(log n) and terminal entropy=o(log n) contradicts the full original optimizer for sufficiently large n (original m_max bound). Exact ordinary modular/substitution hierarchies with bounded quotient order have L_tree=0 and singleton leaves; arbitrary approximate hierarchies with measured error are included. No bound on heights, widths or cardinality ratios and no independent local optimizers are required. This is a single entropy-normalized global payment theorem, not an iteration of the earlier finite-height constant-gain estimate.

A simpler sufficient node invoice is L_C^w<=eta_C R_C^w, since log(1+eta_C)<=eta_C, giving L_tree<=sum_C m(C)(eta_C^u+eta_C^v). The required total is a strict entropy margin, not a local statement of nonnegative rank gain. The theorem does not prove that the originally specified narrow cofibers admit these low-error splits.

## 4. Audit and exact remaining gap

Finite check: 1,000 seeded arbitrary 8-vertex graphs, positive old prices normalized by true old maximum homogeneous packet weights, random real representatives and binary/ternary physical partition trees. For every local quotient compatible packet computed actual wrong-edge min-price costs against true maximum compatible child packets, then checked feasibility of both normalized local vectors and exact leaf telescoping. 5,518 internal nodes; largest floating feasibility excess 2.22e-16; largest telescoping absolute error 1.72e-15. This checks only the deterministic finite repair and ledger, not the bounded-order power gap via hard owner existence. Analytic audit includes the degenerate compactness boundary, the fixed smaller shell witness alternative, actual H-free quotient sign verification, exact original entropy chain, genuine weighted error deletion in both signs, and original max-atom lower entropy. No Lean or independent worker used.

The remaining first implication has a concrete alternative shape: from failure of sufficient native return on the originally specified physical cofibers, derive either direct ordinary-prior native width or such a real bounded-quotient rank code with total original debt strictly below the threshold of 168.3. We have no general proof that arbitrary prime H-free cold optimizers admit this hierarchy. Do not equate the existence of an abstract tree code with physical low-error extraction. The full general Narrow-role width gate and EH remain OPEN.
