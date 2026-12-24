# R55 — Bilateral Gibbs switch, jointly paid two-rank LP and literal splitter return

**PROVEN.** Independent variance worker, independently audited by R55 audit worker. This pays an actual short or long four-role return, no target localization. Both original ranks, one feasible trial and one prior per outcome.

Let the original hard owner (m,c,w,eta,s,xi,y=1/p,R) be as in R130. c is rank compatible with required sign e (positive clique, negative stable), w opposite. Take real disjoint required-sign matching M. 0<t≤1/36, U=4, gamma=1/(1−9t)≤4/3. Let b_i=min(w_x,w_y) for each pair i={x,y}. Independently orient every pair via a binary channel from a label Z sampled with its original conditional pair prior. For orientation source a,target b define virtual direction tau_a=b_i c_b,tau_b=−b_i c_a, zero elsewhere. Sample orientations with their induced marginals; q in each pair=m(pair) times posterior Law(Z|orientation), unchanged elsewhere. Exact cell masses and E q=m. Define
 G=E[Σ q_z log(1+t tau_z)−s D(q||m)].
This virtual target is a direction, NOT a true price or graph.
Let B0=max_i m(pair), B0≤delta/(2p), beta=exp(−delta²/(16p B0)), 0<delta≤1, L+=log(1+t)+log(1+4gamma t), Err=2beta[s(1+1/euler)+xi+L+]+xi log(1+delta).

**Result.** A genuine submeasure of oriented original matching records (a,b), real splitter z, return r, and two TRUE old packets J,K of mass ≥(1−5t)(G−Err)/t (if negative zero). J is c-homogeneous through a,z but not b with c(J)>1/(1+t); K is w-homogeneous through z,r with w(K)≥1−2gamma t. Actual ab,az required, bz opposite and distinct a,b,z. Either r=b∈K, or b∉K and distinct r, br required, zr opposite, r∉J. Long records are literal induced e-P4 or e-paw depending ar. Before averaging, record≤q_a, z≤q_z,r≤gamma q_r,
 (i,z)≤min(q_a c_z,c_a q_z),
 (i,r)≤min(q_a w_r,gamma c_a q_r),
 (z,r)≤min(q_z w_r,gamma w_z q_r),
 (i,z,r)≤min(q_a c_z w_r,c_a q_z w_r,gamma c_a w_z q_r).
These are actual packet-price caps, NOT native product caps.

## Actual primal and score
Given orientation outcome and q, solve finite true LP minimizing L=Σ q_z(l_z+k_z), 0≤l,h,k≤4, subject to ALL real old c-packets J and w-packets K:
 Σ_{z∈J} c_z(l_z+h_z)≥d_J:=Σ_{z∈J}c_z tau_z−(1−c(J))/t,
 Σ_{z∈K} w_z(h_z−k_z/gamma)≤e_K:=(1−w(K))/(gamma t).
Feasible by undoing positive tau in l. Actual joint price c'=c[1+t(tau−l−h)], w'=w[1+gamma t h−t k] positive feasible. With k=0 true product ratio≥1+t(tau−l) because gamma(1+t(tau−l−h))≥1. Restoring k costs at most t k/(1−5t) in log, and virtual-to-true total log loss≤t(l+k)/(1−5t) (integrate log along positive multipliers; min denominators). True log gain≤L+. Actual pair-cell q perturbation independent, bounded jumps B0, row variance≤B0/p; conditioned on whole cell increases mean≤B0. R130 actual repair deletes failing retained centers, rate≤2beta conditional; restores omitted positive price gains≤2beta L+, omitted negative entropy≤2beta/euler by x log⁻x≤1/euler. Exact score ledger, −r log r≤1−r and unbiasedness give EΣ q log(c'w'/cw)≤s E D(q||m)+Err. Thus E L≥(1−5t)(G−Err)/t. (Can sharpen entropy via combined x(1−log x)≤1; conservative stated constants suffice.)

## True dual extraction, no independent endpoint substitutions
Dual maximizes, lambda_J,mu_K≥0,
 Σlambda_J d_J−Σmu_K e_K−4Σ_z[(A_z−q_z)_++(A_z−W_z)_++(W_z/gamma−q_z)_+],
 A_z=c_zΣ_{J∋z}lambda_J, W_z=w_zΣ_{K∋z}mu_K.
Use optimum; discard lambda on d_J≤0 (penalties decrease). Hence c(J)>1/(1+t). For i with a∈J,b∉J let S_i={z≠a,b: az=e,bz≠e}. Appending b after removing S_i from real J gives c_b≤1−c(J)+c(J∩S_i). Pair terms both endpoints in J cancel; target-only terms nonpositive; Σ_{sources∈J}b_i c_a≤1. Therefore Σlambda d≤Σ_{i,J,z} b_i f_{iJz}, f=lambda_J c_a c_z on incidences z∈J∩S_i. Source and splitter marginals each≤A. Thin at BOTH a,z by min(1,q_z/A_z,W_z/A_z) at their own label (0 if A_z=0). Loss in b-weighted total≤2Σ[(A−q)_++(A−W)_+], b_i≤1. New f' marginals≤q,W and per (i,z)≤min(q_a c_z,c_a q_z,c_a W_z).

At actual z attach true K via mu_K w_z/W_z conditional inclusion. Total routed mass through K≤mu_K w(K); for one i ≤c_a mu_K w(K). Because b_i≤w_b≤(1−w(K))+w_b 1{b∈K}+Σ_{r∈K:br=e}w_r (when b∉K append it after removing conflicts), extend f' to actual r∈K with weight w_r, allowing r=b inherently or br=e when b not in K. Total weighted slack loss≤Σmu(1−w(K))=gamma t Σmu e. Drop deficient K with w(K)<1−2gamma t, losing≤(1/2)Σmu e. Both losses fit once since gamma t+1/2≤1. Extended r marginal≤W_r, per-i,r≤c_a W_r. Finally thin r by min(1,gamma q_r/W_r), loss≤gamma Σ(W/gamma−q)_+, covered by dual 4. Total ≥dual L. Summing later weights≤1 preserves previous caps; conditional K inclusion gives the displayed third/fourth caps, e.g. per i,z,r≤f'_{i,z} w_r and via f'≤c_a W_z ≤c_a w_z W_r before r clipping. Real c- and w-packets intersect at precisely z; long r outside J, and b∉K by its case; actual signs verified. No merging of paths into edges.

## Channels and arbitrary true weak law
Gibbs channel orientation epsilon=±1 with P(epsilon|Z=z) proportional to (1+epsilon t g_z)^(1/s), g_x=b_i c_y,g_y=−b_i c_x; plus means x source. Chain rule exact:
 G=Σ_i[m_x phi_s(t b_i c_y)+m_y phi_s(t b_i c_x)]+s Σ_i m(pair)D(P_epsilon||fair),
 phi_s(v)=s log(((1+v)^(1/s)+(1−v)^(1/s))/2).
With s≤1/5,0≤v≤1/8, phi≥(1/8)min(v,v²/s) via log cosh(atanh(v)/s) and log(1−v²)/2. Deterministic channel orientation toward sampled physical Z gives q_target=0 hence r=b impossible by cap, G=Σ_i[m_x log(1+t b_i c_y)+m_y log(1+t b_i c_x)−s m(pair)h2(m_x/m(pair))]. If measured positive margin, forces only distinct long return. Gibbs channel short-return cap per orientation≤gamma c_a m_b exp(−2tb_i c_a/s). These are original-score tests, not automatic margins.

Any supplied real Q on prescribed banks with unaries≤D m yields fractional matching pi_xy=Q_xy/(D max(m_x,m_y)), degree sums≤1, decomposes on its true arcs. Average theorem over actual matchings using B0=2 max original atom. Old record marginal≤pi_xy(m_x+m_y)≤2Q_xy/D, z≤m,r≤gamma m. Third labels in a different cell conditionally have mean original m, giving maintained entry bounds (e.g. oriented (i,z)≤pi_xy min(c_z m_a P(B_i=a|Z=a),c_a m_z P(B_i=a))). Long i,r analog with w_r and gamma. If uv≥K0 m^s, b_i c_fine≥K0² min(m_x,m_y)^(2s), so after Gibbs
 mass≥(1−5t)[(8D)^−1 Σ_Q min(K0² m_f^(2s),(t/s)K0^4 m_f^(4s))−Err/t].
Retain exact error, no relative age comparison assumed. Optional bounded channel P(preferred|Z)=1/2+(1/4)min(1,t b_i c_other/s) gives same 1/8 scale via explicit entropy Taylor and q/m∈[1/3,3]. Exact cell mass implies endpoint perturbation ≤2 min(m_x,m_y); row variance≤4 max_pair min(m_x,m_y) y. This allows fine-grade error relative to smaller atom, not coarser one. No claimed direct required return into opposite prescribed bank.

## Audit / diagnostic
Independent auditor confirmed true primal, box dual, simultaneous actual clipping and both slack bills, Gibbs chain rule and conditioned row cleanup. Agent finite audit all 1,024 labeled five-vertex graphs x both signs, 4,092 actual matching selections, 14,844 switches; 27,042 explicit feasible dual charge computations, 51,433 positive quadruple-route terms and 405,630 unary checks passed to numerical precision. Not a proof by tests.

R132 fixed-H diagnostic: matched doubled lex-C5^l components. x=(a,u) in X, y its true matched word in Y. Choose z in X top digit a+1, r in Y digit a−1. z−x−y−r induced P4, true saturated compatible clique through x,z and opposite stable packet through z,r using nonadjacent top digits and other components. Conditional third/fourth widths polynomial m; no direct arc on other bank. R54 conditional prime hard-floor host if EH fails has analogous literal P4 using adjacent macros and complementary twin bits. BOTH fail full original nonlinear comparison; neither refutes EH. Even genuinely diffuse paid four-return path cannot be renamed as the required direct fixed-bank contact.
