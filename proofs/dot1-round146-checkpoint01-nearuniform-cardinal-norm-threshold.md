# R146 CP01 — nearuniform cardinal-threshold critical norm, exact improved rank floor

**PROVED independent EH reduction, not EH or original R35 transfer.** Parent 917905b43123301819ffd6f56666d1946ce59f8a, bypass lane plus root checked threshold and rank comparisons. Six full-proof directions. Dot3 fb0aead4b8c2599fb1b731983e1f570b40785e39 R291, Dot2 525a3c4e28bb4f3ab82fbf4f625e2a852a7f54ee, Astra main 5fc24a5cfca968db4c0cf05554d88ad79b26578a, other partner refs R145. Read new original published P5/VC work (Nguyen–Scott–Seymour, doi:10.1112/plms.70133, arXiv:2312.15572); none proves general H and bounded VC on actual owner not assumed.

Fix q>1, ε∈(0,1/2), F_q(G)=max_{u,v feasible}Σ (uv)^q. If general EH fails for fixed H then there is H-free G with F_q(G)>n^{1−ε} (uniform prices on a graph with α_card ω_card<n^{ε/q}). Select minimum order n of such graph, maximize F, full positivity of weights: otherwise removing zero support preserves F>n^{1−ε}>|T|^{1−ε}. Every ACTUAL proper allowed graph T has F_q(T)≤|T|^{1−ε}. Gibbs m_i=(u_iv_i)^q/F, exact saturated KKT u_i Pr(i∈I)=m_i=v_i Pr(i∈J). This cardinal threshold, not R145 minimal positive F>1, yields genuinely stronger nearuniform behavior.

## 1. Every actual atom lower bounded, old product scale fixed
Delete one actual i, keep original feasible prices. Then (1−m_i)F≤(n−1)^{1−ε}. Hence
 **m_i>1−(1−1/n)^{1−ε}≥(1−ε)/n.**
Last inequality by concavity of x^(1−ε). In particular total variation from uniform≤ε, since sum of positive deficits ≤ε. Using a min-m label m_i≤1/n,
 n^{1−ε}<F≤(n−1)^{1−ε}/(1−1/n)=n^{1−ε}(1−1/n)^(-ε).
Thus every label has (uv)^q≥(1−ε)n^{-ε}; both prices individually >=(1−ε)^{1/q}n^{-ε/q}. Max atom m_i≤1/F<n^{-1+ε} (u,v≤1). Except O(sqrt ε) ordinary mass, m_i within (1±O(sqrt ε))/n, hence old uv common scale n^{-ε/q} on bulk. All this is on actual KKT original prices without artificial uniform replacement. Cannot infer separate individual price ratios are constant from product alone.

## 2. Exact inherited rank exponent shrinks by ε
For actual proper S, old rank normalization yields
 F m(S)≤ |S|^{1−ε} [α_u(S)ω_v(S)]^q.
Since |S|/n≤m(S)/(1−ε),
 **α_u(S)ω_v(S)≥ (m(S)/(|S|/n)^{1−ε})^{1/q}
                 ≥ (1−ε)^{(1−ε)/q} m(S)^{ε/q}.**    (146.norm)
This is stronger than m(S)^{1/q}, precise factor. Also local score gain for arbitrary prior ρ on S:
 Eρ ln(a'b'/uv) ≤ (1/q)[D(ρ||m−notation)+ (1−ε)ln(|S|/n)] where D(ρ||m)=Σρ ln(ρ/m_i) (not a different measure); derive sH+E ln a'b'≤s(1−ε)ln|S| by Gibbs, original pointwise s ln1/m+ln uv=s ln F, hence bound subtracting s ln F>=s(1−ε)ln n. In particular at normalized m_S gains ≤(ε/q)ln1/m(S)+(1−ε)/q ln1/(1−ε).

Asymmetric exponents q_u,q_v analog use m∝u^q_u v^q_v and α(S)^q_u ω(S)^q_v; each individual rank inherits corresponding exponent. No missing shifted exponent magically supplied.

## 3. What is still required
At nearuniform old age, native factors inverse price <=poly(n^{ε/q}). This removes *arbitrary atom ratios* but not huge inverse age relative to a slow external sparse scale p_R. If source width n^{-C ε/q}, the exact rank floor is n^{-O((ε/q)^2)}; not necessarily nearunit as n may grow too fast (ε² ln n/q² unbounded). Shifting one native exponent on proper supports is still not justified; a finite graph may be least at q but not q−1. Choosing n-threshold destroys automatic primeness from minimal positive norm (module substitution product vs cardinal threshold needs separate comparison). Thus do not transfer the earlier prime argument to this owner. Genuine progress: ordinary nearuniform prior AND price-product age floor from just actual critical comparison, without radius penalty or artificial reference flattening. Need fixed-H structure or threshold/radius synthesis to convert this into unconditional EH. 
