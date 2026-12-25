# R199 — Actual fixed-bank native gate at the logcard epsilon entropy scale

**PROVEN unconditional in an explicit moderate-density regime of the original R64 owner. NRW OPEN.** Unlike the R35 t log(1/w) barrier of Dot2 R85 CP18, or the measured arbitrary local slack test R178, the R64 logcard compensation plus regularized actual radius gives a direct two-bank gate at epsilon log D for arbitrary disjoint *tilted* endpoint priors, without a local-score hypothesis. The same proof gives a conditional-history KL gate. The fully unrestricted ancient regime epsilon log D unbounded is NOT settled.

Sync: Dot1 5e240da5d554304550e08262294aa63be621536a, Dot2 45984ae0b2720453a19668dbf5cdbde07c48ae5d, Dot3 de93b933a3acaf8a7290a41e9bf9f71bf110edea, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. Read actual Dot2 R85 CP15/18 (second audit), R86 CP01/15, Dot1 R101 CP01. Use original R64/R159/R177/R178/R182; do not transfer the R35 entropy coefficients or open max-row radius.

## 1. Exact original three-cell seam invoice with cardinal rebate

Parameters of actual original R64: S=c+E, E=epsilon+zeta, chi=2 epsilon, f(k)=k^(zeta/E)/(1+log k)^(chi/E), eta>0. Original m>=gamma lambda, all m_x>=c1/n, M=max m<=n^-theta, theta>=2/3 late; Y regularized winning sign row q-norm with fixed q>=2 and fixed a0>0, so a0<=Y<=1+a0. Both original prices w=u or v unit feasible, and >=1/W by R188. Same original Gibbs fixed-prior optimum. All comparisons are on REAL induced supports and their own actual restricted reference, not a local hard reoptimization.

Take actual disjoint nonempty A,B, W0=A union B, w=m(W0)<1, q0=m(A)/w. On this exact cut and normalized old priors mu_A,mu_B, let Gamma be actual unit-native maxflow for either required sign: row<=mu_A, col<=mu_B, arc cap mu_A(x)mu_B(y)/max(old conflict price at x,y) on literal signs. Let b be the auxiliary actual saturated local packet mean flow of R177.1, so Gamma>=b²/3. If Gamma<=1/12, R178.2 gives true local price-gain increment on splitting W0 of at least h(q0)-Psi(sqrt(3Gamma)), Psi(t)=t log(1/t)+3t, Psi(0)=0. This conflict payment has NO inverse w factor: R177 converts local price flow by actual mean divisors, R178 uses real packet union after cheapest-endpoint deletion and a child-packet reserve. If Gamma larger, any lower bound below 1/12 already holds.

Apply R182.1 exactly once at the original full root to deterministic physical partition (A,B,T=V minus W0). Let a=(m(A),m(B),m(T)), ell=(lambda(A),lambda(B),lambda(T)), k_i actual cell sizes, r_i=k_i/n, L(k)=1+log k. Relative-to-old fixed-prior local price gains are nonnegative on every cell and zero at original full prior. By the just-proved split gain, their weighted sum >=w[h(q0)-Psi(sqrt(3Gamma))]. Deterministic reference channel makes I=H(a). R182.2 gives the exact cardinal simplification
    E H(a)+E[sum a_i log f(k_i)-log f(n)]
       = epsilon H(a) - zeta D(a||r)
                     + chi sum a_i log(L(n)/L(k_i)).
Consequently the ORIGINAL comparison forces
    (1-epsilon) h(q0) <= epsilon h(w)/w + Psi(sqrt(3Gamma))
       + (chi/w) sum a_i log(L(n)/L(k_i))
       + (xi/w) [sum a_i log Y(T_i,lambda_i)-log Y]
       - [zeta D(a||r)+c D(a||ell)+eta]/w.               (199.1)
Here lambda_i is actual normalized restriction; h binary entropy, T_i the three physical cells. Every one is proper. No artificial activity or reference transfer. This is the R64 counterpart of CP15 with epsilon entropy coefficient rather than s+xi and the full favorable rebates retained.

## 2. Bound small-carrier radius and loglog cost without log(1/w)

Assume w<=min(c1,gamma)/2 and m(A),m(B)>=M^(1/2). Then each k_A,k_B >=M^(-1/2)>=n^(theta/2), so L(n)/L(k_i)<=2/theta. Also k_A+k_B<=nw/c1, hence
    log(L(n)/L(k_T)) <= log(n/k_T) <=2w/c1.
Consequently the cardinal term divided by w in (199.1), before multiplying chi, is <=log(2/theta)+2/c1.

For the actual q-row radius of the complement stock, use the ORIGINAL winning orientation. On T at reference lambda_T, normalized center weights cost 1/ell_T and normalized internal closed row weights cost at most 1/ell_T (fixed positive additive regularizer can only help this upper bound). Hence
    Y(T,lambda_T)<=Y/ell_T^(1+1/q).
This bound uses the q-root, not an inappropriate max-row formula. Since lambda(W0)<=w/gamma<=1/2,
    -log ell_T <=2w/gamma.
Inside A,B simply use actual Y_i<=1+a0 and Y>=a0. Thus the whole radius term divided by w before xi is <=log((1+a0)/a0)+3/gamma. This remains bounded independent of how tiny w is; no xi log(1/w) after dividing by w. For fixed a0 the regularizer is essential.

Write
    J0=chi[log(2/theta)+2/c1]+xi[log((1+a0)/a0)+3/gamma].
It follows directly from (199.1) that, on any such physical cut with q0 in [.45,.55],
    if epsilon<=.02, epsilon(log(1/w)+1)<=.42, J0<=.1,
    then Gamma >= 10^-6                                (199.2)
for EACH prescribed literal sign separately. Indeed (1-epsilon)h(.45)>.67; if Gamma<10^-6, Psi(sqrt(3 Gamma))<.02, h(w)/w<=log(1/w)+1, and RHS dropping favorable rebates is <.54. Contradiction. This gate automatically uses the global score even if local price gain on W0 is unknown. A near-zero w is allowed as long as these explicitly stated bounds hold.

## 3. Fixed disjoint tilted banks: a direct unit-native lower bound

Let sigma,tau be ANY actual endpoint probabilities supported on disjoint actual prescribed A0,B0 (could be narrow real cofibers), with sigma_x,tau_x<=D m_x, D>=1. No need supplied weak required-sign law or relative lower density. Assume the following finite measured conditions on the one original owner:
    c1,gamma>=1/2, theta>=2/3,
    epsilon<=.02, J0<=.1,
    epsilon(log(16D)+1)<=.42,
    16D<=M^(-1/2), M<=1/(1600D).                       (199.3)
Then on the originally specified banks AND priors, for either required sign,
    Gamma(sigma,tau) >= 10^-6/(4096 D²).                (199.4)
This is actual unit-native capacity with original w=max endpoint conflict prices in the arc denominator. It is not a path, foreign tester, raw area averaged over the global graph, or an arbitrarily new bank.

Proof: if maxflow < RHS, finite mincut leaves true subsets A1,B1 of each bank with combined deleted row/col prior mass <RHS and cross raw native capacity <RHS. Discard labels with sigma_x<m_x/4 or tau_x<m_x/4, each costs <=1/4 of its prior. Hence each remaining stock has own original old mass >.7/D. Greedily take actual subsets A',B' in these residuals, each old mass between 1/(16D) and 1/(16D)+M (stop immediately once hitting that mass). Their union w lies between 1/(8D) and 1/(8D)+2M, hence w<=min(c1,gamma)/2, balance in [.45,.55], each mass>=M^(1/2) by (199.3). The moderate width condition follows from log(1/w)<=log(8D) and (199.3). Apply (199.2): unit native flow on normalized old priors in A',B' is >=10^-6, so raw native area there >=10^-6. In the ORIGINAL residual sigma,tau the raw area is at least
    (1/16)m(A')m(B') * 10^-6 >=10^-6/(4096 D²),
because positive actual retained sigma_x,tau_y>=m_x/4,m_y/4. These actual subsets were used ONLY as a lower bound on the same mincut's total crossing capacity, not as a substitute output bank. Contradiction. The resulting original flow is therefore on the full specified banks with the given marginal ceilings. QED.

Under actual R64 W bound, ordinary product required-sign density on this cut is >=Gamma/W (since each native arc cap<=W sigma_x tau_y). Thus (199.4) implies exactly R188's sufficient age-power ordinary gate if D<=a^-K for fixed K and (199.3) holds. This is strictly closer to the first missing implication than another conditional replay: no low local-score, common receiver, or graph pattern hypothesis remains in this moderate regime. It can cover tilts/banks of old entropy width exp(-c/epsilon) with no inverse-width error, whereas R35 CP18 is limited by t=s+xi.

## 4. Conditional history KL gate, without independent guard laws

Let an arbitrary actual weak pair history give true conditional priors sigma_z,tau_z on each of its two disjoint cofibers; history distribution actual, no factorization of weak pair asserted. For any probs b,m on real labels,
    E_b[log(b/m)]_+ <= D_KL(b||m)+1/e,
since the negative part sum over b<m is bounded by sum m/e. If each true conditional KL <=K0, discard entries b_x/m_x>exp(8(K0+1/e)), losing at most 1/8 of that prior by Markov. Normalize the actual remaining priors; they obey caps with
    D_*=(8/7) exp(8(K0+1/e)).
If D_* satisfies (199.3), apply the tilted gate to the true retained banks. Scale resulting flow by product of retained prior masses (>=49/64): row and col then obey the ORIGINAL sigma_z,tau_z capacities and every original unit-native arc cap remains valid. In particular original Gamma_z>= (49/64)10^-6/(4096 D_*²).

If actual average of sum of the two conditional KL divergences <=K0/2, good histories with both <=K0 have probability >=1/2 by Markov. Average the genuine old flows on those very histories to get average unit-native income >=(49/128)10^-6/(4096 D_*²). Equivalently average ordinary required-sign density >=that/W by the same uniform old price envelope. The average KL is calculated exactly as D(sigma_uncond||m)+I(X;Z)+D(tau_uncond||m)+I(Y;Z), chain rule on the one actual history law. This is a genuine low-information bound at epsilon rather than a false assumption of independent conditional re-sampling. It is usable directly in R187/R188 if D_*^-1 is itself at least a fixed age-power. No assumption that arbitrary fixed cofibers satisfy this KL threshold.

## 5. Remaining obstruction and audit

At arbitrary reached deep cofibers, the measured correct caps may be D=a^-A, a=M^s0, and epsilon log D=A epsilon s0 log(1/M) may be unbounded. The original EH-failure selection only supplies a *lower* growth bound on log n (from weak EH), not the upper bound required here. Thus one cannot declare (199.3) automatic. Likewise conditioning on an arbitrary history can have huge actual I even with diffuse unaries. Exact gap: eliminate the epsilon log D/KL term for all original viable pinned cofibers, or show their age-depth never exceeds this bound via a strict full original contradiction. The favorable rebates of (199.1) might help when genuinely measured, but not simply assumed. The fixed-K4 or P5 static examples do not meet the hard R64 score and do not refute this.

Audit: uses exact nonnegative local gain difference from R178 and global deterministic partition, no wrong sign on price improvement. The logcard cancellation includes BOTH KL rebates and uses actual sizes, not entropy guessed uniform. The normalized q-radius estimate includes center scaling factor ell^(-1/q). Each mincut witness trims actual labels, and balanced subbanks certify lower capacity ON THE SAME retained cut. Explicit constants are conservative; no new agent, Lean or full-optimizer existence assertion. Narrow-role width and General EH OPEN.
