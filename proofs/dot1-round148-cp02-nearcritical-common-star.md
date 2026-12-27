# R148 CP02 — local nearcriticality pays ALL prescribed wings at one actual old-price receiver

**PROVED conditional multi-arm activation, not full SO.** Parent 256303b97714ce18edc7d941e976d7bca56a81a3. Dot3 R294 CP01 c7a9a80cb23ce2e9ee5aa175c88df69ba5d28dce, latest R294 CP06 b8e42b5376d1ed3b2bc201e57a7b13ed739cb968 (actual proofs CP04–06 read). Dot2 525a3c4e28bb4f3ab82fbf4f625e2a852a7f54ee, Astra main 5fc24a5cfca968db4c0cf05554d88ad79b26578a CP42, Astra other heads unchanged. This improves the *joint*, not separate pair, output of R294 when its measured hypothesis can be forced.

## 1. One local comparison on the same banks

Let actual disjoint Y_1,...,Y_k,X be prescribed, their union U, and choose a reference d giving each Y_i mass ε=1/(100k), and X mass 1−kε. Let d_i=d conditional on Y_i, d_X likewise. Each arm has any specified sign; w=u for red, v for blue (consumed compatible rank). The needed local score condition is
  M_U − F_U(d) <= κ δ,
where M_U is the true maximum of original R35 score over all actual supports and feasible prices in U, F_U(d) is its fixed-prior optimum. κ>0 and δ>0 can be tiny constants depending only on k, not atom age. Optimize exactly the R294 penalized score Ψ=Φ−κ KL(ρ||d) on these physical supports. This is NOT a replacement of the full original R35 optimizer. Let w'_u,w'_v be local prices and ρ its actual probability. Then TV(ρ,d)<=sqrt(δ/2) and old price comparison E_ρ(u/w'_u), E_ρ(v/w'_v)<=1 (R294.2).
 
Put τ=s+κ+ξ and choose κ and eventually s,ξ small so τ <=1/[1000k(2+ln(2/ε))]. For every actual nonempty S in local support compare to conditional ρ_S and the actual local prices normalized by the old-local rank maxima on S. The R294 Euler and comparison give
  α'(S)ω'(S) >= exp(−ξ) ρ(S)^τ.
Indeed the conditional KL=ln1/ρ(S), radius inflation <=1/ρ(S), active-field term at most ξ. Each individual rank inherits product floor by feasibility. This bound uses local optimization only; no original Euler transfer.

For r_i=ρ(Y_i)>=ε/2 and each sign independently, flat packet separation (R28(2) layer cake with exponent τ) gives an actual compatible packet on Y_i with weighted incidences b_i ρ_y/r_i, where b_i=(1−τ)e^(−ξ) r_i^τ >=1−1/(100k). Use an independent actual saturated LOCAL compatible packet of the same sign restricted to X. The original R28(16) union-removal argument on these local weights yields π_i on actual required-sign pairs with source <=ρ|Yi/r_i, col <=ρ_x/b_i, mass >=1−Δ/b_i, Δ=1−ρ(X), native cap (ρ_y/r_i)ρ_x/max(w'_y,w'_x). This is one genuine maxflow per arm. Set G_i=b_i π_i. Then G_i^X<=ρ|X, mass >=b_i−Δ, hence total deficit from ρ|X <=1−b_i. These flows are on separate true source banks and all use the SAME target prior.

## 2. Simultaneous old-price payment and common exact column

Put c=ε/(1000k), choose δ with sqrt(δ/2)<=c. Discard from all laws the actual labels at which either w'<c old w or ρ>2d. The bad ρ mass <=2c+2TV<=4c, by old-price Markov and the exact density positive-excess inequality. In each G_i the source loss <=4c/r_i<=8c/ε and target loss <=4c. After trim let g_i(x) be their actual receiving marginals. The common submeasure ℓ_x=min_i g_i(x) has mass >=ρ(X)−Σ_i[(1−b_i)+8c/ε+4c] > .9. Trim ℓ_x<d_x/10, losing <=.1. At every remaining x, all g_i(x)>=ℓ_x>=d_x/10; scale each G_i column by ℓ/g_i before joining. The genuine joint law is ℓ_x times independent CONDITIONAL donor kernels G_i(y,x)/g_i(x). The latter use exactly the same x; different physical source banks ensure distinct labels. Since local price dominates c old and retained ρ<=2d,
  ell_x <= 2d_x,
  G_i(y,x)/g_i(x) <= (160/c) d_i(y)/max(old w_y,old w_x).
This is a fixed constant rank invoice on ONE common star, not a combination of disjoint success events.

In particular, if d_i<=D_i m and d_X<=D_X m with fixed polynomial D_i,D_X, then on ℓ support every original n_i(x)=sum_{y in actual Yi of sign to x}m_y/w_y >= c/(160 D_i). Support original mass >=.8/(2D_X). Therefore the literal ORIGINAL numerical star integral obeys
  sum_{x in X} m_x product_i min(1,n_i(x))
      >= .4/D_X * product_i min(1,c/(160D_i)).
For fixed (a,b), take Y_i=W_10,W_01,W_11 and X literal 00; the result pays EXACT original J(a,b) with all necessary signs, not generic AP. If such a measured reference exists on an event of actual original R probability p^-C, averaging gives poly E_R J, with no transfer of original q history beyond the intended actual Q-wing donor. Stronger prescribed q0=q requires a separate attachment. If priors are only native rather than ordinary, the result instead gives an all-face AP star with extra fixed inverse; cannot claim numerical J.

## 3. What the full original optimizer actually forces, and the gap

Original feasible old-price trial at d gives exact lower
 F_U(d)>=η−s KL(d||m)−ξ ln(p y_U(d))+ξ(pE_dθ−1).
For d<=D m, both KL and ln(p y_U(d)) <=ln D, since actual sparse radius rows and atoms scale by D. Thus sufficient absolute deficit <=ξ+(s+ξ)ln D (M_U≤η, and M_U=0 if proper). For ordinary aggregate donor priors dominated K^-C m with true retained shares K^O(1), D<=K^-C' and this deficit tends to zero when ξ² ln p=o(1). This conditional moderate regime supports the multi-arm method, but actual fixed W_10/W_01 may have ancient ordinary widths MUCH smaller than K^C. Nor does ordinary aggregate donor density imply ordinary conditional d_i given the original markers. The pure-code aggregate star can attach donor histories, but then foreign guards and transfers still need proof. One cannot infer same-marker private laws from the local common column alone.

Dot3 R294e's cold cut entropy penalty is relative, even on ancient supports; a genuine physical cold refinement tree could force this nearcriticality or a strict contradiction. Current private/Qhot phases only cold to external donor stocks; not shown to form such a tree. Dot3 R294f simultaneously resets unequal-age banks on actual weak pair support, with separate price constraints, but does not produce common local budget (used here). **Remaining unconditional step:** force the measured nearcritical reference with old ordinary literal-wing priors on the same original history, or close by actual cold tree / transfer contradiction. No full SO or EH claim.