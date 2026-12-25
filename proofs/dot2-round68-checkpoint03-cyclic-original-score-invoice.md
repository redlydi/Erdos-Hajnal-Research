# R68 checkpoint 03 — direct cyclic separation on the original R35 objective
PARTIAL. Rank worker plus root proof. Inputs: exact R35 in Grok 02608ab3b22116892de8d1c510f055d47477b3f9 MANUSCRIPT §0, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59 §§1,7–12. Not a LOGCARD or power-Gibbs substitution.

## 1. Exact nonlinear price gain
For original positive feasible price w and original graph, let M_w be the convex hull of w_i 1_{i in J} for actual compatible packets J (including empty). For any physical probability rho, even supported on a proper stock T,
 d_w(rho)=max_{a genuinely feasible on T} E_rho log(a/w)
         =min_{b in M_w} sum_i rho_i log(rho_i/b_i).       (R68.K)
Here zero-prior terms are zero, b is a subprobability, and feasibility on T extends by zeros to V. This is the one-price variational identity already available in R35; we use it directly in a new cyclic separation. Proof: at an optimum a positive on supp rho, KKT on the finite packet polytope gives a law of tight actual packets with inclusion rho_i/a_i. Multipliers sum to one by multiplying the KKT equations by a and summing. The resulting b_i=w_i rho_i/a_i attains the claimed entropy. Conversely for any b in M_w, sum_i(a_i/w_i)b_i<=1 by feasibility; Gibbs/log-sum gives sum rho log(rho/b)>= E_rho log(a/w). No mixture of incompatible physical packet graphs.

Let eta>0 and original activity theta be defined by R35 stationarity. Every proper T containing supp rho obeys
 d_u(rho)+d_v(rho) <= B_T(rho),
 B_T(rho)=-eta+s D(rho||m)+xi log(p y_T(rho))-xi(p E_rho theta-1).       (R68.B)
Indeed average stationarity s log(1/m_i)+log(u_i v_i)=eta-xi log p+xi(p theta_i-1), then compare the optimally priced actual prior on T with zero. The same calculation gives exact full-support gain d_u+d_v-sD-xi log(p y)+xi(p E theta-1).

## 2. Arbitrary length missing-cycle separator
Take distinct actual disjoint role banks B_1,...,B_l, l>=3, a required sign on every consecutive pair including closing pair (1,l), and no actual tuple satisfying all these cycle literals. No other chords are prescribed in this theorem. Suppose the path after removing closing pair has genuine simultaneous tree law formed from actual pair couplings with shared exact marginals (flags permitted). Select any internal pivot role j. Conditional on the real pivot z, sample the two arms independently by the SAME tree disintegrations, retaining unflagged arms. Discard empty successes and normalize the joint retained law; success probability >=1-sum edge flag rates by a union bound. Let A_z,C_z be the actual endpoint supports of the retained arms, with endpoint priors nu_z^1,nu_z^2. The two retained arm laws remain independent given z because the arm survival events depend on separate arms. Every cross pair A_z x C_z has the *opposite* sign to the required closing literal, else choose genuine corresponding paths around z to close the missing cycle. Disjoint role banks assure distinctness.

For closing edge use w=u, and closing nonedge w=v. Actual opposite-sign rank addition gives R_w(A_z)+R_w(C_z)<=1. Scaling the original weight on either real support by its inverse local rank is feasible. R68.K therefore gives
 exp(-d_w(nu_z^1))+exp(-d_w(nu_z^2))<=1.
For every lambda in (0,1),
 lambda d_w(nu_z^1)+(1-lambda)d_w(nu_z^2)>=h_2(lambda).    (R68.C)
This is exact at the ORIGINAL weights. Apply R68.B separately and average on one retained pivot law. Let T_1=B_1,T_2=B_l; bar nu^i be endpoint marginal, T_i(z) its actual support, and I_i=I(Z;X_i). Then
 h_2(lambda)+sum_{i=1,2} lambda_i E d_other(nu_z^i)
 <= sum_i lambda_i [ B_{T_i}(bar nu^i)+s I_i+
            xi E log(y_{T_i(z)}(nu_z^i)/y_{T_i}(bar nu^i)) ].        (R68.CB)
Indeed the KL chain rule gives E D(nu_z^i||m)=D(bar nu^i||m)+I_i, the activity averages exactly, and the remaining radius term is displayed without assuming monotonicity at changing priors. lambda_1=lambda, lambda_2=1-lambda. Both original price gains are nonnegative by testing unchanged prices. A strict failure of (R68.CB) rules out the missing cycle for any length, with no mixed endpoint price identification.

## 3. Explicit quantitative coarse gate
If nu_z^i<=D_i(z)m on the actual owner, every atom and sparse open row on the retained support has mass at most D_i(z)/p in the original sparse radius branch (also M<=1/p). Thus D(nu_z^i||m)<=log D_i(z), y<=D_i(z)/p. Dropping nonnegative activity and other-price gain from R68.CB yields
 h_2(lambda) <= -eta+xi+t sum_i lambda_i E log D_i(Z).      (R68.D)
In particular when both E log D_i<(log2+eta-xi)/t, a closing cycle exists. This holds for arbitrary literal cycles and actual disjoint banks with no extra chords, not all systems of induced signs.

For a concrete tree with full couplings and true unflagged arc caps L sigma_x tau_y/max(w_edge(x),w_edge(y)), the conditional marginal at each endpoint (before arm-success normalization) is bounded by L sigma_endpoint /w_first(z) using the first native edge and substochastic propagation down its arm. If sigma_endpoint<=D0 m, then after arm success g_i(z)>0 use D_i(z)=L D0/[w_first(z)g_i(z)]. This gives a measurable exact sufficient gate in terms of actual pivot price and retained branch mass; opposite-price chord conditions are not supplied automatically.

## 4. Audit / limitations
No arbitrary projected coupling was glued around a cycle; only the genuine two arms of a tree were sampled. Missing extra induced chords would invalidate the cross-completeness conclusion, and must be treated separately. The information and radius penalty in R68.CB may be large on narrow fixed banks, including when every path edge is almost unit. R68.D does not establish a uniform high-price pivot or small conditional disclosure. The full hard-scale gate is still OPEN. Next try compare the R68.CB exact debt with the actual packet-profile entropy and exterior receipts from R176/R180; never equate their different owners.
