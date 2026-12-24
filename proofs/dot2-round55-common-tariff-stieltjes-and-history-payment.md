# R55 — A single original tariff for continuous odds shadows and real histories

**PROVEN.** Dot2 R54.O + Dot3 R133.1/133.8 (a88c505). Improvement from the active t=s+xi ledger to the entropy s ledger with coefficient one, no dyadic loss, and receiver-stock mass in the numerator. The first fixed-bank gate remains open.

## Assumptions on the same original full owner
Use the actual original m,u,v,s,xi,eta>0 and original saturated-packet law Pi_w for a rank w, with inclusion q_y=m_y/w_y>0. Write g^w_F(x)=-log max{w(I): I true homogeneous, x∈I⊂V\\F}, x not in F. Fix microscopic mass cap b and parameters theta,L (0<theta≤L), epsilon,delta,beta satisfying ALL R133.1 radius assumptions. Define phi(g1,g2)=sum_{r=1,2}[min(L,g_r)-theta]_+. From R133.8 there is ONE vector z≥0 of total ≤E0 such that for every actual nonempty F of m-mass ≤b,
   G(F):=sum_{x∉F}m_x phi(g^u_F(x),g^v_F(x)) ≤ C0 m(F)+z(F),
where C0=s/[c_theta(1-epsilon)], E0=[2beta(s+xi+2L)+xi log(1+delta)]/(epsilon c_theta). Empty F has G=0. This same z controls every such actual F simultaneously, including repeated/intersecting sets, regardless of which history produced it.

## Theorem 55.1: exact same-record Stieltjes and adaptive selective stock
Let Q be a true weak pair law (x,y) on actual labels with Q_X≤D m. Given this SAME y, sample J from real Pi_w conditioned containing y. From J sample U by any actual channel depending only on J, not separately on x or y. Require m(U)≤b almost surely under unrooted Pi_w and this channel. Set r_z=Pr(z∈U)>0 on possible labels. Choose fixed nonnegative c_z; define
 F_U(t)=U∩{z:r_z≤c_z t}, 0≤t≤1.
Then
 E_{Q,J,U}[1{x∉U} phi(g^u_{F_U(q_y)}(x),g^v_{F_U(q_y)}(x))]
    ≤ D sum_{z:r_z>0, r_z≤c_z} c_z(C0 m_z+z_z).
Here z_z denotes the derived covering tariff at the physical label z, not a rank price.

Proof. For fixed real U, g^u and g^v at x∉U are monotone in t (actual larger deletion), and clipped phi is nondecreasing. Put G_x(t)=1{x∉U} phi(...), A(t)=sum_x m_x G_x(t). Both are finite right-continuous step functions and start at zero. For q∈(0,1], G_x(q)/q≤∫_(0,1] dG_x(t)/t. The true rooted density is exactly 1{y∈J}/q_y; apply this inequality BEFORE dropping y∈J. Sum over Q and bound the remaining x marginal by D m. This bounds the left by D E_{J,U}∫dA/t. For each t, A(t)≤G(F_U(t))≤C0 m(F_U(t))+z(F_U(t)) by the ONE R133 tariff. Stieltjes integration by parts:
 ∫dA/t = A(1)+∫_0^1 A(t)dt/t²
 ≤ sum_{z∈U:r_z≤c_z} (C0 m_z+z_z)c_z/r_z.
There is no lower boundary term (finite actual labels, strictly positive breakpoints; c_z=0 means absent). Average over real U: inclusion r_z cancels EXACTLY. This proves the theorem, with no summing a scalar row price over distinct histories.

If w is the consumed rank on a true conflict pair and U⊂J, then x∉U holds surely. For any prescribed real receiver stock Y take U=J∩Y and c_z=L_o on Y. Hard singleton uv≥K m^s and old feasible w≤1 give m(J)≤K^{-1}a^(1−s), a=max atom; use b at least this real bound. We obtain the useful selective estimate, for q_z=m_z/w_z,
 E sum_{r=u,v} min(L,g^r_{J∩Y∩{q_z≤L_o q_y}}(x))
 ≤2theta + D L_o[C0 m(Y)+z(Y)].
In particular for 0<tau≤L, failure of either rank by tau (or sum of the truncated two ranks >tau) costs at most this RHS/tau. This replaces R133.10's whole-owner 8 D L_o s bound by coefficient 1+o(1) and the true measured receiver mass, plus clipping/true tariff errors. Does not remove blockers with higher inclusion odds or guarantee in-bank rank.

## Theorem 55.2: shared history invoice
Suppose real history h has probability reference lambda_h, and the actual joint weak law Q(h,x,y) has Q_{h,x}≤D lambda_h m_x. For each h choose a channel U_h(J) as above, real c_{h,z}, and inclusion r_{h,z} under its own unrooted law. Use the same microscopic b and same C0,E0,z on the same original owner and for both ranks. Then the left of 55.1, averaged over this exact Q(h,x,y) and its true y-rooted packets, is ≤
 D sum_z (C0 m_z+z_z) sum_h lambda_h c_{h,z}1{0<r_{h,z}≤c_{h,z}}.
Proof: apply the same Stieltjes calculation to the unnormalized h-slice, with domination D lambda_h m, and add. No history normalizing denominator. If c_{h,z}≤L_o 1{z∈Y_h} where Y_h are actual receiver banks, the right is bounded by D L_o[C0 E_lambda m(Y_h)+E0 max_z Pr_lambda(z∈Y_h)].
Thus global original tariff paid once even for overlapping conditional cells. This does require the indicated history-source projection cap; unconditional Q_X≤D m alone does not imply it. Actual y conditional root law is unchanged. No claim of independent history capacity.

## Hard regimes and limitations
Under the R133.7 scales take theta at any paid p^-A a^(Bs), bounded L≥theta, epsilon=s(1-exp(-theta))/4, delta=sqrt(32 W0 b p log(1/(W0 b))) and beta=(W0 b)^2, W0=exp(epsilon/(1-epsilon)), giving C0=(1+o(1))s and E0=a^(gamma/2-o(1)) for b≤a^gamma. For polynomially broad Y, theta may be much smaller than its target budget. For D,L_o growing or Y supermicroscopic keep theta and actual tariff; no unjustified uniform smallness. The strengthened bound improves actual inherited *resilience*, not realization. In particular it cannot imply high rank inside Y, or turn a foreign return into a direct required edge. This exact selective-history estimate was independently derived by the audit worker.
