# R297 CP04 — Convert the ultraancient quotient debt into FULL AP actual discrepancies, independent of packet count

**PROVED, PARTIAL.** Parent b5c9a5184ea18f7b795fdc70bbe508cd547796d2. This removes the opaque discrepancy-entropy requirement from CP03 in favor of a quantitative actual old-sign receipt. Critical fact: two different compensated stable cells came from DIFFERENT independent original SAT packets, even if the cell assignments and subsequent deletions are adaptive. This gives native/full AP pair bounds with NO superpolynomial r factor beyond the already certified mask retention cap. The receipt is on actual mismatches of the quotient, not necessarily the pinned required X,Y cut.

Use all CP03 hypotheses, actual raw prior d=u/r on Y-mask cells, m off Y, and the SAME actual retained allowed graph A after arbitrary witness/row deletions, actual independent reps and quotient Q. For simplicity now edit ALL actual red X–T edges blue, so every retained X–T relation in A is blue. Then actual-nominal discrepancy never lies on X–T: its cross relation to each singleton x in X is uniform blue. All discrepancy pairs are therefore original actual signs (no edited pair), with at least one endpoint in T, on interfaces between DISTINCT cells.

## 1. Linear repair in the actual nominal graph

For either rank let w be the feasible price on A (old v, or repaired a<=old u from CP03). In the nominal graph A* with actual quotient signs, a compatible packet is a union of its outside-Y part and portions of at most r stable cells. Each piece is an ACTUAL A-compatible packet, hence its w-weight<=1. Thus nominal packet weight<=r+1.

Use linear repair as R296f, now for ALL actual discrepancies of this consumed rank:
  R_w=min sum_i (d_i/w_i) l_i,
  l_i>=0, sum_{i in J}l_i>=w(J)-1 for all nominal-compatible J.
Feasible with l_i=w_i[1-1/(r+1)] and clipping at w_i preserves feasibility by the hereditary-subpacket argument. Exact LP dual lambda_J>=0, sum_{J contains i} lambda_J<=d_i/w_i, objective sum lambda_J(w(J)-1). Use only positive-excess rows.

For such J the true conflict graph (pairs not compatible in A) consists exclusively of actual discrepancies between distinct cells, is now NOT necessarily bipartite, and an integral vertex cover of old w weight >=w(J)-1 is necessary since its complement is A-compatible. Fractional cover relaxation is at least half the integral optimum: threshold 1/2 rounds ANY feasible fractional cover at factor 2. Hence by ordinary fractional matching LP duality there is actual edge flow of mass >=(w(J)-1)/2 with every incident load<=w_i. Thin to exact half-excess. Average over real lambda_J, obtaining a true pair flow of total R_w/2, each TOTAL endpoint load (both orientations combined) <=d_i. This holds even for the repaired a: w cancels in old-cap match to d, no inverse collapsed price in final flow. Orient each record deterministically with first endpoint in T, breaking ties arbitrarily. No record within a stable cell, none outside T, none across X–T.

For 0<tau<1 mix the capped linear repair with w/(r+1), giving genuine positive feasible nominal price. Its logarithmic loss from w is bounded via secant by
  W[-ln(1-tau)] + R_w ln((r+1)/tau).
Indeed the ratio at zero loss is 1-tau+tau/(r+1)>=1-tau, at full loss it is tau/(r+1). For two ranks total nominal repair price is at most 2W[-ln(1-tau)]+(R_u+R_v)ln((r+1)/tau).

This price trial replaces H_err in CP03 (297.9)-(297.10): no separate discrepancy law or graph-entropy upper bound needed. Exact same factorization and true allowed quotient still apply.

## 2. Average native/AP on every actual distinct-cell discrepancy

Average the real mismatch flows over the SAME samples, actual edits/cover, representatives and trims, keeping both signs separate. Each marginal <=E d_i<=m_i. Pair caps:
* y in T and z outside Y: per-outcome load<=m_z; probability y retained<=q_y<=L m_y^(1-Bs). Hence averaged pair <=L m_z m_y^(1-Bs).
* y,y' in retained T in DISTINCT cells: since assignment to first containing packet, their being in distinct cells implies existence of two DIFFERENT original sample indices j,j' with y in I_j, y' in I_j'. By independence of those two actual samples and union bound, this event has probability <=r(r-1)(m_y/u_y)(m_y'/u_y'). Per-outcome pair cap<=d_y=u_y/r. Multiply to get
    **Q(y,y') <= m_y (r-1)m_y'/u_y' <= L m_y (m_y')^(1-Bs).**
  Symmetry gives another bound if useful. No independence of within-packet labels, cell representatives, choice of edited pairs, or final row/witness trims assumed.
Thus either signed output flow, divided by L>=1, is genuine full+unary AP w.r.t. ORIGINAL m at exponent 1-Bs. Total mass for the rank is E R_w/2. If also applying total mass<=1 convention, it is satisfied: per-outcome sum pair mass<=W/2 from incident load, and E W<=1. This proof would FAIL if same-cell discrepancies were allowed, which is why the literal stable-cell nominal graph and distinct-cell provenance are essential.

## 3. Quantitative rank-to-AP discrepancy debt

Use notation b0=E raw retained payer mass, wY=m(Y), e_loss from CP03 including forced proper trim, V0=max_{y in Y}ln(1/v_y), rho initial consumed repair. Put
  G0=b0[s ln r+xi ln p-V0+(1-s)ln b0]
      +xi(wY-pi(Y)-p e_loss)
      -(s+xi)(eps wY/2+e_loss)-xi ln(1+2p delta)
      +ln(1-rho/2)-L beta ln((2-rho)/rho).
This is exactly the right side of CP03 (297.11), with no asymptotic age simplification. From proper original comparison and the new TRUE nominal repair,
  **E(R_u+R_v) >= [G0+2 ln(1-tau)]_+ / ln((r+1)/tau).** (297.12)
Indeed E W<=1 and each true retained quotient comparison has score<=0. At least one sign therefore has actual full+unary AP flow of mass, after division by L,
  **[G0+2 ln(1-tau)]_+ / [4 L ln((r+1)/tau)].**         (297.13)
All old-cost CP03 cut repair/witness invoices paid by beta, not reused as this discrepancy receipt. Same true physical carrier and exact old reference atom-power capacities throughout.

For a concrete regime assume wY>=p^-Cw, V0<=Cv ln p, xi|wY-pi(Y)| accounted for explicitly, and choose admissible r so that G0>=c s b0 ln r with c>0 fixed. For example sufficient with large margin is s ln r >= 4[Cv ln p+(1-s)ln(1/b0)+xi pi(Y)/b0+1] and tiny measured trim/repair terms. Take tau small polynomial or measured so 2[-ln(1-tau)]<=G0/2 and ln((r+1)/tau)<=2ln r. Then (297.13) supplies genuine full AP mass >= c s b0/(16 L) (polynomial in the hard window s ln p>=constant and wY polynomial). No degradation proportional to ln r despite superpoly r and ultraancient atoms. The original size of all other labels is unrestricted.

## 4. Correct scope and next target

The receipt lies on an ACTUAL original pair with at least one endpoint in Y; between Y and outside X union Y, or between two distinct stable cells in Y. For the other endpoint there is a real chosen representative responsible for a different cross sign, though (297.13) does NOT provide a full three-label AP law with that representative. In particular NO lower bound is supplied on AP mass of original red X–Y: that cut has all been edited to blue in the trial, no discrepancy there. One cannot charge exterior mismatches as if they were pinned red edges.

This is stronger than the CP03 statement that a discrepancy entropy must be large: it forces genuine old-sign paid mismatch flow on the precise physical quotient witness, with explicit quantitative mass and all AP faces. Still need convert that old-sign mismatch into the prescribed bank contact, or exclude the receipt structurally (and handle comparable tiny prices/low original payer mass where G0 may not be positive). NRW OPEN. No general EH claim.