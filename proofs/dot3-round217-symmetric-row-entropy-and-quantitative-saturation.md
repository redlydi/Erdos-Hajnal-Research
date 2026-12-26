# R217 — Symmetric row-entropy normalizer with a guaranteed atom-relative sparse-deletion receipt

PROVEN alternative hard-owner construction, exact stationary/proper comparisons, sparse-radius asymptotics, and quantitative whole-mask old rank slack. It addresses the remaining issue in R216 that strict saturation excess could be arbitrarily tiny. PARTIAL for EH: the paid physical extraction is not forced. This is a new score chosen at the outset of a hypothetical EH-failure argument, NOT an assertion that the extra receipt already holds for unmodified R35 LOG or R64 LOGCARD. R216 remains the exact original R35 result.

Start Dot3 9aa1e3275e3f0be840c365c4d5f1aae63d836b8b; Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59, Grok 02608ab3b22116892de8d1c510f055d47477b3f9 unchanged. No new agents, no Lean. Uses R216 graph-wide maximum and its whole-mask actual witness argument.

## 1. New symmetric penalty (both signs must be included)

For a finite simple graph, old prior m with full support, both signs sigma=+,-, define the actual closed row masses
    c_i^sigma = m_i + sum_{j:ij in sign sigma} m_j,
    Phi_sigma(G,m)=sum_i m_i log(c_i^sigma/m_i).
Thus m_i<=c_i^sigma<=1, c_i^+ + c_i^-=1+m_i, and 0<=Phi_sigma<=H(m). With original feasible stable/clique weights u,v, exact R35 radius y, parameters xi>0 and 0<2tau<s, use the new score
    L_tau=s H(m)+E_m log(uv)-xi log y
                     -tau(Phi_+(G,m)+Phi_-(G,m)).                 (217.1)
The penalty on BOTH signs makes the score invariant under complement with swapping u,v. A one-sided row penalty would not justify using a proper restriction sparse in the other sign.

Select the least n with positive L_tau in the H-free class or its complemented orientation, and maximize the full new score over all n-vertex graphs in the complement-closed union and all prior/price choices, as in R216. Denote maximum eta>0. All proper comparisons hold for this NEW score. Existence: hypothetical EH failure gives W<n^{(s-2tau)/2}, and uniform feasible prices 1/W give L_tau >=(s-2tau) log n-2log W>0. The score is upper semicontinuous on the finite graph list and compact weight/prior sets (row-entropy terms extend continuously at zero mass since bounded between 0 and H(m)). The maximal prior has full support: for a zero-mass exterior, the closed rows at vertices in its support and both Phi's are unchanged by restricting to that support, and both max open rows can only decrease. Positive scores on proper supports are forbidden by minimality. Positive prices and saturated rank budgets follow as in R35.

Because the new penalty is independent of u,v, the continuous fixed-prior two-price Nash packet laws hold EXACTLY: m_i=u_i Pr(i in I)=v_i Pr(i in C) in original saturated stable/clique laws. This uses the linear constraint dual at the two fixed-prior log maxima, as in R35. In particular m_i<=u_i,v_i. We do not quantize the weights or transfer the R215 raw owner.

## 2. Complete original stationary field and proper comparison for the NEW owner

Choose the smaller max-open-row sign as positive, write y=1/p; the score maximizes the corresponding positive branch as well (the symmetric penalty does not depend on branch). Let theta be a mixture of its actual active atom/open-row indicators, with E_m theta=y. For each sign define
    r_i^sigma=sum_{j:i in closed N_sigma(j)} m_j/c_j^sigma.
These are nonnegative fields and E_m r^sigma=1 exactly by reversing the two actual summations. The probability m_i r_i^sigma is the actual marginal of the law that draws j~m and then draws an index from its closed sigma-row using its normalized old mass. No assumption of independence or uniformity on rows.

Let s0=s-2tau>0. Exact prior differentiation gives
 s0 log(1/m_i)+log(u_i v_i)
 =eta-xi log p+xi(p theta_i-1)
   +tau sum_{sigma=+,-}(log c_i^sigma+r_i^sigma-1).       (217.2)
Proof: rewrite the objective as s0 H+E log uv-xi log y-tau sum_sigma E log c_i^sigma. The last expectation differentiates to log c_i^sigma+r_i^sigma. Use the same convex-active-row separation as in R35 for the max-row branch, and average the resulting stationarity equality to obtain the constant. Every m positive, so all these derivatives are ordinary finite. No silent change of price or prior.

In particular, restoring s=s0+2tau,
    u_i v_i >= exp(-xi-2tau) p^{-xi} m_i^s,              (217.3)
since c_i^sigma/m_i>=1, r>=0, theta>=0, eta>0. The more precise exact singleton expression retains (c_i^+ c_i^-)^tau and hence potentially gains on ancient thin atoms with larger old closed rows.

For any actual T subset V, probability rho on T and feasible pair a,b of positive prices there, define c_{T,i}^sigma(rho) as its actual closed row in that sign. Write Y_sigma(T,rho)=max(max atom,max open row in sign sigma). The exact trial BRANCH score is
 eta - s0 D(rho||m) - xi log(p Y_sigma(T,rho))
       + xi(p E_rho theta-1)
       + tau sum_omega (E_rho r^omega-1)
       + tau sum_omega E_rho log(c_i^omega / c_{T,i}^omega(rho))
       + E_rho log(ab/(uv)).                            (217.4)
Here omega ranges over BOTH signs, independent of the trial branch sigma; all c_i^omega and prices without T are the original owner. This follows by substitution of (217.2), using s0 H(rho)=E_rho s0 log(1/m_i)-s0 D(rho||m). The actual new score is the maximum of the two branches. Every trial (217.4) is <=0 on actual proper T, and <=eta on the full owner and indeed any trial same-order graph within the selected class with its own correct rows. No transfer of the earlier R35 comparison without these extra row terms.

For rho=m_T, w=m(T), both c_{T,i}^omega(rho)<=c_i^omega/w. The corrected original hereditary rank floor follows by scaling the two actual old prices on T and choosing its smaller-row sign:
    P(T)=alpha_u(T) omega_v(T)
       >= exp(eta-xi-2tau) w^s (p y_T(rho))^{-xi}.       (217.5)
Indeed the row-ratio contribution is at least 2tau log w, which combines with s0 log w to give s log w; the theta and r terms cost at most xi+2tau. This retains the true old product, not a local refit. If ALL i in T additionally have old positive closed row c_i^+>=b, then c_i^->=1-y and c_{T,i}^omega(rho)<=1; using this sharper alternative instead of 2tau log w gives
    P(T)>=exp(eta-xi-2tau) w^{s0}
                     [b(1-y)]^tau (p y_T(rho))^{-xi}.  (217.6)
This is a genuine smaller-exponent rank floor in broad-old-row stocks. It is conditional on the old row lower bound and does not assert such a bound in every designated ancient bank.

## 3. Small atoms and sparse-radius validity, proved afresh

Partition the actual V into at least two nonempty proper sets T_j, with masses w_j. Normalize old prices in each proper set and use its ORIGINAL-positive branch so Y_+(T_j,m_Tj)<=y/w_j. In (217.4) the two row ratios are each >=log w_j. Multiplying the proper inequalities by w_j and summing, all theta/r active terms cancel by the exact original means. We get
    sum_j w_j log(1/P(T_j)) <= (s+xi) H((w_j)_j)-eta.    (217.7)
Thus the symmetric new row entropy fits the exact partition budget, not an extra unmeasured loss.

For any vertex x, use partition {x}, N_+(x), N_-(x), omitting empties, and put b=1-m_x>0. The neighbor stock has clique rank <=1-v_x<=b, and nonneighbor stock has stable rank <=1-u_x<=b. Their product ranks are therefore each <=b, using old global budgets. The singleton also has nonnegative log deficit. Entropy of this partition is <=h_bin(b)+b log 2<=b[log(1/b)+1+log 2]. Put t=s+xi<1. From (217.7) and b>0,
    (1-t) log(1/b) <= t(1+log 2),
    M=max m_x <=1-exp[-t(1+log 2)/(1-t)] = O(t).        (217.8)
This is exact and proves M->0 as s,xi->0 without assuming sparse radius.

We can also justify p->infinity for the new selection in the usual regime s/xi->0, 0<2tau<s, s,xi->0, in the minimum-bad-target reduction. By the standard substitution closure of EH targets (Alon–Pach–Solymosi; see Theorem 2.5 in [arXiv:2611.01963v1](https://arxiv.org/html/2611.01963v1)), a minimum-order bad H is prime. Use H-free or complement(H)-free accordingly.

Here is the weighted qualitative Rödl step needed, not a polynomial version. For prime H, ordinary independent blow-ups of an H-free graph are H-free: two vertices in one module of a hypothetical H-copy would yield a nontrivial module, unless the copy lies within that independent block, impossible for prime H of order>=3. Approximate m by cluster proportions of a sufficiently large independent blow-up. Apply the qualitative Rödl theorem (paper Theorem 2.1) to obtain an epsilon-restricted actual subset of at least delta times its order, with delta>0 fixed from H and epsilon. Push that subset's uniform law to the original real indices. In either sparse sign its actual open rows in the induced support have mass <=epsilon, since clone-exterior rows agree and any omitted within-cluster complement edges only help this bound. Its atom masses are <=D m_i and D=2/delta suffices by sufficiently accurate approximation, including for all positive original atoms. By (217.8) these are small, so y_T(rho)<=epsilon eventually. This uses no polynomial lower bound on delta and no graph edit of weighted labels. The actual original subset may be full or proper.

If a subsequence had y>=a0>0, take epsilon=a0 exp(-4) and the corresponding fixed D above. For rho<=D m, D(rho||m)<=log D and c_{T,i}^omega(rho)<=D c_i^omega for BOTH signs. Trial the appropriate sparse sign with unchanged prices in (217.4):
    L_tau(T,rho;u,v) >= eta - s log D + xi log(y/epsilon)
                                  -xi-2tau.
Since xi log(y/epsilon)>=4xi and s/xi->0, this is strictly >eta eventually. If T proper, violates positive-score minimality; if full, violates maximum score. Thus y->0, p->infinity. This verifies sparsity afresh; we do NOT claim all quantitative bounds imported in the earlier R35 hard-owner definition (e.g. stronger atom exponents) automatically persist.

## 4. Quantitative saturation including original two-rank and whole-mask credit

Use p>=5 eventually, original positive sign sparse. Delete any nonempty collection E0 of actual positive edges to make G' on same labels; let a_i=sum_{j:ij in E0}m_j. At fixed old m,
   c_i^+'=c_i^+-a_i, c_i^- '=c_i^-+a_i,
and y'<=y with the same positive sparse orientation. Exact total row-entropy decrease:
   Delta_Phi=sum_i m_i log[ c_i^+ c_i^- /
                                   ((c_i^+-a_i)(c_i^-+a_i)) ].
Using -log(1-z)>=z and log(1+z)<=z and c_i^+<=2y, c_i^->=1-y,
   Delta_Phi >= sum_i m_i a_i (1/c_i^+ -1/c_i^-)
      >= (p/4) sum_i m_i a_i
       = (p/2) sum_{ij in E0} m_i m_j.                 (217.9)
The middle inequality holds for y<=1/5. Every term is an actual closed-row change, each positive edge is counted exactly twice in the row sum. No degree-cap transfer after graph change.

If G' stays in the chosen oriented hereditary class, old stable feasibility must be violated: keeping all prices feasible would improve the full score strictly by the positive penalty decrease in (217.9), even if the radius did not move. This is a robust version of R216 saturation without secondary ties.

Write gamma_E=alpha_u(G')-1>0, choose max old stable witness in edited graph. As in R216 define e_i=max old clique weight in G' through i and K_c=sum m_i log(1/e_i); the trial v_i/e_i is simultaneously feasible. Scaling u by 1+gamma_E is feasible. Graph-wide maximality on the original labels gives the exact coupled rank bill
    log(1+gamma_E) >= K_c + xi log(y/y') + tau Delta_Phi
                >= (tau p/2) sum_{ij in E0}m_i m_j.    (217.10)
Consequently gamma_E has the same positive lower bound (using exp(z)-1>=z). All three terms are genuine same-prior receipts; no rank gain from a graph outside the allowed class is assumed. If the class does not contain G', there is the real finite forbidden-pattern witness of the edited graph as in R216.

For a single edge xy whose deletion is allowed, gamma=u_x+u_y+alpha_u(common nonneighbors)-1<=min(u_x,u_y). Repairing only u_x by subtracting gamma suffices for all new stable sets. If gamma<u_x, compare at original m, with clique headroom if desired:
    m_x log(1/(1-gamma/u_x)) >= K_c+xi log(y/y')+tau Delta_Phi.
The local bound is then, using (217.9) and tau<=1,
    gamma >= u_x (1-exp(-tau p m_y/2))
          >= (tau p/4) u_x m_y,
and likewise with x,y exchanged. If gamma=u_x the x inequality is automatic, since p m_y<=1 and tau<=1. Thus
    gamma_xy >= (tau p/4) max(u_x m_y,u_y m_x).        (217.11)
In particular gamma/(u_x u_y)>=(tau p/4) max(m_x/u_x,m_y/u_y), directly expressed in native occupation scales. This is a guaranteed atom-relative rank slack, not merely a strict but unquantified saturation obstruction. It can still be superpolynomially small in p for an old atom. We do not turn it into absolute polynomial mass.

## 5. R216 whole-mask partial lift now with an explicit old-price tolerance

Use an actual proper F-core H-o in the chosen owner, and B its nonneighbors to o; preselect one certificate for every possible nonempty deleted-edge mask on B, exactly as R216 §5. In a rank-certified case the old stable witness excess has lower bound (217.10), depending on the original atoms of the ACTUAL mask. For a single wrong bit the stronger (217.11) applies. Replace the active B roles by genuine mobile b vertices; keep all other witness vertices passive, and pay the ONE actual union of missed stable vertices plus the summed positive endpoint-price deficits. If that total defect is strictly less than the certified excess, the actual stable set created by the replacement violates original u. For forbidden-witness cases all necessary actual signs must still hold. Thus R216's case partition of candidate joint laws applies on this NEW optimizer with explicit quantitative tolerances, no payment per separate incompatible edge. There is no assumed uniform separation between unrelated banks or arbitrary repeated-root support.

The remaining first open implication for this route is to extract that paid partial physical lift from the newly selected optimizer, with actual errors below the (217.10)/(217.11) scales, or obtain strict score gain on its original labels. In particular, polynomially many instances of rank masks do not force their common physical apex or the literal witness signs. The variable old-row factor in (217.6) must itself be forced where needed, and the extra active probabilities m_i r_i^sigma cannot be treated as the original R35 theta mixture. No proof of the strict-overlap J, R188 density gate, or universal cyclic return is inferred.

Summary: exact quantitative atom-relative saturation from hypothetical EH failure with a valid new minimizing/graph-maximizing normalization, continuous old-price packet laws, true proper floors and sparse asymptotics; full extraction still OPEN. Same R35 and R64 without the extra penalty are separate objectives, and R216 remains the result directly on the unmodified R35 score. Analytic audit checks the complement symmetry, Euler derivatives, exact rank scaling, partition mean cancellation, weighted qualitative Rödl via prime-H blowups, simultaneous closed-row changes, and clique/stable budget accounting. No numerical or Lean claim. Narrow-role width OPEN; Strict Overlap OPEN; Cyclic Consistency OPEN globally; EH OPEN.
