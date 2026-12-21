# Round 36 — physical nearfull receiver synchronization from full optimization

PROVEN by MAX variational worker; root checked the original prior and actual row interpretation. This is a joint transport consequence of the full proper-support row-price dual, not an independent assumed marginal.

Let T be any real proper nearfull support, delta=mu(T^c), h=pi(T^c). Use RP1 at k=p, in the working sparse sign and unchanged original weights (ell=0). Set P_i=p theta_i, Q_i=p q_T(i), with Q=0 off T. Since mu has true sparse row and singleton cap 1/p, E_mu Q<=1 and E_mu P=1. The dual gives
    E_mu 1_T exp[(P-Q)/lambda] <= exp(-eta/s)<=1,
and E_mu 1_T(P-Q)>=-h. Use exp(z)>=1+z+(z_+)²/2 for all real z:
    E_mu 1_T (P-Q)_+² <= 2lambda² delta+2lambda h.
Hence, by Cauchy and the same mean bound,
    ||mu Q-pi||_1 <=2 sqrt(2lambda² delta+2lambda h)+2h. (AR1)
From AM3, h<= (t/xi) delta(1+log(1/delta)), so every fixed polynomially small removed actual stock gives polynomially small error in (AR1).

Write q_T as a probability mixture of actual open-row indicators on T and singletons. Its open part gives the literal physical edge measure
    Gamma_T(z,x)=p a_z m_x 1_{x in N(z) cap T},
where a_z is the coefficient of that actual row in the mixture. The omitted singleton contribution has mass <=p M. Its receiver marginal is thus within the error of (AR1)+pM of the SAME original active prior pi, not a local normalized law. Trimming pointwise receiver excess gives an actual sublaw with second marginal <=pi and mass 1-o(1) with the displayed polynomial error.

For any fixed family of true nearfull supports T_i, take the pointwise minimum of these actual receiver submarginals. Its mass is >=1-sum_i errors. Normalize the actual conditional row-center kernels at each shared receiver (mark failures, no separate receiver choice). This yields a real joint law on one common x and actual centers z_i in T_i, each z_i~x, with the exact common receiver subprior on all arms. The nearfull scopes may encode a fixed number of genuine negative guard exclusions.

Important boundary: the row-center marginal need not be dominated by mu; T_i are nearfull, not particular narrow 10,11,01 physical source wings. Overlapping T_i need not provide distinct centers, and arbitrary extra signs are unproved. Distinct disjoint source domains, when available under the actual comparisons, enforce distinct labels, but several nearfull domains themselves cannot be assumed disjoint. This replaces narrow-foreign-source coupling by a proven common receiver in the legitimate nearfull row setting; the missing step is forcing the actual centers into the prescribed thin wings with viable joint width.

## Distinct centers without requiring disjoint nearfull domains (AR2)

For any fitted open-row mixture sample L independent actual centers (a dummy for discarded singleton mass). The empirical open-row function qhat has
    E ||p mu(qhat-q_open)||_1 <= p sqrt(E_mu q_open/L)<=sqrt(p/L)
by coordinate variance and Jensen, since E_mu q_open<=1/p. Fix one actual multiset achieving this bound. Its physical center panel has total old mass <=L M. For L=ceil(p^(1+2A)), discrepancy <=p^-A and panel mass p^-omega.

Before fitting the next nearfull support, exclude ALL labels of the previous center panels from it. For fixed or polynomially many panels this is still a superpolynomially small extra old-mass exclusion; repeat AR1 and empirical approximation. The finitely many actual panels are disjoint by construction. Pull back all receiver sublaws to the pointwise minimum with the SAME original pi, and sample one true center conditionally from each panel at that same x. The centers are now physically distinct with all requested negative guard exclusions encoded by their supports. Total loss at most sum of AR1 errors+pM+p^-A per arm. This works even when the initial nearfull support domains overlap; no upper bound on the center density relative to mu, or foreign donor bits, is manufactured.

A required second positive connection of one donor to a different receiver would need a true pair law, not its unary row fit; e.g. four receivers indexed by two bits with panel A grouped by first bit and B by second bit have identical unary receiver priors but no distinct pair sharing a center in both panels. AR2 cannot force an actual center into a prescribed polynomially small positive wing.
