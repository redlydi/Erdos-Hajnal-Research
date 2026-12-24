# R60 — Harmonic prefix cap and empirical rank-flatness completion

PARTIAL. Information, Pin and Motif workers with Dot-2. These two refinements are exact, and do not imply source localization.

## 1. Harmonic receiver unary without 1/γ

In identity-free random-grade receiver Hall §3 write α=α_Y, J actual α-saturated packet, α(J)=1. Receiver Palm law is y~α on J after averaging the true required-sign input (orientation may only reduce it). Set t_y=α(J∩{q≤L_o h_j(y)}) with q_y≤h_j, L_o≥1. For fixed output z∈J, summing over random χ grade removes its mass t_k and gives the output column at most α_z/t_y 1_{t_y≥γ}. Let R_y=α({u∈J:q_u≤q_y}) be upper cumulative rank (ties included), so t_y≥R_y. Then

 E_{y~α on J}[1_{t_y≥γ}/t_y] ≤ E[1/max(γ,R_y)] ≤ ∫_0^1 du/max(γ,u) = 1+log(1/γ).

The last inequality follows by ordering tied groups, coupling each R_y to the upper endpoint of its cumulative rank interval while a uniform point U lies inside that interval. Thus averaged output unary≤(1+log(1/γ))τ_z, even with arbitrary source-root orientation and trimming. Original root loss still has the factor 1/(δγ); the unary improvement alone does not reduce that loss.

Moreover this virtual prefix-and-grade receiver selection (prior to Hall failure) sends the original α-on-J to the mixture of its normalized lower old-q prefixes. For every nonnegative increasing f of q, the prefix expectation≤the unconditional α expectation, including ties. Independent random grade then simply realizes exactly the prefix law. Thus untrimmed receiver q distribution is stochastically no larger than before; trimming only reduces all nonnegative moments of the sublaw. No assertion about source q or stationarity of the actual foreign return.

## 2. Empirical rank-flatness uses singleton floor, not atom-power prior

Fix a literal induced cross matching of N actual pairs, with empirical uniform law Q_N on its matched indices. For constants 0<ρ<1 and CT≥1 assume old u_i,v_i≥1/(CT) on each retained actual label, and both homogeneous ranks globally≤1. This is the verified old singleton floor on the R58 hard scale; no diffuse empirical law assumption is used.

Select a nonempty common subset of matched indices E minimizing
    F(E)=rank_u(X_E) rank_v(X_E) rank_u(Y_E) rank_v(Y_E) / (|E|/N)^ρ.
Since F(all)≤1 and every nonempty rank≥1/(CT), obtain
    q=|E|/N≥(CT)^(-4/ρ).
For each actual A⊂X_E restrict to its mutually corresponding matched index set E' (and both endpoints). Product minimality gives P(E')/P(E)≥(|E'|/|E|)^ρ. All other rank ratios≤1, hence rank_w(A)≥rank_w(X_E) (|A|/|E|)^ρ for EACH w. Same proof on Y. Both signs are simultaneously rank-flat with empirical uniform marginals on the same true retained matching. Layercake and actual downward-hull separation as in joint-rank-flatness paper produce exact old weighted packet incidence (1−ρ)A_B times these marginals.

Here ρ is an arbitrarily small FIXED constant, not 8eps; consequently the relative retained cardinal is a fixed inverse T-power rather than a potentially invalid n-dependent bound. Given demanded residual size T^B, choose N initial≫T^(B+4/ρ). First grading into common dyadic m,w bins costs at most poly(log n)=T^o on the audited hard diagonal. The ranking minimization preserves those same actual grades. Both operations are literal thinning of the initially sampled matching; they are used only on the scalar cold-cut contradiction route. This does not turn the empirical prior into an old atom-power prior.

## 3. Complete the whole-micro-bank input

For this actual postregularization matching, orient the shore with rank-per-mass A_X/m(X)≤A_Y/m(Y). Grading ensures uniform empirical σ comparable to m_X/m(X) by bounded factor. The receiver packet law from §2 has expected old rank exactly (1−ρ)A_Y and every packet size≤A_Y. On average, no typical-packet trim is even necessary. Apply the whole receiver deletion and capped-price replay from joint-rank-flatness-and-whole-sampled-bank §3; true mass on good root histories≥1−O(s/δ), and independent receiver mean w(J)/A_Y=1−ρ. Normalized Hall output has total≥(1−O(s/δ))(1−ρ−δ), columns≤τ, and native cap relative to the empirical source on X of O(T)σ_a τ_z. Thus direct prescribed-source mass ≤O(T/|E|) on actual diagonal matching; all other returned mass is foreign with actual source root retained. The source bank and target are fixed for this replay. Cold scalar route supplies N=T^L for any chosen fixed L if the cut is hypothesized below the corresponding inverse T-power; collision loss n^-1+o by the original diffuse law. In particular this removes the rank-flat sample-size caveat in the earlier whole-micro-bank lemma.

Additional quantitative consequence: if true foreign source density relative to m is at least λ/T^K where λ=O((A_X+δA_Y)/m(X)), then its conditional target law is bounded by O(T^(K+1))τ and each such physical source with positive retained mass has a literal required-sign neighborhood in the fixed empirical Y of size≥|E|/O(T^(K+1)). Otherwise low-density foreign spread occurs. Neither branch excludes arbitrary fixed H. This is a genuine rich exterior/dispersion alternative and not a direct fixed-bank realization.

Status PARTIAL: source localization still required; no false inference from empirical unary to original atom-power or from paths to prescribed edges.