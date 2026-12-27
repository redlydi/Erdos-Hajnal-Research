# R131 CP05 — exact finite hit-price sensitivity and sharp nonuniform-step diagnostic

**PROVED, PARTIAL.** Parent d6f69f8d632f5eeacab4b4f21a4f21aef0f94466; R130 CP08 and R131 CP03. Independent audit lane with exact finite proof. This tests any proposal to transform tiny hit-derivative to a fixed-power finite step; it is NOT a hard-owner counterexample.

## 1. Exact nonlinear log-value sensitivity (single or aggregate tax)

Let d(I) in [0,1] be any physical bounded charge of actual stable set I, e.g. aggregate hit tax of CP03. Let Phi(e)=max E_m ln a among positive prices with every actual stable constraint sum_I a<=1−e d(I), 0<=e<1. Phi(0)=E_m ln u. Let G(e)=Phi(0)−Phi(e), Theta=max E_P d(I) over exact original stationary P. Jensen using maximizing P gives E_m(a/u)=E_P a(I)<=1−e Theta, hence G(e)>=−ln(1−e Theta). The exact finite LP dual gives k,lambda0 with sum_I k<=−d(I)+lambda0(1−u(I)), E_m(k/u)=−Theta. For sufficiently small e>0 with e lambda0<=1 and |e k_i/u_i|<=1/2 for all labels, u+e k meets ALL penalized stable constraints, so Taylor
 G(e)<=e Theta+2e² E_m(k/u)^2.
In particular **G'(0+)=Theta** for each fixed finite true graph and charge. No uniform positive step follows.

Define the ACTUAL convex polytope
 Z_e=conv{ u*1_I/(1−e d(I)) : I actual stable}.
For any feasible a and z in Z_e, <z,a/u><=1, whence E_m ln(a/u)<=D(m||z) by log-sum, using generalized divergence even if z not subprobability. At finite optimum a, nonnegative KKT multipliers for actual constraints obey sum lambda_I(1−e d(I))=1 by dotting stationarity with a. Their normalized mixture yields z_i=u_i sum lambda_I 1_{i in I}=m_i u_i/a_i. Hence equality and
 **Phi(e)−Phi(0)=min_{z in Z_e} D(m||z), G(e)=max_{z in Z_e} E_m ln(z/m).** (131.10)
Every positive coordinate exists; no zero denominator at an optimum. For a maximizing mixture P_e write r=E_{P_e}u*1_I, dbar=E_{P_e}d(I). Then z−r>=0, its total <= e dbar/(1−e), |r|<=1, and |z|>=exp(G)>=1. Consequently G<=ln(1+e dbar/(1−e)). Normalized Pinsker on z/|z| gives
 ||r−m||_1 <= sqrt(2 e dbar/(1−e))+2e dbar/(1−e).
Define relaxed Theta(tau)=max E_P d(I) over probability laws on all stable sets with ||E_P u1_I−m||_1<=tau. Exact stationarity at tau=0 gives Theta(0)=Theta. This finite compact function is right-continuous at zero, but (131.10) only controls a finite step via its value on approximately stationary laws. For e<=1/2 the above gives G(e)<=ln(1+e Theta(6 sqrt(e))/(1−e)). Thus we need a uniform physical modulus of relaxed-hit sensitivity, not merely an exact derivative.

## 2. Exact fixed-prior counterexample to uniform finite-step sensitivity

Let N>=3, even cycle C_{2N} with stable shores F={f_i}, G={g_i}; f_i red to g_i and g_{i+1} (mod N). Set theta=1/N, m_f=theta/N, m_g=(1−theta)/N, old u=1/N at all labels. Only saturated stable packets are whole shores: any nonempty proper k-subset of F has >=k+1 cyclic neighbors in G, hence any mixed stable has size <=N−1. Original exact stationary law chooses F with probability theta, G with 1−theta; u Pr=m. Old clique prices v_f=theta, v_g=1−theta are feasible (all actual edges v_f+v_g=1); uniform matching-edge clique law has inclusion 1/N, exact v Pr=m. Therefore both fixed-prior log prices exactly optimal. For binary hit of F, Theta=theta, n(F)=N theta=1.

Actual near-saturated packets I_i={f_i} union (G minus {g_i,g_{i+1}}) have rank1−1/N, and uniform law on them has incidence vector r exactly m_F on F with mass deficit 1/N on G. Every such packet hits F. Thus relaxed Theta(1/N)=1 whereas Theta(0)=1/N.

By cyclic symmetry and strict log concavity, opt penalized prices a,b constant on F,G. Constraints b<=1/N, N a<=1−e, and k a+(N−k−1)b<=1−e for k=1,...,N−1 (contiguous F choice attains maxima). For e<=1/(N−1) choose a=(1−e)/N,b=1/N, feasible and simultaneously largest. Above crossover choose a=(1−e)/N, b=(1−e)(N−1)/(N(N−2)). This satisfies all inequalities: k=1 binding, k>1 weakly smaller; pure F,G conditions hold. It maximizes weighted prior log objective already under single relaxation a+(N−2)b<=1−e, since theta=1/N. Therefore EXACT penalty gap is
 G(e)= theta[−ln(1−e)] if e<=1/(N−1),
 G(e)=−ln(1−e)+(1−1/N)ln[(N−2)/(N−1)] otherwise.
As N→infinity at every fixed e>0, G(e)→−ln(1−e) despite derivative theta→0 and n(F)=1. This eliminates the proposed uniform O(e Theta) extrapolation using only exact two-sign fixed-prior KKT. The graph is claw-free, but uv=m and full hard R35 hereditary floor, proper LOG and sparse asymptotic conditions not asserted. In particular NOT a counterexample to full Strict Overlap or EH. Reproduce analytically above; no reliance on a numerical optimizer.

## 3. Actual no-hit prior and scope
For a true maximizing stationary P, define g_i=P(hit F|i in packet), theta=E_m g. No-hit conditional prior rho_0(i)=m_i(1−g_i)/(1−theta) on B={g<1} has exactly old stationary stable witness law, so G_u(B,rho_0)=0. Complementary slackness of the binary hit dual also makes E_rho0(k/u)=0. Thus one may legitimately test mean-zero price perturbations on this actual proper support, at a baseline cost O(t theta(1+ln1/theta)) via original active-row budget and D(rho_0||m)<=−ln(1−theta). This does not imply positive variation; k may vanish on B, large relative derivative may dominate allowed step, and radius/proper-support score slack remains. For actual noSO deficient cell n(F) may itself be tiny (CP03); the cycle's high inventory is a finite sensitivity diagnostic only.

Next: prove a uniform relaxed-hit modulus USING full R35 comparisons on same physical domains, or avoid it via CP01–04's genuine packetwise boundary. Fixed-prior sensitivity alone is insufficient. Strict Overlap OPEN. EH OPEN.
