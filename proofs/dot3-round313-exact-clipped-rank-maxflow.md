# R313 — exact clipped rank-packet maxflow dual and stronger age-free pinned AP gate

**PROVEN.** Directly turns a measured exact local rank receipt into actual required-sign width on the EXACT prescribed banks, with no mincut-prior stability loss at all. The flow estimate is cubic in the positive local-gain gap and needs only B+1/2 in the atom exponent (improving R312d's B+1). The proof is one physical rank-packet maxflow inequality, not a local-law gluing theorem. No proof that the gap is forced for every narrow pair.

## 1. Exact capped original homogeneous packet supply

Fix two disjoint actual banks A,B in any actual graph with feasible old stable and clique prices. Choose literal required sign e: if e is EDGE use stable old price c=u, and if e is NONEDGE use clique old price c=v, so that joining two c-homogeneous sets fails precisely at actual e-pairs. Always keep the same original graph and old prices.

For a bank T and nonnegative vector f on its actual labels define
    C_T(f)=max_{r in R_T} sum_{x in T} min(r_x,f_x),
    R_T=conv{ (c_x 1_{x in I})_{x in T}: I actual c-homogeneous in T }.
Every r is a real expected old rank-charge vector of a distribution over actual homogeneous sets, each weight <=1. Given r attaining the maximum, retain each label x in a drawn actual I with probability min(r_x,f_x)/r_x (zero if r_x=0). This yields an ACTUAL homogeneous packet distribution with expected real old vertex charge w_x=min(r_x,f_x), hence w_x<=f_x and total expected weight C_T(f). Conversely any real homogeneous packet whose expected charge obeys f gives such a vector, so C_T is the exact capped maximum.

The capped-packet LP and its physical discounted-rank dual originate in Astra Round 35 §3, formula (14) (there for a stable receiver test); the new steps below are the two-sided true mincut bound, entropy clipping and half-exponent native scaling. In this general notation the same finite exact physical LP/minimax formula is
    C_T(f)=min_{0<=g_x<=1} [ Rank_{c g}(T) + sum_x f_x(1-g_x) ].        (313.1)
Indeed min(r_x,f_x)=min_{g_x in [0,1]}[g_x r_x+(1-g_x)f_x]; apply finite bilinear minimax on the convex compact packet polytope and cube. The resulting Rank_{c g}(T) is the true maximum original-discounted weight of an ACTUAL homogeneous set. No symbolic or idealized support introduced.

## 2. Exact original rank-packet to actual legal maxflow inequality

Use source/receiver unary capacities f_A(x),f_B(y), and for every literal e-pair x,y give the network arc capacity
    b_xy = f_A(x) f_B(y)/max(c_x,c_y).
All zero unaries can be omitted. Let F be its actual maxflow. Then
    F >= [ C_A(f_A) + C_B(f_B) - 1 ]_+.                     (313.2)

Proof: a real mincut deletes a set of unary labels of total actual original f-bill b, leaving the true surviving legal arc area E, with F=b+E. Draw the two real clipped homogeneous packets from §1, independently solely as a device to estimate a real rank, and erase all deleted labels. Their total expected old weight after those erasures is at least C_A+C_B-b because each erased original charge <=its f. Resolve every remaining actual e-conflict by deleting its cheaper OLD c-endpoint, paying any repeated endpoint no more than once. The result is a genuine old homogeneous set. The expected cost at an actual pair x,y is at most
    Pr(x in packet A) Pr(y in packet B) min(c_x,c_y)
       <= (f_A(x)/c_x)(f_B(y)/c_y) min(c_x,c_y)=b_xy .
Sum over the actual surviving pairs to bound total extra cost by E; no independence between distinct conflict events is needed. Thus expected old homogeneous weight >=C_A+C_B-b-E but <=1. This proves (313.2). This argument uses the one real mincut and actual conflict-erased homogeneous packets, not independent pair flow marginals or a virtual matching.

A useful stability built into (313.2): restricting a bank by any actual deleted unary labels loses at most their true total f from its capped rank receipt; no logarithmic conditioning or separate rank restoration bill is needed.

## 3. Exact local log-gain gap implies strong clipped receipt

Let sigma be any actual probability on bank A (use its positive support), and let d be its optimal local price for the selected rank, with
    G_A = max_{d feasible} E_sigma ln(d/c)>=0.
The local optimizer has real saturated homogeneous witnesses by finite concave KKT: inclusion probability sigma_x/d_x. Therefore the expected OLD rank-charge vector r_x=sigma_x c_x/d_x belongs to R_A and
    D_KL(sigma||r)=G_A,
with r a subprobability. (This is the actual single-bank R35 rank dual; no optimization of the original prior assumed.)

For any L>=1 clip r to r'_x=min(r_x,L sigma_x). If r_x>L sigma_x, put v_x=r_x/(L sigma_x)>1. Then
    D(sigma||r')-D(sigma||r)
      = sum_{v_x>1} sigma_x ln v_x
      <= (1/(e_math L)) sum_{v_x>1} r_x <=1/(e_math L),
since ln(v)/v<=1/e_math. Writing q=sum r'_x and using D(sigma||r')=D(sigma||r'/q)-ln q>=-ln q proves
    C_A(L sigma) >= exp(-G_A-1/(e_math L)).                 (313.3)
This is a true physical clipped packet supply with unary capacities L sigma; the positive-support condition and actual rank feasibility make every log finite. No age bound or KL comparison to the original m enters.

Apply the same for tau in B. Let g=exp(-G_A)+exp(-G_B)-1>0 (<=1), choose L=2/g. Then
    C_A(L sigma)+C_B(L tau)-1
      >= (1+g)exp(-1/(e_math L))-1
      >= g-2/(e_math L) > g/2.
So (313.2) produces a genuine all-legal e-law of mass >=g/2 on these same fixed banks, with exact scaled unary ceilings L sigma,L tau and arcs L^2 sigma_x tau_y/max(c_x,c_y). No mincut prior changes, no nonlinear age tail or shared-history conditioning assumed.

## 4. Explicit stronger raw AP gate

Now impose only the original R35 atom-price floor u_x v_x>=K m_x^s, old prices <=1, K<=1, hence c_x>=K m_x^s. With given AP unary ceilings sigma_x<=D0 m_x^(1-B0s), tau_y<=D0 m_y^(1-B0s), D0>=1,B0>=0, we have
    max(c_x,c_y)>=K (m_x m_y)^(s/2),
    L^2 sigma_x tau_y/max(c_x,c_y)
        <= (L^2 D0^2/K) (m_x m_y)^(1-(B0+1/2)s).
Scale the actual flow by K/(L^2 D0^2) (<=1/L). It satisfies the ORIGINAL supplied unary ceilings sigma,tau and full raw cap (m_x m_y)^(1-(B0+1/2)s). Its mass is at least
    K g^3/(8 D0^2).                                        (313.4)
For ordinary exact normalized m_A,m_B simply use sigma=m_x/a,tau=m_y/b, B0=0: arc multiplier L^2/(a b K), scale abK/L^2, mass >=
    a b K g^3/8,                                           (313.5)
with actual raw full cap (m_xm_y)^(1-s/2). No loss of the bank identity, original unary ceiling, actual required sign, or physical vertex distinction. Neither inequality requires xi bounds, atom ages, proper comparison after trimming, or a full original optimizer beyond the stated old rank feasibility and floor. For R35 K=p^-o(1), so polynomial measured g and AP multiplier D0 yield polynomial physical width for arbitrary preassigned actual banks. Compared with R312d, the raw AP exponent slack has only s/2 additional rather than s, and the gap cost is cubic rather than fifth power or smaller.

## 5. Exact relation with the earlier debt/packet gates

In a TRUE full original R35 least-support owner, proper score comparison on an actual bank gives the previously proved G_A<=B_A(σ)+ln Rank_other_old(A), or G_A<=B_A-G_other. Thus R312/R312c profitable receipt conditions imply a positive g for (313.4). The LP with actual old discounts (313.1) can also certify C_A directly without any local price gain evaluation, after which (313.2) gives the actual required-sign flow. Conversely if the actual signed flow is superpolynomially cold with polynomial AP multipliers, then its two exact local receipt terms e^-G cannot exceed one by a polynomial gap; likewise no polynomial capped packet supplies can have sum >1 by a polynomial gap under the corresponding native caps.

What is still NOT proved: full original optimization forces this positive combined capped rank receipt or an alternative strict original-score gain on EVERY arbitrary prescribed pair. A measured gap criterion is not that universal assertion. The exterior can prevent a profitable local rank sum (R310d), and we still have no verified full-owner standalone two-bank counterexample either. No joint record across more roles follows from these two-bank laws. General EH remains independently kernel-refuted.

Coordinator derived and verified actual packet clipping, finite bilinear minimax, weighted genuine mincut, entropy clipping and exact scaling. Independent audit requested. No Lean compilation claimed.
