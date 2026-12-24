# Round 135 — Cardinality-refunded overlapping physical blockers

**PARTIAL. Narrow-role width OPEN.** New result: combine Dot2's selectable R57 cardinality-penalized capped owner with R133's real overlapping blocker invoice. The effective coefficient becomes the *small exponent* `eps=s-c`, not the original entropy coefficient s, even for arbitrarily overlapping packet-dependent deletion stocks. This gives a stronger same-record odds veto on the NEW owner; it neither transfers the old optimum nor supplies a direct return on an arbitrary specified cut.

Synchronized HEADs: Dot1 4e3a7855ee53ab0d77f173ad7b275ff6cd291958 (R74), Dot2 beac3cb8adc48337b98b4ee770576f11eca6cc8b (R57), Dot3 f4c8a5e0260b9bcfa16b8e899ecc88c4175d34de, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read new R74 actual cut, conditional information, and atlas arguments and R56/R57 price, cardinality, and mask arguments. The new R57 common-history service dual still requires real one-wing service; R74 short paths are not direct arcs. No new agents, no Lean.

## 1. Exact selectable starting point and notation

Use the NEW canonical owner of [Dot2 R57](https://github.com/redlydi/Erdos-Hajnal-Research/blob/beac3cb8adc48337b98b4ee770576f11eca6cc8b/proofs/dot2-round57-cardinality-penalized-capped-hard-owner.md), chosen before banks. Let n be its true number of labels, m a positive probability, u,v exact original log-optimal homogeneous prices, w=u or v with genuine saturated packet law w_z Pr(z in J)=m_z. Let 0<c<s, eps=s-c, t=s+xi<=1, y=1/p=Y(m), Y(q)=max(a0,y_actual(q)), where the chosen original sparse orientation has all open rows and atoms at most y. Radius may minimize over signs; the original orientation gives an upper bound on every retained graph. Assume original stationarity
    log(uv)=s log m+eta+c log n-xi log p+xi(R-1),
    E_m R=1, R>=0,
and score S(q,u',v')=s H(q)+E_q log(u'v')-xi log Y(q).
Full-support comparisons give S<=eta+c log n, eta>0; every proper support of k>0 labels has S<=c log k. NO unpenalized proper comparison is used. These are precisely the selectable R57 assumptions; this theorem does not impose them retrospectively on the old R35 optimizer.

Let F_i be any finite list of nonempty REAL deletion stocks, m(F_i)<=b, and lambda_i>=0 with sum_{i:z in F_i}lambda_i<=1 on every original z. Define
    D=sum_i lambda_i m(F_i), N=sum_i lambda_i |F_i|/n,
    g_i^w(x)=-log max{w(J): x in J subset V minus F_i, J true packet},
    G_i=sum_{x outside F_i} m_x sum_{w=u,v} [min(L,g_i^w(x))-theta]_+,
    T=sum_i lambda_i G_i,
where 0<theta<=L. Both D,N<=1. No disjointization. Use an activation probability parameter a (NOT an atom), 0<a<=min(1/4,1-e^-theta). Put
    W=exp(a/(1-a)), J0=W b, Ctheta=1-a/[2(1-e^-theta)].
For 0<delta<=1, J0<=delta y/2, let beta=exp(-delta^2 y/(16 J0)).

**Theorem 135.1.** On this one actual cardinal owner,
    Ctheta T <= s D/(1-a) - c(1-a/2) N
          + c sqrt(J0 W D N)
          + [2 beta(t+c+2L)+xi log(1+delta)
                   +xi W sqrt(J0 W a D)]/a.                 (135.1)
In particular with physical tariff
    f_z=[s m_z-c/n]_+ + s a m_z/(1-a)+ c a/(2n),
    E=[2 beta(t+c+2L)+xi log(1+delta)
                   +xi W sqrt(J0 W a)]/a+c sqrt(J0 W),
there is ONE nonnegative real-label tariff h_z, sum h_z<=E, such that EVERY nonempty real F with m(F)<=b has
    Ctheta G_F <= sum_{z in F}(f_z+h_z).                    (135.2)
The f term charges actual excess mass over actual cardinality; it does not assume each narrow bank has uniform measure.

## 2. Original random physical mask and radius

Independently activate stock F_i with probability a lambda_i. A label survives iff NONE of its containing blockers activates; h_z^0=prod_{i:z in F_i}(1-a lambda_i). The raw prior rho_z=m_z/h_z^0 on surviving labels and zero otherwise is exactly unbiased, all positive multipliers between 1 and W. Write T0=sum rho, S0=actual survivors, U=1-|S0|/n. Thus E T0=1, T0<=W. R133's actual overlapping influence argument applies unchanged: changing one bit changes a raw binary row by at most sum_{F_i}m_z ell(z)/h_z^0<=J0. Reveal independent bits by Doob martingale; variance sum <=J0 W a times the old row mean, at most J0 y for atom/open rows. The same remains true conditional on an actual label surviving; conditional mean goes up by at most a J0 because only its incident bits are set inactive. Bernstein implies conditional failure probability <=beta at row threshold (1+delta)y. Delete actual retained centers for failed rows, write A actual repaired support, r=rho(A), k=|A|, d=E(T0-r), d_R=E sum_{z deleted from S0}rho_z R_z. Both <=2beta, and actual rows on A have raw mass <=(1+delta)y.

For the TOTAL mass (not an atom/open row), the variance bound with the actual mass D is
    Var(T0) <= sum_i a lambda_i (sum_{F_i}m/h^0)^2
            <= J0 W a D.                                    (135.3)
This is the bounded differences martingale variance for independent activations, not independent surviving labels.

Original expected entropy is exactly sum_i -log(1-a lambda_i) m(F_i)<=aD/(1-a). Choose one actual saturated packet through each x for each rank. Since real deletions meet this packet in weight at least 1-exp(-g_i^w(x)), fractional occupancy gives
    sum_{i:x outside F_i,g_i^w(x)>h} lambda_i <= (1-e^-h)^-1.
On retention of x all other activation bits are independent; the probability that at least one of these blockers is active is >=a Ctheta times this sum for h>=theta, by the first two Bonferroni terms. Integrate h from theta to L. The actual surviving maximum packet weight through x is at most exp(-max_i min(L,g_i^w(x))) over active blockers. Upgrading each retained price by dividing by its actual maximum retained packet price through x is feasible: for any retained packet J the denominators at every member are >=w(J). Denote its total raw two-rank log gain G_rho. After row deletions, at most 2L per unit deleted raw mass can be lost from the clipped lower bound, so
    E G_rho >= a Ctheta T-4 beta L.                         (135.4)
All packet identities and weights are original; no sum of incompatible deterministic gains.

## 3. New cardinality credit, including random total and radius cap

For both full and proper outcomes use the valid (weakened) comparison S<=eta+c log k. With stationarity, for r>0,
    G_rho+c r log(n/k)
      <= s sum_A rho log(rho/m)-xi sum_A rho(R-1)
         -s r log r+xi r log(Y(rho_A/r)/y).
Changing prior is only the actual normalized raw survivor measure, not a local replacement optimizer. For r=0 all terms, including r log(n/k), are defined as zero. Because Y is capped, we MUST allow
    Y(rho_A/r)/y <= max((1+delta)/r,1).
Thus the last two terms are <= -t r log r+xi r log(1+delta)+xi r log_+ r. The last extra term is bounded in expectation by xi W sqrt(Var(T0)): r<=T0<=W and r log_+ r<=W(T0-1)_+. Using -r log r<=1-r, unbiased mass and active field, and nonnegative raw entropy, obtain
    E G_rho+c E[r log(n/k)]
      <= s aD/(1-a)+s d+xi d_R
                  +xi log(1+delta)+xi W sqrt(J0 W a D).     (135.5)

The physical cardinal loss U has mean between a(1-a/2)N and aN by first and second union terms at EACH actual label (its total occupancy<=1). Since 0<=U<=1, E U^2<=aN. In particular
    E(T0 U) >= E U-sqrt(Var(T0) E U^2)
             >= a(1-a/2)N-a sqrt(J0 W D N).
Since A subset S0, log(n/k)>=1-k/n>=U; the lost raw mass costs at most d in this inequality. Hence the genuine cardinal credit, including its correlation with raw mass, satisfies
    E[r log(n/k)] >= a(1-a/2)N-a sqrt(J0 W D N)-d.           (135.6)
This is not E r times log of expected cardinality. Insert (135.6) and (135.4) in (135.5), then d,d_R<=2beta and divide by a. This proves (135.1). For (135.2), bound the linear term in (135.1) by sum_i lambda_i sum_{z in F_i}f_z and all remaining errors by E. Finite packing-cover LP duality applied to positive excess of Ctheta G_F-f(F) gives one tariff h, since fractional occupancy is the primal packing constraint. It handles ALL overlapping small actual stocks on this same owner.

## 4. Effective small exponent in the selectable diagonal

Write Bcount=|{z:m_z<(c/s-gamma)/n}| with 0<gamma<c/s. Exact algebra gives
    sum_z [s m_z-c/n]_+
      = eps+sum_z[c/n-s m_z]_+
      <= eps+s gamma+c Bcount/n.                           (135.7)
Dot2 R57 proves Bcount<=C(xi p/(s gamma^2))^2 log(2n)+16/gamma (arbitrary fixed gamma in its range), using actual fixed-cardinality deletions, and log n>log2/(eps+xi). For each fixed cap p0 and s in R57's selectable diagonal, one may take xi sufficiently small, eps=xi^2, gamma=eps^2/s, c=s-eps; then eps/xi times log(2/rho_H(a0/10)) tends to zero, s gamma=o(eps), c Bcount/n=o(eps), and the R57 cap proof works with this smaller gamma (the displayed exception bound is only polynomial in xi^-1 times log n; the lower bound on n beats it). Select the diagonal slowly as p0 grows with s log p0 ->0. No upper bound on log n is claimed or needed.

For any microscopically small blockers b<=n^-kappa with fixed kappa>0 and theta>=n^-o(1), L<=n^o(1), p<=n^o(1), let
    a=(eps/4) min(eps/s,1-e^-theta),
    delta=sqrt(32 J0 p log(1/J0)), beta=J0^2.
In the above diagonal all parameter inverses independent of atom age, including 1/eps, can be taken n^o(1). The prescribed theta may also depend on n within its bound. Hence 1/a=n^o(1), Ctheta=1-O(eps), the stated radius conditions hold, and E=n^(-kappa/2+o(1)). The total f-price is <=eps+s gamma+c Bcount/n+s a/(1-a)+c a/2=(1+o(1))eps. Consequently for every overlapping family
    T <= (1+o(1)) eps + n^(-kappa/2+o(1)).                 (135.8)
This is a global tariff bound; it is NOT the pointwise claim T<=eps D if the family selects heavy atoms. The physical pointwise tariff (135.2) is the correct replacement. It removes the original s coefficient for a whole family without paying a separate nearuniformity charge per blocker.

## 5. Same-record odds-shadow consequence on the NEW owner

In Dot2 R54.O / Dot3 R133.5, take one actual law Q on required-sign pairs (x,y) with x marginal <=D_Q m. Given this SAME y, sample one actual old saturated consumed-rank packet J conditional on y in J; x cannot belong to it. Put q_z=m_z/w_z. The real blocker is F_y(J)=J intersect {q_z<=L_o q_y}; theta=tau/4,L=tau, 0<tau<=1. For h_j=2^-j, dyadic bands h_j/2<q_y<=h_j, let F_j(J)=J intersect {q_z<=L_o h_j}. For a fixed physical z the family indexed by j,J with coefficient Pi(J)/(2L_o h_j) has occupancy
    q_z/(2L_o) sum_{j:h_j>=q_z/L_o} 1/h_j <=1.
The band conditional density <=2Pi(J)/h_j is taken BEFORE dropping the real y-in-J restriction; the x marginal bound then gives (as in R133)
    Pr[g^u_Fy(x)+g^v_Fy(x)>tau] <= (8 D_Q L_o/tau) T.
Here T is the actual above fractional family. All F_j have mass <=K^-1 M^(1-eps) because R57 singleton floor w_z>=K m_z^eps, all old saturated packets have weight 1, and M=max m_z. On the selectable diagonal R57's explicit atom upper and K lower give M<=n^(-1+o(1)), K>=n^-o(1). Therefore b=n^(-1+o(1)), J0=n^(-1+o(1)), and (135.8) gives the sharper actual same-record bound, provided tau>=n^-o(1),
    Pr[bad] <= (8 D_Q L_o/tau)[(1+o(1)) eps+n^(-1/2+o(1))]. (135.9)
The proof takes place entirely on the newly selected owner, with BOTH old original price laws on that owner. This can be substantially stronger than the R133 s coefficient when eps/s is tiny. The explicit form (135.1) is usable without the diagonal asymptotics. Bad mass is still uncontrolled for extreme D_Q or tau. Neither this bound nor cap normalization guarantees a fixed-bank native return: a near-unit packet may be almost entirely outside its designated bank, and conditional donor information can grow with log n.

## 6. Audit / exact remaining gap

Rechecked Dot2 R57 cardinality penalty and original prior stationarity, not silently importing the old eta bound. The new fee is paid on cardinality of actual physical labels, even if raw total exceeds 1; covariance controlled by the weighted total mass martingale. Capped Y contributes the extra xi W sqrt(J0 W a D), which cannot be dropped. R57 exceptional count controls the total excess tariff, not the price of an individual heavy label. 300 finite overlapping mask fixtures, 1800 exact enumeration checks of unbiasedness, union-count mean, total-mass variance, cardinal-credit Cauchy bound and entropy upper; zero failures. These are finite arithmetic checks, not existence of a hypothetical hard optimizer or independent worker/Lean verification.

**First open implication:** even on the selectable capped nearuniform owner, derive a true required-sign native law of sufficient mass on the specified cofibers under high conditional information, or a strict original penalized-score improvement. The stronger averaged blocker veto does not localize packets or bound the joint conditional density, and cannot alone discharge the R62 atom-power gate. Narrow-role width OPEN; no general EH claim.
