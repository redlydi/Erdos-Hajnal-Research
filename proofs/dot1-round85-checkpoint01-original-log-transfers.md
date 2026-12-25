# DOT-1 R85 CHECKPOINT 01 — Exact R35 LOG transfers of Nash slack, conditional profiles and exterior shielding

**PROVEN for stated inputs; Strict Overlap OPEN.** Synchronization at launch: Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 29451936e294cc92e514bb574fedac674b7d1fdb (R179); Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59; Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Six parallel Astra 6.2 MAX lanes. No import of LOGCARD or power optimum into R35.

## 1. Cold hierarchy: exact original R35
Use the original R35 finite owner m,u,v,s,xi,eta>0 and p=1/y, true min-order comparisons. Define V(T,pi)=sH(pi)+max_{feasible local prices}E_pi log(t_u t_v)-xi log y_T(pi). Set Z(T,pi)=eta−V(T,pi), thus Z(V,m)=0 and Z≥eta for any proper occupied induced support. Local Nash incidence objective N(T,pi)=E_pi log(uv)−max E_pi log(t_u t_v). These are actual finite optimizations on original physical labels, not another hard owner.

R177.1 and R178.1 depend only on original feasible prices and actual local packet laws: for split W=X disjoint Y and pi=q sigma+(1−q)tau, native cap Gamma across actual desired sign on X,Y, get N(W,pi)≥qN(X,sigma)+(1−q)N(Y,tau)+h(q)−Psi, where if Gamma≤1/12 one can use Psi=Psi(sqrt(3Gamma)), Psi(b)=b log(1/b)+3b; otherwise harmless Psi=h(q). This uses independently drawn auxiliary actual local Nash packets, actual weighted min-cover conflict deletion and reserve mixture; retained price d_i paid by Jensen (R177). It does not make the actual supplied weak pair independent. See R178 proof §2.

Substitute into true R35 score, using H(pi)=h(q)+qH(sigma)+(1−q)H(tau) and cancellation of old log price terms:
Z(W,pi)≥qZ(X,sigma)+(1−q)Z(Y,tau)+(1−s)h(q)+xi[log y_W(pi)−q log y_X(sigma)−(1−q)log y_Y(tau)]−Psi.
Since restriction of the minimizing actual parent sign bounds each child radius by y_W/pi(child) INCLUDING atom maximum, the bracket is ≥−h(q). Thus
**Z(W,pi)≥avg child Z+(1−t)h(q)−Psi, t=s+xi.**
On any supplied genuine binary hierarchy of cold actual splits, with conditional priors of ONE actual root pi0 and node masses r_A, sum/telescope:
Z(T0,pi0)+Σ_internal r_A Psi_A ≥ Σ_leaf r_L Z(L,pi_L)+(1−t)H((r_L)).
For full root m all leaves proper this has zero root slack and positive eta term. For proper root T0 with pi0=m_T0 original stationarity and unchanged old prices imply Z(T0,pi0)≤t log(1/m(T0))+xi, using original conditional radius upper and active term. No conclusion that one actual high-entropy cold hierarchy exists or that crossing weak tags survive recursive splits. In particular a tiny prescribed W can have huge slack. Positive measured local margin g in the exact inequality gives Gamma≥g²/[192 log²(8/g)] by the R178 elementary inversion, for 0<g≤1.

## 2. Conditional profiles on an actual partition and exact quotient
Let actual disjoint B_i partition ALL V, original masses r_i, pi_i=m_Bi, k<|V|. (If not full cover, include complement as actual additional bank and pay all its actual costs.) Q any already supplied actual joint pivot law with these marginals. R173 exact local Nash KKT: d_i^w(z)=old incidence/pi_i, t_i^w=w_z/d_i^w(z) optimal local log prices; R174.1 packet draw conditioned on actual pivot produces exact local Nash packet marginal. In each sign family of true packets J^w take an actual constant-cross-sign partition independent of pivot conditional on J^w, retain actual cell containing pivot; actual old retained price A_i^w. R176.1 gives EXACT
E log A_i^w=E_pi log d_i^w−H(C_i^w|J^w)−K_i^w+E D(P_{i,C}||W_{i,C})
where K_i is actual marginal posterior KL against the reference t_i^w packet probability. R176.3 via KL chain gives sum_i K_i^w≤I_Q= D(Q||prod pi_i). No implication from separate marginal flows to actual Q.

Define L_eff as sum over signs and i of r_i times [profile entropy+posterior KL−last nonnegative KL]. Then L_eff≤sum r_i,w H(C_i^w|J^w)+2rmax I_Q (group-specific version when actual independent groups supplied). Genuine pivot graph q induced on distinct B_i representatives, prices A_i^u,A_i^v feasible by actual compatible union of constant profile cells. Prior on q is r. Write Z_i=−V(B_i,pi_i)≥0 (proper). Exact entropy partition and R35 original score expansion give
E score(q,r;A)=eta+sum r_i Z_i+xi[log(1/p)−sum r_i log y(B_i,pi_i)−E log y(q,r)]−L_eff.
In particular since q proper, **L_eff ≥ eta+sum r_i Z_i+xi[−log p−sum r_i log y_i−E log y_q].**
A strict reverse using measured actual profile bound contradicts original R35. No cardinal/logcard reference parameter inserted. Using only conditional y_i≤1/(p r_i) weakens radius bracket to −H(r)−E log y_q, not a positive gain in general. To prove closure we must force enough measured entropy savings or direct true cut; no such universal upper on L_eff yet.

## 3. Actual exterior-headroom extension, LOG vs power
R179.1's combinatorial extension is valid on R35: W actual width r, R_w local max old rank, h_w(z)=1−max old weight of actual exterior compatible packet compatible to z. Then w_z≤h_w(z)≤R_w by old stationary saturated packets through z. Any feasible t_w on W extends globally by w'_z=h_w(z)t_w(z) in W, old outside, since every global compatible K outside contributes at most 1−h_w(z) for each inner label. Let hat w=w/R_w, κ(z)=h_u(z)h_v(z)/(R_u R_v). At FIXED original m, LOG optimum gives E_pi log[κ t_u t_v/(hat u hat v)]≤0, pi=m_W; equivalently measured local log price improvement≤−E_pi log κ. This is NOT a power comparison.

For arbitrary σ on W define actual global prior ρ=m off W and rσ on W. Exact R35 variational comparison with feasible extension gives
E_σ log[κ t_u t_v/(hat u hat v)] ≤ s D(σ||pi)+(xi/r)log(p y_V(ρ))−xi (E_σ−E_pi)(pθ).
Here θ is original active mixture; no atom lower, no proper-support transfer. In particular if **for every σ** the actual sparse orientation row and atom masses at ρ are ≤1/p AND pθ constant on W, the two extra terms vanish or are nonpositive. Taking finite Gibbs variational supremum gives the actual local power comparison Σ_pi [κ t_u t_v/(hat u hat v)]^(1/s)≤1. This is a new sufficient R35 bridge to R179's Holder/native criterion with exponent s, measured exact headroom, not the global power model. One concrete sufficient row test: r≤1/p; for every original row, either it is constant on W (so unchanged), or its actual original exterior mass plus r is≤1/p; every active row then is constant on W (a nonconstant row has strict slack at original positive μ); atoms inside are≤r and if r=1/p singleton W trivial, active atom mixtures on nontrivial W are therefore absent. This includes genuine small radius-shielded modules, but does NOT follow from coarse almost-module average errors because arbitrary σ may concentrate on rare labels.

## Current target
Try to derive radius shielding or small actual L_eff from a nearfull nonconvertible tester channel on the deficient original interface. CP12/13 fixtures, R177 fixed-price-optimum model and R179 power hypothesis rule out shortcut. Need same-history private kernel or strict original full-score improvement, not a local gain. 
