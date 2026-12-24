# Round 121 — Sign-specific row-separator payment and a stationary fine-scale obstruction

**PARTIAL / Narrow-role width OPEN.** R120's balanced bank mask yields a genuine paid separator, but its two-rank demand can come entirely from the WRONG sign for the desired native arc. We make the criterion sign specific and give its exact internal/foreign contrast invoice on the original cut. We then construct a fixed-P5-free stationary family with arbitrarily cold genuine sparse-sign matching, actual atom-power row caps, both old rank weights exactly fixed-prior optimal, the quantitative R120 separator itself, p tending to infinity and ultra-fine atoms. The full hard singleton and positive/proper-score conditions fail, and the desired compatible occupancy is identically zero. This clarifies why even the strong paid row dual cannot by itself close the original width gate, and why the hard optimizer must be used beyond stationarity and fixed-prior ranks.

Synced HEADs, other branches unchanged: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 07600c075ff9e9530b1c2a3b30be3cf472914d72, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R120.2/.7, original hard singleton floor. No new agents or Lean.

## 1. Sign-specific correction and exact physical invoice

Use exactly the original full optimizer and the notation of R120, with two disjoint physical banks B,Y, c=m(B), d=m(Y), lambda=c/(c+d), O outside both, W=cd/(c+d). For each bank label the two original log gains a^u,a^v are defined by maxima of actual old homogeneous packets excluding the ENTIRE opposite bank. Fix a required adjacency sign e. Its compatible old rank w is v for 1, u for 0.

**Theorem 121.1 (sign-specific separator).** Replace g_z throughout R120 by ANY chosen demand
    0<=g_z<=m_z[-log a^u_z-log a^v_z]
on the two banks, zero elsewhere. In particular one may, and for native purposes should, use only
    g_z=m_z[-log a^w_z].
With G=sum g_z, C=s C_ent from the R120 balanced prior budget, Delta0=G-C>0, the entire paid separator (120.4)--(120.7) remains true with this G and b'_z=(s+xi)m_z+xi pi_z+g_z.

Proof. The actual upgrades of both old rank prices on each retained induced graph are feasible as before. Their expected retained gain is at least the sum of the chosen demands G-g(F), since each active bank is retained at its original expected mass unless physically deleted. All other terms of the exact R120 score comparison are unchanged. The high-row-pair vertex-cover argument and the same minimax apply verbatim, as does the stationary upper bound on b' because g_z<=-m_z log(uv). This proof selects demands before optimization; it does not condition or replace old priors. QED.

Here the genuine separator must be paid by the demand of the REQUIRED compatible sign if that version is used; positive wrong-sign gains alone are no substitute for it. Even in the selected version a separator is not yet a native return.

Let e be the chosen sparse orientation sign (if it is not, the active open rows give the opposite sign, so no direct cap below). Use the actual pair law nu^+,nu^- of R120. For row ell write b(ell)=E_{m_B}ell and y(ell)=E_{m_Y}ell. Let
    contrast = E_{nu^+}(b-y)+E_{nu^-}(y-b).
Separately define actual quantities:
    I = sum_{center a in B,j} nu^+_{a,j} b(ell_{a,j})
       +sum_{center a in Y,j} nu^-_{a,j} y(ell_{a,j});
    J_+ = sum_{a in Y,j} nu^+_{a,j} b(ell_{a,j});
    J_- = sum_{a in B,j} nu^-_{a,j} y(ell_{a,j});
    F = sum_{center a in O,j}(nu^+_{a,j}-nu^-_{a,j})
                                         (b(ell_{a,j})-y(ell_{a,j})).
Atom rows have zero contribution to J_+,J_- by disjointness. Thus the J terms are literally genuine sparse required-sign cross edges, while I is internal bank incidence (including atom tests), F a signed foreign-center incidence effect. Dropping nonnegative subtracted bank terms proves the exact inequality
    contrast<=I+J_++J_-+[F]_+.                             (121.1)
Define
    Z=Delta0/(2xi p W)
        +L/(c+d) inf_k sum_O m_z|D(z)-k|
        +(lambda S_++(1-lambda)S_-)/W.
R120.5 yields contrast>=Z. This includes the actual exterior compensation penalty and nonnegative near-active slack; no need to ignore them.

**Theorem 121.2 (same-cut receipt or internal/foreign bill).** Let actual original bank priors sigma,tau satisfy m|B<=D_B sigma and m|Y<=D_Y tau, D_B,D_Y>=1. Let n be the true specified-cut native maxflow with arc cap sigma_x tau_z/max(opposite old price). Write
    R_Y=max_{a in Y}(4 b'_a/(Delta0 m_a)),
    R_B=max_{a in B}(4 b'_a/(Delta0 m_a)),
    C_+=max(1,R_Y) D_B D_Y/c,
    C_-=max(1,R_B) D_B D_Y/d.
Then
    J_+<=C_+ n,  J_-<=C_- n,
    I+[F]_+ >= Z-(C_++C_-)n.                              (121.2)
Proof. For J_+ use the genuine array on physical x in B,z in Y
    Q_+(x,z)=nu^+_{z,open} m_x/c 1_{G_sparse(x,z)=1}.
Its total is exactly J_+. Original caps give Q_+<=R_Y m_z m_x/c; its receiver unary <=R_Y m_z, source unary <=m_x/c. Division by C_+ respects both old bank priors and product sigma tau, hence respects the actual native arc cap (opposite price<=1). Similarly J_- is paid using the genuine array nu^-_{x,open} m_z/d and C_-. Each furnishes its own lower bound on the same n; do not sum unscaled flow masses. Combine these bounds with (121.1) and R120.5. QED.
R120's exact (120.6) upper bounds each R_z by (4/Delta0)[s log(1/m_z)+s+xi(log p+2)]; these measured maximal old ages cannot be replaced by a polynomial unless that condition is checked. The atom-power caps permit separately clipped grades, not a gratuitous full-bank uniform cap.

This theorem isolates the exact obstacle for the new route: a sufficiently paid separator with low native capacity must draw its contrast from same-bank physical incidences or from exterior centers. Only if those original-price terms are bounded appropriately does it prove required-sign return. They are NOT bounded by the equality of mean exterior fields alone.

## 2. A fixed-H stationary obstruction satisfying the R120 two-rank dual itself

Here is a family with all row and rank quantities explicit. It is an obstruction to dropping full hard comparisons and compatible-sign demand, NOT a counterexample to R120 or to EH.

Let k>=3 integer, p=2k,
    s=1/k^2, xi=s sqrt(log k),
    N>= max(4, ceiling((2k)^(2/s))).
Take k disjoint actual components, each with two N-label cliques X_i,Y_i and cross edges EXACTLY a perfect matching x_{i,j} y_{i,j}. Distinct components anticomplete. Prescribe B=X_1,Y=Y_1 and required sign e=1. The graph is fixed-P5-free: each component is co-bipartite, so every independent set within it has size<=2 and it cannot contain the independent triple of P5; an induced P5 is connected, so would be within one component. No changing H.

Use original uniform prior
    m_z=1/(2kN),
and old prices
    u_z=1/(2k) for stable sets, v_z=1/N for cliques.
They are exactly feasible: alpha=2k, omega=N, and u,v are fixed-prior log-optimal, not just lower bounds. To see optimality use the following true saturated laws. A stable packet independently chooses a uniform nonmatching cross pair in each component; every label has probability 1/N and weighted incidence m. A clique packet chooses one of the 2k full actual banks uniformly; every label has probability 1/(2k), again weighted incidence m. For any feasible w' of that type, E_m log(w'/w)<=E_m(w'/w-1)=E_packet[w'(packet)]-1<=0.

Each vertex's actual degree is N, so original sparse orientation is adjacency for k>=3, y=1/(2k), p=2k. The uniform distribution on true open rows is active and has theta_z=1/(2k), R_z=1, pi_z=m_z. Define eta from the exact displayed old score:
    eta=(s-1)log(2kN)+xi log(2k).
Because uv=m, one has literally, for every vertex,
    log(uv)=s log m+eta-xi log p+xi(R-1).
Thus the original **stationary identity is exact**, both old weights fixed-prior optimal, and not only some unverified row mixture. The negative eta below is crucial.

The bank priors sigma,tau uniform on N labels have ratio 2k=p to original m, hence meet polynomial density bounds even in the weak-law convention. Real required-sign law uniform over matching edges has mass one and exact bank unaries. Native actual old consumed price u=1/(2k), so each matching cap=2k/N^2, and all arcs can be saturated for N>=2k. Native optimum exactly
    n=2k/N.
Under the chosen N this is smaller than every fixed inverse polynomial of p (and of the polynomial bank density p). The whole atom scale is ultra-fine: max m<=p^{-2/s-1}; s,xi tend to zero, s/xi=1/sqrt(log k), (s/xi)log p grows like sqrt(log k), so even that commonly used necessary hard scale is not excluded by the construction. Other essential hard assumptions do fail as shown below.

## 3. Exact two-rank occupancy and paid quantitative separator in that family

For x in B, excluding Y still permits its whole clique B, so the REQUIRED compatible clique gap is ZERO. Its old stable maximum outside Y containing x uses one vertex in component 1 and two in each other component, weight 1-1/(2k). Same for every y in Y. Put ell_k=-log(1-1/(2k)). Thus with R120's two-rank g, on B union Y:
    g_z=m_z ell_k,      G=ell_k/k>=1/(2k^2).
All its positive occupancy is the WRONG stable sign relative to the required sparse edge. With lambda=1/2, c=d=1/(2k), L=1/2 (exterior tilt bound), R120's budget is
    C=s[log 2/k+(1-1/k)/16].
For k>=3, this is strictly less than 1/(2k^2), so Delta0=G-C>0.

Take nu^+ uniform over the N actual open rows centered in B, nu^- uniform over the N actual open rows centered in Y. They can be paired independently as true row labels. These rows are ALL saturated in the chosen radius. Their field difference D is exactly
    D(x)=1-2/N on B, D(z)=-(1-2/N) on Y,
    D=0 on the entire actual exterior.
Indeed each true row sees all same-bank labels except itself, and exactly its matching label across banks; exterior labels are in other components and see none of these centers. Thus exterior mean-field equality is literal and exact.

On these centers, b'_z=m_z(s+2xi+ell_k). Since Delta0<=G=ell_k/k, 4 b'_z/Delta0>=4 k m_z=2/N, exceeding each row unary 1/N. Therefore the exact R120.4 paid cap is satisfied. Its full (120.5) left side is
    lambda(1-lambda)(c+d)*2(1-2/N)=(1-2/N)/(2k),
since slacks and exterior penalty vanish. Its required RHS is
    Delta0/(2xi p)<=ell_k/(4 sqrt(log k)).
For k>=3 and N>=4 the displayed left side is larger: ell_k<=1/(2k-1), the left side>=1/(4k), and (2k-1)sqrt(log k)>k, so the RHS is strictly smaller than 1/(4k). Hence the quantitative R120 separator itself, not just a vague mean contrast, holds in the explicit stationary family.

In (121.1) the aligned cross J terms are zero for these chosen nu (nu^+ centers B and nu^- centers Y), F=0 and the contrast is supplied by the INTERNAL incidences I. Native n is still superpolynomially cold. Both old-price laws and all physical row identifications are exact. This refutes any implication from full R120 two-rank separator, fixed H and stationarity alone to a polynomial required-sign receipt.

**Complete hard-hypothesis audit.** eta=(s-1)log(2kN)+xi log(2k)<0 for every such k,N and tends to minus infinity; thus not the hypothesized positive hard owner, and full global optimality over support/priors fails (even singleton trial score is 0). The hard singleton bound uv>=K m^s fails badly:
    uv/(K m^s)=e^{xi}p^{xi} m^{1-s}->0.
There are large actual homogeneous sets, omega=N, so no EH counterexample. There are also proper modules (components), hence the full hard primeness conclusion is absent. Finally the SIGN-SPECIFIC G of Theorem121.1 is ZERO, so there is no sign-specific positive Delta0 from this fixture. Those are exactly why the example cannot refute the actual universal width statement under all full hard assumptions. It identifies which hypotheses a future argument must really exploit; small atoms, correct fixed-prior optima, stationary fields, global scale p and external mean equality by themselves are insufficient.

## 4. Audit and first remaining implication

Finite deterministic JS checks: 9,998 integer-k cases for the exact gain/cap/separator inequalities (using moderate N>=100k for numeric stability, while the algebra above covers the much larger chosen N); 300 actual random binary-row contrast decompositions and 2,700 exact real cross pair cap tests. The graph construction, rank optimality, stationary equality, superpolynomial comparison and same-carrier theorem are proved algebraically, not inferred from experiments. No independent new agent or Lean proof.

The missing implication is now sign specific: force a true paid required-sign arc on the original cofibers from the full positive/proper/singleton hard optimizer and actual legal weak pair law, including the case of absent compatible occupancy. If using a positive compatible occupancy, force the internal/foreign separator invoice (121.2) to fail or to produce a real native return; the countermodel shows why two-rank gain and row separator alone cannot substitute for this. Full narrow-role width OPEN; general EH OPEN.
