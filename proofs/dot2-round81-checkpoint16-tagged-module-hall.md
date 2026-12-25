# R81 CP16 — same-history overlapping tagged mixed-tester Hall

PARTIAL. Builds on CP09/12/13 and exact original R35 LOG comparison. This result avoids summing duplicate history masses. It is an actual mixed-tester transport, not prescribed-bank direct sign.

Let finite actual tag law q_i, conditional actual root prior nu_i on A_i, m(A_i)<=1/p, with sum_i q_i nu_i<=m and nu_i(x)<=p^A m_x^(1-gs). Tag total mass <=1. Refine each nu_i by density bins C_ik={e^k<=nu_i(x)/m_x<e^(k+1)}. Retain bins with k>=-B log p and nu_i(C_ik)>=p^-C e^-max(k,0). Discarded first mass <=e p^-B per tag via old m; second <=p^-C[O(B log p)+1/(1-e^-1)] per tag by summing geometric positive side. Let q_ik=q_i nu_i(C_ik), actual nu_ik=nu_i conditioned on C_ik. Then the mixture remains <=m, and each nu_ik is comparable to m conditioned on C_ik within factor e. Pointwise
nu_ik(x)<= e p^(2A+C) m_x^(1-2gs)
using e^k<=p^A m_x^-gs and the retained denominator. In the hard original singleton-floor regime the bound on M guarantees all retained cells satisfy log(m(C)/max m_x)>= (A0+1+B0)xi/s², where A0 and B0 are CP13's local debt and strong diffuseness margins. Alternatively impose the explicit numerical parameter check
-log(e² p^(2A+C) M^(1-2gs)) >= (A0+1+B0)xi/s².
This is a numerical consequence to check, not an assumption of compatibility.

Fix ANY subfamily F of refined history tags, and D_F of real testers outside and genuinely mixed to at least one selected C. Residual cells after deleting D_F are actual modules, overlaps allowed. Call a residual qualifying if m(C\D_F)>=epsilon0 m(C), epsilon0=exp(-xi/s²). Nonqualifying tags retain at most e epsilon0 of their own conditional probability. The union W of qualifying residual modules therefore obeys
W >= (1-e epsilon0) sum_{tag in F}q_tag - m(D_F):
the actual root mixture is <=m, so overlapping histories are counted at most once in old mass. All qualifying residuals satisfy CP13's strong diffuseness. Its union payment yields
(1-e epsilon0) sum_{tag in F} q_tag <= sum_{y in D_F} sigma_y,
sigma_y=m_y+(lambda m_y+pi_y)/a.
If W=0, use the displayed union lower bound directly. Weighted Hall gives one simultaneous law q(tag,y), with exact row demands (1-e epsilon0)q_tag and column bound sigma, on actual mixed tester incidences. Preserve original tag and density bin; then draw x from nu_tag. Its original root marginal is (1-e epsilon0) times the retained original mixture. The actual point projection summed over tags obeys
P(x,y)<=sigma_y sup_tag nu_tag(x),
an atom-power bound by CP12 Euler estimate for sigma and above cap for nu_tag; no factor equal to number of tags. This is exact aggregate old-price feasibility, not independent per-tag optimization.

Caveat: y lies outside the refined cell C, but may be inside the original A_i\C. Mixedness to C implies actual mixedness to A_i; exterior-to-A_i and the availability of two thick private sign wings are not established. Therefore this does not produce a joint pinned history placement. The quantified loss from tag refinement is polynomial and independent of age floor; the numerical hard singleton check and original rank debt are necessary inputs.

Dependencies: R81 CP09, CP12, CP13 (read proofs), Dot-1 R93 CP05 local debt, Astra original R35. No LOGCARD transfer. 
