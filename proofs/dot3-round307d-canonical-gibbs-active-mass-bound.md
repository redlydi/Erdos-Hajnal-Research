# R307d — original Gibbs prior gives an exact active-row exponential moment bound

**PROVEN.** A further full-R35 necessary restriction, distinct from fixed-prior first-order comparisons. It controls the actual active-row tilt and not, by itself, the original age-stock distribution.

Let t_i=u_i v_i>0 be actual old products, and let T be any nonempty proper induced support. Put Z_T=sum_{i in T} t_i^{1/s}, and let g_T(i)=t_i^{1/s}/Z_T be the actual probability on that support. This is a trial prior in the full proper-support comparison, NOT a new owner or renormalization of old weights. Old u,v are feasible on T. Direct entropy identity gives
    s H(g_T)+E_{g_T}log t_i = s log Z_T.
Hence true proper-score nonpositivity implies
    Z_T <= y_T(g_T)^(xi/s) <=1.                             (307d.1)

Moreover old singleton floors give Z_T>=K^(1/s)m(T). Consequently this particular actual Gibbs prior has
    y_T(g_T)>=K^(1/xi) m(T)^(s/xi)
             = e^-1 p^-1 m(T)^(s/xi).
Thus it cannot evade the original degree/radius lower bound merely by using the old price exponential reference.

On the full actual carrier, remove a smallest t_i label in (307d.1). R307b's true saturated stable packet bound u_i<=2/p and v_i<=1 then gives
    Z_V <=1+min_i t_i^(1/s) <=1+(2/p)^(1/s).
Substitute the exact original R35 Euler equation from §1:
    Z_V = exp((eta-xi log p)/s) E_m exp[(xi/s)(p theta_i-1)].
Therefore
    E_m exp[(xi/s)(p theta_i-1)]
       <= p^(xi/s) exp(-eta/s) [1+(2/p)^(1/s)].             (307d.2)
This uses true global proper-score comparisons for all priors, not just small atom assumptions. For any z>=0 it gives the explicit Markov bound on actual m-mass of the set p theta_i-1>=z by multiplying the right side by exp(-xi z/s).

A complementary restriction on the same active-row probability pi_i=p m_i theta_i follows by using the actual conditional prior m_T on an arbitrary proper T of mass w. Directly averaging the exact original Euler and using proper-score nonpositivity yields
    pi(T)/w <= 1-eta/xi + (s/xi)log(1/w) + log(p y_T(m_T))
            <= 1-eta/xi + (s/xi)log(1/w)
                         + min{log p, log(1/w)}.            (307d.3)
The last step uses y_T(m_T)<=min{1,1/(p w)}, from the true sparse-row and atom bound. This is on the SAME original active mixture and actual physical subset.

These comparisons restrict the old active-row tilt in a genuine full original owner. They do not prove a lower bound for eta, or an age concentration theorem: the Euler relation can still allow extremely ancient original atoms with suitable tiny t_i, and the tilt depends on theta rather than age alone. The raw full-owner all-face and two-bank NRW gaps remain as in R307/R307c. The independent real Astra 6.2 MAX lane derived the canonical Gibbs and active mass inequalities; coordinator checked actual feasibility, entropy identity, full-support deletion, and exponential substitution. No new Lean formalization asserted.
