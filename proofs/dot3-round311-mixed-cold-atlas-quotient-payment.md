# R311 — mixed cold atlas quotient payment on literal representatives

**PROVEN.** Extends the R310e single-sign many-bank payment to arbitrary mixed near-pure profiles, by simultaneously paying both original ranks on an ACTUAL induced index quotient. The resulting exact radius invoice can force a both-sign paid pair on the same given atlas under a quantified gap; it does not force any chosen pair of arbitrarily narrow banks.

## 1. Actual mixed atlas and residual signs

Use actual original R35 V, m, old feasible u,v, t_z=u_z v_z>=K m_z^s, K=e^-xi p^-xi, actual y=1/p measured in the original sparse orientation, eta>0 and nonpositive ALL proper scores at arbitrary priors/feasible prices. Local y_T(rho) is the original R35 radius, the larger of the largest atom and the smaller of the two maximum open row masses (either orientation allowed locally; all original old rank identities are kept in the original graph).

Let k>=2 disjoint nonempty actual banks with masses a_i under m. For each i<j suppose at least ONE of the two actual all-legal signed networks (exact unary ceilings m_x/a_i,m_y/a_j, full arc cap (m_xm_y)^(1-s)) has value <=delta. Fix one such cold sign for each pair and let the OTHER sign be its intended quotient sign. Take a genuine mincut for each cold signed network and delete from each bank the UNION of that bank's actual incident unary deletions. The actual residual banks retain at least 1-(k-1)delta of their individual original masses and the residual cold signed arc sums Q_ij<=delta for every pair. No common kernel or weak joint law assumed.

In the rest, relabel the residual actual banks as A_i with masses a_i, w=sum a_i, alpha_i=a_i/w, Z=V\union A_i, z=1-w, y_i=y_{A_i}(m|A_i/a_i) and y_Z analogously. All comparisons remain on the SAME old owner; the enlarged Z includes physically deleted vertices. Require k<|V| and
    sum_{i<j} Q_ij/(a_i a_j)<1.
Then choosing one independent actual original conditional representative in each residual bank has each incorrect pair probability <=Q_ij/(a_i a_j) since m_xm_y <=(m_xm_y)^(1-s). Union bound produces one literal tuple containing ALL intended signs simultaneously. Its k actual different vertices form the actual induced index graph J. This is a fixed finite union bound on this near-pure atlas, not an inference from pair marginals. It entails no statement about a supplied arbitrary fixed historical law.

## 2. Two ranks paid on the SAME literal quotient

For each rank c in {u,v} optimize local feasible log prices d_i^c in each actual bank at its original conditional prior. Write r_x=c_x/d_i^c(x). First variation gives E_i r<=1; local saturated law has inclusion probability m_x/(a_i d_i^c(x)). Fix 0<zeta<=1/e_math. In each bank/rank trim packet labels with r_x>1/zeta. Their conditional mass e_i^c<=zeta, good inclusion <=m_x^(1-s)/(a_i zeta K). Let R_i^c=E_i[r_x 1_good] be the expected OLD c-weight of the actual trimmed local packet.

Put E0=sum_{i<j} Q_ij/(a_i a_j zeta^2 K^2). For any stable index set I of J, draw the local stable packets independently for all its banks; any foreign conflict is an actual edge (cold sign on those index pairs). Resolve actual cross conflicts by deleting one endpoint for each, repeated deleted vertices charged once. Result is homogeneous stable in the ORIGINAL graph. Expected old u-weight before repair sum_{i in I}R_i^u; expected actual conflict count <=E0. Thus sum_{i in I}R_i^u<=1+E0 for every such I. Exactly the same argument for a clique index set (cold sign nonedge) gives sum R_i^v<=1+E0. No assertion that stable and clique draws are the same packet; each certifies its own rank inequality on the SAME actual J.

Let gamma>0 and set both actual feasible trial quotient price vectors
    P_i^c=(R_i^c+gamma alpha_i)/(1+E0+gamma).
These are positive and rank-feasible on J, as the total of added gamma alpha_i on any index homogeneous set is <=gamma. The weights may be assigned to the selected actual representatives, not to virtual vertices. No original old weight is claimed transferred as an optimum.

For any bank/rank, Jensen on good ratios gives
    E_i[ln(r) 1_good]
       <=(1-e_i^c) ln(R_i^c/(1-e_i^c))
       <=ln(R_i^c+gamma alpha_i)+e_i^c ln(1/(gamma alpha_i))+e_i^c
whenever 0<gamma<=1; the bad ratio contribution <=e_i^c ln(1/e_i^c)<=zeta ln(1/zeta) by E_i r<=1. After summing with alpha_i the error for each rank is at most
    U=ln(1+E0+gamma)+zeta[ln(1/gamma)+H(alpha)+1+ln(1/zeta)].
This entropy smoothing handles arbitrarily tiny R_i^c without hiding a logarithmic denominator. Therefore
    sum_i alpha_i E_i ln[(u v)/(d_i^u d_i^v)]
      <= sum_i alpha_i ln(P_i^u P_i^v)+2U.
The literal J is a proper actual induced support; its original comparison at prior alpha and feasible trial prices P gives
    s H(alpha)+sum_i alpha_i ln(P_i^u P_i^v) <= xi ln y_J(alpha).

## 3. Exact mixed quotient radius invoice

Apply proper original comparisons to the actual banks at their conditioned prior and actual local optimized prices, and to Z if nonempty. Use H(m)=h(w)+w H(alpha)+sum_i a_i H(m_i)+z H(m_Z). Then the original full LOG satisfies the exact bound
    eta <= s h(w)+2wU
       +xi [ w ln y_J(alpha) + sum_i a_i ln y_i + z ln y_Z - ln y ].   (311.1)
The z term is zero for Z empty. This retains actual internal radii; bounding all by y/a_i too early loses the decisive gain.

In the sparse orientation of J its conditional row mass before normalization at bank i equals sum_{j:ij edge of J}a_j. The expected ACTUAL original sparse degree of a draw in A_i into these banks is at least that sum minus sum_{j:ij edge}Q_ij/a_i: the wrong sign probabilities above bound the missing true edges. Since each old original row <=y,
    y_J(alpha) <= max(a_max,y+D0)/w,
    D0=max_i (1/a_i)sum_{j:ij edge of J}Q_ij.
Here also the quotient atom is at most a_max/w; using one orientation is a valid UPPER bound on the R35 min-sign radius. If a_max<=y and y_Z<=y/z, (311.1) yields
    eta/w <= t h(w)/w +2U+xi ln(1+p D0)
                             +xi sum_i alpha_i ln y_i.        (311.2)
Thus a mixed atlas with one cold sign for every pair is impossible whenever the right side is strictly negative. The two-rank payment is on the SAME original owner with actual representative graph and actual local score comparisons. No EH assertion used.

## 4. Quantitative gap at original polynomial scales

For k<=p^C and all initial masses >=p^-C at fixed C, use delta=p^-D with D sufficiently large that residual mass losses o(1) and sum Q_ij/(a_i a_j)<1. More explicitly choose zeta=gamma=p^-L with fixed L>0 and D>4C+3L+4. On actual residual masses a_i>=p^-C/2, E0<=O(p^(4C-D+2L) K^-2)=p^(-L-4+o(1)), since K=p^-o(1). Since H(alpha)<=ln k<=C ln p, U=p^(-L+o(1)). Also p D0<=O(p^(1+2C-D)). If xi>=p^-Cxi for fixed Cxi and L>Cxi+2 these errors are o(xi), hence negligible relative to xi times any fixed positive radius gap. In the case a_max<=y, a sufficient explicit asymptotic gap for existence of SOME pair of BOTH-sign flows >p^-D is
    sum_i alpha_i ln(1/y_i) > (t/xi) h(w)/w + c0
for some fixed c0>0, after all residual restrictions (or with uniform initial gap and vanishing relative mass/row inflation). This covers substantial preassigned atlases with small actual conditional radii, even if neither individual bank is broad. It does NOT supply an arbitrary prescribed pair or any arbitrary historical AP law.

Without the small-local-radius condition, (311.2) leaves an exterior entropy term t h(w)/w; the full raw mixed quotient may have local radii near one on very ancient narrow roles. The quotient proper comparison itself does not make these terms negative. This is the exact remaining gap for this mechanism.

Independent retained Astra 6.2 MAX lane independently derived and checked the literal-representative method and two-rank quotient payment. Coordinator rechecked alpha-weighted positive smoothing, radius inequality with actual rows, proper-support use and all powers. No Lean compilation claimed. General EH remains independently kernel-refuted.
