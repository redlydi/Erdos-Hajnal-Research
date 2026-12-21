# Dot-1 Round 43 — paying the missing direct chord on the original owner

**PARTIAL.** We prove an active-energy budget on the actual failed center stock and two new routes to direct placement, conditional on measured quantities of that same stock or histories. We also obtain exact stationary native transports, an extension inside a genuinely common conditional fiber, and a necessary original-score bound for simultaneous near-module contraction. None forces universal strict overlap. In particular a finite fully optimal owner still separates two paid arms from active provenance of a prescribed third arm.

Start: Dot-1 3fd6dd4; Dot-2 60f1b4f; Dot-3 d31f27b; Astra 56fa40b. Use the original score and prior, not a new optimum. The formula numbered (2) below is [Astra's comparison](https://github.com/redlydi/Erdos-Hajnal-Research/blob/56fa40b5868f6d734115c2f08eca4e3cd4695d16/proofs/astra-round35-strict-overlap-full-optimization.md#1-quantifiers-and-original-graph). Round 42 and this note use the same normalized old budgets. All logs are natural.

## 1. Active-price energy on the exact failed stock

Let p be the inverse old sparse radius, s,xi>0, t=s+xi, lambda=s/xi, r=2+lambda. Let f_i=pi_i/mu_i>=0. For a finite positive measure z on actual S put

    E_+(S;z) = sum_i z_i^2 + sum_{unordered actual + pairs ij in S} z_i z_j.

This convention counts atoms and edges once. The result also gives a LOWER bound in the opposite sign, separately. In the sparse sign one may use E_+(S;mu)<=mu(S)/(2p)+M mu(S), where M=max_i mu_i. There is no analogous sparse upper bound in the opposite sign without an additional hypothesis.

Let A_1,...,A_k be disjoint nonempty actual proper subsets of X. Let b_i=mu(A_i), b=sum b_i and w_i=b_i/b. On A_i assume a proven nonnegative original log-rank debit g_i, i.e. alpha_u(A_i) omega_v(A_i)<=exp(-g_i). All induced subsets of A_i then satisfy the very same old budget. Set

    L_i(F) = sum_{x in A_i} mu_x min(1,exp((f_x-F)/lambda)),  F>=0,
    W_i = sup_{F>=0} exp(F/r) L_i(F),
    C = p r exp(1-eta/xi) E_+(X;mu).

The quantitative conclusions are

    sum_i exp(g_i/xi) W_i^r <= C,                                    (43.1)
    pi(union A_i)/b + sum_i w_i g_i/xi
        <= 2 + log(C/b^r) + (r-1) H(w).                              (43.2)

These are original-optimality inequalities on actual failed sets, not just lower inherited rank floors. They hold for arbitrarily thin atoms and require no bound on f and no transfer to a different active prior.

**Proof.** Fix F and A_i. Use the true submeasure z_x=mu_x min(1,exp((f_x-F)/lambda)); on each nonempty actual T inside A_i insert rho=z_T/z(T) in (2), and keep the original two price vectors with constant normalization on T. Its price gain is at least g_i. Since f_x-lambda log(z_x/mu_x)>=F, the exact relative entropy of that rho gives

    p y_T(rho) >= exp((g_i+eta)/xi-1+F) z(T)^lambda.

This lower bound for y implies the same lower bound for the maximum of the one largest atom and the open maximum row in the positive sign, since y<=that maximum. Remove an actual label attaining that raw maximum, at remaining mass z(T). Charge its square if the atom attains it and its actual unordered incident edges otherwise. Every charge is paid at most once and is at least its removed mass times exp((g_i+eta)/xi-1+F) z(T)^(1+lambda)/p. The sum dominates the integral of a^(1+lambda) over removed mass. Thus E_+(A_i;mu)>=E_+(A_i;z)>= exp((g_i+eta)/xi-1+F) z(A_i)^r/(pr). Optimize F separately on disjoint physical cells and sum, giving (43.1).

Fubini gives integral_0^infty L_i(F) dF=pi(A_i)+lambda b_i exactly. The envelope L_i(F)<=min(b_i,W_i exp(-F/r)) and W_i>=b_i therefore imply pi(A_i)<=b_i[2+r log(W_i/b_i)]. Substitute this lower bound on W_i in (43.1) and apply Jensen (weights b_i/b) to the weighted sum of exponentials:

    C/b^r >= sum_i w_i exp((r-1)log w_i + g_i/xi + pi(A_i)/b_i - 2)
           >= exp(-(r-1)H(w) + sum_i w_i g_i/xi + pi(union A_i)/b - 2).

The constant 2 is optimal for the scalar clipped envelope: put mass lambda/r at f=F0 and remaining mass at F0+Exp(mean r). Integration yields L(F)/b=min(1,exp((F0-F)/r)). This does NOT construct a graph realizing scalar equality. QED.

**Use at the same fixed guards.** Let X be a true guard-negative eligible center stock, and define an actual center to fail if an unfulfilled literal wing has n(x,F_i)<delta, with n(x,F_i)=sum_{y in N(x) intersect F_i} mu_y/u_y. Assign each failing x to one actual failing index. If a true original stable packet on F_i has old expected weight kappa_i and true inclusion cap R_i mu_y/u_y, then for any stable witness in A_i, deleting the cheaper endpoints of actual crossings to the packet costs at most R_i delta times the former witness weight. After deletions the union is an actual stable witness on the original owner. Thus alpha_u(A_i)<=(1-kappa_i)/(1-R_i delta) if R_i delta<1; use its nonnegative log deficit when it is below 1. If no such packet is supplied, use g_i=0. This sets an ABSOLUTE cutoff on n, independent of the width of a literal wing. Conditions already paid on true X are not re-randomized; for the J objective the bits among donor labels remain free.

If B is the union of bad classes, (43.2) with g_i=0 and H(w)<=log k bounds pi(B). For X proper, the no-price peel with F=0 gives C>=mu(X)^r. Consequently x -> x[2+log(C/x^r)+(r-1)log k] is increasing on 0<x<=mu(X): its derivative is 2-r+log(C/x^r)+(r-1)log k, nonnegative provided log(C/mu(X)^r)+(r-1)log k>=lambda; if this last condition fails, use the exact maximum on that interval instead. In general the exact maximum is attained at x*=min(mu(X), C^(1/r) k^((r-1)/r) exp((2-r)/r)); at x=0 use continuous value zero. Thus no asymptotic monotonicity assumption is needed. If measured class masses or verified g_i are available, use (43.2) itself. One may retain the floors z_i>=exp(g_i/xi)b_i^r in the intermediate optimization z_i=exp(g_i/xi)W_i^r, sum z_i<=C. The exact weighted log maximum is at z_i=max(exp(g_i/xi)b_i^r, w_i D), with D chosen so that sum z_i=C; if the sum of floors exceeds C, (43.1) already contradicts the original comparison. A certified positive excess Delta of pi(X) over that bound leaves actual good mass at least Delta/p (since f<=p), yielding J(a,b)>=Delta delta^3/p for 0<delta<=1 and all three tested signs; already paid arms may instead have verified per-center lower contact thresholds, to be multiplied explicitly.

The missing source of active surplus can be stated without any proxy set. Suppose X and a genuine hole O are disjoint, z=mu(X)+mu(O), T=V\(X union O) is proper nonempty and has a PROVEN old rank debit g_out. Applying (2) on this same T and using p y_T(mu_T)<=1/(1-z) proves

    xi pi(X) >= (1-z)(g_out+eta) - s z - xi pi(O)
                 + t[z-(1-z)log(1/(1-z))].                           (43.3)

The last term is nonnegative. A lower bound from (43.3) strong enough to exceed the true bad budget closes the pinned three-arm case without a minimum width hypothesis on the third literal wing. Two separately funded arms do NOT imply such a debit on the complement of the joint stock. A debit on X itself bounds pi(X) from above, the wrong direction for (43.3). This sign is important.

**Direct prefix alternative.** To retain means without changing any prior even inside the proof, on A of mass m with product rank<=c set a0=pi(A)/m, b0=1+lambda, D0=1+b0 log(1/m)+(log c-eta)/xi. From (2) for the actual deleted set of mass xm, pi(deleted)<=xm[D0+b0 log(1/x)], and D0>=a0. Thus the original active mean of the remainder is at least max(0,[a0-x(D0+b0 log(1/x))]/(1-x)). The unclipped expression decreases: multiplying its derivative by (1-x)^2 gives a0-D0+b0(1-x+log x)<=0. The left Riemann sum from true maximum-row peeling gives the exact lower energy bound

    e^(eta/xi-1) m^(2+lambda)/(p c^(1/xi))
    * integral_0^1 (1-x)^(1+lambda)
           exp(max(0,[a0-x(D0+(1+lambda)log(1/x))]/(1-x))) dx.

All true rows and atoms are used at most once. This can be sharper when a bad rank ceiling already nearly saturates the original inheritance floor.
