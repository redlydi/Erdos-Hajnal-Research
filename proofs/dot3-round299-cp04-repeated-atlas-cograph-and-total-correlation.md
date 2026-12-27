# R299 CP04 — Repeated actual pure-atlas queries: exact joint cograph quotient and TOTAL-CORRELATION refund

**PROVED, PARTIAL global composition invariant, original R35.** Parent 2a2511b2adc23a84938d3be6fa6c64407c560f37. Multi-history refinement of R299 CP03 / R294h endpoint atlas. This is an exact simultaneous rank payment: all side-pattern cells under a fixed tuple of actual tags form one genuine cograph quotient, even mixed join/union orientations, and the density/radius invoice has a subtractive total-correlation term. It does NOT prove that the refund dominates in arbitrary H-free positive owners.

## 1. Literal actual atlas and repeated observations

Take any actual finite mixture m=sum_j lambda_j d_j of original physical priors. For each good tag j its actual support has disjoint sides A_j,B_j, with EVERY cross pair one fixed true sign e_j (possibly varying between tags). Assume d_j derives from balanced endpoint motif if desired, but theorem allows any side probabilities. Tag may also be residual/bad, no sign claim, use single side. Define J conditional on actual X~m by
    Pr(J=j|X=x)=lambda_j d_j(x)/m_x.
For good tag S=0 or 1 is the literal side of x, bad tag S=*. This is actual deterministic given x,j. Let J_1,...,J_k be independent draws CONDITIONAL on same actual X (not unconditionally independent), S_i corresponding. No restriction on finite k, exact original mixture rho_{jvec}=law(X|jvec). All conditional supports are actual intersection of the supports d_j; no new priors transferred. If tags repeat, same actual label X and same side.

## 2. Simultaneous pure cells, actual induced cograph quotient

Fix positive-probability tag vector. Partition its actual conditional support by side vector svec. If two patterns differ, take FIRST differing good tag j_i. All labels in either pattern belong to respective sides of this exact tag; cross signs therefore all e_{j_i}. If another differing tag had inconsistent sign, the two nonempty actual classes could not coexist (same pair would have opposite bits). Thus the literal quotient on nonempty side patterns is recursively constructed by disjoint union or complete join, using prefix tree and fixed sign at each tag's split, ignoring nonsplits. This is an actual cograph of index patterns with true uniform cross relations; does not assert arbitrary representative law, though one rep per side is now indeed literal quotient. Mixed orientations entirely safe.

For original stable/clique log optima on actual substitution into a cograph quotient, exact outer contribution of both ranks is -H(weights). Proof recursive union/join: one rank allocates additive capacities proportionally to child prior weights, other independent maxima; adds -H(child weights) once per split. This is true actual price optimization / exact module factorization, not old rank transfer. Write F_{jvec} local optimized full R35 score on conditional stock; F_{jvec,svec} corresponding actual within-pattern scores. Then
 F_{jvec} <= E_s F_{jvec,s} -(1-s)H(Svec|jvec)
                          +xi[E_s ln y_{jvec,s}-ln y_{jvec}]
             <= eta-(1-s-xi)H(Svec|jvec).
Every actual substock comparison <=eta (proper <=0); radius term <=xi H(Svec|jvec) because whole radius >=p_s within radius in both signs and atom regularizer. This rank loss charges entire cograph quotient ONCE; no repeated overlap charge across independent local score comparisons.

## 3. Exact total-correlation refund

Put t=s+xi. Original Euler score mixture identity with old prices yields
    eta = E F^{old}_{jvec} + s I(X;Jvec)+xi E ln(y_{jvec}/y).
Combine previous local bound (old <= local optimized) to get
    **(1-t) H(Svec|Jvec) <= s I(X;Jvec)+xi E ln(p y_{jvec}).** (299.8)
No cutoff on k nor entropy of atoms imposed.

Let measured D_j>=1 bound d_j(x)<=D_j m_x for every label (can take exact max, residual too). Write Pvec=Pr(Jvec), and Pprod=prod_i lambda_{j_i}. Bayes and conditional independence give actual density
    rho_{jvec}(x)/m_x
      = [prod Pr(j_i|x)]/Pvec <= (prod D_{j_i}) Pprod/Pvec.
This factor >=1 for nonempty stock, and actual unnormalized sparse red row and atom cap imply y_{jvec} <= old y times same factor. Taking expected logarithm gives
    E ln(p y_{jvec}) <= k E ln D_J - TC(Jvec)
where TC(Jvec)=KL(Pvec||product marginals) >=0. The subtraction is genuine, cannot be obtained by simply multiplying independent marginal costs for correlated tags. Moreover
    I(X;Jvec)=k I(X;J)-TC(Jvec)
by conditional independence (H(Jvec|X)=k H(J|X)). Thus
    **(1-t) H(Svec|Jvec) + t TC(Jvec)
                        <= k [s I(X;J)+xi E ln D_J].**   (299.9)
All terms on same original prior and actual side patterns. Equivalent exact necessary joint information constraint. Can also write using augmented observations O_i=(J_i,S_i): H(Svec|Jvec)=k H(S|J)-TC(Ovec)+TC(Jvec), so
    k[(1-t)H(S|J)-s I(X;J)-xi E ln D]
       <= (1-t) TC(Ovec)-TC(Jvec).
Only actual entropy identities, no assumption S_i independent given Jvec. If right side of (299.8) is strictly exceeded by measured conditional side entropy, that is direct full-original-score contradiction.

For R299 CP03 global ordinary defect atlas (balanced pure good tags plus residual), E H(S|J)=P_* ln2, E ln D<=O_H(ln p) independent of any atom age. Its k-query quotient gives multiway simultaneous rank loss (not previously only two-part loss), and the entropy/radius invoice is reduced by the actual total correlation of repeated cores. This may help if different side bits remain unlearned while tag choices become strongly redundant.

## 4. Honest obstruction to treating repeated tag copies as free gain

Neither bound implies linear growth of H(Svec|Jvec). Example actual pure rectangle tags can identify a disjoint pair of equal-weight labels, with side indicating which label. Repeated tags then identical; conditional side entropy remains ln2, TC(Jvec)=(k-1)H(J), no growing rank deficit. This is just an information example for any deterministic matching partition, not a full R35 hard countermodel. More generally for a finite X, if repeated tag conditional laws identify X itself, H(Svec|Jvec) can collapse, even though H(S|J) initially ln2. If channel laws coincide for distinct labels, limiting channel fibers may retain many side patterns, and the exact cograph quotient implies a structural restriction there; need quantify actual conditional entropy to exploit this.

Thus the new rank invoice makes both the potential amortization and its precise limitation explicit. Proving a suitably redundant actual core atlas whose side bits continue growing, or deriving a strict original gain when all side information is redundant, remains OPEN. It does not repair arbitrary requested X,Y nor prove H for arbitrary target. Same result in alternate cograph LOG owner using its exact cograph entropy factorization, not transferring prices. No Lean/formal claim.