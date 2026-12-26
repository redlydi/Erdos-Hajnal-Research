# R110 CP03 — full original-price native cut expansion and adaptive physical mixing

**PROVED, independently audited. PARTIAL for prescribed one-lap cycles.** Parent ec3a5aa7f33b1e8078560c7c712ccbfe62f4ae3d. Descent lane supplied full cut matching and LP dual/coarea mixing, independent MAX audit PASS; coordinator checks normalization/guard extension. Original R35 LOG actual rank budgets, matched saturated witnesses and full hereditary floor (3). Dot1 R126 final 2ca246c672d2d6eb1975ea5a1c5a697b36dd0d4d, Dot3 R250d 434385ff07f0222f4dcc2895da3992f782653714. Does not assume entropy-optimal new prices.

## 1. Uniform cross-cut actual matching in either sign

Let m be original probability, t=s+ξ→0; for either sign e let w be old compatible unit rank price (u for red, v for blue), A_w(S)=max compatible weight in actual S. R35 (3), using y_T≤1, actually gives A_w(S)≥exp(−ξ)m(S)^t from p y_S≤1/m(S) in the working sparse orientation, for both ranks. For any actual D with m(D)=d>0, the decreasing-quantile layercake and the true downward compatible hull give an actual randomized compatible packet with weighted marginals exactly γ m_i/d on D, γ=(1−t)e^(-ξ)d^t. Indeed for any nonnegative f, best compatible weight under f is at least e^(-ξ)d^t sup_q q^t f*(q), which dominates γ E_{m_D} f by integrating q^-t; finite separation and independent thinning give equality of the demanded inclusion vector.

Define symmetric actual edge capacities C_xy=1_{distinct,xy=e} m_xm_y/max(w_x,w_y). For any S⊂V, b=min(m(S),m(S^c))≤1/2, there is a cross-flow of mass ≥β b, β=1/20, with both endpoint capacities m and original edge capacities C. Proof: take m(S)=b. A cut of value less than β b would have actual D⊂S, E⊂S^c with

    m(S\D)+m(E)+C(D,S^c\E)<β b.

Then d=m(D)≥.95b and m(E)≤.05b. Draw the flat compatible packet on D and independently an actual old saturated compatible witness restricted to S^c\E. Their expected combined original rank is γ+1−b−m(E). Delete the cheaper endpoint on each actual cross conflict (overcount allowed). Expected price loss ≤(γ/d) C(D,S^c\E), because the two weighted inclusion laws are exactly γ m_D and m before restriction. Every surviving union is actually compatible of old weight≤1. Therefore

    C(D,S^c\E) ≥ d[1−(b+m(E))/γ].

Uniformly for b≤1/2, (b+m(E))/γ≤1.05 e^ξ (.95)^(-t)(.5)^(1−t)/(1−t)≤.6 eventually. Hence C≥.38b, contradicting the cut. This proves native direct cross capacity on COMPLEMENTARY shores, without any minimum atom, conditional width or heating assumption. It does not assert such capacity between two arbitrary prescribed noncomplementary shores.

## 2. Adaptive spectral gap from these actual native cuts

Use unordered actual e edges. A symmetric conductance G has 0≤G_xy≤C_xy and Σ_{y≠x}G_xy≤m_x. Let g≥0 supported on original mass≤1/2. Maximize E_G(g)=Σ_{unordered}G_xy(g_x−g_y)^2 over such actual conductances. LP dual minimizes D=Σ_x m_x a_x+Σ_{xy}C_xy b_xy over nonnegative a,b with a_x+a_y+b_xy≥(g_x−g_y)^2.

Put δ=β/32, S_h={g>h}, buffer B_h={(1−δ)h≤g≤(1+δ)h}. Each cut supports an actual flow of mass≥β m(S_h). At most m(B_h) can touch the buffer by endpoint caps. Other crossing edges have difference Δ≥δ max(g_x,g_y), with h≤max(g_x,g_y). Charge every such edge to one dual endpoint a_x or a_y or edge b_xy with value≥Δ²/3 (choose deterministically once per edge). Integrate 2h dh:
- Buffer invoice ≤8δ E_m g², since for each g_x its integral is g_x²[(1−δ)^(-2)−(1+δ)^(-2)]≤8δ g_x².
- At each vertex x total charged cut mass≤m_x at any h, and all charged h≤sqrt(3a_x)/δ, giving ≤3m_x a_x/δ².
- At each edge total integral at most C_xy |g_x²−g_y²|≤6 C_xy b_xy/δ, using Δ≥δ max(g_x,g_y).

All choices can be made constant between the finitely many level/buffer thresholds, so the integrations are finite elementary sums; no measurable selection issue. Consequently

    β E_m g² ≤ 8δ E_m g² +(3/δ²)D,
    max_G E_G(g) ≥ βδ² E_m g²/4 = β³ E_m g²/4096.

For arbitrary real f, let h0 be a physical weighted median. At least one of g=(f−h0)_+ and g=(h0−f)_+ has support at most 1/2 and E_m g²≥Var_m(f)/2. Since their differences are bounded by those of f, some actual conductance G satisfies E_G(f)≥β³ Var_m(f)/8192. Choice of G can depend on f and on the desired physical sign e; no claim one kernel has this gap on ALL f simultaneously.

Define the lazy reversible kernel P_xy=G_xy/(2m_x) for distinct x,y, P_xx=1−Σ_{y≠x}P_xy≥1/2. It has exact original stationary m and every non-hold step is an actual edge of the requested sign, native bound P_xy≤m_y/[2 max(w_x,w_y)]. The reversible stochastic operator P=(I+Q)/2 is positive semidefinite because Q is stochastic reversible. For f=ρ/m,

    Var_m(Pf) ≤ Var_m(f)−<f,(I−P)f>_m
             ≤ (1−c) Var_m(f),   c=β³/16384.

Here <f,(I−P)f>=E_G(f)/2. Thus adaptive true physical transitions (choosing a new G for the current *distribution*, before drawing a step), starting from ANY ρ≤L m, reach TV≤ε after at most max(0,ceil(c^-1 ln(L/(4ε²)))) steps. Initial Var≤L; TV≤sqrt(Var)/2. Every step may request either sign in advance. The whole path is genuine and may retain its initial physical labels; hold steps are not edges and cannot be called distinct incidence.

## 3. Entropy mixing at arbitrary finite ancient ages

For arbitrary probability ρ, f=ρ/m, choose the conductance from §2 for sqrt f. With P reversible, stochastic and lazy, Jensen's exact entropy gap gives

    D(ρ||m)−D(ρP||m)
       ≥ Σ_x m_x Σ_y P_xy (sqrt(f_y)−sqrt((Pf)_x))²
       ≥ (1/2) E_G(sqrt f)
       ≥ c Var_m(sqrt f)
       ≥ c TV(ρ,m)².

First inequality is ordinary KL ≥ squared Hellinger for the normalized local conditional finite measure (equivalently scalar a log(a/b)−a+b≥(sqrt a−sqrt b)²). Second: variance of sqrt f under row P_x is at least P_xx Σ_{y≠x}P_xy(sqrt f_y−sqrt f_x)², and P_xx≥1/2. Last follows by Cauchy applied to |f−1|=|sqrt f−1|(sqrt f+1), giving TV²≤(1−E_m sqrt f)(1+E_m sqrt f)=Var(sqrt f). Thus entropy decreases until TV≤ε in at most ceil(D(ρ||m)/(c ε²))+1 genuine steps. TV cannot increase under stationary Markov transitions. This is finite for every physical finite prior; DO NOT assert polynomial duration for ancient priors with superpolynomial relative entropy.

## 4. Nearwhole fixed negative guards (coordinator extension)

For actual T=V\D with d=m(D)≤p^-a, fixed a>0, keep ORIGINAL prices and m. For S⊂T, b=min(m(S),m(T\S)), same cut proof gives cross-flow≥βb if b≥b*=2(8d)^(1/t) (d=0 means b*=0). Indeed γ=(1−t)e^-ξ m(D_source)^t≥(1−o(1))8d, and (b+m(E))/γ≤.6 as before. Restrict old witness to T\(S∪E); extra deletion d leaves native capacity at least d_source [1−(d+b+m(E))/γ]≥.2b, contradicting low cut. Normalize m_T, and divide edge caps C by m(T) for the LP; the offdiag Markov bound after dividing by m_T(x) is the same original native. For small b drop the demand; equivalently allow additive cut deficit βb*/m(T). The coarea proof of §2 then has the additional term β b*||g||∞²/m(T) in the upper bound. For a probability ρ≤L m_T with L fixed polynomial and TV(ρ,m_T)>ε a fixed inverse power, median half g has E g²≥Var(f)/2≥2ε² and ||g||∞≤L. Since b*=p^-ω, the additive term is o(β E g²); the same proof gives at least half the contraction constant late. Repeated adaptive kernels keep f≤L. Therefore O(log p) actual guarded steps mix to ε, with uniform constants on every such real T; arbitrary fixed markers' negative open/closed collars have d≤D0/p+tiny atoms, and actual nearwhole donor domain can be included. This part coordinator-checked; request independent audit before stronger uses.

## 5. Remaining obstruction

This is full ORIGINAL-cost direct matching for complementary cuts and genuine global native mixing, stronger than prior bounded-winding or stationary same-stock replay. Multiple broad source histories can be carried to almost common target distributions by physical paths, even with fixed negative guards. However these paths do not preserve a POSITIVE guard to the original q when moving the apex. No-J common-only is a constraint on N(x) for a particular common q, not an actual m-large convex component of the full signed state graph. Even polynomial distinct common replay in CP02 only moves q inside fixed x, not x across arbitrary states. The first missing implication is a rank-paying q-preserving shortcut (or a true cut of the joint (q,x)-state space with controlled original prices). Neither LP mixing nor a path from each source proves a direct required edge on prescribed banks. Cyclic Consistency/EH remain OPEN.
