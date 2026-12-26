# R235 — Old-packet index chain rule, quantitative mixed-cold replay and one common decomposition dual

**PARTIAL.** Original R35 LOG only. Parent R234 ab7006314e25ff56f69c9746d19413ce9a631f94. Synced Dot1 1842d34d53dd6587770c24d07af3076b8f6d540c (R111 CP01), Dot2 a6139e16db966de3fb3a00442a65ef20622c3399 (R93 CP02), Astra 0190ba3f028ff06c0a81dbfc9d8ebac0b0b5d83e, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Read all intervening proofs on Dot1 and Dot2. R93 CP02's original-channel KL identity and R111 CP01's source-preserving physical split are valid at their stated scopes. In particular neither gives an age-free information invoice. This checkpoint links them to the *mixed* index debt of R234 and locates exactly what common OLD packet replay still needs.

## 1. Pure mixed quotient: exact chain rule on the original packets

Let m>0 be the original probability, w=u or v an old normalized feasible price, and P_w a genuinely matched decomposition into physical w-compatible packets K of w(K)=1, with w_x Pr(x in K)=m_x. Such decompositions exist from the original fixed-m log optimality. Compatible means stable for u, clique for v. For a probability rho on genuine support let a_w(rho) maximize E_rho log a over the actual compatible-price polytope there, and G_w(rho)=E_rho log(a_w/w). Prices outside its support are zero. Define
$$
 D_\rho(K)=\sum_{x\in K}w_x\rho_x/m_x,quad
 r_\rho(K)=P_w(K)D_\rho(K),quad
 t_{\rho,K}(x)=w_x\rho_x/(m_x D_\rho(K))\quad(x\in K).
$$
Ignore D=0 packets. The actual old-channel residual is
$$
 E_w(\rho;P_w)=\sum_K r_\rho(K) D_{KL}(t_{\rho,K}\Vert a_w(\rho)1_K)
 =D_{KL}(\rho\Vert m)-D_{KL}(r_\rho\Vert P_w)-G_w(\rho)\ge0.\tag{235.1}
$$
KL to an actual subprobability means adding a cemetery label. This is R93 CP02's identity, rederived by direct expansion; it does not use a replacement decomposition of locally optimized packets.

Let T be a fixed index graph on k roles of probabilities pi_i>0. A red index edge prescribes a desired true edge; a blue index pair prescribes a desired nonedge. For w=u put Q_w(T)={q>=0: sum_{i in L}q_i<=1 for every clique L of T}; for w=v use stable L instead. Put f_w=max_{q in Q_w}sum pi_i log q_i and d_w=-f_w, so D_T=d_u+d_v in R234's notation. Let q^w be an optimizer; its coordinates are positive. Take rho=sum pi_i rho_i, with **disjoint** actual child supports A_i, and suppose every cross pair physically has the sign OPPOSITE its prescribed sign in T. Thus stable packets meet a clique of T and clique packets meet a stable set of T. No condition on the graphs inside A_i. Under these hypotheses:
$$
 a_w(\rho)_x=q_i^w a_w(\rho_i)_x\ (x\in A_i),\qquad
 \Delta_w=\sum_i\pi_iG_w(\rho_i)-G_w(\rho)=d_w.\tag{235.2}
$$
Indeed for any parent price its child maxima of compatible rank form a vector in Q_w, because any compatible index family can unite actual maximizing child packets. Normalizing within each child yields the upper bound sum pi_i local optimum+f_w. Conversely combining the child prices with q^w is genuinely feasible, since any compatible packet intersects a compatible index family. Strict concavity on the positive support gives (235.2).

Use the SAME old channel K|X, with X~rho and physical role J determined by X. Put S_K={i: K cap A_i nonempty}, b_K(i)=Pr(J=i|K). Chain rule for KL with a subprobability gives the exact identity
$$
 E_w(\rho;P_w)-\sum_i\pi_iE_w(\rho_i;P_w)
 =\mathbb E_{K\sim r_\rho} D_{KL}(b_K\Vert q^w1_{S_K})
 =d_w-H(J|K).\tag{235.3}
$$
Proof: split the original true conditional t_K into its role and its physical conditional t_{K,i}. The reference a_w(rho) is exactly q_i times the child reference. Expanding logs gives role KL plus sum b_K(i) physical child KL. Averaging the latter over the old posterior gives exactly the weighted child residuals, not an independent old witness for each child. Since S_K is a compatible family in the relevant index polytope, the role reference is a subprobability, hence the residual drop is nonnegative. This holds for arbitrary original atom ages and arbitrary mixed T, and quantifies the drop rather than just the absolute local logarithmic gain.

For the two old channels K,C draw conditionally independently given the SAME X; their actual intersection is precisely {X}. Therefore
$$
 I(K;C)-I(K;C|J)
 =H(\pi)-D_T+\sum_{w=u,v}\left[E_w(\rho)-\sum_i\pi_i E_w(\rho_i)\right].\tag{235.4}
$$
This follows from I(J;K,C)=H(J) and the standard three-variable chain rule. In particular a genuine pure mixed split pays a compulsory old-packet co-information debit of at least H(pi)-D_T, in addition to the nonnegative two-channel residual consumption. The number H(pi)-D_T is nonnegative: at a log optimum q for one index price polytope, pi_i/q_i is a convex combination of tight compatible incidence vectors by the KKT equations; these vectors are feasible prices for the opposite index polytope (opposite compatible families meet in at most one label). Thus a feasible pair has product pi_i, giving D_T<=H(pi). This does not claim that the original reserve is bounded independently of age: R93 CP02 and R111 CP01 compute the potentially large old reserve exactly.

## 2. Approximate mixed-cold index: posterior repair rather than a false transfer of local saturation

Now allow overlapping actual role priors rho_i, not necessarily pure cuts, and a physically generated history h with law lambda_h. At every history take the same fixed T,pi and one measured parent rho_h=sum pi_i rho_i^h. Let J be sampled first with pi and X~rho_J^h. All old packets below use one fixed globally matched decomposition P_w, even across different histories. Let E_h denote averaging over h.

For a fixed old packet K and h, abbreviate D_i=D_{rho_i^h}(K), D=sum pi_i D_i, b_i=pi_i D_i/D. The posterior role set can have wrong index pairs. A forbidden role pair for old w is a blue pair of T if w=u, or a red pair if w=v. For each such pair remove its lower-b endpoint (ties resolved by a fixed total order); remove the union of charged endpoints just once. The retained set L_K is compatible in the index polytope and has positive b-mass (a largest b survives). Put e_K=sum removed b_i, b'_K=b 1_L/(1-e_K), and
$$
 B_w(h,K)=(1-e_K)D_{KL}(b'_K\Vert q^w1_{L_K}),\qquad
 c_w(h,K)=h_2(e_K)+e_K\log k ,
$$
where h_2 is binary entropy, with 0 log0=0. The coefficient B is nonnegative. The elementary entropy split between removed and retained roles gives
$$
 H(b_K)\le-\sum_i b_i\log q_i^w-B_w(h,K)+c_w(h,K).\tag{235.5}
$$
Indeed the entropy of the removed distribution is at most log k; on the retained distribution expand the displayed KL; the extra term -sum_{removed} b_i log q_i is nonnegative. This is a true physical packet posterior and does not assume that any child uses the auxiliary parent price from R234.

Let angle brackets denote expectation over the actual history and K~r_{rho_h}. If the funded R233 state and R234 clipping prove E_h Delta_w>=d_w-eps_w (R234 gives this separately for each sign, by the index log-product constraints and Jensen), then (235.1) and the KL chain rule for mixture children imply
$$
 \mathbb E_h[E_w(\rho_h)-\sum_i\pi_i E_w(\rho_i^h)]
 \ge \langle B_w-c_w\rangle-\epsilon_w.\tag{235.6}
$$
To see this directly, the left equals E_h Delta_w-I(J;X|h)+I(J;K|h); use I(J;X|h)<=H(pi) and (235.5). No assumption that J is determined by X in overlapping banks. For two channels, K intersect C={X} still, and J independent of (K,C) conditionally on X,h. Thus
$$
 I(K;C|h)-I(K;C|h,J)
 \ge H(\pi)-D_T+\langle B_u+B_v-c_u-c_v\rangle.\tag{235.7}
$$
Here (235.7) does not even need R234's local debt estimate: use (235.5) on both sides and I(J;K,C|h)=I(J;X|h)<=H(pi). This gives a quantitative mixed-index original-channel debit without asserting purity.

## 3. Exact relation between native coldness and the wrong-role posterior; ancient Palm obstruction

Write the actual old Palm pair density
$$
 \ell_w(x,y)=\frac{w_xw_y\Pr_{P_w}(x,y\in K)}{m_xm_y}.
$$
It includes equality (which is treated as exceptional/provisionally compatible in a closed-sign factor). On distinct pairs it vanishes unless the two labels are w-compatible. Let w^opp=v if w=u, and u if w=v. In the native tariff for a forbidden index pair on this channel the price is w^opp, NOT w. Define kappa_w(x,y)=ell_w(x,y)max(w^opp_x,w^opp_y). For a real forbidden index pair ij let
$$
 A_{ij}=\mathbb E_h\sum_{x,y}\rho_i^h(x)\rho_j^h(y)\frac{1_{\text{required closed sign }ij}}{\max(w^\mathrm{opp}_x,w^\mathrm{opp}_y)},\qquad
 T_{ij}(L)=\mathbb E_h\sum_{x,y}\rho_i^h(x)\rho_j^h(y)\ell_w(x,y)1_{\kappa_w>L}.
$$
The support of ell_w is contained in the required closed sign here, including equality. In a funded cold state A_ij<=b. These T are on the *original actual* packets; estimating them is additional, not implicit in a generic projection cap.

Let d count forbidden pairs. For any zeta>0 and L>0, the expectation of the removed posterior mass satisfies
$$
 \overline e_w\le \min\left(1,\sqrt{d\left[\zeta/2+\zeta^{-1}\sum_{ij\ \mathrm{forbidden}}\pi_i\pi_j(L A_{ij}+T_{ij}(L))\right]}\right).\tag{235.8}
$$
For d=0 it is zero. Proof: e_K<=sum min(b_i,b_j)<=sqrt(d sum b_i b_j). On D<zeta the total posterior probability is <=zeta under r_rho for each h and sum b_i b_j<=1/2. On D>=zeta, sum over P_w of D b_i b_j is <=pi_i pi_j/zeta times E_{P_w} D_i D_j. Expand the latter into physical pair labels to get integral ell_w. On kappa<=L it is bounded by L A; the remaining integral is exactly T. Jensen and Cauchy-Schwarz complete the proof. In particular if the measured total weighted tail and Lb are at most a small delta, take zeta=sqrt(delta) to obtain e_bar=O_k(delta^{1/4}); by concavity the mean correction in (235.6) is bounded by h_2(e_bar)+e_bar log k (use the actual e_bar; for an upper bound smaller than 1/2 this expression is increasing). No lowest-atom hypothesis is needed. This is the precise extra condition needed for this particular transfer of R234's mixed debt to the common OLD packet channels.

**Counterexample to omitting the Palm tail, even for one fixed forbidden graph and exact two old fixed-prior price optimizers.** Let N=2^d and B_d be the actual Cayley graph on the binary d-cube, adjacency for distance >2d/3. It is triangle-free: the sum of three pairwise distances is at most 2d. Its independence number is <=N exp(-d/18): if S is independent, its antipodal image -S is at distance >=d/3 from S. The function x->dist(x,S) has bounded differences 1. If its uniform expectation is >=d/6, the lower-tail bounded-differences inequality applied at 0 bounds m(S) by exp(-d/18); otherwise its upper tail at d/3 bounds m(-S) by the same value. Also any subcube of dimension floor(2d/3) is independent, giving alpha(B_d)>=2^floor(2d/3).

Make G_d from two actual copies of the complement of B_d, with all cross edges except the identity matching. It is vertex-transitive (translations and bank swap), has alpha=2 and clique number Omega between alpha(B_d) and 2alpha(B_d). Uniform m=1/(2N), old stable price u=1/2, old clique price v=1/Omega are exact fixed-m log optimizers: both feasible, matched saturated laws exist by uniform orbit of a maximum homogeneous packet (or Jensen averaged over automorphisms). Take specifically the old stable law uniform on the cross NONEDGE matching packets. Its two roles use the uniform laws on the two banks, pi=(1/2,1/2). Give their index pair required blue. The ordinary native area A=Omega/N<=2exp(-d/18) tends to zero. Yet for EVERY old stable packet in this chosen genuine decomposition, D_1=D_2=1, b=(1/2,1/2), e_K=1/2. On cross matching positions ell_u=N and kappa_u=N/Omega tends to infinity. Thus no bound tending to zero in A alone can give small posterior repair simultaneously for every matched decomposition. The reflected sparse-orientation example is the complement of G_d (swap u,v, required sign). This is a fixed 3K1-free family (respectively K3-free), not a full hard optimizer: eta<= (s+xi)log(2N)-log(2Omega)<0 for large d if t=s+xi<2/3 fixed below 2/3, since true radius>=1/(2N); its old hard singleton floor fails in this regime as p<=2N. Nor does it rule out SELECTING a more favorable common decomposition: the internal saturated laws might permit that. It explains why (235.8) cannot be applied automatically to an arbitrary original witness.

## 4. A single common original decomposition LP (no independent choices for histories)

Define bar rho=sum_h lambda_h rho_h, g_w=E_h G_w(rho_h), I_0=I(X;h)+D_KL(bar rho||m)=E_h D_KL(rho_h||m). All are measured on the genuine common original carrier. Nonnegative child residuals and (235.6) imply
$$
 g_w+\sum_K P_w(K)\sum_h\lambda_h D_{\rho_h}(K)
 \left[\log D_{\rho_h}(K)+B_w(h,K)-c_w(h,K)\right]
 \le I_0+\epsilon_w.\tag{235.9}
$$
Indeed expand the parent old-channel residual by (235.1), and use that child residuals are nonnegative. Define C_w(K) as the entire inner history average, taking D log D=0 at zero, no old P in the coefficient. For *each* compatible old saturated packet K, its individual C_w is computable solely from actual role priors and old prices. The exact maximum of the LHS packet term over ONE matched decomposition (all histories jointly) is the finite LP
$$
 V_w=\max_{P\ge0}\sum_K P(K)C_w(K)
 :\quad\sum_{K\ni x}P(K)w_x=m_x\ (\forall x).
$$
Its equality dual is min sum m_x f_x over real f with sum_{x in K}w_x f_x>=C_w(K) for every genuine old saturated K. Summing the primal constraints gives sum P=1, so no separate normalization is required. Feasibility follows from old fixed-prior optimality, compactness and finite LP duality give attainment. We obtain the simultaneous necessary old-rank condition
$$
 V_u+V_v+g_u+g_v\le 2I_0+\epsilon_u+\epsilon_v.\tag{235.10}
$$
The two optimizers may be sampled conditionally independently given the same physical X, so sharing the histories and original weights causes no double-payment. In a true pure mixed quotient there is no repair, B is the exact role KL of (235.3), eps=0. The actual original proper-score comparison remains R234 (234.7); (235.9)-(235.10) are additional old-packet constraints, not a replacement of the full variable-radius score. This LP is a rigorous cross-team target: a strict reverse on any ONE feasible pair of decompositions gives a contradiction to the old fixed-prior optimizer under measured coldness. Optimizing separately for each h is not licensed. The exact old-row radius shield of R93 CP02 is not bypassed by claiming local saturation supplies the needed packet term.


### Pure mixed stock: direct original-score certificate

For a literal pure opposite-sign quotient as in (235.2), now take the actual union U of mass w0=m(U)>0, rho=m_U, pi_i=m(A_i)/w0. Assume at least two nonempty children, hence all children are proper. Write Phi for the true actual optimized LOG score on a support (original R35, with actual smaller-of-two-orientations radius). From (235.2), exact disjoint entropy splitting, and y(child)<=y(parent)/pi_i using the parent's minimizing orientation, we have
$
 \Phi(\rho)\le\sum_i\pi_i\Phi(\rho_i)-D_T+(s+\xi)H(\pi)\le -D_T+tH(\pi).
$
Using the original prices on V and conditioning into U and its actual complement gives entropy cost s h_2(w0), radius cost at most xi h_2(w0) using the original sparse orientation. Restricting local prices is feasible. The proper complement score is at most zero. Consequently
$
 \boxed{\eta+w_0[D_T-tH(\pi)]\le t h_2(w_0).}\tag{235.11}
$
For w0=1 omit the complement term. This extends the literal monochromatic cold-family score test in Dot2 R92 final to an arbitrary specified actual mixed quotient. It is an original comparison, not a local reoptimization claim. For example, on any given fixed T and pi with D_T>0, a family of width at least exp(-D_T/(4t)) and tH(pi)<=D_T/4 violates (235.11) for sufficiently small t, since h_2(w0)/w0<=log(1/w0)+1. Positive margin eta strengthens the contradiction. The theorem does not force such a chart in a general hard owner.

## Audit and first unproved step

- Exact mixed factorization follows from actual maximum child ranks and union, and cannot be inferred merely from pairwise marginal consistency.
- Checked KL cemetery, signs (the native tariff in (235.8) is the opposite price!), history likelihood D in the denominator, arbitrary overlaps and union of role deletions. The pure result was checked on 2,000 nonuniform-child posterior examples in the complement-C5 substitution model (max numerical residual 3.1e-16); checked 10,000 random index posterior repairs, no inequality violations. Verified 2,321 finite cube distance pair checks for d=3..8; the triangle-free and concentration arguments above are analytic, not inferred from computation. No Lean and no new workers in this automatic tick.
- Dot1 R111 CP01 removes superpolynomial ordinary guard-label costs from the source-preserving F master but proves a compulsory >=(1/2)log p-O(1) information bill in prime-edge geometry. Dot2 R93 CP02's full-radius shield rules out a broad class of tiny-guard local price repair fields. Both agree that a fixed-size log k gain may be inadequate.
- **OPEN first implication:** from the complete original optimizer and fixed forbidden H, force a funded mixed-cold source-preserving family with either the strict reverse of (234.7), the strict reverse of (235.10) from a common old decomposition, or a paid same-bank required-sign extraction. (235.3) gives exact mixed-index channel saturation for pure cuts; (235.8) shows the required additional Palm tail control for approximate cuts but does NOT prove it. The fixed-H fixture explicitly demonstrates why native pair area alone cannot supply that transfer. Narrow-role width, strict overlap, physical cyclic consistency and general EH remain OPEN.
