# Round 46 — Uniform actual thinning and soft original-price fold

**PROVEN tools; PARTIAL for arbitrary fixed-H NRW.** This note combines the original R35/RP1 comparison and R45.P1 nested actual fold with fixed-H uniform rounding. All prices are original. No comparison on a new owner is used.

## 1. Uniform physical rounding, including native contents

Work on a hard R35 owner with actual original labels, masses m_z>0, M=max m_z, original stable/clique weights u,v, u(V),v(V) homogeneous budgets one, and u_z,v_z≥K0 m_z^s for K0=exp(-xi)p^-xi. Here s,xi→0, M≤p^{-(1-o(1))/s}. Use the stabilized fixed-H hereditary input: for some v in H, J=H-v has the relative EH estimate h_J(n)≥c_J n^delta on J-free members of the class. In a hypothetical general EH contradiction one chooses the finite stabilized class/minimal absent H **before** its owner. Without that input, the fixed-H uniformity theorem below is conditional on the specified relative EH.

For each j≥0 let b_j=M 2^-j and L_j={z:b_j/2<m_z≤b_j}. Put mu_j=mu(L_j). A real homogeneous set in L_j has at most (K0(b_j/2)^s)^-1 labels, in either sign. If the class of actual open neighborhood traces on L_j shatters W of size at least |J|+ceil(log_2(|J|+1)), then W omits J. Otherwise fix an actual induced copy of J in W and prescribe the missing H-vertex word on it. Vary bits arbitrarily on the other shattered labels. There are >|J| distinct physical witnesses, at least one outside the copy, giving H. Thus EH(J) gives
    VC_j ≤ C_H K0^(-1/delta) b_j^(-s/delta).
The constant can absorb the small shattered sets and 2^(s/delta). This is a local grade bound, not a global bounded-VC assertion. Sauer's elementary bound gives at most (3/b_j)^(VC_j+1) traces. Complement/open-nonedge and equality restrictions add at most a factor polynomial in 1/b_j per pin. Any conjunction of ≤r actual signed/equality pins, with arbitrary actual pins chosen even AFTER rounding, has log trace count ≤C_H (r+1)K0^(-1/delta)b_j^(-s/delta)log(4/b_j). Intersect with any single predetermined bank, or with polynomially many predetermined banks (add log of their number). An additional fixed finite collection of numeric-price threshold tests adds O(log(4/b_j)) each. This also covers a polynomial-size Boolean circuit at the corresponding extra log counting cost; not every Boolean function of polynomially many pins simultaneously.

**Lemma 46.U.** Let independent actual Bernoulli variables B_z have arbitrary individual means t_z, possibly obtained by conditioning on any earlier random data. For fixed nonnegative test weights h_z≤C p^A m_z^(1-ds), where d,A fixed and s(2d+1/delta)≤1/2, and r≤p^B with B fixed, the expected supremum over all the foregoing actual signed cells C of
    |Σ_{z∈C} h_z(B_z-t_z)|
is at most
    C'_H C p^A sqrt(r+1) K0^(-1/(2delta))
      M^((1-(2d+1/delta)s)/2) sqrt(log(4/M)),                    (46.U)
with the harmless additional polynomial factors for the indicated fixed bank/threshold counts. This is p^-omega(1). Uniformity in the means t_z is exact, so conditioning on common data before the independent labels is allowed.

Proof: on grade L_j, sum of squared h_z ≤(C p^A)^2 b_j^(1-2ds)mu_j (use 1-2ds≥0). For each physical trace, bounded-variable Hoeffding mgf and log-sum for finitely many signed traces bound the expected absolute supremum by sqrt((Σ h_z²)log(2#traces)/2). Sum these upper bounds over grades, then Cauchy-Schwarz using Σmu_j=1; Σ b_j^(1-(2d+1/delta)s)log(4/b_j)≤C M^(1-(2d+1/delta)s)log(4/M) since the exponent ≥1/2. All zero grades may be omitted. This proves (46.U), independently of |V| or min m. For a finite polynomial number of colors with independent draws PER PHYSICAL LABEL (colors within each label need not independent), union the expectations. For price factor 1/max(w_z,a) with any a>0, write it as (1/w_z) times min(1,w_z/a); the latter is monotone in w_z and is a mixture of its threshold indicators. Apply the same uniform bound with h_z/w_z≤C p^A K0^-1 m_z^(1-(d+1)s), using the extra threshold count; finite products follow by iterated layer cake with fixed additional factors. This preserves literal native row content on any tested cofiber, including tiny raw-mass ones, provided the actual unnormalized weights have the stated atom cap. No division by a superpolynomially small conditioning mass is allowed. Hence polynomial positive native content survives polynomially many random disjoint color restrictions, simultaneously for adaptively chosen finite-pin words. It does NOT create absent signed continuations or pay every arbitrary adaptive Hall subset; the family is as counted.

## 2. Original soft prior deletion, exact score invoice

Recall R35(2), original active mixture theta and pi_z=p m_z theta_z, original y_V=1/p in fixed sparse orientation. Let T be actual nonempty support and w' a feasible change of one old price on T (other price unchanged). Given k_z∈[0,1] with supp(k)=T, r=Σ m_z k_z>0, A=p max_{R} Σ_{z∈R} m_z k_z over actual old sparse open rows and singletons (or just legitimate centers in T), R35 yields
    Σ m_z k_z log(w'_z/w_z) + eta r 1_{T proper}
    ≤ Σ_z [s m_z(1-k_z+k_z log k_z)+xi pi_z(1-k_z)]
        -t(1-r+r log r)+xi r log A.                             (46.S1)
Here t=s+xi, 0log0=0. Indeed use prior m k/r on T, y_T≤A/(pr), expand original KL and active drift. In particular A≤1 with all old rows. No independent reoptimized comparison prices.

Use R45.P1's actual ticket, target union U, record subset J_cut, real donor deletion D disjoint from U and containing all source labels of J_cut. R45 gives feasible w'_z=w_z[1+epsilon(g_z-E_z)] on V\D, g_z=G_z/w_z with g=0 off U, and 0≤g,E≤1; E_z is the nested actual turn charge. Let ell=log(1+epsilon), c=-log(1-epsilon), x_z=-log(1-epsilon E_z)≤c E_z. Since (1+epsilon g)(1-epsilon E)≤1+epsilon(g-E), and log(1+epsilon g)≥ell g, the actual gross G=ell Σ_{b∈U}m_b g_b obeys the following. Choose k=0 on D, 1 on U, optimize independently outside U∪D at k_z=min(1,exp(-(x_z-xi pi_z/m_z)_+/s)). With a_z=xi pi_z/m_z the exact exterior price is
    phi_z(x)=m_z x if x≤a_z; otherwise
             m_z[a_z+s(1-exp(-(x-a_z)/s))].
Thus
    G+eta r ≤ kappa(D)+Σ_U m_z x_z+Σ_out phi_z(x_z)
                   -t(1-r+r log r)+xi r log A.                 (46.S2)
kappa=s mu+xi pi. If D empty use the proper indicator as in S1; for a nonempty actual record J_cut there is a donor. In (46.S2), phi≤min(m_z x, kappa_z), no radius cost added separately. If h=(x-a)_+/s, b=Σ_out m_z min(h,1), d0=Σ_out m_z(1-exp(-h)), then b≥d0≥(1-e^-1)b. Refund against the hard old min cost is at least s(b-d0)+t(mu(D)+d0)^2/2-xi r log A≥t[mu(D)+(1-e^-1)b]^2/2. This helps even for saturated exterior deletions. The row-active-dominated case x≤a and tiny donor mass can still have zero scalar refund.

## 3. Scaled nested fold, one common row/entropy toll

Use k=1_U+L 1_{V\(U∪D)}, L∈(0,1], r=u+L(1-u-mu(D)), u=mu(U), B_U=p max_{R}mu(R∩U), all true old sparse rows including singletons. Exact KL entropy sum is
    Σ m k log(k/r)=u log(1/L)+r log(L/r)
             ≤u[log(1/L)-1+L]+L mu(D).
Also A≤L+(1-L)B_U, and log(A/r)≤A/r-1. Thus (46.S1) with x_z≤cE_z gives
    G(J_cut) ≤ cΣ_U m_z E_z + L[cΣ_{out\D}m_z E_z+kappa(D)]
                 + A_U,                                       (46.S3)
    A_U=s u f(L)+xi(1-L)(B_U-pi(U))_+,
    f(L)=log(1/L)-1+L.
A possible positive eta r was dropped. This inequality is simultaneous for EVERY legitimate actual subset of records and EVERY compatible D using this SAME physical ticket. It therefore pays the exact R45.P1 nested network: scale each nondesignated receiver/intermediate arc and each real original deletion sink kappa by L; keep designated U arc and terminal ceilings unchanged; add one common sink of capacity A_U reachable from every record. Indeed any cut that selects records has this extra bill plus precisely (46.S3)'s nested turn and deletion quantities. Empty cut is trivial. Thus all original gross is paid; all receipts into U retain exactly the old R45 arc/unary/third-record bounds. All exterior/deletion bills together ≤L t+A_U. The additional sink is one ticket cost, not one charge per tag or per condition. Even arbitrarily many finite actual slots are allowed.

Alternative stronger endpoint L=0: restrict the feasible w' directly to **U alone** (if U nonempty); the actual prior mu_U yields
    G(J_cut) ≤ c Σ_U m_z E_z + A_U^0,
    A_U^0=s u log(1/u)+xi(B_U-pi(U))_+.                          (46.S4)
Use y_U≤B_U/(p u), u log(B_U/u)≤B_U-u, drop favorable eta if U proper, and use actual old active drift. No donors inside U. This pays a nested network with ONLY designated receivers and one common loss A_U^0. For U near all of V, the entropy term tends to zero; for balanced broad U of any constant width it is O(s), no need old t threshold. It is not obtained by taking f(L)→∞ in the cruder (46.S3). More exact radius/entropy can be retained before linearizing: for L>0 use r log([L+(1-L)B_U]/r)+r-π(U)-Lπ(V\(U∪D)); actual max row and proper eta remain available. Common row reference cannot silently be replaced by individual peaks.

This note is independently audited internally. Conditional on physical target lottery data, (46.U) gives uniform true B_U concentration and original π concentration, with no union over |V|. A separate elementary fallback trims rare bad physical row centers, not hypothesized VC of whole V. See the level-Poisson synthesis for arbitrary target priors, removal of high-congestion-only obstruction and source-pool sharpening. Neither (46.S3) nor (46.S4) forces an arbitrary pinned pair if the remaining common loss or off-bank shifts pay its gross.
