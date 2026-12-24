# Round 122 — A sign-correct occupancy and paid-separator obstruction on fine stationary scales

**PARTIAL / Narrow-role width OPEN.** R121's stationary example fuelled the dual by the wrong rank. We now construct a substantially stronger fixed-H family: the original REQUIRED sparse sign has genuine positive compatible occupancy, the sign-specific R120/R121 dual has positive measured gain and its exact paid row separator exists, both old homogeneous weights are fixed-prior optimal, the original stationary equation is exact, both bank priors are polynomially dominated, and the native required cut is superpolynomially cold at ultra-fine atom scales. It still fails the indispensable hard singleton floor and full positive/proper optimization (and primeness). Thus even the sign-correct measured dual, together with stationarity and depth scales, does NOT supply the missing native return absent the remaining FULL optimizer assumptions. This is a counterexample to weakened closure mechanisms, not to the full gate or to EH.

HEADs synchronized, all others unchanged: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 9a4e38b72bd3ff89027cc6196e2ae08923bd64d0, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R120 sign-independent score dual, R121.1 sign-specific correction. No new agents or Lean.

## 1. Fixed forbidden graph and actual cofibers

Let q be an arbitrarily large integer, log q>=1024. Choose integer W>=q^q and put
    s=1/(64 W), xi=s sqrt(log q).
Choose an integer M>=ceiling((4q)^(4/s)). Make q disjoint actual components. In each, a core is a complete W-partite graph with M labels in each part (so W M core labels). Attach to every core label one distinct pendant leaf, with exactly its one core neighbor and no other edge. Each component has W M core labels and W M leaves. No edges across components. Let N=q W M denote the total number of core labels (and the same total leaves). Prescribed physical B consists of all the leaves of component 1, Y of all its core labels; required sign e=1 is their literal private matching.

The forbidden graph is ONE fixed P6. Indeed a true induced path can use pendant leaves only as endpoints. Its remaining core subpath has at most three vertices: complete multipartite graphs have no induced P4 (in a four-vertex induced path v1,v2,v3,v4, the nonedges v1v3,v1v4 would put v1,v3,v4 in one part, contradicting edge v3v4). Thus the total path has at most five vertices. Disjoint components cannot create a connected P6. This is an induced forbidden pattern assertion, not a homomorphism statement. Parts and copies are all actual distinct labels.

## 2. Exact original stationary prior and both fixed-prior optimal ranks

Write d in (1/2,3/4), c=1-d, for original total core/leaf masses respectively. We choose d precisely below. Use per-label original priors
    m_x=c/N on actual leaves,
    m_z=d/N on actual core labels.
Use feasible original stable and clique prices:
    u_X=c/[q M(W-1)],       u_Y=d/(q M),
    v_X=1-1/W,              v_Y=1/W.                       (122.1)
They are all positive, <=1. Actual stable sets choose at most M core vertices per component (one part), and cannot choose their matched leaves. Since u_Y>=u_X (d>=1/W), their old weight is at most that of selecting a full core part and all leaves unmatched to that part in each component, namely
    q[M u_Y+(W-1)M u_X]=d+c=1.
This also covers all-leaf stable sets. Each real such packet saturates. Choose the core part uniformly in every component and keep all unmatched leaves. Every core label has incidence probability 1/W, every leaf (W-1)/W; weighted incidences are exactly the original m.

Any actual clique involving a leaf has at most the matched core neighbor, and weight<=v_X+v_Y=1. A pure core clique has at most W labels and weight<=1. Both types can be saturated. Let A=c/v_X<=1 (since d>=1/W). With probability A choose a uniform actual leaf/core matching edge, otherwise choose a uniform component and one uniformly chosen actual core label per part, giving a true W-clique. For a leaf the weighted incidence equals v_X A/N=c/N; for a core it equals v_Y[A+(1-A)W]/N=d/N. This is a genuine saturated clique law.

Thus both prices in (122.1) are exactly individually log-optimal at the displayed original m: for either true feasible w', Jensen or log t<=t-1 gives
    E_m log(w'/w)<=E_m(w'/w-1)=E_old_packet w'(packet)-1<=0.
Moreover on every physical label the product u_z v_z is exactly m_z.

The original adjacency orientation radius is the degree of any core label, including its private leaf:
    K0=(W-1)M,
    y=(c+d K0)/N,     p=N/(c+d K0).
Atom weights and leaf degree d/N are smaller; the complement maximum row is at least 1-1/q because of the other components, so the chosen sparse orientation is truly adjacency for q>=3. In particular q<=p<=4q when d in (1/2,3/4), W>=2. All original core open rows are exactly active. Uniform law on those physical core rows gives the ORIGINAL candidate stationary field
    theta_X=1/N, theta_Y=K0/N,
    R_X=1/(c+d K0), R_Y=K0/(c+d K0),  pi=mR.
This is a genuine active row mixture with E_m R=1.

Choose d in (1/2,3/4) as the exact solution to
    (1-s)log(d/(1-d))=xi (K0-1)/(1+d(K0-1)).               (122.2)
The left-hand side is strictly increasing on that interval, the right strictly decreasing. At d=1/2 the left is zero and right positive; at d=3/4 the left is near log 3 and right<=2xi, strictly smaller with these parameters. Continuity and monotonicity give one and only one solution; no approximate stationarity is claimed. Because u v=m, (122.2) is precisely the difference of the original stationary equations at the two label types. With
    eta=(s-1)H(m)+xi log p
it follows, after averaging and using E_m R=1, that for EVERY physical label
    log(u_z v_z)=s log m_z+eta-xi log p+xi(R_z-1).
Here eta is literally the score at these original prices/prior, which will be negative. Thus exact first-order stationarity and both rank-price optima are established simultaneously on the actual owner.

The scale conditions are strong: p goes to infinity with q; the maximal original atom <=1/(q W M)<=p^{-4/s}, by the choice M and p<=4q. Both s,xi tend to zero; s/xi=1/sqrt(log q) and (s/xi)log p grows at least as sqrt(log q). This is not a finite-p workaround for the hard-scale regime.

## 3. Genuine weak matching law, superpolynomially cold native, and POSITIVE compatible demand

On the exact B,Y of component 1, let sigma,tau be uniform on W M respective labels. Their original density ratios sigma/m=q/c<=4q and tau/m=q/d<=2q are polynomial in p (and the old m domination in the reverse direction also holds). Uniform law on the actual private matching has mass 1 and exact bank unaries.

Required sign is an edge, opposite old price consumed by it is u. Since u_Y>=u_X, the original native cap on each real matching pair is
    sigma_x tau_z/max(u_x,u_z)
       = q/(d W^2 M).
No other cross edge exists. All W M matching arcs can be filled because q/(d W)<=1, so genuine native optimum is exactly
    n=q/(d W)<=2q/W.                                       (122.3)
As W>=q^q and p comparable q, this is smaller than every fixed inverse polynomial of p (or p times the polynomial prior dominations). In particular original weak law mass and actual native mass are fundamentally different here.

The REQUIRED compatible rank is clique price v. Every x in B loses its only neighbor if the exact bank Y is excluded; its maximum compatible old packet outside Y containing x has weight v_X=1-1/W, so k_x=1/W>0. Every z in Y still belongs to a saturated actual core clique avoiding B, so the reverse compatible gap is zero. Put ell_W=-log(1-1/W). The SIGN-SPECIFIC demand of R121.1 is
    g_x=m_x ell_W on B, zero on every other physical label,
    G=(c/q) ell_W.
Thus genuine desired-sign outside rank demand is present; it is not the wrong-sign source used in R121's preceding model. We have
    1/(4q W) <= G <= 1/(q W),                              (122.4)
using c in (1/4,1/2), 1/W<=ell_W<=1/(W-1). The small fixed power of 1/W can be important: a theorem additionally requiring this gap at polynomial scale in p would not be refuted by this model. Here we test the conclusion simply from positivity of the paid sign-specific separator and its exact quantitative conditions.

## 4. The SIGN-SPECIFIC R120/R121 separator itself holds quantitatively

Choose R120's exterior tilt bound L=q^{-1/2}. In its notation, the masses of B,Y are c/q,d/q, lambda=c, W_coefficient=cd/q, m(O)=1-1/q. The measured entropy bound is
    C=s[(1/q)H_binary(c,d)+cd L^2 m(O)]
        <=1/(64 q W),
because log 2+1/4<1. Hence Delta0=G-C>=15/(64 q W)>0 and Delta0<=1/(q W). This is positive COMPATIBLE demand after the exterior and bank entropy payment, not just an old outside gap in isolation.

Take nu^- uniform over all W M actual core open rows of component 1 (the specified actual receiver Y); take nu^+ uniform over the core rows of component 2. They may be paired independently as real row labels. Both are exactly active rows at the original sparse radius, so both row slacks vanish. They use actual physical centers, and their field difference D on component 1 has
    D_B=-1/(WM), D_Y=-(W-1)/W.
Consequently E_{m_B}D-E_{m_Y}D=(W-1)/W-1/(WM)>=1/2. On the entire exterior O, D is nonnegative supported only on component 2, total weighted mass exactly y (the original true row mean). Hence inf_k sum_O m|D-k|<=y<=1/q.

At these original core centers the SIGN-SPECIFIC demand g is zero, so paid row center tariff b'_z=(s+xi)m_z+xi pi_z+g_z>=xi m_z. Since Delta0<=1/(qW), the R120.4 cap obeys
    4 b'_z/Delta0 >= (sqrt(log q)/16) q m_z
                    >=2 q m_z >=1/(WM).
Thus the EXACT simultaneous actual center caps hold for both row laws.

The full R120.5 left side (with no row slack, lambda=c, 1-lambda=d) is at least
    cd[(1/q)(1/2)-q^{-1/2}(1/q)] >=1/(32q),
since cd>=1/8 and q>=16. Its demanded right side is at most
    Delta0/(2xi p) <=32/(q^2 sqrt(log q)) <1/(32q),
using p>=q and log q>=1024. Therefore even the full quantitative sign-specific separator inequality holds on these true stationary old prices and fine-scale banks. This is not merely equality of exterior row fields or an unspecified feasibility example.

The required matched cut nonetheless stays exactly as cold as (122.3). In R121.2 these particular row laws have J_+=J_-=0 (nu^+ centers entirely foreign, nu^- centers in Y); the observed bank contrast is supplied by the actual internal Y incidences of nu^-; the foreign centers have no direct adjacency to either specified bank. Thus a real paid row separator, even financed by the correct compatible sign's positive outside demand, need not place its centers on the desired original arc. Strengthening "wrong sign gain" to "right sign gain" was necessary but not sufficient.

## 5. Exact full-optimizer and hard-floor audit

This family is NOT claimed to be a full hypothetical hard optimizer or a refutation of narrow-role width or general EH. Its complete failure of the remaining hypotheses is explicit.

* u_z v_z=m_z exactly, so the hard singleton floor K m_z^s is violated:
      (u_z v_z)/(K m_z^s)=exp(xi) p^xi m_z^{1-s}->0
  uniformly on these ultra-fine atoms. This is a direct quantitative failure, not a guess about which rank is saturated.
* Its displayed score eta=(s-1)H(m)+xi log p is strictly negative (and tends to minus infinity; H(m)>=log N). The full hard owner has eta>0 and all true proper comparisons; global optimization fails here, even a singleton score 0 beats this prior. Thus exact stationarity and each separate price optimum are NOT full joint optimization.
* The components/independent core parts create proper modules. The hard primeness conclusion is not satisfied. Moreover there are very large true independent/clique sets (no EH counterexample); P6 is fixed throughout.
* The compatible gap on B is 1/W, superpolynomially small in p, and sparse paid native goal G(C) from R62 would require a polynomial mass even there. If a separate theorem forced compatible occupancy at a fixed polynomial scale, that additional hypothesis would not hold here. The exact Delta0 and separator price have the smaller measured scale and have been retained, not called polynomial when they are not.

The construction therefore refutes the implication "fixed H + old fixed-prior optima + exact stationary field + fine-scale priors + genuinely positive required-sign occupancy and exact paid separator => polynomial native return" without the full hard optimizer. One cannot use those weakened premises (even jointly) as a replacement for the first missing implication. A future argument must materially use the hard singleton floor/positive-score/proper comparisons (or independently force much stronger compatible occupancy).

## 6. Audit and exact remaining gap

Finite deterministic JS checks on actual small corona-of-multipartite graphs: 48 graphs, 480 actual price and saturated-law comparisons, 3,024 original physical degree comparisons, 48 stationary equation root comparisons. The absurdly large asymptotic parameters are established by the algebra and inequalities above, not numerical simulation or claims of hard optimizer existence. No new independent agent or Lean proof.

The relevant positive result retained is still R121.1/.2; the new countermodel is strictly stronger than R121's wrong-sign stationary failure, in that even the sign-specific measured separator is realized. First remaining implication: from an actual fixed-H FULL hard optimizer and legal weak law, use its hard singleton and strict proper comparisons to force polynomial required-sign native return without assuming a substantial compatible gap, or force such a gap with all necessary quantitative controls and exclude the actual internal/foreign contrast alternative. We have not proved this. Narrow-role width OPEN; general EH OPEN.
