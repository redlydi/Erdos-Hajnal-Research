# R83 CP01 — Original-score forced native-capped anchored disagreements for an arbitrary latent ancient source

Status: PROVEN quantitative one-bank comparison (rank lane proof, root derivation audit; independent audit requested). It does not force the other endpoint inside a distinct prescribed receiving bank. R35 LOG only. Baseline R82 final 1a6c911f425cf54cea49d1d8c5e294d9d9a65c89; Dot1 R98 CP01 96793e485fa6e0fee6231fd85f2b252f3a3c6134; Dot3 R195 b23753fece1132a4cf540596b75f16ef49f0ff28 (no LOGCARD inheritance). Uses R35 original Euler, Nash and proper support comparisons, and Dot1 R93 CP05 uniform local logarithmic rank debt.

## Statement

Original m,u,v,p,s,xi,lambda=s/xi,t=s+xi,eta>0, pi=p m theta, original sparse red OPEN radius 1/p, all proper induced scores <=0 under all feasible priors/prices. D0=d/lambda, a=D0/xi; audited uniform local debt CP05: any actual proper stock with prior max <=zeta=exp(-A0 xi/s²) has -(sH+E log(a_u a_v))>=D0 for all its feasible local prices. Put C_y=(s m_y+xi pi_y)/D0, sigma_y=m_y+C_y.

Let A be an actual stock of m(A)<=1/p, all its atoms in [exp(-2T),exp(-T)]. Source prior nu on A may be arbitrary, with measured nu<=p^B m^(1-gs), demand q nu<=m, q>0 arbitrarily small. Fix any real anchor z in A. Fix 0<epsilon<1/2, let b0=epsilon p^-B exp(-2gsT), I0=D0 epsilon b0/2, beta=min(1,I0), gamma0=gamma=delta=beta/1000, tau=min(1,d epsilon/(200sp)), f*=(beta/10000)^2. Require exp(-T)/b0<=zeta and exp(-T)<=f*. Assume late hard parameters s,xi,lambda<=1 and old pi(F)<=m(F)[1+(1+lambda)log(1/m(F))] for all actual F (follows by Euler and hard atom bound; use weaker constant with corresponding slack). Choose

L >= max(10^16/(epsilon beta^5), 1/(tau epsilon f*)).

There is one actual flow G(x,y) of mass >=(1-epsilon)q, row<=q nu, column<=sigma, on distinct real x in A,y anywhere in V such that bit(x,y) differs from bit(z,y) (diagonal z,z treated blue). Arc cap

G(x,y) <= L m_x m_y/max(w_b(x),w_b(y)),

where w_b=u when xy is red and zy blue, v when xy is blue and zy red. Both signs literal. The anchor need not equal x and in fact x=z has no differing incidences. No assumed positive/negative edge replaced by paths.

## Original-score proof

Failure of flow gives a mincut with source-side B'old subset A, receiver-side K subset V, and RAW old native wrong mass Delta of arcs from B'old to outside K such that q nu(B'old)>sigma(K)+L Delta+epsilon q. Set B'=B'old minus K, b=m(B'). Then b>=q nu(B')>C(K)+L Delta+epsilon q. Also nu(B')>=epsilon, so b>=b0: on A, nu_x<=p^B exp(2gsT)m_x. Because C(K)<=q, b-C(K)>=epsilon b/2 (if b>=2q use b/2; else epsilon q>=epsilon b/2). Delta<=q/L<=b/(epsilon L). The normalized old B' prior has max <=exp(-T)/b0, hence local debt D0.

Replace B' by genuine original representative z. For each actual outside y not in K nor B', replacing the red neighbors in B' by whole mass b if zy red can increase the row by at most sum_{x in B',xy blue,zy red}m_x. Remove actual exterior rows on which this inflation exceeds tau b. Old mass of removed D1 <=Delta/(tau b)<=f* (old prices <=1, ordinary mismatch mass <=native). Remove the old atom z if not in B' (count it once even if already removed), but retain its genuine label as representative. D=K union D1 union {z if outside B'}, w=1-m(D). Actual retained T0=V minus D contains B'. Actual induced Q on representative z plus retained exterior, with c_z=b/w,c_y=m_y/w, is proper (B' diffuse and nontrivial; even if z outside T0 it is an actual label). Its OPEN sparse row radius y_Q <=(1/p+tau b)/w; anchor row only sees original actual exterior, largest collapsed atom <=1/(pw). No edit of G.

On actual T0 choose auxiliary log-optimal prices tilde_u,tilde_v subject to floor gamma0 times old prices. They are feasible and their mean log is at least the old restriction, since that restriction is feasible with the floor. This is only an auxiliary comparison, NOT inherited owner optimization. On B' choose feasible local log-optimal prices a_u,a_v with floor gamma times tilde; singleton local prices one. Local debt >=D0 independent of these prices. On actual Q take optimal prices W for each sign with floor gamma times feasible baseline given by (1-gamma)tilde_w_y on exterior, gamma at z; any true quotient homogeneous witness's exterior is a real homogeneous set on T0 and includes at most one z, giving feasibility.

**Floor-KKT:** for probability rho and log-optimal feasible a with floor gamma times feasible baseline a0, stationarity writes h_x=sum_I lambda_I 1_I(x)=rho_x/a_x+beta_x, beta_x>=0 on tight lower bounds. I are actual tight witness sets. Dot with a gives Lambda=sum lambda=1+gamma sum a0 beta<=1+gamma Lambda, since sum a0 h<=Lambda. Normalize witness multipliers and thin included labels to exact inclusion (1-gamma)rho_x/a_x. This works also with gamma0.

Lift a real Q packet by independent actual local packets in each selected cell (singleton independently thinned by 1-gamma). Ideal inclusion ell_x=(1-gamma)^2 rho_x/(W_i a_x) on old T0, rho=m/w. Delete cheaper-tilde-price endpoints from each actual cross conflict of the homogeneous sign, paying each deleted label once. For pair x in B', y outside, the ideal joint inclusion probability <=m_x/(b gamma tilde_w_x) * m_y/(w gamma(1-gamma)tilde_w_y): use independence of the local B' draw conditional on selected quotient witness, and bound quotient selection of y by its individual inclusion, not a product of two quotient marginals. Thus expected total tilde-price deletion <=Delta_b/[b w gamma² gamma0(1-gamma)], where Delta_b sums actual old native wrong arcs for this sign. Let f_x<=ell_x be corrected inclusion, now actual homogeneous on T0.

Mix corrected packet with delta times T0's true floor-KKT packet (inclusion (1-gamma0)rho_x/tilde_w_x). The new inclusion j_x obeys sum tilde_w j<=1 by actual rank feasibility, so E_rho log(tilde_w j/rho)<=0. Pointwise use log[(1-delta)f_x+delta(1-gamma0)rho_x/tilde_w_x]>=log[(1-delta)ell_x]-(ell_x-f_x)/[delta(1-gamma0)rho_x/tilde_w_x]; follows by integrating the log derivative with the positive fallback floor. Rearrange:

sum_i c_i log W_i >= E_rho log(tilde_w/a)+2log(1-gamma)+log(1-delta)-Delta_b/[b w gamma² gamma0(1-gamma)delta(1-gamma0)].

Add both signs, entropy chain H(c)=H(rho)-(b/w)H(m_B'), use actual local debt and old Euler. With f=m(D),

w L_Q >= w eta + t w log w + xi(f-pi(D)) + bD0 - xi w log(1+p tau b)
        +4w log(1-gamma)+2w log(1-delta) - Delta/[b gamma² gamma0(1-gamma)delta(1-gamma0)].

Exactly the same original old Euler and prices (tilde improves log only); no second radius payment. First deletion charges >=-s f-xi pi(D). K cost D0 C(K) cancels leaving >=D0 epsilon b/2>=beta. Additional D1 and z cost <beta/50: each has mass <=f*, use old pi bound and s,xi<=1. Radius penalty <=xi p tau b<=D0 epsilon b/200. Log floors/mixture loss <=.012 beta late. Conflict penalty <=2*10^12/(epsilon L beta^4)<=.0002 beta. Strict L_Q>0 contradicts actual proper comparison. Hence flow.

## Age and target implications

For epsilon=p^-C, hard s log p>=c, T>= (1-o(1))log p/s, D0->infty, measured b0>=p^-O exp(-2gsT), floor and age conditions hold sufficiently late with fixed constants. L can be chosen <=p^O exp(O(sT))<=p^O m_x^-O(s), independent of arbitrarily tiny q. True old w_b(y)>=K m_y^s gives a product atom-power cap on the actual pair. Receiver sigma_y<=C_d m_y[1+s log(1/m_y)]<=2C_d m_y^(1-s). No inverse absolute atom floor.

For a prescribed other bank Y, select actual part where zy has the opposite of the required sign. Every genuine return there is the prescribed xy sign. Quantitative lower bound is only [(1-epsilon)q-sigma(V minus Y)]_+ without further receiver localization. A very narrow Y need not receive any of the law. This is the exact outstanding gate, not a claim that foreign receiver mass gives a direct edge.
