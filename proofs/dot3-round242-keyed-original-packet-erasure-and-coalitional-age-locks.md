# R242 — Keyed original-price packet erasure, age-truncated physical shields and coalitional rank locks

**PARTIAL.** Parent R241 `8e71761d98bb4603526bc93d43f03a7743644ee5`. Synchronization: Dot1 R117 final `f725f5901e21002ae12144a973f7a4c47188ca69`; Dot2 R100 CP03 `087d0e1ef174e3fcab6ee02280ae0fff742a657a`; Astra CP42 `5fc24a5cfca968db4c0cf05554d88ad79b26578a`; Grok `02608ab3b22116892de8d1c510f055d47477b3f9`. Read Dot1 CP01–04 and Dot2 R100 CP01–03 actual proofs. In particular CP02 §4 already proves single-label saturated packet erasure, and CP03 already proves a variable power on the single dominance arc. We extend that identity to actual whole physical shields and keyed, possibly ultrathin original-price packet stocks. This makes a finite **coalitional** rank-lock certificate impossible, without choosing pairwise dominance arcs in advance. It does NOT prove that failed prescribed placement produces such a certificate.

## 1. Original-price keyed erasure theorem

Use original positive probability m on actual V, M=max m, and original feasible weights w=u for stable packets or w=v for clique packets. Assume u,v<=1 and u_x v_x>=K m_x^s, 0<K<=1, 0<s<1/2 (R35 LOG). The following argument is a finite KKT/packet statement; it does not depend on reoptimizing the entire graph, or on signs between roles not specified by the original law.

Let P be a genuine subprobability on a retained actual history (q,a_1,...,a_k,h), with the (q,a_1,...,a_k) **actual projection** bounded by
$$
 P_{q,\mathbf a}(q,\mathbf a)\le L m_q^{1-As}\prod_{i=1}^{k}m_{a_i}^{1-As},\quad A\ge0.
$$
Write a_* for an oldest key (smallest actual m among the a_i), z=m_{a_*}, and J>0. Restrict to histories with m_q>=z^J. No restriction is imposed on the age of an omitted h-label; h is integrated in the ACTUAL projection above, not against a product of atom powers.

For each key tuple \mathbf a choose **one genuine law** of actual w-compatible packets Kpkt, all w(Kpkt)<=1, possibly supported wholly in a key-dependent physical stock E(\mathbf a). Let
$$
 r_{\mathbf a}(x)=w_x\Pr_{\mathbf a}(x\in Kpkt).
$$
Assume that all roots q under the considered histories belong to E(\mathbf a) and r_{\mathbf a}(q)>=c_{\mathbf a}m_q>0, while r_{\mathbf a}(x)<=C_{\mathbf a}m_x for every x. Permit arbitrary key-dependent c,C with C/c<=R_0. In particular c=C may be very large for a narrow stock; **only the ratio** enters. The packet law may depend on the keys but not on the retained q or omitted h except by conditioning this fixed law on containing q.

Let D(\mathbf a) be an arbitrary actual shield (may be randomized by a fixed kernel given the keys, independent of the subsequently sampled Palm packet). Define its original native price
$$
 N_w(D)=\sum_{x\in D} m_x/w_x.
$$
Sample Kpkt from the indicated keyed law conditional on containing q; preserve the entire original retained history. Then the mass of histories and sampled packets with Kpkt meeting D is at most
$$
 LR_0\sum_{\mathbf a}\left(\prod_i m_{a_i}\right)
 z^{-(k+J)As} N_w(D(\mathbf a)).                 \tag{242.1}
$$
Average N_w over the actual shield kernel if randomized. For a cost in original rank units, instead of a hit event,
$$
 \mathbb E[w(Kpkt\cap D)]\le LR_0\sum_{\mathbf a}\left(\prod_i m_{a_i}\right)
 z^{-(k+J)As} m(D(\mathbf a)).                   \tag{242.2}
$$
All expectations are unnormalized on the retained portion of P.

**Proof.** At fixed keys define the actual symmetric incidence kernel
$$
 T(q,x)=w_qw_x\Pr(q,x\in Kpkt),\qquad
 \sum_q T(q,x)=w_x\mathbb E[1_{x\in Kpkt}w(Kpkt)]\le r_{\mathbf a}(x).
$$
It includes the diagonal. Conditional on q, hit probability is bounded by the conditional expected number of hits,
$$
 \Pr(Kpkt\cap D\ne\emptyset\mid q)\le \sum_{x\in D}T(q,x)/(r_{\mathbf a}(q)w_x).
$$
The expected rank cost omits the factor 1/w_x. On the age event m_q^{-As}<=z^{-JAs}; the inverse powers of all key atoms similarly multiply to at most z^{-kAs}. Multiply by the **actual** projected cap, use r(q)>=c m_q, sum the nonnegative T over q (even over unused q), then use r(x)<=C m_x. This proves both formulas. Conditioning a packet on its own actual root, not on independent auxiliary roots, is crucial. A key-dependent shield is allowed because q is summed while keys are fixed. A shield chosen from the realized Palm packet to hit it is not allowed. QED.

For the original saturated KKT laws r=m, c=C=1, and the rank of the packet is literally one, including after erasure (erase the BAD records, not vertices from a surviving witness). For nonsaturated original-price packet laws the same theorem holds, but their rank is their actual w(Kpkt), not one.

## 2. Arbitrarily large physical shields made of ancient homogeneous stocks

If I is any actual stable or clique set whose atoms are at most a, then in EITHER price sign
$$
 N_w(I)\le K^{-2}a^{1-2s}.                         \tag{242.3}
$$
Indeed, let w_0 be the price compatible with I, with w_0(I)<=1. For w=w_0 use m_x/w_x<=K^{-2}m_x^{1-2s}w_x; for the opposite price use m_x/w_x<=K^{-1}m_x^{1-s}w_{0,x}. Both follow from the old singleton product floor and w<=1. No relative sizes of the individual price coordinates are required.

Suppose D(\mathbf a) is the union of at most R real homogeneous sets (either sign, arbitrary overlap, arbitrary cardinality) of atoms <=z^gamma, gamma>0 fixed. They need not be homogeneous with respect to the roots or to one another. Equations (242.1),(242.3) imply
$$
 P(\text{Palm packet hits shield, age event})\le LR_0 R K^{-2}M^{\gamma(1-2s)-(k+J)As}                 \tag{242.4}
$$
whenever the exponent is nonnegative. The ordinary product over the FIXED key positions sums to at most 1, irrespective of how many distinct keys are realized. If the shields are keyed separately by individual a_i, apply the k=1 estimate to each actual pair projection instead of using the minimum atom of an entire unrelated tuple. This is the significantly stronger use in all-age systems: each separate old-age interval and actual shield may be paid on its own key, before taking the union bound on the same retained history.

For fixed k,A and gamma=1, take J(s)=1/(4 max(1,A)s). Then for all sufficiently late s the exponent in (242.4) exceeds 1/2. Under the hard R35 bound M<=p^{-(1-o(1))/s}, if L,R_0,R,K^{-1} are polynomial in p (or p^{o(1)}), loss is p^{-omega(1)}, uniformly in all actual atom ages and cardinalities. The same holds for any fixed gamma>0 by taking J(s)=gamma/(4 max(1,A)s).

This shield estimate is new beyond the single-label erasure in Dot2 CP02 §4: an entire original homogeneous packet of exponentially many much older labels can be forbidden at the same negligible cost as finitely many old labels. It does not require the native mass of a designated arbitrary bank to satisfy (242.3); that bound for an arbitrary bank is false.

## 3. Narrow cofiber replay: exact flat incidence cancels the entire local width

In R35, R237's one-sign original price minimax supplies, on every nonempty actual E of mass b, a compatible packet distribution with incidence r_x>=c m_x on E, where one may take c=K b^{s-1}, and zero outside. Thin packet occurrences at each x with the true retention probability c m_x/r_x. This yields an actual packet law with **exact r_x=c m_x on E** and all old rank weights unchanged. In particular it need not be a law on maximum packets of E and no new local price vector is used. It is valid at arbitrarily small b. In the separately selected age-synchronized CP02 model the keyed erasure identity still applies to any genuinely supplied flat old-price packet law. We do not import the quantitative R237 receipt there without separately checking its arbitrary-prior comparison.

Use such a law at each fixed E(\mathbf a). Apply (242.1) with R_0=1 even when b is arbitrarily ancient and c is unbounded. Thus deleting actual records which hit the keyed shields loses the mass in (242.4), with **no factor 1/b** or dependence on the number of histories. This is a whole-history preservation statement, not a local independence approximation. Every old face cap is inherited because only a true sublaw of the original history survives.

If a lower rank on the sampled packet is needed, the following exact tail is available without pretending each packet has weight c b. For any 0<eta_a<1,
$$
 \sum_{q\in E(\mathbf a)}m_q\Pr_{\mathbf a}(w(Kpkt)<\eta_a c b\mid q)
 =c^{-1}\mathbb E_{\mathbf a}[w(Kpkt)1_{w(Kpkt)<\eta_a c b}]
 \le \eta_a b.                                  \tag{242.5}
$$
Equality uses the actual flat Palm incidence. Under the same P and age event, the mass loss for such a low-rank packet is at most
$$
 L\sum_{\mathbf a}(\prod_i m_{a_i})z^{-(k+J)As}\eta_a b.
$$
For any measured epsilon>0 take eta_a=min(1/2,epsilon L^{-1} z^{(k+J)As}) to make the total loss <=epsilon. On a surviving history both the original-rank lower bound eta_a K b^s and the shield erasure hold at once, with exactly the original physical carrier and prior. This is an age-relative, possibly superpolynomial fraction, NOT a global p-polynomial promise. If the target conditional rank threshold is stronger, its actual tail cost must be measured. One must not use a fixed epsilon without absorbing the ancient conditional age powers.

## 4. Closed coalitional rank locks are impossible

Let P now be a genuine injective d-role AP law, every actual pair projection capped by L m_a^{1-As}m_q^{1-As}. On the original graph each role q can use either original saturated w-law. Allow a history-dependent coalition A(q,h) of other physical roles, chosen in any way on that history. Call it a w-lock at q if **every original saturated w-packet containing q intersects that coalition**. This includes the case where every such packet can append a compatible anchor to its surviving part after deleting a lower-price conflict set if the packet avoids the coalition. It is much weaker than a predetermined dominance arc or a rank estimate on a prescribed small cofiber.

For any q, erase the actual pair-hit events at every guard a with m_q>=m_a^{J(s)}, in either sign. From (242.1) with D(a)={a} (or the CP02 single-label identity) and the old product floor, the aggregate hit mass is at most
$$
 2d(d-1)L K^{-1}M^{1-[(1+J(s))A+1]s}.             \tag{242.6}
$$
More precisely, if a history has a coalition all satisfying the age test and which is a lock in either sign, the sum of the corresponding conditional hit probabilities is >=1. Thus the MASS of all such histories is bounded by (242.6); no choice of fixed coalition or fixed sign in advance is necessary. For each of the other histories the conditional probability of jointly avoiding all age-eligible guards can be made positive in both rank signs outside an exceptional mass of the same order (choose the union over roles/signs once). The actual selected stable/clique packets at a given root intersect at most in that root. They avoid the required guards physically; no separate marginal interpretation.

With J(s)=1/(4 max(1,A)s), (242.6) is superpolynomially small. Consequently a history of polynomial mass cannot have a w-lock at EVERY role with its coalition made of other roles, even when coalitions and signs depend on the whole history. Otherwise pick a coarsest actual role q: every other role a obeys m_q>=m_a>=m_a^{J(s)} for sufficiently late s, contradictory off the stated exceptional set. More generally, each lock must point to a coalition containing at least one role a with m_q<m_a^{J(s)} (a is strictly and drastically coarser), on nonexceptional histories. A finite closed directed hypergraph of such locks is impossible by choosing a coarsest role within its closed vertex subset. These implications hold for arbitrary **finite coalitions**; no expansion of a set of possible blockers into all pairwise dominance assertions is used.

The same proof with (242.4) applies to a lock by a union of separately keyed older homogeneous shields. The price compatible with each shield can differ. The relevant obstruction is not merely no apex, but mandatory interception of *every packet of one original saturated sign* through the relevant role.

For example, Dot2 R100 CP01 rank-domination condition for red-compatible a,q,
\(\omega_v(N(q)\setminus N[a])\le\epsilon v_a\), epsilon<1, implies a singleton clique lock: any saturated clique through q avoiding a can delete at most epsilon v_a from its incompatible part and then append a, contradiction. The blue case interchanges the signs. The new result also treats jointly mandatory coalitions even when **no singleton** domination condition holds.

### Same-packet compatible guard Hall consequence

Let a compatible guard family A be actually disjoint from a saturated w-packet Kpkt through q. For each subset S of A, let D_K(S) be the actual union in Kpkt of vertices incompatible with some member of S (for the stable sign, actual red conflicts). Then
 w(D_K(S))>=w(S)
by replacing that union with S in Kpkt. Thus a true bipartite flow from A on the incompatible pairs to Kpkt has row w_a and column <=w_y, all demands paid simultaneously on the SAME old witness. This is valid for a jointly compatible guard family, not arbitrary prescribed signs among guards. Divide row a by w_a. If resulting column sums are <=1, the fractional injection polytope gives a law of genuine injective donor choices with these row laws (bipartite integral matching or decomposition). If a column exceeds 1, that actual donor is incompatible with at least two guards, a genuine shared conflict on the very same packet. The cross signs to nonassigned guards remain unprescribed. This provides a collective alternative, not a proof of all required mixed bits. If q itself is incompatible with a guard, it may be that donor; excluding q from this Hall allocation needs an additional rank invoice. In particular one may not infer an external distinct apex from this statement.

## 5. Boundaries, reduced countermodel, and interfaces

**Age restriction essential even for exact two-rank fixed-prior KKT (not hard singleton/full-score).** Take the complete join of B actual modules. Module i consists of one a_i nonadjacent to a clique of N vertices q_ij. Stable witness {a_i,q_ij} has weights u=1/2 on all labels, sampled uniformly in i,j. Clique witnesses choose independently per module either a_i or its entire q clique with probabilities 1/2,1/2; set v(a_i)=1/B and v(q_ij)=1/(BN). Both witnesses saturated, both exact matched m(a_i)=1/(2B), m(q_ij)=1/(2BN). The actual pair law uniformly samples (a_i,q_ij), with ordinary unaries <=2m. For fixed A,s with As>0, its pair AP cap with a fixed coefficient follows by taking N so large that 2m(q)^{As}<=m(a)^{1-As}. Indeed the pair mass is 2m(q). Every stable packet through q_ij contains a_i. Thus erasure without age restriction fails; the blocker points exactly toward a vastly coarser key. This is fixed-3K1-free and has exact matched laws. However uv=m, so it violates the hard R35 singleton product floor at these tiny masses; it is NOT a counterexample to the full hard optimizer nor to EH.

**Rank bounds and all-face preservation.** R237's minimax gives original-price flat actual packets, not local optimizers. The deletion cost (242.5) tests their true rank. If D varies with q in an unrestricted way, (242.1) is invalid; the key tuple must fix the shield and the law before summing q. A separate shield per q-indexed row in Dot1 R117(117.1) cannot simply be treated as a single common physical cut. R117 CP03's fractional cover profiles have small ORDINARY width, not the age-truncated homogeneous structure of (242.3). No automatic inference from those profiles to (242.4). Nor does a native row failure on a narrow bank imply a true saturated-packet lock in the whole original graph. These are precisely the missing extraction hypotheses.

**New separate owner.** Dot2 R100 CP02 synchronizes all relative atom ages by a different objective (s+kappa)H_inf-kappa H. In that owner J=2 suffices for all finite guard erasures with the adjusted point floor, so any retained AP history admits old packets avoiding all other fixed roles (and the keyed shields if measured). The R35 Shannon quotient/splitter proof R100 CP03 cannot be imported. Indeed even for an exactly uniform original stock of n labels, merging just two true homogeneous twins by pushing their prior has internal entropy receipt S=(2/n)ln2 but raises the maximum atom from 1/n to 2/n. The new entropy-plus-rank difference before radius is (1+kappa)S-(s+kappa)ln2, negative for n>2(1+kappa)/(s+kappa). This is a literal accounting obstruction to the naive same-prior contraction transfer, not a claim that every possible new-prior contraction fails.

**Audit.** Rechecked CP02 §4 single-label identity and CP03 original-Shannon simultaneous twin proof, CP01 full-AP age test, Dot1 CP04 oldest-block restriction and CP03 mixed-root numeric J. Tested 300 finite random exact matched stable-packet systems on actual complete multipartite fixtures, max stationary-identity error 1.2e-16, conditional hit identity error 5.6e-17, no violations of the single-label specialization. General keyed inequality and coalition conclusion are analytic; computations not optimizer tests. No Lean or new worker in this scheduled tick.

**OPEN first implication:** from absence of the REQUIRED common physical apex / prescribed polarized word / paid native return, derive an actual finite closed packet-lock system (or directly funded legal master or strict original-score violation). In particular independent packet erasure around roots creates neither a new required sign to another retained guard nor a paid common native law on fixed banks. Narrow-role width, pinned strict overlap, physical cyclic consistency and general EH remain OPEN. The finite abstract relaxed-lift forcing theorem does not pay this physical step.
