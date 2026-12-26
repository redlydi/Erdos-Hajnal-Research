# R226 — Pay actual wrong endpoints, not entire conflicting cells: label-level Hall with group caps and relative-defect collapse

PROVEN general finite two-rank repair paying actual original wrong endpoint weights rather than whole-cell conflict costs, and an explicit strict R219 score exit from measured relative defects. PARTIAL for EH. R225 eliminated the cross-packet compatibility hypothesis for the price comparison, but removed whole expanded receiver packets in its Hall proof. This round removes that expense: even a conflicting active receiver cell can retain its other real labels, and shared individual endpoints are paid once. No rank owner is transferred.

Verified starting heads 2026-12-26 08:47 UTC: Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Dot3 20fe0bd02ec4178a108a4721caa185646df2f387, Astra ab3b9e2254190dfd74c034d265cd246c7639e068, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. No new agents, no Lean. All comparisons use R219 ENERGY or the stated finite original feasible-price setting. They are not asserted for the original R35 max-row numerical J.

## 1. Directed conflict assignment on the actual receiver labels

Let G be any finite graph, w>0 an old feasible stable or clique price vector (every actual compatible packet of the chosen sign has total w<=1). Disjoint nonempty cells C_i, representatives r_i in C_i, and the remaining exterior O define the actual induced representative graph Q. Choose arbitrary compatible packets I_i in C_i with g_i=w(I_i)-w(r_i)>=0, as in R225. The singleton packet is allowed. No intercell compatibility hypothesis is made.

For each real label x which is an exterior label or is in {r_j} union I_j for some j, define A_x, a finite list of action indices that may require discarding x. Construct it as follows:
1. If x in O and r_i,x are compatible but some y in I_i conflicts with x, include i in A_x.
2. If i!=j and r_i,r_j are compatible but some y in I_i conflicts with r_j, include i in A_{r_j}.
3. For each actual incompatible pair y in I_i, x in I_j, i!=j with compatible r_i,r_j, choose one orientation: i in A_x or j in A_y. Different physical pairs in the same pair of cells can be oriented differently. Both arcs are also safe.
No self arcs or conflicts between originally incompatible representatives need be added. If a label receives many charges, lists are SETS of indices: its original w(x) is a single capacity. If r_j is also in I_j, it is the very same label, not a second capacity. No nominal bits, repeated physical labels or virtual rank donors are used.

## 2. State-dependent label-level capacitated Hall theorem

Fix any activation set S of action indices. Receiver groups are indexed by z in V(Q), with actual available label sets L_z(S) and group capacity a_z(S):
   for z=r_j, j in S: L_z(S)={r_j} union I_j, a_z(S)=w(I_j)=w_z+g_j;
   for z=r_j, j not in S: L_z(S)={r_j}, a_z(S)=w_z;
   for exterior z: L_z(S)={z}, a_z(S)=w_z.
The union for an active group is intentional; some subset replacements leave it unexpanded and need the actual r_j, other replacements use its actual packet. Its aggregate receiver capacity is a_z(S), NOT the sum of both configurations' capacities. Different groups are physically disjoint.

Put
   U_x(S)=sum_{i in S intersect A_x}g_i;
   W_z(S)=sum_{x in L_z(S)} min(w_x,U_x(S));
   V_z(S)=sum_{i in S : exists x in L_z(S) with i in A_x}g_i;
   b_z(S)=min(a_z(S),W_z(S),V_z(S)).                         (226.1)
Define x_z(S)=a_z(S)-b_z(S). Then x(S) is a nonnegative feasible price vector for the chosen rank sign on the SAME actual Q. It retains partial packets after removing only conflicting real individual labels in the proof. Shared exterior or internal wrong endpoints are not charged repeatedly.

**Proof.** Fix any actual compatible packet K of Q, H=1-w(K)>=0, D={i in S:r_i in K}. For every subset T of D, replace r_i by I_i for i in T, otherwise use original representatives and exterior labels of K. In each receiver group z in K delete just the actual currently present labels x whose A_x meets T. This set is a genuine compatible packet of G: every conflict of an expanded label with an unchanged label is paid by rule 1 or 2 at the unchanged label; every conflict between expanded labels has an oriented arc to one of the true endpoints by rule 3. Other pairs were already compatible. Deleting additional hit labels never damages compatibility, and the disjointness of the cells proves physical injectivity. Before deletion its formal weight is w(K)+sum_{i in T}g_i. In group z the removed weight is bounded above both by a_z(S) (the maximum total weight of its currently present configuration) and by sum_{x in L_z(S):A_x meets T} w_x (the union of affected real receiver labels). Thus
   sum_{i in T}g_i - sum_{z in K} min(a_z(S),
           sum_{x in L_z(S):A_x meets T}w_x) <= H.           (226.2)

Use a finite layered maxflow network for this proof packet K:
source -> action i in D (cap g_i);
action i -> actual receiver label x in union_{z in K} L_z(S) if i in A_x (cap larger than total source demand);
actual label x -> its unique receiver-group node z (cap w_x);
group z -> sink (cap a_z(S)).
These are bookkeeping layers, not graph vertices on which induced signs are claimed. For a cut whose source-side action set is T, every adjacent label must also be on the source side unless the cut already exceeds total source demand. For each group, the optimal decision of whether its group node is source-side costs min(a_z(S),sum_{x in L_z(S):A_x meets T}w_x). All other label nodes can be put sink-side, since there is no benefit in voluntarily adding them. Hence by (226.2) the cut capacity is >=sum_{i in D} g_i-H. Maxflow has at least that value (trivial for a negative lower bound).

The flow at group z is <=a_z(S), <=sum_{x in L_z(S)}min(w_x,sum_{i in D intersect A_x}g_i), and <=sum_{i in D: some incident label x in L_z(S)}g_i. The last bound is from the source caps and counts each incident action once even if it contacts many label nodes. All three are at most the corresponding bounds in (226.1), which use the whole S rather than D. Therefore
   sum_{z in K} x_z(S) <= w(K)+sum_{i in D}g_i-sum_{z in K}b_z(S)<=1.
This verifies every true Q rank constraint with the SAME original price vector (226.1), although the proof flows for different K need not agree. Since b_z<=a_z, it is nonnegative. QED.

No joint physical extension law is inferred from this flow: it certifies feasibility of original rank repair under actual deletions, not simultaneous original signs before deleting conflicts. It is legitimate to run the two sign comparisons separately because the two price vectors are both feasible on the same induced Q and the stable and clique constraints are distinct linear conditions.

## 3. Strict gain over whole-cell repairs and arbitrary state mixtures

R225 used b_z=min(a_z,sum of all incident action gains), with any packet conflict paid at its whole receiver group. If orientations of all physical wrong pairs between two cells are chosen consistently with an R225 orientation, its receiver list contains every label-level receiver action when projected to the group. Consequently (226.1) never debits more; it can debit MUCH less. It also permits different orientations for different actual conflicts, not just one per cell pair.

Example verifying the difference even in an exact feasible rank budget: C_1={a,b}, C_2={c,e}; only edge be is present, old stable prices w_a=w_b=w_c=1/3, w_e=epsilon with 0<epsilon<1/3. Stable rank is 1. Choose r_1=a, r_2=c, I_i=C_i, and direct the one conflict from action 1 to actual label e. With S={1,2}, the extra weights are g_1=1/3,g_2=epsilon. R225 pays 1/3 at group 2. R226 pays exactly epsilon at that group, retaining a quotient stable total of 1, the actual maximal feasible total. With S={1} the conflicting label e is unavailable since group 2 is unexpanded; R226 pays nothing, whereas the old coarse arc may still charge its whole receiver. This is a finite accounting example, not a full optimizer or EH counterexample.

Take any law on actual state choices (packets, orientations and activation subsets, including inactive), with fixed Q and fixed old weights. Average the feasible vectors x(S) from (226.1), for each sign. Including any strictly positive mass on empty activation guarantees positive prices. In particular variable tariffs t_i<1 and a single uniform threshold as in R225 give positive vector with rep gain t_j g_j and expected charges E b_z(S_L), no independence of actions assumed. All finite measures of conflicts are paid by this average. The exact finite concave mixture optimization and dual (225.5) apply verbatim with the larger family of physical label-level price states, including the no-action old vector. This is a stronger actual feasible-price family; no infinite or uncheckable constraints imported.

For the R219 owner, choose independent actual representatives with pushed masses q_z as in R224-225. The complete original score comparison (225.4) still holds with the new label-level state mixtures and their exact log-price receipts. Its proof uses only genuine feasible prices and actual independent representative sampling for entropy and energy, so needs no further intercell condition. In particular the best dual-certified collective receipts in the two signs must still obey the ENTIRE original score budget.

## 4. Quantified collapse of homogeneous ancient cells with small relative actual wrong weights

Here is a useful sufficient strict exit consuming genuinely weighted, not nominal, error. On R219 fix ANY actual partition into homogeneous cells (complete or stable) and singleton exterior O, at least one nonsingleton. Let H_*=sum c_i H(m restricted / c_i), Cmax=max c_i, m(O)=o. Independently sample actual r_i as usual. On the summing rank sign of each cell use I_i=C_i, on its other sign I_i={r_i}. Full activation S=all cells. Make the actual per-label orientation choices above as functions of the entire representative assignment, separately in each sign. Write b_i^sigma from (226.1) at r_i; g_i^sigma is the actual rank increment. Suppose in the summing sign of each cell for every representative assignment
   b_i^sum <= kappa g_i^sum,                  0<=kappa<1.      (226.3)
This is a REAL relative-error condition: sufficient, for example, if in that sign the sum of original prices of all actual hit receiver labels in C_i under the chosen orientation is <=kappa g_i^sum. It allows arbitrary cross-packet incompatibility and does not bound the number of conflicting edges or require disjoint errors; only their actual oriented union-weight relative to rank increment. In the nonsumming sign and exterior there is no additional assumption.

Mix full activation with probability t in (0,1), empty otherwise. On each summing representative its new price is >=w_r+t(1-kappa)g_i. On the nonsumming representative its new price is >=(1-t)w_r, and each sign of each exterior price is >=(1-t)w_z. Simultaneous feasibility follows from section 2. By log-sum in summing cell C_i,
   c_i log(w_r+t(1-kappa)g_i) - sum_{x in C_i}m_x log w_x
       >= c_i H(rho_i)+(c_i-m_r) log(t(1-kappa)).
The nonsumming old representative prices, averaged over reps, give exactly their original weighted logs, before the one (1-t) discount. Both exterior prices are discounted at most once per sign. Thus the expected total log-price gain (relative to original) is at least
   H_* - E sum_i(c_i-m_{r_i}) log[1/(t(1-kappa))]
           -(1+o) log[1/(1-t)].
Use the homogeneous-cell bounds E_+<=Cmax H_* and R_Delta<=H_* in (225.4). The full original owner must obey
   eta+(1-s+tau-xi Cmax/d) H_*
      <= E sum_i(c_i-m_{r_i}) log[1/(t(1-kappa))]
                     +(1+o) log[1/(1-t)]                    (226.4)
      <= (1-o) log[1/(t(1-kappa))]+(1+o) log[1/(1-t)].
In particular at t=1/2,
   eta+lambda H_* <= 2 log 2+(1-o) log[1/(1-kappa)],
   lambda=1-s+tau-xi Cmax/d.                                (226.5)
For fixed kappa<1, with Cmax much smaller than d/xi and late parameters (lambda bounded away from zero), a partition satisfying the genuine priced relative-error test cannot hide arbitrarily large CONDITIONAL ATOM ENTROPY H_*. A larger H_* gives a strict original-score contradiction, without a lower bound on cell widths, comparison of atom ages, row type count, or independent-bank compatibility. In particular this criterion also covers many narrow banks with collectively large internal atom entropy. The actual scalar entropy is weighted by original c_i; it is NOT enough to have one bank of huge conditional entropy but negligible total c_i H(rho_i). Condition (226.3) can be replaced by its direct variable-state weighted log receipt comparison without taking a worst-case kappa. The theorem does not prove (226.3) or high H_* from forbidden H.

## 5. Verification and exact unresolved implication

Analytic audit: (226.2) charges only currently present actual labels even if receiver group contains both possible configurations in the network, and caps the entire group at the larger actual weight. The label-level maxflow/mincut formula is exact via the two-layer cut choice; no capacities are duplicated when r_j belongs to I_j. There is a genuine directed receiver for EVERY wrong endpoint pair between selected packets; if an entire source packet is deleted due to other interactions, extra deletions only overestimate the bill, not invalidate compatibility. The price inequality is checked for all old compatible quotient packets. At two-sign application both trial vectors have true feasible budgets on the SAME actual induced graph.

Numerical sanity checks: 260 synthetic 6–8-label weighted graphs, two arbitrary three-label cells, random cross-cell signs and remaining exterior, both ranks, all representative pairs, random variable tariffs and actual maximum within-cell packets. Total 4680 representative/sign examples; no rank-feasibility violation above 1e-10 (maximum rounding excess 2.23e-16), zero nonpositive trial prices. 1373 individual quotient prices strictly improved over the corresponding whole-cell R225 debit under consistent cross-pair orientations, maximum tested gain 0.55718. Exhaustively enumerated compatible sets on those small graphs. These are finite feasibility tests only, not a full optimizer, Lean, independent-agent validation or a proof of EH.

The new theorem completes the accounting of actual wrong endpoints at the price-comparison level, even when whole-cell compatibility fails, and (226.5) provides a concrete quantitative strict-collapse threshold. It does NOT derive a required partition with homogeneous packets of sufficient weighted internal entropy and small oriented actual relative union-weight in both signs. A cold required-sign cut can still induce large relative defects or no compatible physical record; nothing here permits dropping (226.3) from the specific strict exit. An arbitrary-H structural argument that forces a profitable state mixture (or direct funded legal relaxed lift) from the full old optimization is still missing. This is now a more sharply measured gap, not closed by the finite Hall or mixture dual. R35 exact original q-root and J are still not supplied by an alternate R219 score test.

Narrow-role width OPEN; Strict Overlap OPEN; Cyclic Consistency OPEN globally; EH OPEN. No new agents or Lean.
