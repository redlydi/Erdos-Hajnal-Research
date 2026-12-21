# Round 37 — all feasible repricings obey a uniform improved quantile bound

PROVEN by combining LR with the exact full-price comparison (2) of Astra35. This is a joint two-price bound, not rooted comparison.

Let W*=M exp(C_H/(s lambda)) with sufficiently large fixed C_H from LR; W* is superpolynomially small because lambda log p tends to infinity. On any actual nonempty support S (proper, or V with eta omitted), let a',b' be ANY one feasible positive stable/clique price pair, not necessarily optimizing. Put ell_i=log(a'_i b'_i/(u_i v_i)). For a real upper-level set T={i in S:ell_i>=z} and any nonempty actual U subset T, optimize the scalar normalization of the restrictions of a',b'. In (2) take f=log(a'/u), g=log(b'/v), rho=mu_U. Their two rank maxima are alpha'(U),omega'(U). Dropping favorable eta and active terms gives
    alpha'(U)omega'(U)>=K exp(z) mu(U)^s y_U^{-xi}.
All actual rank monotonicity and sign-additivity used in LR are true for a',b'. Hence LR applies verbatim with baseline K exp(z) on T, provided mu(T)>=W*. Since these weights are feasible, their rank product is <=1. Consequently
    z<=log(1/K)+s log(1/mu(T))-c_H/lambda
for mu(T)>=W*, and the bound without the last term holds for all levels by the displayed direct comparison.
For a probability rho dominated by A mu on S, the decreasing quantile of ell therefore satisfies (for 0<q<=1)
    ell*(q)<=log(1/K)+s log(A/q)-(c_H/lambda)1_{q>=A W*}.
Indeed any upper-level set of rho mass at least q has mu mass at least q/A. Finite atoms can be split only in the definition of the quantile, not as physical vertices; the whole upper-level set always has sufficient mass. Integrating gives
    E_rho ell<=log(1/K)+s log A+s-(1-min(1,A W*))c_H/lambda.
In particular for rho=mu_S this is an improved upper bound on G_S even at the optimal pair. The comparison holds for every pair jointly and does not require either price ratio uniformly large.

This provides strict global restrictions on all possible rank reoptimization. To get an actual contradiction from no apex, one still has to construct ONE true support and ONE feasible pair for which this upper bound or RP1 is violated. No such general construction is supplied by marginal incompatibility alone.
