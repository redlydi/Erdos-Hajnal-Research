# R110 CP01 — corrected scalar three-wing native mismatch, with a q-independent order

**PROVED, PARTIAL.** Original R35 LOG only. Parent efca057e3d0a65f986b3a44d09042b5829727896. Input Dot1 R126 CP06 b39b1bd792c5d72686d81e699328b1e8588f2fb0 (read in full), final 2ca246c672d2d6eb1975ea5a1c5a697b36dd0d4d, Dot3 R250d 434385ff07f0222f4dcc2895da3992f782653714, Astra CP42 5fc24a5cfca968db4c0cf05554d88ad79b26578a, Grok R3 02608ab3b22116892de8d1c510f055d47477b3f9. Independent MAX audit detected the q-dependent order error in R126 CP06 §2 and verified this repair. CP06 §1 remains correct.

## The exact gap in the previous proof

Let E_q=D∩N(x)\N[q], r_x(y)=m_y/max(u_x,u_y). The aggregate (a,b,x,z) tag cap after summing q does NOT bound its projection by the r-measure of a q-specific cell E_q∩W_01. Thus ordering markers by r_x(E_q∩N(a)) and r_x(E_q∩N(b)) need not pay the opposite FULL private inventory after projecting q away. A simple abstract numerical counterexample has one common pool of size k in W_01, k possible q-contexts each exposing only its own distinct W_01 label and the SAME single W_10 label. With unit r per label, every q-specific W_01 and W_10 inventory equals one, but the union of W_01 has r=k and W_10 r=1. This is a counterexample to that aggregation inequality, not to the full optimizer. R109 CP05's AP mismatch construction with true q-conditional tag caps is unaffected.

## Corrected quantitative gate

Keep the genuine same-original-root native tag law P of R126 CP06 §1, and its coefficient A≥1 fixed polynomial in p (absorb all previous fixed constants). Thus P is a sublaw on actual (a,b,q,x,y,z), with qa,qb,qx,ya,yx,zb,zx all positive, ax,bx,qy,qz negative. The individual projections to (a,b,x,w) for w=q,y,z are bounded by A R(a,b)m_x r_x(w), and the (a,b,x) projection by A R(a,b)m_x. Here R is the ORIGINAL marker law, not its new normalization. Such bounds follow from the product rectangle domination τ_Aτ_B≤C_R R and CP06 §1. Let S_x=D∩N(x), and define the FULL traces

    ℓ_x(a)=r_x(S_x∩N(a)),  ℓ_x(b)=r_x(S_x∩N(b)).

These depend only on a,b,x, not q. At each actual h=(q,x), retain separate fixed top/lower marker quantile slices using these FULL trace scalar values (fractional ties resolved within each separate marker law). The auto-selected dominant marker can depend on h, and conditional marker independence remains after the slices and own tag success factors. Treat quantile selection as submeasure thinning; no density increase necessary. If A dominates, choose the A upper δ slice and B lower 1−δ slice (or use lower B below the A threshold); when the A threshold is ≥ the B threshold this enforces ℓ_x(a)≥ℓ_x(b).

Let T_A be the (a,b,x) projection of the retained event ℓ_x(a)≥ℓ_x(b), z∉N(a); T_B mirror. The actual z belongs to S_x∩W_01 and y in mirror belongs to S_x∩W_10. With no q dependence in the full order, pointwise

    r_x(S_x∩W_10)−r_x(S_x∩W_01)=ℓ_x(a)−ℓ_x(b)≥0

on T_A. Therefore T_A≤A R m_x min(1,n(x,W_01),n(x,W_10),n(x,W_11)); the last bound comes from original q, the unit bound from original x, and r_x≤m/u. Mirror T_B obeys the same bound. The sum T≤2A R m_x times each of the three separately clipped inventories (or use disjointness and a common bound). Write W=Σ T. Since original R⊗m is a probability, the original scalar J of R35 §1 obeys

    E_R J ≥ Σ R(a,b)m_x [T(a,b,x)/(2A R(a,b)m_x)]³
          ≥ (W/(2A))³.

All actual signs and distinctness of q,x and private-word representatives are literal. The scalar receipt does not assert an all-face AP law for the two private donors at the same q-negative cofiber; the measured opposite tag is q-negative, the other private inventory is only proved positive in S_x. R109 CP05 pays the stronger conditional AP construction with its own E_q-specific order. Do not mix the two orderings.

If E_R J is superpolynomial-small, the ordered opposite tag is common 11 except a superpolynomial fraction of the retained quantile slices. It is still q-negative and x-positive. This reduction uses no added age window or pointwise tag law given q. It does NOT force a mismatch or allow unbounded native common-panel recursion.

## Audit / next step

R126 CP06 §1 exact native residual pairing and conditional marker independence independently PASS. The original q-dependent scalar projection is invalid as written; the q-independent full-order replacement above independently PASS. Source branch is read-only. The first open transition is still common-only ⇒ genuine private mismatch or strict original full-score contradiction. In particular global common-only does not follow from assuming all local E_q trace sums compare; fixed-H and actual full R35 must supply the missing global constraint.
