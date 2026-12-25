# R86 CP15 — original joint-price tangent and finite phase-tilt certificate

Status: necessary full-R35 optimality condition on true prices, both signs and actual radius. Not a claim that the requisite phase direction exists. Extends Grok R3 (02608ab3b22116892de8d1c510f055d47477b3f9) by simultaneous *price* and prior perturbation. Baseline R35 LOG, not LOGCARD; see Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59 and R86 CP14. Rank lane derivation, root audit.

Use the original positive m,u,v and objective
 Phi=s H(m)+E_m log(uv)-xi log y,
where y=1/p is the actual winning sparse radius (including the atom maximum if part of the original radius), on a strict sparse branch. Let active row/atom indicators be theta_l, so y=max_l E_m theta_l in a neighborhood. Old feasible stable/clique prices satisfy sum_I u<=1 for every actual stable I, sum_K v<=1 for every actual clique K. Define linear spaces in L2(m):
 U={f: sum_{x in I} u_x f_x=0 for every tight actual stable I};
 V={g: sum_{x in K} v_x g_x=0 for every tight actual clique K};
 R={r: E_m r=0 and E_m(theta_l r)=c(r) is common to all active l}.
These are spaces on the entire original support, not on a surrogate graph. Price first-order stationarity gives E_m f=E_m g=0 on U,V (both perturbation signs feasible).

For r in R, f in U, g in V, set m'=m(1+e r), u'=u(1+e f), v'=v(1+e g). For sufficiently small positive or negative e, all coordinates remain positive, normalization holds, every old active constraint remains tight, every inactive constraint retains its strictly positive finite slack. On the strict branch radius is exactly y+e c(r), again for both signs. The second derivative at zero must be nonpositive:
 -s ||r||^2 +2 <r,f+g>-||f||^2-||g||^2 +xi p^2 c(r)^2 <=0.
Choose f=P_U r and g=P_V r. Hence the exact original curvature restriction
 ||P_U r||^2+||P_V r||^2+xi p^2 c(r)^2 <=s ||r||^2.
In particular, for s<1 no nonzero r lies in R intersect U or R intersect V. For any d-dimensional mean-zero subspace of actual phase redistributions, the restrictions of the tight stable profiles together with the active row-difference profiles must span d dimensions; independently the clique profiles and row differences must span d. This follows by rank-nullity; otherwise their common kernel supplies the forbidden r. No arbitrary lower bound on cell mass is required, but the existence of a nonzero common null direction is not automatic: actual exterior tight packets and actual active rows may distinguish every phase. This is the exact limitation.

## Finite version
Let |f|<=1, E_m f=0, 0<e<=1/2, m'=m(1+e f). For any selected subset of r0=1 or 2 price signs w in {u,v}, let A_w=max(0,max actual compatible I sum_{x in I} w_x f_x), and w'=w(1+e f)/(1+e A_w). Every actual compatible constraint is feasible: original sum<=1, perturbation increase <=e A_w. Leave other price unchanged. Let theta be a genuine old active-row mixture witnessing original Euler stationarity on the chosen sparse branch; equivalently the old gradient for m plus xi p theta is constant. The exact full score difference is
 Phi(m',u',v')-Phi(m,u,v)
 =(r0-s)D(m'||m)-sum_selected log(1+e A_w)-xi[log(p y')-e p E_m(theta f)].
Here y' is the genuine new radius in the chosen branch; for the full winning radius one may use the chosen branch's upper bound (which only weakens gain). This identity follows from s(H(m')-H(m))+E_(m'-m)log(uv)=-sD(m'||m)+xi p E_(m'-m)theta by Euler; each renormalized price contributes exactly D(m'||m)-log(1+e A_w).
If y'<=y+e A_R for an actual upper bound on row increase, a sufficient strict contradiction is
 (r0-s)D(m'||m)>e sum_selected A_w+xi e p(A_R-E_m(theta f)).
The entropy lower bound D>=e^2 E_m f^2/3 follows from the second derivative 1/(1+z)>=2/3 of (1+z)log(1+z) for |z|<=1/2 and E_m f=0. This test is valid globally, even for overlapping phase constraints, provided the actual maxima are evaluated once rather than charged independently. It gives a quantitative target for the CP14 phase-switch obstruction.

## Exact additive partition case
If actual partition P_j covers the entire original support and sum_j alpha_u(P_j)=1 (weighted stable capacity), rescaling u inside each cell by r_j/alpha_u(P_j) for any positive normalized r is feasible, since actual stable mass in a cell is at most its capacity. Fixed-prior price optimality then implies alpha_u(P_j)=m(P_j) by maximizing sum_j m(P_j)log(r_j/alpha_j). For any new phase law r' of bounded multiplier, keep within-cell priors and perform that price rescaling. The exact formula above with r0=1 (or its arbitrary positive multiplier version) gives a gain at least (1-s)D(r'||m_phase)-xi[log max_j(r'_j/m_j)+1], using radius max multiplier and Euler E_(m'-m)theta>=-y. If the partition has a union of mass in [1/4,3/4], doubling the odds of that union gives bounded multiplier and a KL gain bounded below by an absolute positive constant; contradiction for small s,xi. This assumes coverage of the original owner. For a proper carrier the exterior must be paid; extending a phase price tilt by a negative exterior direction incurs its original mass. Do not silently use the whole-owner conclusion for a narrow phase family.

**Audit:** finite support guarantees simultaneous inactive slack, the second derivative includes the positive radius curvature, both original rank signs are handled, no edges changed. Remaining gap: extract the tangent or finite tilt from every aperiodic physical failure. Current two-bank and conditional history constraints need not force a common null direction. 
