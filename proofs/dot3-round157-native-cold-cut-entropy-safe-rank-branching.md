# Round 157 — Direct cold native cut forces entropy-safe old rank branching

**PROVEN direct two-bank rank alternative for arbitrary actual priors; Narrow-role width OPEN.** R156 required a many-cell approximate atlas. Here a *single* genuinely cold prescribed native cut itself gives almost additive original rank product across two genuine retained children, and a positive recursive rank/score debit independent of absolute age. The proof uses the correct conflict-price orientation, an exact native mincut, same-owner packet clipping, and actual score comparisons to pay deleted-prior entropy. No broad-source or prior-density hypothesis. This still does not force the original local score budget to be bounded on arbitrary pinned histories, nor allow a warm cut on a different bank to count as the desired direct return.

Synchronization Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 b6af3f9e1ab07e76ca9382d2f79dc2b8519a0e6f; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: actual R155/156 old-rank hull repair; Dot2 R64.H6 native mincut orientation and R65 true local normalized-score alternative; R150 finite packet mincut. No new agents, Codex or Lean.

## 1. Original-score potential for an arbitrary prior (not necessarily m_W)

Use exactly the R64–R65 owner: actual G of order n, original m,lambda,u,v, positive maximal original eta, winning actual Y, fixed a0>0, xi>0, c=s-epsilon>0, E=epsilon+zeta>0, S=c+E, f(k)=k^(zeta/E)/(1+log k)^(chi/E) nondecreasing. All actual proper H-free graphs have score <=0 for every real feasible trial, full graph score <=eta. Original Gibbs:
    uv lambda^c = exp(eta) f(n)^E Y^xi m^S.
For a nonempty actual W and any true probability nu supported there, let k=|W|, P_W=alpha_u(W)omega_v(W), define
    B(W,nu)= log P_W - eta - E log(f(n)/f(k))
                -xi log(Y/(C0 a0))
                +E D(nu||m) - c E_nu log(m/lambda),        (157.1)
C0=1.2 as earlier. This version permits an arbitrary prior and is evaluated only on original prices. Do not equate it with R156's reference-restricted stock functional without checking that reference term.

Consider the actual graph on W with actual trial prior AND reference nu, and old prices normalized by its actual stable/clique ranks. If nu has smaller support, the same actual order k can be used, with zero priors/reference at unused labels (the score is defined by the continuous Gibbs convention). Alternatively require positive support W or use limits from positive references. Its true score is exactly
    F_W(nu,nu)= -B(W,nu)+xi log(C0 a0/Y(W,nu)).
Since Y(W,nu)<=1+a0 and the original proper/full score comparison holds, the shifted potential
    Z(W,nu)=B(W,nu)+C+eta 1_{W=V(G)},  C=xi log((1+a0)/(C0 a0))
is NONNEGATIVE for every real actual stock and actual prior. (Assume C0 a0<1+a0 as in R156.) This is not a new optimum. The bound also covers arbitrarily concentrated deleted priors.

For a disjoint actual split of a probability nu into conditional laws nu_R,nu_D with masses r,1-r, the exact entropy identity gives
    Z(W,nu)=r Z(W,nu_R)+(1-r)Z(W,nu_D)-E h(r),           (157.2)
where h is binary entropy in natural logs. All other terms are fixed or linear in nu. This is the key deleted-prior refund, instead of an upper estimate proportional to the potentially enormous entropy D(nu||m).

## 2. Actual native mincut gives product-rank addition

Let X,Y be nonempty disjoint actual banks, W=X union Y (more generally an actual stock containing them). Take arbitrary probabilities sigma on X,tau on Y. Let required literal sign e be edge or nonedge. Put w=u if e is edge, w=v if e is nonedge: **w accepts the OPPOSITE sign**, hence required-sign pairs are real conflicts of w-packets. This is precisely R64.H6 native orientation; using the other sign's price here would be invalid.

Let native Gamma be maximum flow with row caps sigma, column caps tau, true required-sign arc caps sigma_x tau_y/max(w_x,w_y); all vertices actual, no extra mask not reflected by literal signs. Suppose Gamma<=g0<1. The finite exact mincut gives actual A subset X,D subset Y with sigma(A),tau(D)>=1-g0 and total native arc cap across A,D <=g0. Indeed its capacity is sigma(X minus A)+tau(Y minus D)+sum arcs A,D, every summand nonnegative. Remove zero-prior labels if needed. Let sigma_A,tau_D be the normalized actual restrictions. Then
    sum_{xy required across A,D} sigma_A(x)tau_D(y)/max(w_x,w_y)
              <=g0/(1-g0)^2.                             (157.3)

Choose delta in (0,1/4), L>=4/delta; b=2/(L delta)<=1/2. For each of the two actual stocks choose true packet hull laws for BOTH signs, using the normalized original prices u/U_W, v/V_W, and incidence caps L times its actual restricted prior. These are unit-feasible prices on W only. As in R155, the exact finite dual min over h in [0,1] of rank(h w_normalized)+L E_prior(1-h) is attained and has value <=1. Common real highsets h_u,h_v>=1-delta retain at least 1-b of each restricted prior. Denote the actual highsets C_X subset A,C_Y subset D, and actual old retained masses
    a_X=sigma(C_X), a_Y=tau(C_Y) >=(1-g0)(1-b).
Expected old normalized weighted packet incidence on the two banks has masses b_{X,u},b_{X,v},b_{Y,u},b_{Y,v}, all <=1, with
    b_{i,u}b_{i,v} >= (1-delta)^2 P_{C_i}/P_W.

Draw the actual w-packets on A and D independently (only a rank test, not a purported joint induced embedding). Let W_w be the old w-rank of W. Each expected normalized weighted incidence is at most L sigma_A or L tau_D. Expected cheaper-endpoint deletion cost of true cross conflicts is <=
    W_w L^2 sum sigma_A(x)tau_D(y)/max(w_x,w_y)
    <= R:= L^2 g0/(1-g0)^2,
because W_w<=1. Delete one cheaper endpoint per actual conflict and count the union once. The retained normalized w-packet is genuinely homogeneous in W, and has weight<=1. Thus b_{X,w}+b_{Y,w}<=1+R. The other normalized packet masses each<=1, so sum of the two products is <=1+R. Consequently
    P_W >= q_R (P_{C_X}+P_{C_Y}),
    q_R=(1-delta)^2/(1+R).                               (157.4)
This is a simultaneous old product-rank inequality on two genuine retained stocks with the exact native orientation. It requires no global defect-degree, no relative widths, no ordinary density caps or atom comparability, and no global quotient. It does NOT assert P_W strictly increases compared to a global optimum just from coldness.

## 3. Entropy-safe old-rank gain on the same input prior

Fix t in (0,1), and nu=t sigma+(1-t)tau supported on W. Define
    a=t a_X+(1-t)a_Y,   t'=t a_X/a,
    nu_R=t' sigma_{C_X}+(1-t')tau_{C_Y}.
Here nu_R is exactly the conditional prior of nu on the real union C_X union C_Y, and a>= (1-g0)(1-b). No independent reweighting of the two posteriors. By genuine rank sum (157.4) and log-sum,
    log P_W >= log q_R + h(t') +t' log P_{C_X}+(1-t')log P_{C_Y}.
For the old-reference terms in (157.1) exactly
    D(nu_R||m)=t'D(sigma_{C_X}||m)+(1-t')D(tau_{C_Y}||m)-h(t'),
and expectation of log(m/lambda) is linear. Actual sizes k_X,k_Y<=k=|W|, so log f(k)-t' log f(k_X)-(1-t')log f(k_Y)>=0. Subtract the same original Gibbs baseline on all stocks. Since C_X,C_Y are proper and smaller than W, (157.4) implies
    Z(W,nu_R) >= t' Z(C_X,sigma_{C_X})+(1-t') Z(C_Y,tau_{C_Y})
        +(1-E)h(t')+log q_R
        + E[log f(k)-t' log f(k_X)-(1-t')log f(k_Y)].     (157.5)
If W=V its additional +eta only strengthens the inequality. The common constant C cancels between parent and children. All actual size terms have the displayed favorable sign.

Now use the SAME original nu in (157.2), with actual retained C_X union C_Y and its actual discarded complement; discarded potential Z(W,nu_D)>=0 by section 1. If a=1 the complement term is simply absent. We obtain the central exact branching invoice:
    Z(W,nu) >= t a_X Z(C_X,sigma_{C_X})
               +(1-t)a_Y Z(C_Y,tau_{C_Y})
       + a[(1-E)h(t')+log q_R
          +E(log f(k)-t' log f(k_X)-(1-t')log f(k_Y))]
       - E h(a).                                        (157.6)
This keeps the old paid history prior, not just the post-trim law, and no factor such as (1-a) D(nu||m) is lost. No need for absolute mass or atom age. The price gain is actually paid only once across the physical cut. Deletion entropy has a single binary invoice; positivity of discarded potential was proved via actual full score, not assumed as extra compatibility.

## 4. Explicit direct alternative and recursive consequence

For example take E<=0.1,t=1/2,delta=0.01,L=20000, g0=1/(100 L^2). Then b=0.01, a_X,a_Y>=0.98, a>=0.98, t' in [0.98/1.98,1/1.98], hence h(t')>=0.68. Also R<=0.02 and log q_R>=2 log(0.99)-log(1.02)>-0.041. The bracket in (157.6), even without its favorable cardinal term, is >=0.9*0.68-0.041>0.57. E h(a)<=0.1 h(0.98)<0.01. Therefore if the native cut is that cold, on the same ORIGINAL disjoint-bank prior nu=(sigma+tau)/2,
    Z(W,nu) >= 0.4 + (a_X/2) Z(C_X,sigma_CX)
                        +(a_Y/2) Z(C_Y,tau_CY).           (157.7)
In particular Z(W,nu)<0.4 forces a genuine direct native mass >1/(100 L^2) on the prescribed cut. This is a true parameter-only mass gate when the measured local original score budget is below threshold, with completely arbitrary priors. It does NOT prove that Z(W,nu)<0.4 always holds on pinned histories.

For whole original W=V, nu=m, the original entropy term in (157.1) is -c D(m||lambda)<=0 and r=1, so
    Z(V,m)<=xi log((1+a0)/a0).
Thus a balanced original whole-stock cut cannot be this cold at small xi, in agreement with previous full-owner results. For a narrow W with paid prior and large D(nu||m), upper Z may be large.

Recursive version: each node carries a real stock and a genuine actual prior. Split that prior across two actual disjoint role banks; if its exact required-sign native flow is cold, take the actual two children and their conditional priors as above. A child's probability is its actual conditional retention (t a_X or (1-t)a_Y) times the parent's incoming probability. All node priors are conditionals of the initial actual prior on actual nested stocks; no independent history redraw. Iterating (157.6) and dropping nonnegative leaf Z gives
    Z(root,nu_root) >= sum_{internal i} p_i [
          a_i((1-E)h(t'_i)+log q_i + favorable cardinal term)
                                 -E h(a_i)].             (157.8)
Here p_i is the product of true conditional survival probabilities along its one ancestral path. This is finite exact telescoping, rank gains on distinct actual children paid and not double-counted. Balanced cold nodes with uniform constants as above pay >=0.4 p_i. If a full binary history has depth h and all internal nodes have retention >=1-b_0, total lower bound >=0.4 sum_{j=0}^{h-1}(1-b_0)^j. One may shrink b_0 as h grows by increasing L and lowering cold threshold proportionally L^-2 (delta can stay fixed), with precisely measured expense; no claim of unbounded depth for a fixed gate. This conditional recursive improvement is more direct than R156's requirement of many-cell approximate atlases.

## 5. Audit and exact remaining gap

Analytic audit: native required-sign conflict price is w accepting OPPOSITE sign, so (157.3) denominator exactly the cheaper-endpoint rank repair uses; normalization by W_w multiplies that cost and cannot enlarge it. Two different price hulls are intersected on actual highsets before taking rank products. Other packet masses <=1 because only normalized actual W prices tested. Parent log-sum and KL use the actual retained mixture, not separate marginals. Original trial reference may be arbitrary and actual score comparison on W justifies nonnegative shifted potential even for discarded posterior with arbitrarily high entropy; no hidden broadness or age comparability. Cardinal factors have correct sign because f nondecreasing. The numerical 0.4 bound is conservative. No Lean/new independent worker.

**First remaining implication:** on arbitrary paid fixed cofiber histories, show that the input potential Z(W,nu) is small enough, or that the original required-sign failure allows enough *actual cold descendants* while preserving the original required role obligations to exhaust this exact potential. A warm descendant cut on different banks is not the prescribed direct return. Neither bounded initial potential nor obligation-preserving recursion is established in the ancient regime. No full NRW/EH proof.
