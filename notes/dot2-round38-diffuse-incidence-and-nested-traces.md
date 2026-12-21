# Round 38 — ordinary-fiber repair and original-rank nested-trace entropy

PROVEN conditional on displayed physical interfaces. No claim that these interfaces can always be extracted.

## 1. Diffuse private incidences remove atom-relative guard error

Original full owner, same u,mu,nu, t. Fix real b, actual marker probability tau on A outside D, canonical P_a=D∩N(a)\N(b), Q_a=D∩N(a)∩N(b), R_a=D∩N(b)\N(a). Put n(x,F)=sum_{y∈F∩N(x)}m_y/u_y. For W⊂D\N(b) disjoint from A, suppose "bad at x" denotes a marker a with x~a or min(1,n(x,Q_a)),min(1,n(x,R_a)) not both >=h (0<h≤1). Set
    e=∫_W tau(Bad_x) dmu(x).
For any real private donor stock Z⊂D\N(b) where each z satisfies tau(N(z))>=r>0, write W'=W\Z\{x:tau(Bad_x)>r/2}, v=mu(Z)>0. Then
    mu(W')>=mu(W)-v-2e/r,
    E_tau J(a,b) >= (r h²/2)∫_{W'}min(1,n(x,Z)) dmu(x).    (FI)
Proof. For every retained x∈W' and actual z∈Z∩N(x), tau{a:z~a, a∉Bad_x}>=r/2. For each x clip the actual neighbor measure m_z/u_z on Z to total min(1,n(x,Z)), using a common scalar. For any good a its mass on z seeing a is at most min(1,n(x,P_a)); the remaining two factors at that actual x are >=h and x really misses both markers. Integrate first in a then z and x. This is a true joint Fubini inequality, not multiplication of independent marker and apex marginals. No mu(E_a)<=u_a estimate required.

Quantitative original-rank application: let W' have old width >=w0>0 constant. Take A0=nu(W')>0. We may spend an arbitrarily small FIXED mu mass 4c by deleting rows with n(x,Z)>v/4, provided ∫_{W'}min(1,n(x,Z))<c v (v≤1). AM loss at most F(4c)=4c(1+log(1/(4c))). Let W'' remaining. Its true old stable rank >=nu(W'')^t. Suppose the old packet on Z with weighted inclusions b_Z mu_Z has income b_Z and satisfies
    (3/4)b_Z+(A0-F(4c))^t>1.
Combine packet with one actual old max stable in W'', disjoint from Z. Deleting the cheaper real conflict endpoints costs <=b_Z/4 times the weight of the W'' witness (use n(x,Z)≤v/4). Hence 1≥(3/4)b_Z+alpha(W''), contradiction. Therefore
    E_tau J >= r h² c v/2
under the displayed income/width condition. E.g. if mu(W')≥.7, AM gives nu(W')≥.7+.3log(.3)>.338; for small enough c the deficit 1-(A0-F(4c))^t≤1.2t eventually, so b_Z≥2t suffices. For arbitrary fixed W' width the bound uses actual deficit, not .7.

At the hard scale, if v=p^-o and t log 1/v bounded, AM supplies a constant old packet income on Z using nu>=s/t mu and the price-quantile result. Thus a genuine broad ordinary multiplicity stock is sufficient. Its existence is not automatic: ∫_{D\N(b)}tau(N(z)) dmu(z)=E_tau mu(P_a), so polynomial scalar average of private width is exactly equivalent (up to fixed powers) to existence of polynomial r and polynomial-width such Z. The atom-thin case can lack this scalar average; LR/SM gives priced incidence, not ordinary fiber mass. In particular reserve flow with denominator max(u_i,u_x) alone cannot be substituted for tau(N(z)).

## 2. A global trace entropy certificate on one true pin

Fix actual common donor q0∈D, finite actual marker panels A0⊂A∩N(q0), B0⊂B∩N(q0), sizes kA,kB, and real Y⊂D∩N(q0) all of whose labels miss at least one marker on each side. Suppose no canonical three-wing apex for any tested cross pair. For each x∈Y, each eligible marker z (x misses z) has real trace S_z(x)=D∩N(x)∩N(z), containing q0. Cross-side eligible traces must be nested by literal inclusion: if neither contains the other, q0, one element of each difference, and x form the required canonical record. Pick z(x) among all eligible markers maximizing mu(S_z(x)), with fixed tie order. Then for fixed z its class Y_z={x:z(x)=z} partitions by the full OPPOSITE-bank sampled neighbor code into truly anticomplete cells. Proof: if x,x'∈Y_z are neighbors, but some opposite marker a sees x' and misses x, then a eligible at x, S_a(x)⊂S_z(x) by choice of z and nesting. But x'∈S_a(x) and x' not~z since it too selected z: contradiction. Reverse x,x' to get equal codes.

For each z exact anticomplete factorization contributes (1-s)H(code|z) to Delta(Y_z,mu_Yz), with remaining cell intrinsic surpluses nonnegative (proper support). The mixture inequality from concavity of D and H(mu_Y)=H(Z)+sum_z weight H(mu_Yz) yields
    (1-s)H(code|Z) <= Delta(Y,mu_Y)+s H(Z).
Old proper score via KKT gives
    Delta(Y,mu_Y)<=s log(1/mu(Y))+xi(1+log p)−eta−xi pi(Y)/mu(Y),
using feasibility of old weights on Y. Consequently
    (1-s)H(code|Z)
        <= s log(1/mu(Y))+xi(1+log p)−eta−xi pi(Y)/mu(Y)
                                   +s log(kA+kB).          (NE)
All terms involve one actual physical Y, all tested marker signs on the same labels; no independent history normalization.

For random panel sampling of k markers from either original prior, a pair (x,x') with original opposite-bank trace distance ≥delta has equal sampled code with probability ≤exp(−k delta). Average over mu_Y×mu_Y, choose one history with both bankwise bad pair masses ≤2exp(−k delta) (sum expectations). In that history apply NE. At least one real selector/code cell has relative mass ≥(kA+kB)^−1 exp(−Hbar), Hbar=RHS/(1−s), since joint entropy H(Z,code)≤log(kA+kB)+Hbar. When all widths and panel counts are fixed powers, Hbar=o(log p) and cell width polynomial. For k≥C p^K log p, delta=p^-K, take C above twice width exponent (computed using panel counts and Hbar); the bad pair rate is then negligible relative to that cell squared. A true representative x0 of the cell and all but negligible-relative many x in it have original-bank trace distance <delta, by Fubini/Markov. This is uniform in pair measure, not pointwise for all markers. No inference that different selector cells are anticomplete, no claim of external apex, and no small-but-nonzero J extension without additional priced error bookkeeping.

## 3. Robust planted cone: small original J gives weighted trace structure

Use original conditional planting q0 and independent marker panels of counts k_A,k_B≤p^K GIVEN SAME q0. For a,b and x seeing q0, x∈D and negative to a,b let T_ab=min(1,n(x,P_ab))min(1,n(x,R_ab)). For any tau0>0,
    E_{q0,panel}∫ sum_{a,b slots} 1_{eligible x} T_ab dmu
       <= k_A k_B p^{2h}[tau0+p^beta tau0^−1 E_R J].       (RCone)
Proof split pairs by mu_D'(Q_ab)<tau0. Their planting mass≤p^{2h}tau0 via (4), integral≤1. For remaining pairs R(a,b)≥tau0 mu_A(a)mu_B(b) since positive fibers denominators≤1. The conditional plant density ≤p^{2h} mu_D' times product; integrating its event q0~x gives ≤p^{beta+2h} mu_A mu_B min(1,n(x,Q_ab)), since mu≤sigma. Multiply T_ab and sum, giving the second term. If E_R J superpoly small, fix tau0 and thresholds as sufficiently small fixed inverse powers to make all bad rows T_ab>eps² have polynomially negligible old mass (Markov on true conditional panel histories; discard histories whose actual row mass exceeds tolerance). Need choose histories where actual Y width and both eligible sides persist; no uniform pin existence inferred.

For a surviving x seeing q0 and missing some marker each side, choose eligible z maximizing **uncapped** weighted degree n(x,N(z)∩D). Then every opposite eligible c has n(x,c+ z−)≤eps (difference of exclusive moments follows order and T_ab≤eps²; eps<1). Within actual class X_z, any cross edge xx' joining DIFFERENT opposite-panel codes can be oriented so tail x sees x' with some opposite marker c missed by x but seen by x'; both miss z. Summing outgoing weighted mass m_{x'}/u_{x'} over all such *actual* edges gives ≤k eps, k=k_A+k_B. No reverse of an unsymmetrized weight bound claimed.

Group whole opposite codes into bins of polynomial width at least w0=p^-D, keeping every heavy code separate; discard final small bin <w0. For each bin use original old stable packet with common lower income b=p^-o by old floors/LR (reduce packets to common inclusion b mu_bin if needed). Independent actual packets; remove cheaper endpoints of each cross-conflict at most once (sum is an upper bound). Oriented pair-cap inequality: expected total deletion ≤k eps mu(X_z)/w0², using 1/max(u_x,u_y)≤1/u_y in actual outgoing direction. Hence number of bins≤(1+k eps mu(X_z)/w0²)/b=p^o for eps sufficiently small fixed power. At most p^o heavy codes and total light-code mass ≤(2 #bins+1)w0. This forces a literal opposite-panel code capturing ≥mu(X_z)/p^delta1 for any fixed delta1>0 when X_z pwide, otherwise one could group ≍p^delta1 bins with p^{−o} income. A random panel yields near-uniformity to original marker law in pair measure as §2. Not uniform across all untested markers or selector classes.

Stronger all-price entropy statement. On actual T equal union of the bins, pi_i=mu_T(C_i), all widths≥w0. Let U any stable-feasible price on T. For each bin take LOCAL optimal stable packet and thin its inclusion probability to lambda_i(x)=min(mu_i(x)/u_x^i, mu_i(x)/(delta0 u_x)), fixed 0<delta0<1. Jensen loss in log payment ≤delta0 because E_mu_i(u/u^i)≤1 by original feasibility evaluated on true local matched packets, and log_+(delta0 u/u^i)≤delta0 u/u^i. Conditional on included x, other bins independent and probability an OUTGOING conflict survives ≤e*=k eps/(delta0 w0). Delete all conflict tails, truly stable. Therefore sum_i A_i≤1/(1−e*), A_i=sum_{x∈C_i} U_x lambda_i(x). Jensen gives log A_i≥E_mu_i log U + D_st(C_i)−delta0. Weighted log-sum and clique restriction now give
    Delta(T,mu_T) >= (1−s)H(pi)+sum_i pi_i Delta(C_i,mu_i)
                                           −delta0+log(1−e*).   (RE)
All errors charged on real edges at the correct endpoint. ILR improves the mandatory interior term to c_H/(2lambda) for pwide bins. Original KKT upper on Delta(T) still allows concentrated opposite codes. Thus robust trace entropy paid as an actual full-price obstruction, but no universal implication that the remaining trace classes have enough entropy or contain the desired private contacts.

## 4. Local ordinary stationary pin law
For any p-wide actual S with old width w and theta=mu_S, a near-stationary true edge law with both marginals ≤theta, deficit ≤p^-B and ordinary pair cap L theta⊗theta exists for fixed B, L=O(p w^-lambda p^{B(1+lambda)}). For any Hall cut of theta masses a,b with excess d=a+b−1≥p^-B, intersection has mass≥d; actual (20) gives edge mass within that intersection >=c p^-1 w^lambda d^{2+lambda}. Thus the cap pays d, other cuts deficiency≤p^-B. Maxflow then symmetrize. Can apply S=D' to choose two neighboring actual labels q0,x of near-original D' marginals; condition markers on that actual q0. Polynomial cap allows RCone expectation transferred to this one channel with both endpoints honestly distributed, not pretending q0 and x independent. Still cannot force all private wings on that sparse neighborhood.
