# R152 CP01 — Nonlinear active-row excess on a genuinely dark physical phase

**PROVED on original R35; strict overlap still open.** Baseline Dot-1 00ea8384996ccfbc3aa80aeeedf747304a640d47; Dot-3 b67380402b441267bae9cf7ccad89e4a2bd3052a, Dot-2 525a3c4e28bb4f3ab82fbf4f625e2a852a7f54ee, Astra main 5fc24a5cfca968db4c0cf05554d88ad79b26578a, Astra63 persistent SO 74ba00d65f28580781cb6f44b5d39b88fbf8c099, NRW 8aee4b3454f5ea0ae5fc99d4a0eb642fa50858fa.

This strengthens the R83 linear active-field simulation in the large activity/mass discrepancy regime. No reference change beyond actual original prior variation, no LOGCARD. Useful for the three-part cold target partition (R128): a macroscopically dark phase cannot be invisible even to all almost-active centers. Does not assert those centers belong to either original marker bank.

## Claim
Write r=p theta, pi=r m and t=s+xi<=2xi, pM<1/4. Fix any actual F, a=m(F), b=pi(F), h=1_F-a; put d0=b-a. Suppose d0 !=0 and s a(1-a)<=xi d0^2/8. For any 0<tau<=1/4 let ell=tau d0. There are actual centers A of ordinary mass at least c tau^4 d0^4, with a universal positive c, such that EVERY v in A satisfies

  p m(N(v) intersect F)> b+tau d0^2/16,
  p m(N(v)) >= 1-3 tau.

In particular F with a constant positive mass, b=o(1) satisfies the premise for lambda->0, and a center law of ordinary density O(tau^-4 a^-4) sees F with relative native rate at least tau a^2/16. The exact numerical J or pinned-source ownership is NOT inferred.

## Proof
Take the actual prior m'=m(1+tau h). E_m' r=1+ell; D(m'||m)<=tau^2 a(1-a). Let A comprise the actual centers for which p m'(N(v))>1+ell+ell^2/16=:R. Atom rows are smaller than R under pM<1/4. If A is empty use full-support comparison, otherwise delete A physically and renormalize m' on its complement (unless m(A)>=1/10, already enough). Write f=m(A), z=m'(A) <=5f/4, q=sum_A m'_v r_v <=5 pi(A)/4. For f<1/10, z<1/8. The true sparse radius on the retained support obeys p y<=R/(1-z); no lower bound on opposite radius needed. The activity term is exactly 1-E_rho r=-(ell+z-q)/(1-z). Since |log(1+tau h)|<=1/3, the conditional KL identity gives D(rho||m)<=D(m'||m)+4z. Also -log(1-z)-z/(1-z)<=0. Therefore the original comparison budget (2), dropping -eta on proper support, is at most

 s tau^2 a(1-a)+xi[log R-ell]+4s z+xi(|ell|z+q)/(1-z).

For |ell|<=1/4, log(1+ell+ell^2/16)-ell <=-ell^2/4. For example set x=ell+ell^2/16, |x|<=17/64, and log(1+x)<=x-x^2/[2(1+|x|)] (integrate t/(1+t) for x>=0; for x<0 use the stronger x^2/2). Using |x|>=63|ell|/64 yields coefficient greater than 1/4 after subtracting ell^2/16. By the premise the first two terms are <=-xi ell^2/8. The last terms are bounded by 10t f(1+log(1/f)), using the established R35 deletion invoice xi pi(A)<=t f(1+log(1/f)). Since  f(1+log(1/f))<=2 sqrt(f), if sqrt(f)<ell^2/320, the budget is strictly negative. This contradicts (2) at zero price perturbation, which requires B>=-log alpha(T)omega(T)>=0. Empty A gives the same contradiction via full comparison. Thus one may take c=1/102400.

Finally set d_v=p m(N(v)), c_v=p m(N(v) intersect F). By definition (1-tau a)d_v+tau c_v>1+tau(b-a)+ell^2/16. Since d_v<=1, c_v>b+tau d0^2/16. Also m'<= (1+tau)m and R>=1-tau, so d_v> (1-tau)/(1+tau)>=1-2tau (the claimed 1-3tau is weaker). All statements are original physical row statements.

## Application and unresolved step
On a cold target phase F of constant ordinary width and very low original activity, this forces an ordinary-funded genuine nearactive-center-to-F positive seam even when the exact original active law misses F. This extra receipt does not assume a rank income Kp^-Ls or a comparable age. The issue is that the high centers are not automatically original A/B-private or on the correct original history; even a direct receipt to F cannot be paid twice or relabeled as the missing private arm. Need localize the curvature certificate to one required source (or make its foreign centers produce an actual original-score violation). R83's existing linear theorem alone yields only threshold b minus an error; the nonlinear positive excess is the improvement here.
