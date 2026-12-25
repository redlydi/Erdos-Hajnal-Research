# R77 CP02 — diffuse exact per-physical-port synchronization

Original R35, R76 CP17 exact per-port LP/Ferrers invoice, R77 CP01 active Hall. Heads Dot1 b91313e, Dot3 396be03, Dot2 723fa62, Astra d4c0d12, Grok 02608ab. Glue agent's capacity extension verified below. This strengthens the exact physical pair interface; no prescribed-bank positivity claim.

## Statement
Fix 0<=A<a<1, d>0 with d<(1-a)/2 and choose a+d<kappa<1. Let U old mass r>=p^-A, arbitrary actual partition C_i into <=p^B cells with q_i<=1/p. Then for fixed sufficiently large point-cap exponent D there exist simultaneous true symmetric red/blue laws gamma^c on real cross-cell pairs, common physical port loads
 b_{x,j}=sum_{y in C_j}gamma^red_xy=sum_{y in C_j}gamma^blue_xy,
 total row <=m_x, actual cap gamma^c_xy<=p^D m_x m_y/max(w_c(x),w_c(y)),
 AND NEW diffuse port cap b_{x,j}<=Lambda m_x q_j, Lambda=p^kappa,
with each common total directed mass >r-p^-a. All parameters fixed before p large. In particular kappa may be arbitrarily small when a,d chosen sufficiently small; it need not exceed 1/4. No minimum atom/cell floor.

## Residual LP / actual separator
Maximize total mass with these constraints. If deficit>=p^-a let W physical labels with common row slack>0, m(W)=R>=p^-a. Work on pairs xy in distinct residual cells W_i,W_j such that BOTH physical ports (x,j),(y,i) have strict capacity slack. Among these pairs consider point-cap-unsaturated true red or blue arcs. As R76 CP17, intersecting convex hulls of their real per-port incidence vectors gives exact common positive augmentation, scaled to preserve all vertex, port, and point strict slacks (finitely many). Thus strict affine separator h_{x,j}+h_{y,i}, giving nominal threshold/Ferrers bit on each pair of residual cells, with all true wrong-bit pairs satisfying both-port-slack saturated at point cap. Their actual two-sign native mismatch area <=2p^-D. One empty family handled constant separator as before. No restriction on NOMINAL vs actual bits when a physical port is saturated.

## Modify actual Ferrers packet cleaning
Use actual local stable floor packets on W_i, activate independently L m(W_i), L=p^d/R. L/p<=p^{d+a-1}=o(1); set epsilon=(pR)^(-1/2). At each selected x, delete x whenever any other active target j has its physical port (x,j) saturated. Since total b_x<=m_x and saturation b_xj=Lambda m_x q_j, sum of ORIGINAL q_j over its saturated ports <=1/Lambda, and sum of residual m(W_j) no larger. Conditional loss <=L/Lambda<=p^{d+a-kappa}=o(1).

For each unordered pair of cells choose orientation i->j and consider only source rows x with unsaturated port (x,j); sort those actual physical labels by the threshold matrix h. If their total mass <epsilon m(W_i), delete ALL such source labels whenever j activated. Otherwise use threshold crossing top prefix T_minus of mass <epsilon m(W_i), T_plus including crossing atom of mass >=epsilon m(W_i). Source deletion on T_minus; target y with its port (y,i) unsaturated deleted if nominal-red to all T_plus. Every nominal red pair with both ports unsaturated is removed. (If some source port saturated it is removed already.) Every row pair used to estimate target complete-to-top mismatch has both ports unsaturated, so measured true wrong area is the saturated-error bound above. No hidden charge of uncontrolled saturated-port bits.

Exactly CP17: mean first-top deletion field divided by R <=L epsilon R, good-target field <=2L/(epsilon p), both O(p^{d-(1-a)/2})=o(1). Bad-target ordinary mismatch field /R<=2L Delta/(epsilon R)<=poly(p)Delta (D large). Extra saturated-port field uniformly o(1). Markov leaves all but o(R) good physical labels with actual conditional mask survival >=1/2. Remaining actual red conflicts are true wrong-bit pairs with both ports unsaturated; delete cheaper old-u endpoints, expected weighted loss <=4 L² Delta=o(R). Mix actual survivors with old saturated witness weight baseline 1-R/4; CP17 original Jensen comparison gives strict income R[d logp-O(1)-t(B+a)logp-o(logp)]>0. Contradiction.

## Consequence: MANY actual mixed target ports from SAME source
Except for physical mass <=2p^-a, common row b_x>=m_x/2. For each such x, number of actual target cells with positive common load is >= (m_x/2)/(Lambda m_x/p)=p/(2Lambda). Each such target port has BOTH signs incident to SAME x, not separate source witnesses; all positive target labels/negative target labels physically distinct. This is free-choice target collection, not specified D or entire actual H.

More quantitative: if a union of target banks has old mass Q, any x has common port mass into it <=Lambda m_x Q. Thus forbidding all but a small total target mass <1/(4Lambda) is impossible for a retained x. This rules out confinement to any fixed polynomially small list of tiny banks. If actual pure wrong-sign relative-module interfaces forbid common signed flux (as R76 CP01), then their complement among ALL targets must have total parent mass >=1/(2Lambda). Need force this escaped collection into the prescribed history, or pay its actual profile entropy; still open.

Exact CP13 cycle countermodel can have diffuse balanced per-bank flows too (see forthcoming audit); it fails full original hard optimizer but demonstrates diffuse per-port equality alone does not force any multiway cycle. No complete cyclic proof.
