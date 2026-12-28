# R312 — activation-sensitive direct two-bank width from the exact original score debts

**PROVEN.** A new nonlinear gap test for the EXACT prescribed two-bank sign flow, both signs, retaining original active-row receipts separately. It strengthens the entropy-gap test of R310c on some highly unbalanced / narrow banks and removes the need to bound the debt on every possible mincut-trimmed prior when the original age scale is controlled. The missing implication is that arbitrary fixed banks must satisfy the gap (not proved).

## 1. Exact original debt and local old packet income

Use original R35 §1, fixed actual old graph V, original m,u,v, eta>0, K=e^-xi p^-xi, old t_z=u_z v_z>=K m_z^s, t=s+xi, actual y=1/p in original sparse orientation. Exact original Euler mixture theta in [0,1] and pi_z=p m_z theta_z a probability. All actual nonempty proper induced supports have nonpositive score at every feasible trial prior/price vector. Write for a proper bank T and actual prior rho on it
    B_T(rho) = s D_KL(rho||m)+xi ln(p y_T(rho)) +xi(1-p E_rho theta)-eta .
By the exact original Euler identity B_T=-LOG(T,rho;old u,v) (R35 formula (2)). It is nonnegative, since the old restricted prices are feasible. For original conditional rho=m|T/m(T), write b=m(T), then B_T<=t ln(1/b)+xi because y_T<=y/b and pi(T)>=0. More importantly the exact positive receipts pi(T)/b and true local y_T are retained; they are not replaced with the coarse bound unless explicitly requested.

Fix the desired literal sign e across two disjoint physical banks A,B. Choose c=u for desired EDGE, c=v for desired NONEDGE (homogeneous packet of the opposite sign). On each actual bank at its actual prior optimize locally the feasible selected-rank prices d. Their log gain G_T=E_rho ln(d/c) lies in [0,B_T] by proper comparison with the other old rank fixed. The local actual saturated packet law has inclusion rho_x/d_x; the old-to-local ratio r_x=c_x/d_x obeys E_rho r<=1 by first variation. At 0<zeta<1/e_math remove from packet the bad labels r_x>1/zeta. Their rho mass e_T<=zeta. Good inclusion <=rho_x/(zeta K m_x^s). Its expected old rank income is R_T=E_rho[r 1_good].

Conditional Jensen on bad labels gives E_rho[1_bad ln r]<=e_T ln(1/e_T)<=zeta ln(1/zeta). Thus E_good ln r>= -B_T-zeta ln(1/zeta), and Jensen on the good labels implies
    R_T >= (1-zeta) exp[(-B_T-zeta ln(1/zeta))/(1-zeta)].
This lower bound is valid because the function (1-e) exp[-(B_T+zeta ln1/zeta)/(1-e)] decreases in e, and e<=zeta. In particular for every B_T>=0, uniformly even when it is arbitrarily huge,
    R_T >= exp(-B_T)- 2 zeta - zeta ln(1/zeta).              (312.1)
Indeed e^-B_Bound B_Bound<=1/e_math and exp(-v)>=1-v give loss <=zeta(1+1/e_math)+zeta ln1/zeta after multiplying 1-zeta. No pointwise lower mass of any particular local packet is presumed.

## 2. Simultaneous two-bank old-rank invoice

Take independently the two local good packets. Delete actual e-conflicts across the banks to obtain one actual homogeneous set (old rank c<=1). An actual bad pair costs at most one unit old rank (one endpoint deletion, union of deleted labels charged once). If sigma,tau are the actual respective local priors with
    sigma_x<=D0 m_x^(1-B0 s), tau_y<=D0 m_y^(1-B0 s), D0>=1,B0>=0,
then the expected total conflict count is bounded by
    E0 = D0^2/(zeta^2 K^2) * Q
with Q the full arc area sum over ALL actual e pairs of (m_x m_y)^(1-(B0+1)s). Hence R_A+R_B<=1+E0. Combining (312.1) gives the exact nonlinear necessary cold-cut condition
    exp(-B_A(sigma))+exp(-B_B(tau))
       <=1 + E0 +4 zeta+2 zeta ln(1/zeta).                   (312.2)
The two debts are separate original actual quantities; no general exterior entropy averaging, no purely symbolic pair mask and no transfer to a different owner. This proof uses genuine packet draws only to estimate an actual opposite-sign homogeneous set. It does not conflate that set with a requested direct contact.

For exact normalized original unaries use D0 formally =max(1/a,1/b), B0=0, or the sharper prefactor E0=Q/(a b zeta^2 K^2), since sigma_x=m_x/a, tau_y=m_y/b. In particular the crude bound B_T<=t ln1/b+xi proves the sufficient initial gap
    e^-xi (a^t+b^t)>1
for those original unaries. Using actual B_T including pi(T)/b and local y_T can be strictly stronger. This test is especially useful for unequal widths: it does not require the entropy gap in R310c to be positive.

## 3. Exact stability under actual residual prior restrictions

For the ordinary normalized original prior on a bank A, remove any labels of relative mass <=delta<=1/2, let A' survive. Then a'>=(1-delta)a, y_A'<=y_A/(1-delta), E_{m|A'}theta>=E_{m|A}theta-delta/(1-delta) (all theta in [0,1]). Consequently
    B_A'(m|A')<= B_A(m|A)+2(t+xi p) delta.                   (312.3)
This stability holds for arbitrarily ancient atoms (no bound on ln m_min).

For arbitrary actual supplied prior sigma on A, keep actual A' retaining >=1-delta of sigma, put sigma' its normalized restriction. Let D_A=D_KL(sigma||m), finite since m_z>0. If deleted sigma mass d<=delta, the negative part of the removed signed log density has bound
    sum_{x deleted} sigma_x ln(m_x/sigma_x) <= d ln(1/d)
by Jensen with sum_deleted m_x<=1. Conditioning identity then gives
    D_KL(sigma'||m) <= [D_A+d ln(1/d)]/(1-d)-ln(1-d).
True original radius y_A'(sigma')<=y_A(sigma)/(1-d) (both sign row caps restrict and largest atom scales), and active mean decreases by at most d/(1-d). For delta<=1/2, a convenient uniform bound is
    B_A'(sigma')<=B_A(sigma)+2[s D_A+t+xi p]delta+2s delta ln(1/delta)   (312.4)
(for delta<=1/e_math; use monotonicity of d ln1/d). This is an upper bound on the actual *same original* debt, not a transfer argument. The extra entropy term is real and must not be discarded for arbitrary ancient AP priors.

## 4. Explicit true prescribed sign flow: ordinary priors and arbitrary AP priors

Let a,b>0 actual original masses and ordinary normalized unaries. Assume exact observed gap g=exp(-B_A)+exp(-B_B)-1>0 (g<=1). Put zeta=g^2/1000. Claim the maxflow of the literal required sign, at original unary ceilings and full arc cap (m_xm_y)^(1-s), exceeds
    min{ g/[64(1+t+xi p)],   g a b zeta^2 K^2/128 }.          (312.5)
Suppose its value delta does not exceed this threshold. Actual mincut leaves original bank relative masses a'/a,b'/b>=1-delta and real legal residual arc sum Q'<=delta. From (312.3) and exp(-v)>=1-v, the sum of residual exponentials is >=1+g-4(t+xi p)delta>=1+15g/16. In (312.2), the error E0'=Q'/(a'b' zeta^2K^2)<=4delta/(a b zeta^2 K^2)<=g/32. The clipping sum 4zeta+2zeta ln1/zeta<g/8 (g<=1; use x ln1/x<=(2/e_math)sqrt x). Contradiction. The resulting signed law is on the SAME fixed physical A,B, actual e arcs, with original unary ceilings and full AP exponent. If a,b,g are polynomial lower bounds in p, this is polynomial, with no xi power lower requirement and no extra source-law assumption.

For arbitrary AP sigma,tau, with D0 polynomial, initial gap g=exp(-B_A(sigma))+exp(-B_B(tau))-1>0, let
    J0=1+t+xi p+s(D_A+D_B)+s   (>=1).
Use the same zeta and flow cap exponent 1-(B0+1)s (late positive). The literal signed flow exceeds
    delta_* = min{ (g/[256 J0])^2,   g zeta^2 K^2/(128 D0^2) }.          (312.6)
Indeed mincut at delta<=delta_* leaves sigma,tau masses >=1-delta, residual AP multiplier <=D0/(1-delta). By (312.4), total two debt increase <=4 J0 delta+4s delta ln1/delta <=4 J0 delta+4s sqrt(delta) (since x ln1/x <=sqrt x); with delta<= (g/(256 J0))^2 and s<=J0 this is <g/16, so residual exponential sum >=1+15g/16. The residual E0'<=4D0^2 delta/(zeta^2K^2)<=g/32 and clipping <g/8, contradiction. This is exact physical mincut stability using the original trial priors, not independent age-normalized replacements.

If g>=p^-C, D0<=p^C, and s(D_A+D_B)<=p^C' for fixed powers, (312.6) is polynomial even if the priors are supported on much tinier banks. In the TRUE selected original R308b/d owners, the max actual atom age is at most ln n+O(lnln n+ln p), with ln n<=O(s^-93) and ln p>=c s^-1/4 for their xi=Theta(sqrt(s)) parameter choice. Therefore ln(1/m_min)=p^o(1) and ANY actual prior has D_KL(rho||m)<=ln(1/m_min)=p^o(1) on those selected owners. Consequently (312.6) requires only the SINGLE INITIAL measured positive debt gap (and AP unary ceilings) there, not a hypothesis controlling every mincut-restricted debt. This does not claim the initial gap for every selected bank or history.

## 5. Original price gains have a global relative tail bound

For any proper bank A and ANY feasible local replacement price d for one rank, with other old rank fixed, use f=d/c. For every actual nonempty subset T of A its conditional prior m_T and the same feasible restricted d give
    E_{m_T} ln f <= B_T(m_T)
        <= t ln(1/m(T))+xi-eta-xi pi(T)/m(T).
Here the last step uses actual y_T<=y/m(T); the active-row term remains original. For T={x in A:f_x>=u0}, u0>0, this implies the exact original weighted tail
    m(T) <= exp((xi-eta)/t) u0^(-1/t).
Hence for q in (0,1/t), at conditional old prior m_A, integrating the bound min(1,a^-1 exp((xi-eta)/t)u0^-1/t) gives
    E_{m_A} f^q <= exp(q(xi-eta)) a^(-qt)/(1-qt).
This controls positive local price gains on old small cells without assuming bounded atom ages. It is not a bound on inverse ratio moments beyond E r<=1 for the local optimum, and does not by itself give a joint packet law or a debt gap.

## 6. Status

R312 provides direct same-bank legal signed width in an activation-sensitive regime, including arbitrary supplied AP unaries with one measured original debt gap on selected original owners. It does not derive exp(-B_A)+exp(-B_B)>1 from full original optimization for ALL pinned banks. In the unforced regime the two actual debts may both be large; R310d then gives paid exterior laws for ordinary polynomial banks, not necessarily a direct contact. The remaining universal NRW implication is precisely whether these failures can occur on a true original least-positive owner, or force another strict original score gain by a new mechanism.

Independent retained Astra 6.2 MAX lane independently developed and checked (312.1)-(312.5) and old gain tail; coordinator derived and checked arbitrary AP restriction stability (312.4)/(312.6) and selected-owner age application. No Lean compilation claimed. General EH remains independently kernel-refuted.
