# R297 CP01 — Cold fixed cuts are invisible to bounded opposite-price tests on the FULL original prior

**PROVED, PARTIAL.** Parent 4a8af70388e9a49811fbd0ba10d9c40e86e9da96. Extend R296f–g in a direction that incurs **no mask-reference entropy** and treats BOTH signs, including radius increase when editing blue to red. This is not a proof of prescribed width.

## 1. Hypotheses, including the comparison class

Use the original R35 LOG owner (m,u,v,p,s,xi,eta,theta,pi), with red sparse, both old rank budgets 1, all actual original atoms positive. Take the owner to maximize the score among all allowed graphs of its minimum positive-score order. The permitted hereditary class here is defined by a fixed FINITE family F of forbidden induced graphs, maximum order h (including all actual fixed stabilized-absence constraints, not just one H). At smaller orders every allowed graph has score <=0. This strengthening of the choice of maximizer is available in the finite class by choosing the global best owner from the start; it is NOT deduced from maximizing prices/prior on a preassigned single G. If only induced-support comparisons of that one G are known, the graph-edit step below is conditional on the stronger comparison premise.

Fix disjoint actual X,Y and required sign e. For B>=1 with Bs<1 let beta be maximum mass of an actual e-pair sublaw Q on X x Y with unary caps m_i^(1-Bs) and full cap (m_x m_y)^(1-Bs). Take any random physical T subset Y with individual retention q_y<=L m_y^(1-Bs), L>=1. Conditionally on T edit ANY subset of the true original e-pairs X–T to the opposite sign, adaptively if desired, with no other changes. Let G_T be the actual edited graph (not yet claimed allowed), w the old consumed rank and z the other old rank. For red deletion w=u,z=v; for blue deletion w=v,z=u.

Define the ACTUAL opposite witness hull
  P_T = conv{(z_i 1_{i in J})_i : J is a G_T-compatible packet in the z-rank},
including the empty packet. Every such J is an OLD compatible packet, so all elements are subprobabilities. Let d_T=dist_1(m,P_T). No new price, conditioning, or artificial packet in this distance.

## 2. Original same-reference test and both-sign radius repair

For any positive opposite trial b with |ln(b_i/z_i)|<=2, feasible on G_T, set g_T=sum m_i ln(b_i/z_i). Take linear repair of w on G_T with EXACT OLD objective d_i=m_i (R296f); expected linear repair <=L beta. Mix with w/2 at parameter 0<r<1, giving positive consumed trial a<=w and expected log loss <= -ln(1-r/2)+L beta ln((2-r)/r).

Set C=2+s+xi p. For allowable comparison, cost of deleting label i will be C m_i. All new literal forbidden-copy witnesses of ALL types in F must contain at least one actual edited e-pair: no such witness occurred in G. The hypergraph packing / 1/h cover rounding of R296g applies verbatim to their union, with costs C m_i. Indeed an averaged selected pair has X,Y caps C m, pair cap C m_x q_y <= C L (m_x m_y)^(1-Bs). Thus there is actual witness cover Z_T with expected cost <=h C L beta. This proves allowedness after real deletion, with all absence constraints retained.

For blue-to-red edits only, additionally delete every actual label having ADDED red row mass >delta/p (delta>0), prior to normalization. Its total original mass is <=(2p/delta) sum over actual edited pairs of m_x m_y. The ordinary product on all actual e-pairs is itself an admissible AP sublaw, so this is <=2p beta/delta for EVERY outcome, independent of mask. Under red-to-blue edits this additional deletion is unnecessary. Let D_T be the union of deletions, S=V minus D_T, W=m(S). When W>0, the retained actual graph is allowed, and its conditional regularized radius <=(1+delta)/(pW); in the red-deletion case take delta=0. This uses exactly the old row and atom cap, not an expectation of a maximum or a claim that the winning orientation is unchanged.

Apply the full comparison to the retained original conditional prior and restricted true prices a,b. The old Euler identity gives directly
  W LOG_new >= W eta + xi(1-W-pi(D_T)) + (s+xi)W ln W
                 -xi W ln(1+delta)
                 + sum_{i in S} m_i ln(a_i b_i/(w_i z_i)).
Since W ln W >= -(1-W), the deletion term is >= -s m(D_T)-xi pi(D_T). The proper comparison is <=0 if S is proper, <=eta if S=V. In either case discard the nonnegative net eta receipt. Removed positive opposite gains cost at most 2 m(D_T); the consumed loss on S is bounded by the loss on V. Since pi_i<=p m_i, we obtain the pointwise inequality
  g_T <= sum m_i ln(w_i/a_i) + C m(D_T) + xi ln(1+delta).
If S is empty, the same inequality follows from g_T<=2 and C>=2.

Consequently any bounded opposite rank improvement satisfies
  **E g_T <= -ln(1-r/2) + L beta ln((2-r)/r)
                  + h C L beta + 2 C p beta/delta + xi ln(1+delta).** (297.1)
Omit the last two terms on red deletion. The prior here is ALWAYS original m before actual cover deletion. No inverse-probability reweighting, no s ln(1/q) entropy fee. The comparison cost is for actual deleted labels only. The estimates hold for arbitrary adapted edits and selected feasible b, with the same masks for all invoices.

## 3. Turn this into uniform quantitative old-packet stability

For any outcome with d=d_T>0, finite-dimensional separation gives h_i in [-1,1] with
  m.h - max_{a in P_T} a.h = d.
The empty packet implies m.h>=d. Since all a are subprobabilities, d<=1. For 0<t<=1, let
  Z=max_{a in P_T} sum_i a_i exp(t h_i),   Z0=max(Z,exp(-t)).
Set b_i=z_i exp(t h_i)/Z0, which is positive and truly feasible on the whole G_T and has |ln(b_i/z_i)|<=2t<=2. By exp(th)<=1+t h+(e/2)t^2 on [-1,1],
  Z<=1+t max a.h+(e/2)t^2.
If Z0=Z, ln Z<=t max a.h+(e/2)t^2, so g_T>=t d-(e/2)t^2. If Z0=exp(-t), then g_T=t(m.h+1)>=td, an even better bound. Choose t=d/e. Thus **g_T>=d_T^2/(2e)**. The d=0 case use old z.

Combining with (297.1), for ANY r,delta,
  **E dist_1(m,P_T)^2 <= 2e[-ln(1-r/2)+L beta ln((2-r)/r)
                        +h C L beta+2 C p beta/delta+xi ln(1+delta)].** (297.2)
For red deletion omit the radius terms again. In particular with fixed polynomial L and beta=p^-omega, both orientations have E d_T^2=p^-omega (for every fixed precision choose r=delta=p^-large). For each actual mask a minimizing element of P_T gives a true law of OLD opposite packets avoiding every edited incompatible pair, with weighted incidence vector within d_T of m and expected old rank >=1-d_T. Average over masks, or Markov for a simultaneous high-probability event. This uses no cancellation of KL across separate reference optimizers.

## 4. Scope and remaining step

This directly extends the masked repair and forbidden-witness bridge to a full original same-prior stationary-packet statement, including the usually troublesome blue radius. It also makes explicit the need to preserve the ENTIRE finite stabilized hereditary class if using additional forbidden types. A cold required cut cannot create even a bounded log-price improvement in the opposite rank at original m of polynomial size in expectation under any AP-admissible edited mask.

It does NOT show that the full opposite witness hull after deleting ALL X–Y conflicts is near m: masks can edit different tiny subsets of ancient Y, and feasible old packet laws can adapt to each mask. Nor does an arbitrary weak required-pair law force a nonnegligible d_T for some AP mask. Need force such deficit (or a full-optimizer contradiction by another route) on the *same* prescribed X,Y. NRW OPEN. No Lean/formal claim. No new agents; the previous real six-lane work has already been synthesized.
