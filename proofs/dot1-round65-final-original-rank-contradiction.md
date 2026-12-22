# Round 65 — Original-price fold, variance and quotient tests

**PARTIAL.** This round does not prove the missing strict-overlap implication. All price comparisons below use the original owner. The new variational tests distinguish the price payment that is genuinely sufficient from the constant local clique debit of Round 64.

## 1. Original normalization

Use the notation of [Round 64](dot1-round64-adaptive-negative-hall-and-rate-distortion.md) and [Astra R35](https://github.com/redlydi/Erdos-Hajnal-Research/blob/3f57003eabbe45e4b75e6a8659ae20d1cc0e314c/proofs/astra-round35-strict-overlap-full-optimization.md): old probability m, stable and clique prices u,v, each homogeneous budget one; original positive score eta, t=s+xi, sparse radius y=1/p, active prior pi, kappa=s m+xi pi. Original score at any trial prior rho and admissible prices U,V is s H(rho)+E_rho log(U V)-xi log y(rho). A proper actual support has nonpositive score. In particular R62 (62.4) implies for deletion S, r=1-m(S)>0, and a feasible actual comparison on V\S,
    
    sum_{z outside S} m_z log(U_z V_z/(u_z v_z))
       + r xi log(y/(r y_new)) <= kappa(S)-r eta.           (65.1)

For the same induced smaller graph and old conditional prior, y_new<=y/r. Thus the radius term is nonnegative. It is not necessary to assume stationarity of the new prices. All logarithms are natural. No graph edit is made.

## 2. Simultaneous genuine source-packet folding

Let S be a nonempty actual stable set, with u(S)>0, and T a subset of its literal complement. Let q be any feasible stable price on T (budget one, with zero off T). Define
     
    g_z=1_T(z) q_z u(S\N(z)),
    chi_az=alpha_q(T\(N(a) union N(z))),
    D_z=max { sum_{a in S cap N(z)} f_a chi_az:
                0<=f_a<=u_a, sum f_a<=u_z }.
    
Here N is the open positive neighbourhood. The finite knapsack has the dual
     
    D_z=min_{lambda>=0} [lambda u_z+
                    sum_{a in S cap N(z)}u_a(chi_az-lambda)_+].
    
In particular 0<=D_z<=min(u_z,u(S cap N(z))).

**Theorem 65.1.** For every 0<e<1 the prices U_z=u_z+e(g_z-D_z), on the true proper support V\S, are positive and stable-feasible. Retain the old v. Consequently
     
    sum_{T} m_z log(1+e g_z/u_z)
      - [-log(1-e)] sum_{V\S} m_z D_z/u_z
       <= kappa(S)-(1-m(S))eta.                            (65.2)
    
The complement gives the true clique version, replacing conflicts by distinct nonedges, compatible neighbourhoods by closed positive neighbourhoods, and u by v. This is a joint source-packet variation using one physical conflict graph, not separate payments for each source vertex.

Proof. Fix a real stable I in V\S. Let Delta=1-u(I). In the bipartite conflict network between S and I, give each endpoint its original capacity and all conflict arcs infinite capacity. Every vertex cover of this network has capacity at least u(S)-Delta: its complement is stable and has u-weight at most one. A maximum fractional matching therefore leaves unmatched source mass at most Delta. For each a in S let Q_a=q(I cap T\N(a))<=1. Then
     
    sum_{z in I} g_z = sum_{a in S}u_a Q_a.
    
Weight the matched mass from a by Q_a. Its total is at least the last display minus Delta. For an arc a->z of this matching, I is stable and z in I; hence I cap T\N(a) lies in T\(N(a) union N(z)), so Q_a<=chi_az. The matching load paid at z is no larger than D_z. Thus sum_I(g-D)<=Delta. The new total on I is at most 1-Delta+e Delta<=1. Positivity follows from D_z<=u_z. Finally 1+e(g-D)/u >= (1+e g/u)(1-e D/u), and concavity gives log(1-e D/u)>=(D/u)log(1-e). Apply (65.1), dropping its nonnegative radius term. This proves (65.2).

A direct strict contradiction would follow if the displayed gain minus debit exceeded kappa(S)-(1-m(S))eta, even infinitesimally. The derivative of gain at e=0 is sum m_z g_z/u_z, whereas the derivative of debit is sum m_z D_z/u_z. The latter is a true exterior invoice: it need not be supported on the pinned Hall rectangle. One may average (65.2) over a genuine old homogeneous packet distribution, in which case the same kappa is paid on expected source inclusion only. No independence of the deletion and target prices is required. This does not prove its gain dominates the exterior invoice in the hard regime.

## 3. Accepted-face second variation (variant of Astra R35 (9))

For the fixed sparse sign of the original optimizer suppose all positive atoms have finite slack from any inactive radius row. Let F_u,F_v be the linear spaces of real price-multipliers f,g satisfying sum_{i in I}u_i f_i=0 for EVERY old u-tight stable I, and the analogous v-tight clique condition. Take a real h with E_m h=0, for which the m-weighted variation of every active radius row (including active atom rows if present) has the same value d_h. Assume the asserted full optimum admits two-sided variation on its real support along these directions, including that its chosen sparse branch retains its original score formula locally. For sufficiently small real e, vary m_i by (1+e h_i), u_i by (1+e f_i), v_i by (1+e g_i). These preserve normalisation, all old tight constraints exactly, and all old slack constraints by finiteness. The chosen radius is y+e d_h. If the original score includes a min over signs, selecting this admissible branch gives a lower bound on the new score, which also cannot improve.

The coefficient of e^2 in the true objective is

    -s ||h||_m^2/2 + <h,f+g>_m
       - (||f||_m^2+||g||_m^2)/2 + xi(p d_h)^2/2.

The first derivative vanishes (two-sided maximum). Maximise over the two linear spaces by orthogonal projection. It follows that

    ||Proj_Fu h||_m^2+||Proj_Fv h||_m^2+xi(p d_h)^2
                         <=s ||h||_m^2.                   (65.3)

In particular a nonzero feasible old log-price exchange with mean zero that leaves all active rows unchanged is impossible when s<1. For example, two adjacent vertices that occur together or not at all in all tight old clique packets have m_i/v_i=m_j/v_j by the genuine matched law. Their exchange g_i=1/v_i, g_j=-1/v_j, zero elsewhere, is in F_v and has zero mean. If their actual active radius incidence is identical, choose h=g, d_h=0, violating (65.3). This confirms that actual old tight witnesses or active rows must distinguish such a pair. It does NOT force the distinguishing witness to belong to the desired pinned history or have the desired sign. This local test is for an actual full optimum, not merely the proper-support inequalities.

## 4. A true two-representative entropy receipt

Define D_e(G,nu)=-max E_nu log w over feasible unit prices for the sign e; D=D_stab+D_clique. Equivalently D_e is the maximum H(J|L) over actual homogeneous packet channels with label J in L and law nu. Indeed log-sum gives H(J|L)<=-E log w for every feasible w; the optimal matched law attains equality by choosing J from each saturated packet by its price weights. Thus the original score is sH(nu)-D(G,nu)-xi log y(nu).

Take two actual vertices b,z. Write m=min(m_b,m_z), w=m_b+m_z, r=1-w+m. Choose representative R=b,z by sigma=(theta,1-theta), with 0<theta<1, and retain only R in this pair. Give the representative unnormalized mass m, leave all other atoms unchanged, and normalize by r. The common coarse prior q is independent of R: the shared address c has mass m/r. Each actual induced Q_R has y(Q_R)<=y/r and score<=0. Use true quotient maximizing packet channels at q separately for both signs. The full trial prior nu has exterior m_j/r and pair m sigma/r.

For the sign in which {b,z} is homogeneous, erase R from its actual optimal packet, retaining exterior L and the c-presence flag. Given J=c let A,D,F be the probabilities that this actual exterior admits only b, only z, or both. Neither is impossible, since J=c requires R in its packet. So A<=theta,D<=1-theta,F=1-A-D. In states F, reassign the true internal label by coin (theta-A)/F, and take both vertices as an internal homogeneous packet. In forced states use the unique allowed label and singleton packet. Its fine label has law sigma exactly, and it remains compatible with every actual exterior member. On states with J different from c, sample the same internal packet conditional on L independently of J; if c is absent take the empty internal packet. Then all packets are actual. Recover coarse J from the fine vertex; the extra entropy is (m/r)F h((theta-A)/F) because the free-pair internal packet hides the coin. The conditional coarse entropy is at least E D_e(Q_R,q): the choice R was erased (conditioning on R could only reduce entropy), and the new internal packet is sampled independently of J conditional on L. In the opposite sign do not swap labels: retain the representative only and use its conditional distribution when c is present. This yields at least the mean quotient entropy. Hence
     
    D(G,nu) >= E D(Q_R,q)+(m/r)B,
    B=F h((theta-A)/F), H(nu)-H(q)=(m/r)h(theta).
    
Here h is binary entropy, B=0 if F=0.

Stationarity at the OLD optimum is log(u_i v_i)=log K+eta+s log m_i+xi R_i with R_i=pi_i/m_i. Since the old prices are feasible at nu but D is the optimized comparison, to obtain a lower bound for sH(nu)-D(G,nu) use the full-support score inequality at the trial prior only in the correct direction: sH(nu)-D(G,nu) <= eta+xi log y(nu). This alone would not give the needed lower bound. Instead the *old* stationarity plus fixed-prior optimum at nu gives
     
    sH(nu)-D(G,nu) >= eta-xi log p
                  +xi(E_nu R-1)-s KL(nu||m).
    
Indeed the optimized log-price sum is at least the old log-price sum. This lower bound and the preceding entropy comparison imply
     
    0 >= r E score(Q_R)
       >= r eta + r xi log r + r xi(E_nu R-1)
                             -s r KL(nu||m)+m(B-s h(theta)).
    
Compute r(E_nu R-1)=w-m-pi({b,z})+m E_sigma R and
r KL(nu||m)=-r log r-m h(theta)-m E_sigma log(m_i/m).
It follows that
     
    m[B+s E_sigma log(m_i/m)+xi E_sigma R_i]
           <= -t r log r -xi(w-m)+xi pi({b,z})-r eta
           <= s(w-m)+xi pi({b,z})-r eta.                    (65.4)

This is the promised true proper-support comparison, checked without changing any old price on the native ledger. At theta=1/2, B>=2 log2 min(1/2-A,1/2-D) by the concavity chord of h. Thus for comparable actual atom masses and bounded R_i, one of A,D is at least 1/2-O(t). A genuine optimal quotient packet usually distinguishes one of the directions, but it does not place the distinguisher on the desired old pins. This neither asserts old-price closeness of quotient witnesses nor transfers any rank from the quotient to a native cap. The comparable-atoms proof is independently checked; the more involved unequal-atom variant is not required for this report.

## 5. Original two-point distinguishing invoice, no substitute packet

An additional original-price consequence of (65.2) removes atom ratio comparability without requiring any new optimized witness law. Take any two distinct vertices b,z homogeneous in the chosen price sign (clique sign w=v for an edge, stable sign w=u for a nonedge). Write c_i=m_i/w_i. Let M_{z->b} consist of actual outside vertices sign-compatible with b but incompatible with z; let N_z(M)=sum_{y in M}m_y/max(w_z,w_y). For an original saturated packet K containing b but missing z, the total w-weight of its vertices incompatible with z is at least w_z: otherwise delete precisely these vertices and adjoin z, producing a true unit-budget violation. They all lie in M_{z->b}; their sum of min(w_y,w_z)/w_z is at least one. Averaging the matched law w_y P(y in K)=m_y yields

    N_z(M_{z->b}) >= P(b in K,z notin K) >= (c_b-c_z)_+.

The reverse holds by symmetry. Independently apply (65.2) to source singleton S={z}, target T={b}, q_b=1. The only possible debit labels are M_{z->b}; the exact knapsack there is min(w_z,w_y). Therefore for every 0<e<1,
     
    N_z(M_{z->b}) >= [m_b log(1+e w_z/w_b)
                    -kappa(z)+(1-m_z)eta]/[-w_z log(1-e)].
    
If m_b>=m_z and s+xi R_z<=0.10, then one of these two actual invoice directions is at least 0.06 max(c_b,c_z). Indeed if c_b>=2c_z or c_b<c_z/2 use the first original packet bound in the appropriate direction. Otherwise c_b/c_z in [1/2,2), and e=1/2 gives
m_b log(1+w_z/(2w_b)) >= m_z log(1+1/4) > 0.20 m_z by the monotonicity of X log(1+a/X) in X. Kappa(z)<=0.10 m_z, yielding N_z>=0.10 c_z/log2 > 0.14 c_z >=0.07 max(c_b,c_z). The same proof holds in either appropriate original sign. This is a true quantitative distinguishing invoice even when mass ratios are unbounded. It does not impose the two other pinned roles' signs on the distinguishing label; c_i itself can be superpolynomially small. Individual pair comparisons cannot be added independently across overlapping roles: use the pooled actual source fold of §2 or another proved common debit.

## 6. What the cold invoice still requires

On Round 64's genuine price-coherent Hall rectangle B',T' the original comparison R62.2 implies a local constant clique debit, or equivalently negative merged proper-support score. It does not improve the full score. Formula (65.2) is a sufficient actual original variation if one can pay its exterior knapsack; (65.3)–(65.4) restrict genuine indistinguishability, but do not bound that invoice. The paired actual contraction from [Dot-2 R43](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa9fc1406d33d539d0336c995cd5d4e96dbc3716/proofs/dot2-round43-original-price-star-and-contraction.md) similarly needs a controlled exterior disagreement stock. The adaptive Hall construction only controls the *pinned* interface, not all exterior disagreement.

**First gap:** starting with the actual R64 two-way Hall failure on the same conditional history, derive either a positive pair of private receipts with the old caps on that history, or a feasible true original score improvement. In particular no upper bound paying the exterior D_z in (65.2),, is proved. The hard case of ultra-cold old clique prices is not discarded. No proof of strict overlap or general EH is claimed.
