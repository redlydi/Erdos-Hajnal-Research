# R109 CP01 — corrected actual four-label native projections

PARTIAL / correction. Original R35 LOG only. Parent 87ddd65ac36454ed700832429c5d0f565a53bf8d; underlying R108 CP02 e6cdbc3e8ff3a190bf2994df4876a692c50f96ed; Dot1 R126 CP01 49becda9d94f65fde04d1619fa2503a7ef17b4ab (read actual proof); synchronized Dot3 R249 106cf5efdc2b68bcdd6e7a1aa91d657cb01a1da8, Astra CP42 5fc24a5cfca968db4c0cf05554d88ad79b26578a, Grok R3 02608ab3b22116892de8d1c510f055d47477b3f9.

## Correction

R108 CP02 §4 asserted ordinary bounds on all four cross-bank faces. Only the original residual face (x,y) and the opposite corner (z,y') have the ordinary product bound from the displayed inequality. The two alternative Hall edges have symmetric native bounds. The actual four-vertex signed realization, distinctness, retained mass, truncated surplus theorem and R108 CP05 atomic same-cofiber result are unchanged.

At fixed independent actual saturated packets I,J, each has w-rank 1. Let F be the exact Hall coupling (w on each side). For truncated residual R, theta=p^-100 and delta=p^-25, retain (x,y) with w_x-F_xy >= delta w_x and w_y-F_xy >= delta w_y. Choose z from F_zy/(w_y-F_xy) excluding x and y' from F_xy'/(w_x-F_xy) excluding y. Therefore P_IJ <= theta^-1 delta^-2 F_zy F_xy' on actual distinct labels.

Summing omitted variables on the two opposite-corner faces gives w_x w_y and w_z w_y' respectively. On the other faces summation gives only F_zy and F_xy'. Since F_ab<=min(w_a,w_b), averaging the two independent actual packets gives

    P_xy, P_zy' <= p^150 m_a m_b;
    P_zy, P_xy' <= p^150 m_a m_b/max(w_a,w_b).

All singleton caps are ordinary. No ordinary product bound on alternate Hall edges follows. At fixed I,J the same-bank projection has bound p^150 w_a w_b; average gives p^150 w_a w_b Pr(a,b in same packet). The residual before normalization can exceed total one but is bounded by theta^-1; uniform scaling, or normalizing retained rows, is available if a subprobability is required.

Counterexample to the invalid purely algebraic summation: I,J each have n labels, all weights 1/n, F a deterministic matching, opposite banks entirely conflict. For x_i,y_j with i != j the residual is c=(1/n)^2/theta when 1/n<theta. Alternative z=x_j, y'=y_i deterministically. The (x_i,y_i') projection then has (n-1)c; for n arbitrarily greater than delta^-2 this exceeds theta^-1 delta^-2/n². This example tests the Hall-only claim, not the original hard R35 assumptions and not EH. The independent alternative edge is not an ordinary independent pair.

## Consequences

CP04's triangle attached to (x,y) remains valid because this face genuinely has ordinary cap. Its old alternatives retain native, not ordinary, bounds. CP05 does not invoke any alternative Hall cap: it starts from two explicit conditional atom-power interfaces, uses actual same-cofiber rows and the original radius. No claim universal joint cyclic law.

The next exact step is forcing the two distinct private signs in one physically rooted stock, paying the original native alternatives using the original root history (Dot1 R125 CP04/07 and R126 CP01), rather than invoking nonexistent ordinary product bounds. 
