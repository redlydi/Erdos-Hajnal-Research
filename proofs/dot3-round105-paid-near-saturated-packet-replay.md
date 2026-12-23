# Round 105 — Paid near-saturated packet replay under original row-deletion masks

**PARTIAL / Narrow-role width OPEN.** R104 obtained a positive maximum trace contrast, but its selected global packet could have arbitrarily concentrated label incidence. Here reoptimize just one rank price on the actual retained induced support, use log-score optimality to bound its gain, and sample its true saturated packet law. Clip back to ORIGINAL prices. This gives one sublaw of real old near-saturated packets with pointwise old marginal caps, and a positive averaged trace contrast. Reversible physical transports then convert the contrast into paid packet-exit and third-label distinguishing receipts on a GIVEN weak cut, without the count of exterior contexts. This does not yet pay the required full native pair cap.

Verified heads: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 17ccbdaefeab555d9c11bc2e4e3c68edefd9f100, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Other three unchanged since R104. Read original R104 and R101/R98 handoffs; no new six-worker launch or Lean run.

## 1. Exact reoptimized rank-gain budget, on one real retained graph

Use exactly the R104 full original optimizer: m>0, old feasible stable/clique weights u,v, eta>0, p=1/y, s>0, xi>0, t=s+xi<=1, R=p theta, pi=m R, E_m R=1. The original stationary identity is
    log(uv)=s log m+eta-xi log p+xi(R-1).
All true proper-support trials have score <=0 and full-owner trials <=eta. Fix ONE old rank type w. In what follows no optimality on an edited/nominal graph is used.

For |h|<=1, E_m h=0, 0<q<=1/2, let rho=m(1+qh). Remove one actual E with retained atom/open rows against rho restricted to V minus E bounded by (1+delta)/p, delta>=0. Let r=1-rho(E). If r>0 put nu=rho|_{V minus E}/r, and choose w* maximizing E_nu log w* under ALL actual homogeneous constraints of that rank type on G[V minus E]. It exists, is positive, and admits a genuine saturated actual packet law with w*_z Pr(z in I)=nu_z: finite KKT, normalizing the multipliers by dotting them with w*. The other old rank price is merely restricted, NOT reoptimized. Put Delta=E_nu log(w*/w)>=0, since restricted old w is a feasible competitor. When r=0 set r Delta=0 and output the empty sublaw.

**Theorem 105.1 (exact original budget).**
    r Delta <= s KL(rho||m) - xi q E_m(Rh) + xi log(1+delta)
            + [s log(1/(1-q))+t] rho(E) + (1+q)xi pi(E).       (105.1)
With a genuine retained packet I from the above saturated law, clip each label independently by min(1,2w*_z/w_z), using the original price w_z for every remaining label. The resulting actual homogeneous packet J has a sublaw of total mass r (multiply by r), with
    E_sub[w_z 1_{z in J}] <= 2 rho_z 1_{z not in E},
    E_sub[1-w(J)] <=3 r Delta.                               (105.2)
The expectation of its original contrast sum_J w_z h_z differs from sum_{z not in E} rho_z h_z by at most
    sqrt(8 r Delta * sum_{z not in E} rho_z h_z^2).            (105.3)

Proof of (105.1). Multiplying the actual retained normalized score at the trial w* and the other unchanged old weight by r, old stationarity gives
    r eta -xi r log p +xi sum_ret rho(R-1)
            -s sum_ret rho log(1+qh) +s r log r
            -xi r log y_ret + r Delta.
Score <=eta and radius <=(1+delta)/(pr). Therefore
    r Delta <= -xi sum_ret rho(R-1) + s sum_ret rho log(1+qh)
                     -t r log r +xi r log(1+delta).
The retained contrast >= q E_m Rh -(1+q)pi(E); the retained log term <=KL(rho||m)+rho(E)log(1/(1-q)); and -r log r<=rho(E). For r=0 the stated RHS is nonnegative (the active debit is dominated by the last term with pi(E)=1). This proves the claimed exact inequality, charging deleted true labels only once.

Proof of (105.2)-(105.3). Write b_z=w_z/w*_z for z retained. Saturation at nu and old feasibility give E_nu b<=1, so the scalar nonnegative loss L(b)=b-1-log b satisfies E_nu L(b)<=Delta, also 1-E_nu b<=Delta. The actual clipped incidence is precisely rho_z min(2,b_z). For all b>0,
    (min(2,b)-1)^2 <=8 L(b),       (b-2)_+ <=2 L(b).
The first follows from L''(b)=1/b^2>=1/4 on (0,2] and monotonicity thereafter; the second for b>2 from b>=2 log b. Hence the mean old rank deficit after clipping is <=r[1-E_nu b+E_nu(b-2)_+]<=3r Delta. Cauchy applied to sum_ret rho h(min(2,b)-1) proves (105.3). Every chosen J is an actual homogeneous set of old w-weight <=1, not a nominal packet. QED.

## 2. Arbitrary reversible physical mask, with paid rather than maximal contrast

Fix a genuine bank B of old mass c>0 and largest atom a=max_{B} m_z. On its real labels let T be ANY stochastic matrix reversible for m|B, positive semidefinite as an operator in L2(m|B); it can be a lazy reversible walk or a stochastic-code posterior-resampling kernel. It is not assumed to be a legal placement. Draw independent fair signs eps_x on B. Define actual test h=(eps-T eps)/2 on B, zero elsewhere, and
    D_T=sum_{x in B} m_x sum_{z in B}(1_{x=z}-T_xz)^2.
Assume D_T>0. Reversibility gives E_m h=0 for each mask, |h|<=1 and average h=0. Exactly E_mask E_m h^2=D_T/4. The resampling movement mass d=sum_{x in B}m_x(1-T_xx) satisfies D_T>=d^2/c by Cauchy on the diagonal terms. This can capture nontrivial variation even if a code has huge many overlapping contexts.

For a genuine original binary row l, reversibility gives
    E_m(l h)= (1/2)sum_{x in B} eps_x m_x [(I-T)l]_x.
Its subgaussian variance proxy is <=a|| (I-T)l ||_{L2(m|B)}^2/4 <=a min(c,y)/4 because T is self-adjoint with spectrum in [0,1] and E_m l<=y. Thus the same real row tail as R104 holds with
    beta=exp[-delta^2 y^2/(q^2 a min(c,y))].
For each mask delete actual labels whose atom or selected open row exceeds (1+delta)y against rho; the per-label deletion probability <=2beta, hence E rho(E)<=3beta, E pi(E)<=2beta. Retained rows obey the required radius cap without counting labels.

**Theorem 105.2 (one real paid random-contrast law).** Suppose
    0<s<=1/4096, 0<q<=1/2,
    delta=q^2 D_T/(4096 xi), beta<=q^2 D_T/262144.
There is one joint subprobability law Lambda of actual (mask,J), with all J genuine old w-homogeneous packets, such that
    w(J)>=1-q,       E_Lambda[w_z 1_{z in J}]<=3m_z for EVERY old label z,
    E_Lambda[sum_J w_z h_z]>=q D_T/8,
    |Lambda|>=1-3beta-3q D_T/1024.                           (105.4)
This holds for either rank type separately, not a common packet of both types.

Proof. For each mask apply Theorem 105.1 and mix the actual clipped law with its mask probability times r (no conditioning on full retention). Since average original active contrast is zero, KL<=q^2 E_m h^2 for q<=1/2, and t<=1, (105.1) yields E r Delta <= s q^2 D_T/4+q^2 D_T/4096+9beta <=q^2 D_T/1024. In detail the expected deletion cost is at most 3beta(s log2+t)+3xi beta<=9beta; the displayed numerical assumptions give the final bound. The average retained target contrast is at least q D_T/4-3beta. Average the genuine contrast error (105.3) by Cauchy on mask outcomes: E sum_ret rho h^2 <=(3/2)D_T/4, so the loss <=q D_T sqrt(3/1024). Actual packet deficit has expectation <=3q^2 D_T/1024 by (105.2). Discard actual packets of deficit greater than q; their mass <=3q D_T/1024 and each contrast has absolute value <=1. Therefore the contrast after discard is >=q D_T(1/4-sqrt(3/1024)-3/1024)-3beta>=q D_T/8. The retained probability mass and marginal cap follow from E r>=1-3beta and the pointwise 2rho_z<=3m_z. No new measure was used to evaluate old packet prices and no independent old marginal replacement has occurred. QED.

This is strictly more input than R104's existence of a positively contrasting maximum: it constructs an entire near-saturated original-price packet law with EVERY old weighted unary bounded by three times the old prior. It is compatible with ultrafine grades if q and D_T have fixed atom-power lower bounds of the form p^{-C}a^{Cs}, a<=p^{-(1-o(1))/s}, since the exponent in beta is then >=a^{-1/2} eventually (use xi<=1, min(c,y)<=1, and y=p^-1). The theorem itself is finite.

## 3. Paid physical packet exits with a supplied reversible transport

Define old odds o_x=w_x/m_x on B. For fixed true J write f_x=w_x 1_{x in J intersect B}, and let T* denote the action on measures by forward transport. For each mask,
    sum f_x h_x= (1/2) sum_x eps_x (f-T*f)_x
              <= (1/2)||f-T*f||_1.
Write E_J=sum_{x in J intersect B,z in B minus J} f_x T_xz. The external portion of the residual has l1 mass E_J. For x in J, use detailed balance to express f_x-(T*f)_x as its outgoing external mass plus the internal signed drift sum_{z in J intersect B} m_x T_xz(o_x-o_z). Consequently
    ||f-T*f||_1<=2E_J+sum_{x,z in J intersect B}m_x T_xz |o_x-o_z|. (105.5)
By (105.4), the probability both x,z lie in J is <=3 min(1/o_x,1/o_z) under the actual sublaw. Define the measured ORIGINAL odds discord
    O(T)=sum_{x,z in B} m_x T_xz [1-min(o_x,o_z)/max(o_x,o_z)].
Using (105.5) on exactly that law yields
    E_Lambda E_J >= q D_T/8 -(3/2) O(T).                    (105.6)
In particular if O(T)<=q D_T/24, a literal joint packet-exit law of mass >=q D_T/16 exists. If all positive offdiagonal entries of T join odds comparable within factor 1+kappa, then O(T)<=kappa c, so kappa<=q D_T/(24c) is sufficient. No comparability assumption is inferred from atom grade alone.

Construct this law by sampling Lambda and assigning mass Lambda(mask,J) f_x T_xz on x in J intersect B, z in B minus J. Distinct x,z by construction. On forgetting masks and J, its directed pair marginal is <=3m_x T_xz, and both endpoint marginals <=3m on the original labels by detailed balance. This is one actual transport, not independent samples of possible packet exits.

**Same-cut application.** Let X,Y be the GIVEN disjoint banks, with a genuine weak pair law L(x,z) on the required sign e, mass g>0 and unaries <=D0 m for D0>=1. Let B=X union Y (discard zero-stock labels if desired). On the symmetric allowed arc set put P_xz=L(x,z)/(D0 m_x) in X-to-Y orientation, transposed similarly in reverse, and fill remaining row probability on the diagonal. Set T=(I+P)/2, a reversible PSD actual walk. Then d=g/D0 and D_T>=g^2/(D0^2 c). Under (105.4) and the OLD odds discord gate, the resulting genuine packet-exit law of mass >=qg^2/(16D0^2 c) uses precisely the supplied real legal arcs (or their reversals); its directed arc marginal <=3L/(2D0). This does not invent an improved product cap on L.

Take w the rank type COMPATIBLE with required sign e (clique weights for e=1, stable weights for e=0). Assume the old weights of all potential receiving labels are >=2q. For every exit (J,x,z), legal xz has sign e, x belongs to J and z does not. The set C={t in J:G(t,z) differs from e} is actual, excludes x, and has w(C)>=w_z-q>=w_z/2, because (J minus C) union {z} is an actual homogeneous compatible set of rank budget <=1. Draw t from C proportionally to its old w. All three labels distinct; actual signs xz=xt=e, zt=1-e. These are simultaneous old-price distinguishing triples on the GIVEN source and receiver, albeit with t in the original owner (not necessarily a prescribed third role bank). If w_min is the minimum old receiving weight, pooled tester unary <=6m_t/w_min: conditionally selection <=2w_t/w_z, total exit mass per packet <=w(J)<=1, and then use the exact paid marginal cap (105.4). This is a true polynomial atom-power receipt when q,g,D0,w_min and D_T have controlled scales. The conditional kernel is measured relative to J, not a product of the three marginals. No assertion is made that the tester is an eligible replay for a designated role.

## 4. Audit, first remaining implication

The new step uses the full original comparison to bound the rank-price reoptimization gain on actual retained physical support. All tests are in the old chosen sparse branch; retained graphs are literal induced subgraphs. KKT at the retained prior is used only to DRAW actual packet witnesses; all rank and incidence payments are transported back to old prices through exact clipping. The rank deficit and signed contrast are evaluated on a single joint law. A new retained optimizer is NOT asserted to have the original weighted floor or to inherit any future optimization comparison. The reversible kernel walks on OLD physical labels; loops are used only in the auxiliary mask and never form inter-role arcs.

Finite deterministic JS algebra tests: 420 actual weighted reversible kernels; 20,400 row contraction checks; 420 exhaustive sign-mask variance checks; 420 residual/escape comparisons; 1,680 reoptimization scalar ratio tests on actual disjoint two-clique stable-packet fixtures; 420 clipping-deficit checks; 848 third-label conflict checks in actual random seven-or-fewer-vertex graphs. These test finite identities and inequalities only, not full optimizer existence or general H. No Lean certificate.

The principal advance over R104/R103 is the near-saturated GLOBAL packet law with original pointwise paid incidences. R101's original same-exterior exchange requires true common exterior and conditional income dispersion; (105.4) by itself does not give either. The paid exit law (105.6) has controlled old unary and inherits the GIVEN weak arc law, not the desired atom-power product/native cap. Moreover its old odds discord may be large on a specified cut; no fixed-H theorem is used to suppress discord. It can supply genuine third-label paid receipts when the measured gate holds, but cannot move that tester into an arbitrarily designated foreign role or replace required direct signs. The first open implication remains: from fixed H and the full exact owner, force a polynomial required-sign NATIVE sublaw on the SAME fixed physical cut, or strict original score violation. In particular neither comparably graded odds nor affordable common exterior follows automatically. Narrow-role width OPEN; general EH OPEN.
