# R225 — Remove the partial-replacement hypothesis from the rank-payment ledger: cross-cell receivers, activation-level Hall, and exact mixture dual

PROVEN finite simultaneous two-rank repair on arbitrary actual contracted cells, with arbitrary cross-packet incompatibilities, and an exact original R219 score test/dual for mixtures of physical replacement states. PARTIAL for EH. R224 required all partial replacement packets on compatible representatives to be compatible. This round removes that requirement from the PRICE COMPARISON, pays internal cell receivers and shared exterior receivers in a single Hall bill, and does not infer a legal induced extension from the repair. No transfer of the R219 energy owner to R35 or R64.

Verified starting heads 2026-12-26 08:17 UTC: Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Dot3 28a7683244b82aae0ccc54e7421f0357dc6b7b19, Astra ab3b9e2254190dfd74c034d265cd246c7639e068, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. No new agents, no Lean. All packets, conflict lists, prices and contracted representatives refer to actual original physical vertices.

## 1. Arbitrary cross-packet conflicts: one actual representative graph

For one rank sign take a finite graph G, strictly positive feasible prices w (every compatible packet of the sign, stable or clique, has total w<=1), disjoint nonempty actual cells C_i, exterior O, and one real representative r_i per cell. Q is the actual induced graph on the representatives and O. As in R224, pick any true compatible packet I_i contained in C_i with g_i=w(I_i)-w(r_i)>=0, including the singleton option g_i=0. **Do not assume any cross-packet compatibility.**

Define directed lists of receiver labels z in V(Q), equivalently A_z the set of action indices that can obstruct z:
* For exterior z in O and index i, include i in A_z if r_i,z are compatible but some x in I_i conflicts with z.
* For different cells i,j whose actual representatives are compatible, include i in A_{r_j} if some x in I_i conflicts with r_j. Test the reverse direction separately.
* For each such compatible-representative pair i,j with at least one actual conflict between I_i and I_j, add ONE of the arcs i in A_{r_j}, j in A_{r_i}. Choose either orientation arbitrarily (both are safe too).
There are no self arcs and no arcs needed for incompatible representatives. Every added arc witnesses an actual incompatible original pair; the directed assignment for a packet-packet conflict chooses which actual index to discard. The lists may have arbitrary cycles, degree or repeated receiver use. A packet contained in one cell is by definition genuine in the one sign. In particular these lists require neither a common transport law nor independent packet selections.

## 2. Activation-state repair: actual internal receivers and exterior receivers together

For any subset S of cell action indices (the allowable activation set for this state), define on V(Q)
   a_z(S) = w(z)+g_j 1_{j in S} if z=r_j;
          = w(z) otherwise,
   b_z(S) = min{ a_z(S), sum_{i in S intersect A_z} g_i },
   x_z(S)=a_z(S)-b_z(S).                                      (225.1)
Then the NONNEGATIVE vector x(S) is feasible for every actual compatible packet of Q. No original rank capacity outside the chosen labels is used twice. This is a rank test, not a master law for simultaneously realizing all the cross-packet signs.

**Proof.** Fix any compatible packet K in Q, put J={i:r_i in K}, D=S intersect J and H=1-w(K)>=0. For every T subset D, formally replace each r_i with i in T by I_i, leave all other representatives of K unchanged. Discard all receiver labels N_K(T)={z in K:A_z intersects T}; if z=r_j at an activated cell j in T, discard its ENTIRE expanded packet I_j, otherwise just its original singleton. What remains is an actual compatible packet in G:
- two unchanged representatives or exterior labels were compatible in K;
- any conflict of a retained expanded packet with an unchanged representative or exterior creates its directed receiver arc, so that receiver would have been discarded;
- for two retained expanded packets, a conflict would have an oriented receiver arc between them, causing at least one whole expanded packet to be discarded.
Deleting other labels can only help, and all cells are disjoint, so no collision or fictitious label occurs. The exact starting expanded weight is w(K)+sum_{i in T}g_i. The lost weight is at most sum_{z in N_K(T)}a_z(S) (for an unchanged representative this is possibly an overestimate, which is safe). Consequently for every T
   sum_{i in T}g_i - sum_{z in N_K(T)}a_z(S) <= H.             (225.2)

On the physical bipartite action-to-receiver graph D--K, capacities g_i at source and a_z(S) at sink, actual arcs exactly i in A_z. Each arc can be assigned capacity exceeding the total source demand. By maxflow/mincut, (225.2) guarantees flow of total at least sum_{i in D} g_i-H. At z its amount is <=a_z(S) and <=sum_{i in D intersect A_z}g_i, hence <=b_z(S). Therefore sum_{z in K}x_z(S)<= w(K)+sum_{i in D}g_i-sum_{z in K}b_z(S)<=1. This works even if a receiver belongs to an active cell: its capacity includes its expansion gain and discarding it removes the whole real I_j. There is no assumption that source and receiver index sets are disjoint; the bipartite graph has action nodes and physical-price nodes as distinct bookkeeping coordinates, and its feasibility proof above is entirely on original vertices. The same vector x(S) is used for ALL K, though the proof flow can depend on K. It is nonnegative by (225.1). QED.

In particular any probability mixture of the state vectors (225.1) is feasible by linearity of the TRUE rank inequalities. A positive mass on S=empty (x=w on Q) guarantees strictly positive trial prices. The choices I_i, orientations, and S may also be mixed arbitrarily, because each state is separately feasible and the original actual Q and old prices are fixed. The state vectors form a finite family; there is no latent infinite certificate.

## 3. Variable tariffs: retain positive prices with no rank-angle assumption

Choose arbitrary 0<=t_i<1. Use one uniform L in [0,1] and S_L={i:t_i>=L}. For exterior z write its price gain a_z-w_z as zero; for r_j it averages to t_j g_j. The actual one-price vector is
   w'(r_j)=w(r_j)+t_j g_j-B_{r_j},
   w'(z)=w(z)-B_z for z in O,
   B_z= integral_0^1 min{ a_z(S_L), sum_{i in A_z : t_i>=L}g_i } dL.  (225.3)
This integral is just a finite sum over intervals between the sorted tariffs. By section 2 the vector is feasible. Let l_z=max_{i in A_z}t_i (empty max=0). It satisfies
   B_z<= min{w(z) l_z + 1_{z=r_j} g_j min(t_j,l_z),
             sum_{i in A_z} t_i g_i}.
In particular even at an active internal receiver r_j,
   w'(r_j)>=w(r_j)(1-l_z)+g_j(t_j-min(t_j,l_z))>0.
Exterior prices are likewise positive. Thus all original log-price changes are legitimate, whatever the age ratios or pattern of cross defects. The original source tariffs need not be equal.

If there are no internal receiver arcs (the R224 partial-replacement situation), the bound on exterior B_z is at most min(w(z)l_z,sum_i t_i g_i), recovering or strengthening R224's feasible price vector for the same tariffs: lower B improves every rank price and feasibility has already been proved for (225.3). If internal arcs exist, they are charged at real receiver labels using the same single invoice. For every receiver z, many overlapping actions can charge it at most once in each activation state; both its total actual rank capacity and the true incident gains cap the charge.

Minimal need for the new charges: take two cells {a,b},{c,d}, all pairs nonedges except bd is an edge, stable weights all 1/3, representatives a,c and I_1={a,b}, I_2={c,d}. The old graph has stable rank 1, but increasing both representatives by t/3, t>1/2, gives stable weight 2(1+t)/3>1 on actual Q. Thus ignoring the packet-packet conflict is genuinely wrong. Orient it toward c. Formula (225.3) at the common tariff t gives its debit t/3, and the repaired vector is feasible. This finite graph is not claimed to be a full optimizer or EH counterexample.

We can run both rank signs on exactly the same Q using their own genuine I_i and activation states. The stable and clique inequalities are separate linear feasibility conditions; both repaired positive price vectors are present on the same induced graph. Neither refers to a different owner. The two sign tariffs and activation mixtures may differ.

## 4. Full-energy original score: universal quantitative comparison for arbitrary partitions

Use the R219 ENERGY owner, original positive m,u,v, eta>0, d=1/p the smaller signed closed energy, s0=s-2tau. The exact measure, entropy and full proper-score rule are those of R219. Fix ANY actual partition into disjoint nonempty cells C_i and singleton exterior labels, at least one nonsingleton. As in R224, c_i=m(C_i), rho_i=m restricted / c_i, H_*=sum c_i H(rho_i). Draw independent actual representatives r_i~rho_i, push each c_i onto r_i, retain original m_z on exterior; denote this pushed prior q on Q. Define E_+ and R_Delta exactly as R224 (ordered internal old nonedge energy and weighted old closed-row logs). For each realized representative assignment, use any probability mixtures of genuine state vectors (225.1) for u and v, separately, yielding strictly positive w'_u,w'_v on that SAME Q. Define
   V(r)=sum_{z in Q} q_z log(w'_u(z)w'_v(z)/(u_z v_z)).
All old price denominators correspond to the retained actual labels. Then necessarily
   E_r V(r) <= s0 H_* + xi log(1+E_+/d) + tau R_Delta - eta.    (225.4)

Proof: identical entropy, actual expected energy, and conditional old-row Jensen calculation in R224 §2; no prices enter those calculations. Before repairs, the old log prices averaged under the pushed representative prior equal the original log prices exactly. Every new Q is a true proper induced graph with genuine feasible prices by section 2 and hence has score <=0. Substituting these identities gives (225.4). Universal estimates E_+<=(max c_i)H_* and R_Delta<=2H_* hold; homogeneous cells give R_Delta<=H_*. No partial-replacement compatibility is needed anywhere in (225.4).

In contrast to R224, arbitrary cross-cell incompatibilities do not prohibit using this comparison. They appear as literal receiver debits, including at the internal representatives. The price comparison remains valid even when every pair of expansion packets has a conflict. The consequence is still a NECESSARY quantitative constraint: actual rank receipts must exceed entropy and all debits to contradict the original score, not just be nonnegative.

## 5. Exact mixture optimization and dual, no arbitrary choice of a common tariff

Fix a realized Q and one sign and let h(S)=x(S)-w on Q, allowing all genuine packet choices, all compatible-representative conflict orientations, and all activation subsets; include the no-action vector h=0. Call the finite set of all such physical vectors D. The maximum rank-repair log gain obtainable by this family is the exact finite concave optimization
   G*=max_{b in conv(D), w+b>0} sum_z q_z log((w_z+b_z)/w_z).
The maximum exists at positive prices since every q_z>0, all state prices lie in [0,1] by rank feasibility, their convex hull is compact and contains the old positive vector. As any price tends to zero the weighted log sum tends to minus infinity; thus an optimum stays positive. It is nonnegative and its price vector is unique by strict concavity. We have the exact physical dual
   G*=min_{gamma_z>0} {sum_z q_z[gamma_z w_z-1-log(gamma_z w_z)]
                  + max_{h in D} sum_z q_z gamma_z h_z}.       (225.5)

For proof apply log(x/w)<=gamma x-1-log(gamma w) at every label and maximize over conv(D). Equality is obtained at gamma_z=1/(w_z+b*_z), using the first-order supporting inequality of the concave log objective: sum q gamma (h-b*)<=0 for every h in D. Thus the support maximum equals sum q gamma b*. Conversely any feasible trial and dual field satisfy weak duality. All state vectors remain tied to genuine replacement packets, and the dual fields are merely prices for this finite comparison, not old rank weights on a new owner.

Both signs can take their separate exact G* on the SAME realized Q. By (225.4), E_r(G*_u+G*_v) is bounded by the same full entropy/energy invoice minus eta. If it is larger, strict original contradiction is proved. A failed trial with one tariff or one orientation does not certify failure of this full family; (225.5) gives an exact way of certifying the best collective repair of the chosen partition. It does NOT certify all conceivable trial rank vectors; the family is the explicitly defined state family (225.1).

There is also a simple age-free sufficient test for positive receipt of any one state h. Since h_z/w_z>=-1, for 0<t<1 the mixture with the old prices has log gain bounded below by
   t[ sum_{h_z>0} q_z (h_z/w_z)/(1+t h_z/w_z)
          - (1-t)^(-1) sum_{h_z<0} q_z |h_z|/w_z ].            (225.6)
Use log(1+x)>=x/(1+x) for x>=0 and log(1-x)>=-x/(1-x) for 0<=x<1. Unlike a Taylor estimate this needs no upper bound on the positive atom-age ratio. The full inequality (225.4), not just positivity of (225.6), is the necessary test.

## 6. Audit / actual residual gap

Independent arithmetic sanity check by exhaustive compatible-packet enumeration within 420 synthetic weighted 5–9-label graphs, arbitrary random cross-cell signs, two/three disjoint cells, both rank signs, random variable tariffs, maximum within-cell packets and true directed conflict arcs. Tested 4696 representative/sign configurations (2513 had at least one internal receiver conflict); zero negative/zero trial prices, zero rank-feasibility violations above 1e-10; max positive floating rank excess 2.23e-16. These are finite checks of feasibility, not verification of the full optimizer's existence or of EH. The proof uses all subsets T of the allowed active state; the whole-subset Hall bound alone would not give the needed sum-flow deficit. It correctly includes g_j in the removed capacity when the receiver is itself expanded; ignoring it would fail. Each genuine packet conflict is oriented to an actual receiver, no virtual representative substitution.

R225 closes the extra R224 compatibility hypothesis for the finite PRICE-PAYMENT mechanism and allows exact adaptive mixtures of actual cross-conflicted rank repairs. It neither asserts those conflicting packets coexist as an induced extension, nor proves the receipt dominates the full original entropy/energy cost. If the required induced record cannot be extracted, still need to show the full original optimizer forces a real partition and packets with E(G*_u+G*_v)>s0 H_*+xi log(1+E_+/d)+tau R_Delta-eta, or an alternative strict original score gain. Arbitrary-H-freeness has not yet been used to force this inequality, and R223's selected physical law rounding does not provide it. Similarly the exact R35 root J from Dot1 is not an output of a different energy-owner score test. First missing implication remains full optimizer -> physical funded relaxed lift OR strict same-owner score contradiction. The abstract finite relaxed-lift horizon is already available, not the physical inputs.

Narrow-role width OPEN; Strict Overlap OPEN; Cyclic Consistency OPEN globally; EH OPEN. No new independent worker or Lean check claimed.
