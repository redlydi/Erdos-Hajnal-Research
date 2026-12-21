# Round 36 — full variational dual in actual rows

PROVEN by MAX variational worker; independently checked against the exact stationarity identity (1) in Astra35. No universal forced violating support has been established.

For a real nonempty proper induced support T, fix feasible positive stable/clique weights a',b', and ell_i=log(a'_i b'_i/(u_i v_i)). In either sign, R_T is the finite set of true open row indicators on T together with singleton atom indicators. Let q range over probability mixtures of these actual rows, extended by zero off T. Since y_T is the minimum over the two sign branches max_{r in R_T} rho dot r, the full original proper-support comparison holds for both branches.

**Theorem (RP).** The comparison at every actual probability rho on T and every feasible price pair is equivalent to the following: for every such pair, both signs, and every k>0, some actual row mixture q_T satisfies
    sum_{i in T} m_i exp[(eta+ell_i+xi p theta_i-xi k q_T(i)
                            +xi log(k/p))/s] <= 1.    (RP1)
In particular at k=p, for every real B subset T of mass w>0, one SAME q_T simultaneously obeys
    xi p E_{mu_B} q_T >= eta+E_{mu_B}ell
                       +xi p E_{mu_B}theta -s log(1/w). (RP2)
This is a finite actual-row routing witness, not a separate choice of q for each B.

Proof. For z>0, -log z=sup_{k>0}(1+log k-k z). Apply this to each sign branch and take sup over rho. For fixed k, the expression is concave in rho and affine in the row mixture, on finite compact simplexes. Finite convex minimax interchanges max rho and min q; the entropy variational formula evaluates the former as
    xi(1+log k)+s log sum_{i in T}(a'_i b'_i)^(1/s) exp(-xi k q_i/s).
Use the true old KKT identity log(u_i v_i)=s log m_i+eta-xi log p+xi(p theta_i-1). This gives (RP1) precisely. Conversely reverse the calculation for every k and both signs. The local normalizers for a',b' are true rank budgets; no edited graph is evaluated. Restrict RP1 to B, use Jensen at mu_B, and take logs to get RP2. For T=V replace eta by zero in both formulas.

For any finite family of real B_j within T, a sufficient strict contradiction is now an ordinary nonnegative separation of the simultaneous RP2 inequalities: choose coefficients c_j>=0 so that
    xi p max_{r in R_T} sum_j c_j E_{mu_Bj} r
      < sum_j c_j[eta+E_{mu_Bj}ell+xi p E_{mu_Bj}theta-s log(1/mu(B_j))].
This tests actual internal row coverage against the active old row law. It can be applied on one common support containing many genuine failures; it must not be used by combining q_T from different supports into one allegedly common center.

## Additional consequences of AM

Let nu=(s mu+xi pi)/t from the main Round36 proof. The upper envelope nu(E)<=F(mu(E)) with F(w)=w(1-log w) applied to E^c yields the universal lower transfer
    nu(E)>=w+(1-w)log(1-w)>=w²/2.
By layer-cake and Jensen, for any real 0<=f<=1,
    (E_mu f)^2/2 <= E_nu f <= F(E_mu f).
This applies to a whole genuine joint-contact integrand at fixed guards, not independent arm marginal probabilities. The sparse row bound transfers as nu(N(x))<=(1+log p)/p, and polynomial excluded stocks remain polynomially excluded at nu.

Under sigma<=A nu, the simultaneous old rank floors in AM yield alpha(S),omega(S)>=A^-t sigma(S)^t for all real S (including V). The standard price-quantile proof gives actual old stable and clique packets each with exact weighted inclusion (1-t)A^-t sigma. In particular at the ORIGINAL active row prior pi<=t/xi nu this income is (1-t)(xi/t)^t ->1, despite arbitrary atomic heterogeneity. This does not imply the old marker wing priors are pi-broad, or that separate packets share their physical witness.

In the high-income residual with b_H>=64t, H>=1 and alpha(S)<=Ct, AM gives
    nu(S)<=e^(-eta/t)(Ct)^(1/t),
    p (Ct)^(1/t)<= [(C/64)(1-s)e^-xi]^(1/t) p^(-(H-1)s/t).
For C<64 the right tends to zero. A fractional cover of positive nu mass by O(p) such actual low-rank trims is impossible (weighted union bound). The active rows themselves are genuine: theta is a mixture of active open rows (atoms not active eventually by M<<1/p); p mu restricted to each such row is a probability, and pi is the mixture of these true probabilities. If a geometric argument produces a constant fraction of their physical mass covered by a family of O(p) trims of this size, it yields a strict original contradiction. No current argument proves the needed coverage. Neither this nor RP1 is assumed to imply arbitrary marked three-way composition.
