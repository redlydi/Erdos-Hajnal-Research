# R252b — exact ceiling of every integrated layer price on the full original matched owner

**PROVED limitation, not an EH obstruction.** Independent real GPT-6.2 Astra MAX audit found this after R252 was saved. Parent ea5fb61ee50333da0aa1db8ae4eb749d780dea0e. It applies to the actual FULL R35 matched optimizer, unlike R252 §4's diagnostic.

Use the actual old matched packet law I_w for either w=u,v, so w_x Pr(x in I_w)=m_x. Let U,E,z,g,S(t),b_t,a,D be as in R252. Each b_t is any feasible unit compatible price on actual S(t); extend it by zero to the original V. This is feasible because the intersection of any actual compatible set with S(t) is compatible. Define

    Psi_w(S)=max_{b feasible on actual S} sum_{x in S} m_x b_x/w_x.

Then

    Psi_w(S) <= Pr(I_w intersects S) <= 1

for the ORIGINAL matched packet law: every feasible b has sum in a sampled I_w <=1 if I_w meets S and 0 otherwise; take expectation, using the exact old matching law. Thus by finite Fubini

    sum_{x in U} m_x a_x/w_x
       <= integral_0^{max g} Psi_w(S(t)) dt
       <= max g.

This is true in the full hard optimizer even at arbitrary ancient scales, for any feasible choices of b_t, not just the normalized old weight. For the robust positive blend w^lambda=(1-lambda)w+lambda(w+a-D)_+, we have w^lambda<=w+lambda a since D>=0; therefore log(w^lambda/w)<=lambda a/w. For the unblended no-conflict case take lambda=1. Summing BOTH signs and dividing by z,

    E_{m_U} log(u^lambda/u)+E_{m_U} log(v^lambda/v)
      <= z^{-1} sum_{w=u,v} lambda_w integral Psi_w(S_w(t)) dt
      <= z^{-1}(lambda_u max g_u+lambda_v max g_v).     (252b.1)

## Stronger ceiling: every one-replacement price, and exact LP

Let Delta be ANY signed augmentation on U with positive final prices, satisfying the actual one-replacement bound

    sum_{x in I} Delta_x <= f(I)=max_{x in I} g_x

for every real compatible I subset U (empty maximum zero). Downward closure implies Delta_+(I)=Delta(I intersect {Delta>0})<=f(I), hence

    sum_U m_x log_+(1+Delta_x/w_x)
        <= sum_U (m_x/w_x) Delta_+(x)
        <= E_{old I_w} max_{x in I_w intersect U} g_x.

The last step is the same exact matched incidence identity. The upper bound can be minimized over ALL old matched packet laws. For a test with up to k simultaneously budgeted physical replacements, replace f(I) by the sum of its k largest nonnegative gains, yielding the corresponding top-k bound. This neither asserts every feasible perturbation has this restriction nor bounds a genuinely coalitional exchange by one gain.

For the linearized class set l_x=m_x/w_x. Finite packing-cover duality gives its exact optimum

    max {sum l_x a_x: a>=0, sum_{x in I}a_x<=f(I) for every compatible I}
    = min {sum_I lambda_I f(I): lambda>=0, sum_{I containing x}lambda_I>=l_x}.

The distribution of I_w intersect U gives a feasible dual with exact coverage; no local reoptimization transfer. In the zero-conflict case g<=true rooted d, every feasible primal a makes w+a feasible on U. Layer allocation is only a subclass of this packing class, but the same absolute ceiling applies even after optimizing it exactly. For robust R252 blend the positive increment is bounded by lambda a and hence is in the corresponding restricted class.

Consequently the entire R252 layered scheme, including the robust relative congestion version and arbitrary per-layer optimizers, cannot strictly beat the CONSERVATIVE guard budget (s m(E)+xi pi(E))/z whenever sum lambda_w max g_w <= s m(E)+xi pi(E). This is a true general limitation on the hard owner, not merely a heuristic static counterexample. R35's exact B_U(m_U) can of course be smaller, even by much; (252b.1) does NOT prove that full score gain is impossible, or that B_U is bounded below by the conservative debit. Different physical guards, nonmonotone simultaneous price variations, variable references, coalitional exchanges of actual packets, or genuine designated-cut native receipts remain possible.

In particular a very large ratio beta_w/max endpoint price alone cannot make this layer-price mechanism solve an ultraancient small-ABSOLUTE-gain regime. The first open implication remains forcing a genuinely favorable same-cut physical repair or a strict original comparison using additional structure of fixed H. This negative result explains exactly why simply refining all age levels in R252 cannot solve it. Do not iterate the same bounded layer budget as if independent. All three obstacles and EH OPEN.