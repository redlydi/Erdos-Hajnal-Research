# R224 — Collective Hall contraction of actual arbitrary cells, with variable rank tariffs and common exterior paid only once

PROVEN finite same-owner rank-repair and original R219 proper-score obstruction, for arbitrary actual cell graphs (not just pairs or homogeneous cells), with independent choices of representatives but no independent assumptions about the subsequent packet choices. PARTIAL for general EH. This is the R219 energy owner, not a transfer to R35 LOG or R64 LOGCARD. The first open implication remains physical extraction from the full optimizer.

Verified starting heads 2026-12-26 07:47 UTC: Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Dot3 9a3186caccf2119f668f46375d3fd6297ca8e473, Astra ab3b9e2254190dfd74c034d265cd246c7639e068, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. No new agents, no Lean. Builds on R219, R220 and Astra CP22–24; unlike CP22's per-unchosen-label stars, the following pays shared original exterior capacity only once, allows arbitrary cell graphs and different tariffs at each cell, and can use actual rank weights to cap the collective debit.

## 1. One sign: exact collective Hall repair with arbitrary local tariffs

Let G be any finite simple graph on actual labels V with strictly positive old weights w feasible for one of the two rank budgets: every stable set (respectively clique) has total w <=1. Write compatible to mean the applicable physical nonedge (respectively edge) between distinct vertices. Partition V into nonempty cells C_i (i=1,...,k) and remaining exterior O, disjoint. Pick a real representative r_i in each C_i and let Q=G[O union {r_i}]. Let I_i be an actual compatible packet in C_i of weight w(I_i)>=w(r_i), and g_i=w(I_i)-w(r_i)>=0. Choose arbitrary tariffs 0<=t_i<1. The packet can be {r_i}, g_i=0, if no useful expansion is possible.

**Partial-replacement compatibility**: whenever r_i,r_j are compatible in Q, the three physical pairs of sets (I_i,I_j), (I_i,{r_j}), ({r_i},I_j) are complete in the compatibility relation. This is automatic for uniform compatible intercell cuts, but does NOT require those entire cuts to be uniform. It is not inferred from separate pair marginals. No condition on the intercell cuts is needed when r_i,r_j are incompatible. This condition makes every subset of replacements of the cells in a given Q packet compatible among its cell parts.

For an actual exterior z in O define the original physical list
   A_z={i: z compatible with r_i but incompatible with at least one x in I_i}.
Set w'(r_i)=w(r_i)+t_i g_i, and
   b_z=min{ w(z) max_{i in A_z} t_i,  sum_{i in A_z} t_i g_i},
   w'(z)=w(z)-b_z.                                    (224.1)
The empty maximum and sum are zero. Then w' is strictly positive and genuinely feasible on Q. In particular every shared exterior label has just ONE debit, capped by both its old rank and the total incident gains. The lists may overlap arbitrarily, and the tariffs may depend on the chosen physical representatives, cells and packets.

**Proof.** Fix any actual compatible packet K in Q. Its old mass is <=1; put H=1-w(K)>=0, let J be its set of cell indices and L=K intersect O. For every subset S of J, replace r_i by I_i for i in S, leave the remaining r_j fixed, and remove from L all exterior labels in N(S)={z in L: A_z intersects S}. This is a true compatible packet in G by the partial-replacement hypothesis, so
   sum_{i in S} g_i - sum_{z in N(S)} w(z) <= H.        (224.2)
On the finite bipartite graph J--L with arcs i--z iff i in A_z, place source capacities g_i and sink capacities w(z), and give inner arcs capacity larger than the total source capacity. The max-flow/min-cut theorem and (224.2) give an actual fractional flow f with total >= sum_{i in J}g_i-H (the bound is harmless when negative). All arcs refer to true exterior conflicts. This auxiliary flow is used only to establish rank feasibility; it is not claimed to be a required-sign embedding or native record law. Scale the i-row of f by t_i. The total unmet scaled source demand is at most H since 0<=t_i<=1. At every z in L the scaled flow is bounded above both by w(z) max_{i in A_z}t_i and by sum_{i in A_z}t_i g_i. Thus
   sum_{i in J} t_i g_i - sum_{z in L} b_z <= H.
Adding to w(K) proves w'(K)<=1. This holds for every K, with the SAME original price vector (224.1); the auxiliary proof flows can differ, but the prices do not. Since b_z/w(z)<=max t_i<1 and r_i prices have only increased, all are positive. QED.

The formula can be applied independently to stable weights u and clique weights v on precisely the same chosen representative graph Q. Each application uses its own actual compatible packets, gains and tariffs. It does not silently transfer prices to a different owner. In particular, if a label is a shared exterior donor for many cells in one rank, its debit is not k separate log charges; its maximum possible fractional debit is max of the relevant tariffs. This is stronger than summing one-cell sufficient repairs where many conflicts use exactly the same exterior. Example: C_i={a_i,b_i} all stable and pairwise anticomplete, z nonadjacent to all a_i and adjacent to all b_i. With w(a_i)=w(b_i)=1/(2k), w(z)=1/(4k), w is stable-feasible. Choose r_i=a_i, I_i=C_i, common t. Each individual uncoupled capped bill on z would be t w(z); the simultaneous valid construction debits exactly t w(z) once rather than k times. This is a finite illustration of accounting, not an optimizer or EH counterexample.

## 2. Simultaneous compression in R219: exact quantitative ledger

Use the full original R219 owner with positive masses m, stable u, clique v, eta=L_E(G,m,u,v)>0, s0=s-2tau, d=min signed closed energy. Recall
   L_E=s H(m)+E_m log(uv)-xi log d-tau(Phi_++Phi_-),
where Phi_sigma=sum_x m_x log(c_x^sigma/m_x), c_x^sigma=m(N_sigma[x]). Fix the old sparse positive energy orientation. Every actual proper induced graph with arbitrary positive trial masses/feasible prices has score <=0 by its own minimum-order construction.

Partition into arbitrary actual C_i and singleton exterior labels O, at least one nonsingleton. Let c_i=m(C_i), rho_i=m restricted and divided by c_i,
   H_*=sum_i c_i H(rho_i);
   E_+=sum_i sum_{x,y in C_i, x!=y and xy an old nonedge} m_x m_y
   Delta_x^sigma=m(C_i minus N_sigma[x]) for x in C_i,
   R_Delta=sum_{x,sigma} m_x log(1+Delta_x^sigma/c_x^sigma).
Exterior labels have Delta=0. Draw r_i independently according to rho_i, and push each full mass c_i onto its chosen actual representative. Keep exterior masses unchanged. Q is induced and proper for EVERY representative assignment. Both signs can now choose packets I_i^sigma and tariffs t_i^sigma depending on the entire representative assignment; require precisely section 1 compatibility for each sign. Inactive cells can use their singleton representative packet and zero tariff; choosing no expansions is always allowed. Let g_i^sigma and b_z^sigma be (224.1), with w_sigma=u or v respectively. Define the realized two-rank receipt
   V(r)=sum_sigma [sum_i c_i log(1+t_i^sigma g_i^sigma/w_sigma(r_i))
              + sum_{z in O} m_z log(1-b_z^sigma/w_sigma(z))].     (224.3)

Then the original global owner necessarily obeys
   E_r V(r) <= s0 H_* + xi log(1+E_+/d) + tau R_Delta - eta.      (224.4)

This is a strict necessary comparison for every such actual partition and every admissible family of variable-tariff choices. A larger realized expectation proves a strict original-optimizer contradiction. The family of trial choices may optimize (224.3) separately for each representative assignment (no common tariff required). In particular there is no atom-ratio or lower mass assumption on any cell, or independence of the post-representative choices. Price repairs are jointly feasible by section 1 on each actual Q, not on a nominal modified graph.

**Proof.** The entropy of the trial prior is H(m)-H_*. Before the price changes the expectation of the pushed log price equals the original E_m log(uv), since c_i E log w(r_i)=sum_{x in C_i}m_x log w(x), in each sign. Formula (224.3) is exactly the additional realized log-price term, with the actual old mass m_z at exterior z.

The expected positive closed energy of Q is exactly d+E_+. For distinct cells the expected cross bit is their original weighted cross bit because the representatives were sampled independently in the one law. The internal positive closed energy is replaced by c_i^2; its increase consists precisely of the ordered distinct nonedge terms E_+. Thus E log(d_Q/d)<=log(1+E_+/d); we use that the smaller signed energy d_Q is at most the energy in the old positive orientation.

Conditional on r_i=x, its expected signed closed row in Q equals c_x^sigma+Delta_x^sigma; exterior rows have unchanged mean. Jensen for each actual conditional row shows E Phi_sigma(Q)<=Phi_sigma(G)+sum_x m_x log(1+Delta_x^sigma/c_x^sigma)-H_*. The two inequalities sum to a penalty reduction of at least 2tau H_*-tau R_Delta. Combining with the trial entropy, energy and exact log-price terms gives
   0 >= E L_E(Q) >= eta - s0 H_* -xi log(1+E_+/d)-tau R_Delta+E V.
This proves (224.4) without using any conditional rank floor on a different carrier. The variable choices of prices do not alter the independent actual representative law used in the energy and row calculations. QED.

Useful universal bounds for this comparison are
   E_+ <= (max_i c_i) H_*,
   R_Delta<=2 H_*.
The first follows from 1-sum rho_i(x)^2<=H(rho_i) applied to each actual internal cell. The second uses c_x^sigma>=m_x and Delta_x^sigma<=c_i-m_x. If every C_i is homogeneous (either stable or complete), only one sign can have a missed within-cell label, so R_Delta<=H_* (as in R220/CP22). No uniformity of foreign cuts is smuggled into the entropy estimates.

## 3. Exact arbitrary single-cell test and the collective ultraancient consequence

For one arbitrary actual cell C of width c, no cross-cell compatibility hypothesis is needed. In a sign, for representative r use ANY compatible packet I in C with w(I)>=w_r, gain g=w(I)-w_r, h=g/w_r. Put
   B=sum_{z outside C: z compatible with r, incompatible with I} m_z min(1,g/w_z).
With tariff t the old log-price gain (224.3) is at least c log(1+t h)+B log(1-t), since log(1-t ell)>=ell log(1-t) for ell in [0,1]. Its supremum on 0<=t<1 is zero if c h<=B or h=0. Otherwise it is attained at t=(c h-B)/(h(c+B)) when B>0, and is the limit c log(1+h) when B=0. This optimizer follows by the sign of the derivative c h/(1+t h)-B/(1-t), which is decreasing. One may maximize separately over the finite true packet choices and use (224.4) for both signs; when B=0 take limits of feasible positive trials. The entropy terms are exactly those of this cell:
   E_r sum_sigma sup_{I,t} [c log(1+t h)+B log(1-t)]
       <= s0 c H(rho)+xi log(1+E_+/d)+tau R_Delta-eta.          (224.5)
This is a density-free concrete original-score test on an arbitrarily ancient actual cell, not a per-pair contraction nor a claim that C's own optimizer is positive.

For a stable or complete single cell choose its summing sign, and I=C. Put b_r=c-m_r and g_r=w(C)-w_r; B_r is the actual capped exterior mass above. Log-sum at r gives
   c log(w_r+t g_r) - sum_{x in C} m_x log w_x
       >= c H(rho)+b_r log t.
Keep the opposite sign unchanged. Using t=b_r/(b_r+B_r) in (0,1] with limits as needed, and averaging the opposite price and old representative value exactly, yields the **collective capped halo receipt**
   E_r F(b_r,B_r) >= eta + (1-s0)c H(rho)
                        -xi log(1+E_+/d)-tau R_Delta,        (224.6)
where F(a,b)=(a+b) h_bin(a/(a+b)). This replaces a sum of per-atom exterior star invoices by the ONE union halo of the entire nonrepresentative cell, even when it contains arbitrarily many incomparable-age labels. In particular put lambda=1-s+tau-xi c/d. By section 2 and F monotone in its first argument, concavity in the second, and F(c,B)<=c[1+log(1+B/c)], we obtain
   E_r B_r >= c [exp(eta/c+lambda H(rho)-1)-1].               (224.7)
When lambda>0 this controls the real atom entropy of a homogeneous cell even for c below every inverse power of p. Equivalently a measured common original priced halo E B<=c L requires H(rho)<=[1+log(1+L)-eta/c]/lambda. If rho is uniform on k labels, the lower bound is c(e^{eta/c-1} k^lambda-1). This is a collective, age-independent necessary condition, not a polynomial density claim. It can be far stronger than per-atom bills on many labels having common conflicts. If the upper halo bound is less than this expression, the strict score contradiction is complete.

For multiple homogeneous cells, if the selected packet expansions obey section 1, use t_i separately and the log-sum formula on each summing sign. For the other sign use the representative singleton and zero tariff. The necessary condition is
   eta+(1-s0)H_*-xi log(1+E_+/d)-tau R_Delta
     <= E_r [sum_i b_i log(1/t_i)
              +sum_{sigma,z in O} m_z log(1/(1-b_z^sigma/w_sigma(z)))],
with b_i=c_i-m_{r_i}. This is a simultaneous original-rank test with explicit per-cell and per-exterior prices, not an addition of independent individual contradictions. One joint price vector pays all overlaps on each realized representative graph. Optimize the tariffs over any positive choices less than one. Interior mixed cells can instead use (224.3)-(224.5).

## 4. Audit, limits, and handoff

The proof of (224.1) uses all subset-replacement conditions (not just replacing every selected cell at once), essential to the Hall deficit inequality for every subfamily. The cap with variable tariffs uses the SAME proof flow before scaling its rows. No independent receiver allocations or independence of histories is claimed. Trial quotient is always a true induced graph, and its original-score comparison is valid even when cell sizes and tariffs vary arbitrarily. Cross-cell compatibility of packets AND unexpanded representatives must be checked; compatibility of I_i with I_j alone is insufficient. Every edge/nonedge in altered packets is genuine; all exterior debits are on original labels with old masses/weights.

Numerical sanity checks: 220 synthetic 3–8-label weighted graphs, 1320 single-cell representative/sign trials; zero feasibility failures, zero lower log-gain failures, zero energy identity/Jensen failures (maximum positive floating Jensen remainder 3.06e-16). 350 synthetic weighted graphs with two/three disjoint cells, actual uniform cross-cell bits and unrestricted exterior, 3584 representative/sign variable-tariff trials; zero old-rank feasibility failures. Enumerated all compatible sets on those small graphs. These are checks of finite feasible-price comparisons only, NOT full-optimizer examples, Lean, or an EH proof.

The tests give a sharper way to pay actual repeated restoration conflicts in the full R219 owner, and an exact local obstruction for an arbitrary ultraancient cell. They do not prove that failure of an induced-pattern extension forces favorable cell packets with these compatibility lists and enough receipt. A cold required-sign cut can have a geographically large exterior halo; a shared-port failure can have real cross-packet incompatibility itself, which section 1 explicitly excludes. Neither is ruled out by the existing rank-relative laws. R223 preserves actual law support in favorable collision regimes but does not force the packet-expansion hypotheses. Cinna Davis's finite relaxed-lift theorem solves the abstract forcing horizon, not this physical extraction. The first open step remains deriving a legal funded physical lift / complete joint record OR a strict same-owner score contradiction (e.g. by these now collectively priced contractions) from full original optimization for arbitrary fixed H. R35 numerical J and prescribed-bank physical return are not inferred here.

Narrow-role width OPEN; Strict Overlap OPEN; Cyclic Consistency OPEN globally; EH OPEN. No claim of independent new-worker or Lean verification.
