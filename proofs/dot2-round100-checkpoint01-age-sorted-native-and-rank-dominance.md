# R100 CP01 — original-score age-sorted physical continuation and rank-relative domination cycles

**PARTIAL for general EH / arbitrary cyclic consistency.** These are same-optimizer results: no change of the R35 LOG coefficient, no minimum atom assumption, no AP-to-ordinary identification, and no new graph edges. The proofs below close the previously unpaid age amplification in *coherent* cofibers, and convert genuine approximate opposite-rank domination into strict incompatible age orders. They do not prove that failure of an arbitrary mixed profile produces such domination.

Sources: original R35 56fa40b5868f6d734115c2f08eca4e3cd4695d16; R99 final 3414a260d9597a0a49bd02361e983bf7f0a19b57, CP02 9ba81319526809e1f0b84196c5f2fd231ebd12f5; Dot1 R116 a4fba725093f20a0c6744577a8cdb37c74e75f51; Dot3 R241 8e71761d98bb4603526bc93d43f03a7743644ee5 (actual relative-scale extraction); Astra CP42 5fc24a5cfca968db4c0cf05554d88ad79b26578a; Grok R3 02608ab3b22116892de8d1c510f055d47477b3f9.

## 1. Uniform age-relative failure bound, even for an arbitrarily narrow coherent cofiber

Use original R35 notation: s/xi->0, t=s+xi, P=ln p, K=e^{-xi}p^{-xi}, M<=p^{-(1-o(1))/s}; all ranks normalized to 1, all actual proper supports score <=0 for *every* prior and feasible price. In particular uv>=K m^s, sparse red degree <=1/p, u<=1/p+M. Write j(x)=floor(s ln(1/m_x)), A_j=e^{-j/s}; j>=j0=floor(s ln(1/M))=(1-o(1))P or larger, and A_j e^{-1/s}<m_x<=A_j.

Choose any actual allowed cofiber S_j (may depend on j and on fixed other guard labels), and either sign r. Let w=u in red, v in blue, and N_r the actual OPEN sign neighborhood. Fix D>2, beta>0, epsilon=p^{-D}. Define B_j within S_j at grade j by the failed native test
  sum_{y in S_j intersect N_r(x)} m_y/max(w_x,w_y) <= epsilon m_x^{beta s}.
Then EVERY B_j has actual sign-r internal open row at most epsilon exp(-beta j), since w<=1 (in red the bound is better by O(1/p)). The largest atom within the grade is at most A_j<=epsilon exp(-beta j), eventually uniformly j>=j0: (1/s-beta)j >= D P. Put b_j=m(B_j). Thus actual radius at conditioned prior is <=epsilon exp(-beta j)/b_j, using the min of the two maximum open row masses (we have bounded one sign). If B_j=V this would give original y=1/p<=p^{-D}exp(-beta j), impossible. Otherwise use actual old prices, feasible on B_j without adjustment, and original Euler, or point floor:
  0 >= L(B_j,m_Bj;u,v)
    >= log K+s ln b_j-xi ln y_Bj
    >= -xi + xi(D-1)P + xi beta j + t ln b_j.
Consequently b_j<=e^{xi/t} p^{-xi(D-1)/t} exp(-xi beta j/t). One may replace the harmless -1 in D-1 by a constant absorption in red. For every fixed A>=0 with beta>A+1, the AP sum satisfies
  sum_j sum_{x in B_j} m_x^{1-As}
  <= e^{A+1} p^{-xi(D-1)/t} sum_{j>=j0} exp[-(xi beta/t-A)j].
(100.1)
The exponent in the series is uniformly positive for late owners. This is arbitrarily polynomial-small in p by fixed D,beta, also if S_j includes almost no ordinary mass. No requirement m(V\S_j) small. This is not a bound for q outside its own cofiber: the tested x must itself lie in S_j to control internal B_j rows.

In particular S_j may require the donor to be in the **same age bin** j, or the same/older bins, and to have precisely the same desired bits as x to arbitrarily many already frozen guards. It may exclude all guard labels. In that case the parent x is in the allowed domain; use an actual open neighborhood for each sign, so donor distinct from x. On good x, normalize the actual native row to sample y. If j(y)>=j(x), then
  K_h(x,y) <= epsilon^{-1} m_x^{-beta s} m_y/max(w_x,w_y)
              <= e^beta p^D K^{-1} m_y^{1-(beta+1)s}.
(100.2)
The last step uses m_y<=e^{1/s}m_x and w_y>=u_yv_y>=K m_y^s. Thus a UNIFORM target atom cap independent of the actual ancient parent, not an inverse conditional history mass. Same-bin selection also satisfies this exact bound.

## 2. Integrate with the actual joint history, not separate marginals

One may apply (100.1) to any genuine parent/history law P(x,h) whose leave-one-out envelope is <=p^A0 m_x^{1-As} T(h), where T is a genuine measure of total at most one. For each fixed h choose the actual S_j as above. Sum (100.1) against T; only actual bad tuples removed, hence every original face cap survives. Appending y by (100.2) preserves ALL nonempty face caps: for any retained subset J of old coordinates, sum the full old law times the uniform bound for y over all omitted coordinates, giving p^{D+o(1)} m_y^{1-(beta+1)s} times the original J-submarginal. No assertion that the old parent remains conditionally diffuse after appending y.

There is an alternative requiring only a FULL raw AP cap P(x_1,...,x_d)<=p^A0 prod_i m_xi^{1-As}, without a conditional envelope or summability of AP powers. Restrict to actual tuples where a chosen parent x obeys m_z>=m_x^J e^{-C/s} for every other label z, fixed J>=1,C>=0. In particular the parent may be the oldest age bin (J=1,C=1), or every role may be on one fixed comparable log-age scale as in R241. On this part
  P(x,h)<=p^A0 exp(C A(d-1)) m_x^{1-A(1+J(d-1))s} prod_{z in h}m_z.
Use (100.1) at exponent A(1+J(d-1)), then integrate the ORDINARY product over h (total 1). The loss is arbitrarily polynomial-small by choosing beta,D, and all old projection bounds survive. This is valid for a chosen parent by a deterministic finite partition into parent labels/roles satisfying the age test; union over their finitely many indices. Full AP caps alone without the age condition do NOT justify such Fubini.

Consequences: for a supplied AP-capped actual signed tuple on a common comparable log-age range, one can append either-sign coherent duplicates of **any** parent on its own bin, with prescribed signs to all guards matching the parent, finitely many times, preserving that common age range. The exponent in the full AP cap is enlarged finitely at each step by max(old exponent,beta+1), plus a fixed power of p. If starting with an arbitrary-age tuple, one may instead successively append a coherent duplicate of its oldest-bin role in the same or older bin and use the newest role as the next pivot. A pretested finite bundle of independent siblings sharing a fixed actual parent/history also obeys joint face caps, with sibling-donor bits FREE unless already forced by the actual restriction. These are simultaneous actual labels, not a resampling of the old history. They do not create a noncoherent word differing from the parent on some guard; in that case the parent cannot be placed in S_j, and the internal row argument fails. Arbitrary donor-donor chords do not follow from the sibling construction.

## 3. Opposite-rank approximate dominance forces a strict old-price age order

Let a be a real vertex, B a real red-neighbor stock, and assume for each q in B
  omega_v(N(q)\N[a])<=eps v_a, 0<=eps<1 fixed.
Write b=m(B), a0=m_a, c=omega_v(B) (if B empty there is nothing to prove). In the ACTUAL proper graph V\{a}, transfer mass a0 to B proportionally to m|B, keeping other priors unchanged (zero on deleted a); keep u and multiply v on B by 1+(1-eps)v_a/c. This is a feasible original-budget price vector: every actual clique C meeting B contains q in B, its portion outside N[a] is a clique in N(q)\N[a] of weight <=eps v_a, and its remaining portion can append a in the original graph. Hence v(C)<=1-(1-eps)v_a. The extra boosted weight is <=(1-eps)v_a. Cliques missing B are unchanged. No rank budget is paid twice.

If b>=a0, D(m'||m)=(b+a0)ln(1+a0/b)<=2a0. The activity mean changes by >=-a0 (theta in [0,1]), physical maximum red row increases by <=a0, and largest new atom is <=2M<1/p. Thus y_{V\{a}}(m')<=1/p+a0 and the ORIGINAL Euler identity at old weights gives
  0 >= L(V\{a},m';u,v')
    >= eta -2(s+xi p)a0 +(b+a0) ln(1+(1-eps)v_a/c).
Using c<=1 and ln(1+z)>=z/2 for 0<=z<=1, obtain
  b v_a <= 4(s+xi p)a0/(1-eps).
If b<a0, b v_a<=a0. In either case
  m(B) <= C_eps (1+s+xi p) K^{-1} m_a^{1-s}.        (100.3)
This also works for blue domination on a nonneighbor stock by interchanging u and v, using the actual stable ranks of the blue-neighbor residual and boosting u; original sparse red radius still rises at most a0. The foreign residual needs only its actual *opposite rank*, not the number of labels nor ordinary mass.

For any actual pair sublaw Gamma(a,q)<=p^A0 m_a^{1-As}m_q^{1-As}, restrict to the dominance relation and m_q>=m_a^J, fixed J>=1. For each a use (100.3), then sum:
  Gamma(event) <= poly(p) K^{-1} sum_a m_a^{2-s(1+A+JA)}
                <= poly(p) K^{-1} M^{1-s(1+A+JA)}=p^{-omega(1)}.
Hence on any actual polynomial-mass joint AP law with all pair caps, a prescribed finite directed CYCLE of rank-domination arcs (arbitrary signs) is impossible: at least one arc a->q has m_q>=m_a, use J=1 and finite union. In fact for each fixed J, all arcs must point toward strictly older atoms by the indicated power. This requires actual rank domination on the entire indicated residual for those same vertices. Ordinary small exclusive mass or small native row in a restricted bank alone does not imply the old opposite-rank inequality.

## 4. Audit / next implication

Independent audit of §1 and §3 passed (audit lane); coordinator and ancient lane checked the same-bin target, true old score in either sign, B_j=V exclusion, and ordinary Fubini ONLY after the relative age test. §2 full AP/oldest trick uses actual ordinary raw product after absorbing the other finite atom powers into the oldest pivot, not a normalized fictitious AP law.

The new age-control theorem integrates with R241 on a supplied comparable-age tuple, and applies even to extreme ancient cofibers as long as a coherent parent actually exists. It removes the specific AP parameter drift for these extensions; it does NOT make the age-dependent column available on arbitrary polarized profiles. The dominance theorem is a genuine original variation yielding the age cycle contradiction once the physical opposite-rank dominations exist. Still needed: derive a common required multi-positive profile, or force such domination arcs from NO-J on the original histories. Neither disjoint private wings nor a mere common receiver imply this. No full arbitrary H closure.