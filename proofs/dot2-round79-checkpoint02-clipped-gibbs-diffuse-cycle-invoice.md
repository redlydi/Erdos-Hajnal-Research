# R79 CP02 — Activity-sensitive clipped Gibbs rank receipts and cycle-wide diffuse veto

Rank lane and root synthesis. Original R35 eqs (1)–(3), Dot1 R93 CP03/05 as read at 62355bb5, R78 CP13/14 at b1ee1a9, Dot3 7d4b010, Astra d4c0d12, Grok 02608ab. Exact original two-rank prices; no LOGCARD transfer.

## Clipped activity Gibbs floor
Let T be actual proper stock. CP05 states uniformly for each actual prior rho on T with max rho<=exp(-A xi/s²) and any feasible normalized prices a,b:
s H(rho)+E log(ab)<=-d/lambda+o(1),
fixed 0<d<delta_F log2/|F| (within strict CP03 margin), A sufficiently large fixed. Define z_x=(u_xv_x)^(1/s), Z_c(T)=sum_{x∈T}min(z_x,c) and clipped prior rho_x=min(z_x,c)/Z_c. If c/Z_c<=exp(-A xi/s²), normalize actual old u,v by alpha(T),omega(T). Gibbs expression sH+Elog(uv)>=s log Z_c since z>=clipped. Therefore
alpha(T)omega(T)>=exp(d/lambda-o(1)) Z_c(T)^s.
This is valid for arbitrary true clip c satisfying the diffuse cap; no assumption the unclipped Gibbs law is diffuse. Euler gives z_x=K^(1/s) exp(eta/s)m_x exp(p theta_x/lambda). In particular c=K^(1/s) M_T where M_T=max_{x∈T}m_x, since z>=K^(1/s)m, ensures max rho<=M_T/m(T). For each stock with that ratio sufficiently tiny obtain
alpha(T)omega(T)>=K exp(d/lambda-o(1)) [sum_{T} min(exp(eta/s)m_x exp(p theta_x/lambda),M_T)]^s.
Retains actual high-activity mass up to clipping. For pairwise actual pure wrong-blue stocks A_i(z) on same physical pivot z, sum alpha(A_i)<=1; since opposite rank<=1, sum of the above LOWER receipts <=1, similarly wrong-red clique. All costs on original weights. This excludes some high-activity cold arms where ordinary width lower alone is too weak. Constant activity and ultraancient narrow diffuse stock still allowed; no universal activity localization.

## Uniform CP05 on true path endpoint conditionals
Fix actual disjoint role banks on a ring, seam probabilities P_i with exact common priors b_i. Assume relative native caps L_i b_i(x)b_{i+1}(y)/max(w_i(x),w_i(y)), L_i polynomial, priors b_i<=poly m^(1-gs). Along ANY actual Markov path (same root physical pivot), last kernel conditional endpoint label mass <= L b_end(y)/w_last(y)<=poly K^-1 m_y^(1-(g+1)s), independent of pivot age; integrate preceding conditional probability. Thus max conditional endpoint mass superpoly small and satisfies CP05: log1/max >=(1-o) log p/s; CP03 excludes s log p→0, so its ratio to xi/s² tends to infinity. Every actual endpoint support is proper (disjoint banks).
If no cycle, actual conditional endpoints form pure wrong cut at every interior pivot, and CP13 gives e^-B_A+e^-B_D<=1, hence B_A+B_D>=2log2. Replace the old budget by TRUE CP05 bound
B_T^*(rho)=sD(rho||m)+xi log p+xi(1-pE_rho theta)-eta-max{xi log1/y_T(rho), d/lambda}+o(1).
This is strictly stronger when true radius is larger than exp(-d/s); all conditionals now automatically diffuse under the relative paid input.

Assume additionally each seam has actual absolute native cap p^{A_i}m_xm_y/(beta_i max(w_i(x),w_i(y))) after normalization (beta_i original mass). Write C_i=A_i log p+log1/beta_i+min(E_{b_i}ell_wi,E_{b_{i+1}}ell_wi) and D_j=D(b_j||m). Then D_i+D_{i+1}+I_i<=C_i. For any true path-endpoint t, pivot z, adjacent last role j, Markov data processing gives D_t+I(z;t)<=D_t+I(j;t)<=C_last-D_j. Thus endpoint age divergence cancels for every path length via the ACTUAL LAST seam, not a false pivot cancellation. For relative caps alone one also gets conditional density ratio rho_end(y|z)/b_end(y)<=L^*/max(w_first(z),w_last(y)) by first kernel propagation and last kernel bound, with L^*=max seam multipliers.

## Cycle-wide invoice
Drop each seam i in turn from SAME paid ring, choose any interior pivot for that path. If no required literal cycle, all h actual pure-cut comparisons hold. Apply the previous averaged CP05 price bound on both actual endpoints of each missing seam. The last seam in each direction is adjacent to that missing seam. Every actual seam receipt C_j used twice, each role divergence D_j subtracted twice (one use as adjacent role in each direction), activities of each endpoint counted twice. Summing and dividing by 2 yields necessary
h log 2 <= s (sum_i C_i - sum_i D_i)
 + h (xi log p+xi-eta-d/lambda+o(1)) - xi p sum_i E_{b_i}theta.
Using actual expected max-radius rebates instead of d/lambda strengthens. For alternating ring, sum C_i <=sum(A_i log p+log1/beta_i)+(s/2)sum_i E age_i+(h/2)xi(log p+1) by hard original floor u_i v_i>=K m_i^s. Any STRICT reverse forces full original R35 contradiction from an actual missing cycle, regardless of age disparity. This combines both old ranks once per alternating role, true conditional KL and diffuse debt, not independent local reoptimizations. It does NOT prove reverse uniformly: in deep cold xi log p may greatly exceed d/lambda, and pivot/endpoint age tariffs may be large.
