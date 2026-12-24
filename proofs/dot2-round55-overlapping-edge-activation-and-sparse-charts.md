# R55 — Overlapping edge activation, synchronized projection, and actual sparse chart

**PROVEN.** Independent audit worker extension of 55.M. No injective matching hypothesis or age ratio needed for the noninjective physical mask theorem. True old prior is constructed as one number per label even when records overlap.

Let Q be a true required-sign probability (or subprobability of total g0≤1), on prescribed disjoint X,Y, Q_z=sum of incident Q_e≤D m_z. Keep only the actual endpoint support B with Q_z>0, d=m(B). Independently activate each actual record e=xy with probability theta_e∈(0,1], put H_e=Q_e 1_e/theta_e. Define ONE raw physical prior:
 rho_z=(m_z/Q_z) Σ_{e∋z} H_e on B; rho=m outside B.
Thus E rho=m and Σ_inc H_e=(Q_z/m_z)rho_z≤D rho_z exactly, pointwise. Repeated endpoint does not become repeated vertex. Actual support is the union of real selected endpoints plus exterior.

Each original binary atom/open row is a sum of independent edge contributions and deterministic exterior. Its real jumps bounded by
 b=max_e (Q_e/theta_e)(m_x/Q_x+m_y/Q_y)≤2a/min theta_e, a=max m.
Mean ≤1/p, variance ≤b/p. Conditional on one edge e activated, its contribution increases mean by ≤b and other independent variables are unchanged. For 0<delta≤1, b≤delta/(2p), beta=exp(-delta²/(16pb)), probability a real row fails the cap (1+delta)/p is ≤beta conditional on any incident edge being active, and likewise unconditional. Repair by deleting bad actual centers as in R54. For endpoint z,
 E rho_z 1{bad z}=(m_z/Q_z) Σ_inc Q_e Pr(bad z | e active)≤2beta m_z,
and same outside by unconditional failure. Original active-mass deletion ≤2beta since R≥0, E_mR=1. Actual raw edge support loses ≤4beta g0 in expectation after either endpoint failure.

For raw multipliers rho_z/m_z (may be <1 now), Jensen convex xlogx gives
 E sum rho_z log(rho_z/m_z)≤ L:=Σ_e Q_e(m_x/Q_x+m_y/Q_y) log(1/theta_e).
Constant theta gives L=d log(1/theta), but arbitrary record probabilities allowed. Deleting labels can remove NEGATIVE entropy; a raw term ≥−m_z/euler, and unconditional bad-row probability≤2beta. Thus expected retained entropy≤L+2beta/euler. Let A be cleaned support, r=rho(A), q=rho|A/r. Use exact original joint price projection 55.P in each sign; expected sum of raw gains bounded as before:
 M=E r(Γ_u+Γ_v)≤M0:=s L+2beta(s+xi+s/euler)+xi log(1+delta).
Here euler=exp(1), not an edge. No assumption raw mass≤1 and no separate priors per edge.

On actual retained edge e thin H_e by min(1, bar_rho^u_x/rho_x,bar_rho^v_x/rho_x,bar_rho^u_y/rho_y,bar_rho^v_y/rho_y), bar_rho^w=r k^w, the old weighted packet-incidence at the exact local log-price projection. Since incident H_z≤D rho_z, total throttle loss over all actual edges ≤D times SUM over the two vertex-rank deficits on B. Local generalized KL and Cauchy give expected loss≤2D sqrt(d M0). On the retained actual record choose the four actual packets through its own endpoints. Importantly for one rank w the AGGREGATE of BOTH endpoint-slot unrooted packet marginals is dominated by D rP_w: the roots count at most D bar_rho^w_z at each physical label z, so Σ_{z∈I} D bar_rho^w_z/P_w(z∈I)≤D r w(I)≤D r. Hence losses when any of the four witnesses has old weight <1−kappa are ≤D M0/kappa (not 2D; improvement to 55.M). Final mass
 g≥[g0(1−4beta)−2D sqrt(d M0)−D M0/kappa]_+.
Integrated over one common real edge-activation mask this law is pointwise ≤ORIGINAL Q. All actual packets live on SAME repaired A, not necessarily own bank. Entry cap of the weak record is not upgraded.

## Sparse chart with record-size-biased activation
For eps>0 iteratively remove actual endpoint of current Q-degree Q_z<eps m_z, deleting its true incident records. Each physical discarded endpoint billed only once, total lost weight≤eps. Residual sublaw g0≥1−eps has Q_z≥eps m_z. Set theta_e=k Q_e/(1+k Q_e), so H_e=(Q_e+1/k)1_e. E number of real active edges≤k g0. Row jump bound b≤2a+2/(k eps). Exact Var(H_e)=Q_e/k, so Var(rho_z/m_z)=1/(kQ_z). Under size-biased distribution for a nonnegative random variable Z of mean1, E Z log Z≤log E Z² by Jensen. Thus sharper entropy bill:
 L ≤ sum_{z∈B} m_z log(1+1/(k Q_z)),
using this as L in M0. No conditional record entropy or degree-count loss.

If n_raw=Σ_{xy actual required sign} Q_X(x)Q_Y(y) is the TRUE unnormalized cross-sign product mass, then conditional on any selected edge e=xy, probability of any shared endpoints with e ≤k(Q_x+Q_y)≤2kDa. Other record pairs collide with probability ≤(k²/2)Σ_z Q_z²≤k² D a, using independence of their separate activation variables. A foreign required-sign cross between other active records has probability≤k² n_raw by union bound over ordered distinct records, and a cross with e has conditional probability ≤k[Q_Y(N_req(x))+Q_X(N_req(y))]. Averaging weighted by original Q_e gives total ≤2k n_raw. Thus discarding masks that are not actual distinct-endpoint diagonal match arrays costs at most
  g0(2kD a+k² D a)+(2k+k²)n_raw
in EXPECTED RAW RECORD mass (replace g0 by 1 for a weaker bound). The conditioning on the sampled edge is essential; an unconditional good-chart probability would not suffice. All signs within shores remain unrestricted. Old native mincut can delete unary stock of small mass and leave n_raw small since actual native arc tariff≥Q_XQ_Y, but do not assume analogous control if supplied marginals change.

This is an actual sparse chart preserving input-record dominance and all four own-root packet witnesses on its repaired physical support. At k polynomial and age extremely fine, s L may still be huge. At k large enough to reduce entropy bill, the true foreign/collision costs k² n_raw, k² a may become large. No rate forcing all three small from fixed-H freeness/full optimality established. This is the exact tradeoff, not a completed native gate.

Independent audit: conditional row repair, entropy of raw multipliers below 1, weighted incidence clipping and both-slot packet domination are verified analytically. No duplicated labels, no cloned price variables, no extrapolated age cutoff.
