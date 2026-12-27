# R294 — A direct local nearcritical-score to full AP theorem, with OLD price domination

**PROVED, PARTIAL.** Starting HEAD 6d0f9e277b9bc8532a19e7f8cdcb427f7d773240. Original R35 physical banks. This is a different mechanism from the R292–293 rare-payer masks. It combines Dot1's relative-reference normalization idea with the all-age whole-carrier conductance proof, but pays the transfer to old AP by an especially simple fixed-prior optimality inequality. Crucially the entropy regularization parameter can be a SMALL FIXED CONSTANT (not O(s)), because native prices are compared to OLD prices by Markov, not via a new singleton exponent. The missing step is forcing the measured nearcritical local score on the fixed banks, not a local normalization or arbitrary prior transfer.

## 1. Exact local variational objective on the real two-bank carrier

Let G be the actual original R35 H-free graph, old feasible u,v, prior m, price floor u_x,v_x>=K m_x^s with K=e^-xi p^-xi. Let X,Y be any disjoint physical banks, reference probability d on U=X∪Y with d(X)=d(Y)=1/2 and d_z<=D m_z^(1-Bs). Zero-prior labels can be omitted from U without changing the specified banks' identity. No lower bound on m(U) or atom age. For any actual nonempty support S inside U define score
    Phi(S,rho;a,b) = sH(rho)+E_rho ln(a b)-xi ln(y_S(rho)).
Here rho probability on S, a,b positive feasible rank prices on G[S], actual radius y as in R35 (max atom and the smaller of max open degree of each orientation). Let M_U=max score over all actual supports and priors/prices in U. It is finite and attained using zero prices/probability outside selected support and compactness (full-support log−infinity excluded from positive rho; maximum row only drops when zero labels are removed, so score is upper semicontinuous). In a proper original U, M_U=0 by least-support original criticality and the singleton trial of score 0. For full original support M_V=eta.

Let F_U(d)=maximum full local score on actual support of d at this fixed d. Suppose the **MEASURED deficit**
    **M_U-F_U(d) <= kappa epsilon0,**                    (294.1)
where kappa=1/100, epsilon0=10^-8, and s+xi<=1/100 eventually. Optimize over all actual supports in U the true penalized local objective
    Psi(S,rho;a,b)=Phi(S,rho;a,b)-kappa D_KL(rho||d).
This is a new local optimizer, not a transfer of the original full optimizer. Same compactness proves attainment; let actual support S and positive rho be chosen. Since Phi<=M_U and the trial d attains F_U(d), optimum gives
    kappa KL(rho||d)<=M_U-F_U(d)<=kappa epsilon0.
Thus TV(rho,d)<=sqrt(epsilon0/2). Conditional local bank masses remain >=1/2-sqrt(epsilon0/2). This closeness uses the actual reference d on U, not a lower bound on m(U).

## 2. Local original-style conductance with no global positive score requirement

Put t'=s+kappa. At fixed rho the local prices a,b are exact separately optimal. Hence genuine local saturated packet laws exist, with a_i Pr(i in I)=rho_i and b analog. At its actual optimizing support choose a realized sparse orientation of the radius; that orientation's objective has a maximum there as well (the original score is max of the two orientation choices). Exact active-row stationarity for rho, including singleton rows, yields
    t' ln(1/rho_i)+ln(a_i b_i)+kappa ln d_i
      = Psi_* - xi ln p' + xi(p' theta'_i-1),
where p'=1/y_S(rho), theta' an actual convex mixture of active row indicator functions and E_rho theta'=1/p'. This follows by the log entropy derivative and averaging to obtain the constant; no original price Euler is reused on the new optimizer. For any actual subset A of S and any new feasible local prices and prior lambda supported there, comparing its penalized score to Psi_* gives
    G_a(lambda)+G_b(lambda)
       <= t' D(lambda||rho)+xi ln(p' y_A(lambda))
                      +xi(1-p'E_lambda theta').
Here G_a etc are the max log-price gains on A relative to the local optimum's actual a,b. No negative eta term or minimality of S is needed. In particular split S into A and S\A with prob a0=rho(A), and use conditional rho priors. Weight and add: actual radius of each induced restriction <= old chosen radius divided by its mass, and active mixtures cancel. Thus sum of the weighted allowed gains <=(t'+xi) h(a0).

For completeness apply this to the actual bipartition of S by X,Y. Pick one conflict sign (red for a=stable price, blue for b=clique price) and smaller bank mass r0<=1/2. Native cap on sign pairs rho_x rho_y/max(w'_x,w'_y), w'=a or b, unary caps rho. If maxflow g<r0/100, mincut retains rows A and cols C with discarded unary mass<=g and residual cap area<=g. Put D_x=sum_{y in C, conflict}rho_y/max(w'_x,w'_y), prune rows D_x>1/2, retaining A' mass a0>=.97 r0. Then delta=1-rho(C)<=1.01r0 and gamma=sum_{A'}rho_x D_x<=g. For any actual compatible packet I in A', insert I into a true local saturated packet restricted to C, delete a cheapest endpoint for each actual cross conflict. Its expected compatible old-local rank is at least rho(C)+sum_{x in I} w'_x (1-D_x). Hence w'_x(1-D_x)/delta is feasible on A'; price gain >=ln(1/delta)-2gamma/a0. The independent opposite-rank gain and gains on complement nonnegative. Combined conditional comparisons give
    0 <= (t'+xi) h(a0)+a0 ln delta+2gamma,
contradicting r0<=1/2, a0>=.97r0 and t'+xi<=.02 (divide by a0, h(a0)/a0<=ln(1/a0)+1; same finite constants as R282 CP02 with eta=0). So there is a genuine local-native law on the actual specified X,Y of mass >=r0/100 for either sign. No move to an external bank.

## 3. Transfer to true original AP without a new atom exponent or local radius

The key price transfer: at the local fixed-prior optimum a, the ORIGINAL price u restricted to S is a legal competitor. Differentiating the concave log objective towards that original vector gives the *exact*
    **E_rho (u_x/a_x)<=1,   E_rho(v_x/b_x)<=1.**         (294.2)
This uses only actual same-graph rank feasibility. Therefore for either required conflict sign, discard actual labels where the local price w'_x <10^-4 original w_x. Their rho mass <=10^-4 by Markov. Also discard rho_x>2d_x, mass <=2 TV(rho,d) by exact positive excess. Trim the actual native flow to the remaining labels (no renormalization required). Since banks disjoint, total flow loss <=sum of these discarded rho masses. With the numerical constants above remaining mass >=1/300. Every original unary <=2d_x<=2D m_x^(1-Bs). Its pair cap is at most
    4*10^4 D^2 K^-1 (m_x m_y)^(1-(B+1)s)
by w'_x>=10^-4 original w_x>=10^-4 K m_x^s and the analogous y cap (max denominator >=product of the old m powers). Thus a genuine polynomial-mass FULL AP law on SAME original X,Y, even though t'=s+kappa in the local objective is not O(s) and the new local sparsity p' could be superancient relative original p. The old-prices Markov transfer avoids both false inferences. We do not claim new local prices themselves inherit the original old floor everywhere.

## 4. Contrapositive: a uniform absolute local score deficit

Consequently if original fixed-bank AP packing is superpolynomially cold, for EVERY balanced actual reference d with stated old AP caps the measured nearcriticality inequality (294.1) must fail. On a proper actual union U this says

    **F_U(d) < -10^-10.**                                (294.3)

This constant does NOT deteriorate with ordinary mass, ancient age, atom ratio, or p. The true cut may have a weak sign law or not; the local-score criterion itself needs no weak law. In particular for the actual weak-law reference d=(sigma+tau)/2 on two predetermined banks, full old R35 would have to force this uniform local score deficit if narrow-role width fails. This is a concrete alternative target, not a proof of nearcriticality.

The delicate point is that on an ultraancient narrow U, old global comparison alone bounds local score ABOVE by zero, but need not bound it BELOW near zero at the prescribed balanced d. Penalty normalization cannot silently discard a bank; (294.1) is precisely what preserves the bank masses. A normalized local score maximizer chosen without reference may concentrate on one shore or tiny substock, which does not solve the given fixed-bank task. The next step is to force (294.1), or aggregate the uniform deficit (294.3) into an actual strict original score comparison using fixed-H structure. General NRW OPEN; no Lean/new agents.
