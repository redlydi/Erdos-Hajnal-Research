# R131 CP01 — original LOG forces every saturated packet-star to be connected, with quantitative cut debit

**PROVED, PARTIAL.** Original R35 (1)–(3), (15), not LOGCARD. Parent 0ed855aa442cd768e74a12282a1b466340dc0264. Synchronization: Dot2 1356941f3d0fe508150b6b1d294cf9190a261306 (R112 CP05–08 and final audit read); Dot3 3665130c111ae2cd63a4e998b8909043ef8cabbb; Astra 5fc24a5cfca968db4c0cf05554d88ad79b26578a; Astra2–6 02ce018, ed0ba78, faec559, bf55b87, e7a58c9; Grok 02608ab. This is a genuine whole-original-price exclusion, not a local replacement optimizer.

## 1. Original cut expansion from one actual packet

Let I be ANY actual stable packet with old u(I)=1−epsilon. For any nonempty proper cut T|Tc let B_I(T) be the actual labels of I having at least one red neighbor in the opposite shore. Put b=u(B_I(T)), w=m(T), and h(w) the binary entropy. For any original stable S subset T, S union (I intersect Tc minus B_I) is stable, hence
  alpha(T) <= 1−u(I intersect Tc)+u(B_I intersect Tc).
The transpose bound gives alpha(T)+alpha(Tc)<=1+epsilon+b.
The proper-support R35 partition comparison at the two original conditional priors cancels the active-reference terms exactly. Dropping nonnegative clique gains,
  −w ln alpha(T)−(1−w)ln alpha(Tc)+eta <= t h(w).
The log-sum inequality lower-bounds the left rank expression by h(w)−ln(alpha(T)+alpha(Tc)). Consequently
  **epsilon + b >= exp((1−t) h(w)+eta)−1.**                 (131.1)
All true stable witnesses used separately on the same original graph; no induced subgraph rank transported to another owner. Reverse graph signs and swap u,v for the symmetric clique version. If S is a union of components of the graph consisting ONLY of red edges incident to I, then b=0. In particular every actual saturated packet I (not necessarily sampled under a KKT law) has its incident-red-edge graph connected: otherwise a proper component cut has epsilon=b=0, contradicting (131.1). Equivalently, if one deletes packet vertices of total original u-rank epsilon from saturated I and retains only red edges incident to the remaining packet, every union of resulting components has binary entropy at most ln(1+epsilon)/(1−t). When epsilon=o(1), the graph has one component of mass 1−O(epsilon/ln(1/epsilon)): if no component exceeds 1/2, a union has mass in [1/4,3/4], impossible; otherwise apply the entropy bound to its complement. No minimum atomic age or fixed H needed.

## 2. Global exchange components of an arbitrary rare stationary event

Fix ANY original saturated stable law and event E of probability theta in (0,1), possibly using auxiliary randomness. A=union of supports of hit-event packets; B=union of supports of complementary packets; A union B=V. Define an ACTUAL graph with all red edges having an endpoint in A and an endpoint in B (an overlap label is not copied). Let C range over its components. For any event packet I and complementary J, true red conflict components of I symmetric difference J are contained in C. Swapping the two shores of one conflict component creates two actual stable packets, each of rank 1 by total rank 2 and old constraint. Thus u(I intersect C)=u(J intersect C), common to every packet in the full law, and equals m(C) by original stationary incidence. In particular m(C minus B)<=theta m(C) since no complementary packet contains such labels.

For any actual stable S in C intersect B, S union (I minus C) is stable for ANY event packet I: all cross red edges would lie in this very exchange graph. Thus alpha(C intersect B)<=m(C). Put a_C=m(C intersect B), delta=m(V minus B)<=theta. Every component has a_C>0. Partition V by C intersect B (and B-complement if nonempty). If more than one component this is a proper partition. The original partition comparison gives
  sum_C a_C ln(1/m(C)) + eta <= t H((a_C)_C,delta).
Since a_C>=(1−theta)m(C) and H((a_C),delta)<=H((m(C))_C)+h(delta) (joint entropy of component and deletion flag, then forget deleted component), we obtain
  **(1−theta−t)H((m(C))_C)+eta <= t h(delta).**            (131.2)
The original hereditary floor (3) also gives
  m(C)>=K a_C^s >= K[(1−theta)m(C)]^s,
  m(C)>=[K(1−theta)^s]^(1/(1−s)).
For theta<=p^-D with any fixed D>0, the latter bound is p^-o(1), whereas (131.2) allows only p^-D+o(1) entropy. If there are two or more components the entropy is at least the binary entropy of this lower component mass (for large p), impossible. Hence **the actual cross-support exchange graph is connected for every polynomially rare original stationary event**, including the maximizing low-hit event of R130 CP08. This excludes a literal disconnected physical exchange decomposition; it does not prove that the local conflict graph between a particular I,J has one large component. A rare-event packet law can still use many individually tiny conflict components whose union over other packets is connected.

## 3. Scope correction and next attack
R130 CP08 low maximum-hit criterion is valid, but the original common-root clip already gives E_H([n_P][n_R])<=D j. Thus on almost all paid original noSO histories a deficient private stock can have n(F) itself superpolynomially small. No inference n(F) polynomial or theta*<<n(F) is allowed. A singleton (or clique) F actually has theta*=n(F), with dual k=−1_F pure price decrease. So a generic anti-clustering lemma is NOT a complete activation route. Main use of (131.1) is to attack actual aggregate cold cuts: show that the same-history absence yields a packet with small **total boundary rank** across a physical polynomial-width cut or a real small-deletion separator. Native-area deficiency alone does not bound the indicator of any cross contact, and replacing it by a path is invalid. The next missing implication remains exact: construct such a paid separator, or original common q-root with both positive private arms. Strict Overlap OPEN. EH OPEN.
