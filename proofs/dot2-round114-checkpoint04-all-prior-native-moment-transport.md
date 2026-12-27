# R114 CP04 — original arbitrary-age and arbitrary-prior native moment transport

Entropy lane result, coordinator checked; independent audit requested. Uses R35 (3), no bounded-width assumption or transfer from LOGCARD. Source CP110.3 flat actual compatible witness principle (the proof below is self-contained).

Let w=u for stable packets and w=v for clique packets. "Conflict" means red for stable and blue for clique, augmented with equality. For any actual saturated w-packet I of total one, any probability rho on original physical labels, and any r with t=s+xi<r<1, there is a real probability law F(y,q), q in I, satisfying:
* source marginal exactly rho (even singular or arbitrarily ancient);
* support only actual conflict-or-equal pairs;
* native arc cap F(y,q)<=rho_y w_q/max(w_y,w_q);
* for every actual q in I,
  sum_{y:rho_y>0} (m_y/rho_y)^r F(y,q) <= C_r w_q,
  C_r=e^xi(1-t/r)^(-r).

Proof. For f>=0, let A(f) be the maximum actual compatible witness weight sum w_y f_y. Original hereditary (3) and global sparse radius imply each sign's rank on B is at least e^-xi m(B)^t (since the other rank <=1 and conditional y<=1/(p m(B)) except for the harmless atom bound). Hence m{f>=h}<=min(1,(e^xi A(f)/h)^(1/t)). Integrating the tail, for 1/r<1/t,
 (sum_y m_y f_y^(1/r))^r <= e^xi A(f) (1-t/r)^(-r).
Hölder gives sum_y m_y^r rho_y^(1-r) f_y <= C_r A(f). Finite separation of the downward-closed convex hull of true compatible witness incidence vectors weighted by w gives a real random compatible set S with expected actual weighted inclusion h_y=C_r^-1 m_y^r rho_y^(1-r). Indeed the nonnegative separating functionals are exactly those just bounded; exact equality can be obtained by independent thinning of any coordinatewise dominating law. Zero rho coordinates contribute zero.

For every such S, the exact old conflict-or-equal Hall law F_S from S to I has row w_y on S and columns <=w_q: for any A subset S, A union (I minus its closed conflict neighbors) is a literal compatible set, so old rank implies w(N_I[A])>=w(A). Each actual edge of the flow has F_S(y,q)<=min(w_y,w_q)1_{y in S}. Average over S obtaining G, row h_y and columns <=w_q. On positive rho_y multiply row y by rho_y/h_y, and set other rows zero. This yields F with all advertised properties: the per-arc bound follows from G(y,q)<=h_y min(w_y,w_q)/w_y, while (m_y/rho_y)^r *rho_y/h_y=C_r identically. No conditional independence of previously pinned roots is inferred.

In particular if rho_y<=L m_y^(1-Bs), the weighted column bound strengthens to
sum_y m_y^(rBs) F(y,q)<=C_r L^r w_q.
For r=2t (<1 eventually), the native old source-correlated target-age exponent is O(st) rather than O(s); no polynomial cutoff on the minimum atom. This is a true arbitrary-prior column statement, not an ordinary unconditional marginal cap. If rho=m conditioned on an actual mass-d stock, the ordinary column cap is C_r d^-r w_q; optimize r down to t only while retaining the explicit factor C_r.

## Cold-source exact sharpening, using actual flat compatible selection
For rho=m|T/d with d=m(T)>0, every q-column can be capped by w_q/gamma exactly while retaining F<=rho_y w_q/maxw, where gamma=(1-t)e^-xi d^t. (This follows also from the preceding moment theorem with r near t, but the stated constant is sharper.) For every actual B subset T, the same tail-integral proof at r=1 for f>=0 supported B gives weighted inclusions gamma_B m_y/m(B) in an actual compatible set S, gamma_B=(1-t)e^-xi m(B)^t. For K subset I merge S with I minus K and delete the cheaper endpoint on every actual conflict (including equal label as duplicate). Old budget <=1 gives
sum_{y in B,q in I minus K,conflict} m_y w_q/max(w_y,w_q) >= m(B) (1-w(K)/gamma_B).
Here the expectation of deletion cost is bounded by the sum of cheaper-endpoint charges, since each S occurrence has probability gamma_B m_y/[m(B)w_y]. Since m(B)/(d gamma_B)<=1/gamma, all cuts in the source/arc/column capped finite max-flow network have capacity >=1. This proves the claimed exact source probability native law.

## What this solves and what it does not
Every single actual history with arbitrary conditional source prior can use this transport into each specified saturated packet without changing the prior, retaining the exact native arc and explicit moment cap. Several independent conditional attachments can be formed on the same actual source label, but no prescribed receiver-receiver sign follows. Actual equality must be removed if distinct vertices are required. To use moment caps after many conditioning steps, explicitly integrate over actual row prior, not product of assumed marginals. General pinned mixed cycle and fixed cofiber target are still open: no guarantee of required contact in an arbitrary subset of a saturated packet, or of same target contact from multiple already coupled roots.
