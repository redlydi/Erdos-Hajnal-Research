# Round 29 — whole-bank repeated-guard compression for strict overlap

**PROVEN finite structural and entropy bound. General strict overlap closure and EH remain OPEN.** This is stronger than erasing one guard from one fixed profile: an arbitrarily large repeated physical guard family can be compressed as a whole, with NO minimum code-cell width in the rank bound. Uses actual 110/011 absence, not pairwise independence of separate witnesses.

## 1. Physical obstruction and repeated probes

Take actual disjoint D,A,B, on the same original stable cap alpha_u(G)<=1, old mu and f_x=u_xv_x>=K0 mu_x^s, K0=e^(-xi)p^(-xi). Assume there do not exist distinct real x,y1,y2,y3 in D, a in A,b in B such that x sees all y_i, misses both guards, and the a,b bits on y1,y2,y3 are 10,11,01. This is the independent-missed-role strict-overlap gate once the remaining genuine relaxed-lift signs have been arranged. Thus for every x in D, the actual supports N(a) cap N(x) cap D and N(b) cap N(x) cap D of x-negative guards are cross-laminar: if they intersect they are comparable.

Choose K_A finite lists of real A-probes and K_B lists of real B-probes; repetitions allowed. Keep actual donors hitting exactly one slot in EVERY list. For a donor its A-profile is the K_A-tuple of unique hit indices and its B-profile the K_B-tuple. Cells C_e are disjoint real stocks indexed by full e=(A-profile,B-profile). For ANY subfamily E of nonempty cells let P_A(E),P_B(E) denote the two actual profile projections, with cardinalities n_A,n_B.

PROVEN:
    sum_{e in E} alpha_u(C_e)
           <= C[(K_A+1)n_A + (K_B+1)n_B].                           (RG1)

There is NO width cutoff, no regularity of atom masses, and no interpretation of profiles as new vertices.

Proof. Fix x in some selected cell. For every other selected cell it truly touches, pick some actual y in that cell adjacent to x. Consider all markers in the lists which x misses. If y has no hit among x-negative A-markers, its entire A-profile is exactly that of x, so such cells number at most n_B. Analogously if there are no x-negative B-hits, at most n_A.

Otherwise choose one smallest (by actual mu mass) support on U=N(x) cap D among the x-negative markers hitting y, in both families together. Suppose it is an A-marker a. For any x-negative B-marker b that sees y, the supports intersect, and by cross-laminarity and minimality N(a) cap U is contained in N(b) cap U, equality allowed. Conversely every b containing that nonempty support sees y. Thus the ENTIRE x-negative B-marker hit pattern of y is determined by a, not by an independent choice of y. Within any B-list, there is exactly one x-positive slot; if no x-negative slot hits y, that own slot must be y's unique hit. Hence the full B-profile of y is uniquely determined by the chosen a. The A-profile of y has K_A slots, so at most K_A choices of that minimal a for each A-profile. Similarly a smallest B-marker gives at most K_B possible A-profiles per B-profile. Thus x touches at most L=(K_A+1)n_A+(K_B+1)n_B selected cells. This counts genuine neighbors even if they lie in very thin cells. Repeated actual marker occurrences cause no problem: a slot carrying a marker repeated in its own list cannot be an occupied unique positive slot; different lists can repeat labels and are just separate coordinates.

Choose a fixed maximum true stable witness in every cell. Independently activate each cell at rate 1/(L+1); retain a vertex only if no touched foreign cell is activated. Expected original stable rank at least sum alpha(C_e)/(e(L+1)), since the survival factor is at least exp(-1) conditional on own activation. Stable sets are on distinct physical cells, and all cross edges that would survive are removed. Original stable cap proves RG1 with an absolute constant C. This argument uses ONLY the local no-corner promise for the actual x inside each selected source cell. Do not apply it to a new replacement-reservoir cell whose vertices are not eligible apexes.

## 2. Capacity and entropy, without clipping narrow cells

For each e let b_e=alpha(C_e)>=K0 mu(C_e)^s. For every E, RG1 is the exact fractional Hall condition for splitting edge demand b_e among its two endpoints A-profile and B-profile, each with capacity C(K_A+1) or C(K_B+1), respectively. Use this finite network to choose a stochastic endpoint V given the actual code E=e, with probabilities b_{e,v}/b_e (zero allocations never selected). Denote by J the side ERASED, so V consists of J and the retained whole profile. Let the random donor law be mu on the disjoint occupied cells, normalized by their total old mass w>0. As in Round 28 fractional orientation, conditional Gibbs' inequality with subprobabilities b_{e,V}/max endpoint capacity gives

    H(E | V) <= log(C(max(K_A,K_B)+1)) + E log(1/b_E) + H(V|E)
             <= s H(E) + s log(1/w) + xi(log p+1)
                  + O(log(K_A+K_B+2)).                               (RG2)

A whole profile, possibly comprising many real markers, is now the erased object. This is a finite result even with arbitrarily many tiny occupied cells. The code law is the actual vertex law, not uniformly selected indices.

A separate actual marker-product capacity follows as well. If each list in a side has length roughly reciprocal of that side's fixed dyadic hit lower bound d_A,d_B, replicate the one-hit expectation argument of Dot-3 cbbe243: for any collection F of actual tuples of K_A A-markers and K_B B-markers whose common D-neighborhood has width >=tau, conditioning one tuple of selected index slots on those actual labels leaves expected physical exact-one cell width >=c^(K_A+K_B) tau. A corresponding success probability >=c^(K_A+K_B)/2 follows by boundedness by the true full common width. Applying RG1 to wide successful cells and averaging projections yields

    rho_A^K_A rho_B^K_B(F)
      <= C^(K_A+K_B) (K_A+K_B+1) b_tau^-1
          [d_B^K_B rho_A^K_A(proj_A F)
             +d_A^K_A rho_B^K_B(proj_B F)],                            (RG3)

where b_tau=K0(c^(K_A+K_B) tau/2)^s; all C,c absolute after selecting the probe lengths with per-list no-other-hit probability bounded below. This is a real weighted Hall cut inequality on full actual marker-TUPLE banks. The capacity has fixed exponential-in-number-of-lists cost. It is not a assertion of common physical labels across unrelated tuples.

## 3. Adaptive erasure of an entire group in actual same-donor law

Assume every x in D has actual guard hit probabilities h_A(x),h_B(x) in [d_A,2d_A],[d_B,2d_B], d_A,d_B>=p^-A0. Let X~nu=mu|D and draw K_A actual A markers and K_B actual B markers independently GIVEN SAME X using their actual positive fibers. Set K=K_A+K_B. For fixed K (and also the stated quantitative growing version) there is J∈{A,B} such that
    I(X ; Z_J | J,Z_{-J}) is small,                                  (RG4)
where Z_A,Z_B are the entire actual tuples. Here is the full bound and transfer.

For every one-hit list use L independent trial arrays, L chosen so probability of failure of ANY of K trials' first-success tests is <=delta with delta<=K exp(-c L). Denote by P the original experiment conditional on joint success. The raw arrays are independent X before choosing first-success trials. Given fixed public raw arrays and first-success trial vector T, X is exactly distributed according to mu on the successful actual cell-group of mass w_mathcal T (because trial choices are deterministic given X and the arrays). Choose V by the fractional Hall assignment of RG2 in this history, erasing a stochastic whole side J. No width cutoff is used. Conditional entropy of the erased slot tuple given public, J and the retained slots is bounded by RG2. Averaging over true histories gives
    H_P(I_J | public,J,I_-J)
       <= s [sum_lists log m_l + log1/mu(D) + K log L + log1/(1-delta)]
            +xi(logp+1)+O(log(K+2)).                                  (RG5)
Indeed H(E|history)<=sum log m_l. For the width term, before success conditioning each raw array gives subprobabilities c_T of donor first-success histories, whose sum is <=1. Under P, average log1/c_T<=K log L+log1/(1-delta) (sum c_T log1/c_T <= success mass times entropy of T|success plus its own success surprisal, and averaging -z log z <= -(1-delta)log(1-delta)). The physical group width is mu(D)c_T. Empty histories carry zero probability.

Now remove all probe arrays. Reference R plants K independent actual positive markers conditional on X, one uniform trial and slot per list, with all other draws independent raw. Under the successful original experiment the likelihood ratio P_{X,U}/R_{X,U} <= (C L)^K/(1-delta), exactly as in Round 28. For each whole side j, let Q_j be the retained side's full transcripts and erased side's public arrays+trial indices. The reference S_j draws actual (X,Z_-j) as under R, plants the retained side normally, and samples the erased side public arrays and trials RAW independently given Z_-j. Under R the ratio R_{X,Q_j}/S_j is the PRODUCT over erased lists of (#hits in designated trial)/(m_l h_l(X)). On the successful P support all these hit counts are exactly one, each m_l h_l bounded below, so this ratio is <=C^K. Conditional choice of J=j costs at most 1/P(J=j). By KL chain rule and the actual independence in S_j,
    I_P(X;Q_j | Z_-j,J=j) <= O(K log(L+1))+log1/(1-delta)+log1/P(J=j).
Actual erased markers are functions of their arrays and erased slot tuple. Apply RG5 and average over J, paying entropy H(J)<=log2. Finally the actual original R_{XZ} is mixture cP_{XZ}+(1-c)R0 with c>=1-delta as in S2, since first-success markers have exactly their required independent-given-X law. Extend J on residual R0 by a fixed side. Its conditional mutual information is bounded by KL to R_{X,Z_-j} times the product of raw erased marker priors, at most log1/(1-c)+sum_erased log1/d_j. Hence
    I_R(X; Z_J | J,Z_-J)
      <= s[O(K log p)+log1/mu(D)] +xi(log p+1)
           +O(K log(L+1)+log(K+2)) + O(delta K log p+h(delta)).        (RG6)
For fixed K, mu(D) p-wide, L=O(log log p), this is o(log p). For growing K the displayed bound is a true quantitative bound, often o(K log p) if log L=o(log p) and delta=o(1). No assumption that the actual physical alphabet is polynomial.

## 4. True ordinary width ratio for whole-group erasure

For genuine marker tuple z, write W(z)=nu(all K markers hit) and W_-J(z)=nu(all retained markers hit). As in Round 28 S4, KL on the true all-erased-edge event gives
    E[-log R(X hits all erased | J,Z_-J)] <= I_R(X;Z_J|J,Z_-J).
The posterior X|Z_-J has density at most 2^(#retained marks) relative to ordinary conditional nu on W_-J, by the dyadic hit factors. Conditioning on J costs 1/R(J|Z_-J); the expected log cost is <=2/e, or simply its tail P(cost>t)<=2e^-t, averaging yields <=log2+1. Consequently
    E log(W_-J/W) <= I_R(X;Z_J|J,Z_-J) + K log 2 + O(1).               (RG7)
All terms are actual ordinary conditional stocks. For fixed K and p-wide D, the erased whole tuple of K_j actual guards reduces the remaining tuple's common donor neighborhood only by p^-o(1) with probability 1-o(1). Thus no-corner induces group-level redundancy, not merely one redundant coordinate. It can coexist with matching-token systems and with genuinely private microscopic wings.

## Remaining gate

RG1–RG7 are physical combinatorial and information constraints. They do NOT ensure that the erased guard tuple's entire neighborhood lies inside a shared stock with small old mu/u leakage. Even near-perfect positive conditional reassembly does not supply omitted negative incidences. Our repeated-profile strengthening applies without a code-width bound and can be used with growing lists, but the explicit sK log p and public-likelihood costs may still permit the hard correlated phase. Need earn a real signed rank payment or establish transverse actual marker innovation. No universal closure claimed.
