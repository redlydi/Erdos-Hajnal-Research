# R294f — Age-balanced reference reset on arbitrarily narrow physical banks, including a genuinely synchronized weak pair

**PROVED, PARTIAL.** A separate consequence of local score optimization: even if an old-AP reference is FAR from nearcritical in absolute score, the deficit is small relative to its log atom age on a grade. One can choose local critical priors whose density relative to the old reference is only an additional old atom-power, without any absolute broad-source assumption. By inverse-age weighted objective, TWO arbitrarily unequal ancient grades can be reset simultaneously through one actual weak pair law while retaining both paid unaries. This does not imply a full pair AP law or nearcritical score on their union. It identifies exactly the remaining synchronized width step.

## 1. Measured baseline deficit per age

On an actual bank S of a single old m^s-grade (g/2,g], put A=ln(1/g)/s, A'=A+ln2/s (actual atom log ages in [A,A']). Reference d probability on S with d_x<=D m_x^(1-Bs), D<=p^C fixed. For sufficiently late hard maximal atoms, A>= (1-o(1))ln p/s, A'/A<=1+o(1). Since G[S] is proper and actual H-free, every true support/price trial has original full score <=0. At d, old Euler gives baseline score
    eta - s KL(d||m)-xi ln(p y_S(d))+xi(p E_d theta-1).
Use KL<=ln D+B s A', actual y<=1, theta>=0:
    **F_S(d) >= -[s ln D+B s² A'+xi(ln p+1)]
                >= -C0 (s+xi)s A.**                    (294.13)
C0 fixed depending on B,C and eventual hard constants. This may be arbitrarily large negatively in absolute units, but small per log age. It is not the ln2 nearcriticality of R294b.

## 2. One-bank reset, no absolute broadness

Choose kappa = sqrt(s+xi) (or a small fixed positive kappa), optimize actual local reference-penalized score in S as R294 over all actual supports and feasible prices. Then its score<=0 and value >=F_S(d) implies
    KL(rho||d) <= (C0/kappa)(s+xi)s A.
For any fixed alpha>0 discard labels with rho_x>g^-alpha d_x. From the exact KL tail bound their rho mass is <= [KL+1/e]/(alpha s A) = O((s+xi)/(alpha kappa))+o(1), hence tends to 0 for the stated kappa. On actual retained support,
    rho_x <= D m_x^(1-(B+alpha)s).
Here g^-alpha<=m_x^-alpha s; no transfer to a different age. Also discard rho-small-mass labels whose either new local price is <p^-C1 times old corresponding price: actual fixed-prior first-order price comparison (294.2) bounds total discarded mass <=2p^-C1. Thus the local owner possesses old AP label caps and true relative price lower bounds except for o(1) probability. The local entropy coefficient s+kappa+xi still tends to 0. Its local comparison and whole-support conductance are the actual statements of R294, regardless of how tiny original m(S) was. A split of retained support with both masses fixed positive contains real native laws in the old AP scale: apply conductance on the actual local support including discarded labels (attach them to either bank), then trim, losing only their o(1) mass. No claim for an arbitrary extremely rare split or for preserving externally fixed source distribution exactly.

This provides a genuine age-free **single-bank re-entry** into an old-AP local owner, conditional only on the already given old-AP reference. Its support may be a small d-mass subset; the density cap prevents illicit concentration into a singleton at hard scale, but does not keep every predetermined subrole. If a root history fixes all labels to a genuinely narrow cofiber and has only a point mass reference (no old AP), this theorem cannot create the missing width by fiat.

## 3. Simultaneous unequal-age reset using one actual weak pair law

Let X,Y be actual disjoint single-grade banks of respective ages A_X,A_Y as above (arbitrary ratio). Let Q0 a true probability law on actual required-sign X×Y records, with marginals d_X,d_Y each old AP with fixed coefficients. Define weights beta_X=1/A_X,beta_Y=1/A_Y. Optimize over ACTUAL probability laws Q supported on support(Q0) (or any specified actual legal records), with marginals rho_X,rho_Y and separate local rank prices on their actual supports, the single joint functional

    **Psi(Q)=sum_{i=X,Y} beta_i [
            Phi_i(rho_i;a_i,b_i)-kappa KL(rho_i||d_i)].** (294.14)

Supports inside original true banks; old original scores on each <=0. Existence by finite compact optimization, allowing zero mass outside chosen supports; all positive-mass prices positive. This is not a product of local optimizers picked separately. The prior law Q0 with old prices gives value >=-2 C0 (s+xi)s. Hence each nonnegative marginal KL loss satisfies

    **KL(rho_i||d_i) <= (2 C0/kappa)(s+xi)s A_i.**        (294.15)

Trimming actual Q by the density/relative-price bad labels in BOTH banks therefore retains 1-o(1) total mass with both actual old AP unaries independently of A_X/A_Y. The inverse-age normalization is essential: unweighted sum could let older bank's score deficit pay extreme density collapse in younger bank. For each bank, fixed rho_i local prices optimize independently, old price comparison (294.2) holds there; no new local price transferred. Every retained record still is the SAME original required sign on SAME two banks, because support always contained actual Q0 support. We do NOT infer full pair cap: Q could be a thin matching before and after the reset. This is synchronized preparation, not a proof of NRW.

## 4. Actual coupled conditional comparison on the record law

For the untrimmed optimizing Q let J tag ANY finite partition of its actual records, weights lambda_j, and rho_{ij} the genuine conditional marginal in bank i. Then sum_j lambda_j rho_{ij}=rho_i exactly. At positive record support, choose realized radius orientation in each bank; first-order derivative of the sum (294.14) along record probabilities gives one constant on all positive records, with actual active-row mixtures in each bank. More explicitly the record derivative up to constants is
    sum_i beta_i [ (s+kappa)ln(1/rho_i(z_i))
                   + ln(a_i(z_i)b_i(z_i)) + kappa ln d_i(z_i)
                   -xi p_i theta_i(z_i)]
where z_i is the actual i endpoint, p_i actual local inverse radius, E_rho_i p_i theta_i=1. The derivative condition may use a convex combination of active max rows: the sum of the two negative log max functions is locally a minimum over finite product row choices, so at an interior maximum on the actual record simplex zero lies in their tangential convex hull. Take its actual marginal active mixtures in the two banks. No arbitrary common old Euler assumed.

Compare each conditional record law Q|J=j with any local feasible price trials on its two actual marginal supports, and use that one common derivative constant. Denote local log gains G_{ij} (sum of both rank gains relative to the optimizing prices in bank i). Then
    sum_i beta_i G_{ij}
       <= sum_i beta_i [(s+kappa) KL(rho_{ij}||rho_i)
                         + xi ln(p_i y_{ij}) + xi(1-p_i E_{rho_{ij}}theta_i)].
Average over actual tags; field terms cancel with actual mixture and actual inherited radii y_{ij}<=y_i/lambda_j. Therefore
    **sum_j lambda_j sum_i beta_i G_{ij}
         <= sum_i beta_i [(s+kappa) I(J;Z_i)+xi E_j ln(p_i y_{ij})]
         <= (beta_X+beta_Y)(s+kappa+xi) H(J).**          (294.16)
For a single conditional branch, normalize both prices by actual rank maxima on each selected marginal stock to insert the measured log-rank gain in this inequality. This is a genuine synchronized rank invoice on arbitrary partitions of actual PAID records, with both local optimizers kept on their own physical banks and fixed reference. It is NOT two independent unrestricted local carryovers. It does not bound either local bank's arbitrary single-sided conditional supports (which may not correspond to any conditioning of actual Q), nor does it combine the two local price budgets into the original global rank feasibility.

## 5. Residual difficulty

Local reset of each ancient bank is now available while preserving one actual weak pair and both AP unaries, without demanding the absolute nearcritical score on their union. The single-bank optimizer has whole-carrier conductance; the JOINT reset only gives coupled conditional comparison (294.16), not whole-carrier conductance across X,Y (their price constraints/optimizers are distinct). If one could prove full original same-owner score contradiction from an AP-cold synchronized local optimum or preserve enough common opposite-rank packet capacity across banks, this would close the two-bank gate. An induced matching can still carry the synchronized law, so proper faces not confused with full cap. No fixed-H forcing step, NRW/EH closure or new agents.
