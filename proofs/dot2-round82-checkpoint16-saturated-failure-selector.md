# R82 CP16 — saturated physical failure selector

Status: PROVEN exact and approximate saturation, not derived universally. Same physical role blocks, no optimizer transfer. CP11 and CP08 prerequisites only when applying to near-pure physical stocks.

Let independent actual block laws X_1,...,X_k be supported on fully internally legal labelled tuples from disjoint physical roles. For omitted cross-block signs let f_e(X_i,X_j) be literal failure indicators, m0 total constraints. Assume no jointly legal tuple on the product support. Thus S=sum_e f_e>=1 pointwise and E S=1+eps. Group F_ij=sum_{e between i,j}f_e, G_ij=1[F_ij>0].

Then 1<=sum G<=S, and E(S-1)^2<=(m0-1)eps. In particular ||sum G-1||_2²<=(m0-1)eps. Write the orthogonal ANOVA decomposition G_ij=d+a_i(X_i)+a_j(X_j)+c_ij(X_i,X_j), with each centered term and conditional means of c zero. The pair interaction spaces are mutually orthogonal and orthogonal to constants/unary terms, by independence. Thus each theta_ij=||c_ij||²<= (m0-1)eps.

## Exact case

If eps=0, every G is binary additive in two independent variables. A nonconstant binary additive function depends on at most one variable: if each unary term has two distinct possible values, sums on the four-product rectangle give at least three different values, impossible. Since sum G=1 pointwise, any two positive events depending on distinct independent variables would overlap, contradiction. So unless one pair always fails, all nonzero failures are associated with a single common physical block, and their unary failure events partition that block. This is a true physical center, not just a pairwise flow compatibility claim.

## Quantitative case

For one binary G write g=d+a+b; g=E(G|X_i)+E(G|X_j)-d is in [-1,2], ||G-g||²=theta. Since G²=G, |g²-g|=|g-G| |g+G-1|<=2|g-G|. The projection of g²-g to the pair interaction space is 2ab, so Var(a)Var(b)<=theta. One of these variances <=sqrt(theta). If that is the variance of b, then E Var(G|X_i)=Var(b)+theta<=sqrt(theta)+theta. Round E(G|X_i) at 1/2 to a unary event U; Pr(G!=U)<=2 E Var(G|X_i)<=2(sqrt(theta)+theta). The other case is symmetric.

Let d0=2(sqrt((m0-1)eps)+(m0-1)eps); every G has a unary event at error <=d0. Number of active pairs <=m0. Probability that two distinct unary events intersect <=Pr(S>1)+2d0<=eps+2d0. A largest unary event has mass >=(1-m0 d0)/m0 (since sum G>=1), hence >=1/(2m0) if m0 d0<=1/2. If its center is i*, every unary event at a different independent block has mass <=2m0(eps+2d0). Omit them and trim overlaps among events on i*: the total probability that actual failure selector is not explained by a unique unary event on i* is at most O(m0^3 (eps+d0)), by union bounds for disagreements, different-center mass and pairwise overlaps. For fixed m0 this is O_m0(sqrt eps). Every predicate is on the physical tuple, and no new signs are assumed.

This collapses nearly saturated failure certificates to one common physical block. It does NOT prove that absence of an arbitrary target forces E S near1; e.g., several simultaneous wrong chords may yield a large multi-failure mass. It also does not transform a unary failure selector into an original score violation without a paid physical refinement.

## Important scope correction to CP08

R76 CP17 Ferrers invoice uses BOTH mismatch directions, including actual-blue on nominal-red locations in the target-degree charge. The one-sided exact native repair/vertex cover CP08/11 suffices for literal stable-witness masks where that deletion field is independently bounded. It does NOT automatically justify the full R76 CP17 atlas invoice. Import requires two-sided repair (e.g. even ring with both orientations absent under CP11) or an independently proved upper bound for missing-red error. No final rank contradiction in this round relies on the unsupported one-sided import.
