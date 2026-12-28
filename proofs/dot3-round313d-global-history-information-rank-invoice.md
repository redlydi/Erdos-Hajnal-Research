# R313d — common physical prior rank restoration and global historical cold-cut invoice

**PROVEN.** Exact information-cost pooling of actual local rank gains over overlapping physical histories, and a global two-rank payment inequality for a family of genuinely cold literal cuts on a common original source prior. It never assumes the histories can be physically realized jointly. This is an original-score certificate, not a proof that every prescribed arbitrary narrow pair supplies the required positive gap.

## 1. Old rank price mixture costs exactly physical history information

Fix one actual original rank weight c on graph V. Let T_j actual supports, rho_j probabilities on them, lambda_j>0 summing to one, T the union of their positive supports, and rho=sum lambda_j rho_j. Write G_j=G_c(T_j,rho_j) for the actual feasible local log-price gain as in R312d, G=G_c(T,rho). Define
    I=sum_j lambda_j D_KL(rho_j||rho) = I(J;X)
under the actual mixture of the history label J and physical vertex X. Then
    sum_j lambda_j G_j - I <= G <= sum_j lambda_j G_j.      (313d.1)
The right inequality follows because any feasible price on the actual union restricts to a feasible trial on every actual T_j. For the left choose an actual feasible local optimum d_j on each T_j, pad by zero on other labels, and use d=sum lambda_j d_j as a feasible trial on the actual union: any homogeneous set pays each rank part <=1. At every physical x of positive rho put omega_j(x)=lambda_j rho_j(x)/rho(x). Jensen on the nonzero omega_j gives
    ln(d_x/c_x) >= sum_j omega_j(x)[ln(d_j(x)/c_x)+ln(lambda_j/omega_j(x))].
Average at rho, obtaining the asserted loss exactly I. This is an allowed new feasible union price trial; no local optimal vector transferred as an original optimum. Overlaps between banks or histories are handled by the actual conditional weights omega_j. For disjoint supports the loss becomes entropy H(lambda); for identical priors it is zero. The same proof for the other rank gives simultaneous restore loss bounded by the sum of the two relevant informations, with no atom ages or D(rho||m) stability assumptions.

The related clipped-packet primal pooling needs even less: if actual T_j packet laws have expected old charges <=f_j, a mixture with weights lambda_j is one actual homogeneous packet law on their union, with expected old charges <=f=sum lambda_j f_j. Thus C_T(f)>=sum lambda_j C_{T_j}(f_j) with all actual overlaps. Such a pooled packet can be used in a literal signed cut only if eligibility in that cut is genuinely the SAME (e.g. all prior fixed guards remain common). This inequality does not preserve the history-dependent pair restrictions or all faces of a history law.

## 2. Global original two-rank invoice from actual cold histories

Use a TRUE full original R35 owner. Separately for selected rank c=u (desired sparse EDGE) and c=v (desired sparse NONEDGE), let a finite family of actual prescribed source banks A_{c,j}, receiver banks B_{c,j}, source priors sigma_{c,j}, receiver priors tau_{c,j}, and history weights lambda_{c,j} summing to one per rank be given. Priors satisfy relevant original AP bounds, common exponent B0 and multiplier D_j>=1 (allow varies); exact bank overlaps are permitted with actual duplicate bills below. Every sign constraint in each cut is literal e on its own actual pair. These are separate trials; no common multi-role law is assumed.

First suppose the two weighted source mixtures are EXACTLY the same actual prior rho on T:
    rho = sum_j lambda_{u,j} sigma_{u,j} = sum_j lambda_{v,j} sigma_{v,j}.
For fixed L>=1 use each cut's caps L sigma_j,L tau_j. Let C_{Aj}^c,C_{Bj}^c be its measured actual clipped packet incomes. Let F_j be its true actual raw all-legal signed maxflow at the two original supplied unaries and full AP exponent 1-(B0+1/2)s. Define
    E_j = Delta_j + (L^2 D_j^2/K)F_j,
    Delta_j=sum_{x in A_j intersect B_j} L^2 sigma_j(x)tau_j(x)/c_x .
The actual native cut inequality (313b.1) and raw scaling give
    C_{Aj}^c <= 1-C_{Bj}^c+E_j.
The local selected rank optimum gain G_j^c at sigma_j has C_{Aj}^c>=exp(-G_j^c-1/(e_math L)) by R313. Consequently
    G_j^c >= -ln(1-C_{Bj}^c+E_j)-1/(e_math L).
The denominator must be positive for actual data, since the source clipped C is positive. If the bound is negative it can be replaced by zero. No hidden old-weight or receiver bank transfer.

Set I_c=sum_j lambda_{c,j} D(sigma_{c,j}||rho). Apply (313d.1) separately for both ranks to produce their actual feasible trials on SAME original T and prior rho. The true two-rank original proper comparison gives G_u(T,rho)+G_v(T,rho)<=B_T(rho) (R35 proper score debt). Consequently
    B_T(rho)+I_u+I_v+2/(e_math L)
      >= sum_{c∈{u,v}} sum_j lambda_{c,j} [-ln(1-C_{Bj}^c+E_j)].      (313d.2)
For T=V use the debt eta-LOG(V,rho;old u,v) (proper debt B_V plus eta) by full original optimality. In particular at the ORIGINAL full prior rho=m, both original local-full gains are 0 and the right side must be paid by I_u+I_v+2/(eL) alone.

This is a simultaneous original-rank payment across different actual histories: a strict reverse inequality from measured receiver incomes, actual flow errors and explicitly computed information debts is a genuine strict original-score contradiction (or proves at least one of the specified cuts is not cold). Priors in different parts do NOT need to match one another or live on disjoint banks; it is their actual weighted source mixture that must be common for the two-rank comparison. No unmeasured conditional-information independence. The information cost is at most the entropy of each history distribution and can be much smaller when actual priors physically overlap. It is not multiplied by s or xi without further proof.

## 3. Exact common-prior restoration from given aggregate overlap, and cost for low retention

If the two source mixtures rho_u,rho_v differ, let omega(x)=min(rho_u(x),rho_v(x)), kappa=sum omega>0. Define the actual common prior rho=omega/kappa. For each rank let h_c(x)=omega(x)/rho_c(x) on its positive support (zero elsewhere). On history j set
    a_j = E_{sigma_j} h_c,  lambda_j'=lambda_j a_j/kappa,
    sigma_j'(x)=sigma_j(x) h_c(x)/a_j
for a_j>0; zero-mass histories omitted. Exact mixture calculation gives sum lambda'_j sigma'_j=rho for each rank. Each new source prior remains on its own original actual bank, with unchanged literal sign and receiver. Thus it can enter (313d.2) with fresh actual error estimates and information costs at those measured weights.

In particular sigma'_j<=sigma_j/a_j, its AP multiplier <=D_j/a_j. The genuine raw F_j' at the new unary is at most F_j/a_j: any such flow scaled by a_j is feasible at the ORIGINAL supplied unary pair and same raw cap. Hence if a_j>=r0 for any measured inverse-polynomial r0, a superpoly-cold original F_j remains superpoly-cold here after the polynomial conversion. Histories with a_j<r0 have total new mixture weight <=r0/kappa. One can retain them in the EXACT common mixture but use only their valid trivial lower bound G_j>=0 instead of the logarithmic cold receipt in (313d.2), because the mixture lemma itself is applied to all parts. In particular no need to assume dropping these histories preserves the mixture. The actual information terms still have to be evaluated; overlap does not make them zero automatically.

This restoration uses a real common prior on the original labels and measured thinning; it is not a joint law preserving the old history identifiers or assigned endpoints. It yields an original score test, not a multi-port gluing claim.

## 4. Remaining gap and relation to existing dual

Astra R35 §2 already supplies the exact common-price dual and §3 (14) the capped-packet LP against a receiver witness. R313 extends the latter to the exact two-sided real mincut and half-exponent native scaling; R313d adds the explicit mutual-information mixture estimate and global same-source rank invoice from those physical receipts. These are limited but actual original-score tests. There is still no proof that an arbitrary prescribed ancient cold cut produces a positive enough weighted received-rank sum to dominate the original proper debt and BOTH information costs, or forces an alternative original contradiction. General affirmative EH remains independently kernel-refuted; no full NRW closure claimed.

Retained independent Astra 6.2 MAX lane derived and checked (313d.1) and earlier same-source rank-packet comparison; coordinator derived and checked (313d.2), exact common-prior overlap thinning and cold value scaling. No Lean compilation claimed.
