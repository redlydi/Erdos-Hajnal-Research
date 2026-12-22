# Round 66 — Direct random-representative old-packet replay

**PARTIAL / Narrow-role width OPEN.** R64–65 use nominal discrepancy entropy to certify a real quotient score improvement. Here we use a different consequence of the full exact owner: random representative sampling forces nearly saturated ORIGINAL homogeneous-packet laws on the actual resulting graphs, with relative incidence error on arbitrarily tiny contracted stocks. This has no edit entropy term and no requirement of low row-discrepancy complexity. It yields a new direct old-score obstruction to a cold-array contraction when its random representative masks preclude such packet replay. It does not show that arbitrary-H cold arrays necessarily preclude it.

HEADs before this round: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 f57aa710623e2f800ff55257878a3cba0490c918; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R64 (64.2) conditional representative radius tail, R65 shared shielding, R62 density-uniform gate, R63 marked matching inverse, and original Astra35 stationarity. No use of cyclic or strict-overlap extraction.

## 1. Exact direct price gain / incidence divergence identity

On any nonempty actual induced support Q, let rho be a strictly positive probability on Q, and let W denote either original stable price u or original clique price v, restricted without renormalization. Its original feasibility implies W(K)<=1 for every actual homogeneous set K of that kind in Q. Set

    g_W(Q,rho)=max_{W' feasible on Q} sum_x rho_x log(W'_x/W_x).

Let a range over conv{ W_x 1_{x in K}: K actual homogeneous in Q }, so |a|<=1. Then

    g_W(Q,rho)=min_a D(rho||a),                              (66.1)
    D(rho||a)=sum_x rho_x log(rho_x/a_x).

This is subprobability divergence; empty or singleton sets can be included in the hull. A finite optimizer a with strictly positive coordinates exists, since the singleton mixture is positive and zero coordinates have infinite cost. First-order optimality gives sum_{x in K} rho_x W_x/a_x<=1 for every real K (take the directional derivative at a toward its weighted incidence). Thus W'_x=W_x rho_x/a_x is feasible and attains D. Conversely for any feasible W' Jensen gives
    sum rho_x log(W'_x/W_x)-D(rho||a)
    =sum rho_x log(W'_x a_x/(W_x rho_x))
    <=log sum W'_x a_x/W_x<=0.
This proves exactness. In particular g>=0, since the old W is feasible. A real probability law on actual packets realizes a by the definition of the hull. No auxiliary independent master is assumed and no approximate price transfer is made.

For any subset T of Q and any such a, set D=D(rho||a) and L_T=sum_{x in T}|a_x-rho_x|. Write
    D=1-|a| + sum_x rho_x phi(a_x/rho_x),
    phi(t)=t-1-log t >= (t-1)^2/[2(t+1)].
The last inequality follows by integrating (t-1)/t from 1 to t, bounding the denominator by t for t>=1 or by 1 for t<=1. Hence 1-|a|<=D, and by Cauchy
    L_T^2<=2D(2rho(T)+L_T).
Solving gives the localized bound
    L_T<=2D+2 sqrt(D rho(T)).                              (66.2)
This uses the actual conditional prior of Q only as a demanded incidence; W stays old.

## 2. Expected price gain budget with original active correction

Work on the original full exact owner, with original positive prior m, old prices u,v, eta>0 full log score, all proper supports at all priors/prices nonpositive. As R64, let y=1/p be chosen sparse radius, pi the original active probability, t=s+xi. Exact stationarity:
    log(u_x v_x)=eta+xi log y-xi+s log m_x+xi pi_x/m_x.

Fix any partition into actual cells C_i with c_i=m(C_i)<=y, at least one nonsingleton. Let a=max nonsingleton cell mass, q=sum nonsingleton masses. Draw independent real representatives r_i with laws m restricted to each cell; singleton reps are deterministic. For d>0 delete the cells whose original pushed open row >y+d. Let B be their physical union, w=1-m(B), Q the actual induced representative graph of all remaining cells, rho_{r_i}=c_i/w on Q for w>0. A nonempty Q is proper. By R64 (64.2), conditional on *any value of its own representative*, every cell's deletion probability <=beta, with
    beta=exp[-d^2/(4a(min(q,y)+d))], or beta=0 if d>=q.
Radius y_Q<= (y+d)/w, and E(1-w)<=beta.

Let g=g_u(Q,rho)+g_v(Q,rho) using (66.1), and take wg=0 when w=0. Proper score comparison with the actual optimizer on Q at pushed prior rho, expressed as original restricted prices times their exact genuine price gain, yields
    0 >= w eta - s E_r + t w log w
           + xi (V_r-w) - xi w log(1+d/y) + w g,           (66.3)
where E_r=sum_ret c_i log(c_i/m_{r_i}), V_r=sum_ret c_i pi_{r_i}/m_{r_i}.
Indeed substitute stationarity in w[s H(rho)+sum rho log(uv)-xi log y_Q+g]. Both displayed sums in E_r,V_r refer to the SAME actual chosen labels, and no nominal graph enters. For w=0 the formula remains valid with every retained term zero.

The untrimmed E_r expectation is J=sum_i c_i H(m_Ci), and E E_r<=J. The untrimmed V_r expectation is exactly 1. Moreover,
    E sum_deleted c_i pi_{r_i}/m_{r_i}
    =sum_i sum_{x in C_i} pi_x Pr(cell i deleted | r_i=x)
    <=beta.
This conditional computation is essential: the active density at the *random representative* need not equal the active mass of its cell. It uses the uniform conditional tail, not an independence assumption after deletion. Now w log w>=-(1-w), so
    E[t w log w+xi(V_r-w)]
    >= -s E(1-w)-xi E(sum_deleted c_i pi_{r_i}/m_{r_i})
    >=-t beta.
Thus

    E[w (g_u+g_v)] + (1-beta) eta
       <= B_*:=s J+t beta+xi log(1+d/y).                    (66.4)

This is a necessary strict old-score test for EVERY such partition. It has NO discrepancy entropy payment. It is not the R64 nominal substitution comparison: its left side measures actual optimized price gains on the real random quotient relative to the old prices of selected labels, and its right side pays only s times internal prior entropy, plus radius and active deletion. No assertion about actual induced H is needed for this comparison beyond the assumed full proper-score rule.

## 3. Direct replay on a tiny marked contracted stock

Fix the above experiment and any fixed set of cells I, of old total mass q_I>0. For each realized nonempty Q and each sign independently select a minimizing packet law in (66.1), with old incidence a^e (one law on the actual quotient, not one law per cell). Real finite choices suffice. Set all incidences zero for omitted cells or empty Q. For each sign define the *unconditional physical* sum of absolute incidence errors over selected labels in those cells, with the original pushed (not rescaled) mass:
    T_e=sum_{i in I}|c_i - w a^e_{r_i} 1_{i retained}|.
By (66.2) on the real retained substock, and by the true original deletion probabilities,
    E T_e <= beta q_I+2 B_*+2 sqrt(B_* q_I).                (66.5)
Indeed the omitted mass expectation <=beta q_I. Multiply (66.2) by w; the retained rho mass times w is <=q_I, and E(wD_e)<=B_* by (66.4). Cauchy bounds E sqrt(wD_e q_I). This error is relative to q_I if B_*=o(q_I), unlike the usual global Pinsker error sqrt(B_*).

Stronger: for delta in (0,1), keep only old packets K with ORIGINAL W(K)>=1-delta. This is a genuine sublaw of the optimal actual packet law. Its discarded probability is <=(1-|a^e|)/delta<=g_e/delta. Its new incidence a^{e,delta} differs in total by at most that probability (old W(K)<=1). Hence

    E sum_{i in I}|c_i - w a^{e,delta}_{r_i}1_{i retained}|
       <= beta q_I+2B_*+2 sqrt(B_* q_I)+B_*/delta.           (66.6)

Both laws exist on exactly the same random representative set, even when q_I is superpolynomially small. They are laws for the two different original rank constraints, not a demanded simultaneous stable-and-clique set. In particular the packet load is not merely near optimum of the quotient after reweighting; each retained actual packet has OLD total price >=1-delta in the full original graph.

**An adversarial test on near-saturated true packets.** For each realized untrimmed representative support let f_i(r) be any measurable test in [0,1] on marked cells. Define
    H_e(r)=max over actual K contained in the untrimmed rep support
         with W_e(K)>=1-delta of sum_{i in I:r_i in K} W_e(r_i) f_i(r).
Use maximum 0 for an empty family. Since a^{e,delta} is the incidence of a sublaw of precisely such packets, w sum f a^{e,delta}<=H_e(r). Thus (66.6) implies
    E[sum_{i in I} c_i f_i(r)-H_e(r)]
       <= beta q_I+2B_*+2 sqrt(B_* q_I)+B_*/delta.           (66.7)
If an actual marked matching array violates this inequality on one original sign, it gives a strict original-optimizer contradiction with no error-complexity condition. The tests may depend on all actual representative choices, never on a change of physical owner. Merely bounding unweighted homogeneous cardinality on a selected shore does not yield this defect. The near-saturation restriction is important: a homogeneous packet supported only on a tiny stock may have enormous relative weight versus that stock but fail to extend to an almost full original packet.

## 4. Explicit tiny-pair regime

Take all nonsingleton cells to be actual pairs, mark all of them (q_I=q), so J<=q log 2, no atom ratio assumed. Fix eps>0 and xi>0. Choose d=eps q y/(2xi). If d>=q then beta=0. Otherwise (64.2) and min(q,y)+d<=2q imply beta<=exp[-eps^2 q y^2/(32a xi^2)]. In particular beta<=eps q/(2t) whenever d>=q or
    q/a >= [32 xi^2/(eps^2 y^2)] max(0,log(2t/(eps q))).
In this case
    B_*<=(s log 2+eps)q.
Put b=s log 2+eps<1, delta=sqrt(b). Then (66.6),(66.7) have right side bounded by
    [beta+2b+3sqrt(b)] q.
No lower bound q>=p^-C is required, and no new measure is used for homogeneous packet prices. A sufficiently large collection of extremely tiny pairs is enough for the radius control. If b and beta tend to zero, the entire marked incidence budget is replayed with vanishing relative error by old near-saturated actual packets, on representative choices for which all extraneous physical signs are automatically the true ones. The necessary test is useful even in the high-complexity discrepancy regime where R65's explicit invoice is expensive. It does not force any desired extra sign or a native transport between prescribed cofibers.

## 5. Precise limit

The first unproved gate remains R62 G(C) from fixed H and full original optimization on the reached cut. R63's cold matching may coexist with a rich family of OLD near-saturated packets selecting arbitrary subsets of its labels, and here we have not shown a positive defect (66.7) for arbitrary H. A near-saturated packet need not contain both endpoints of a matched pair, and this result deliberately retains just one physical representative per pair; it must not be used as evidence of joint placement of both. The new necessary condition gives an alternative to paying all discrepancy entropy, and quantifies the exact packet-replay obstruction on the original owner. It does not establish a general extraction theorem. No closure of Narrow-role width or general EH is asserted.

Audit: derive (66.1) by finite convex first-order condition; (66.2) by integral scalar inequality and Cauchy; (66.3)–(66.4) by stationarity and uniform conditional tail; (66.5)–(66.7) by physical law restriction. No independent proof agent or Lean in this scheduled round. The attached finite test checked 20,000 subprobability divergence identities, 20,000 localized inequalities, 10,000 representative score identities, and 400 approximate numerical finite packet-dual optimizations. The latter check feasibility and the Jensen gap, not exact numerical optimality. No computation treated as proof.
