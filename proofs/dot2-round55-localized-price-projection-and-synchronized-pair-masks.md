# R55 — Localized price-projection entropy and actual synchronized matched-pair masks

**PROVEN.** Full original optimizer. Derived independently by coordinator and survival worker. Unlike scalar survival, gives actual simultaneous rooted packet laws under a single physical mask, with actual original weak record dominated. Not a full native-cap law.

## Exact true price gain as projection onto old weighted packet incidences
Fix any actual retained A, q a probability positive on A, and one original old price w (stable or clique). Let K_w(A) be convex hull of vectors a_I=w_z 1{z∈I}, I a genuine w-homogeneous packet of G[A], allow the empty packet. All have total≤1. Then
 Γ_w(q,A)=max_{w' feasible on actual A} E_q log(w'_z/w_z)
          =min_{k∈K_w(A)} sum_{z∈A} q_z log(q_z/k_z).       (55.P)
The right is KL against a subprobability, nonnegative. Proof: singleton mixtures give finite minimum k positive on q-support. Directional derivative against each k'∈K gives Σ q_z k'_z/k_z≤1. Thus trial w'_z=w_z q_z/k_z is feasible for every actual packet. Conversely any feasible trial multiplier a gives Σ k_z a_z≤1; Jensen yields E_q log a≤D(q||k). Exact optimizing k is realized by a law P on true packets and k_z=w_z P(z∈I). In particular E_P[1−w(I)] =1−Σ k≤Γ_w, by log-sum and 1−e^-Γ≤Γ. No new price is transferred to a different owner. This is equivalent to the local log-price convex dual; its use with a shared raw mask and localized deficits below is the new step.

## Original simultaneous score ledger with physical cells
Use same hard full optimizer as R54: m,u,v,s,xi,eta>0,t=s+xi,p, and actual active R. Let B⊂V have mass d, partition B into disjoint nonempty actual cells, each of mass at most b0. Choose one independent Bernoulli theta bit per CELL; retain all its real labels or none. Outside B stays. Put rho_z=m_z/theta on retained B, m_z outside, zero on deleted. E rho=m. Write b=b0/theta. If 0<delta≤1, b≤delta/(2p), beta=exp(-delta²/(16pb)), then actual original row (and atom) conditional on its own cell retention has mean increase ≤b; remaining independent cell contributions have variance sum≤b/p. Bernstein gives failure probability≤beta at cap (1+delta)/p. Drop actually retained centers failing either row; call surviving physical support A, r=rho(A), q=rho|A/r when r>0. E raw deletion mass and E raw active deletion mass are each ≤2beta. Actual normalized radius ≤(1+delta)/(pr). Using BOTH actual price trials from 55.P under the same q, not separate priors, the score algebra is
 r(Γ_u+Γ_v)+eta r 1{A proper} ≤ s sum_A rho log(rho/m)−xi sum_A rho(R−1)−t r log r+xi r log(1+delta).
For r=0 set all gains zero. Unbiasedness, raw multipliers≥1 and −r log r≤1−r for all r≥0 give
 M:=E[r(Γ_u+Γ_v)] ≤ s d log(1/theta)+2beta t+xi log(1+delta).
Dropping eta only weakens the bound. Denote the explicit right side M0.

## Localized same-root supply
Select minimizing packet law P_w for each sign within this literal A. Let bar_rho^w=r k^w, with k^w as in 55.P, and use generalized KL
 D_I(rho|A||bar_rho^w)=sum_A rho log(rho/bar_rho^w)−r+sum_A bar_rho^w ≤rΓ_w.
For a≥b>0, a log(a/b)−a+b≥(a−b)^2/(2a); follows by integration or scalar differentiation. Thus for any actual stock T⊂A,
 sum_T (rho_z−bar_rho^w_z)_+≤sqrt(2 rho(T) r Γ_w).
Take gamma_z=min(rho_z,bar_rho^u_z,bar_rho^v_z) on real B∩A. Sum both signs with Cauchy, then average the SAME mask:
 E sum_{B∩A} gamma_z≥d−2beta−2sqrt(d M0).                (55.L)
To realize it, choose one real z with submass gamma_z, sample actual P_u packet conditioned containing z and actual P_v packet conditioned containing that same z. Their unrooted marginals at this mask are dominated by rP_w because for each I, Σ_{z∈I}gamma_z/P_w(z∈I)≤r w(I)≤r. Distinct signs meet exactly at z if they meet elsewhere they would give contradictory bits; here both contain z. Aggregate root marginal ≤m by unbiasedness. Since E_P_w[1−w(I)]≤Γ_w, dropping roots for which either selected packet has weight <1−kappa loses at most M0/kappa. This is simultaneous true same-root nearunit rank survival through original labels on B, with one full score debit and no separate support optimization transfer. Packets may include exterior A\\B. Restricting them to B yields only their actual restricted rank, not the nearunit guarantee.

## Matched two-bank law after one synchronized mask
Let X,Y disjoint prescribed real banks. Suppose the ORIGINAL actual required-sign weak probability Q is supported on an injective physical matching of records i=(x_i,y_i) (within-shore bits unrestricted), Q_i≤D min(m_x,m_y). Set B to the union of actual matched endpoints, d=m(B). Choose cells precisely these actual pairs (b0≤2 max atom). Use the same Bernoulli theta bit for both endpoints. Raw record mass Q_i/theta on retained pairs has expectation Q_i. Row repair loses at most 4beta in aggregate raw record mass: conditional on its pair surviving, each actual endpoint has at most two row failures of probability beta. On records remaining after real cleanup throttle the raw record by
 min(1, bar_rho^u_x/rho_x,bar_rho^v_x/rho_x,
        bar_rho^u_y/rho_y,bar_rho^v_y/rho_y).
This is a truthfully shared law on the actual same physical x,y. Loss at most D times the sum of the four positive deficits over pair endpoints; injectivity lets one sum these as the two vertex-rank deficits on B. Hence expected record mass ≥1−4beta−2D sqrt(d M0).
Choose four actual conditional packets through the same retained pair, as above (two through x and two through y). Each of the four unrooted packet marginals at this mask is dominated by D r P_w: the real root coordinate has weight ≤D bar_rho^w and is injective within its role. Dropping every record where one or more of the four actual old packet weights is <1−kappa loses at most 2D M0/kappa. Thus
  g ≥ [1−4beta−2D sqrt(d M0)−2D M0/kappa]_+.           (55.M)
After integrating the mask this is a genuine sublaw dominated by the ORIGINAL Q on the actual original pairs, and its packet witnesses are all inside that SAME physically thinned owner. No independent y resampling; no invented cross bits among the packet labels. The law may still exceed the target pair native or atom cap because the supplied ORIGINAL weak pair can itself exceed it.

## Quantitative hard window
theta=exp(−c/s) and b0≤2a, a hard maximum atom ≤p^{−(1−o(1))/s}. For fixed c>0 and p→∞, b≤a^{1−o(1)}. For example delta=sqrt(32 b p log(1/b)) eventually in (0,1] and beta=b². M0=c d+o(d) for d polynomially broad. Formula 55.L gives genuine relative root mass 1−2sqrt(c)−o(1) even for extreme mask e^{-c/s}; taking kappa fixed yields nearunit witnesses on the same retained owner. Formula 55.M is useful when D d sqrt(c) and D d c/kappa are small, or by retaining exact M0. For unbounded D, choose c according to these inequalities, but the mask may cease to be exponentially thin. No uniform D or comparable-grade inference. Extension to noninjective Q requires a genuine co-retention mechanism preserving input law and unary domination, not separate independent masks.

## First unpaid implication
Nearunit packets are nearunit on the same repaired owner, not necessarily within prescribed X,Y. The exact score projection and genuine record recovery (including both ranks on each endpoint) make it possible to measure exterior placement rather than just promise separate rank floors. They do NOT convert an input high-information weak pair into a full capped law. Neither a real matching with four packet witnesses nor a high surviving rank under one mask is a direct native capacity theorem.
