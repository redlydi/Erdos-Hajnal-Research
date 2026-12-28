# R313c — exact simultaneous native-cut payment and mixed quotient without shared mincut drift

**PROVEN.** The clipped original packet maxflow inequality R313 aggregates all actual cuts at once. It gives a stronger exact exterior receipt, and mixed quotient rank comparison on arbitrary supplied AP priors without first synchronizing all mincuts or smoothing their restricted local prices. It still cannot force one arbitrary prescribed narrow pair.

## 1. Many actual banks in one sign/rank

Fix selected old homogeneous rank c (stable for desired EDGE, clique for desired NONEDGE). On actual banks T_i, i=1,...,k, let f_i be arbitrary nonnegative unary caps and C_i=C_{T_i}^c(f_i) the exact clipped packet income of R313. For each distinct bank pair i<j let F_ij be its actual all-legal native signed maxflow with role caps f_i,f_j and arcs f_i(x) f_j(y)/max(c_x,c_y), excluding identity of a physical label. If banks overlap put
    Delta_ij=sum_{x in T_i intersect T_j} f_i(x) f_j(x)/c_x.
Then
    sum_{i<j} F_ij >= [ sum_i C_i -1 -sum_{i<j} Delta_ij ]_+.          (313c.1)

Proof: take actual mincut per pair. In each role bank erase the UNION of that role's unary-deleted labels over all its incident cuts. The actual original expected packet weight lost is at most the sum of ALL mincut unary bills (repeated role deletions counted only once as a loss; the sum is an upper bound). On each remaining pair its real legal arc area is at most that pair's mincut arc bill, since further labels were deleted. Draw independent actual clipped homogeneous packets once for all banks (for estimating a real rank). Erase the cheaper actual old price endpoint of each remaining actual distinct e-conflict, and in overlaps erase repeated physical copies. Expected total distinct-conflict cost <=sum of mincut arc bills exactly as R313; duplicate-copy cost <=sum Delta_ij as R313b. The unique surviving original labels form one genuine old homogeneous set and weight <=1. Therefore expected old weight >=sum C_i-sum F_ij-sum Delta_ij proves (313c.1). No pairwise marginal gluing, no incompatible independent estimates of the same alleged gain.

For polynomial number of banks and AP f_i=L rho_i with polynomial L,D0 and fixed exponent B0, sum duplicate bill is p^-omega(1) under hard atoms by R313b. This version accommodates actual role overlaps but always excludes the same physical vertex from distinct roles.

### Exterior receipt on the exact existing fixed banks

On a TRUE original full R35 owner take disjoint actual A,B and actual exterior Z=V\(A union B). Let f_Z=m|Z as subprobability (not normalized). The original saturated packet law restricted to Z has expected old vertex charges exactly m_x on Z; hence C_Z(f_Z)=m(Z) (upper is sum f_Z). With arbitrary f_A,f_B, (313c.1) yields the particularly clean
    F_AB+F_AZ+F_BZ >= C_A(f_A)+C_B(f_B) - m(A)-m(B).          (313c.2)
The literal requested sign is the SAME selected rank for all three actual cuts. If the exterior is further partitioned into any disjoint actual receiver stocks Z_i, use their caps m|Z_i and subtract the nonnegative exterior-to-exterior flow terms if desired; the total many-cut inequality remains exact, but cannot attribute those exterior-exterior payments to A or B. For (313c.2) with Z a single bank no such extra terms.

For ordinary polynomial banks, f_A=L m_A, f_B=L m_B with fixed large polynomial L, R313 (313.3) and proper conditional R35 debt give C_A>=exp(-B_A-1/(e_math L))>= e^-xi a^t exp(-1/(e_math L)), similarly B. If w=a+b tends to zero, t=s+xi->0, and F_AB is superpoly cold, the RHS in (313c.2) is polynomially larger than w (since a^t+b^t>=w^t, w/w^t->0). Thus at least one of the EXACT A-Z or B-Z has polynomial NATIVE width; with ordinary f and old floor these are also true polynomial raw AP laws (raw exponent 1-s/2, after the actual cap scaling). This is a fixed-bank exterior invoice sharper than existence of some unmeasured outer shadow. It still does NOT return that law to the originally prescribed other bank.

## 2. Mixed near-pure quotient on provided arbitrary AP priors

Let k>=2 DISJOINT actual banks A_i with supplied actual probability priors rho_i (ordinary or AP), and f_i=L rho_i for fixed L>=1. Choose one cold WRONG literal sign on each pair; its opposite defines the intended index adjacency pattern J. Let F_ij be the actual native wrong-sign maxflow with selected corresponding original rank c=u or v (different from pair to pair). Put E=sum_{i<j} F_ij and suppose E<1 and k<|V|.

Independent actual representatives Xi~rho_i from each bank are distinct by disjointness. For each pair, the probability of the wrong literal sign equals the sum of rho_i(x)rho_j(y) over its actual wrong arcs; this old-prior product is a feasible wrong-sign native flow because f_i=L rho_i, L>=1 and old c<=1. Thus probability <=F_ij. Real union bound gives ONE tuple with all intended signs at once: J is a literal induced proper support of actual old vertices. No assumed global compatibility of arbitrary local laws; only very small actual wrong-sign native areas in this argument.

For each old rank separately define C_i^c=C_{A_i}^c(f_i) on its actual prior. For any homogeneous index set I of J of that rank, every relevant inter-bank wrong sign exactly uses this c. Apply (313c.1) to I:
    sum_{i in I} C_i^c <=1+ sum_{i<j in I}F_ij <=1+E.
Hence both actual positive quotient price vectors P_i^c=C_i^c/(1+E) are feasible on the SAME actual literal quotient J chosen above. (Each C_i>0 because a real positive-budget singleton exists.) This rank payment was made via the actual bank packets and mincuts; no global weight transfer to the quotient. The feasible trial quotient prices are assigned to the actual representative support only for a valid proper comparison.

At each bank local log-optimal gains G_i^c on its actual supplied rho_i obey the clipped receipt lower C_i^c>=exp(-G_i^c-1/(e_math L)) of R313. Hence for ANY index probability alpha_i>0 summing to one, applying the proper original comparison on this literal J gives
    sum_i alpha_i (G_i^u+G_i^v)
      >= s H(alpha) -xi ln y_J(alpha) -2 ln(1+E)-2/(e_math L).      (313c.3)
Indeed -G_i^c<=ln C_i^c+1/(eL)=ln P_i^c+ln(1+E)+1/(eL), and the actual quotient trial score is nonpositive. On each actual proper original bank the sum of its local gains <=its original B_{A_i}(rho_i) at the SAME supplied prior, so the RHS is a concrete necessary total old debt for an atlas with one wrong sign superpoly cold on every pair. A measured insufficient total debt forces some pair whose BOTH literal sign flows are not cold, or direct failure of the supposed actual cold-sign error budget. This is an actual paid-pair statement, not full simultaneous signed placement.

For ordinary original conditional bank priors, set a_i=m(A_i), w=sum a_i, alpha_i=a_i/w, y_i the local R35 radius, Z the exterior. Substitute the corresponding local rank comparisons and actual y_i into the full original LOG partition identity as in R311. With U=ln(1+E)+1/(eL) this gives exactly
    eta <= s h(w)+2wU+xi[w ln y_J(alpha)+sum_i a_i ln y_i+z ln y_Z-ln y].   (313c.4)
Unlike R311, it needs NO preliminary union of mincut-deleted physical labels to produce the actual quotient or to pay its rank constraints; the mixed quotient is on actual original banks with their original given priors. For averaged sparse row bound, wrong ordinary cross mass <=a_i a_j F_ij, so if a_max<=y,
    p w y_J<=1+p max_i sum_{j:ij edge of J} a_j F_ij.
Can optionally row-scrub for the stronger deterministic max-row saturation argument of R311b, but (313c.4) itself retains exact original supports and has explicit U without local-price trimming loss. Under raw AP cold pair bounds polynomial conversion F_native<=L^2 D0^2 F_raw/K, all required quantities in this construction are polynomially controlled when k is polynomial.

## 3. Scope and audit

Exact many-bank native sum/payment and actual mixed quotient improve the previous separate single-sign/cold atlas accounting. Equations (313c.2)-(313c.4) expose what any genuine cold collection owes in the SAME original score; they do not prove fixed pair receipt positivity for all arbitrary ancient banks nor common joint realization of a mixed prescribed motif. The first unclosed standalone NRW implication is still forcing a strictly positive combined actual receipt (or an alternative original-score exit) on every specified cold pair under full original optimization. General EH remains independently kernel-refuted.

Independent retained lane proposed and audited the many-bank mincut sum, exterior receipt and no-common-trim mixed quotient. Coordinator verified repeated deletion accounting, representative probability, actual quotient price feasibility and the same-original LOG signs. No Lean compilation claimed.
