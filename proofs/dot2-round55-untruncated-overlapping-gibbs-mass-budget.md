# R55 — Untruncated overlapping Gibbs mass-budget theorem

**PROVEN.** Independent blocker worker, coordinator audit of all algebra and constants. Strengthens Dot3 R133 (linear expected max) and R130 (disjoint microscopic Gibbs) to a global exponential bound with no cutoff on the log age or on each boost density. Real source/deletion stocks can overlap arbitrarily across tests. The first fixed-bank gate is still open.

## 1. Hypotheses, concentration and exact score
Use SAME original full optimizer as R133, all original true rank prices u,v, measure m, stationary active R, eta>0, y=1/p, s+xi≤1. For ∅≠F and z∉F set g_F(z)=-log(R^u_{V\\F}(z)R^v_{V\\F}(z)), actual through-z old ranks. Let 0<eps≤1/8,t0=1−eps, 0<delta≤1, b≤delta*y/8, beta=exp(−delta² y/(24 b))≤1/16, v0=eps²/t0, k0=t0−(eps+2beta)/t0−eps>0, C1=1/t0. Take any finite family of actual F_i,T_i with F_i∩T_i=∅, m(F_i)≤b, nonnegative d_i(z) supported T_i, bounded by t0(exp(g_Fi(z)/s)−1), and B_i=Σ m_z d_i(z)≤b. Usage lambda_i≥0 satisfies for every physical z
 Σ_{i:z∈F_i}lambda_i≤1,
 Σ_{i:z∈T_i}lambda_i(1+d_i(z))≤1.
No constraint involving overlap across DIFFERENT tests besides these two physical occupancies.

**Claim:**
 k0 Σ lambda_i B_i ≤ C1 Σ lambda_i m(F_i)+E0,
 E0={2beta[s(1+log(1/t0))+xi]+xi log(1+v0+delta)}/(s eps).       (55.G)

Proof: independent bits A_i of probabilities P_i=eps lambda_i. Let S_z indicate all deleting bits containing z OFF; h_z=E S_z≥t0. Put a_z=1−ΣP_i d_i(z)≥t0 and W_z=a_z+Σ A_i d_i(z). W_z independent of S_z because each test's boosted and deleted stocks disjoint. One actual raw prior rho_z=m_z S_z W_z/h_z has E rho=m. Positive envelope
 rho_bar,z=m_z[a_z S_z/h_z+Σ A_i d_i(z)/h_z]
dominates rho and has mean ≤(1+v0)m_z (the omitted survival factor only on boosts; total expected boost≤eps). For an original binary atom/open row ell with old mean≤y, changing bit i changes envelope by at most
 J_i=(Σ ell(z)m_z d_i(z)+m(F_i∩ell))/t0≤3b.
The two occupancies give Σ P_i J_i≤3eps y, and independent Doob conditional variance ≤ΣP_i J_i²≤9eps b y≤2b y. Fixing S_z=1 sets its deletion bits OFF, changes mean ≤Σ_{i:z∈F_i}P_i J_i≤3eps b; optionally fixing one unrelated boosting bit ON adds ≤3b. Remaining bits independent, same variance bound. Conditioned or unconditioned mean≤(1+v0)y+4b. Freedman/Bernstein bounded difference at deviation delta y/2 gives per row failure≤beta (denominator ≤20b in exponent, so 24 safe). Delete actually retained centers failing old atom/open row envelope cap (1+v0+delta)y. Normalized actual sparse radius≤(1+v0+delta)y/r, r cleaned raw mass. In the nonnegative baseline plus boost representation of rho, each term's conditional failure≤2beta; hence expected removed raw mass d and active mass d_R each ≤2beta. True old through-rank upgrades as R130 are feasible inside cleaned A. Write G=sum_A rho(genuine two-rank log upgrades). Original stationarity/exact score comparison, unbiasedness and −r log r≤1−r for ALL r≥0 give
 E[G−s Σ_A rho log(rho/m)] ≤ s d+xi d_R+xi log(1+v0+delta).
No minimum atom, no uniform boost-density upper bound; only their actual weighted mass.

## 2. Net credit without beta times large log age
The log(1/h_z) part of entropy costs at most eps C1 Σ lambda_i m(F_i) in expectation (nonnegative, raw expectation m). At z condition S_z=1. Put f_i=log(1+d_i(z)/t0)≤g_Fi(z)/s whenever d_i>0. Baseline a_z has
 log W_z≤log a_z+Σ A_i log(1+d_i/a_z)≤log a_z+Σ A_i f_i.
Hence −E log W_z≥Σ P_i d_i−Σ P_i f_i. Removing failed center loses at most 2beta log(1/t0) in this lower estimate, since log W_z≥log t0. In addition baseline earns true gain f_i when A_i on, no other positive boost at z on, and row acceptable. These events disjoint by i; conditional probability≥P_i(1−eps−2beta) (other positive boost probabilities sum≤eps from SECOND occupancy; conditional row bound proved above). Multiplying by a_z∈[t0,1], f_i≤d_i/t0, baseline net expected gain in units s is at least
 [t0−(eps+2beta)/t0]ΣP_i d_i−2beta log(1/t0).
Each actual boosted mass A_i d_i, on retention and A_i=1, has true gain g_A/s≥f_i≥log(1+d_i); overage of log W_z above log(1+d_i) is at most Σ_{j≠i} A_j d_j/(1+d_i), conditional expected≤eps/(1+d_i). Thus its expected net ≥−eps P_i d_i, even after row failure; only bounded negative overage paid, never a large positive g_i times failure probability. Sum over physical labels yields exactly 55.G. This baseline+boost decomposition is not adding separately optimized ranks; each uses the SAME actual g_A.

## 3. One common dual tariff, then remove density cutoff
Finite packing over ALL F,T and extrema of each polytope 0≤d_z≤t0(exp(g_F/s)−1), sum m d≤b. Delete negative-demand tests before applying 55.G. Finite packing-cover LP dual yields ONE pair of nonnegative actual vectors t_F,t_B with total mass sum_z(t_F+t_B)≤E0 and
 k0 Σ_z m_z d_z≤C1 m(F)+t_F(F)+Σ_{z∈T} t_B(z)(1+d_z)
for every physical test (linear interpolation for every d with same T). These are derived prices, not new normalized priors.
Fix kappa, theta>0, c0=k0−kappa−kappa/theta>0. Good source labels t_B(z)≤kappa m_z (exceptional physical mass≤E0/kappa). Let a0=max m on tested source stock, Q_F=C1 m(F)+t_F(F). If Q_F+kappa a0<c0 b and m(F)≤b, then
 Σ_good z∉F m_z [exp(g_F(z)/s)−1−theta/t0]_+ ≤ Q_F/(c0 t0).    (55.U)
Proof: take actual high sources with d*_z=t0(exp(g_F/s)−1)≥theta. If total B*≥b, greedily take complete boosts until b reached, at most one partial last coordinate. Price of support among full large entries ≤(kappa/theta)sum md; partial last with d<theta costs ≤kappa a0 extra. Dual would give c0 b≤Q_F+kappa a0. Contradiction. Thus all high boosts fit physically, use dual on all with no partial and c0 B*≤Q_F. Desired sum≤B*/t0. No truncated log-age factor.

Hard b=a^gamma, a=max original atom, fixed gamma>0: choose eps=b^(1/4), delta=sqrt(72 b p log(1/b)), beta=b³. Eventual parameter conditions under hard p,a,s,xi regime; E0≤a^(gamma/4−o(1)), kappa=a^(gamma/12), theta=sqrt(kappa), c0,t0,C1→1. For other grades choose the displayed exact E0, not this asymptotic automatically.

## 4. Direct original bank and age cancellation
Let X,Y be actual prescribed disjoint donors, choose eligible Y*⊂Y with t_F(y)≤kappa m_y and tau_y≥ell m_y (true target prior tau and ell>0); good x in X have t_B(x)≤kappa m_x. For actual required-sign neighbors F_x=N_req(x)∩Y*, g_Fx(x) measures ONLY the compatible old rank (consumed true rank through x uses no such neighbors and stays 1). Define
 A_x=m_x[exp(g_Fx(x)/s)−1−theta/t0]_+.
Stationary log(uv)=s log m+eta−xi(log p+1)+xi R gives the EXACT identity
 m_x exp(g_F(x)/s)=exp([xi(log p+1−R_x)−eta−log((R^u_{V\\F}(x)R^v_{V\\F}(x))/(u_x v_x))]/s).
Entire atom log age cancels; no loss factor beta log(1/m_x). Choose b0≤b such that (C1+kappa)b0+kappa a0<c0 b. If m(F_x)<b0, apply 55.U to just x and the measured F_x; else width already ≥b0. Thus
 m(F_x)≥min(b0, c0 t0 A_x/(C1+kappa)).
Restrict raw product sigma_x tau_y to ACTUAL required edges on these good stocks. Its entries already satisfy both old native and unit two-role product-power bounds, unaries≤sigma,tau. Hence joint capacity≥ell Σ_good x sigma_x min(b0,c0 t0 A_x/(C1+kappa)).
This direct estimate is conditional on measured genuine compatible multiplicity being small. Arbitrary foreign nuisances can be included in F_x if paid by their actual mass+tariff; subtract their true contribution when lower bounding required in-bank neighbors. No proof all cold cases supply low compatible multiplicity.

## 5. True opponent packets, without dropping high-tariff labels
Use R54 actual rooted packet J|y of consumed rank through true weak record. Source good via t_B, no need drop bad target labels. For hard w≥K m^s, m(J)≤qmax=K^-1 a^(1−s). Original KKT and receiver density≤D m give E_{Q,J|y} t_F(J)≤D qmax E0. If C1 qmax+kappa a0<c0 b/2, bad J envelopes whose Q_J makes 55.U invalid cost ≤2D qmax E0/(c0 b). Every substock of a valid J qualifies. Apply the same constant-one Stieltjes argument as 55.1 to exp(g/s) truncated BELOW by threshold (not above) for good sources, template U⊂J, and common tariff C1m+t_F; divide by c0 t0. Unrooted sampling uses only valid-envelope J where the pointwise test holds, so if retaining this indicator use its true conditional probability, and bound remaining bad packet probability as above. Gives exponential same-record tails at exact log age even if odds vary widely. It does NOT force nearunit witnesses on a prescribed bank, and never modifies a forbidden sign.

First gap: universal forcing either actual low relative compatible multiplicity (after affordable physical deletions) or score contradiction. Spreading exact dual tariffs and age cancellation remove an accounting obstruction, not the structural foreign-return obstruction.
