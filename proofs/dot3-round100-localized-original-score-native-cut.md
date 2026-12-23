# Round 100 — Localized original-score native gate on the exact two-bank scope

**PARTIAL / Narrow-role width OPEN.** A direct required-sign native gate on the original specified X,Y, with a measured *localized old-score deficit*. No foreign splitter, choice of new bank, weak master law, or conditional vertex relabeling. It closes the same-cut implication in the explicit positive-slack regime below. Fixed H has not been shown to force that regime.

HEADs: Dot1 cf1d16a5f5080ea2c2c909d169c64bc554ffa108 (NEW R71), Dot2 cbdd9f3c190a82b18d23d6e548440fd1e8f368ac (NEW R52), Dot3 007376698d1ef4ccfb71d1fe870594b0eedc1890, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read both actual R71 proofs and R52 full splitter proof. R71.9 and R52 are substantial improvements to our R99: their simultaneous source/marginal and full triple resources remove much of the projection issue, but the exterior tester can still be foreign. R71.10 uses a measured union-width condition; its common-terminal results are conditional. We target the specified cut directly, using a local comparison whose original-score slack is explicitly calculated, not postulated zero.

## 1. Exact local deficit on an actual scope

In the full R35 optimizer let m=mu, feasible old stable/clique weights u,v, y=1/p (including max original atom), original active mixture pi, R_z=pi_z/m_z, s,xi>0, t=s+xi, eta>0. Original stationarity:
    log(u_z v_z)=s log m_z + eta + xi log y - xi + xi R_z.
Every actual proper support at any feasible price trial and any probability has score <=0. Take the SPECIFIED nonempty disjoint X,Y, S=X union Y a proper original support, c=mu(S)>0, q=mu_S. Write x=q(X)>0, j=q(Y)=1-x, sigma=q_X, tau=q_Y. Let A=alpha_u(S), C=omega_v(S), P(S)=AC; define baseline feasible prices on S
    U=u/A, V=v/C.
These are explicitly normalized trial prices, not a local replacement optimizer. For the required sign e (0 nonedge, 1 edge), consumed prices are w=v if e=0 and u if e=1, and W=V or U respectively. W>=w, W<=1 on S. All tariffs in the statement use the ORIGINAL w. For actual old row-radius y_S=y(q on S), define
    Theta(S)=log P(S)-[sH(q)+E_q log(uv)],
    F_S=-Theta(S)-xi log y_S <=0,
    D_S=-F_S=Theta(S)+xi log y_S >=0.
Let b=max(y_S,x), Delta_S=D_S+xi log(b/y_S)=Theta(S)+xi log b >=0. For the real original active field put
    Rbar=E_q R, k_z=q_z [t+xi(R_z-Rbar)]_+,
    k0=t+xi p.
Then k_z<=k0 q_z, because R_z<=p and Rbar>=0. These are computed costs on the SAME owner; no new stationarity for a local optimizer.

For a real deletion E inside S, d_E=q(E), r=1-d_E>0, baseline normalized prices U,V restricted, stationarity gives their actual retained static score
    eta+xi log y-xi+s log c-log P(S) + xi E_{q|S minus E}R+s log r.
For an actual induced quotient of this retained graph, with trial entropy/price change Gain-Loss in UNNORMALIZED q units (entropy loss included), and true quotient radius <=(b+z)/r, the original proper comparison yields
    Gain-Loss <= r Delta_S
          + xi(sum_{a in E}q_a R_a-d_E Rbar)-t r log r
          + r xi log(1+z/b)
       <= Delta_S+k(E)+xi z/b.                          (100.1)
The second inequality uses -r log r<=d_E and takes the positive part of each genuine deletion price. This is the localized analog of the exact R99.2 invoice. In particular removing the exterior V minus S is NOT charged as a deletion of all that mass; its exact contribution is Delta_S, determined from the original restriction ranks and actual radius. The representative atom increase is explicitly paid by b. If the measured scope deficit is big, (100.1) does not give a contradiction.

## 2. Direct native theorem (the actual two banks, either sign)

Let n be the max mass on the literal e-cross arcs X by Y with original unaries sigma,tau and caps
    sigma_a tau_z / max(w_a,w_z).
In addition to full original score comparisons assume a static rebate Gamma>0 for every real substock X' of X with mu(X')>=mu(X)/2: for every pair of feasible trial prices on X',
    sH(mu_X')+E_{mu_X'}log(a_u a_v)<=-Gamma.
This is EXACTLY the fixed-H all-trial R50.B consequence if each such true conditional prior is covered by a fixed atom-power envelope (see section 4). No assumption about Y's sign relation or a joint law.

Set
    D=max(1,16/(exp(1) Gamma)), beta=exp(-Gamma/16),
    d=min(1,Gamma b/(8 xi)),
    B_e=Gamma x+k0(3+2 1_{e=0}/d)+2 D |log(1-beta)|.
**Theorem 100.1.** On the SPECIFIED real cut,
    B_e n >= [Gamma x/2-Delta_S]_+.                       (100.2)
The price normalizations used in proof never change the definition of n. A small Delta_S is a measured condition, not a consequence of merely H-freeness.

Proof. If n>1/2 the claim follows from B_e>=Gamma x and Delta_S>=0. Suppose n<=1/2. In an actual mincut delete X0 and Y0 so
    sigma(X0)+tau(Y0)+
      sum_{a in X',z in Y':az=e} sigma_a tau_z/max(w_a,w_z)=n,
where X'=X minus X0, Y'=Y minus Y0. Thus c_X=q(X')>=x(1-n) and q(X0 union Y0)<=n. In particular X' qualifies for Gamma, including at the boundary. All arc charges use the actual required e. Their absolute native sum with q and W prices is <=x j n, since W>=w. Raw q cross mass is no greater. Choose an actual a0 in X' minimizing q of its e-neighbors in Y'; by the raw mass bound, this q mass is <=j n/(1-n). Delete exactly those Y' labels, leaving Y'' uniformly opposite e to a0. Total q deletion so far <=3 n, hence k cost <=3 k0 n. We do NOT change banks, assign new endpoints, assume uniformity of other X' labels, or use a path in place of an edge.

Contract the REAL X' to its true representative a0, now with q mass c_X. The opposite bit to each Y'' vertex is its literal representative bit. The only possible wrong actual cross bits are e; their absolute native tariff
    E_err=sum_{a in X',z in Y'':az=e} q_a q_z/max(W_a,W_z)<= x j n.
For each sign take the actual optimum feasible local prices a_w under q_X' and its saturated homogeneous-packet law (the finite log-price/KKT packet identity). Clip each included label by min(1,D a_w/W_local_old), using U or V for the relevant old normalized price. Its expected total *old normalized* weight T_w and weighted incidence satisfy
    T_w>=exp(-g_w-1/(exp(1)D)),   weighted incidence <=D q_X',
where g_w=Phi_w(q_X')-E log W_local_old. This is R50's actual packet clipping: E(W_local_old/a_w)<=1 by feasibility tested against the saturated local packet law; Jensen on min(W_local_old/a_w,D) and E log_+(ratio/D)<=1/(exp(1)D). Since the real optimized pair static score <=-Gamma,
    log(T_u T_v)-sH(q_X')-E_{q_X'}log(UV)>=Gamma-2/(exp(1)D).
No old price was reoptimized on another owner.

For each type set its trial representative weight to T_w. An exterior vertex compatible with a0 in this homogeneous type receives relative debit d_z equal to the expected cheaper-endpoint conflict cost between that exterior vertex and the clipped actual packet, divided by its own normalized old price and truncated to 1. Other exterior vertices have zero debit. There is only one possible conflict sign, namely e. Then
    sum_z q_z d_z <= D E_err/c_X <=2D n.                 (100.3)
Indeed expected weighted inclusion of each real a in the packet is at most D q_a/c_X, and the cheaper-endpoint loss divided by the exterior old price gives 1/max(W_a,W_z) after canceling the consumed source price. The opposite homogeneous type has no conflict in a lifted set containing the representative, since it is incompatible with all exterior vertices. For any actual homogeneous quotient set not containing a0, exterior trial prices are bounded by baseline feasible U,V. For a set containing a0, lift it by the clipped true packet; discard fully debited exterior vertices before repair, then delete cheaper endpoints of every remaining real conflict, counting expected cost at most the sum of the authorized exterior debits. Actual surviving homogeneous weight <=1 under the normalized baseline prices on S. Thus the trial vector on the LITERAL induced quotient is feasible. This proves feasibility without assuming the nominal contraction was an induced subgraph of a modified graph.

Mix each entire trial vector with baseline feasible restricted representative prices (which refer to the real induced representative graph), taking trial fraction beta. Rep product loses at most -2log beta=Gamma/8. Exterior log loss in unnormalized q units <=2D |log(1-beta)| n by convex chord log(1-beta d_z)>=d_z log(1-beta). Clipping loss <=Gamma/8.

Radius check: enlarged atom c_X<=x<=b; representative open row can see only old neighbors. For e=1 every surviving exterior is nonadjacent to a0, so no radius inflation. For e=0 positive representative adjacency can inflate an exterior row by at most the q-mass of real nonneighbors in X'. Total q-weighted inflation <=E_err. Delete all exterior labels whose inflation exceeds d c_X, paying q mass <=E_err/(d c_X)<=2n/d and k cost <=2 k0 n/d. For the rest, natural quotient radius <=(b+d c_X)/r. Restrict prices again to this actual graph; feasibility remains, and deleted labels never restored. Radius debit in (100.1) <=xi d c_X/b<=Gamma c_X/8. If e=1 take z=0 with no radius-deletion bill. If X' were singleton the static rebate would be impossible (choose both prices 1), so a genuine contraction exists; if no exterior survives, the same actual singleton quotient comparison is valid with the enlarged atom in the radius.

Apply (100.1). Remaining log-price/entropy gain after all rep and radius losses is at least Gamma c_X/2. Thus
    (Gamma/2)x(1-n) <= Delta_S+
       [k0(3+2 1_{e=0}/d)+2D|log(1-beta)|] n.
Rearrange and enlarge coefficient Gamma x/2 to Gamma x. This proves (100.2) with the explicit B_e, including n>1/2 as above. QED.

Compared to R52, the paid splitter is not allowed to use a foreign tester: this is a direct gate on X,Y with the correct e and the exact native definition. The price is the explicit Delta_S. This test may be nontrivial even when the earlier static two-bank gain estimate applied separately against the GLOBAL owner cannot close. It is not claimed to dominate all earlier native criteria.

## 3. Exact atlas bookkeeping: no duplicated exterior charge

For any finite actual law of reached scopes S_h=X_h union Y_h (proper), probability lambda_h, original conditional q_h, c_h=mu(S_h), x_h=q_h(X_h), b_h=max(y_h,x_h), set rho=sum lambda_h q_h, where rho is their actual mixture, not automatically mu. Then stationarity gives the identity
    sum_h lambda_h Delta_h =
       -eta+xi[log p+1-E_rho R]
       +s[D(rho||mu)+I(h;Z)] + E_h log P(S_h)
       +xi E_h log b_h.                                 (100.4)
Here h,Z have their joint law lambda_h q_h; entropy chain rule gives the actual average KL sum E log(1/c_h)=D(rho||mu)+I(h;Z). All rank terms are genuine original S_h ranks. If rho=mu by an actual fractional atlas, the active term cancels, leaving -eta+sI(h;Z)+xi E log(p b_h)+E log P(S_h). No density of conditional histories is assumed. The potentially very negative log P terms are retained rather than dropped. Radius includes source contraction atom b_h.

Apply (100.2) to each SAME literal scope and sign with its own verified Gamma_h; even histories sharing labels are not treated as independent. Thus
    E_h B_{e_h} n_h >= E_h[Gamma_h x_h/2-Delta_h]_+
                       >= [E_h Gamma_h x_h/2 - E_h Delta_h]_+. (100.5)
A positive measured average slack in (100.5), with a controlled upper bound on B or a subsequent genuine grade-weighted replay, forces same-history native width. No need to reassign the tester after a global R99/R52 law. This identity concerns the actual history marginal; it does not yet assert all projections of an original h-record law from native n_h alone. The R62/R81 actual replay constraints remain necessary for that upgrade.

## 4. Quantitative hard-scale applicability and gap

For a fixed reached physical atom-grade a exp(-1/s)<m_z<=a, if mu(X)>=p^-A a^(ds) (A,d fixed), every half-retained real X' has conditional prior <=2 p^A m_z^(1-ds) and thus the R50.B rebate Gamma=xi L_H/2>=xi,s, with L_H constant_H log(1/lambda)/lambda, lambda=s/xi. Source nontrivial by hard maximum atom. More general stocks satisfy the analogous actual paid-envelope test. The scope may include a different age on Y, but the proof only uses the static rebate on X. There is no comparable-age assumption for the other bank.

At the grade, 1/Gamma<=1/s; the fixed-H age estimate of R50 gives log(1/a)>=c_H s^-2 log(1/s) on retained paid grades, so any fixed power of 1/Gamma or its logarithm is bounded by a^-O(s). Also d>=min(1,b/8)>=x/8, since Gamma>=xi; x>=mu(X). k0=t+xi p<=O(p) eventually. If measured positive slack Gamma x/2-Delta_S>=p^-A' a^(d's), (100.2) supplies n>=p^-O(1) a^O(s) on the literal same cut, adequate for the relevant grade-native amplification only after the actual retained-history hypotheses R62/R81 are verified. No paid width is inferred from nonemptiness alone.

However fixed H and the full exact owner have NOT been shown to force Delta_S<Gamma x/2 on arbitrary reached fixed banks, or positive averaged (100.5). In particular when S is very narrow and x comparable to 1/2, the representative atom radius b>=1/2 may cost xi log(1/y_S) even if S had a strong radius rebate. The guaranteed fixed-H Gamma may be much smaller than this bill, and the actual scope information term s log(1/c) can be huge in ultrafine histories. Neither R71 nor R52 bounds this exact localized deficit on the prescribed cut. This is the remaining implication, NOT a proved inequality. No solution of Narrow-role width or general EH is claimed.

A simple finite obstruction to dropping Delta_S even with a strong static rebate: take an edgeless original stock of n labels, uniform m, feasible u=1/n,v=1, and proper S of N labels split evenly into X,Y. The normalized scope product prices are U=1/N,V=1, y_S=1/N and b=1/2. Thus Theta(S)=(1-s)log N and Delta_S=(1-s)log N-xi log 2, whereas every half-retained X' has static optimum -(1-s)log|X'| <=-(1-s)log(N/4). Required positive native n=0 identically. This fixture satisfies the real static rebate for both banks, but NOT the full positive hard optimizer and is not an EH counterexample. It demonstrates the necessity of the score-deficit test in this proof rather than a failure of (100.2).

Finite checks are in experiments/check-dot3-round100-localized-cut.js. They exhaust actual bipartite mincuts on small finite graphs, construct arbitrary genuine clipped packets, check the literal trial quotient feasibility against every homogeneous set, verify actual debit, anchor deletion and radius bounds. They are NOT tests of a full hypothetical optimizer or Lean certification.
