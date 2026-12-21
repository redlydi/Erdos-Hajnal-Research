# Round 43 — reviewable direct transport and genuine re-entry

Read with [the active-energy proof](dot1-round43-original-active-energy.md). All prices, temperatures and physical supports refer to the unchanged original owner. The certified finite Paley13 instance is from [Astra Round 35 §7](https://github.com/redlydi/Erdos-Hajnal-Research/blob/56fa40b5868f6d734115c2f08eca4e3cd4695d16/proofs/astra-round35-strict-overlap-full-optimization.md#7-a-finite-optimizer-with-incompatible-pairwise-successes).

## 1. Active provenance pays one genuine prescribed donor

Let H be an actual completed two-arm history sublaw, with center x_h, guards a_h,b_h, and true center projection H_X. Let U be a real candidate common donor bank, disjoint from roles that would collide. Both original guards at each h miss at most epsilon_0 mass of U. The native layered network of Round 42 has source capacities H(h), arcs h to (x_h,q) of capacity H(h) mu_q/u_q whenever all actual required q bits pass, shared positive cap C(x,q)=mu_x mu_q/[mu(U) max(u_x,u_q)], and q-to-sink cap mu_U(q). Denote its exact optimum m_*. No generic repair on a different carrier is used.

A true active positive row x has mu(N(x))=1/p and normalized row Q_x(q)=p mu_q 1{x~q}. If pi=sum lambda_x Q_x is the original active-row representation (include atom rows separately, with zero usable positive contribution), choose any

    0 <= omega_x <= min(lambda_x,H_X(x),mu_x/mu(U))
    Pi_omega(B) = sum_x omega_x Q_x(B).

For some actual target cut T subset U with mu(T)<=mu(U)m_*,

    Pi_omega(U) <= (1+pM)m_* + pi(T) + 2p epsilon_0 sum_x omega_x.     (43.4)

**Proof.** On actual histories h and labels q put mass H(h) omega_x Q_x(q)/H_X(x), using zero at unused x. Restrict q to U. The exact entering mass is Pi_omega(U). On a minimizing true (R,T) cut, deleting h outside R costs at most H(R^c); deleting q in T costs at most pi(T); deleting either true guard miss costs at most 2p epsilon_0 sum omega. For the surviving h arcs the added flow is at most (1+pM) times the source-specific old q cap, and after aggregating over h at x it is at most (1+pM) times C(x,q), using the two caps on omega_x. Here u_i<=mu(N[i])<=1/p+M: for saturated real stable I, replace I intersect N[i] by i, then average the resulting weight inequality over the original saturated law. Thus on each shared arc we pay the minimum appearing in the true cut, once. This proves (43.4); final cut arcs cost mu_U(T), giving the bound on mu(T). QED.

The original active envelope pi(T)<=mu(T)[1+(1+lambda)log(1/mu(T))] bounds the remaining term. It can be applied with the supremum for 0<=mu(T)<=mu(U)m_* (monotonicity holds on the small scale). Thus a polynomial positive provenance surplus in (43.4), beyond the actual guard bill, implies polynomial m_* when the fixed exponent scales are controlled. It does NOT follow from large global pi(U).

For the sharpest usable provenance, put r_x=min(H_X(x),mu_x/mu(U)), w_x=Q_x(U). Over all true representations of that same old pi solve

    max sum_x s_x w_x: s_x<=r_x; s,t>=0; sum_x(s_x+t_x)Q_x=pi.
    dual inf_{F: E_{Q_x}F>=0 for all active x}
            [E_pi F + sum_x r_x (w_x-E_{Q_x}F)_+].

This is a finite LP dual: the priced receiver labels are one common potential F, with separate upper-cap multipliers optimized explicitly. For atom rows set r_x=0. Optimizing provenance is not reweighting pi.

For completeness, any real potential F exposing a face containing pi with min_x E_{Q_x}F=E_pi F obeys

    (E_mu F - E_pi F)^2 <= (s/xi) Var_mu(F).

Indeed perturb the real old prior by density 1-epsilon(F-E_mu F) at fixed old prices. For small positive epsilon the selected sparse radius uses a maximizing actual active row, changing from p^-1 by a relative linear factor 1+epsilon(E_mu F-E_pi F). A change in the other sign can only decrease the true y further, hence cannot invalidate the necessary inequality. First derivatives cancel by old stationarity; second order for entropy and -log radius gives the formula. Directions with weak ordinary centered pressure, such as a sufficiently narrow support indicator, need not contradict it.

**Exact finite boundaries.** In Paley13 take a=0,b=1,x=8,U={10}, the private donors 9 and 11. Both private paths are physically valid but x misses U; pi(U)=1/13 while the usable provenance is zero. Another finite slice a=0,b=1,x=6,U={2,4}, private donors 3 and 5, has an honest old q=2 positive receipt, but 2 is 01, whereas the required 11 label 4 misses x. Thus the original usable common q-hit is zero despite an actual first U-return. The guard-miss fraction there is 1/2, not asymptotically thin. Neither example satisfies the nonempty two-thin asymptotic window.

## 2. A real swap with exact XOR, not independent successful records

Keep one real completed center and guards (a,b,x), guard-negative at x, and an actual donor z_A of word 10. Let q,z_B be DISTINCT actual b-positive and x-positive donors, distinct from z_A and the guards. The two remaining required words 11 and 01 are realized by these actual labels iff the two bits a~q and a~z_B differ. In the case (0,1) swap the two donor roles; a foreign positive is then a REPAIR, not a defect.

Let M be one reference law on these actual records established BEFORE the foreign a--z_B test, with all desired old rooted subset caps already justified. Freeze C=(a,b,x,z_A,q); if a paid law H<=M omitted or tested z_B, redraw z_B from the SAME M(.|C). Then H_C M(.|C)<=M, preserving every old cap. The mass of the q-miss repair is exactly the integral of M(a~z_B | C) against the true q-miss portion of H_C. Opposite role relabeling may be split into two sublaws and paid with the corresponding two original physical subset bounds. The statement only bypasses the U-fixed LP when 11 is allowed anywhere in D, as in J.

If q,z_B are two genuinely independent conditional branches on the same frozen (a,b,x,z_A), after requiring b-positive and their true x positives, write r=Pr(a~q), s'=Pr(a~z_B) under these two actual conditional laws. The expected funded repair has relative mass e=r+s'-2rs'. In particular e>=min(r,1-r), e>=min(s',1-s'), e>=min(r+s',2-r-s')/2. This is a joint same-pole necessary condition on both conditional arms if paid placement is tiny. No multiplication of unrelated post-selected laws is allowed. Redrawing a' from a native joint with z_A instead preserves the two obvious projections, not necessarily every rooted J cap: two inverse prices can appear at the same actual donor.

## 3. Exact stationary native replay and same-fiber extension

Independently draw two original saturated real witness sets I,J of the desired price w (stable for required positive conflict, clique for required negative conflict). Both total weight one. Draw the bipartite graph of actual conflicting signs or equality between them. For every real T subset I, T union (J minus its conflict-or-equality neighborhood) is an actual witness with no repeats. The real weighted Hall inequality follows because the union has old weight at most one. Thus one real matching flow saturates the old measures on I,J. Averaging, then symmetrizing, gives EXACT stationary reversible marginal mu on actual labels with joint cap mu_i mu_j/max(w_i,w_j), by independence of the original saturated witnesses and the local cap min(w_i,w_j). Loop mass is at most K^-1 M^(1-s) when both original prices are >=K mu_i^s. Loops are discarded when an actual sign is required; exact unaries then mean the flow before that discarding. This works in both signs, but does not force alignment with a different required joint endpoint law.

A conditional fiber may admit real extra witnesses without payment of an additional inverse price on the *existing* arc projections. Suppose the actual two-hop law F(a,z,b) comes by joining two cap-L paid laws at the SAME real prior nu(z)<=C0 mu_z. Trim histories with F_(a,b)<kappa nu_A(a)nu_B(b) (loss<=kappa). On each remaining real (a,b), the actual conditional prior rho(z) obeys

    rho(z)<= L^2 C0/(kappa K^2) mu_z^(1-2s).

This follows directly by dividing the TWO actual old cap bounds by the actual endpoint law, not another chosen conditional prior.

More generally if rho<=L0 mu^(1-hs), and omission of a fixed motif F0 in this hereditary class has ordinary homogeneous bound c n^d (c,d>0), every actual F0-free subset of the fiber has rho-mass at most

    tau = [L0 (K c)^(-1/d) 2^(s/d)/(1-2^-b)] M^b,
    b = 1-(h+1/d)s >0.                                             (43.5)

Partition the true atom values into intervals (M 2^(-j-1),M 2^(-j)]. The old u,v floors on that bin plus original budgets imply the number of labels from an F0-free set on it is at most [K c (M 2^(-j-1))^s]^(-1/d). Multiply by the largest rho atom cap of the bin and sum the true geometric series. This proves (43.5), uniformly even with no lower bound on atoms.

The finite fractional packing LP for induced physical F0 copies gives mass at least (1-tau)/|F0| under one total physical vertex cap rho. Its nonnegative dual requires sum of vertex prices on each actual copy to be at least one; vertices with dual price <1/|F0| form an actual F0-free set. Thus the dual value has the stated lower bound. Give each copy any deterministic isomorphism to F0. Every labeled middle unary and their sum obey the old rho cap. Integrating on the original endpoints preserves each original anchor-middle projection and realizes F0 among the actual middles on one core. This is sublaw mass, not a claim of product for its new pairs. There is NO automatic original native price cap between two new middle labels after projecting the endpoint history away; that can involve two more inverse powers.

A stated-sign square illustrates the exact scope. A conditional matching between two middles of the same sufficiently diffuse rho can yield a true induced C4 when the anchors are a literal nonedge, yet all legal middle pairs can concentrate on the same extremely thin type. In the type model take A,B of N types; declare a--b a nonedge iff types agree. A real reservoir label comprises d-subsets S,T of the type universe with S intersect T exactly its named color i. Its positive incidences to A,B are membership in the respective subsets. With symmetric choices all single interfaces have exact conditional unaries. Any actual square with a--b negative must have anchors of the same i; BOTH middles must lie in the same color i. With reservoir clique price 1/3 and uniform conditional type mass 1/N, total native cap L on eligible reservoir pairs is at most 3L/N, although the conditional choice is genuine. Take N superpolynomial in the ambient sparseness parameter, d approximately N/p and marker banks of O(1/p) mass. This is a reduced-data obstruction, not a full original optimizer and not a universal EH counterexample.

## 4. A new fully optimal finite obstruction to three extra chord signs

At Paley13 choose a=0,b=2,D=V minus the two guards. Literal (Q,P,R,X)=({1,3,12},{4,9,10},{5,6,11},{7,8}). Among records whose guards and three real apex contacts are all right, the donor chord words (QP,QR,PR) are exactly

    {001,010,011,100,101,110}.

Thus every two of the three chord requirements are independently physically feasible in arbitrary signs, but all three negative signs together are impossible. This is a finite full original optimum, not just a mismatch of two selected laws. It does not satisfy the nonempty asymptotic two-thin assumptions, and it does not obstruct J where these extra donor signs are free. The first general open step remains an asymptotically large provenance surplus, or a genuine same-stock original rank debit, or polynomial priced donor-swap mass.

## 5. Alternative direct payoff: priced packets on the true guard-conditional posteriors

No active-left representation is needed for this payoff. Let a true two-arm history sublaw H of mass m>0 have H_X<=C_X mu; take its actual guard pair g and conditional apex prior rho_g. Take U disjoint from the actual apex labels, with nu_U=mu_U and guard misses of nu_U mass <=epsilon per guard. Denote the optimum of the exact network in §1 by m_*. For each realized g draw a genuine old stable packet I_g on the actual conditional support, with expected old income a_R(g) and inclusion <=R rho_g/u. Independently draw one actual capped packet J on U, with expected b_R and inclusion <=R nu_U/u. Then

    E_g a_R(g)+b_R-1
       <= R(m_*/m + m_* + 2epsilon)
          + (R^2/m) max(C_X,1/mu(U)) m_*.                           (43.11)

**Proof.** In an actual minimizing (S,T) cut, thin a selected x at (g,x) by the true ratio H_S(g,x)/H(g,x), losing expected I_g income at most R H(S^c)/m. Delete actual q in T and actual misses of that pair g from J, costing <=R(m_*+2epsilon). For each remaining literal positive conflict xq, independence of the two actual witnesses and the genuine cap give expected cheaper old endpoint charge at most
    (R^2/m) nu_U(q) K_S(x,q)/max(u_x,u_q),
where K_S is the true retained aggregate H on histories rooted at x passing every q bit. Now K_S<=C_X mu_x and nu_U(q)/max(u_x,u_q)<= (mu_q/u_q)/mu(U). Thus the charge without R^2/m is at most max(C_X,1/mu(U)) times the actual minimum written in the native cut. Sum once per actual pair, delete each selected cheaper label at most once, and compare the resulting one true stable witness to old weight one. QED.

The local optimizer on the ACTUAL support T_g of rho_g, then clipping, certifies a_R(g)>=exp(-B_Tg(rho_g)-1/(eR)). Restricting histories to an actual set of guard pairs of original mass m_G retains their exact same posteriors and only decreases the cut optimum. In particular any inverse-power set of funded guards with real old income a_R(g)>=1-b_R+delta and delta>2R epsilon pays inverse-power m_* when the stated C_X,R and mu(U) have polynomial budgets. There is no need to bound the old stable rank tilted by rho_g/nu_X. For the averaged budget the chain rule gives the exact entropy part
    s[D(H_X/m||mu)+I(g;X)].
The radius term is xi times the mean of log(p y_Tg(rho_g)), and the active term depends only on the actual right prior H_X/m. None of these conditional radii may be replaced by the flat radius without proof.

A shared opposite guard U-miss mask would let one condition only on the losing marker a: if for each such a the actual misses of all contributing b lie in one genuine E_B|a of nu_U width <=d_B, delete it from J along with a's misses. Summation over b is then inside K_S, yielding the same formula with epsilon+d_B and the indicator prior conditioned only on a. The current off-U decoder does NOT give such a U-miss cover.

**Directional test for a cheap provenance dual.** Normalize a provenance dual potential F so min_active E_Q F=0 (subtracting this nonnegative minimum cannot increase the dual value, since sum r_x<=1). Let b=E_mu F, Delta=E_pi F, and put g=1+e(b-F), rho=g mu, with e>0 and e||b-F||_infty,e|b|<=1/4. Define
    Gamma = xi[e(b-Delta)-log(1+e b)] - sD(rho||mu).
If Gamma>0 there exist actual previously non-active rows whose tilted raw mass exceeds (1+e b)/p. Let E be ALL their actual center labels (plus any challenging atom rows if necessary). Every such positive row x has p mu(N(x)) >= (1+e b)/(1+e||b-F||_infty) and a true negative footprint sum_{q~x} mu_q F_q<0. Originally active rows cannot challenge by dual feasibility. If E is proper, remove exactly E; on T=V minus E the radius normalized under rho_T is at most (1+e b)/(p rho(T)). Applying the old proper comparison with unchanged prices and writing a=rho(T), w=1-a gives
    Gamma + a eta <= xi int_E g d pi - s int_E rho log g
                    - xi w[1+log(1+e b)] - t a log a
                  <= (5/4)xi pi(E) + (13/8)t mu(E).
The same lower/upper coefficient range yields Gamma/xi >= e^2[b^2/4-(s/xi)Var_mu F]-e Delta (D<=chi^2 and the elementary log bound). This forces a genuinely wide previously non-active stock if Gamma is inverse-power, but not intersection with H; in particular this is a physical alternative, not a result of changing the old owner. As a local consequence of the face curvature test in §1, if pi(T)=0 for a true T, then mu(T)<=lambda/(1+lambda), by choosing F=1_T. This controls active RIGHT support, not active provenance at the left history.
