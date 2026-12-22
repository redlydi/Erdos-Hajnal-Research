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

## 4. What the cold invoice still requires

On Round 64's genuine price-coherent Hall rectangle B',T' the original comparison R62.2 implies a local constant clique debit, or equivalently negative merged proper-support score. It does not improve the full score. Formula (65.2) is a sufficient actual original variation if one can pay its exterior knapsack; (65.3) restrict genuine indistinguishability, but do not bound that invoice. The paired actual contraction from [Dot-2 R43](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa9fc1406d33d539d0336c995cd5d4e96dbc3716/proofs/dot2-round43-original-price-star-and-contraction.md) similarly needs a controlled exterior disagreement stock. The adaptive Hall construction only controls the *pinned* interface, not all exterior disagreement.

**First gap:** starting with the actual R64 two-way Hall failure on the same conditional history, derive either a positive pair of private receipts with the old caps on that history, or a feasible true original score improvement. In particular no upper bound paying the exterior D_z in (65.2),, is proved. The hard case of ultra-cold old clique prices is not discarded. No proof of strict overlap or general EH is claimed.
