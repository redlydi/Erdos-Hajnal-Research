# R69 CP09 — original radius-capped Gibbs dual and cross-role entropy ceiling

PARTIAL. Rank/Splitter derivation, root audit. Original R35 objective and Grok R3 (02608ab3b22116892de8d1c510f055d47477b3f9), Dot1 R86 checkpoint01 (61c7ab27696c6f170d85fa5c50a4813299659c22). No R64 coefficient transplanted. Let m be original positive prior, y=1/p maximum sparse open row/atom mass, original prices u,v, constants s,xi,t=s+xi (use actual R35 definitions). Let theta be original stationary convex combination of active row/atom indicators r_j, each r_j·m<=1/p. Stationarity gives s log m = log(uv)-xi p theta + constant, from Grok R3. For any globally feasible original physical trial prices u',v' on full V, put L=log[(u'v')/(uv)].

For R>1 constrain priors rho by all r_j·rho<=R/p (include all actual radius rows and atoms, not just active ones). Full R35 comparison and stationarity imply
 sup_{rho} { E_rho[L+xi p theta]-s KL(rho||m)} <= xi(1+log R).
Indeed exact score difference = E_rho L + xi p E_rho theta - xi - s KL - xi log(p y(rho)); score nonpositive relative optimum and y(rho)<=R/p. Slater m for these inequalities and logsum variational formula give a SINGLE nonnegative multiplier vector lambda:
 s log sum_i m_i exp[(L_i+xi p theta_i-sum_j lambda_j r_j(i))/s]+(R/p)sum_j lambda_j <=xi(1+log R).
Testing Gibbs dual on rho=m gives sum lambda_j <=p(xi log R-E_m L)/(R-1). This protects all actual rows simultaneously.

On an actual W with r=m(W)>0, Z=E_{m|W} exp(L/s), let nu be the Gibbs prior proportional to m|W exp(L/s), omega=max_j r_j·nu. Testing dual on nu gives
 A:=s log(r Z)+xi p E_nu theta-xi(1+log R) <= (omega-R/p)sum lambda_j.
If omega<=R/p and A>0 contradiction. Else if omega>R/p, G=int_W L dm,D=-int_{V\W} L dm, obtain
 D>=G-xi log R+(R-1)A/(p omega-R).
Proof simply substitute global multiplier bound. This is a genuine old-price quantitative test even for overlapping supports. It does NOT force omega small: an ancient narrow receiver can concentrate on a real radius row.

## Ceiling on finite-role-only payment
For a prior rho on original labels let Phi_w=max feasible E_rho log w for one sign. Given finite true role partition C, put
 J(rho)=E_C(Phi_u+Phi_v)(rho|C)-(Phi_u+Phi_v)(rho).
0<=J<=2H(C). Convexity yields lower; local optima scaled by their role masses make simultaneous globally feasible weights for EACH sign since any genuine homogeneous set meets each part in feasible weight<=1, yielding upper. For any stochastic genuine label channel E, write Delta(E)=E_e Phi(rho|e)-Phi(rho). Chain rule by adding C before/after E yields exact
 Delta(E)-sum_c rho(C=c) Delta_c(E)=J(rho)-E_e J(rho|e).
Thus TOTAL extra price gain solely due to revealing/fusing a finite h-role label is <=2log h, regardless how many cut stages are used. In particular with role label C and history filtration, cumulative orientation information from pure cross-role cuts is <=H(C) by ordinary chain rule. Independent per-level payment of log 2 for a fixed finite role label is invalid. To beat an unbounded old score bill must find genuine within-role information or a new radius-localized certificate; CP03 produces same-role packets but not general pinned signs.

No proof that actual cyclic blockers force either capped Gibbs contradiction or enough independently paid within-role gains. This distinguishes a quantified original optimizer constraint from an asserted universal closure.
