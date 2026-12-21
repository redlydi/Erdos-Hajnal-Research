# Round 36 — improved source income via quantitative weighted Rödl and target coverage

**PROVEN improvement, NOT universal low-income closure.** Independent MAX income and audit workers derived these results; root checked the quantitative Rödl input and the actual fractional-support score comparison.

## 1. Parameters that rule out an automatic scalar income gate

Use Astra35 §1 and Dot2 round23 §4. Put P=log p, lambda=s/xi and U=log(1/lambda). In any bad fixed hereditary class the minimum-order entropy normalization has
    lambda P >= c_H log P
eventually, by the weighted quantitative Rödl comparison in round23 §4. Hence P>=c'_H lambda^(-1) U. This is a lower bound, NOT an upper bound on p.

For example one may legally choose xi down to zero, s=xi^3, lambda=xi^2, t=s+xi (with the original r=qs, zeta=qxi, q=xi^(-1/2)). Conditional on a bad class, on its resulting original owners,
    b_L=(1-s)e^-xi p^(-xi-Ls)
       <= exp(-c_H'' xi^(-1)log(1/xi))=o(t^j)
for every fixed L and j. Therefore a proof restricted to b_L>=2t at arbitrary normalizer scales does not cover the given bad-class reduction. This is not a genuine counterexample to EH, and it does not bound actual optimized-source income above by b_L.

## 2. Uniform improved income theorem (RI)

Use [Bucić–Nguyen–Scott–Seymour, Induced subgraph density I, Theorem 1.8](https://arxiv.org/html/2301.10147v3#S1), in natural logs: for fixed forbidden graph H there is C>=1 so that if eps=e^-h, h large, delta=exp(-C h²/log h), then fewer than (delta N)^|H| induced copies in a graph of size N guarantee a stock of size at least delta N with one sign edge density <=eps. We need the few-copy form for rational weighted clones, not merely the H-free form on clones.

Let kappa=1/(16C), h=kappa lambda^(-1)log(1/lambda), Delta=xi h-s C h²/log h. For every fixed L and every probability sigma<=p^L mu on actual labels there is a real stable packet with exact OLD weighted inclusion b~_L sigma, and a real clique packet with exact old inclusion b~_L sigma, where
    b~_L=(1-2s) exp[-(1+log4)xi-s log2] p^(-xi-Ls) exp(Delta),
    Delta >= (kappa/2)(xi²/s)log(xi/s)                  (RI1)
for sufficiently late owners. The two packets use the same old weights, not a local replacement optimizer. Exact packet existence does not imply a common choice of several source arms.

Proof. Fix real T of original mass w>=exp(-P/(2s)); the conditional maximum atom is at most M/w<=exp[-(1/2-o(1))P/s]. The lower bound in §1 implies h²/log h=O_H(xi P/s)=o(P/s). Consequently max atom is o(delta^|H|) and max atom/delta=o(eps).

Approximate mu_T rationally and take a large equal-clone blowup of the real graph, with actual cross bits and independent clones within each fiber. Any induced H there must use at least two copies of one original label (since the original graph is H-free). Thus the fraction of labelled |H|-tuples inducing H is <=binom(|H|,2)(max atom+o(1))<<delta^|H|. Apply the quoted theorem. The clone stock induces a fractional submeasure of mu_T of mass >=delta; pass to a limit of such fractional stocks, possible by finite compactness. Its conditional average open degree in one sign is <=eps (ignore same-label clone pairs, which can only lower this average). Remove original labels whose conditional open degree exceeds 2eps, losing at most half its mass. The retained fractional original submeasure has mass >=delta/2 relative to mu_T and normalized open degree <=4eps in that sign; its largest atom is <=2(M/w)/delta<eps. It is not asserted to be an induced stock of this width with the original conditional measure.

Use the actual support S subset T and its just-constructed normalized fractional prior rho. It obeys rho<=2mu/(w delta), D(rho||mu)<=log(2/(w delta)), and y_S(rho)<=4eps. Original feasible weights restricted to S give full score comparison (2), even if S=V by dropping eta in that case. Discard favorable active terms to get
    alpha(T)omega(T)>=e^-xi (w delta/2)^s (4p eps)^(-xi)
                    = c0 w^s,
    c0=exp[-(1+log4)xi-s log2] p^-xi exp(Delta).
With sigma<=p^L mu, alpha(T),omega(T)>=c0 p^-Ls sigma(T)^s>=c0 p^-Ls sigma(T)^(2s).

For w<exp(-P/(2s)), sigma(T)^s<=exp[-P/2+LsP]<=exp(-P/3), while Delta=O_H(xi P)=o(P). The old floor K w^s thus still implies alpha(T),omega(T)>=c0 p^-Ls sigma(T)^(2s). Both signs therefore satisfy this estimate on every subset T. For a nonnegative test-price f, the support function of the actual weighted stable incidence polytope is at least c0 p^-Ls sup_{0<r<=1} r^(2s) f*(r), where f* is its decreasing sigma-quantile. Integrate r^(-2s) on [0,1] and use separation of the downward-closed witness polytope. This proves it contains the vector b~_L sigma. Random thinning yields exact old weighted inclusion; the clique proof is identical. Finally log h=(1+o(1))log(1/lambda), so the explicit kappa yields (RI1).

The original Round35 packet lower bound can be replaced by b~_L wherever that bound is the only used income hypothesis (including cut restrictions, with the appropriate L). This closes the additional regime b~_L>=2t for three broad true sources, and the refined exponent range in the one-thin extraction using the same trace rectangles. For example (xi+Ls)P < log(1/t)+Delta-O(1) suffices with a fixed sufficiently large constant in O(1). The residual regime P arbitrarily larger than this estimate remains possible at the parameter level.

## 3. Maximal actual target allocation, with explicit uncovered mass (TC)

Run Round35 Theorem2 greedy common target allocation all the way to exhaustion, not just until W reaches p^-gamma. Keep the same caps and final source normalization. Let z=mu(W union D0^c) and g=(1-e*) K p^-Ls - e*² (or replace the source floor Kp^-Ls by the improved bound from §2 applied to source trims, with actual mass and exponent). If z<1, (11) remains true for each nonempty failed class: total lost supply was <=l*, independent of z. The proof of (12) also remains valid, because the exact entropy cost of the remainder was H_bin(z)/(1-z); no small-z approximation needed. The condition G_E>=g for every failed part gives
    g/t-log k <= H_bin(z)/(1-z) <= 1+log(1/(1-z)).
Hence
    mu(D0 minus W) <= min(1, e k exp(-g/t)).            (TC1)
This is a genuine common target, with all original supplies and edge caps from (10), not a union of separately available targets. When g/t >= (A+1)log p it is near-full up to O(p^-A+p^-c+2/p), useful for subsequent actual private-return kernels. It does not resolve small g/t.

## 4. Audit boundary

No new BK/Rödl theorem is claimed. RI uses the published few-induced-copies theorem with explicit collision budget and a fractional prior only inside the actual score comparison. It does not assume the weighted cloned graph is H-free or keep mass after rounding without proof. TC keeps the full remainder entropy instead of assuming it is tiny. Neither result gives the unconditional strict-overlap theorem for prescribed banks or arbitrary overlap profiles.
