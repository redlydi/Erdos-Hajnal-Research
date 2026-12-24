# R54 — Continuous joint local/foreign original-score mask invoice

**PROVEN necessary inequality, not universal NRW.** Extends Dot-3 R130–131: arbitrary heterogeneous activation, exact non-double-counted local AND foreign receipts, no minimum positive likelihood ratio, no fixed demand threshold, and the proper-support positive-score rebate. All graph labels, prices and row constraints are original.

## Setup
Use original full hard optimizer as in R130: m>0, normalized, prices u,v feasible for actual stable/clique packets, original eta>0, s,xi>0, t=s+xi<=1, y=1/p the selected sparse radius bounding every original atom and selected-sign open row. Stationarity log(uv)=s log m+eta-xi(log p+1)+xi R with E_m R=1 and R>=0. Every actual support and feasible normalized trial has score <=eta, every proper actual support has score <=0. Original separate KKT provides a saturated old packet through every vertex for each price. Only these explicitly assumed original axioms are used.

Take arbitrary disjoint original cells C_i, c_i=m(C_i), b=max c_i, q_i=m|C_i/c_i. Choose any probability nu_i with nonempty actual support S_i subset C_i, finite density bound M_i>=1, r_i(x)=nu_i(x)/q_i(x)<=M_i. Activate independently across cells with probabilities 0<e_i<=1/(2 M_i). On active cell choose nu_i; otherwise choose nu_i^0=(q_i-e_i nu_i)/(1-e_i). The latter is strictly positive, q_i/2<=nu_i^0<=2q_i. Raw mass rho is c_i times chosen prior in each cell and m elsewhere; E rho=m, every outcome has mass one. No lower bound is imposed on positive r_i; all cuts use actual S_i.

Let F_i=C_i minus S_i. For x outside F_i and price w=u or v define
    g_i^w(x)=-log max{w(J): x in J subset V minus F_i, J actual w-homogeneous}.
For x in F_i put g_i^w(x)=0 (never used when cell active). Fix 0<L<infinity; set ell_i^w(x)=min(L,g_i^w(x)).
For physical x in C_i put c_x^w(h)=e_i r_i(x) 1{ell_i^w(x)>h}; outside all cells put c_x^w(h)=0. Thus 0<=c_x^w(h)<=1/2. For h in [0,L] define the foreign response probability
    P_x^w(h)=1-product_{j: x outside C_j, ell_j^w(x)>h}(1-e_j).
Empty product is one. All quantities computed on original real deletion stocks.

Define the continuous joint receipt
    B=sum_x m_x sum_{w=u,v} integral_0^L [
             c_x^w(h)+(1-c_x^w(h)) P_x^w(h)] dh.       (54.1)
Define exact entropy cost
    E=sum_i c_i[e_i D(nu_i||q_i)+(1-e_i)D(nu_i^0||q_i)].
Let P_*=1-product_{i:S_i proper subset C_i}(1-e_i). For 0<delta<=1 and b<=delta y/2 put beta=exp(-delta² y/(16b)).

**Theorem.** Under the stated original axioms,
    B+eta [P_*-2 beta]_+
       <= s E + 2 beta[s(1+1/e_math)+xi+2L]
                         +xi log(1+delta).              (54.2)
The compensating entropy can be bounded without a lower likelihood-ratio hypothesis:
    (1-e_i) D(nu_i^0||q_i) <= e_i²(M_i-1)/(1-e_i).
Here e_math denotes Euler's number, not an activation.

## Proof
For a fixed label x, its own activated mask creates local credit ell_i^w(x) and its foreign activated masks create credit Y_x^w=max_{j outside its cell, active} ell_j^w(x). Foreign choices are independent of its own mask and rho_x. For each h the raw expected mass on the event that the maximum of its local and foreign credits exceeds h is exactly
    E rho_x 1{max(local,Y)>h}
       =m_x[c_x^w(h)+(1-c_x^w(h))P_x^w(h)].
Indeed the activated local mass is m_x e_i r_i(x), and the complementary raw weighted mass is m_x minus that mass by exact compensation. This is an actual maximum, not a sum of possibly overlapping credits. Integrating finite step functions and summing yields B, the expected raw maximum-credit bill before radius trimming.

Trim physically retained centers violating raw atom or sparse row cap (1+delta)y. Conditioning on a vertex's entire own cell choice, the remaining independent cell contributions to each row have sum of variances <=b y and mean shifted by at most b. Bernstein as in R130 gives failure probability <=beta per cap, hence <=2 beta for the union, even for arbitrarily small positive rho_x/m_x. Let A be the actual surviving support, r=rho(A), d=E(1-r), d_R=E sum_{x outside A}rho_x R_x. Then d,d_R<=2 beta by unbiasedness. True radius at normalized retained prior <=(1+delta)y/r.

For x in A, its actual old maximum packet weight on A through x is at most that for every activated deletion stock. Upgrade each original w_x by dividing by this maximum, which is positive since singleton x survives. Every actual homogeneous packet on A of old weight a is contained in the maximization at each of its labels, hence upgraded weight <=a/a=1: simultaneous feasibility for both ranks. Its raw log gain G_rho satisfies E G_rho>=B-2L d. The loss is at most two capped credits per deleted label. The full stationary score substitution from R130, now keeping the proper-support rebate, gives for r>0
    G_rho+eta r 1{A proper} <=
       s sum_A rho log(rho/m)-xi sum_A rho(R-1)
                         -t r log r+xi r log(1+delta).
For empty A use zero. This uses full original comparison <=eta and <=0 on proper actual A. Event of at least one genuinely omitting activated mask has probability P_* and forces A proper. Thus E[r 1{A proper}] >= [P_*-d]_+.

Crucially we need not bound negative log multipliers pointwise. Given own realized cell, the conditional actual trim failure is <=2 beta, so the expected omitted NEGATIVE entropy is
    E sum_{x outside A} rho_x log^-(rho_x/m_x)
        <= 2 beta sum_x m_x E[(rho_x/m_x) log^-(rho_x/m_x)]
        <= 2 beta/e_math
by z log(1/z)<=1/e_math for 0<=z<=1. Zero labels contribute zero. Therefore E sum_A rho log(rho/m)<=E+2 beta/e_math. Unbiasedness gives the exact active cancellation E[-sum_A rho(R-1)]=d_R-d. Use -r log r<=1-r: active and normalization contributions together <=s d+xi d_R. With E G_rho>=B-2L d, obtain (54.2). Finally the chi-square upper bound on KL gives compensator bound because E_q r_i²<=M_i. No rank or radius is moved to another optimizer.

## Continuous foreign-only version
For each x,w choose ONE original saturated w-packet containing x. Its intersections with disjoint F_j are disjoint, giving sum_{j: x outside C_j}(1-exp(-g_j^w(x)))<=1 as in R131. Set epsilon=max_i e_i, A_x(h)=sum_{j: x outside C_j,ell_j^w(x)>h}e_j. For h>0,
    A_x(h)<=epsilon/(1-exp(-h)),
    P_x^w(h)>=1-exp(-A_x(h))>=A_x(h)/(1+A_x(h))
              >=A_x(h) (1-exp(-h))/(1-exp(-h)+epsilon).
This yields a threshold-free lower receipt, since (54.1) is >= the exact foreign probability. In particular with all activations epsilon, define
    phi_epsilon(g)=integral_0^g (1-exp(-h))/(1-exp(-h)+epsilon) dh
      =g-epsilon/(1+epsilon) log(((1+epsilon)exp(g)-1)/epsilon).
Then
    B >= epsilon sum_x m_x sum_w sum_{j:x outside C_j}
                            phi_epsilon(min(L,g_j^w(x))).     (54.3)
For all h<=1 the integrand is >=h/(h+2epsilon), so this interpolates quadratically at g<<epsilon and linearly at g>>epsilon without discarding every low-gap label. More general varying activations yield weighted sum e_j phi_epsilon. This follows from generated independent masks, not independence of graph edges or donor laws.

## Quantitative atom-scale use and limitation
In the hard regime b<=a^gamma (a=max m, p,1/s=a^-o(1)), set delta=sqrt(32 b p log(1/b)), beta=b². Taking epsilon=b^kappa with any fixed 0<kappa<1/2 is allowed whenever density bounds M_i<=1/(2epsilon). The radius and trim error on dividing by epsilon is b^(1/2-kappa-o(1)) (for fixed L or L=b^-o(1)); the proper rebate only helps. Thus superpolynomial-in-p old individual gaps can still contribute via (54.3); without a total demand estimate this does not force gain. In particular R132's statement that every gap on small stocks is superpolynomial in p rules out R131's polynomial threshold inference, but by itself does not logically eliminate every atom-scale continuous mask receipt. Its explicit fixed-H model fails hard score and singleton floor, so we do not claim a new contradiction for it.

First missing implication: force enough actual continuous local/foreign demand (or some other strict original gain) on prescribed cold required-sign banks with all hard hypotheses. (54.2) is exact accounting, not that forcing theorem.
