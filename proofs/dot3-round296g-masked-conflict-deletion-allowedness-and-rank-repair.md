# R296g — A cold prescribed cut pays BOTH masked-deletion rank repair and forbidden-witness removal

**PROVED, PARTIAL.** This is the direct companion to R296f: in a genuinely AP-cold fixed cut, one may remove actual desired-sign conflicts on rare physical payer masks, and the expected compensated cost of making each edited graph allowed again by deleting real forbidden-witness labels is negligible. Both lower-cost failures themselves yield a true full-AP law on the exact X,Y. This bypasses assuming permitted graph edits. The remaining missing gain is the opposite-rank/radius surplus after this compensated repair, with the original reference bill actually included.

## 1. Physical forbidden-witness hypergraph

Original graph G is H-free. Fix real disjoint X,Y and desired sign e. Sample arbitrary actual payer mask T subset Y with given q_y>0. Edit ANY subset of the actual original e-pairs X–T into the opposite sign, with no other changes (possibly adapted after observing T). Call edited graph G_T. Choose actual nonnegative vertex deletion costs c_i(T) with common uniform SOURCE bound c_x(T)<=C0 m_x for x∈X and PAYER bound c_y(T)<=C0 m_y/q_y for y∈T, C0 polynomial in p. Other costs arbitrary nonnegative; all labels actual. Examples:
    c_i(T)=(s+xi p) m_i for i outside T,
    c_y(T)=(s+xi p) m_y/q_y for y in T,
which dominate original Euler deletion cost s m_i+xi pi_i even on original active rows. If using a compensated prior rather than m, its entropy, actual field/radius and additional costs still have to be explicitly compared; these c_i are not a blanket bound on an arbitrary changed reference.

Let W_T be the finite hypergraph of actual label sets of **all literal induced H copies in G_T**, and C_T its minimum integral vertex-transversal cost under c_i(T) (zero if empty witness family). Each new H witness contains at least one ACTUAL changed X–T pair, because original G H-free and all other signs unchanged. Fractional cover dual packing of real witnesses:
    max sum_C lambda_C   subject to lambda_C>=0,
                           sum_{C contains i} lambda_C<=c_i(T).
Rounding any fractional cover at 1/h (h=|H|) gives integral cover of cost <=h times fractional optimum. Thus genuine witness packing of mass >=C_T/h. Select from each actual witness one deterministic changed pair (x in X,y in T). Its sign in the ORIGINAL graph is exactly e. The resulting two-label finite measure has source unary <=c_x(T), payer unary <=c_y(T), because all witness loads are paid on actual labels once. Thin to mass exactly C_T/h if desired.

Average over true masks. This gives
    **|Q|=E_T C_T/h, Q_X<=C0 m, Q_Y<=C0 m,
                    Q(x,y)<=C0 m_x q_y.**               (296.16)
Thus for any q_y<=L m_y^(1-Bs) verifying full AP, a polynomial expected actual forbidden-witness transversal cost itself gives a true polynomial full-AP law on the fixed banks. No bound on how many witnesses share labels or how often a changed arc participates is assumed. The graph edit is not counted as an original induced H, and no new comparison is asserted allowed until actual witness cover is removed.

## 2. Simultaneous rank repair, actual allowed comparison, same original reference

Use R296f's linear consumed-rank repair on each G_T with original weights and chosen objective d_T (ordinary outside T and optionally inverse-probability on T; uniformly bounded source d_x<=D m_x, target d_y<=D m_y/q_y, sum E W_T polynomial). If the specified required sign is genuinely AP-cold, then by (296.14) its expected optimal linear repair cost R_T is p^-omega. The same AP coldness by (296.16) implies E C_T=p^-omega for any such old-cost witness transversal. Choose actual minimum integral cover Z_T of the edited witnesses; G_T\Z_T is genuinely H-free. Use strictly positive consumed-rank repaired price from (296.15) and restrict both ranks to retained real labels. The other old rank is feasible without shrink (compatibility in it has only been removed by the chosen cross edits). Consequently for every desired fixed polynomial precision one has:
    - expected old-compensated physical deletion bill p^-deep,
    - expected consumed-rank logarithmic repair bill p^-deep,
    - genuine actual H-free comparison after deletion,
on these SAME chosen masks, not two separately favorable events. Choose rho=p^-deep in (296.15); E W_T polynomial and E R_T p^-omega give the asserted log bound. All actual physical cross pairs counted in the extraction are ORIGINAL desired sign; edited opposite signs used only in the comparison. If T is fixed and its unconditional retention probability not small enough for AP, none of these width consequences follows automatically.

For original prior m and red-deletion orientation, radius on the same labels cannot increase prior to conditioning after actual Z_T deletion (chosen original red rows only decrease; normalize by retained mass). Exact original Euler deletion bill s m(Z_T)+xi pi(Z_T), plus consumed repair cost, can be compared to any measured actual opposite-rank price gain and radius gain in the allowed comparison. For changed compensated reference priors d_T, use FULL original comparison (293.24); no term for s KL, old active field or new actual radius is silently waived. This is an allowedness-and-cost lemma, not by itself a strict score gain.

## 3. Precise new forcing target

To close the original pinned X,Y gate, it now suffices to find, in the AP-cold hypothetical, a family of rare physical masks and actual desired-sign cross deletions for which the opposite-rank gain / radius decrease yields a polynomial excess in the exact original score bookkeeping. Neither a large newly forbidden witness cost nor a large consumed-rank repair cost can obstruct anymore: each would directly yield genuine full AP on the SAME banks. The remaining obstacle is real **lack of gain** or reference entropy/radius expense. A red edge may occur only in slack old clique packets; deleting it need not increase the old clique optimum. A rare mask may alter an extremely small original degree, and compensated prior densification adds a real entropy cost. No positive-polynomial gain is inferred from nonempty weak law or from deleting an edge alone.

This is stronger than treating arbitrary edits as allowed or merely deriving exterior witness packets: selected witness/repair duals directly choose true original removed arcs between X and T, with full AP after actual mask average. It does NOT prove that full unmasked deletion can be repaired cheaply: a new compatible packet can depend on jointly deleting many payer contacts, and sparse masks might not detect its overrank. General NRW OPEN; no new agents or Lean.
