# R54 adversarial audit — diffuse fixed-H countermodel to local-response forcing

**OBSTRUCTION to weaker mechanisms, not EH.** Strengthens Dot-3 R132: exact common six-marker histories, every induced proper-support score <=0 at every prior and price, a strict LOCAL maximum of the fully reoptimized full-support score, and absence of positive continuous local/foreign receipt even without polynomial thresholds. The original FULL global positive score and hard singleton floor fail. Independent R54 audit worker supplied all principal derivations.

## Graph and true original old prices (R132)
L_l=C5 lexicographic power on length-l words, N=5^l. In each of Q disjoint components take two L_l shores, connect across ONLY equal word labels (one matching). G is fixed H=co-P7-free: H is prime, connected, has no matching cut. Each lex power avoids prime H of size>5 by true substitution modules; a spanning copy in the two shores would give a matching cut. Complement swaps required sign and target H to P7. Uniform m=1/(2QN)=a, original true u=1/(Q 2^(l+1)) stable, v=1/2^l clique: both exact fixed-prior logarithmic optima by transitivity and original maximum homogeneous packets. Actual positive open radius y=(N+1)/(4QN), p~4Q; original active field R=1. Take Q→∞, l>=Q², s=Q^-1/4, xi=s sqrt(log Q). Both old prices below s, all hard atom-size and p regimes, but uv is far below K a^s and score eta is negative.

## Exact cofiber pins
In one actual component fix a parent prefix t of length k-1 (1<=k<=l), digit c. In EACH shore pick three distinct actual markers at digits c-1,c+1,c+2 mod 5 under parent t. The word (++−) on its own three markers and (−−−) on opposite three cuts out EXACTLY the whole prefix tc in that shore. Outside t all same-shore marker bits agree; within t the first two marker digits have unique common neighbor c, which misses c+2. No vertex in the opposite shore sees two of the own markers because the cross graph is a matching. All other components see all zero. Foreign negatives on the selected prefix are automatic by different digits. Markers physically distinct; when suffix length>=1 can choose unequal suffixes across shores to avoid unintended marker-marker matching edges. Required signs on a given history must use the actual six selected labels.

X,Y these disjoint exact cofibers have N'=5^(l-k) labels each and original mass N'/(2QN). Uniform on their equality matching is a true weak law with unaries 1/N'. Actual old positive native mass is exactly min(1,Q·2^(l+1)/N'); each row one pair. k=O(log Q) gives polynomial ordinary paid unaries; k=floor(s l)>=1 gives much narrower yet atom-paid unaries sigma<=p² m^(1-2s) eventually. Both remain superpolynomially cold in p. Every full atom-pair law with entry cap p^A a^(2(1-Bs)) has mass <=N' p^A a^(2(1-Bs))=p^-omega for fixed A,B. This is a fixed physical history, not an arbitrary abstract matching law.

## Uniform averaged true rank gap
Put d0=log2/log5 and alpha=log2/log(5/3)>1; alpha<7/5 (2^5·3^7<5^7), 5^(alpha-1)/2=lambda<1. Set C0=lambda/(1-lambda). In an actual L_l prefix P of height h let f(P) be its deleted fraction. U(P)=1 minus unrestricted maximum remaining desired homogeneous cardinality divided by 2^h. Empty surviving prefix gets U=1. At leaves U is the deleted indicator. Allowed distinct digit pair graph for either sign is C5 or its isomorphic complement. Exact recursion U(P)=min_{ij allowed}(U_i+U_j)/2 (one compatible child possibly empty). We claim U(P)<=f(P)^alpha. The required 5-coordinate inequality is
   min_{ij edge C5} (v_i^alpha+v_j^alpha)/2 <= (sum_i v_i/5)^alpha.
For positive min A, normalize z_i=min(1,v_i^alpha/(2A)); these give a fractional vertex cover of C5. Concave sum z_i^(1/alpha) is minimized at a vertex of the cover polytope. Its vertices are integral covers or the all-half vector: any nonintegral tight component must contain an odd cycle else a signed small perturbation violates extremality; only odd cycle of C5 is full. Integral cover size>=3, all-half objective=5·2^(-1/alpha)=3. Thus sum v_i >=(2A)^(1/alpha)3=5 A^(1/alpha). At A=0 immediate. Induction proves claim.

For a real retained x through its child i, constrained packet deficit U_x(P) has exact recursion
   U_x(P)= [U_x(P_i)+min_{j neighbor i}U(P_j)]/2,
leaf deficit zero. Unroll along retained x. At each depth k, averaging the nonnegative partner minimum over retained x, unnormalized by retained mass, is bounded by the unrestricted average f(prefix)^alpha; use regular degree two of the allowed C5 and min<=mean of its two neighbor quantities. Uniform prefix expectations E f=f(root)=f0 and f(prefix)<=5^k f0, hence
   (1/N)sum_{x retained} U_x(root)
        <= sum_{k=1}^l 2^-k E_k f(prefix)^alpha
        <= C0 f0^alpha.
No conditional normalization; entire deleted shore allowed.

On full G, F any actual deletion stock of mass B, let 2Q shore densities f_j, S=sum f_j^alpha, sum f_j=2QB. For clique v, original max packet may be placed wholly in x's shore, so mean old deficit d_v<=C0 S/(2Q). For stable u, in each component select two disjoint nonadjacent top digits in each shore; in x's shore require its digit d be included. Rotation gives {d,d+2} and {d+1,d+3}; all actual chosen word stocks different across shores, no matching conflict. Within x's child choose true conditional maximum through x, all other chosen children use true unrestricted maxima (possibly empty). Each contributes baseline 2^(l-1), so original normalized stable deficit <=1/(4Q) times sum child deficits. All unconstrained chosen deficits <= (5 f_j)^alpha, at most two per shore, total<=2·5^alpha S. Average retained own-child conditional deficit <=C0 5^(alpha-1) S/(2Q), since f_{jd}<=5f_j and mean_d f_{jd}=f_j. Therefore
   E_m[1{x outside F}(d_u+d_v)]
     <= [C0+5^alpha+C0 5^(alpha-1)/4] B(2Q B)^(alpha-1).
Here d_w=1−maximum true old packet weight through x after deleting F, on the full owner. R132 pointwise bounds d_v<=4(2QB)^d0 and d_u<=2(2QB)^d0/Q+4B ensure both <=1/2 at small QB. Hence g_w=-log(1-d_w)<=2d_w and
   E_m[1{x outside F}(g_u+g_v)] <= epsilon_b B,
   epsilon_b=2[C0+5^alpha+C0 5^(alpha-1)/4](2Q b)^(alpha-1)  for B<=b,
   sup_{x outside F}(g_u+g_v)<=C(Qb)^d0.
Sharp exponent of unrestricted deficit: delete a recursive minimum vertex cover of C5 (three of five children recursively), then F fraction (3/5)^l, U=2^-l by exact recursion, so alpha cannot uniformly increase.

## Entire continuous joint mask invoice gives no positive rank margin
For arbitrary disjoint actual cells b=max cell mass<=a^gamma with fixed gamma>0, real deleted F_i⊂C_i, B_i=m(F_i), c_i=m(C_i), q_i normalized original cell prior. Use any actual active priors nu_i supported on S_i=C_i\F_i and heterogeneous compensated activations e_i as in R54 continuous invoice (54.1). On retained x put U_i(x)=g_i^u(x)+g_i^v(x). At hard scale epsilon_b/s→0 and sup U_i/s≤1 since Q,1/s=a^-o(1).
Using e^z<=1+2z on [0,1] gives exact local Gibbs bound, even untruncated:
   Z_i=sum_{S_i}q_i exp(U_i/s)
      <=1−(1−2epsilon_b/s) B_i/c_i.
For all nu_i, finite Gibbs identity implies
   E_nu U_i−s D(nu_i||q_i)<=s log Z_i
                               <=−(s−2epsilon_b) B_i/c_i.
This proves R130 local margins exactly zero for all such cells. The entire foreign expected MAX in (54.1) is <= sum of uncapped single-deletion responses, hence <=epsilon_b sum e_i B_i. Local maximum and foreign maximum jointly bounded by their sum. Thus the exact continuous receipt B_joint obeys
   B_joint <= s sum_i c_i e_i D(nu_i||q_i)−(s−3epsilon_b) sum_i e_i B_i
            <= s E−(s−3epsilon_b) sum_i e_i B_i.
This defeats ALL small-cell single-deletion-based rank margin forcing, not just positive polynomial gap thresholds, with no min positive likelihood condition. It does NOT control additional collective response from deleting a union of many cells; does not defeat the separate positive-score or row-radius receipts. The model has negative eta.

## All support score tests and strict LOCAL full reoptimization
Let t0=log5/log4. For every choice of true feasible stable/clique weights u,v on L_l,
   sum (uv)^t0<=1.
Prove by induction on lex blocks: actual local stable/clique capacities A_i,B_i feasible on true C5 quotient, normalize weights by these local capacities (zero cases by limit). The objective sum (A_iB_i)^t0 separately convex; extremes of the two C5 pair constraint polytopes integral or all half as above (via complement). Integral supports of opposite ranks intersect in <=1; one half yields <=2·2^-t0<=1; both half yield 5·4^-t0=1. Then local induction proves claim.

For two such shores with ARBITRARY cross bits, f_z=u_zv_z satisfies sum f^t0<=2 and f_x+f_y<=1 on every distinct pair, because actual one-sign pair constraint applies. If max r<=1/2, sum f^(t0+1)<=1. Else sum <=r^(t0+1)+(1-r)(2-r^t0)=1−(2r-1)(1-r^t0)<=1. For disjoint components apply scaled rank capacities (stable capacities sum<=1, clique individually<=1). Thus same exponent t0+1 valid on whole G AND all induced supports (extend trial weights by zero). Gibbs gives E_q log(uv)<=-H(q)/(t0+1) for every feasible trial and every normalized prior; actual radius y_q>=max atom>=exp(-H(q)). Score <=−(1/(t0+1)-s-xi)H(q)<=0 eventually. All proper support tests therefore hold at arbitrary priors and prices. Full global best is singleton score zero, not hard positive.

Nevertheless the full-support uniform m is a STRICT LOCAL optimum of the fully reoptimized original dynamic score. At uniform m exact old KKT yields E_m(w'/w)<=1 for every actual feasible w'. Hence for q=m+h, E_q log(w'/w)<=D(q||m), by Gibbs separately both ranks. H(q)=log M−D, D<=M||h||² with M=2QN. The original positive adjacency matrix A is regular and invertible: lex C5 nonconstant eigenvalues (±sqrt5·5^j−1)/2, 0<=j<l, constant (5^l−1)/2 by actual Kronecker recursion. Two matched shores give eigenvalues lambda±1, all abs>=c=(3−sqrt5)/2; disjoint copies unchanged. h orthogonal to constants implies Ah too, max Ah>=||Ah||/sqrt(M(M−1))>=c||h||/M. For 0<||h||<min(a/2,y/(4sqrt M),xi c/[4(2−s)M²y]), prior positive, chosen branch stays positive sparse, atoms smaller, y(q)=y+max Ah with max Ah<=y/4. Thus log(y(q)/y)>=c||h||/(2M y); ANY trial score change <=(2−s)M||h||²−xi c||h||/(2M y)<0, including both repriced optima. At q=m the old prices unique by strict concavity. Full-support local first/second-order tangent tests cannot rule this example out. Neither its positive eta nor hard old floor holds, precisely the needed missing global assumption.

## Independent finite audit
Worker JS checks (not universal proof): exhaustive 32 deletions of one C5 shore, 64 unrestricted and 160 retained-vertex rank tests; 1024 doubled-graph deletion stocks, 10,240 retained vertex/sign max-packet evaluations; 60 six-marker word equality checks on l=2. Analytic arguments above establish the uniform bounds. General EH OPEN.
