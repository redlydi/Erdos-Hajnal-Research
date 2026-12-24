# Round 149 — Imbalance-adaptive tilt, near-full gentle capture and depth-free rank credit

**PARTIAL / Narrow-role width OPEN.** R148's low-debt gate may fail solely because one actual bank is much smaller than the other. We remove that imbalance obstruction to the SOURCE repair-capture step for genuinely comparable own-bank priors, at an explicit polynomial native threshold in the actual imbalance. Crucially, if the only available repair is on the large shore and the rank drop tends to zero, its source capture tends to ONE at the matching rate. This is obtained from the exact derivative rather than the coarse R148 bound. A depth-free rank-credit theorem accepts these arbitrarily gentle strict drops, including native warmth thresholds that vary with actual bank imbalance, without a minimum atom. The decisive protected both-endpoint and eligibility claim, and comparability of repeated conditional priors, remain unproved.

Synchronization: Dot1 e6ebe5e156e07568ec2497f237d476a00ae46af7, Dot2 c55babbb21dccf959f87891b66cedc0208049362 (R67), Dot3 585e4433e55e1e5834660b9bb3685122154d6f6f (R148), Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read new Dot1 R81 free placement/weighted stopping, opposite-price and trace contraction, independent audit/handoff. Free VC placement is NOT fixed-bank placement. Original R35 rank statements not transplanted to logcard. The no-min-atom conversion for weighted stopping in R81 inspires §4; proof below treats credit exactly one and variable imbalance thresholds. No new agents, no Lean.

## 1. Sharpen the actual derivative capture (R148)

Use R148 one old original Gibbs optimizer, actual compatible price w, physical measure m, temperature 0<S<=1; full original fixed-owner price comparison for every globally feasible trial, sum m(w'/w)^(1/S)<=1. Actual disjoint prescribed X,Y, B=X union Y, r=m(B), U=rank_w(B)<=1. Required sign e opposite w-compatibility. Actual normalized weak pair f with its true conditional source pi and true partner law. For actual C in one shore, raw a_z=w_z(1+lambda pi_z/m_z)^S on C, zero B minus C, w outside. Put t_z=lambda pi_z/m_z. R148 actual repair dual has d_z=m_z(a_z/w_z)^(1/S-1)/w_z, L=sum alpha, exact root-tag law T=alpha_J(pi_z/d_z) f(partner|z) 1_{z in J intersect C}. If actual rank_a(C)<=rho U< U and raw excess Z-1=m(C)+lambda pi(C)-r>0, L>=S(Z-1)/(rho U), actual exterior K weight >=1-rho U, and protected/foreign native caps exactly as R148.4–5.

The improved inequality is
    d_z(a_z-w_z)
      =m_z(1+t_z)[1-(1+t_z)^(-S)]
      <= S lambda pi_z (1+t_z),                         (149.1)
since 1-e^-v<=v and log(1+t)<=t. Thus, if T_max=max_{z in C} t_z,
    mass(T) >= [pi(C)-(r-m(C))/lambda]/(1+T_max).        (149.2)
Proof: original optimality and exact tangent imply P>=S(Z-1) for the actual repair objective. Each positive raw excess bounded by sum(a_z-w_z) on C, since old w feasible. Multiply (149.1) by actual dual incidence and sum => P<=S lambda(1+T_max) mass(T). This is a true lower bound on retained OLD tag mass, not independently normalized root witnesses. For large boosts use earlier R148.3; for small nonuniform boosts (149.2) can approach one. In particular no false factor S in the small-boost capture.

## 2. Arbitrary imbalance with actual own-bank comparable priors

Fix M>=1. Assume ACTUAL conditional priors on each prescribed bank satisfy
    m_z/(M m(bank i)) <= pi_i(z) <= M m_z/m(bank i)
for all labels in the actual bank. M is a measured fixed parameter, not inferred from old projected caps. Choose S>0 satisfying
    S<=1/4,
    S log(3M)<=log(4/3),
    2 S log(1+4M/b0)<=1/128,
    b0=(64M)^(-4).
Let b=min(m(X),m(Y))/r in (0,1/2], z=b^S. Actual native maximum Gamma uses true rows sigma, columns tau and original arcs sigma_x tau_y/max(w_x,w_y) on e. Define polynomial-in-imbalance threshold
    g_b=2^(-54) M^(-8) b^(9S).                         (149.3)

**Theorem 149.1.** If Gamma<=g_b, one of these actual repair witnesses exists:
- ordinary b>=b0: R148 low-debt source witness; actual source capture >=S/4 and both-polar rank drop q=4/5 (t=1/16);
- b<b0, small-shore witness: same original score repair with actual source capture >=S/4 and both-polar rank drop q=8/15 (t=1/16);
- b<b0, large-shore witness: actual source capture >=1-z/4 and both-polar rank factor
      q_l=(1-z/32)/(1-z/64) <=1-z/64    (t=z/64).
No balance at all, no minimum atom, no premise that f endpoints independent. The capture law is an original-tag submeasure on actual repair packets, with protected context cap and separated foreign receipt as R148. It does NOT force both-polar or protected retention. The threshold (149.3) does not certify constant-mass native flow when imbalance is ancient.

Proof for b>=b0: R148 tilt at lambda=4r has total debit <=2S log(1+4M/b0)<=1/128, and Gamma<=g_b<1/2048. Apply R148.1.

Proof b<b0: designate s=smaller and l=larger physical bank (fixed tie). Set
    delta=z^2/(1024 M^2), L_cap=16/delta^2,
    lambda_s=2r, lambda_l=z r/(16M),
    rho_s=1/2, rho_l=1-z/32.
Define actual per-label tilted trial a_i=w(1+lambda_i pi_i/m)^S in the respective bank. Claim some C within a shore i has pi_i(C)>=1-delta and true rank_{a_i}(C)<rho_i U. Note that rank is tested at actual nonuniform prices; no transfer of old ranks.

Indeed, the maximum small-shore multiplier is <=(3M/b)^S, and large-shore multiplier is <=(1+z/8)^S because r_l=(1-b)r and lambda_l pi_l/m<=z/[16(1-b)]<=z/8. If no witness, EVERY actual subset of i of prior mass >=1-delta has OLD w-rank at least r_i^* U, where
    r_s^*=(1/2)(b/(3M))^S >=3z/8,
    r_l^*=(1-z/32)(1+z/8)^(-S) >=1-z/16.
The last inequality uses (1+y)^(-S)>=1-Sy and S<=1/4. Therefore sum r_i^*>=1+5z/16.

Actual native mincut gives respective subsets E_i of prior mass>=1-Gamma and true cross native area<=Gamma. In each E_i use genuine downward expected packet incidence hull at OLD weights with individual caps L_cap U pi_i, finite LP as R148/R67. Dual for maximum capped total is min over b_z in [0,1] of max_{J actual compatible subset E_i} sum w_z b_z + L_cap U sum pi_i(1-b_z). If second term >=(1-delta/4)r_i^* U done; otherwise low b<1-delta/4 has prior mass at most 4/(L_cap delta)=delta/4 since r_i^*<=1. Thus highset mass>=1-Gamma-delta/4>=1-delta, establishing first term >=(1-delta/4) r_i^* U. Actual packet law incidence <=L_cap U pi_i and total >=that number. Independently sample packet laws ONLY for this new rank test, never substitute for actual f. Delete cheaper endpoints of each real cross e-conflict, union of deletions counted once. Expected actual old rank in B gives
    1 >= (1-delta/4)(r_s^*+r_l^*) - L_cap^2 U Gamma
      >= 1+5z/16-delta/2-z/64>1 ,
contradiction. We used Gamma<= z/(64 L_cap^2)=g_b and Gamma<=delta/4 (immediate on parameter range). Thus the actual tilted witness exists.

If small shore wins, raw excess Z-1=m(C)+2r pi_s(C)-r>=r(1-2delta)>0. Coarse exact R148.3 capture >=S(1-2delta)/2>=S/4. Old exterior rank polar bound rho_s/(1-1/16)=8/15.

If large shore wins, lower own-bank comparison gives actual deletion outside C
    r-m(C) <= r(b+M delta).
Since b<=b0 and S<=1/4, b/z^2=b^(1-2S)<=sqrt(b)<=(64M)^(-2); hence
    (r-m(C))/lambda_l <=16 M(b+M delta)/z <= z/32.
Also T_max<=z/8 on C. Raw Z-1>0, (149.2) gives
    mass(T) >= (1-delta-z/32)/(1+z/8) >=1-z/4 .
This is the crucial near-full measure capture rather than S/4 or a constant smaller than one. The old approximate polar with t=z/64 has rank<=q_l U; the other old rank is nonincreasing by restriction. Every chosen label belongs to the actual original context, no measure or price transfer. The separated foreign test coefficient has true L>=S(Z-1)/(rho_l U), which may be small with z; do not treat it as parameter constant. If both endpoints protected (R148.4, no actual mask deletion), resulting child has exact endpoint-independent reference cap. No assumption of narrow bank broadening.

## 3. Uniform rank credit can pay arbitrarily gentle drops

Use pooled real children produced by actual repair. Suppose the ordinary/small-shore witnesses retain >=1/2 of their source capture in true protected both-endpoint branches. Suppose large-shore witness retains >=1-z/16 of its source capture in such branches (more generally enough actual weighted credit after any extra measured leakage). These are EXTRA hypotheses; in particular loss O(1) on an arbitrarily unbalanced large-shore branch is NOT paid here.

Then choose fixed
    a >= max(32, log(8/S)/log(5/4)).
Ordinary/small children have retention >=S/8 and rank ratios <=4/5, hence eta q^-a>=1. Large children retain >=(1-z/4)(1-z/16)>=1-5z/16. Since log(1-5z/16)>=-5z/11 and q_l<=1-z/64, eta q_l^-a>=1 too. Thus for each such measured node, using its actual rank product R=rank_u(B)rank_v(B), after physical restrictions
    sum_child p_child (R_parent/R_child)^a >= p_parent.  (149.4)
Child laws have reference domination with NO leakage by the true protected swap. If using extra masks or dependent contexts, need exact product cap or an explicitly paid thinning; (149.4) tested after such thinning. Small/ordinary captures can tolerate measured constant additional losses by raising a; nearfull large capture cannot tolerate a constant loss when z tends to zero. This condition is stronger than merely retaining a nonzero fraction.

## 4. Depth-free stopping at credit one and variable warmth, without min atom

General exact finite lemma. Same actual initial weak f0(h,x,y)=p_h f_h(x,y) mass G; BOTH original unaries <=D m. Same original hereditary rank floor R(B)>=K_0 m(B)^d, 0<K_0<=1 and 0<=a<1/d. All actual descendant cofibers nested on both sides, retained old weak tags; true full tag sublaws dominated by their parent times an endpoint-independent reference child probability. Every node either warm or has children satisfying (149.4), with every child having STRICT true rank-product drop (no uniform ratio q0<1 required). These are actual nonempty stocks. Warm means genuine native flow >=g_b on THAT node's true conditional priors, b its actual min shore mass divided by true union mass; use (149.3), or any larger verified threshold. The constants M,S fixed for all nodes. No uncharged terminal branch or atom substitution.

**Theorem 149.2.** Set
    r_*=[K_0^(1/d)/(2D)]^(1/(1/d-a)),
    ell_* = r_*^a/4,
    g_* = 2^(-54) M^(-8) (ell_*/D)^(9S).
Then exact original native law on the actual specified banks and histories has mass at least
    g_* G r_*^(2a)/16.                                  (149.5)
All required signs and original native pair/unary caps kept. No lower bound on smallest atom. No bound on number of distinct actual contexts, and NO factor depending on recursion depth.

Proof. Each strict true rank-product drop on nested B means a strict real subset, so finite depth <=|V|; physical stock finite, branch probabilities finite. At each node weighted potential p_t/R_t^a is passed to children with total >=parent by (149.4), or is retained as a true warm leaf. Therefore total warm potential >=G (root ranks <=1). Exact product reference along paths r_h(t) gives P_t<=p_h r_h(t) f_h, prefix-free leaf ref sum<=1 per original h. By actual source upper D m and rank floor,
    p_t/R_t^a <= p_h r_h(t) D K_0^(-1/d) R_t^(1/d-a).
Thus ALL warm leaves with R_t<r_* have total potential<=G/2 by definition of r_*. Remaining warm mass>=G r_*^a/2. This adapts Dot1 R81 no-min-atom conversion to credit one without uniform drop or finite predetermined J.

Trim remaining warm leaves of actual density ell_t=p_t/[p_h r_h(t)]<ell_*, losing at most G ell_*. BOTH original unary ceilings and actual support imply m(X_t),m(Y_t)>=ell_t/D. Since union mass<=1, b_t>=ell_*/D on every retained actual leaf. Thus its true warm native flow at least g_* even when no uniform warmth was assumed a priori. Attach it with actual leaf weight p_t; aggregate via exact old reference budget. Conditional marginals at leaf <=original marginals/ell_t, so scaling once by ell_* establishes original native pair cap; actual unary ceilings already hold because stopped leaf laws form genuine tag sublaw. Remaining warm mass>=G r_*^a/4, giving (149.5).

For fixed parameters with ad<1 and D=n^O(epsilon), K_0 fixed (or explicit actual polynomial lower) on logcard this is polynomial width: 1/log scale determined by (1/d-a)^-1=a-free factor d/(1-ad), and no product of n tiny per-step losses. On old p-scale same algebra if original Gibbs assumption ACTUALLY holds. Do not select incompatible parameter regimes: for small S and M fixed, a can grow as log(1/S), so d must be chosen small enough that ad<1.

## 5. Status and audit

No full optimizer branch guarantee. In particular:
- comparability of ACTUAL conditioned priors to their own bank physical measure is a stated extra hypothesis. Upper original proper face caps alone do not ensure it after context selection. R148 gives a complementary low-tilt-debt test without this premise, not universal conditioning.
- the gentle branch nearfull SOURCE capture removes the old imbalance/age loss from that step, but needed protected BOTH-endpoint capture at loss O(z) is unproved; large foreign/common-blocker components can spoil it. Old separated receipt is not an eligible edge unless real bank and sign verified.
- therefore (149.4) is conditional. Rank-floor/finite-stopping theorem (149.2) cannot be used to claim that all active branches meet it.
- no new forbidden-H extraction, no full all-role claim; actual two-bank gate and Narrow-role width remain OPEN.

Analytic audit: R148 derivative sharper inequality; exact own-bank likelihood bounds and raw zeroing cost; cold actual mincut and finite packet hull, both old rank thresholds, true polynomial threshold, small vs large boost, actual nearfull tag capture; correct rate comparison for large witness; reference-product cap, strict nested finite rank reduction, low-rank leaf potential trim, low-density warm leaf trim and true imbalance lower; all evaluated at original weights. Supplementary finite arithmetic tests: 20,000 varying imbalance/temperature/comparability checks of rank thresholds and near-full capture bound, 20,000 gentle rank credit checks, 10,000 derivative inequalities, 10,000 low-rank trimming identities, zero failures (floating checks, NOT optimizer existence, no Lean).

**First unpaid implication:** for arbitrary fixed H and actual original frozen cofibers, establish sufficient measured native-or-protected both-endpoint rank credit (including near-full protected capture in gentle imbalance regime) and applicable true prior tests, or force actual strict original-score contradiction from its failure. No universal narrow-role-width or EH closure claimed.
