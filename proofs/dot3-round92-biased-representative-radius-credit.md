# Round 92 — Optimize actual representative bias and charge a strict radius decrease

**PARTIAL / Narrow-role width OPEN.** R64–88 generally paid only for possible radius inflation; they discarded a potential gain from decreasing the actual sparse radius. This round adds an exact minimax optimization of a bounded physical representative bias, its common near-active row dual certificate, and a strengthened ORIGINAL score-to-distinction receipt including an explicit positive radius credit. The bias uses the same old atoms and bounded per-label selection density. Absence of such a credit has a concrete common-law obstruction, not just separate row bounds. We have not proved that arbitrary fixed H forces the credit or a paid same-bank return.

HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 aa294218066ecddbb30ec853b1e0ca2421d56da9; Astra ecf48ad81dbc9edee5c2f08eca4e3cd4695d16. Inputs (64.1) original-score comparison, (85.1) deletion gain loss, R85 physical error-packing dual. We restrict to the same original hard owner and actual row arrays used for Narrow-role width.

## 1. One common minimax radius defect, exact physical-row dual

Let the original probability m have full score eta>0 and original active probability pi, working sparse positive row and max atom bounded by y=1/p. Fix ANY actual partition into nonempty cells C_i of old mass c_i<=y, including singleton leftovers and at least one nonsingleton. Let r(z) denote the cell index of actual label z (not its representative). Put mu_i(z)=m_z/c_i for z in C_i. Choose independent actual representatives R_i, but choose the distributions q_i in the finite feasible polytopes
    sum_{z in C_i}q_i(z)=1,   0<=q_i(z)<=2 mu_i(z).
In the singleton case q_i=1. These are bounded selection biases, not new original priors. For every original label z define
    d_q(z)=sum_{i != r(z)} c_i sum_{v in C_i} q_i(v) G(z,v),
    d_0(z)=sum_{i != r(z)} mu(C_i intersect N(z)).
d_q(z) is precisely the conditional expected pushed open row if z is its selected representative; we also test all z not selected, conservatively. d_0(z) is the same expectation at the original unbiased rep choice and <=d_mu(z)<=y. Define
    y_* = min_{q} max_{z in V} d_q(z),   Delta=y-y_* >=0.

For an arbitrary probability nu on the ONE actual original row set put
    A_i(v;nu)=sum_{z notin C_i} nu_z G(z,v),
    bar A_i=sum_{v in C_i} mu_i(v) A_i(v;nu),
    L_i(nu)=min_{0<=q_i<=2 mu_i, sum q_i=1} sum_v q_i(v) A_i(v;nu).
The last optimum fills the lowest A_i values subject to their literal density caps (fractional allocation, including possible fractional final atom).

**Theorem 92.1 (exact dual defect).** The minimax value is attained, and
    Delta = min_{nu prob on V} [
       sum_z nu_z (y-d_0(z)) +
       sum_i c_i (bar A_i-L_i(nu))].                    (92.1)
If MAD_i(nu)=sum_{v in C_i} mu_i(v)|A_i(v;nu)-bar A_i|, then
    (1/2) MAD_i(nu) <= bar A_i-L_i(nu) <= MAD_i(nu).
In particular there is one literal common row probability nu_* with
    sum_z nu_*(z)[y-d_mu(z)+mu(N(z) intersect C_{r(z)})]
       +(1/2) sum_i c_i MAD_i(nu_*) <= Delta.            (92.2)
Delta=0 if and only if there is such an actual probability concentrated on old saturated rows of open degree y AND zero old positive mass inside their own cell, whose external incidence A_i(v;nu) is CONSTANT across every cell. No hidden demand that nu_* equal the original active mixture pi. These are two different probabilities with different definitions.

Proof. The minimax is a finite linear program, with a distribution over tested maximum rows giving its dual. More explicitly
    y_* = min_q max_nu sum_z nu_z d_q(z)
        = max_nu min_q sum_z nu_z d_q(z)
        = max_nu sum_i c_i L_i(nu).
Both probability/selection domains compact convex and bilinear objective, or use ordinary finite LP duality. The exact identity sum_i c_i bar A_i=sum_z nu_z d_0(z) gives (92.1). For fixed i, q_i/mu_i-1 in [-1,1] and has mu_i mean zero, so its improvement over bar A_i is at most MAD_i. For the other direction let S_v=sign(A_i(v)-bar A_i), and use
    q_i(v)=mu_i(v)[1-(S_v-E_{mu_i}S)/2].
This is a nonnegative probability <=2 mu_i. Its improvement is precisely MAD_i/2 by cancellation of the mean-zero term. This proves both inequalities. Use a minimizing nu in (92.1); nonnegative slack and MAD terms, and d_mu(z)-d_0(z)=mu(N(z) intersect its cell), to get (92.2). Every mu_i(v)>0. Thus Delta=0 forces both slack and within-cell variation vanish on their respective supports. Conversely any such nu makes the displayed exact dual defect zero. QED.

Interpretation for actual cold paired or multi-role arrays: either there is a bounded reweighting of genuine representative choices that lowers the maximum expected sparse open degree, or there is a common near-saturated row law balancing all cells quantitatively. An active row law balancing one cell at a time is not sufficient. However (92.2) only gives constancy of A_i averaged under one nu, not literal adjacency equality, independence of rows, or original stationarity of nu.

## 2. Radius concentration at the optimized biased law

Take one actual optimal q in Theorem 92.1 and sample R_i independently. Put
    a=max_{nonsingleton C_i} c_i,
    qmass=sum_{nonsingleton C_i} c_i,
    cmax=max_{all cells} c_i,
    v0=min(y_*,qmass).
For d>0 set
    beta=exp[-d^2/(4a(v0+d))],
or beta=0 if d>=qmass. Conditional on the chosen representative of any one cell, its full pushed open row is a sum of independent other-cell contributions in [0,c_i], plus deterministic singletons. Its expected value is d_q(z)<=y_*. The total mean of random terms <=min(y_*,qmass). The R64 exponential proof applies unchanged to these q_i (does not need unbiasedness), so probability its pushed open row exceeds y_*+d is <=beta uniformly conditionally on own chosen rep. The beta=0 option follows from the maximum deviation of all random terms being at most qmass.

Delete actual whole cells B whose own selected pushed row exceeds y_*+d. As usual this need not be a simultaneous high probability assertion about every row; the expected old mass mu(B) and the original ACTIVE mass pi(B) are each <=beta, by multiplying the fixed probability bound by each actual cell's corresponding mass. Every remaining selected row loses nonnegative pushed mass, every retained pushed atom <=cmax. Put
    rho=max(cmax,y_*+d).
The actual quotient of selected retained reps, before normalization, has every positive row and largest atom <=rho. After normalization by retained actual old mass w its radius is <=rho/w. A strict radius improvement certificate exists if rho<y. In that case put
    L=eta+xi log(y/rho)>0.                              (92.3)
This is a joint score credit, not an assertion that the normalized quotient's radius is <=rho. Normalization is explicitly paid by the original entropy term in (64.1).

## 3. Exact extra original gain in a physical receipt

Let g_i=c_i[D(C_i,mu_i)-s H(mu_i)] as in R85, G=sum_i g_i. For singleton g_i=0. For the chosen actual rep r_i of a nontrivial cell define the old optional deletion prices as before
    T_z=s m_z+xi pi_z,
    b_x=(2-s)m_x(1+log(c_i/m_x)) for nonrepresentatives,
    k_x=T_x+b_x (nonrep),
    k_{r_i}=T(C_i)+g_i.
In particular singleton k_z=T_z. For any actual optional mark the mass of its deletion closure is at most
    h_x=m_x (nonrep), h_{r_i}=c_i.
Define the **explicit augmented** mark price k_x^+=k_x+L h_x. This extra cost pays the *lost radius/positive-score credit* if the receiver is deleted; it is not silently identified with old native price or old pi. All mark closure and gain-loss rules of R85.1 apply, including unions of overlapping closure marks paid only once physically.

**Theorem 92.2.** On this original owner, whenever rho<y, there is an actual entropy-tariff error-edge packing for each drawn retained quotient, using real endpoint prices k^+ and the same genuine direct/indirect star resource F tariffs of R85, with average mass |b| satisfying
    3 |b| >= (1-beta)(G+L) - (s+xi) beta.              (92.4)
Pushed to literal distinguishing triples (r_i,x,z) and averaged over the SAME actual bounded-bias reps, it obeys
    b(r_i,x,z)<=4 (m_{r_i}/c_i) F(m_x,m_z),            (92.5)
    sum_z b(r_i,x,z)<=2 (m_{r_i}/c_i)(T_x+b_x+L m_x),
where x is a nonrepresentative. An exterior singleton tester z has total receipt <=T_z+L m_z. No native return or legal eligibility inference.

Proof. The pre-linearized actual score comparison in R64 (64.1) remains valid for rho<y. Indeed on a true retained quotient of mass w=1-r and actual radius at most rho/w, the old stationarity and nominal factorization calculation gives
    w L_Q >= w eta + (s+xi)w log w
           + xi(r-pi(R)) - mathcal E + G_ret - xi w log(rho/y).
Here R is the actual deleted union of labels; G_ret is the exact gain of the actual retained within-cell stocks, and mathcal E uses true error-independent-set laws. The actual representative graph is proper. Since w log w>=-r and its score <=0,
    mathcal E+s r+xi pi(R) >= G_ret+w[eta+xi log(y/rho)]
                            =G_ret+wL.                 (92.6)
If w=0 the same form is trivial with zero right-hand side. No sign restriction d>=0 is needed in this algebra, since rho>0 and the actual radius upper bound was proved. This is precisely where a radius decrease supplies a positive credit.

For fixed representatives first delete mandatory bad cells B. Optional mark set S uses actual closure within retained cells. Additional original deletion costs and loss of retained-cell gains are bounded by sum_{x in S}k_x by (85.1). The total optional mass loss from the retained stock is <=sum h_x; hence the loss of wL from (92.6) is <=L sum h_x. If G_surv denotes sum of original g_i over cells outside B, then (92.6) gives
    sum_{x in S} k_x^+ + mathcal E_res
        >= G_surv + (1-mu(B))L - T(B).
This holds for every S and actual residual repair laws. It also covers w=0 because the required total gain and credit losses are included. Apply the same actual R85 error-edge LP and threshold dual rounding (vertices and one direct/indirect star tariff per edge, threshold 1/3): delete selected vertex labels by their closure and repair selected remaining true stars with their actual F cost. This proves 3M_E>=right side for each realization. Take expectation, using E G_surv>=(1-beta)G, E mu(B),E pi(B)<=beta. Push each actual edge's mass to its true directed distinguishing triple using the R84 two-switch rule and average. All assignments still yield actual distinct tester z outside the source cell. This proves (92.4).

For direct cases, the probability of source representative r_i is q_i(r_i)<=2m_{r_i}/c_i; conditional resource is F(m_x,m_z). In indirect cases the tester z is itself the real rep of a different cell C_j, with independent probability q_j(z)<=2m_z/c_j. The whole-cell leaf resource is F(m_x,c_j). Concavity gives (m_z/c_j)F(m_x,c_j)<=F(m_x,m_z). Thus (92.5), factor four, and the source bound by conditional endpoint price. For an exterior singleton actual tester the realization-wise endpoint bill is exactly T_z+L m_z regardless of source. Bias affects only sampling of actual representatives; old atoms and original active prices in every mark and entropy tariff remain unchanged. QED.

**Quantitative inverse.** If cmax<=y-Delta/2 and d<=Delta/2, then rho<=y-Delta/2 and L>=eta+xi Delta/(2y), using -log(1-u)>=u. In this regime a small measured entropy-tariff receipt forces small Delta or contradicts
    3|b| + (s+xi)beta >= (1-beta)(G+eta+xi Delta/(2y)).
For example, if the receipt and tail are o(xi Delta/y), strict score comparison impossible even if G itself is tiny. Conversely a degree-minimax flatness dual (92.2) is the precise obstruction to obtaining that extra credit from bounded representative bias. Do not equate approximate dual flatness with a warm native sign relation.

## 4. Scope, countermodels and next implication

This new route can be applied to ANY particular disjoint actual array, including selected rows of R82 or actual cross-profile classes from R89. We optimize q only for the realized partition. Extra credit can supplement the previously entropy-only lower bound even for cells of very low entropy. It is not free: q is at most twice old conditional label incidence, and the radius credit lost on deletion is charged by L h_x exactly. To convert to R81 legal replay would still require true eligibility and sufficient original conditional atom-power caps after normalization; no such conclusion drawn.

A simple zero-credit obstruction is the R86/R87 diffuse matching-star fixture with a disjoint balancing biclique determining the sparse max row. For partition of the source pairs into cells, use nu concentrated at an actual spike max row: zero old within-cell mass for that singleton, A_i constant zero on every source cell, all other tested cells singleton. Then (92.1) gives Delta=0 exactly. That fixture fails full exact optimization and hard floors as previously shown; it only demonstrates that high complexity, tiny cells or a cold signed matching alone do not ensure a strict radius credit. Even a full optimizer could in principle have a different dual flat near-active law from the original pi. The full fixed-H obstruction would need to rule out such common balance on an appropriate actual array OR pay a sufficient true return without it.

The next exact step remains open: from arbitrary fixed H and the full exact owner force a sufficient non-flat actual representative array with affordable eligible receipts, or another strict original comparison / paid required-sign replay. Degree credit alone no longer needs to be discarded, but neither a positive entropy receipt nor a near-active dual solves original sign eligibility. No Narrow-role width or general EH closure.
