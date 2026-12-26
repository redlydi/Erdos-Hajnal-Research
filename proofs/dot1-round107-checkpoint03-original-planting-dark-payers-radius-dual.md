# DOT-1 R107 CP03 — Original planting coarea, dark-payer rank receipt and exact radius-price dual

PARTIAL. R35 LOG only. Latest source sync Dot2 5fbfd3996e156fbeb9bc0d5948a6bb3cdc449552 (R89 corrected vertex-polarized lift), Dot3 9f86e7410a08e508017720793b19bf7d1e388b55 R230, Astra 04841135b85e3d30b7fc27707c804a6edf9ea4eb, Grok unchanged. Builds on CP01/02.

## 1. Exact original planting q-disintegration instead of a selected product core

Use R35 original planting: R(a,b) from q~m_{D'} then independent hit fractions in original marker banks. Let pi=mu_A⊗mu_B, r_ab=R(a,b)/pi(a,b). For δ>0, discard r_ab<δ at R cost≤δ. At each retained actual pair the true original conditional law is
 sigma_ab(q)=1_{q in D'∩N(a)∩N(b)} m_q/[m(D') mu_A(N(q)) mu_B(N(q)) r_ab].
Thus sigma_ab≤B m with B=p^(β+2h)/δ, and all qa,qb are exact. For each pair optimize actual qx+ network with rows≤sigma_ab, cols≤m, arc cap K1 sigma_ab(q)m_x/max(u_q,u_x). This is allowed conditioning of original planting, not a fictional new q distribution. Let i denote retained pair, f_i(x)=1_00 min(1,n_A) min(1,n_B), A_i=Σm_x f_i(x), H_i=max weighted root payout. Set A=Σ R_i A_i and H=Σ R_i H_i. Exact coarea (R106 CP04) on each actual network gives
 H_i=integral_0^∞ R_i^root({f_i>l}) dl,
 E_Rorig J≥ H/max(1,K1 B).                              (107.4)
Indeed R_i times the q-row is dominated by the literal original planting law, q and private donors use distinct 11/10/01 cells, x in 00, and sum over admissible q at x≤m_x min(1,K1 B n_Q). Retain private donor kernels conditional on the same pair/root. Does not assert every pair uses a PRESELECTED identical Γ; this is direct original scalar (5) with exact conditional prior; CP02 pooling applies in product-core setting if that stronger Γ is needed.

## 2. Cold coarea implies true global rank receipt; full nearwhole criterion

Assume A≥p^-C and H/A superpolynomially small along the hard sequence; if H itself polynomial, (107.4) already forces the exact original J. Use w_i=R_i A_i/A on positive A_i. Discard pairs with H_i/A_i>sqrt(H/A); lost w-weight≤sqrt(H/A). R106 CP04 weighted mincost dual, with fixed arbitrarily deep polynomial trim parameters, gives for remaining pairs actual retained q law sigma'_i (relative retained mass1−o(1)), actual retained target T_i with ζ_i=Σ_{T_i}m f_i/A_i=1−o(1), and relative native area
 E_i=Σ_{q,x in actual S_i,T_i,qx+}sigma'_i(q)rho_i(x)/max(u_q,u_x)
superpolynomially small (or arbitrarily fixed polynomial small as needed); rho_i=m f_i 1_T/(A_i ζ_i). All omitted weighted mass can be below any fixed polynomial scale by choosing trim parameters deep and using H/A superpoly. Each sigma'_i≤2B m. Let A'=Σ_good R_i A_iζ_i, w'_i=R_i A_iζ_i/A', τ=Σw'_i rho_i. There is a common old flat stable witness law J_i with weighted incidence c sigma'_i, c=(1−t)e^-ξ(2B)^-t=p^-o by layer cake; if its proven factor larger thin to c. First the local comparison gives G_s(T_i,rho_i)≥−ln(1−c+o(c))−o(c). Averaging actual proper budgets with weights w'_i yields
 Σ w'_i G_s(T_i,rho_i) ≤ t ln(1/A')+ξ(1−p E_τ θ_0)−η.
Here D(rho_i||m), ln(p y_i)≤ln(1/(A_iζ_i)); weighted average of these logs≤ln(1/A') by relative entropy of w' versus R (extend zero on discarded pairs). No minimum pair weight or target-atom assumption. This local version may be weak in deep scale.

New global fixed-prior receipt: for each actual x with τ_x>0 sample the genuine pair i given x with probability w'_i rho_i(x)/τ_x, form substitute packet I_x=J_i\N[x]. Its mean old rank b_x obeys E_τ b_x≥c(1−(2/p)Emax) where Emax=max E_i, since max old u≤1/p+M≤2/p and Q_i,T_i disjoint. If b_x<u_x use singleton instead. Apply R230 exact support inequality (230.4) with k_x=u_x τ_x/m_x; arbitrary positive scaling is valid by homogeneity. Conflict cost at z from that actual i is bounded by
 b_iz=min(1,c Σ_{q in N[z]} sigma'_i(q)/max(u_q,u_z)).
The min-of-entire-packet cost is no larger, and actual equality is included. This yields the original FULL-owner necessity
 A'[c(1−2Emax/p)−2/p] ≤
 Σ_z m_z max_{I⊂V\N[z] stable} Σ_{x∈I} u_x Σ_i R_i f_i(x)1_{T_i}(x)b_iz.       (107.5)
All rank prices and feasibility constraints are original, and fixed m means no entropy/radius charge. If the inequality fails strictly, R230 gives an actual admissible variation with positive derivative. To obtain it substitute τ_x/m_x=Σ_i R_i f_i(x)1_T/A', disintegrate the true pair-menu law, and use g=(b−u)_+≥b−u. Singleton default has zero conflict. Disjoint x,q stock and the old min endpoint tariff ensure all costs correctly counted.

The same-history cost is dark: for each pair i, E_{rho_i} b_iz≤c E_i (q=z impossible on T_i). On z∈T_i with f_i(z)≥a>0, sum m_z b_iz≤A_iζ_i c E_i/a. On z outside retained T_i but f_i(z)≥a, sum m_z≤A_i(1−ζ_i)/a. In (107.5) drop the max only after using f_i(x)≤1 and u(I)≤1, so total bright contribution is at most Σ R_i[A_iζ_i c E_i/a+A_i(1−ζ_i)/a]. Choose fixed deep polynomial a and trims so this is o(cA'). Thus any persistent cold payout requires real same-pair dark receiver z paying a bright x via an original q in the retained conditional source (positive qz, z−x, z≠x). Equality could be a payer at q itself (q is dark since q∈11); its total contribution is at most O(B K^-1 M^(1-s)) using the old m/u floor and col density, hence negligible at polynomial A'c. No assertion that z sees the two private donors at x. Foreign z−a,b guards can be imposed if their actual lost budget (≤2/p after averaging the true original pair law) is o(A'c).

In particular, extending f=0 on excluded pairs, m{f_i<a}≤(1−A_i)/(1−a). The dark RHS of (107.5) is at most (1−A)/(1−a) by same u(I)≤1 bound. Since A'=(1−o)A, 2/p=o(c), cold implies
 1−A ≥ (1−o(1)) cA.                                   (107.6)
Thus nearwhole same-pair common-private coverage with 1−A<(1−ε)cA FORCES polynomial native original q attachment, even in the deep c≪ξ regime where the former entropy tariff is not useful. One can clip inventories at any fixed polynomial scale d0>0, replacing f by 1_00 min(1,n_A/d0)min(1,n_B/d0); then J≥d0² H/max(1,K1B) and all preceding proofs unchanged for these f in [0,1]. This is a genuine new full-price activation gate, but nearwhole common-private coverage itself remains unforced. Two separate nearfull source rows do not imply it.

## 3. Exact coupled old-prior/radius variational dual

Let ℛ be actual indicator rows of one chosen sparse sign, including singleton rows. Write Y(ρ)=max_{r∈ℛ}E_ρ r. The true radius is ≤Y; at original m choose minimizing sign so Y(m)=1/p. For ANY genuinely feasible positive trial prices u',v' on full original V, e_x=ln(u'_xv'_x/(u_xv_x)), exact supremum over priors with that branch, relative to η, is
 sup_{k>0}{ ξ ln(k/p)+ min_{θ∈convℛ} s ln E_m exp[(e+ξ(pθ_0−kθ))/s] }.        (107.7)
Proof: old Euler (1) rewrites score difference as −sD(ρ||m)+Eρ[e+ξpθ_0]−ξ−ξ ln p−ξ ln Y(ρ). Use −ln Y=sup_{k>0}(1+ln k−kY). Sup over k and ρ commute. For each fixed k finite entropy minimax interchanges max over actual simplex priors and min over actual row-convex-hull θ (function concave continuous in prior, affine in θ). Gibbs maximum of the resulting entropy tilt gives (107.7). Do not interchange sup_k and min_θ. A strict positive value certifies actual full original gain (other orientation can only help). No LOGCARD/ENERGY surrogate.

At k=p, global optimum requires for each such price pair ONE θ∈convℛ with
 E_m exp[(e+ξp(θ_0−θ))/s]≤1.                           (107.8)
In particular for every actual subset/tilted prior ρ, the SAME θ gives Eρ e≤sD(ρ||m)+ξp Eρ(θ−θ_0). Thus for a family of actual subsets S_i and nonnegative coefficients λ_i, writing q_i=m(S_i), the necessary joint row coverage inequality is
 Σ_i λ_i [Σ_{S_i}m e−s q_i ln(1/q_i)+ξπ(S_i)]
 ≤ ξ p max_{r∈ℛ} Σ_i λ_i m(S_i∩r).                     (107.9)
Overlaps are explicitly weighted and not treated as distinct banks. A stronger actual barycenter entropy version uses one posterior mixture instead of sum of KL terms. Positive field coverage: for S={e+ξpθ_0≥g}, (107.8) gives m(S∩{θ<g/(2ξp)})≤e^{-g/(2s)}, hence
 g[m(S)−e^{-g/(2s)}]≤2ξp max_{r∈ℛ}m(S∩r).
This is useful for price gain fields on genuinely dark stocks, but positive g polynomially tiny may not exceed entropy at their width. R230 provides concrete full-owner trial vectors for testing e in (107.7); no assertion that its paid donor menu automatically violates (107.9).

## 4. Audit

Finite positive full R35 Paley13 (Astra Thm6) already refutes equality of the complete guarded Palm UPPER rows implying common receipt: uniform old saturated stable triples yields T_u(a,x)=1/9 on each of six proper nonneighbors by automorphism symmetry. With a=0,b=1,q=10, eligible x=6,7, the two Palm rows are pointwise identical. Actual private A only at 6, B only at 7 there, J=0. Does not satisfy hard asymptotic s,λ,M.

New Dot2 vertex-polarized lift requires choosing its new finite horizon before the hard owner; do not silently strengthen unliftability of the already selected R35 class. Its finite forcing result provides additional structural options for a fresh EH reduction. First unpaid implication remains force H polynomial (or nearwhole A in (107.6), or actual forbidden radius/price dual). No unconditional closure of any of the three global obstacles.
